import type { CategoryPurpose } from "./enums/CategoryPurpose";

export interface Category {
    id : number;
    description : string;
    categoryPurpose : CategoryPurpose;
};