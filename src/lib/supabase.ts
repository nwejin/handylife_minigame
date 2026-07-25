import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Supabase 클라이언트 (브라우저용, publishable/anon 공개 키).
 * 환경변수: NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY
 * ⚠️ secret(service_role) 키는 절대 여기(NEXT_PUBLIC)에 넣지 말 것.
 */
const url = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").trim();
const anonKey = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "").trim();

function isValidHttpUrl(u: string): boolean {
  try {
    const p = new URL(u);
    return p.protocol === "http:" || p.protocol === "https:";
  } catch {
    return false;
  }
}

/** 랭킹 저장에 필요한 환경변수가 유효하게 채워졌는지 */
export const isSupabaseReady = isValidHttpUrl(url) && anonKey.length > 0;

/**
 * env가 비었거나 유효하지 않아도 createClient가 던지지 않도록(빌드 프리렌더
 * 보호) 유효할 때만 실제 값을 쓰고, 아니면 플레이스홀더로 생성만 한다.
 * 실제 DB 호출은 모두 isSupabaseReady로 차단한다.
 */
export const supabase: SupabaseClient = createClient(
  isSupabaseReady ? url : "https://placeholder.supabase.co",
  isSupabaseReady ? anonKey : "placeholder-anon-key",
);
