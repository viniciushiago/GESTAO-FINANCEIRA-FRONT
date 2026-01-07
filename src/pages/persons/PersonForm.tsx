import { useState, type JSX } from "react";
import { personService } from "../../api/personService";

interface PersonFromProps {
    onSuccess: () => void | Promise<void>;
};

export function PersonForm({ onSuccess }: PersonFromProps): JSX.Element {
    const [name, setName] = useState("");
    const [age, setAge] = useState<number | "">("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError(null);

        if (!name.trim()) {
            setError("Nome é obrigatório");
            return;
        }

        if (age == "" || age <= 0) {
            setError("Idade deve ser um número positivo.")
            return;
        }

        try {
            setLoading(true);
            await personService.create({
                name,
                age
            });

            setName("");
            setAge("");
            onSuccess();
        } catch {
            setError("Erro ao salvar pessoa.");
        } finally {
            setLoading(false);
        }
    }
    return (
            <form onSubmit={handleSubmit}>
                <h3>Nova Pessoa</h3>

                {error && <p style={{ color: "red" }}>{error}</p>}

                <div>
                    <label>Nome</label>
                    <br />
                    <input
                        type="text"
                        value={name}
                        onChange={e => setName(e.target.value)}
                    />
                </div>

                <div>
                    <label>Idade</label>
                    <br />
                    <input
                        type="number"
                        value={age}
                        onChange={e => setAge(Number(e.target.value))}
                    />
                </div>

                <br />

                <button type="submit" disabled={loading}>
                    {loading ? "Salvando..." : "Salvar"}
                </button>
            </form>
        );
}
