import { db } from "@/db";

// Components
import { SectionContainer } from "@/tp-kit/components/section-container";
import { BreadCrumbs } from "@/tp-kit/components/breadcrumbs";
import { ProductListWithFilters } from "@/components/product-list-with-filter";

export default async function Page() {
    const categories = await db.query.productCategoryTable.findMany({
        with: { products: true },
    });

    return (
        <main>
            <SectionContainer>
                <BreadCrumbs
                    className="my-0 font-montserrat"
                    items={[{ label: "Accueil", url: "/" }]}
                />
            </SectionContainer>

            <SectionContainer>
                <ProductListWithFilters categories={categories} />
            </SectionContainer>
        </main>
    );
}