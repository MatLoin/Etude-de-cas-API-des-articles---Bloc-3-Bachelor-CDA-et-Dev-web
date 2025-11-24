const request = require('supertest');
const mockingoose = require('mockingoose');
const app = require('../server'); 
const Article = require('../api/articles/articles.schema');

describe('Articles API', () => {
  afterEach(() => {
    mockingoose.resetAll();
  });

  it('POST /api/articles -> 201', async () => {
    const newArticle = { _id: '507f191e810c19729de860ea', title: 'T', content: 'C', status: 'draft', user: '507f191e810c19729de860eb' };
    mockingoose(Article).toReturn(newArticle, 'save');

    const token = 'Bearer VALID_JWT_FOR_TEST';
    const res = await request(app)
      .post('/api/articles')
      .set('Authorization', token)
      .send({ title: 'T', content: 'C' });

    expect(res.status).toBe(201);
    expect(res.body.title).toBe('T');
  });

  it('PUT /api/articles/:id -> 200 (admin)', async () => {
    const existing = { _id: '507f191e810c19729de860ea', title: 'Old', content: 'Old', status: 'draft', user: '507f191e810c19729de860eb' };
    const updated = { ...existing, title: 'New' };
    mockingoose(Article).toReturn(existing, 'findOne');
    mockingoose(Article).toReturn(updated, 'findOneAndUpdate');

    const token = 'Bearer ADMIN_JWT_FOR_TEST';
    const res = await request(app)
      .put('/api/articles/507f191e810c19729de860ea')
      .set('Authorization', token)
      .send({ title: 'New' });

    expect(res.status).toBe(200);
    expect(res.body.title).toBe('New');
  });

  it('DELETE /api/articles/:id -> 204 (admin)', async () => {
    const existing = { _id: '507f191e810c19729de860ea', title: 'Old' };
    mockingoose(Article).toReturn(existing, 'findOneAndDelete');

    const token = 'Bearer ADMIN_JWT_FOR_TEST';
    const res = await request(app)
      .delete('/api/articles/507f191e810c19729de860ea')
      .set('Authorization', token);

    expect(res.status).toBe(204);
  });
});
