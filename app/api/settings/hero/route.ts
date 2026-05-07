import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET() {
  try {
    const { data: files, error } = await supabase.storage
      .from('settings')
      .list('');

    if (error) throw error;

    const heroFile = files.find(f => f.name === 'hero-bg.jpg');
    
    if (heroFile) {
      const { data } = supabase.storage.from('settings').getPublicUrl('hero-bg.jpg');
      return NextResponse.json({ url: data.publicUrl });
    }

    // Default fallback
    return NextResponse.json({ url: '/hero-bg.jpg' });
  } catch (error) {
    return NextResponse.json({ url: '/hero-bg.jpg' });
  }
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File;
    if (!file) return NextResponse.json({ error: 'No file provided' }, { status: 400 });

    const buffer = await file.arrayBuffer();

    const { error } = await supabase.storage
      .from('settings')
      .upload('hero-bg.jpg', buffer, {
        contentType: 'image/jpeg',
        upsert: true,
        cacheControl: '0' // Important to see changes immediately
      });

    if (error) throw error;

    const { data } = supabase.storage.from('settings').getPublicUrl('hero-bg.jpg');

    return NextResponse.json({ url: data.publicUrl });
  } catch (error) {
    console.error('Hero Update Error:', error);
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
  }
}
