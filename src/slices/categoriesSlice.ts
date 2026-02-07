import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../api";
import type { Category, CategoryData } from "../types";

interface State {
    items: Category[];
}

const initialState: State = { items: [] };

export const fetchCategories = createAsyncThunk<Category[], void>(
    "categories/fetch",
    async () => {
        const { data } = await api.get("/categories");
        return data;
    }
);

export const addCategory = createAsyncThunk<Category, CategoryData>(
    "categories/add",
    async (category) => {
        const { data } = await api.post("/categories", category);
        return data;
    }
);

export const deleteCategory = createAsyncThunk<string, string>(
    "categories/delete",
    async (id) => {
        await api.delete(`/categories/${id}`);
        return id;
    }
);

const slice = createSlice({
    name: "categories",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchCategories.fulfilled, (state, action) => {
            state.items = action.payload;
        });
        builder.addCase(addCategory.fulfilled, (state, action) => {
            state.items.push(action.payload);
        });
        builder.addCase(deleteCategory.fulfilled, (state, action) => {
            state.items = state.items.filter(cat => cat.id !== action.payload);
        });
    },
});

export default slice.reducer;
