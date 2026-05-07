import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET(req: NextRequest) {
  try {
    // Check for session cookie
    const session = req.cookies.get('admin_session');
    if (!session || session.value !== 'authenticated') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { data, error } = await supabase
      .from('admin_config')
      .select('username')
      .eq('id', 1)
      .single();

    if (error) throw error;

    return NextResponse.json({ username: data.username });
  } catch (error) {
    console.error('Failed to fetch credentials:', error);
    // Return default if table not created yet to prevent crash
    return NextResponse.json({ username: 'admin' });
  }
}

export async function POST(req: NextRequest) {
  try {
    // Check for session cookie
    const session = req.cookies.get('admin_session');
    if (!session || session.value !== 'authenticated') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { username, password } = body;

    if (!username || !password) {
      return NextResponse.json({ error: 'Username and password are required' }, { status: 400 });
    }

    const { error } = await supabase
      .from('admin_config')
      .update({ username, password, updated_at: new Date().toISOString() })
      .eq('id', 1);

    if (error) throw error;

    return NextResponse.json({ message: 'Credentials updated successfully' });
  } catch (error) {
    console.error('Failed to update credentials:', error);
    return NextResponse.json({ error: 'Failed to update credentials' }, { status: 500 });
  }
}
