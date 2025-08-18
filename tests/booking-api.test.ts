import { test, expect, request, APIRequestContext } from '@playwright/test';

test.describe('Booking API', () => {
  const baseURL = 'http://localhost:3000';
  let apiContext: APIRequestContext;

  test.beforeAll(async () => {
    apiContext = await request.newContext();
  });

  test('GET /hotels returns hotel list', async () => {
    const res = await apiContext.get(`${baseURL}/hotels`);
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.length).toBeGreaterThan(0);
  });

  test('POST /booking creates a booking', async () => {
    const res = await apiContext.post(`${baseURL}/booking`, {
      data: { hotelId: 1, guestName: 'Valentin' },
    });
    expect(res.status()).toBe(201);
    const data = await res.json();
    expect(data.bookingId).toBeDefined();
  });

  test('POST /booking with missing fields returns 400', async () => {
    const res = await apiContext.post(`${baseURL}/booking`, {
      data: { hotelId: 1 },
    });
    expect(res.status()).toBe(400);
  });

  test('GET /booking/:id returns booking details', async () => {
    const res = await apiContext.get(`${baseURL}/booking/123`);
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.bookingId).toBe(123);
  });
});
