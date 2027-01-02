#!/bin/bash
# =============================================================================
#  mettre-a-jour-site.sh : met en ligne jeremy-grosjean.fr en une commande
#  - prend le zip préparé par publier.sh (JG_ZIP, empreinte vérifiée), sinon le plus récent de Téléchargements
#  - vérifie son contenu, l'envoie par SFTP (connexion chiffrée)
#  - relit chaque fichier en ligne et le compare à celui de ce Mac, puis efface les restes des anciennes versions
#  - contrôle le site en ligne et annule le .htaccess automatiquement en cas de panne
#  Le mot de passe FTP est demandé une seule fois et n'est jamais enregistré.
#
#  Utilisation :
#    ~/mettre-a-jour-site.sh                 envoi complet (avec .htaccess)
#    ~/mettre-a-jour-site.sh --sans-htaccess envoi sans les règles du serveur
#
#  Pour l'enchaîner avec autre chose, sans rien retaper (facultatif) :
#    JG_ACCORD=oui     l'accord a déjà été donné au début : la question n'est pas reposée
#    JG_SSH="-o …"     options de connexion, par exemple une connexion déjà ouverte (ControlPath)
#    JG_SUITE=fichier  d'autres ordres SFTP à exécuter à la fin, dans la même session
# =============================================================================
set -u

# Hôte SFTP et identifiant : lus dans un fichier privé, jamais publiés avec le code.
#   ~/.config/jeremy-grosjean/site.conf   (droits 600)
#   JG_HOTE=…
#   JG_UTILISATEUR=…
CONFIG="${JG_CONFIG:-$HOME/.config/jeremy-grosjean/site.conf}"
lire_conf() { [ -f "$CONFIG" ] && grep -E "^$1=" "$CONFIG" | tail -n 1 | cut -d= -f2- | tr -d '"[:space:]'; }
HOTE="${JG_HOTE:-$(lire_conf JG_HOTE)}"
UTILISATEUR="${JG_UTILISATEUR:-$(lire_conf JG_UTILISATEUR)}"
# Facultatif : clé UptimeRobot en LECTURE SEULE (JG_UPTIME_KEY) pour afficher la disponibilité sur 30 jours
UPTIME_KEY="${JG_UPTIME_KEY:-$(lire_conf JG_UPTIME_KEY)}"
SITE="${JG_SITE:-https://jeremy-grosjean.fr}"
DOSSIER_ZIP="$HOME/Downloads"
AVEC_HTACCESS=1
[ "${1:-}" = "--sans-htaccess" ] && AVEC_HTACCESS=0

VERT=$'\033[32m'; ROUGE=$'\033[31m'; CYAN=$'\033[36m'; GRAS=$'\033[1m'; FIN=$'\033[0m'
ok()   { printf '%s✓%s %s\n' "$VERT" "$FIN" "$1"; }
info() { printf '%s›%s %s\n' "$CYAN" "$FIN" "$1"; }
stop() { printf '%s✗ %s%s\n' "$ROUGE" "$1" "$FIN"; exit 1; }

printf '\n%sMise à jour de jeremy-grosjean.fr%s\n\n' "$GRAS" "$FIN"
[ -n "$HOTE" ] && [ -n "$UTILISATEUR" ] || stop "Configuration manquante : créez $CONFIG (voir le README)."

# 1. Trouver le zip ------------------------------------------------------------
if [ -n "${JG_ZIP:-}" ]; then
  # Celui que publier.sh vient de préparer, et aucun autre : son empreinte est comparée
  ZIP="$JG_ZIP"; [ -f "$ZIP" ] || stop "Fichier introuvable : $ZIP"
  [ "$(shasum -a 256 "$ZIP" | cut -d' ' -f1)" = "${JG_ZIP_SHA:-}" ] || stop "Le zip a changé depuis sa préparation : rien n'a été envoyé."
  info "Fichier : $(basename "$ZIP") (empreinte vérifiée)"
else
  ZIP="$(ls -t "$DOSSIER_ZIP"/jeremy-grosjean-site*.zip 2>/dev/null | head -n 1)"
  [ -n "$ZIP" ] || stop "Aucun fichier jeremy-grosjean-site.zip dans Téléchargements."
  info "Fichier trouvé : $(basename "$ZIP") ($(date -r "$ZIP" '+%d/%m/%Y %H:%M'))"
fi

# 2. Décompresser dans un dossier temporaire et vérifier -----------------------
TMP="$(mktemp -d)"; SESSION=""
nettoyer() {
  if [ -n "$SESSION" ]; then exec 9>&-; kill "$SESSION" 2>/dev/null; wait "$SESSION" 2>/dev/null; [ ! -t 0 ] || stty echo; fi
  rm -rf "$TMP"
}
trap nettoyer EXIT
trap 'printf "\n"; stop "Interrompu. Si l'"'"'envoi avait commencé, relance la même commande pour le terminer."' INT
unzip -q -o "$ZIP" -d "$TMP/site" || stop "Le zip est illisible."
# Droits standard d'un site : lecture pour tous, écriture pour le propriétaire seulement (644 / 755)
chmod -R u=rwX,go=rX "$TMP/site"
for f in index.html assets/app.css assets/app.js .well-known/security.txt .htaccess; do
  [ -s "$TMP/site/$f" ] || stop "Fichier manquant dans le zip : $f"
done
[ -s "$TMP/site/assets/l/fr.js" ] || [ -s "$TMP/site/assets/i18n.js" ] || stop "Textes du site absents du zip."
NB="$(cd "$TMP/site" && find . -type f | wc -l | tr -d ' ')"
ok "Contenu du zip vérifié ($NB fichiers)"

# security.txt : rappel avant sa date d'expiration (la norme RFC 9116 impose une date « Expires »)
EXP="$(grep -m1 '^Expires:' "$TMP/site/.well-known/security.txt" | cut -d' ' -f2 | tr -d '\r')"
JOURS="$(python3 -c 'import sys, datetime as d; e = d.datetime.fromisoformat(sys.argv[1].replace("Z", "+00:00")); print((e - d.datetime.now(d.timezone.utc)).days)' "$EXP" 2>/dev/null)"
if [ -z "$JOURS" ]; then printf '%s! security.txt : date « Expires » illisible%s\n' "$ROUGE" "$FIN"
elif [ "$JOURS" -lt 0 ]; then stop "security.txt a expiré depuis $(( -JOURS )) jours : mettez à jour la ligne Expires (et la signature)."
elif [ "$JOURS" -lt 60 ]; then printf '%s! security.txt expire dans %s jours : pensez à le renouveler (et à le re-signer)%s\n' "$ROUGE" "$JOURS" "$FIN"
else ok "security.txt valable encore $JOURS jours"; fi
if grep -q 'BEGIN PGP SIGNED MESSAGE' "$TMP/site/.well-known/security.txt"; then
  if command -v gpg >/dev/null && gpg --verify "$TMP/site/.well-known/security.txt" >/dev/null 2>&1; then ok "security.txt : signature PGP valide"
  else printf '%s! security.txt : signature PGP non vérifiée (clé absente ou fichier modifié après signature)%s\n' "$ROUGE" "$FIN"; fi
fi

if [ "$AVEC_HTACCESS" = 1 ]; then info "Mode : envoi complet, avec .htaccess"; else info "Mode : sans .htaccess"; fi
# La question attend une vraie réponse : une touche au hasard ou Entrée ne peut plus annuler par erreur
if [ "${JG_ACCORD:-}" = oui ]; then ok "Accord déjà donné au début"; fi
while [ "${JG_ACCORD:-}" != oui ]; do
  printf '\nMettre le site en ligne maintenant ? Tapez o puis Entrée pour oui, n pour annuler : '
  read -r REP || stop "Pas de réponse, rien n'a été envoyé."
  case "$REP" in
    o|O|oui|OUI|Oui|y|Y) break ;;
    n|N|non|NON|Non) stop "Publication annulée : rien n'a été envoyé, le site en ligne n'a pas changé. Pour le mettre en ligne, relance la même commande et réponds o." ;;
    *) printf '  Réponse non comprise.' ;;
  esac
done

# 2 bis. Supervision : relevés publics du domaine (certificat, e-mail, DNSSEC) -----
info "Relevés de supervision (certificat, e-mail, DNSSEC)"
DOM="jeremy-grosjean.fr"
nettoie() { tr -d '"\\' | tr -s ' ' | sed 's/^ //; s/ $//'; }
avec_delai() { perl -e 'alarm shift; exec @ARGV' "$@"; }
HTTPS_CODE="$(curl -s -o /dev/null -m 15 -w '%{http_code}' "https://$DOM/")"; HTTPS_CODE=$((10#${HTTPS_CODE:-0}))
TLS_END="$(echo | avec_delai 15 openssl s_client -servername "$DOM" -connect "$DOM:443" 2>/dev/null | openssl x509 -noout -enddate 2>/dev/null | cut -d= -f2)"
TLS_DAYS="null"
if [ -n "$TLS_END" ]; then
  # LC_ALL=C : la date du certificat est en anglais (« Jan »), même sur un Mac réglé en français
  END_TS="$(LC_ALL=C date -j -f '%b %e %T %Y %Z' "$TLS_END" +%s 2>/dev/null || LC_ALL=C date -d "$TLS_END" +%s 2>/dev/null)"
  [ -n "$END_TS" ] && TLS_DAYS=$(( (END_TS - $(date +%s)) / 86400 ))
fi
if command -v dig >/dev/null 2>&1; then
  MX_JSON="$(dig +short MX "$DOM" | sort -n | awk '{print $2}' | sed 's/\.$//' | nettoie | awk 'NF{printf "%s\"%s\"", (n++?",":""), $0}')"
  SPF="$(dig +short TXT "$DOM" | nettoie | grep -i 'v=spf1' | head -n 1)"
  DMARC="$(dig +short TXT "_dmarc.$DOM" | nettoie | grep -i 'v=dmarc1' | head -n 1)"
  TLSRPT="$(dig +short TXT "_smtp._tls.$DOM" | nettoie | grep -i 'v=tlsrptv1' | head -n 1)"
  DS="$(dig +short DS "$DOM" | head -n 1 | nettoie)"
  A_REC="$(dig +short A "$DOM" | head -n 1 | nettoie)"
  CAA="$(dig +short CAA "$DOM" | nettoie | tr '\n' ';' | sed 's/;$//')"
  MTASTS="$(dig +short TXT "_mta-sts.$DOM" | nettoie | grep -i 'v=stsv1' | head -n 1)"
else
  MX_JSON=""; SPF=""; DMARC=""; TLSRPT=""; DS=""; A_REC=""; CAA=""; MTASTS=""
fi
DNSSEC=false; [ -n "$DS" ] && DNSSEC=true
CHECKED="$(date -u '+%Y-%m-%dT%H:%M:%SZ')"
# Un vrai envoi de formulaire (avec des données), comme le ferait un robot ou un attaquant
METHODS="$(curl -s -o /dev/null -m 15 -w '%{http_code}' --data 'test=1' "https://$DOM/")"; METHODS=$((10#${METHODS:-0}))
# En-têtes de sécurité publics de la page d'accueil (affichés par « curl -I » dans le terminal et dans le rapport PDF)
lire_entetes() { curl -sI -m 15 "https://$DOM/" | python3 -c '
import json, sys
garder = ("strict-transport-security", "content-security-policy", "x-content-type-options", "x-frame-options", "referrer-policy", "permissions-policy", "cross-origin-opener-policy", "cross-origin-embedder-policy", "cross-origin-resource-policy")
lignes = sys.stdin.read().replace("\r", "").split("\n")
h = [[k.strip().lower(), v.strip()] for k, _, v in (l.partition(":") for l in lignes[1:]) if k.strip().lower() in garder]
print(json.dumps({"st": lignes[0].strip(), "h": h}) if h else "null")
' 2>/dev/null; }
HDRS="$(lire_entetes)"; [ -n "$HDRS" ] || HDRS="null"
# Disponibilité : relevée chez UptimeRobot avec une clé en lecture seule (jamais affichée ni enregistrée ailleurs)
UPTIME30="null"; UPTIME_DAYS="null"
if [ -n "$UPTIME_KEY" ]; then
  RANGES="$(python3 -c 'import time; j = 86400; t = int(time.time()) // j * j; print("-".join(f"{t - k * j}_{t - (k - 1) * j - 1}" for k in range(29, -1, -1)))')"
  REP_UP="$(printf 'api_key=%s&format=json&custom_uptime_ratios=30&custom_uptime_ranges=%s' "$UPTIME_KEY" "$RANGES" | curl -s -m 20 --data @- https://api.uptimerobot.com/v2/getMonitors)"
  LU="$(printf '%s' "$REP_UP" | python3 -c '
import json, sys
try:
    d = json.load(sys.stdin); m = [x for x in d.get("monitors", []) if "jeremy-grosjean.fr" in x.get("url", "")][0]
    r = float(str(m.get("custom_uptime_ratio", "")).split("-")[0])
    days = [round(float(v), 3) if v not in ("", None) else None for v in str(m.get("custom_uptime_ranges", "")).split("-")]
    created = m.get("create_datetime") or 0
    import time; t = int(time.time()) // 86400 * 86400
    days = [None if created and t - (29 - i) * 86400 + 86399 < created else v for i, v in enumerate(days)]
    print(round(r, 3)); print(json.dumps(days))
except Exception:
    print("null"); print("null")
')"
  UPTIME30="$(printf '%s\n' "$LU" | sed -n 1p)"; UPTIME_DAYS="$(printf '%s\n' "$LU" | sed -n 2p)"
  [ -n "$UPTIME30" ] || UPTIME30="null"; [ -n "$UPTIME_DAYS" ] || UPTIME_DAYS="null"
fi
unset UPTIME_KEY REP_UP
# TLS 1.3 : sans lui, SSL Labs plafonne la note à A- (coupé par OVH sur tous ses hébergements web depuis le 19/11/2026)
TLS13="$(python3 - "$DOM" 2>/dev/null <<'PY'
import socket, ssl, sys
try:
    c = ssl.create_default_context(); c.minimum_version = ssl.TLSVersion.TLSv1_2
    if not ssl.HAS_TLSv1_3: raise SystemExit(print('null'))
    with socket.create_connection((sys.argv[1], 443), 10) as s, c.wrap_socket(s, server_hostname=sys.argv[1]) as t: print('true' if t.version() == 'TLSv1.3' else 'false')
except OSError: print('null')
PY
)"; [ -n "$TLS13" ] || TLS13="null"
[ "$TLS13" = false ] && info "TLS 1.3 absent chez OVH : le badge SSL Labs affiche A- (il repassera à A+ tout seul)"
mkdir -p "$TMP/site/assets"
ecrire_status() {
  cat > "$TMP/site/assets/status.js" <<STATUS
/* Supervision : relevés publics faits par le script de mise à jour le $CHECKED */
window.JG_STATUS = {"checked":"$CHECKED","https":$HTTPS_CODE,"tlsDays":$TLS_DAYS,"tls13":$TLS13,"mx":[$MX_JSON],"spf":"$SPF","dmarc":"$DMARC","tlsrpt":"$TLSRPT","dnssec":$DNSSEC,"ds":"$DS","a":"$A_REC","caa":"$CAA","methods":$METHODS,"mtasts":"$MTASTS","hdrs":$HDRS,"uptime30":$UPTIME30,"uptimeDays":$UPTIME_DAYS};
STATUS
}
ecrire_status
ok "Supervision : HTTPS $HTTPS_CODE · certificat $( [ "$TLS_DAYS" = null ] && echo "?" || echo "$TLS_DAYS j") · MX $( [ -n "$MX_JSON" ] && echo OK || echo '?') · DMARC $( [ -n "$DMARC" ] && echo OK || echo '?') · DNSSEC $DNSSEC · CAA $( [ -n "$CAA" ] && echo OK || echo '?')$( [ "$UPTIME30" != null ] && echo " · disponibilité 30 j $UPTIME30 %")"

# 3. Envoi par SFTP (le mot de passe est demandé ici) --------------------------
# Une seule session, ouverte ici et gardée jusqu'à la fin : l'hébergeur coupe la connexion dès qu'une session se termine, et la suivante
# redemanderait le mot de passe. Les ordres passent par un tube ; après chaque lot, « lpwd » ne répond que lorsque tout ce qui précède est fait.
TUBE="$TMP/tube"; REPONSES="$TMP/reponses.txt"; : > "$TMP/lots"; : > "$REPONSES"; mkfifo "$TUBE"
ordres() {  # lit des ordres SFTP et attend leur exécution. Avec un nombre : affiche l'avancement de l'envoi. Échoue si la connexion est coupée.
  local lot; echo lot >> "$TMP/lots"; lot="$(wc -l < "$TMP/lots" | tr -d ' ')"; { cat; echo lpwd; } > "$TMP/lot.$lot"
  cat "$TMP/lot.$lot" >&9 2>/dev/null &
  while [ "$(grep -c '^Local working directory' "$REPONSES")" -lt "$lot" ]; do
    kill -0 "$SESSION" 2>/dev/null || return 1
    [ -z "${1:-}" ] || printf '\r  Envoi : %d/%d' "$(grep -c 'put "' "$REPONSES")" "$1"
    sleep .3
  done
}
printf '\n'
if [ -n "${JG_SSH:-}" ]; then info "Connexion à $HOTE (déjà ouverte ; si l'hébergeur l'a coupée entre-temps, le mot de passe FTP est redemandé)"
else info "Connexion à $HOTE (mot de passe FTP demandé, rien ne s'affiche pendant la saisie)"; fi
# shellcheck disable=SC2086
sftp ${JG_SSH:-} -o LogLevel=ERROR -o ConnectTimeout=15 -o ServerAliveInterval=15 "$UTILISATEUR@$HOTE" < "$TUBE" > "$REPONSES" 2> "$TMP/sftp.txt" &
SESSION=$!; exec 9> "$TUBE"
printf 'ls -1 www\nls -1 www/assets\nls -1 www/assets/l\nls -1 www/assets/fonts\n' > "$TMP/liste"
ordres < "$TMP/liste" || {
  # Clé du serveur différente de celle que ce Mac connaît : soit l'hébergeur l'a renouvelée et l'a annoncé, soit ce n'est pas le bon serveur
  grep -qE 'IDENTIFICATION HAS CHANGED|Host key verification failed' "$TMP/sftp.txt" && stop "Le serveur n'a plus la même clé d'identité : ce Mac refuse de lui parler. Ce n'est ni le mot de passe, ni le VPN. Rien n'a été envoyé. Compare d'abord la nouvelle empreinte avec celle publiée par l'hébergeur : docs.ovhcloud.com, « SSH hébergement web »."
  cat "$TMP/sftp.txt"; stop "Connexion impossible (mot de passe ou réseau). Rien n'a été envoyé."; }
# Ce qui est sur le serveur et n'existe pas dans la nouvelle version : restes des anciennes mises en ligne
grep -E '^www/(assets/)?((l|fonts)/)?[A-Za-z0-9._-]+$' "$REPONSES" | sed 's|^www/||' | sort -u | while IFS= read -r f; do [ -e "$TMP/site/$f" ] || printf '%s\n' "$f"; done > "$TMP/restes.txt"

# Ordre d'envoi : d'abord les fichiers, puis les pages qui s'en servent, les règles du serveur, et le service worker en dernier.
# Un visiteur qui arrive pendant l'envoi reçoit ainsi l'ancienne version ou la nouvelle, pas un mélange.
ordre() { (cd "$TMP/site" && find . -type f ! -name .htaccess ! -name .DS_Store | sed 's|^\./||') | awk '{ n = /^assets\// ? 1 : /^sw\.js/ ? 4 : /\.html(\.br)?$/ ? 3 : 2; print n " " $0 }' | sort | cut -d' ' -f2-; }
CMDS="$TMP/cmds"
{
  # un fichier déjà compressé (.br) resté d'une ancienne version passerait avant le nouveau : effacé avant tout
  grep '\.br$' "$TMP/restes.txt" | while IFS= read -r f; do echo "-rm \"www/$f\""; done
  (cd "$TMP/site" && find . -mindepth 1 -type d | sed 's|^\./||' | sort) | while IFS= read -r d; do echo "-mkdir \"www/$d\""; done
  ordre | grep -v '^sw\.js' | while IFS= read -r f; do echo "put \"$TMP/site/$f\" \"www/$f\""; done
  [ "$AVEC_HTACCESS" = 1 ] && echo "put \"$TMP/site/.htaccess\" www/.htaccess"
  echo "put \"$TMP/site/sw.js\" www/sw.js"
} > "$CMDS"
ordres "$(grep -c '^put' "$CMDS")" < "$CMDS" || { printf '\r%30s\r' ''; grep -Ev 'mkdir|File exists|Failure' "$TMP/sftp.txt"; stop "L'envoi s'est interrompu (connexion coupée) : relance la même commande."; }
printf '\r%30s\r' ''
ok "Fichiers envoyés"

# 4. Vérifier le site en ligne --------------------------------------------------
sleep 2
CODE="$(curl -s -o "$TMP/page.html" -w '%{http_code}' "$SITE/?v=$(date +%s)")"
if [ "$CODE" = "200" ] && grep -q 'assets/app.js' "$TMP/page.html"; then
  ok "Le site répond (HTTP 200) et affiche la nouvelle version"
else
  printf '%s✗ Le site ne répond pas correctement (code %s).%s\n' "$ROUGE" "$CODE" "$FIN"
  if [ "$AVEC_HTACCESS" = 1 ]; then
    info "Annulation automatique : suppression du .htaccess"
    ordres <<< 'rm www/.htaccess'
    sleep 2
    CODE="$(curl -s -o /dev/null -w '%{http_code}' "$SITE/?v=$(date +%s)")"
    [ "$CODE" = "200" ] && ok "Site rétabli sans .htaccess (code $CODE)" || stop "Toujours en erreur (code $CODE)."
  fi
  exit 1
fi
# Tous les fichiers envoyés sont relus en ligne et comparés octet par octet à ceux de ce Mac (le .htaccess ne se lit pas).
#   relire <encodage> : lit des lignes « adresse|fichier local » et affiche celles dont le contenu diffère, après 3 essais
relire() {
  local reste="$TMP/relire.txt" essai n u l; cat > "$reste"; mkdir -p "$TMP/lu"
  for essai in 1 2 3; do
    n=0; : > "$TMP/relire.cfg"
    while IFS='|' read -r u l; do n=$((n + 1)); printf 'url = "%s/%s"\noutput = "%s/lu/%d"\n' "$SITE" "$u" "$TMP" "$n" >> "$TMP/relire.cfg"; done < "$reste"
    [ "$n" -gt 0 ] || return 0
    rm -f "$TMP"/lu/*; curl -s -m 180 --connect-timeout 15 -H "Accept-Encoding: $1" -K "$TMP/relire.cfg" 2>/dev/null
    n=0; while IFS='|' read -r u l; do n=$((n + 1)); cmp -s "$TMP/lu/$n" "$l" || printf '%s|%s\n' "$u" "$l"; done < "$reste" > "$reste.2"
    mv "$reste.2" "$reste"; [ -s "$reste" ] || return 0; [ "$essai" -lt 3 ] && sleep 2
  done
  cat "$reste"
}

# Fichiers déjà compressés (Brotli), en premier : ce que reçoit un navigateur est comparé. S'ils sont mal servis, retour à gzip tout de suite.
if [ "$AVEC_HTACCESS" = 1 ] && grep -q '^# >>> brotli' "$TMP/site/.htaccess" && [ -f "$TMP/site/assets/app.js.br" ]; then
  TYPES="$(for u in assets/app.js "" mentions-legales.html; do curl -sI -m 15 -H 'Accept-Encoding: gzip, deflate, br' "$SITE/$u"; done | tr -d '\r' | tr 'A-Z' 'a-z')"
  BIEN=0; : > "$TMP/br.txt"
  if [ "$(printf '%s\n' "$TYPES" | grep -c '^content-encoding: br$')" = 3 ] && [ "$(printf '%s\n' "$TYPES" | grep -cE '^content-type: text/(javascript|html)')" = 3 ]; then
    ordre | grep '\.br$' | awk -v d="$TMP/site/" '{ u = $0; sub(/\.br$/, "", u); if (u == "index.html") u = ""; print u "|" d $0 }' | relire br > "$TMP/br.txt"; [ -s "$TMP/br.txt" ] || BIEN=1
  fi
  if [ "$BIEN" = 1 ]; then
    ok "Compression Brotli active (accueil : $(( $(wc -c < "$TMP/site/index.html") / 1024 )) Ko → $(( $(wc -c < "$TMP/site/index.html.br") / 1024 )) Ko)"
  else
    info "Brotli mal servi par l'hébergeur : retour à la compression gzip habituelle (le site fonctionne normalement)"
    head -n 3 "$TMP/br.txt" | cut -d'|' -f1 | sed 's/^/    /'
    sed '/^# >>> brotli/,/^# <<< brotli/d' "$TMP/site/.htaccess" > "$TMP/htaccess-gzip" && ordres <<< "put \"$TMP/htaccess-gzip\" www/.htaccess" && ok "Règles du serveur remises en gzip"
  fi
fi

# Puis chaque fichier, sans compression
ordre | awk -v d="$TMP/site/" '{ print $0 "|" d $0 }' | relire identity > "$TMP/ecarts.txt"
NBF="$(ordre | wc -l | tr -d ' ')"; ECARTS="$(wc -l < "$TMP/ecarts.txt" | tr -d ' ')"
if [ "$ECARTS" = 0 ]; then ok "$NBF fichiers relus en ligne : identiques à ceux de ce Mac"
else while IFS='|' read -r f l; do printf '%s✗ %s : contenu différent en ligne (code %s)%s\n' "$ROUGE" "$f" "$(curl -s -o /dev/null -m 15 -w '%{http_code}' "$SITE/$f")" "$FIN"; done < "$TMP/ecarts.txt"; fi

if [ "$AVEC_HTACCESS" = 1 ]; then
  H="$(curl -sI "$SITE/")"
  for h in strict-transport-security content-security-policy x-frame-options x-content-type-options referrer-policy permissions-policy; do
    echo "$H" | grep -qi "^$h:" && ok "En-tête $h" || printf '%s✗ En-tête absent : %s%s\n' "$ROUGE" "$h" "$FIN"
  done
  if curl -sI "$SITE/sw.js" | grep -qi "^content-security-policy:.*connect-src 'self'"; then ok "Mode hors ligne : politique du service worker"; else printf '%s✗ Mode hors ligne : politique du service worker absente (le site marche, mais pas hors ligne)%s\n' "$ROUGE" "$FIN"; fi
  C404="$(curl -s -o "$TMP/404.html" -w '%{http_code}' "$SITE/page-qui-n-existe-pas-$(date +%s)")"
  if [ "$C404" = "404" ] && grep -q 'traceroute' "$TMP/404.html"; then ok "Page 404 personnalisée (code 404)"; else printf '%s✗ Page 404 : code %s%s\n' "$ROUGE" "$C404" "$FIN"; fi
  # Photo : servie, mais jamais répertoriée par les moteurs de recherche et jamais affichable sur un autre site
  HP="$(curl -sI "$SITE/assets/jg.webp")"
  if echo "$HP" | grep -qi '^x-robots-tag:.*noimageindex' && echo "$HP" | grep -qi '^cross-origin-resource-policy: *same-origin'; then ok "Photo protégée (hors moteurs de recherche, pas d’affichage ailleurs)"; else printf '%s✗ Photo : protection absente%s\n' "$ROUGE" "$FIN"; fi
  R1="$(curl -s -o /dev/null -w '%{http_code} %{redirect_url}' "http://jeremy-grosjean.fr/")"
  R2="$(curl -s -o /dev/null -w '%{http_code} %{redirect_url}' "https://www.jeremy-grosjean.fr/")"
  case "$R1" in 301\ https://jeremy-grosjean.fr/*) ok "Redirection http → https" ;; *) printf '%s✗ Redirection http : %s%s\n' "$ROUGE" "$R1" "$FIN" ;; esac
  case "$R2" in 301\ https://jeremy-grosjean.fr/*) ok "Redirection www → sans www" ;; *) printf '%s✗ Redirection www : %s%s\n' "$ROUGE" "$R2" "$FIN" ;; esac
  # Site statique : un envoi de données (POST) doit être refusé (405)
  NEW_METHODS="$(curl -s -o /dev/null -m 15 -w '%{http_code}' --data 'test=1' "$SITE/")"; NEW_METHODS=$((10#${NEW_METHODS:-0}))
  if [ "$NEW_METHODS" = 405 ]; then ok "Méthodes HTTP : lecture seule (POST refusé, code 405)"; else printf '%s✗ Méthodes HTTP : POST renvoie %s (405 attendu)%s\n' "$ROUGE" "$NEW_METHODS" "$FIN"; fi
  # Compression : simple information (la règle de .htaccess est ignorée si le serveur n'a pas le module)
  GZ="$(curl -s -o /dev/null -m 15 -H 'Accept-Encoding: gzip' -w '%{size_download}' "$SITE/")"; RAW="$(curl -s -o /dev/null -m 15 -w '%{size_download}' "$SITE/")"
  if curl -sI -m 15 -H 'Accept-Encoding: gzip' "$SITE/" | grep -qi '^content-encoding: *gzip'; then ok "Compression gzip active (accueil : $((RAW / 1024)) Ko → $((GZ / 1024)) Ko)"; else printf '  ℹ Compression gzip non disponible sur le serveur (accueil envoyé en %s Ko)\n' "$((RAW / 1024))"; fi
  # Mettre la supervision à jour avec ce nouveau relevé (même session, pas de nouveau mot de passe)
  NEW_HDRS="$(lire_entetes)"; [ -n "$NEW_HDRS" ] || NEW_HDRS="$HDRS"
  if [ "$NEW_METHODS" != "$METHODS" ] || [ "$NEW_HDRS" != "$HDRS" ]; then
    METHODS="$NEW_METHODS"; HDRS="$NEW_HDRS"; ecrire_status
    ordres <<< "put \"$TMP/site/assets/status.js\" www/assets/status.js" && ok "Supervision mise à jour (en-têtes et méthodes HTTP)"
  fi
fi

# 5. Ménage : les restes des anciennes versions sont effacés du serveur, dans assets/ seulement (l'archive permet toujours d'y revenir).
#    À la racine, un fichier inconnu est signalé, jamais effacé.
if [ "$ECARTS" = 0 ]; then
  VIEUX="$(grep -E '^assets/([a-z]+/)?[A-Za-z0-9._-]+\.(js|css|svg|png|webp|jpg|woff2?|txt|br)$' "$TMP/restes.txt" | grep -v '\.br$')"; NBV="$(printf '%s' "$VIEUX" | grep -c .)"
  if [ "$NBV" -gt 60 ]; then info "$NBV fichiers inconnus dans assets/ : trop pour être de simples restes, rien n'a été effacé"
  elif [ "$NBV" -gt 0 ]; then
    printf '%s\n' "$VIEUX" | sed 's|.*|rm "www/&"|' > "$TMP/menage"; ordres < "$TMP/menage"; RESTE=0
    for f in $VIEUX; do [ "$(curl -s -o /dev/null -m 15 -w '%{http_code}' "$SITE/$f")" = 404 ] || RESTE=$((RESTE + 1)); done
    if [ "$RESTE" = 0 ]; then ok "Ménage : $NBV ancien(s) fichier(s) effacé(s) du serveur ($(printf '%s' "$VIEUX" | sed 's|.*/||' | tr '\n' ' ' | sed 's/ $//'))"; else info "Ménage : $RESTE ancien(s) fichier(s) encore là, nouvel essai à la prochaine mise en ligne"; fi
  fi
  # Les noms écrits dans connus.txt, à côté des réglages d'envoi de ce Mac, ne sont pas signalés
  INCONNUS="$(grep -v / "$TMP/restes.txt" | grep -v '\.br$' | while IFS= read -r f; do grep -qxF -- "$f" "$HOME/.config/jeremy-grosjean/connus.txt" 2>/dev/null || printf '%s ' "$f"; done)"; [ -z "$INCONNUS" ] || printf '%s! Fichier(s) à la racine du serveur qui ne viennent pas de ce Mac : %s%s\n  Rien n'"'"'est effacé. Si tu ne sais pas ce que c'"'"'est, regarde-les avant tout : un site piraté commence souvent ainsi.\n' "$ROUGE" "$INCONNUS" "$FIN"
fi

# 5 bis. Autres envois demandés par ce qui a lancé ce script : dans la même session, donc sans second mot de passe
if [ -n "${JG_SUITE:-}" ] && [ -s "$JG_SUITE" ] && [ "$ECARTS" = 0 ]; then
  if ordres < "$JG_SUITE"; then : > "$JG_SUITE.fait"; ok "Envoi complémentaire terminé"; else info "Envoi complémentaire interrompu : il sera refait à part"; fi
fi

# 6. Empreintes de tout ce qui vient d'être mis en ligne : publier.sh les range dans l'étiquette de version, et la surveillance du matin
#    compare. Un fichier modifié sur le serveur par quelqu'un d'autre se voit donc le lendemain au plus tard.
if [ -n "${JG_EMPREINTES:-}" ] && [ "$ECARTS" = 0 ]; then
  (cd "$TMP/site" && ordre | grep -v '^assets/status\.js$' | sort | while IFS= read -r f; do shasum -a 256 "$f"; done) > "$JG_EMPREINTES"
fi

[ "$ECARTS" = 0 ] || stop "$ECARTS fichier(s) ne sont pas arrivés entiers : relance la même commande."
printf '\n%sTerminé.%s %s\n\n' "$GRAS" "$FIN" "$SITE"
