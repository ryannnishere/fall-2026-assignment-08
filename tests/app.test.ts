import { describe, it, expect } from 'vitest';
import supertest from 'supertest';
import { app } from '../src/app.js';

const request = supertest(app);

const INVALID = { error: 'Invalid operands' };

// ============================================================
// Health endpoint — example provided, do not modify
// ============================================================
describe('GET /health', () => {
  it('should return 200 OK', async () => {
    const res = await request.get('/health');
    expect(res.statusCode).toEqual(200);
  });
});

// ============================================================
// add
// ============================================================
describe('GET /api/v1/add', () => {
  it('should return the sum of two numbers', async () => {
    const res = await request.get('/api/v1/add').query({ a: '10', b: '5' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 15 });
  });

  it('should handle negative numbers', async () => {
    const res = await request.get('/api/v1/add').query({ a: '-10', b: '4' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: -6 });
  });

  it('should return 400 if operands are missing', async () => {
    const res = await request.get('/api/v1/add').query({ a: '10' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual(INVALID);
  });

  it('should return 400 if operands are not numbers', async () => {
    const res = await request.get('/api/v1/add').query({ a: 'foo', b: '2' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual(INVALID);
  });
});

// ============================================================
// subtract
// ============================================================
describe('GET /api/v1/subtract', () => {
  it('should return the difference of two numbers', async () => {
    const res = await request.get('/api/v1/subtract').query({ a: '10', b: '5' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 5 });
  });

  it('should handle negative numbers', async () => {
    const res = await request.get('/api/v1/subtract').query({ a: '-10', b: '-4' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: -6 });
  });

  it('should return 400 if operands are missing', async () => {
    const res = await request.get('/api/v1/subtract').query({ b: '5' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual(INVALID);
  });

  it('should return 400 if operands are not numbers', async () => {
    const res = await request.get('/api/v1/subtract').query({ a: '5', b: 'bar' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual(INVALID);
  });
});

// ============================================================
// multiply
// ============================================================
describe('GET /api/v1/multiply', () => {
  it('should return the product of two numbers', async () => {
    const res = await request.get('/api/v1/multiply').query({ a: '6', b: '7' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 42 });
  });

  it('should handle negative numbers', async () => {
    const res = await request.get('/api/v1/multiply').query({ a: '-6', b: '7' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: -42 });
  });

  it('should return 400 if operands are missing', async () => {
    const res = await request.get('/api/v1/multiply');
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual(INVALID);
  });

  it('should return 400 if operands are not numbers', async () => {
    const res = await request.get('/api/v1/multiply').query({ a: '3', b: 'x1' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual(INVALID);
  });
});

// ============================================================
// divide
// ============================================================
describe('GET /api/v1/divide', () => {
  it('should return the quotient of two numbers', async () => {
    const res = await request.get('/api/v1/divide').query({ a: '10', b: '4' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 2.5 });
  });

  it('should handle negative numbers', async () => {
    const res = await request.get('/api/v1/divide').query({ a: '-10', b: '2' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: -5 });
  });

  it('should return 400 if operands are missing', async () => {
    const res = await request.get('/api/v1/divide').query({ a: '10' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual(INVALID);
  });

  it('should return 400 if operands are not numbers', async () => {
    const res = await request.get('/api/v1/divide').query({ a: 'foo', b: '2' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual(INVALID);
  });

  it('should return 400 when b is 0 (division by zero)', async () => {
    const res = await request.get('/api/v1/divide').query({ a: '10', b: '0' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Division by zero' });
  });
});