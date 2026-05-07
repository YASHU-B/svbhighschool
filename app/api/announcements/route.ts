import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET() {
  try {
    const { data, error } = await supabase
      .from('announcements')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    return NextResponse.json({ announcements: data });
  } catch (error) {
    console.error('Announcements GET Error:', error);
    return NextResponse.json({ error: 'Failed to read announcements' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const image = formData.get('image') as File | null;

    if (!image) {
      return NextResponse.json({ error: 'Please provide an image' }, { status: 400 });
    }

    const buffer = await image.arrayBuffer();
    const fileName = `${Date.now()}-${image.name.replace(/[^a-zA-Z0-9.]/g, '_')}`;

    // 1. Upload image to Storage
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('announcements')
      .upload(fileName, buffer, {
        contentType: image.type,
        cacheControl: '3600'
      });

    if (uploadError) throw uploadError;

    const publicUrl = supabase.storage.from('announcements').getPublicUrl(fileName).data.publicUrl;

    // 2. Insert record into Database
    const { data: dbData, error: dbError } = await supabase
      .from('announcements')
      .insert([{ image_url: publicUrl }])
      .select();

    if (dbError) throw dbError;

    return NextResponse.json({ announcement: dbData[0] });
  } catch (error) {
    console.error('Announcements POST Error:', error);
    return NextResponse.json({ error: 'Failed to create announcement' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) return NextResponse.json({ error: 'No ID specified' }, { status: 400 });

    // 1. Get image URL from DB to delete from Storage
    const { data, error: getError } = await supabase
      .from('announcements')
      .select('image_url')
      .eq('id', id)
      .single();

    if (data?.image_url) {
      const fileName = data.image_url.split('/').pop();
      if (fileName) {
        await supabase.storage.from('announcements').remove([fileName]);
      }
    }

    // 2. Delete from DB
    const { error: dbError } = await supabase
      .from('announcements')
      .delete()
      .eq('id', id);

    if (dbError) throw dbError;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Announcements DELETE Error:', error);
    return NextResponse.json({ error: 'Failed to delete announcement' }, { status: 500 });
  }
}
