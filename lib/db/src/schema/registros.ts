import { pgTable, serial, integer, text, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { alunosTable } from "./alunos";
import { relations } from "drizzle-orm";

export const registrosTable = pgTable("registros", {
  id: serial("id").primaryKey(),
  alunoId: integer("aluno_id").notNull().references(() => alunosTable.id, { onDelete: "cascade" }),
  tipo: text("tipo", { enum: ["entrada", "saida"] }).notNull(),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
});

export const registrosRelations = relations(registrosTable, ({ one }) => ({
  aluno: one(alunosTable, {
    fields: [registrosTable.alunoId],
    references: [alunosTable.id],
  }),
}));

export const alunosRelations = relations(alunosTable, ({ many }) => ({
  registros: many(registrosTable),
}));

export const insertRegistroSchema = createInsertSchema(registrosTable).omit({ id: true, timestamp: true });
export type InsertRegistro = z.infer<typeof insertRegistroSchema>;
export type Registro = typeof registrosTable.$inferSelect;
