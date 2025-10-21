# ReachInbox Backend (starter)

This is a starter backend for the ReachInbox assignment. It includes:
- TypeScript + Express API
- Mock email store (data/sample-emails.json) for demo without external services
- A scaffold for real IMAP integration and Elasticsearch indexing
- docker-compose.yml to run Elasticsearch + Kibana locally

## Quick demo (mock mode)
1. Install dependencies:
   ```
   cd backend
   npm install
   ```
2. Copy `.env.example` to `.env` and set USE_MOCK=true
3. Start the server:
   ```
   npm run start
   ```
4. Open:
   - GET /emails
   - POST /mock/sync to add a mock "Interested" email

## Running with Elasticsearch
1. Ensure Docker is installed.
2. From the `backend` folder run:
   ```
   docker-compose up -d
   ```
3. Set `ELASTICSEARCH_URL=http://localhost:9200` in `.env`
4. Use the provided script (to be implemented) to index emails into ES.

## Notes
- Real IMAP IDLE-based syncing requires valid IMAP credentials; a scaffold will be provided in `src/services/imapService.ts`.
- Slack/webhook integration is demonstrated when marking an email as interested if `SLACK_WEBHOOK_URL` or `WEBHOOK_SITE_URL` are set.
