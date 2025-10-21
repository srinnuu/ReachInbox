import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { setupRoutes } from './routes';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

setupRoutes(app);

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`ReachInbox backend listening on port ${port}`);
});
