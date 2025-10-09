import dotenv from 'dotenv';
import { Pool } from 'pg';

dotenv.config();

const pool = new Pool({
  user: process.env.USERNAME_DB,
  password: process.env.PASSWORD,
  host: process.env.HOSTNAME,
  port: process.env.PORT_DB,
  database: process.env.DATABASE_NAME,
});

export default pool; 