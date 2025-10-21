import { Application } from 'express';
import { EmailController } from './controllers/emailController';

export function setupRoutes(app: Application) {
  const emailController = new EmailController();
  app.get('/health', (req, res) => res.json({ status: 'ok' }));
  app.get('/emails', emailController.listEmails.bind(emailController));
  app.post('/emails/:id/mark-interested', emailController.markInterested.bind(emailController));
  app.get('/search', emailController.searchEmails.bind(emailController));
  app.post('/mock/sync', emailController.triggerMockSync.bind(emailController));
}
