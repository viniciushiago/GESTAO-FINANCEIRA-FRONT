import { useEffect, useMemo, useState, type JSX } from "react";
import type { TransactionType } from "../../models/enums/TransactionType";
import type { Person } from "../../models/Person";
import type { Category } from "../../models/Category";
import { personService } from "../../api/personService";
import { CategoryService } from "../../api/categoryService";
import { transactionService } from "../../api/transactionService";

interface TransactionsFormProps {
    onSuccess: () => | Promise<void>;
}

export function TransactionForm({ onSuccess }: TransactionsFormProps): JSX.Element {
    const [description, setDescription] = useState("");
    const [amount, setAmount] = useState<number | "">("");
    const [type, setType] = useState<TransactionType>("Expense");

    const [persons, setPersons] = useState<Person[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);

    const [personId, setPersonId] = useState<number | "">("");
    const [categoryId, setCategoryId] = useState<number | "">("");

    const [error, setError] = useState("");
    const selectedPerson = persons.find(x => x.id === personId);

    useEffect(() => {
        if (selectedPerson && selectedPerson.age < 18 && type === "Income") {
            setType("Expense");
        }
    }, [selectedPerson, type]);

    const filteredCategories = useMemo(() => {
        return categories.filter(category => {
            if (type === "Expense") {
                return category.categoryPurpose === "Expense" || category.categoryPurpose === "Both";
            }
            return category.categoryPurpose === "Income" || category.categoryPurpose === "Both";
        });
    }, [categories, type])

    useEffect(() => {
        personService.list().then(setPersons);
        CategoryService.list().then(setCategories);
    }, []);

    async function handleSubmit(e: React.FocusEvent<HTMLFormElement>) {
        e.preventDefault();

        if (!description.trim()) {
            setError("Descrição é obrigatória.");
            return;
        }

        if (amount === "") {
            setError("Informe um valor.");
            return;
        }

        if (amount <= 0) {
            setError("Valor deve ser positivo.");
            return;
        }

        if (!personId || !categoryId) {
            setError("Pessoa e categoria são obrigatórios.")
            return;
        }

        await transactionService.create({
            description,
            amount,
            type,
            personId,
            categoryId,
        });

        setDescription("");
        setAmount(0);
        setPersonId("");
        setCategoryId("");

        await onSuccess();
    }

    return (
        <form className="form" onSubmit={handleSubmit}>
            <h3>Nova Transação</h3>

            {error && <p className="form-error">{error}</p>}

            <div className="form-row">
                <label>Descrição</label>
                <input
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                />
            </div>

            <div className="form-row">
                <label>Valor</label>
                <input
                    type="number"
                    step="0.01"
                    value={amount}
                    onChange={e =>
                        setAmount(e.target.value === "" ? "" : Number(e.target.value))
                    }
                />
            </div>

            <div className="form-row">
                <label>Pessoa</label>
                <select
                    value={personId}
                    onChange={e => setPersonId(Number(e.target.value))}
                >
                    <option value="">Selecione</option>
                    {persons.map(p => (
                        <option key={p.id} value={p.id}>
                            {p.name} ({p.age})
                        </option>
                    ))}
                </select>
            </div>

            <div className="form-row">
                <label>Tipo</label>
                <select
                    value={type}
                    onChange={e => setType(e.target.value as TransactionType)}
                >
                    <option value="Expense">Despesa</option>
                    <option
                        value="Income"
                        disabled={(selectedPerson?.age ?? 0) < 18}
                    >
                        Receita
                    </option>
                </select>
            </div>

            <div className="form-row">
                <label>Categoria</label>
                <select
                    value={categoryId}
                    onChange={e => setCategoryId(Number(e.target.value))}
                >
                    <option value="">Selecione</option>
                    {filteredCategories.map(cat => (
                        <option key={cat.id} value={cat.id}>
                            {cat.description}
                        </option>
                    ))}
                </select>
            </div>

            <div className="form-actions">
                <button className="primary" type="submit">
                    Salvar
                </button>
            </div>
        </form>
    )
}