import { NextResponse } from "next/server";

import { SESSION_COOKIE } from "/workspaces/Bat-Wealth-Tracker/lib/auth.ts";

type LoginBody = {
    password?: unknown;
};

export async function POST(request: Request) {
    try {
        const body =
            (await request.json()) as LoginBody;

        const password =
            typeof body.password === "string"
                ? body.password
                : "";

        const expectedPassword =
            process.env.ADMIN_PASSWORD;

        const sessionToken =
            process.env.ADMIN_SESSION_TOKEN;

        if (
            !expectedPassword ||
            !sessionToken ||
            password !== expectedPassword
        ) {
            return NextResponse.json(
                {
                    message: "Invalid password"
                },
                {
                    status: 401
                }
            );
        }

        const response = NextResponse.json({
            message: "Login successful"
        });

        response.cookies.set(
            SESSION_COOKIE,
            sessionToken,
            {
                httpOnly: true,
                secure:
                    process.env.NODE_ENV ===
                    "production",
                sameSite: "strict",
                path: "/",
                maxAge: 60 * 60
            }
        );

        return response;
    } catch {
        return NextResponse.json(
            {
                message: "Unable to log in"
            },
            {
                status: 400
            }
        );
    }
}