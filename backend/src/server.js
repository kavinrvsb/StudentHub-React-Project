require('dotenv').config();
const app = require('./app');
const { testDatabaseConnection } = require('./config/db');

const port = Number(process.env.PORT || 5000);

async function start() {
  try {
    await testDatabaseConnection();
    console.log('MySQL database connected successfully.');
    app.listen(port, () => console.log(`StudentHub API running at http://localhost:${port}`));
  } catch (error) {
    console.error('Unable to connect to MySQL:', error.message);
    console.error('Check that MySQL is running and backend/.env has the correct credentials.');
    process.exit(1);
  }
}
start();
