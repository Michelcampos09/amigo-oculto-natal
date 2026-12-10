import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://zdhfydosdvbmhewjrpnu.supabase.co'
const supabaseKey = 'sb_publishable_sQM-miOsJFYnjlPaRtTLmA_G3Wowr9S'

export const supabase = createClient(supabaseUrl, supabaseKey)