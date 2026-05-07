import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET() {
  try {
    const { data, error } = await supabase
      .from('admissions')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    return NextResponse.json({ admissions: data });
  } catch (error) {
    console.error('Failed to fetch admissions:', error);
    return NextResponse.json({ error: 'Failed to fetch admissions' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Syncing frontend field names (from AdmissionForm.tsx) with Supabase columns
    const { data, error } = await supabase
      .from('admissions')
      .insert([{
        student_name: body.studentName,
        parent_name: body.parentName,
        grade_applying_for: body.classApplying, // Mapped from classApplying
        phone_number: body.phone,               // Mapped from phone
        email: body.email || null,
        address: body.message || null,          // Using message as address/notes for now
        status: 'pending'
      }])
      .select();

    if (error) throw error;

    return NextResponse.json({ 
      message: 'Admission submitted successfully',
      id: data[0].id 
    });
  } catch (error) {
    console.error('Failed to submit admission:', error);
    return NextResponse.json({ error: 'Failed to submit admission' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400 });
    }

    const { error } = await supabase
      .from('admissions')
      .delete()
      .eq('id', id);

    if (error) throw error;

    return NextResponse.json({ message: 'Admission deleted successfully' });
  } catch (error) {
    console.error('Failed to delete admission:', error);
    return NextResponse.json({ error: 'Failed to delete admission' }, { status: 500 });
  }
}
