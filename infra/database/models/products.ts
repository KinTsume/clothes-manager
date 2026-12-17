import { decimal, snakeCase, text, uuid } from "drizzle-orm/pg-core";
import DatabaseTimestamps from "@/infra/timestamps";
import { sql, defineRelations } from "drizzle-orm";
import { purchases } from "./purchases";

export const products = snakeCase.table("products", {
  id: uuid()
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  description: text().notNull(),
  cost: decimal().notNull(),
  price: decimal().notNull(),
  purchase_id: uuid()
    .notNull()
    .references(() => purchases.id),
  ...DatabaseTimestamps,
});

export const relations = defineRelations(
  { purchases, products },
  (relation) => ({
    products: {
      purchases: relation.one.purchases({
        from: relation.products.purchase_id,
        to: relation.purchases.id,
      }),
    },
    purchases: {
      products: relation.many.products(),
    },
  }),
);
