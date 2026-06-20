// ============================================
// JARVIS — sync.js
// Sincroniza el estado entre dispositivos vía Supabase.
// Reemplace SUPABASE_URL y SUPABASE_ANON_KEY con los suyos (ver SETUP.md).
// ============================================

const SUPABASE_URL = "TU_SUPABASE_URL_AQUI";
const SUPABASE_ANON_KEY = "TU_SUPABASE_ANON_KEY_AQUI";
const JARVIS_KEY = "sotomayor-jarvis"; // identificador único de su dashboard

let supabaseClient = null;

function getSupabase() {
  if (supabaseClient) return supabaseClient;
  if (typeof window.supabase === 'undefined') {
    console.warn('Supabase SDK no cargado. Agregue el script en el HTML.');
    return null;
  }
  if (SUPABASE_URL.includes('TU_SUPABASE')) {
    console.warn('Jarvis: configure SUPABASE_URL y SUPABASE_ANON_KEY en sync.js');
    return null;
  }
  supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  return supabaseClient;
}

// Guarda un bloque de datos bajo una sub-clave (ej: "tasks", "finance", "training")
async function jarvisSync(subKey, data) {
  const client = getSupabase();
  if (!client) {
    // Fallback: si no hay Supabase configurado, solo usa localStorage
    localStorage.setItem('jarvis_local_' + subKey, JSON.stringify(data));
    return;
  }
  localStorage.setItem('jarvis_local_' + subKey, JSON.stringify(data));
  try {
    await client.from('app_state').upsert({
      key: JARVIS_KEY + ':' + subKey,
      data: data,
      updated_at: new Date().toISOString()
    });
  } catch (e) {
    console.error('Error de sincronización:', e);
  }
}

// Carga un bloque de datos por su sub-clave
async function jarvisLoad(subKey, fallback) {
  const client = getSupabase();
  const local = localStorage.getItem('jarvis_local_' + subKey);
  const localData = local ? JSON.parse(local) : fallback;

  if (!client) return localData;

  try {
    const { data, error } = await client
      .from('app_state')
      .select('data')
      .eq('key', JARVIS_KEY + ':' + subKey)
      .maybeSingle();
    if (error || !data) return localData;
    localStorage.setItem('jarvis_local_' + subKey, JSON.stringify(data.data));
    return data.data;
  } catch (e) {
    return localData;
  }
}

// Suscripción en tiempo real — útil para actualizar la pantalla si cambia algo desde otro dispositivo
function jarvisSubscribe(subKey, callback) {
  const client = getSupabase();
  if (!client) return null;
  return client
    .channel('jarvis_' + subKey)
    .on('postgres_changes', {
      event: '*',
      schema: 'public',
      table: 'app_state',
      filter: `key=eq.${JARVIS_KEY}:${subKey}`
    }, (payload) => {
      if (payload.new && payload.new.data) callback(payload.new.data);
    })
    .subscribe();
}
