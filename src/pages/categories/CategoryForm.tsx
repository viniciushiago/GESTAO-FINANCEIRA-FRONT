import React, { useState, type JSX } from "react";
import { CategoryService } from "../../api/categoryService";
import type { CategoryPurpose } from "../../models/enums/CategoryPurpose";

interface CategoryFormProps {
    onSuccess: () => void | Promise<void>;
}

export function CategoryForm({ onSuccess }: CategoryFormProps): JSX.Element {
    const [description, setDescription] = useState("");
    const [categoryPurpose, setCategoryPurpose] = useState<CategoryPurpose>("Expense");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError(null);

        if (!description.trim()) {
            setError("Descrição não deve ser vazia.");
            return;
        }

        try {
            setLoading(true);
            await CategoryService.create({
                description,
                categoryPurpose
            });

            setDescription("");
            setCategoryPurpose("Expense");
            await onSuccess();
        } catch (err) {
            setError("Erro ao salvar categoria.");
        } finally {
            setLoading(false);
        }
    }

    return (
    <form onSubmit={handleSubmit} className="form-container">
      <h3>Nova Categoria</h3>

      {error && <p className="error">{error}</p>}

      <div className="form-group">
        <label>Descrição</label>
        <input
          type="text"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Finalidade</label>
        <select
          value={categoryPurpose}
          onChange={e => setCategoryPurpose(e.target.value as CategoryPurpose)}
        >
          <option value="Expense">Despesa</option>
          <option value="Income">Receita</option>
          <option value="Both">Ambas</option>
        </select>
      </div>

      <div className="form-actions">
        <button type="submit" className="primary" disabled={loading}>
          {loading ? "Salvando..." : "Salvar"}
        </button>
      </div>
    </form>
  );
}