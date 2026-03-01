# AVA Technologies Chatbot — Server Restore Guide

Use this guide to rebuild everything from scratch on a fresh VPS.

---

## What You'll Need Before Starting

- Fresh Ubuntu VPS (root access)
- Gmail App Password for jaakdippenaar@gmail.com (NOT the Gmail login password)
- The GitHub repo: https://github.com/jackattack691/AVATech-Chatbot-V2.0

---

## Step 1 — Install Docker

```bash
curl -fsSL https://get.docker.com | sh
systemctl enable docker
systemctl start docker
```

---

## Step 2 — Clone the Repo

Clone into `/root/n8n` (important — the folder name affects the Docker volume name).

```bash
cd /root
git clone https://github.com/jackattack691/AVATech-Chatbot-V2.0.git n8n
cd /root/n8n
```

---

## Step 3 — Start n8n

```bash
docker compose up -d
```

Wait about 15 seconds, then verify:

```bash
docker ps
```

You should see the `n8n` container with status `Up`.

---

## Step 4 — Create Your n8n Account

1. Open your browser: `http://154.66.198.95:5678`
2. Create an account using `jaakdippenaar@gmail.com`
3. Set a password and log in

---

## Step 5 — Add the Anthropic API Credential

1. Go to **Settings > Credentials > New Credential**
2. Search for **Anthropic**
3. Enter the Anthropic API key
4. Save as "Anthropic (Claude)"

---

## Step 6 — Import the Workflow

```bash
docker cp /root/n8n/workflows_export.json n8n:/home/node/.n8n/workflows_export.json
docker exec n8n n8n import:workflow --input=/home/node/.n8n/workflows_export.json
```

Expected output: `Successfully imported X workflows.`

---

## Step 7 — Re-link Credentials in n8n UI

After import, open the workflow in the n8n editor:
1. Click the **Claude Chat Model** node
2. Re-select the Anthropic credential you created in Step 5
3. Save the workflow

---

## Step 8 — Activate the Workflow

In the n8n editor, toggle the workflow ON (top-right switch).

---

## Step 9 — Set Up the Email Server

```bash
# Copy email_server.js into the container
docker cp /root/n8n/email_server.js n8n:/home/node/.n8n/email_server.js

# Create the Gmail App Password file (NEVER commit this to GitHub)
docker exec -it n8n sh -c "echo 'YOUR_GMAIL_APP_PASSWORD' > /home/node/.n8n/gmail_pass"

# Fix permissions
docker exec n8n chown -R node:node /home/node/.n8n/

# Start the email server
docker exec -d n8n node /home/node/.n8n/email_server.js

# Verify it's running
docker exec n8n wget -qO- http://127.0.0.1:3001
```

Expected output: `Email server running`

---

## Step 10 — Copy the Start Script

```bash
cp /root/n8n/start_n8n.sh /root/start_n8n.sh
chmod +x /root/start_n8n.sh
```

---

## Verify Everything Works

- **n8n Editor:** `http://154.66.198.95:5678`
- **Chat UI:** `http://154.66.198.95:5678/webhook/ava-tech-chatbot/chat`
- Workflow should show as **Active** (green toggle)
- Send a test message in the chat UI

---

## After Any Server Reboot

```bash
/root/start_n8n.sh
```

---

## Troubleshooting

### SQLITE_READONLY after restart

```bash
docker run --rm -v n8n_n8n_data:/data alpine chown -R 1000:1000 /data
docker restart n8n
```

### Workflow not active after restart

```bash
docker exec n8n sqlite3 /home/node/.n8n/database.sqlite \
  "UPDATE workflow_entity SET active=1 WHERE id='GET_AFTER_IMPORT';"
docker restart n8n
```

### Email not sending

- Check gmail_pass file: `docker exec n8n cat /home/node/.n8n/gmail_pass`
- Must be a **Gmail App Password** (not your regular Gmail password)
- Re-run: `docker exec -d n8n node /home/node/.n8n/email_server.js`
- Verify: `docker exec n8n wget -qO- http://127.0.0.1:3001`
