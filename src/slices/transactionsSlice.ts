import { createSlice } from "@reduxjs/toolkit";
import api from "../api";
import type { Transaction, TransactionData } from "../types";
import type { AppDispatch } from "../app/store";

interface State {
    items: Transaction[];
}

const initialState: State = { items: [] };

const slice = createSlice({
    name: "transactions",
    initialState,
    reducers: {
        setTransactions(state, action: { payload: Transaction[] }) {
            state.items = action.payload;
        },
        addTransactionToState(state, action: { payload: Transaction }) {
            state.items.push(action.payload);
        },
        removeTransactionFromState(state, action: { payload: string }) {
            state.items = state.items.filter(t => t.id !== action.payload);
        }
    }
});

export const { setTransactions, addTransactionToState, removeTransactionFromState } = slice.actions;

export const fetchTransactions = () => async (dispatch: AppDispatch) => {
    const res = await api.get("transactions.json");
    if (!res.data) {
        dispatch(setTransactions([]));
        return;
    }
    const transactions: Transaction[] = Object.entries(res.data).map(([id, value]) => ({
        id,
        ...(value as TransactionData)
    }));
    dispatch(setTransactions(transactions));
};

export const addTransaction = (t: TransactionData) => async (dispatch: AppDispatch) => {
    const res = await api.post("transactions.json", t);
    const newTransaction: Transaction = { id: res.data.name, ...t };
    dispatch(addTransactionToState(newTransaction));
};

export const deleteTransaction = (id: string) => async (dispatch: AppDispatch) => {
    await api.delete(`transactions/${id}.json`);
    dispatch(removeTransactionFromState(id));
};

export default slice.reducer;
