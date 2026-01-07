import { useEffect, useState, type JSX } from "react";
import type { ReportTotalsByPerson } from "../../models/ReportTotalsByPerson";
import { reportService } from "../../api/reportService";

export function TotalsByPerson(): JSX.Element {
    const [totalsByPerson, setTotalsByPerson] = useState<ReportTotalsByPerson>({
        persons: [],
        overallTotal: {
            totalIncome: 0,
            totalExpense: 0,
            balance: 0
        }
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadReport();
    },[])

    async function loadReport() {
        try {
            setLoading(true);
            const data = await reportService.totalByPerson();
            setTotalsByPerson(data);
            console.log("API response:", data);
        } finally {
            setLoading(false);
        }
    }

    if (loading || !totalsByPerson) {
        return <p>Carregando...</p>
    }

    const { persons, overallTotal } = totalsByPerson;

    return (
        <>
            <h2>Totais por Pessoa</h2>

            <table border={1} cellPadding={8}>
                <thead>
                    <tr>
                        <th>Pessoa</th>
                        <th>Receitas</th>
                        <th>Despesas</th>
                        <th>Saldo</th>
                    </tr>
                </thead>
                <tbody>
                    {persons.map(p => (
                        <tr key={p.personId}>
                            <td>{p.personName}</td>
                            <td>{p.totalIncome.toFixed(2)}</td>
                            <td>{p.totalExpense.toFixed(2)}</td>
                            <td style={{ color: p.balance < 0 ? "red" : "green" }}>
                                {p.balance.toFixed(2)}
                            </td>
                        </tr>
                    ))}
                </tbody>

                <tfoot>
                    <tr>
                        <th>Total Geral</th>
                        <th>{overallTotal.totalIncome.toFixed(2)}</th>
                        <th>{overallTotal.totalExpense.toFixed(2)}</th>
                        <th>{overallTotal.balance.toFixed(2)}</th>
                    </tr>
                </tfoot>
            </table>
        </>
    );
}