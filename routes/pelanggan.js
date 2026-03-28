const express = require('express');
const router = express.Router();
const pool = require('../db');


// ✅ GET ALL
router.get('/', async (req, res) => {
  const result = await pool.query('SELECT * FROM pelanggan');
  res.json(result.rows);
});


// ✅ GET BY ID
router.get('/:id', async (req, res) => {
  const result = await pool.query(
    'SELECT * FROM pelanggan WHERE id=$1',
    [req.params.id]
  );
  res.json(result.rows[0]);
});


// ✅ POST
router.post('/', async (req, res) => {
  const { nama, email, telepon, alamat_rumah } = req.body;

  const result = await pool.query(
    'INSERT INTO pelanggan (nama, email, telepon, alamat_rumah) VALUES ($1,$2,$3,$4) RETURNING *',
    [nama, email, telepon, alamat_rumah]
  );

  res.json(result.rows[0]);
});


// ✅ PUT
router.put('/:id', async (req, res) => {
  const { nama, email, telepon, alamat_rumah } = req.body;

  const result = await pool.query(
    'UPDATE pelanggan SET nama=$1, email=$2, telepon=$3, alamat_rumah=$4 WHERE id=$5 RETURNING *',
    [nama, email, telepon, alamat_rumah, req.params.id]
  );

  res.json(result.rows[0]);
});


// ✅ DELETE (AMAN karena tidak ada relasi)
router.delete('/:id', async (req, res) => {
  await pool.query('DELETE FROM pelanggan WHERE id=$1', [req.params.id]);
  res.json({ message: 'Data berhasil dihapus' });
});

module.exports = router;