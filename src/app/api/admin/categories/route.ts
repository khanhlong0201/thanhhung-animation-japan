// src/app/api/admin/categories/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { readFile, writeFile } from 'fs/promises';
import path from 'path';
import { Category } from '@/lib/types';

const dataPath = path.join(process.cwd(), 'src', 'data', 'categories.json');

async function getCategories(): Promise<Category[]> {
  const fileContent = await readFile(dataPath, 'utf8');
  return JSON.parse(fileContent);
}

async function saveCategories(categories: Category[]): Promise<void> {
  await writeFile(dataPath, JSON.stringify(categories, null, 2), 'utf8');
}

export async function GET() {
  try {
    const categories = await getCategories();
    return NextResponse.json(categories);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch categories' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const newCategory: Category = await request.json();
    const categories = await getCategories();
    
    categories.push({ ...newCategory, id: `cat-${Date.now()}` });

    await saveCategories(categories);
    return NextResponse.json({ success: true, category: newCategory });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create category' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const updatedCategory: Category = await request.json();
    const categories = await getCategories();
    
    const index = categories.findIndex(c => c.id === updatedCategory.id);
    if (index !== -1) {
      categories[index] = updatedCategory;
    } else {
      return NextResponse.json({ error: 'Category not found' }, { status: 404 });
    }

    await saveCategories(categories);
    return NextResponse.json({ success: true, category: updatedCategory });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update category' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });

    const categories = await getCategories();
    const updatedCategories = categories.filter(c => c.id !== id);
    
    await saveCategories(updatedCategories);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete category' }, { status: 500 });
  }
}
