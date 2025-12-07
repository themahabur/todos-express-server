import express, { Request, Response } from "express";
import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = 3000;
app.use(express.json());
// app.use(express.urlencoded());

const pool = new Pool({
  connectionString: `${process.env.ConnectionString}`,
});

const initDB = async () => {
  await pool.query(`  
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(100) NOT NULL UNIQUE,
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW()     
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS todos (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      title VARCHAR(255) NOT NULL,
      description TEXT,
      created_at TIMESTAMP DEFAULT NOW(), 
      updated_at TIMESTAMP DEFAULT NOW()     
    );
  `);

};

initDB();


app.get("/", (req: Request, res: Response) => {
  res.send(`Hello Dear Student! <br>
    Welcome to the Express server.`);
});

app.post("/", (req: Request, res: Response) => {
  console.log(req.body);

  res.status(200).json({
    success: true,
    message: "Api is running",
    data: req.body,
  });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
