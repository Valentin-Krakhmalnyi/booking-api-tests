import express from 'express';

const app = express();
app.use(express.json());

const hotels = [
  { id: 1, name: 'Hotel California' },
  { id: 2, name: 'Grand Budapest' },
];

app.get('/hotels', (_, res) => {
  res.json(hotels);
});

app.post('/booking', (req, res) => {
  const { hotelId, guestName } = req.body;
  if (!hotelId || !guestName) {
    return res.status(400).json({ error: 'Missing fields' });
  }
  res.status(201).json({ bookingId: Date.now() });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
app.get('/', (_, res) => {
    res.status(200).send('OK');
  });
  app.get('/booking/:id', (req, res) => {
    const { id } = req.params;
    if (id === '123') {
      return res.json({ bookingId: 123, hotelId: 1, guestName: 'Valentin' });
    }
    res.status(404).json({ error: 'Booking not found' });
  });
  