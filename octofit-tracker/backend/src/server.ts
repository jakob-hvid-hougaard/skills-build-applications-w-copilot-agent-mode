import app from './app.js';
import { apiBaseUrl } from './config/api.js';
import { connectDatabase } from './config/database.js';

const port = Number(process.env.PORT) || 8000;

app.listen(port, () => {
  console.log(`OctoFit API listening at ${apiBaseUrl}`);
});

connectDatabase().catch((error: Error) => {
  console.error(`MongoDB unavailable: ${error.message}`);
});