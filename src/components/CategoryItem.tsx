import { useAppDispatch } from "../hooks";
import { deleteCategoryAsync } from "../slices/categoriesSlice";

interface Props {
    id: string;
    name: string;
    type: "income" | "expense";
    onEdit: () => void;
}

const CategoryItem = ({ id, name, type, onEdit }: Props) => {
    const dispatch = useAppDispatch();

    return (
        <div className="list-group-item d-flex justify-content-between align-items-center">
            <div>
                <strong>{name}</strong> ({type === "income" ? "Income" : "Expense"})
            </div>
            <div className="btn-group">
                <button className="btn btn-outline-primary btn-sm" onClick={onEdit}>
                    Edit
                </button>
                <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => {
                        if (confirm("Delete this category?")) {
                            dispatch(deleteCategoryAsync(id));
                        }
                    }}
                >
                    Delete
                </button>
            </div>
        </div>
    );
};

export default CategoryItem;
