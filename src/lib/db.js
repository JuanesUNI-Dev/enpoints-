// lib/db.js

import { Pool } from "pg";

let _pool;

// Función para inicializar el pool una sola vez (Singleton Pattern)
export function getPool() {
  if (!_pool) {
    if (!process.env.DATABASE_URL) {
      // Mensaje de error útil si olvidamos la variable de entorno
      throw new Error("DATABASE_URL no definida. ¡Revisa tu .env.local!");
    }
    _pool = new Pool({
      connectionString: process.env.DATABASE_URL,
    });
    
    // Captura errores fatales del pool (p. ej., conexión perdida)
    _pool.on('error', (err) => {
        console.error('¡ERROR FATAL DE POSTGRESQL EN EL POOL!', err.message, err);
    });
  }
  return _pool;
}

// Función central para ejecutar cualquier consulta SQL
export async function query(text, params) {
    const pool = getPool();
    try {
        return await pool.query(text, params);
    } catch (error) {
        // Diagnóstico en la terminal para errores comunes de la DB
        console.error("--- ERROR EN LA CONSULTA SQL ---");
        console.error("Consulta fallida:", text);
        console.error("Error PostgreSQL detallado:", error.message);
        throw error; 
    }
}