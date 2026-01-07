import type { CreateTransaction } from "../models/CreateTransaction";
import type { Transaction } from "../models/Transaction";
import { httpClient } from "./httpClient";

export const transactionService = {
    async list(): Promise<Transaction[]>{
        const response = await httpClient.get("/transactions");
        return response.data;
    },

    async create(transaction: Omit<CreateTransaction, "id">): Promise<void>{
        await httpClient.post("/transactions", transaction)
    }
}