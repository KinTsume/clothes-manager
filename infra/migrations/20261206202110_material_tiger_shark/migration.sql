CREATE TABLE "clients" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"name" text NOT NULL,
	"updated_at" timestamp,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"deleted_at" timestamp
);
--> statement-breakpoint
CREATE TABLE "products" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"description" text NOT NULL,
	"cost" numeric NOT NULL,
	"price" numeric NOT NULL,
	"purchase_id" uuid NOT NULL,
	"updated_at" timestamp,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"deleted_at" timestamp
);
--> statement-breakpoint
CREATE TABLE "purchases" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"supplier" uuid NOT NULL,
	"count" integer NOT NULL,
	"price" numeric NOT NULL,
	"shipment_fee" numeric NOT NULL,
	"installment_fee" numeric NOT NULL,
	"updated_at" timestamp,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"deleted_at" timestamp
);
--> statement-breakpoint
CREATE TABLE "sales" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"client" uuid NOT NULL,
	"product" uuid NOT NULL,
	"discount" numeric NOT NULL,
	"amount_paid" numeric NOT NULL,
	"due_date" numeric NOT NULL,
	"updated_at" timestamp,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"deleted_at" timestamp
);
--> statement-breakpoint
CREATE TABLE "suppliers" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"name" text NOT NULL,
	"updated_at" timestamp,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"deleted_at" timestamp
);
--> statement-breakpoint
ALTER TABLE "products" ADD CONSTRAINT "products_purchase_id_purchases_id_fkey" FOREIGN KEY ("purchase_id") REFERENCES "purchases"("id");--> statement-breakpoint
ALTER TABLE "purchases" ADD CONSTRAINT "purchases_supplier_suppliers_id_fkey" FOREIGN KEY ("supplier") REFERENCES "suppliers"("id");--> statement-breakpoint
ALTER TABLE "sales" ADD CONSTRAINT "sales_client_clients_id_fkey" FOREIGN KEY ("client") REFERENCES "clients"("id");--> statement-breakpoint
ALTER TABLE "sales" ADD CONSTRAINT "sales_product_products_id_fkey" FOREIGN KEY ("product") REFERENCES "products"("id");