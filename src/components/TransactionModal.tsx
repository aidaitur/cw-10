import { useState } from "react";
import type { Transaction } from "../types";

interface Props {
    transaction?: Transaction;
    onClose: () => void;
}

const TransactionModal = ({ transaction, onClose }: Props) => {
    const [amount, setAmount] = useState(transaction?.amount ?? 0);
    const [category, setCategory] = useState(transaction?.category ?? "");

    const handleSubmit = () => {

        console.log({ amount, category, id: transaction?.id });
        onClose();
    };

    return (
        <div className="modal show d-block" tabIndex={-1}>
            <div className="modal-dialog">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">
                            {transaction ? "Edit Transaction" : "Add Transaction"}
                        </h5>
                        <button type="button" className="btn-close" onClick={onClose}></button>
                    </div>

                    <div className="modal-body">
                        <div className="mb-3">
                            <label className="form-label">Amount</label>
                            <input
                                type="number"
                                className="form-control"
                                value={amount}
                                onChange={e => setAmount(Number(e.target.value))}
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Category</label>
                            <input
                                type="text"
                                className="form-control"
                                value={category}
                                onChange={e => setCategory(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="modal-footer">
                        <button className="btn btn-secondary" onClick={onClose}>
                            Cancel
                        </button>
                        <button className="btn btn-primary" onClick={handleSubmit}>
                            {transaction ? "Save" : "Add"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TransactionModal;
