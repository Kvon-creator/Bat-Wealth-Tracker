import {
    NextResponse,
    type NextRequest
} from "next/server";

const SESSION_COOKIE =
    "bat_admin_session";

export function proxy(request: NextRequest) {
    const pathname =
        request.nextUrl.pathname;

    if (
        pathname === "/login" ||
        pathname === "/api/login"
    ) {
        return NextResponse.next();
    }

    const session =
        request.cookies.get(
            SESSION_COOKIE
        )?.value;

    const expectedSession =
        process.env.ADMIN_SESSION_TOKEN;

    if (
        !session ||
        !expectedSession ||
        session !== expectedSession
    ) {
        if (pathname.startsWith("/api/")) {
            return NextResponse.json(
                {
                    message: "Unauthorized"
                },
                {
                    status: 401
                }
            );
        }

        return NextResponse.redirect(
            new URL("/login", request.url)
        );
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        "/((?!_next/static|_next/image|favicon.ico).*)"
    ]
};