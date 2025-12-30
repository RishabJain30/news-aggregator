const { connectDB, pool } = require('./db');

async function test() {
    await connectDB();
    // Close the pool so the script ends (otherwise it hangs waiting for connections)
    await pool.end();
}

test();