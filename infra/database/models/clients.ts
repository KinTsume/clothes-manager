import { snakeCase, text, uuid } from "drizzle-orm/pg-core";
import DatabaseTimestamps from "@/infra/timestamps";
import { sql } from "drizzle-orm";

export const clients = snakeCase.table("clients", {
  id: uuid()
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  name: text().notNull(),
  ...DatabaseTimestamps,
});
