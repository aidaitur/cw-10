import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../api";
import type { Transaction } from "../types";

interface State {
    items: Transaction[];
}

const initialState: State = {
    items: [],
};

export const fetchTransactions = createAsyncThunk(
    "transactions/fetch",
    async () => {
        const res = await api.get("/transactions.json");

        const data = res.data || {};

        return Object.keys(data).map(id => ({
            id,
            ...data[id],
        }));
    }
);

export const addTransactionAsync = createAsyncThunk(
    "transactions/add",
    async (transaction: Omit<Transaction, "id">) => {
        const res = await api.post("/transactions.json", transaction);

        return {
            id: res.data.name,
            ...transaction,
        };
    }
);

export const deleteTransaction = createAsyncThunk(
    "transactions/delete",
    async (id: string) => {
        await api.delete(`/transactions/${id}.json`);
        return id;
    }
);

const transactionsSlice = createSlice({
    name: "transactions",
    initialState,
    reducers: {},
    extraReducers: builder => {
        builder.addCase(fetchTransactions.fulfilled, (state, action) => {
            state.items = action.payload;
        });

        builder.addCase(addTransactionAsync.fulfilled, (state, action) => {
            state.items.push(action.payload);
        });

        builder.addCase(deleteTransaction.fulfilled, (state, action) => {
            state.items = state.items.filter(t => t.id !== action.payload);
        });
    },
});

export default transactionsSlice.reducer;
