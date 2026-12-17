import { snakeCase, text, uuid } from "drizzle-orm/pg-core";
import DatabaseTimestamps from "@/infra/timestamps";
import { sql } from "drizzle-orm";

export const suppliers = snakeCase.table("suppliers", {
  id: uuid()
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  name: text().notNull(),
  ...DatabaseTimestamps,
});
