import fs from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';
import dotenv from 'dotenv';
import fetch from 'node-fetch';

dotenv.config();

type Email = {
  id: string;
  account: string;
  folder: string;
  subject: string;
  from: string;
  to: string[];
  date: string;
  snippet: string;
  body?: string;
  category?: string;
};

const SAMPLE_PATH = path.join(__dirname, '..', '..', 'data', 'sample-emails.json');

export class EmailService {
  private store: Email[] = [];

  constructor() {
    this.loadStore();
  }

  loadStore() {
    try {
      const raw = fs.readFileSync(SAMPLE_PATH, 'utf-8');
      this.store = JSON.parse(raw);
    } catch (e) {
      console.warn('No sample emails found:', e.message);
      this.store = [];
    }
  }

  async list(filter: { account?: string; folder?: string }) {
    let res = this.store.slice();
    if (filter.account) res = res.filter(e => e.account === filter.account);
    if (filter.folder) res = res.filter(e => e.folder === filter.folder);
    // sort by date desc
    res.sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    return res;
  }

  async markInterested(id: string) {
    const email = this.store.find(e => e.id === id);
    if (!email) throw new Error('Email not found');
    email.category = 'Interested';
    // send slack webhook if configured
    if (process.env.SLACK_WEBHOOK_URL) {
      try {
        await fetch(process.env.SLACK_WEBHOOK_URL, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({text: `New Interested email: ${email.subject}`})});
      } catch (e) {
        console.warn('Failed to send slack webhook', e.message);
      }
    }
    return { success: true, email };
  }

  async search(q: string) {
    // This method is a lightweight fallback if Elasticsearch is not available.
    // If ELASTICSEARCH_URL is configured, we attempt to query ES; otherwise do local search.
    const esUrl = process.env.ELASTICSEARCH_URL;
    if (esUrl) {
      try {
        const resp = await fetch(`${esUrl}/emails/_search`, {
          method: 'POST',
          headers: {'Content-Type':'application/json'},
          body: JSON.stringify({query:{multi_match:{query:q, fields:['subject','from','to','snippet','body']}}})
        });
        const data = await resp.json();
        return data.hits?.hits?.map((h:any) => h._source) || [];
      } catch (e) {
        console.warn('ES query failed, falling back to local search', e.message);
      }
    }
    const ql = q.toLowerCase();
    return this.store.filter(e => (e.subject + ' ' + e.from + ' ' + e.snippet + ' ' + (e.body||'')).toLowerCase().includes(ql));
  }

  async mockSync() {
    // Simulate fetching new emails -> push into store
    const newEmail = {
      id: uuidv4(),
      account: 'demo@example.com',
      folder: 'INBOX',
      subject: 'Mock: New Interested Lead',
      from: 'lead@example.com',
      to: ['demo@example.com'],
      date: new Date().toISOString(),
      snippet: 'Hey, I am interested in your product. Let's talk.',
      body: 'Full email body here.',
      category: 'Interested'
    };
    this.store.unshift(newEmail);
    // persist to sample file so list endpoints see it (for demo only)
    try {
      fs.writeFileSync(SAMPLE_PATH, JSON.stringify(this.store, null, 2), 'utf-8');
    } catch (e) {
      console.warn('Failed to persist mock email', e.message);
    }
    // trigger webhook.site or slack if configured (demonstration)
    if (process.env.WEBHOOK_SITE_URL) {
      try {
        await fetch(process.env.WEBHOOK_SITE_URL, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(newEmail)});
      } catch (e) { console.warn('webhook failed', e.message); }
    }
    return { added: newEmail };
  }
}
