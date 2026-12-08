import { createClient } from '@supabase/supabase-js';

const supabaseUrl =
  (typeof import.meta !== 'undefined' &&
    import.meta.env &&
    import.meta.env.VITE_SUPABASE_URL) ||
  'https://pqgjmhoxgtyxazlsiili.supabase.co';

const supabaseAnonKey =
  (typeof import.meta !== 'undefined' &&
    import.meta.env &&
    import.meta.env.VITE_SUPABASE_ANON_KEY) ||
  'IKELKITE_SAVO_ANON_PUBLIC_RAKTA_CIA';

if (!supabaseAnonKey || supabaseAnonKey === 'IKELKITE_SAVO_ANON_PUBLIC_RAKTA_CIA') {
  console.warn(
    'Trūksta Supabase anon rakto: nurodykite VITE_SUPABASE_ANON_KEY arba įrašykite raktą į supabase.js.'
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);