import { Pool } from 'pg';
import dotenv from 'dotenv';
dotenv.config();

// Create a connection pool with database credentials
export const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASS,
  port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 5432,
  ssl: {
    rejectUnauthorized: false,
  },
});

// Test connection
pool.connect((err) => {
  if (err) {
    console.error('Connection error', err.stack);
  } else {
    console.log('Connected to the database');
  }
});
