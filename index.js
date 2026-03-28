const express = require('express');
const app = express();
const cors = require('cors');

app.use(cors());
app.use(express.json());

// routes
const pelangganRoutes = require('./routes/pelanggan');
app.use('/pelanggan', pelangganRoutes);

app.get('/', (req, res) => {
  res.send('API Pelanggan Aktif!');
});

app.listen(3000, () => {
  console.log('Server jalan di http://localhost:3000');
});