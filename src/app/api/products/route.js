// app/api/products/route.js

import { NextResponse } from 'next/server';
import { query } from '../../../lib/db'; // ⚠️ Ajusta esta ruta si es necesario

// ----------------------------------------------------------------------
// 1. Listar productos (GET /api/products)
// ----------------------------------------------------------------------
export async function GET() {
  try {
    // Devuelve todos los productos ordenados por fecha de creación
    const result = await query('SELECT * FROM products ORDER BY created_at DESC');
    
    // Retorna el listado (el array de filas) con estado 200
    return NextResponse.json(result.rows, { status: 200 });

  } catch (error) {
    // Captura cualquier error de la DB y devuelve 500
    return NextResponse.json({ message: 'Error interno del servidor al listar productos.' }, { status: 500 });
  }
}

// ----------------------------------------------------------------------
// 2. Crear producto (POST /api/products)
// ----------------------------------------------------------------------
export async function POST(request) {
  try {
    const { name, description, price, stock } = await request.json();

    // Requisito: name y price son OBLIGATORIOS (Validación 400 Bad Request)
    if (!name || !price) {
        return NextResponse.json({ message: 'El nombre y el precio son obligatorios.' }, { status: 400 });
    }
    
    // SQL con parámetros ($1, $2, etc.) para prevenir inyección SQL
    const text = `
        INSERT INTO products(name, description, price, stock) 
        VALUES($1, $2, $3, $4) 
        RETURNING *; // El requisito pide que retornemos los datos creados
    `;
    const values = [
        name, 
        description || null, 
        parseFloat(price), // Aseguramos que price es un número
        stock ? parseInt(stock) : 0
    ];

    const result = await query(text, values);
    
    // Retorna el mensaje de confirmación con los datos creados (estado 201 Created)
    return NextResponse.json({ 
        message: 'Producto creado exitosamente.', 
        product: result.rows[0]
    }, { status: 201 });

  } catch (error) {
    // Captura errores de la DB, conversión de tipos, etc.
    return NextResponse.json({ message: 'Error interno del servidor al crear el producto.' }, { status: 500 });
  }
}