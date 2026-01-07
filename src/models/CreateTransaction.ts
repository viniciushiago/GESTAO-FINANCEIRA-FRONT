import type { TransactionType } from "./enums/TransactionType";

export interface CreateTransaction{
    description: string;
    amount: number;
    type: TransactionType;
    categoryId: number;
    personId: number;
};