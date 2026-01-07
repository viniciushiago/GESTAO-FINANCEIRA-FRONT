import type { TransactionType } from "./enums/TransactionType";

export interface Transaction {
  id: number;
  description: string;
  amount: number;
  type: TransactionType;
  category: string;
  personId: number;
}