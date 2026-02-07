import { useState } from "react";
import { useAppDispatch } from "../hooks";
import { addCategoryAsync } from "../slices/categoriesSlice";

interface Props {
    onClose: () => void;
}

const CategoryModal = ({ onClose }: Props) => {
    const dispatch = useAppDispatch();
    const [name, setName] = useState("");
    const [type, setType] = useState<"income" | "expense">("expense");

    const submit = () => {
        dispatch(addCategoryAsync({ name, type }));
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
                        <h5 className="card-title mb-3">Add Category</h5>

                        <div className="mb-3">
                            <label className="form-label">Name</label>
                            <input
                                type="text"
                                className="form-control"
                                value={name}
                                onChange={e => setName(e.target.value)}
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Type</label>
                            <select
                                className="form-select"
                                value={type}
                                onChange={e => setType(e.target.value as "income" | "expense")}
                            >
                                <option value="income">Income</option>
                                <option value="expense">Expense</option>
                            </select>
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

export default CategoryModal;
