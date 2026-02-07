import { useAppDispatch, useAppSelector } from "../hooks";
import { deleteTransaction } from "../slices/transactionsSlice";
import dayjs from "dayjs";
import type { Transaction } from "../types";

interface Props {
    transaction: Transaction;
    onEdit: (transaction: Transaction) => void;
}

const TransactionItem = ({ transaction, onEdit }: Props) => {
    const dispatch = useAppDispatch();
    const categories = useAppSelector(s => s.categories.items);

    const cat = categories.find(c => c.id === transaction.category);
    if (!cat) return null;

    const sign = cat.type === "income" ? "+" : "-";

    return (
        <div className="card mb-2 shadow-sm">
            <div className="card-body d-flex justify-content-between align-items-center">
                <div>
                    <div className="text-muted small">
                        {dayjs(transaction.createdAt).format("DD.MM.YYYY HH:mm")}
                    </div>
                    <div className="fw-bold">{cat.name}</div>
                    <div className={cat.type === "income" ? "text-success" : "text-danger"}>
                        {sign}{transaction.amount} KGS
                    </div>
                </div>

                <div className="btn-group">
                    <button
                        className="btn btn-outline-primary btn-sm"
                        onClick={() => onEdit(transaction)}
                    >
                        Edit
                    </button>
                    <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => {
                            if (confirm("Delete this transaction?")) {
                                dispatch(deleteTransaction(transaction.id));
                            }
                        }}
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TransactionItem;
