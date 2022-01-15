const request = require('supertest');
const app = require('../src/index');

describe('API Endpoints', () => {
  it('should return 400 if rawJson is missing', async () => {
    const res = await request(app)
      .post('/api/format-json')
      .send({});
    expect(res.statusCode).toEqual(400);
    expect(res.body).toHaveProperty('error', 'rawJson string is required.');
  });

  it('should fast-path valid JSON without hitting LLM', async () => {
    const validJsonStr = '{"name": "test"}';
    const res = await request(app)
      .post('/api/format-json')
      .send({ rawJson: validJsonStr, mockData: false });
    
    expect(res.statusCode).toEqual(200);
    expect(res.body.healed).toBe(false);
    expect(res.body.result).toEqual({ name: 'test' });
  });

  it('should serve static files', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toEqual(200);
    expect(res.headers['content-type']).toMatch(/text\/html/);
  });
});
