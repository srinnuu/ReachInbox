# ReachInbox Starter Full-Stack Project

This archive contains a starter implementation to help with the ReachInbox assignment.
It includes:
- backend/ : TypeScript Express backend (mock mode + scaffolds for IMAP & Elasticsearch)
- frontend/: React frontend to list and search emails

Important notes:
- I cannot run IMAP or Docker inside this environment for you. Instead, this package contains working mock/demo mode so you can run everything locally and see features immediately.
- For full production-like behavior (IMAP IDLE real-time sync, Elasticsearch indexing), follow the setup steps below.

## Quick local demo (no external services)
1. Open two terminals.

Backend:
```
cd backend
npm install
cp .env.example .env
# ensure USE_MOCK=true in .env
npm run start
```

Frontend:
```
cd frontend
npm install
REACT_APP_API_URL=http://localhost:4000 npm start
```

Visit http://localhost:3000 to view the UI.

## Enabling Elasticsearch and Elasticsearch-based search
1. Install Docker and Docker Compose.
2. From `backend` run:
```
docker-compose up -d
```
3. Set ELASTICSEARCH_URL in `.env` (defaults to http://localhost:9200)
4. Implement indexing: you can write a small script to POST documents to `http://localhost:9200/emails/_doc/<id>`.

## IMAP real-time sync
- Fill IMAP_HOST, IMAP_USER, IMAP_PASS in `.env`
- Use `src/services/imapService.ts` scaffold; implement robust fetch & indexing into ES.
- Use IDLE (imap.on('mail', ...)) to detect new messages and fetch/parse them.

## Slack & Webhook
Set SLACK_WEBHOOK_URL or WEBHOOK_SITE_URL in `.env`. When an email is marked Interested, backend will POST to the configured URL.

## RAG / Suggested replies (bonus)
This starter doesn't include a full vector DB or LLM integration. You can integrate:
- A vector DB like Milvus, Pinecone, or open-source Weaviate
- Use an LLM (OpenAI, local LLM) to perform RAG and produce suggested replies.

## What's included
- Working mock API for listing and searching emails
- Example Docker Compose for Elasticsearch + Kibana
- Scaffold for IMAP IDLE connection
- Simple React UI to demo features

If you want, I can:
- Extend the implementation to fully index into Elasticsearch and add RAG reply suggestions (requires credentials / Docker on your machine).
- Prepare a demo video script and Postman collection.

