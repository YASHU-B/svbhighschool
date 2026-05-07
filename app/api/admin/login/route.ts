import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(req: NextRequest) {
  try {
    const { username, password } = await req.json();

    const { data, error } = await supabase
      .from('admin_config')
      .select('*')
      .eq('id', 1)
      .single();

    if (error) throw error;

    if (username === data.username && password === data.password) {
      const response = NextResponse.json({ message: 'Login successful' });
      
      // Set an HTTP-only cookie for the session
      response.cookies.set('admin_session', 'authenticated', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 60 * 60 * 24, // 24 hours
        path: '/',
      });

      return response;
    }

    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
  } catch (error) {
    console.error('Login Error:', error);
    
    // Fallback for demo if table not setup
    const { username, password } = await req.json().catch(() => ({}));
    if (username === 'admin' && password === 'admin123') {
        const response = NextResponse.json({ message: 'Login successful (fallback)' });
        response.cookies.set('admin_session', 'authenticated', {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'strict',
          maxAge: 60 * 60 * 24,
          path: '/',
        });
        return response;
    }
    
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
