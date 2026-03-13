import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const alunosTable = pgTable("alunos", {
  id: serial("id").primaryKey(),
  nome: text("nome").notNull(),
  matricula: text("matricula").notNull().unique(),
  turma: text("turma").notNull(),
  criadoEm: timestamp("criado_em").defaultNow().notNull(),
});

export const insertAlunoSchema = createInsertSchema(alunosTable).omit({ id: true, criadoEm: true });
export type InsertAluno = z.infer<typeof insertAlunoSchema>;
export type Aluno = typeof alunosTable.$inferSelect;
