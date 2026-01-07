import { useEffect, useState, type JSX } from "react";
import type { Transaction } from "../../models/Transaction";
import { transactionService } from "../../api/transactionService";
import { TransactionTypeLabel } from "../../utils/TransactionTypeLabel";
import { TransactionModal } from "./TransactionModal";
import { personService } from "../../api/personService";
import type { Person } from "../../models/Person";
import "../../styles/ui.css";
export function TransactionList(): JSX.Element {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);
  const [persons, setPersons] = useState<Person[]>([]);

  useEffect(() => {
    loadTransactions();
    loadPersons();
  }, []);

  async function loadTransactions() {
    try {
      setLoading(true);
      const data = await transactionService.list();
      setTransactions(data);
    } finally {
      setLoading(false);
    }
  }

  async function loadPersons() {
    const data = await personService.list();
    setPersons(data);
  }

  function getPersonName(personId: number) {
    return persons.find(p => p.id === personId)?.name ?? "-";
  }

  if (loading) {
    return <p>Carregando...</p>;
  }

  return (
    <div className="page">
      {/* Header */}
      <div className="page-header">
        <h2>Transações</h2>

        <div className="actions">
          <button className="primary" onClick={() => setOpenModal(true)}>
            Nova Transação
          </button>
        </div>
      </div>

      <TransactionModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        onSuccess={loadTransactions}
      />

      {/* Lista */}
      {transactions.length === 0 ? (
        <p className="empty-state">Nenhuma transação cadastrada.</p>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Descrição</th>
                <th>Valor</th>
                <th>Tipo</th>
                <th>Categoria</th>
                <th>Pessoa</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(t => (
                <tr key={t.id}>
                  <td>{t.description}</td>
                  <td>R$ {t.amount.toFixed(2)}</td>
                  <td>{TransactionTypeLabel[t.type]}</td>
                  <td>{t.category}</td>
                  <td>{getPersonName(t.personId)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
