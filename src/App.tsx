import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import './App.css'
import { PersonList } from './pages/persons/PersonList';
import { TotalsByPerson } from './pages/reports/TotalsByPerson';
import { TransactionList } from './pages/transactions/TransactionList';
import { Layout } from './components/layout/layout';
import { CategoryList } from './pages/categories/CategoryList';

function App() {
  return(
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/transactions" />} />
          <Route path="/transactions" element={<TransactionList />} />
          <Route path="/persons" element={<PersonList />} />
          <Route path="/categories" element={<CategoryList />} />
          <Route path="/reports" element={<TotalsByPerson />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App