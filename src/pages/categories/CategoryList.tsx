import { useEffect, useState, type JSX } from "react";
import type { Category } from "../../models/Category";
import { CategoryService } from "../../api/categoryService";
import { CategoryPurposeLabel } from "../../utils/CategoryPurposeLabel";
import { CategoryModal } from "./CategoryModal";
import "../../styles/ui.css";

export function CategoryList(): JSX.Element {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [openModal, setOpenModal] = useState(false);

    useEffect(() => {
        loadCategories();
    }, []);

    async function loadCategories() {
        try {
            setLoading(true);
            const data = await CategoryService.list();
            setCategories(data);
        } finally {
            setLoading(false);
        }
    }

    if (loading) {
        return <p>Carregando...</p>;
    }

    return (
        <>
            <h2>Categorias</h2>

            <button className="primary" onClick={() => setOpenModal(true)}>
                Nova Categoria
            </button>

            <CategoryModal
                open={openModal}
                onClose={() => setOpenModal(false)}
                onSuccess={loadCategories}
            />

            {categories.length === 0 ? (
                <p>Nenhuma categoria cadastrada.</p>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>Descrição</th>
                            <th>Finalidade</th>
                        </tr>
                    </thead>
                    <tbody>
                        {categories.map(category => (
                            <tr key={category.id}>
                                <td>{category.description}</td>
                                <td>{CategoryPurposeLabel[category.categoryPurpose]}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </>
    );
}
