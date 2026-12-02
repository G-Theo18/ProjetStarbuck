"use client";

import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import Link from "next/link";

import { ProductFilters } from "./product-filters";
import { ProductGrid } from "./product-grid";
import type { ProductFilterResult } from "@/app/type";
import type { ProductsCategoryData } from "@/tp-kit/data/products-category.data";

type Props = {
    categories: ProductsCategoryData[];
};

export function ProductListWithFilters({ categories: initialCategories }: Props) {
    const [categories, setCategories] = useState(initialCategories);
    const [isPending, startTransition] = useTransition();
    const requestId = useRef(0);
    const isFirstRender = useRef(true);

    const handleChange = useCallback(
        (filters: ProductFilterResult) => {
            if (isFirstRender.current) {
                isFirstRender.current = false;
                return;
            }

            const currentRequest = ++requestId.current;

            startTransition(async () => {
                const params = new URLSearchParams();

                if (filters.search) {
                    params.set("search", filters.search);
                }

                initialCategories
                    .filter((category) => filters.categoriesSlug.includes(category.slug))
                    .forEach((category) => params.append("catId", String(category.id)));

                const response = await fetch(`/api/product-filters?${params}`);
                const data = await response.json();

                if (currentRequest === requestId.current) {
                    setCategories(data.categories);
                }
            });
        },
        [initialCategories]
    );

    return (
        <div className="flex flex-col items-start gap-8 md:flex-row">
            <aside className="w-full shrink-0 md:w-1/5">
                <ProductFilters
                    categories={initialCategories}
                    onChange={handleChange}
                />
            </aside>

            <div className={`flex min-w-0 flex-1 flex-col gap-10 ${isPending ? "opacity-50" : ""}`}>
                {categories
                    .filter((category) => category.products.length > 0)
                    .map((category) => (
                        <section key={category.id} id={category.slug}>
                            <h2 className="mb-6 font-sans text-lg font-bold">
                                <Link 
                                    href={`/${category.slug}`} 
                                    className="link"
                                >
                                    {category.name} ({category.products.length})
                                </Link>
                            </h2>

                            <ProductGrid
                                products={category.products}
                                className="grid grid-cols-2 gap-8 lg:grid-cols-3"
                            />
                        </section>
                    ))}
            </div>
        </div>
    );
}