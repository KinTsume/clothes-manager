import { decimal, integer, snakeCase, uuid } from "drizzle-orm/pg-core";
import DatabaseTimestamps from "@/infra/timestamps";
import { sql, defineRelations } from "drizzle-orm";
import { suppliers } from "./suppliers";

export const purchases = snakeCase.table("purchases", {
  id: uuid()
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  supplier: uuid()
    .notNull()
    .references(() => suppliers.id),
  count: integer().notNull(),
  price: decimal().notNull(),
  shipment_fee: decimal().notNull(),
  installment_fee: decimal().notNull(),
  ...DatabaseTimestamps,
});

export const relations = defineRelations(
  { suppliers, purchases },
  (relation) => ({
    purchases: {
      suppliers: relation.one.suppliers({
        from: relation.purchases.supplier,
        to: relation.suppliers.id,
      }),
    },
    suppliers: {
      purchases: relation.many.purchases(),
    },
  }),
);
