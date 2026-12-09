import express, { type ErrorRequestHandler } from 'express';
import { validateEmail } from '../src/emailValidation';

export const app = express();

app.use(express.json({ limit: '10kb' }));

app.post('/api/validate-email', (req, res) => {
  const body = req.body as { email?: unknown } | null;
  const email = body?.email;

  if (email === undefined || (email !== null && typeof email !== 'string')) {
    return res.status(400).json({ error: 'email must be a string or null' });
  }

  return res.json({ valid: validateEmail(email) });
});

app.use((_req, res) => {
  res.status(404).json({ error: 'Not found' });
});

const errorHandler: ErrorRequestHandler = (error, _req, res, next) => {
  if (res.headersSent) {
    next(error);
    return;
  }

  const statusCode =
    typeof error === 'object' &&
    error !== null &&
    'status' in error &&
    typeof error.status === 'number' &&
    error.status >= 400 &&
    error.status < 500
      ? error.status
      : 500;

  const message =
    statusCode === 400
      ? 'Invalid JSON body'
      : statusCode === 413
        ? 'Request body too large'
        : 'Internal server error';

  res.status(statusCode).json({ error: message });
};

app.use(errorHandler);