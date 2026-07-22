import { prisma } from "/workspaces/Bat-Wealth-Tracker/lib/prisma.ts";
import { isAuthenticated } from "/workspaces/Bat-Wealth-Tracker/lib/auth.ts";
import { validateAsset } from "/workspaces/Bat-Wealth-Tracker/lib/validation.ts";

type RouteContext = {
    params: Promise<{
        id: string;
    }>;
};

export async function PUT(
    request: Request,
    context: RouteContext
) {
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

        const parameters =
            await context.params;

        const id = Number(parameters.id);

        if (!Number.isInteger(id) || id < 1) {
            return Response.json(
                {
                    message: "Invalid asset ID"
                },
                {
                    status: 400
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
            await prisma.asset.update({
                where: {
                    id
                },
                data: result.asset
            });

        return Response.json(asset);
    } catch (error) {
        console.error(
            "PUT asset failed:",
            error
        );

        return Response.json(
            {
                message: "Failed to update asset"
            },
            {
                status: 500
            }
        );
    }
}

export async function DELETE(
    request: Request,
    context: RouteContext
) {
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

        const parameters =
            await context.params;

        const id = Number(parameters.id);

        if (!Number.isInteger(id) || id < 1) {
            return Response.json(
                {
                    message: "Invalid asset ID"
                },
                {
                    status: 400
                }
            );
        }

        await prisma.asset.delete({
            where: {
                id
            }
        });

        return Response.json({
            message: "Asset deleted"
        });
    } catch (error) {
        console.error(
            "DELETE asset failed:",
            error
        );

        return Response.json(
            {
                message: "Failed to delete asset"
            },
            {
                status: 500
            }
        );
    }
}