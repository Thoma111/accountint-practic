const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'accounting_practic',
  // Если пароль в .env пустой, попробуем 'postgres' (стандартный)
  password: process.env.DB_PASSWORD || 'postgres', 
  port: process.env.DB_PORT || 5432,
});

// Экспортируем сам pool
module.exports = pool;