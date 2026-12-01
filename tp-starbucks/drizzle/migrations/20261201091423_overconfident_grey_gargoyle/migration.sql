CREATE TABLE "ProductCategory" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "ProductCategory_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"slug" text NOT NULL UNIQUE,
	"name" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "Product" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "Product_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"slug" text NOT NULL UNIQUE,
	"path" text NOT NULL UNIQUE,
	"name" text NOT NULL,
	"desc" text,
	"img" text NOT NULL,
	"price" real NOT NULL,
	"categoryId" integer NOT NULL
);
--> statement-breakpoint
ALTER TABLE "Product" ADD CONSTRAINT "Product_categoryId_ProductCategory_id_fkey" FOREIGN KEY ("categoryId") REFERENCES "ProductCategory"("id");