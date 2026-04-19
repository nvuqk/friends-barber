#!/usr/bin/env bash
set -e

PORT=3000
PID_FILE=".dev.pid"
LOG_FILE=".next/dev.log"
PROJECT="Friends Barber"

# ─── Colors ───
R='\033[0;31m'   G='\033[0;32m'   Y='\033[0;33m'
B='\033[0;34m'   M='\033[0;35m'   C='\033[0;36m'
W='\033[1;37m'   D='\033[0;90m'   N='\033[0m'

hr() { printf "${D}%.0s─${N}" {1..50}; echo; }
log() { echo -e "${D}[$(date +%H:%M:%S)]${N} $1"; }
ok()  { log "${G}✓${N} $1"; }
err() { log "${R}✗${N} $1"; }
warn(){ log "${Y}⚠${N} $1"; }

# ─── Kill existing ───
kill_existing() {
  # Kill by PID file
  if [[ -f "$PID_FILE" ]]; then
    local old_pid
    old_pid=$(cat "$PID_FILE" 2>/dev/null)
    if [[ -n "$old_pid" ]] && kill -0 "$old_pid" 2>/dev/null; then
      kill "$old_pid" 2>/dev/null && wait "$old_pid" 2>/dev/null
      ok "Killed previous dev server (PID $old_pid)"
    fi
    rm -f "$PID_FILE"
  fi

  # Kill anything on the port
  local port_pid
  port_pid=$(lsof -ti :"$PORT" 2>/dev/null || true)
  if [[ -n "$port_pid" ]]; then
    echo "$port_pid" | xargs kill 2>/dev/null || true
    sleep 0.5
    # Force kill if still alive
    port_pid=$(lsof -ti :"$PORT" 2>/dev/null || true)
    if [[ -n "$port_pid" ]]; then
      echo "$port_pid" | xargs kill -9 2>/dev/null || true
    fi
    ok "Cleared port $PORT"
  fi
}

# ─── Start dev server ───
start_server() {
  mkdir -p .next
  npx next dev -p "$PORT" > "$LOG_FILE" 2>&1 &
  local pid=$!
  echo "$pid" > "$PID_FILE"

  # Wait for ready
  local tries=0
  while ! grep -q "Ready" "$LOG_FILE" 2>/dev/null; do
    sleep 0.3
    tries=$((tries + 1))
    if [[ $tries -gt 40 ]]; then
      err "Server failed to start. Check ${LOG_FILE}"
      cat "$LOG_FILE"
      return 1
    fi
    if ! kill -0 "$pid" 2>/dev/null; then
      err "Server crashed on startup:"
      cat "$LOG_FILE"
      return 1
    fi
  done

  ok "Dev server running on ${C}http://localhost:${PORT}${N} (PID $pid)"
}

# ─── Check server status ───
is_running() {
  if [[ -f "$PID_FILE" ]]; then
    local pid
    pid=$(cat "$PID_FILE" 2>/dev/null)
    [[ -n "$pid" ]] && kill -0 "$pid" 2>/dev/null && return 0
  fi
  return 1
}

# ─── Commands ───
cmd_help() {
  echo
  echo -e "${W}${PROJECT} — Commandes${N}"
  hr
  echo -e "  ${C}r${N}, ${C}/restart${N}      Restart le dev server"
  echo -e "  ${C}s${N}, ${C}/status${N}       Status du serveur"
  echo -e "  ${C}o${N}, ${C}/open${N}         Ouvrir dans le navigateur"
  echo -e "  ${C}b${N}, ${C}/build${N}        Lancer un build de prod"
  echo -e "  ${C}l${N}, ${C}/logs${N}         Voir les logs du serveur"
  echo -e "  ${C}c${N}, ${C}/clear${N}        Clear le terminal"
  echo -e "  ${C}t${N}, ${C}/types${N}        Check TypeScript"
  echo -e "  ${C}n${N}, ${C}/nuke${N}         Nuke .next + node_modules, reinstall"
  echo -e "  ${C}i${N}, ${C}/install${N}      npm install"
  echo -e "  ${C}p${N}, ${C}/port${N}         Voir quel process tourne sur :${PORT}"
  echo -e "  ${C}h${N}, ${C}/help${N}         Cette aide"
  echo -e "  ${C}q${N}, ${C}/quit${N}         Quitter (kill le serveur)"
  hr
}

cmd_restart() {
  warn "Restarting..."
  kill_existing
  sleep 0.5
  start_server
}

cmd_status() {
  if is_running; then
    local pid
    pid=$(cat "$PID_FILE")
    ok "Server running (PID $pid) on port $PORT"
  else
    err "Server is not running"
  fi
}

cmd_open() {
  if is_running; then
    open "http://localhost:$PORT" 2>/dev/null || xdg-open "http://localhost:$PORT" 2>/dev/null
    ok "Opened in browser"
  else
    err "Server not running. Type ${C}r${N} to start"
  fi
}

cmd_build() {
  warn "Building for production..."
  npx next build 2>&1
  if [[ $? -eq 0 ]]; then
    ok "Build succeeded"
  else
    err "Build failed"
  fi
}

cmd_logs() {
  if [[ -f "$LOG_FILE" ]]; then
    echo -e "${D}── Last 30 lines ──${N}"
    tail -30 "$LOG_FILE"
    hr
  else
    warn "No log file found"
  fi
}

cmd_types() {
  log "Checking TypeScript..."
  npx tsc --noEmit 2>&1
  if [[ $? -eq 0 ]]; then
    ok "No type errors"
  else
    err "Type errors found"
  fi
}

cmd_nuke() {
  warn "Nuking .next and node_modules..."
  kill_existing
  rm -rf .next node_modules
  ok "Cleaned"
  log "Reinstalling..."
  npm install
  ok "Installed"
  start_server
}

cmd_install() {
  log "Installing dependencies..."
  npm install 2>&1
  ok "Done"
}

cmd_port() {
  local info
  info=$(lsof -i :"$PORT" 2>/dev/null || true)
  if [[ -n "$info" ]]; then
    echo "$info"
  else
    warn "Nothing on port $PORT"
  fi
}

cmd_quit() {
  echo
  kill_existing
  rm -f "$PID_FILE"
  ok "Bye!"
  exit 0
}

# ─── Cleanup on exit ───
cleanup() {
  kill_existing
  rm -f "$PID_FILE"
}
trap cleanup EXIT INT TERM

# ─── Banner ───
clear
echo
echo -e "${Y}  ╔═══════════════════════════════════════╗${N}"
echo -e "${Y}  ║${N}  ${W}F R I E N D S   B A R B E R${N}         ${Y}║${N}"
echo -e "${Y}  ║${N}  ${D}Dev Server · Champigny · 94${N}          ${Y}║${N}"
echo -e "${Y}  ╚═══════════════════════════════════════╝${N}"
echo
hr

# ─── Init ───
kill_existing
start_server
echo
echo -e "  Type ${C}h${N} or ${C}/help${N} for commands"
echo
hr

# ─── Interactive loop ───
while true; do
  echo -ne "${M}❯${N} "
  read -r input || cmd_quit

  # Normalize
  input=$(echo "$input" | xargs 2>/dev/null || echo "$input")

  case "$input" in
    r|/restart)     cmd_restart ;;
    s|/status)      cmd_status ;;
    o|/open)        cmd_open ;;
    b|/build)       cmd_build ;;
    l|/logs)        cmd_logs ;;
    c|/clear)       clear ;;
    t|/types)       cmd_types ;;
    n|/nuke)        cmd_nuke ;;
    i|/install)     cmd_install ;;
    p|/port)        cmd_port ;;
    h|/help|help)   cmd_help ;;
    q|/quit|exit)   cmd_quit ;;
    "")             ;; # empty enter, skip
    *)              warn "Unknown command: ${input}. Type ${C}h${N} for help" ;;
  esac
done
