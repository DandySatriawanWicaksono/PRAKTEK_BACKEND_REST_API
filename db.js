const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'pelanggan_db', // ✅ sesuai database kamu
  password: '1234567899',
  port: 5432,
});

module.exports = pool;