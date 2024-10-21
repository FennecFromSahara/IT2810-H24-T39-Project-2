import { Pool } from 'pg';
import dotenv from 'dotenv';
dotenv.config();

// Create a connection pool with database credentials
export const pool = new Pool({
  user: 'postgres',
  host: 'it2810-39.idi.ntnu.no',
  database: 'imdb',
  password: process.env.DB_PASSWORD, // Use environment variables for security
  port: 5432,
  ssl: {
    rejectUnauthorized: false, // Ensure SSL connection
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
