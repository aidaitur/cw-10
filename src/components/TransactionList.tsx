import { useAppSelector } from "../hooks";
import TransactionItem from "./TransactionItem";
import type { Transaction } from "../types";

interface Props {
    onEdit: (transaction: Transaction) => void;
}

const TransactionList = ({ onEdit }: Props) => {
    const transactions = useAppSelector(s => s.transactions.items);

    if (transactions.length === 0) {
        return <div>No transactions yet</div>;
    }

    const sorted = [...transactions].sort(
        (a, b) =>
            new Date(b.createdAt).getTime() -
            new Date(a.createdAt).getTime()
    );

    return (
        <div>
            {sorted.map(t => (
                <TransactionItem
                    key={t.id}
                    transaction={t}
                    onEdit={onEdit}
                />
            ))}
        </div>
    );
};

export default TransactionList;
