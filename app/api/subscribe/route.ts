import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/vlibe-db';
import { initializeDatabase } from '@/lib/db-setup';

let dbInitialized = false;

export async function POST(request: NextRequest) {
  try {
    // Initialize database tables on first API call
    if (!dbInitialized) {
      await initializeDatabase();
      dbInitialized = true;
    }

    const db = getDatabase();
    const body = await request.json();
    const { email, name } = body;

    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }

    // Check if email already exists
    const existing = await db.query('subscribers', {
      where: { email },
    });

    if (existing && existing.length > 0) {
      return NextResponse.json(
        { error: 'Email already subscribed' },
        { status: 400 }
      );
    }

    // Insert new subscriber
    const subscriber = await db.insert('subscribers', {
      email,
      name: name || null,
      subscribedAt: Date.now(),
    });

    return NextResponse.json({ success: true, data: subscriber });
  } catch (error) {
    console.error('Failed to save subscriber:', error);
    return NextResponse.json(
      { error: 'Failed to subscribe' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const db = getDatabase();
    const subscribers = await db.query('subscribers', {
      orderBy: 'subscribedAt',
      orderDirection: 'desc',
    });
    return NextResponse.json({ success: true, data: subscribers });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch subscribers' },
      { status: 500 }
    );
  }
}
