import { decimal, snakeCase, uuid } from "drizzle-orm/pg-core";
import DatabaseTimestamps from "@/infra/timestamps";
import { sql, defineRelations } from "drizzle-orm";
import { clients } from "./clients";
import { products } from "./products";

export const sales = snakeCase.table("sales", {
  id: uuid()
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  client: uuid()
    .notNull()
    .references(() => clients.id),
  product: uuid()
    .notNull()
    .references(() => products.id),
  discount: decimal().notNull(),
  amount_paid: decimal().notNull(),
  due_date: decimal().notNull(),
  ...DatabaseTimestamps,
});

export const relations = defineRelations(
  { clients, products, sales },
  (relation) => ({
    sales: {
      clients: relation.one.clients({
        from: relation.sales.client,
        to: relation.clients.id,
      }),
      products: relation.one.products({
        from: relation.sales.product,
        to: relation.products.id,
      }),
    },
    clients: {
      sales: relation.many.sales(),
    },
    products: {
      sales: relation.one.sales(),
    },
  }),
);
