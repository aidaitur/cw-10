import { useState, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../hooks";
import { fetchCategoriesAsync } from "../slices/categoriesSlice";
import CategoryModal from "../components/CategoryModal";
import CategoryItem from "../components/CategoryItem";
import { Link } from "react-router-dom";

const CategoryPage = () => {
    const dispatch = useAppDispatch();
    const categories = useAppSelector(s => s.categories.items);
    const [openModal, setOpenModal] = useState(false);

    useEffect(() => {
        dispatch(fetchCategoriesAsync());
    }, [dispatch]);

    const handleEdit = (id: string) => {
        alert("Edit category " + id); // можно потом открыть модалку для редактирования
    };

    return (
        <div className="container mt-4">
            {/* Navbar */}
            <nav className="navbar navbar-expand-lg navbar-light bg-light mb-4 px-3 rounded shadow-sm">
                <div className="d-flex align-items-center gap-2">
                    <Link to="/" className="btn btn-outline-primary btn-sm">
                        Home
                    </Link>
                    <button className="btn btn-success btn-sm" onClick={() => setOpenModal(true)}>
                        Add
                    </button>
                </div>
                <div className="ms-auto fw-bold fs-5">Finance tracker</div>
            </nav>

            <h1 className="text-center mb-4">Categories</h1>

            {/* Список категорий через компонент */}
            <div className="list-group mb-4">
                {categories.map(c => (
                    <CategoryItem
                        key={c.id}
                        id={c.id}
                        name={c.name}
                        type={c.type}
                        onEdit={() => handleEdit(c.id)}
                    />
                ))}
            </div>

            {openModal && <CategoryModal onClose={() => setOpenModal(false)} />}
        </div>
    );
};

export default CategoryPage;
