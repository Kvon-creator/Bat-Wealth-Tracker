import { prisma } from "@/lib/prisma";

export async function GET() {
    try {
        const assets = await prisma.asset.findMany({
            orderBy: {
                id: "asc"
            }
        });

        return Response.json(assets);
    } catch (error) {
        console.log(error);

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

export async function POST(request) {
    try {
        const body = await request.json();

        const name = body.name?.trim();
        const type = body.type?.trim();
        const value = Number(body.value);

        if (!name || !type || !Number.isFinite(value) || value < 0) {
            return Response.json(
                {
                    message: "Please enter valid asset information"
                },
                {
                    status: 400
                }
            );
        }

        const asset = await prisma.asset.create({
            data: {
                name: name,
                type: type,
                value: value
            }
        });

        return Response.json(asset, {
            status: 201
        });
    } catch (error) {
        console.log(error);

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