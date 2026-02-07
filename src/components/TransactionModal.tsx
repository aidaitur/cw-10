import { useState } from "react";
import { useAppDispatch } from "../hooks";
import { addTransaction } from "../slices/transactionsSlice";
import type { Transaction } from "../types";

interface Props {
    onClose: () => void;
    transaction?: Transaction;
}

const TransactionModal = ({ onClose, transaction }: Props) => {
    const dispatch = useAppDispatch();

    const categoryOptions: Record<string, string[]> = {
        income: ["Salary", "Freelance", "Investment", "Other"],
        expense: ["Food", "Utilities", "Gas", "Electricity", "Water", "Other"],
    };

    const initialType = transaction
        ? Object.keys(categoryOptions).find(key =>
        categoryOptions[key].includes(transaction.category)
    ) || "expense"
        : "expense";

    const initialCategory = transaction
        ? transaction.category
        : categoryOptions[initialType][0];

    const initialAmount = transaction ? transaction.amount : 0;

    const [type, setType] = useState(initialType);
    const [category, setCategory] = useState(initialCategory);
    const [amount, setAmount] = useState(initialAmount);

    const filteredCategories = categoryOptions[type];

    const submit = () => {
        if (!category) return alert("Select a category");
        if (amount <= 0) return alert("Enter amount greater than 0");

        const createdAt = transaction ? transaction.createdAt : new Date().toISOString();

        dispatch(
            addTransaction({
                category,
                amount,
                createdAt,
            })
        );

        onClose();
    };

    return (
        <>

            <div
                className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"
                onClick={onClose}
            ></div>

            <div
                className="position-fixed top-50 start-50 translate-middle"
                style={{ zIndex: 1050, minWidth: "300px" }}
            >
                <div className="card shadow">
                    <div className="card-body">
                        <h5 className="card-title mb-3">{transaction ? "Edit" : "Add"} Transaction</h5>

                        <div className="mb-3">
                            <label className="form-label">Type</label>
                            <select
                                className="form-select"
                                value={type}
                                onChange={e => {
                                    setType(e.target.value);

                                    setCategory(categoryOptions[e.target.value][0]);
                                }}
                            >
                                <option value="income">Income</option>
                                <option value="expense">Expense</option>
                            </select>
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Category</label>
                            <select
                                className="form-select"
                                value={category}
                                onChange={e => setCategory(e.target.value)}
                            >
                                {filteredCategories.map(c => (
                                    <option key={c} value={c}>
                                        {c}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Amount (KGS)</label>
                            <input
                                type="number"
                                min={0}
                                className="form-control"
                                value={amount}
                                onChange={e => setAmount(Math.abs(Number(e.target.value)))}
                            />
                        </div>

                        <div className="d-flex justify-content-end">
                            <button className="btn btn-primary me-2" onClick={submit}>
                                Save
                            </button>
                            <button className="btn btn-secondary" onClick={onClose}>
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default TransactionModal;
