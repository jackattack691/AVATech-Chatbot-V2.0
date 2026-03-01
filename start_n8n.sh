#!/bin/bash
# Run this after every VPS reboot
docker restart n8n
sleep 10
docker exec -d n8n node /home/node/.n8n/email_server.js
echo "n8n and email server started"
