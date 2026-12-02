import { notFound } from "next/navigation";
import { db } from "@/db";
import { PRODUCTS_CATEGORY_DATA, type ProductsCategoryData } from "@/tp-kit/data/products-category.data";
import { cache } from "react";

export default function getProductCategories(): ProductsCategoryData[] {
    return PRODUCTS_CATEGORY_DATA;
}

export const getCategoryFromSlug = cache(async (slug: string) => {
    const category = await db.query.productCategoryTable.findFirst({
        where: { slug },
        with: { products: true },
    });

    if (!category) {
        notFound();
    }
    
    console.log("call")

    return category;
});

export const getProductFromSlug = cache(async (categorySlug: string, productSlug: string) => {
        const product = await db.query.productTable.findFirst({
            where: { path: `${categorySlug}/${productSlug}` },
            with: {
                category: {
                    with: {
                        products: {
                            where: { slug: { ne: productSlug } },
                        },
                    },
                },
            },
        });

        if (!product || !product.category) {
            notFound();
        }

        console.log("call")

        return { ...product, category: product.category };
    }
)
