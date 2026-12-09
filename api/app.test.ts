import { describe, expect, it } from '@jest/globals';
import request from 'supertest';
import { app } from './app';

describe('POST /api/validate-email', () => {
  it.each([
    ['valid email', 'person@example.com', true],
    ['invalid email', 'not-an-email', false],
    ['empty email', '', false],
    ['null email', null, false],
  ])('returns the validation result for a %s', async (_label, email, valid) => {
    const response = await request(app).post('/api/validate-email').send({ email });

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ valid });
  });

  it('rejects a missing email with a client error', async () => {
    const response = await request(app).post('/api/validate-email').send({});

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: 'email must be a string or null' });
  });

  it('rejects non-string email values', async () => {
    const response = await request(app).post('/api/validate-email').send({ email: 42 });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: 'email must be a string or null' });
  });

  it('returns a structured error for malformed JSON', async () => {
    const response = await request(app)
      .post('/api/validate-email')
      .set('Content-Type', 'application/json')
      .send('{"email":');

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: 'Invalid JSON body' });
  });

  it('returns a 404 for unknown routes', async () => {
    const response = await request(app).get('/not-found');

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: 'Not found' });
  });
});