import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",   // XAMPP password
  database: "Alamin",      // তোমার database নাম
});

export default pool;
