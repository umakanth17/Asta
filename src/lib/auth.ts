import { cookies } from "next/headers";
import { verifySessionToken, type SessionPayload } from "./security";

export const SESSION_COOKIE_NAME = "sheetcraft_session";

export async function getCurrentSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(raw);
}
