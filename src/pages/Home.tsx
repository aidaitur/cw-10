import { useState, useEffect, useMemo } from "react";
import { useAppDispatch, useAppSelector } from "../hooks";
import {
    fetchCategoriesAsync,
} from "../slices/categoriesSlice";
import { fetchTransactions } from "../slices/transactionsSlice";
import TransactionModal from "../components/TransactionModal";
import TransactionItem from "../components/TransactionItem";
import { Link } from "react-router-dom";
import type { Transaction } from "../types";

const Home = () => {
    const dispatch = useAppDispatch();
    const categories = useAppSelector(s => s.categories.items);
    const transactions = useAppSelector(s => s.transactions.items);

    const [openModal, setOpenModal] = useState(false);
    const [editing, setEditing] = useState<Transaction | undefined>();

    useEffect(() => {
        dispatch(fetchCategoriesAsync());
        dispatch(fetchTransactions());
    }, [dispatch]);

    const totalSum = useMemo(() => {
        return transactions.reduce((sum, t: Transaction) => {
            const cat = categories.find(c => c.id === t.category);
            if (!cat) return sum;

            return cat.type === "income"
                ? sum + t.amount
                : sum - t.amount;
        }, 0);
    }, [transactions, categories]);

    const sorted = [...transactions].sort(
        (a, b) =>
            new Date(b.createdAt).getTime() -
            new Date(a.createdAt).getTime()
    );

    return (
        <div className="container mt-4">
            {/* Navbar */}
            <nav className="navbar navbar-expand-lg navbar-light bg-light mb-4 px-3 rounded shadow-sm">
                <div className="d-flex align-items-center gap-2">
                    <Link
                        to="/categories"
                        className="btn btn-outline-primary btn-sm"
                    >
                        Categories
                    </Link>

                    <button
                        className="btn btn-success btn-sm"
                        onClick={() => {
                            setEditing(undefined);
                            setOpenModal(true);
                        }}
                    >
                        Add
                    </button>
                </div>

                <div className="ms-auto fw-bold fs-5">
                    Finance tracker
                </div>
            </nav>

            <div className="alert alert-info text-center fw-bold fs-5">
                Total: {totalSum} KGS
            </div>

            <div className="mb-4">
                {sorted.map(t => (
                    <TransactionItem
                        key={t.id}
                        transaction={t}
                        onEdit={tr => {
                            setEditing(tr);
                            setOpenModal(true);
                        }}
                    />
                ))}
            </div>

            {openModal && (
                <TransactionModal
                    transaction={editing}
                    onClose={() => setOpenModal(false)}
                />
            )}
        </div>
    );
};

export default Home;
