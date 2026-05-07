import { supabase } from '../lib/supabase';

async function checkTables() {
  try {
    const { data, error } = await supabase.from('admin_users').select('*').limit(1);
    console.log('admin_users:', { data, error });
    
    const { data: data2, error: error2 } = await supabase.from('settings').select('*').limit(1);
    console.log('settings:', { data: data2, error: error2 });
  } catch (err) {
    console.error(err);
  }
}

checkTables();
