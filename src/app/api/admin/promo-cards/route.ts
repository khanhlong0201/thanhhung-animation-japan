// src/app/api/admin/promo-cards/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { readFile, writeFile } from 'fs/promises';
import path from 'path';
import { PromoCard } from '@/lib/types';

const dataPath = path.join(process.cwd(), 'src', 'data', 'promo-cards.json');

async function getPromoCards(): Promise<PromoCard[]> {
  const fileContent = await readFile(dataPath, 'utf8');
  return JSON.parse(fileContent);
}

async function savePromoCards(cards: PromoCard[]): Promise<void> {
  await writeFile(dataPath, JSON.stringify(cards, null, 2), 'utf8');
}

export async function GET() {
  try {
    const cards = await getPromoCards();
    return NextResponse.json(cards);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch promo cards' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const newCard: PromoCard = await request.json();
    const cards = await getPromoCards();
    
    // Create new with ID
    cards.push({ ...newCard, id: Date.now().toString() });

    await savePromoCards(cards);
    return NextResponse.json({ success: true, card: newCard });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create promo card' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const updatedCard: PromoCard = await request.json();
    const cards = await getPromoCards();
    
    const index = cards.findIndex(c => c.id === updatedCard.id);
    if (index !== -1) {
      cards[index] = updatedCard;
    } else {
      return NextResponse.json({ error: 'Card not found' }, { status: 404 });
    }

    await savePromoCards(cards);
    return NextResponse.json({ success: true, card: updatedCard });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update promo card' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });

    const cards = await getPromoCards();
    const updatedCards = cards.filter(c => c.id !== id);
    
    await savePromoCards(updatedCards);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete promo card' }, { status: 500 });
  }
}
