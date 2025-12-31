import { createClient } from "@supabase/supabase-js"
import { auth } from "@clerk/nextjs/server"

export const createSupabaseClient = () => {
  // Supabase client creation logic here
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || "",
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY || "", {
        async accessToken(){
            return ((await auth()).getToken());
        }
    }
  )
}