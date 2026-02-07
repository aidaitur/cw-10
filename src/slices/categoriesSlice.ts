import { createSlice } from "@reduxjs/toolkit";
import api from "../api";
import type { Category, CategoryData } from "../types";
import type { AppDispatch } from "../app/store";
import { fetchTransactions } from "./transactionsSlice";

interface State {
    items: Category[];
}

const initialState: State = { items: [] };

const slice = createSlice({
    name: "categories",
    initialState,
    reducers: {
        setCategories(state, action: { payload: Category[] }) {
            state.items = action.payload;
        },
        addCategoryToState(state, action: { payload: Category }) {
            state.items.push(action.payload);
        },
        removeCategoryFromState(state, action: { payload: string }) {
            state.items = state.items.filter(c => c.id !== action.payload);
        }
    }
});

export const { setCategories, addCategoryToState, removeCategoryFromState } = slice.actions;

export const fetchCategoriesAsync = () => async (dispatch: AppDispatch) => {
    const res = await api.get("categories.json");
    if (!res.data) {
        dispatch(setCategories([]));
        return;
    }
    const categories: Category[] = Object.entries(res.data).map(([id, value]) => ({
        id,
        ...(value as CategoryData)
    }));
    dispatch(setCategories(categories));
};

export const addCategoryAsync = (cat: CategoryData) => async (dispatch: AppDispatch) => {
    const res = await api.post("categories.json", cat);
    const newCategory: Category = { id: res.data.name, ...cat };
    dispatch(addCategoryToState(newCategory));
};

export const deleteCategoryAsync = (id: string) => async (dispatch: AppDispatch) => {
    await api.delete(`categories/${id}.json`);

    const transactionsRes = await api.get("transactions.json");
    if (transactionsRes.data) {
        for (const key in transactionsRes.data) {
            if (transactionsRes.data[key].category === id) {
                await api.delete(`transactions/${key}.json`);
            }
        }
    }

    dispatch(removeCategoryFromState(id));
    dispatch(fetchTransactions());
};

export default slice.reducer;
