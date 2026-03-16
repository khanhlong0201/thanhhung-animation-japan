// src/app/api/admin/products/route.ts
import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import { Product } from '@/lib/types';

const DATA_PATH = path.join(process.cwd(), 'src/data/products.json');

export async function GET() {
  try {
    const data = await fs.readFile(DATA_PATH, 'utf-8');
    return NextResponse.json(JSON.parse(data));
  } catch (error) {
    return NextResponse.json({ error: 'Failed to read data' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const newProduct = await request.json();
    const data = await fs.readFile(DATA_PATH, 'utf-8');
    const products: Product[] = JSON.parse(data);
    
    // Generate a unique ID
    const id = `prod-${Date.now()}`;
    const productWithId = { ...newProduct, id };
    
    products.push(productWithId);
    
    await fs.writeFile(DATA_PATH, JSON.stringify(products, null, 2));
    console.log(`Product created: ${id}`);
    return NextResponse.json(productWithId, { status: 201 });
  } catch (error) {
    console.error('Error in POST /api/admin/products:', error);
    return NextResponse.json({ error: 'Failed to create product', details: error instanceof Error ? error.message : String(error) }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const updatedProduct = await request.json();
    const data = await fs.readFile(DATA_PATH, 'utf-8');
    let products: Product[] = JSON.parse(data);
    
    const index = products.findIndex(p => p.id === updatedProduct.id);
    if (index === -1) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }
    
    products[index] = updatedProduct;
    
    await fs.writeFile(DATA_PATH, JSON.stringify(products, null, 2));
    console.log(`Product updated: ${updatedProduct.id}`);
    return NextResponse.json(updatedProduct);
  } catch (error) {
    console.error('Error in PUT /api/admin/products:', error);
    return NextResponse.json({ error: 'Failed to update product' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) return NextResponse.json({ error: 'ID is required' }, { status: 400 });

    const data = await fs.readFile(DATA_PATH, 'utf-8');
    let products: Product[] = JSON.parse(data);
    
    products = products.filter(p => p.id !== id);
    
    await fs.writeFile(DATA_PATH, JSON.stringify(products, null, 2));
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 });
  }
}
