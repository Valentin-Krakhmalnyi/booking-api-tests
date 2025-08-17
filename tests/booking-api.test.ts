import { test, expect, request, APIRequestContext } from '@playwright/test';

test.describe('Booking API', () => {
  let apiContext: APIRequestContext;

  test.beforeAll(async ({ playwright }) => {
    apiContext = await request.newContext();
  });

  test('GET /hotels returns hotel list', async () => {
    const res = await apiContext.get('http://localhost:3000/hotels');
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.length).toBeGreaterThan(0);
  });

  test('POST /booking creates a booking', async () => {
    const res = await apiContext.post('http://localhost:3000/booking', {
      data: { hotelId: 1, guestName: 'Valentin' },
    });
    expect(res.status()).toBe(201);
    const data = await res.json();
    expect(data.bookingId).toBeDefined();
  });

  test('POST /booking with missing fields returns 400', async () => {
    const res = await apiContext.post('http://localhost:3000/booking', {
      data: { hotelId: 1 },
    });
    expect(res.status()).toBe(400);
  });
});
