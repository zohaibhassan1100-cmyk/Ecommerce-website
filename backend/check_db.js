require('dotenv').config();
const mysql = require('mysql2/promise');
(async () => {
  try {
    const pool = mysql.createPool({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      waitForConnections: true,
      connectionLimit: 1,
      queueLimit: 0,
    });
    const [lang] = await pool.query('SELECT COUNT(*) AS cnt FROM languages');
    const [cur] = await pool.query('SELECT COUNT(*) AS cnt FROM currencies');
    const [user] = await pool.query('SELECT COUNT(*) AS cnt FROM users');
    console.log('OK', { languages: lang[0].cnt, currencies: cur[0].cnt, users: user[0].cnt });
    await pool.end();
  } catch (e) {
    console.error('ERR', e.message);
    process.exit(1);
  }
})();
