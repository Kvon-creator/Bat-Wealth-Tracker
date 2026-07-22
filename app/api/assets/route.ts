import { prisma } from "/workspaces/Bat-Wealth-Tracker/lib/prisma.ts";
import { isAuthenticated } from "/workspaces/Bat-Wealth-Tracker/lib/auth.ts";
import { validateAsset } from "/workspaces/Bat-Wealth-Tracker/lib/validation.ts";

export async function GET() {
    try {
        const authenticated =
            await isAuthenticated();

        if (!authenticated) {
            return Response.json(
                {
                    message: "Unauthorized"
                },
                {
                    status: 401
                }
            );
        }

        const assets =
            await prisma.asset.findMany({
                orderBy: {
                    id: "asc"
                }
            });

        return Response.json(assets);
    } catch (error) {
        console.error(
            "GET assets failed:",
            error
        );

        return Response.json(
            {
                message: "Failed to get assets"
            },
            {
                status: 500
            }
        );
    }
}

export async function POST(request: Request) {
    try {
        const authenticated =
            await isAuthenticated();

        if (!authenticated) {
            return Response.json(
                {
                    message: "Unauthorized"
                },
                {
                    status: 401
                }
            );
        }

        const body: unknown =
            await request.json();

        const result = validateAsset(body);

        if (!result.valid) {
            return Response.json(
                {
                    message: result.message
                },
                {
                    status: 400
                }
            );
        }

        const asset =
            await prisma.asset.create({
                data: result.asset
            });

        return Response.json(asset, {
            status: 201
        });
    } catch (error) {
        console.error(
            "POST asset failed:",
            error
        );

        return Response.json(
            {
                message: "Failed to save asset"
            },
            {
                status: 500
            }
        );
    }
}