import type { Category } from "../models/Category";
import type { CreateCategory } from "../models/CreateCategory";
import { httpClient } from "./httpClient";

export const CategoryService = {
    list: async(): Promise<Category[]> => {
        const response = await httpClient.get<Category[]>("/categories");
        return response.data;
    },

    create: async(category: CreateCategory): Promise<void> =>{
        await httpClient.post("/categories", category)
    }
}