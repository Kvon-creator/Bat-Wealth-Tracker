import { NextResponse } from "next/server";

import { SESSION_COOKIE } from "/workspaces/Bat-Wealth-Tracker/lib/auth.ts";

export async function POST() {
    const response = NextResponse.json({
        message: "Logged out"
    });

    response.cookies.set(SESSION_COOKIE, "", {
        httpOnly: true,
        secure:
            process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/",
        maxAge: 0
    });

    return response;
}