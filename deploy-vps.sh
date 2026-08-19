#!/bin/bash
# ===================================================================
# MST DEV - 1-CLICK FREE VPS AUTOMATED DEPLOYMENT SCRIPT
# Developer: Mustapha (mustaphaotsmanetalba@gmail.com)
# ===================================================================

echo "?? [1/5] Updating system packages..."
sudo apt update && sudo apt upgrade -y

echo "?? [2/5] Installing Node.js 20 & Git..."
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs git build-essential nginx

echo "?? [3/5] Installing PM2 Process Manager..."
sudo npm install -g pm2

echo "?? [4/5] Installing project dependencies..."
npm install --production

echo "?? [5/5] Launching Server with PM2 & Auto-Startup on Reboot..."
pm2 delete mst-portfolio 2>/dev/null || true
pm2 start server.js --name "mst-portfolio"
pm2 save
pm2 startup | tail -n 1 | sudo bash || true

echo "======================================================="
echo "? MST DEV PORTFOLIO IS NOW RUNNING 24/7 ON YOUR VPS!"
echo "?? Local Port: http://localhost:3000"
echo "?? Database: ./data/orders.json (Persistent)"
echo "======================================================="
