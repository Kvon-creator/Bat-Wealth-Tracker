import { cookies } from "next/headers";

export const SESSION_COOKIE =
    "bat_admin_session";

export async function isAuthenticated():
Promise<boolean> {
    const cookieStore = await cookies();

    const session =
        cookieStore.get(SESSION_COOKIE)?.value;

    const expectedSession =
        process.env.ADMIN_SESSION_TOKEN;

    if (!session || !expectedSession) {
        return false;
    }

    return session === expectedSession;
}