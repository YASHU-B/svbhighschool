import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET() {
  try {
    const { data, error } = await supabase.storage
      .from('gallery')
      .list('', {
        sortBy: { column: 'name', order: 'desc' },
      });

    if (error) throw error;

    const images = data
      .filter(file => file.name !== '.emptyFolderPlaceholder')
      .map(file => ({
        id: file.name,
        url: supabase.storage.from('gallery').getPublicUrl(file.name).data.publicUrl,
        title: file.name
      }));
    
    return NextResponse.json({ images });
  } catch (error) {
    console.error('Gallery GET Error:', error);
    return NextResponse.json({ error: 'Failed to read gallery' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File;
    if (!file) return NextResponse.json({ error: 'No file provided' }, { status: 400 });

    const buffer = await file.arrayBuffer();
    const fileName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.]/g, '_')}`;

    const { data, error } = await supabase.storage
      .from('gallery')
      .upload(fileName, buffer, {
        contentType: file.type,
        cacheControl: '3600'
      });

    if (error) throw error;

    const publicUrl = supabase.storage.from('gallery').getPublicUrl(fileName).data.publicUrl;

    return NextResponse.json({ 
      image: { id: fileName, url: publicUrl, title: fileName } 
    });
  } catch (error) {
    console.error('Gallery POST Error:', error);
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const fileName = searchParams.get('file');
    if (!fileName) return NextResponse.json({ error: 'No file specified' }, { status: 400 });

    const { error } = await supabase.storage
      .from('gallery')
      .remove([fileName]);
    
    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Gallery DELETE Error:', error);
    return NextResponse.json({ error: 'Delete failed' }, { status: 500 });
  }
}
