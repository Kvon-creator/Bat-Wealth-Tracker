import { prisma } from "@/lib/prisma";

export async function PUT(request, context) {
    try {
        const parameters = await context.params;
        const id = Number(parameters.id);
        const body = await request.json();

        const name = body.name?.trim();
        const type = body.type?.trim();
        const value = Number(body.value);

        if (
            !Number.isInteger(id) ||
            !name ||
            !type ||
            !Number.isFinite(value) ||
            value < 0
        ) {
            return Response.json(
                {
                    message: "Please enter valid asset information"
                },
                {
                    status: 400
                }
            );
        }

        const asset = await prisma.asset.update({
            where: {
                id: id
            },
            data: {
                name: name,
                type: type,
                value: value
            }
        });

        return Response.json(asset);
    } catch (error) {
        console.log(error);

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

export async function DELETE(request, context) {
    try {
        const parameters = await context.params;
        const id = Number(parameters.id);

        if (!Number.isInteger(id)) {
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
                id: id
            }
        });

        return Response.json({
            message: "Asset deleted"
        });
    } catch (error) {
        console.log(error);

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