#!/data/data/com.termux/files/usr/bin/bash
# Preview the site on your phone: open http://localhost:8000 in your browser
cd "$(dirname "$0")"
echo "Open http://localhost:8000  (press Ctrl+C to stop)"
python3 -m http.server 8000
