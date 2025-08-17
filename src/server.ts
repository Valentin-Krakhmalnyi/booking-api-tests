import express, { Request, Response } from 'express';

const app = express();
app.use(express.json());

app.get('/hotels', (req: Request, res: Response) => {
  res.json([
    { id: 1, name: 'Hotel California' },
    { id: 2, name: 'Grand Budapest' },
  ]);
});

app.post('/booking', (req: Request, res: Response) => {
  const { hotelId, guestName } = req.body;
  if (!hotelId || !guestName) {
    return res.status(400).json({ error: 'Missing fields' });
  }
  res.status(201).json({ bookingId: 123, hotelId, guestName });
});

export default app;
