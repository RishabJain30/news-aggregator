const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',      // Default user for Postgres images
  host: 'localhost',     // It's running on your machine
  database: 'postgres',  // Default DB name
  password: 'secret',    // The password you set in the Docker command
  port: 5432,            // The port we mapped
});

// 2. The Connect Function
const connectDB = async () => {
  try {
    const client = await pool.connect();
    console.log("✅ Successfully connected to the PostgreSQL database!");
    
    // Always release the client back to the pool when done!
    client.release();
  } catch (err) {
    console.error("❌ Database connection failed:", err.message);
  }
};

module.exports = { pool, connectDB };