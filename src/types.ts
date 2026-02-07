export type CategoryType = "income" | "expense";

export interface CategoryData {
    name: string;
    type: CategoryType;
}

export interface Category extends CategoryData {
    id: string;
}

export interface TransactionData {
    category: string;
    amount: number;
    createdAt: string;
}

export interface Transaction extends TransactionData {
    id: string;
}
