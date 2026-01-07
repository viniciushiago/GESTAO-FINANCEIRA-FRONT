import type { TransactionType } from "../models/enums/TransactionType";

export const TransactionTypeLabel: Record<TransactionType, string> = {
  Expense: "Despesa",
  Income: "Receita"
};