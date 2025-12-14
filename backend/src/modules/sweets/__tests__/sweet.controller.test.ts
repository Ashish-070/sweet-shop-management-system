import request from 'supertest';
import app from '../../../app';

describe('Sweet Controller', () => {
  describe('GET /api/sweets', () => {
    it('should return all sweets', async () => {
      const response = await request(app).get('/api/sweets');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.pagination).toBeDefined();
    });

    it('should support pagination', async () => {
      const response = await request(app).get('/api/sweets?page=1&limit=5');

      expect(response.status).toBe(200);
      expect(response.body.pagination.page).toBe(1);
      expect(response.body.pagination.limit).toBe(5);
    });
  });

  describe('GET /api/sweets/:id', () => {
    it('should return a sweet by id', async () => {
      const response = await request(app).get('/api/sweets/1');

      expect([200, 404]).toContain(response.status);
      if (response.status === 200) {
        expect(response.body.success).toBe(true);
        expect(response.body.data.id).toBe(1);
      }
    });

    it('should return 404 for non-existent sweet', async () => {
      const response = await request(app).get('/api/sweets/99999');

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
    });
  });

  describe('GET /api/sweets/search', () => {
    it('should search sweets by name', async () => {
      const response = await request(app).get('/api/sweets/search?name=Cake');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
    });

    it('should search sweets by category', async () => {
      const response = await request(app).get('/api/sweets/search?category=Cake');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
    });
  });
});
