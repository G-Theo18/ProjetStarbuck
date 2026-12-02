import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import { db } from "@/db";

const querySchema = z.object({
    search: z.string().optional(),
    catId: z.array(z.coerce.number()),
});

export async function GET(request: NextRequest) {
    const { searchParams } = request.nextUrl;

    const result = querySchema.safeParse({
        search: searchParams.get("search") ?? undefined,
        catId: searchParams.getAll("catId"),
    });

    if (!result.success) {
        return NextResponse.json(
            { errors: z.flattenError(result.error) },
            { status: 400 }
        );
    }

    const { search, catId } = result.data;

    const categories = await db.query.productCategoryTable.findMany({
        where: catId.length > 0 ? { id: { in: catId } } : undefined,
        with: {
            products: {
                where: search ? { name: { ilike: `%${search}%` } } : undefined,
            },
        },
    });

    return NextResponse.json({
        params: { catId, search },
        categories,
    });
}