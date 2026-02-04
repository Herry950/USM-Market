// Configuration USM-Market
const USM_URL = "https://okrwjtuizyhhvigqdfbm.supabase.co";
const USM_KEY = "sb_publishable_ao_PKc_9fDXoSOsykDcnig_R2ah4b7s";

const supabaseClient = supabase.createClient(USM_URL, USM_KEY);

// On rend le client disponible pour tout le projet
window.itUSM = supabaseClient;