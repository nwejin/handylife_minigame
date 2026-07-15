import { createClient } from "@supabase/supabase-js";

/**
 * Supabase 클라이언트 (브라우저용, anon 공개 키).
 * 환경변수: NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY
 * ⚠️ service_role 키는 절대 여기(NEXT_PUBLIC)에 넣지 말 것.
 */
const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

/** 랭킹 저장에 필요한 환경변수가 채워졌는지 */
export const isSupabaseReady = Boolean(url && anonKey);

/**
 * 환경변수가 비어 있으면 createClient가 "Invalid supabaseUrl"로 던져
 * 빌드(프리렌더)가 깨진다. 플레이스홀더로 생성만 하고, 실제 호출은
 * isSupabaseReady로 모두 차단한다.
 */
export const supabase = createClient(
  url || "https://placeholder.supabase.co",
  anonKey || "placeholder-anon-key",
);
