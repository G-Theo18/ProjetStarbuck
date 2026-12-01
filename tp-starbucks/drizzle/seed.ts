import "dotenv/config";
import { db } from "@/db";
import { productTable, productCategoryTable } from "@/db/schema";
import { PRODUCTS_CATEGORY_DATA } from "@/tp-kit/data/products-category.data";

async function seed() {
    await db.insert(productCategoryTable).values(
        PRODUCTS_CATEGORY_DATA.map(({ id, name, slug }) => ({ id, name, slug }))
    );

    await db.insert(productTable).values(
        PRODUCTS_CATEGORY_DATA.flatMap((category) =>
            category.products.map((product) => ({
                ...product,
                categoryId: category.id,
            }))
        )
    );
}       

seed()
    .then(() =>  {
        process.exit(0);
    })
    .catch((error) => {
        console.error(error);
        process.exit(1);
    })