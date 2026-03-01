# AVA Technologies — AI Chatbot Project
**Last Updated:** 2026-02-28
**VPS:** root@154.66.198.95

---

## Architecture

| Component | Detail |
|-----------|--------|
| **n8n** | Workflow engine — chatbot lives here |
| **Docker image** | docker.n8n.io/n8nio/n8n |
| **Container name** | n8n |
| **Database** | SQLite (in Docker named volume n8n_n8n_data) |
| **Email server** | Custom Node.js (email_server.js) inside container |
| **Gmail account** | jaakdippenaar@gmail.com (app password in gmail_pass) |

## URLs & Ports

| Service | URL |
|---------|-----|
| n8n Editor | http://154.66.198.95:5678 |
| Chat UI | http://154.66.198.95:5678/webhook/ava-tech-chatbot/chat |
| Email server | http://127.0.0.1:3001 (internal only) |
| n8n login | jaakdippenaar@gmail.com |

## Key File Paths

| File | Path |
|------|------|
| docker-compose.yml | /root/n8n/docker-compose.yml |
| Start script | /root/start_n8n.sh |
| n8n data volume | /var/lib/docker/volumes/n8n_n8n_data/_data/ |
| database.sqlite | /var/lib/docker/volumes/n8n_n8n_data/_data/database.sqlite |
| email_server.js | In container: /home/node/.n8n/email_server.js |
| gmail_pass | In container: /home/node/.n8n/gmail_pass |

## Active Workflows

| ID | Name | Active |
|----|------|--------|
| GET_AFTER_IMPORT | AVA Technologies AI Chatbot | ✅ YES |

## Chatbot Details

- **Trigger:** n8n Chat Trigger (LangChain) — webhookId: ava-tech-chatbot
- **Persona:** AVA, AVA Technologies assistant
- **Capabilities:** Answer service questions, book consultations, log support tickets, escalate to human
- **Email sender:** AVA <jaakdippenaar@gmail.com>
- **Notification emails sent to:** jd.avautomations@gmail.com
- **Company:** AVA Technologies

## Start / Restart Everything

```bash
/root/start_n8n.sh
```

## DB Fix (if SQLITE_READONLY error after restart)

```bash
docker run --rm -v n8n_n8n_data:/data alpine chown -R 1000:1000 /data
docker restart n8n
# If workflows still inactive, activate in n8n UI or via sqlite:
docker exec n8n sqlite3 /home/node/.n8n/database.sqlite \
  "UPDATE workflow_entity SET active=1 WHERE id='GET_AFTER_IMPORT';"
docker restart n8n
```

## GitHub Backup

- **Repo:** https://github.com/jackattack691/AVATech-Chatbot-V2.0
- **Local folder:** /root/AVA-Tech_Website

---

## Session Log

| Date | What happened |
|------|---------------|
| 2026-02-28 | Initial setup and deployment |
