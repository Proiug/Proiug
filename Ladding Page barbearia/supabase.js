// Conexão com o Supabase (banco de dados da SK Barbearia)
// A chave "publishable" foi feita para ficar no front-end.
// A proteção dos dados é feita pelas regras (RLS) das tabelas no painel do Supabase.

const SUPABASE_URL = 'https://jfnjdinuxlnonfxlxyod.supabase.co';
const SUPABASE_KEY = 'sb_publishable_6MXOnDPoRANPmCbTtC6ErA_t0Zlxx43';

// "window.supabase" é a biblioteca carregada no Index.html
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
