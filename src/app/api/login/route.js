import { NextResponse } from 'next/server';

export async function POST(request) {
  const { email, password } = await request.json();

  // Mock authentication for testing
  if (email === 'test@example.com' && password === 'password123') {
    return NextResponse.json({ user: { id: 1, email }, token: 'mock-token' });
  } else {
    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
  }
}
