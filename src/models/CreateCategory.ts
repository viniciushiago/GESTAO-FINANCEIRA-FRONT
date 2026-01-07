import type { CategoryPurpose } from "./enums/CategoryPurpose";


export interface CreateCategory{
    description: string;
    categoryPurpose: CategoryPurpose;
};