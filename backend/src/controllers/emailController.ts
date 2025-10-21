import { Request, Response } from 'express';
import { EmailService } from '../services/emailService';

export class EmailController {
  service: EmailService;
  constructor() {
    this.service = new EmailService();
  }

  async listEmails(req: Request, res: Response) {
    const { account, folder } = req.query;
    const emails = await this.service.list({ account: account as string, folder: folder as string });
    res.json(emails);
  }

  async markInterested(req: Request, res: Response) {
    const id = req.params.id;
    const result = await this.service.markInterested(id);
    res.json(result);
  }

  async searchEmails(req: Request, res: Response) {
    const q = req.query.q as string || '';
    const result = await this.service.search(q);
    res.json(result);
  }

  async triggerMockSync(req: Request, res: Response) {
    const result = await this.service.mockSync();
    res.json(result);
  }
}
