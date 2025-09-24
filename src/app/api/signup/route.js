import { NextResponse } from 'next/server';

export async function POST(request) {
  const { name, email, password } = await request.json();

  // Mock signup for testing
  if (name && email && password) {
    return NextResponse.json({ user: { id: 1, name, email }, token: 'mock-token' });
  } else {
    return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
  }
}
