import { useEffect, useState, type JSX } from "react";
import type { Person } from "../../models/Person";
import { personService } from "../../api/personService";
import { PersonModal } from "./PersonModal";
import "../../styles/ui.css";

export function PersonList(): JSX.Element {
    const [persons, setPersons] = useState<Person[]>([]);
    const [loading, setLoading] = useState(true);
    const [openModal, setOpenModal] = useState(false);

    useEffect(() => {
        loadPersons();
    }, []);

    async function loadPersons() {
        try {
            setLoading(true);
            const data = await personService.list();
            setPersons(data);
        } finally {
            setLoading(false);
        }
    }

    async function handleDelete(id: number) {
        const confirm = window.confirm("Deseja realmente excluir esta pessoa?");
        if (!confirm) return;

        await personService.delete(id);
        loadPersons();
    }

    if (loading) {
        return <p>Carregando...</p>;
    }

    return (
        <div className="page" id="persons-page">
            <div className="page-header">
                <h2>Pessoas</h2>

                <div className="actions">
                    <button
                        className="primary"
                        onClick={() => setOpenModal(true)}
                    >
                        Nova Pessoa
                    </button>
                </div>
            </div>

            <PersonModal
                open={openModal}
                onClose={() => setOpenModal(false)}
                onSuccess={loadPersons}
            />

            {persons.length === 0 ? (
                <p className="empty-state">Nenhuma pessoa cadastrada.</p>
            ) : (
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Nome</th>
                                <th>Idade</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {persons.map(person => (
                                <tr key={person.id}>
                                    <td>{person.name}</td>
                                    <td>{person.age}</td>
                                    <td>
                                        <button
                                            className="danger"
                                            onClick={() => handleDelete(person.id)}
                                        >
                                            Excluir
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
