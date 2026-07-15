import { createClient } from "@supabase/supabase-js";

/**
 * Supabase 클라이언트 (브라우저용, anon 공개 키).
 * 환경변수: NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY
 * ⚠️ service_role 키는 절대 여기(NEXT_PUBLIC)에 넣지 말 것.
 */
const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

export const supabase = createClient(url, anonKey);

/** 랭킹 저장에 필요한 환경변수가 채워졌는지 */
export const isSupabaseReady = Boolean(url && anonKey);
