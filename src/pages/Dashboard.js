import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import Balance from '../components/Balance';
import AddCategory from '../components/AddCategory';
import AddTransaction from '../components/AddTransaction';
import TransactionList from '../components/TransactionList';
import styles from '../styles/Dashboard.module.css'
import MonthlySummary from '../components/MonthlySummary';

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState([]);
  const [balanceKey, setBalanceKey] = useState(0);

  const loadTransactions = useCallback(async () => {
    try {
      const response = await api.get('/transactions');
      setTransactions(response.data);
    } catch (err) {
      console.error('Failed to load transactions');
    }
  }, []);

  useEffect(() => {
    loadTransactions();
  }, [loadTransactions]);

  const handleTransactionAdded = () => {
    loadTransactions();
    setBalanceKey(prev => prev + 1);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Welcome, {user.name}</h1>
        <button className={styles.logoutButton} onClick={handleLogout}>
          Logout
        </button>
      </div>

      <Balance key={balanceKey} />
      <MonthlySummary />

      <div className={styles.grid}>
        ...
      </div>
      <div className={styles.grid}>
        <AddCategory onCategoryAdded={() => {}} />
        <AddTransaction onTransactionAdded={handleTransactionAdded} />
      </div>

      <TransactionList
        transactions={transactions}
        onTransactionDeleted={handleTransactionAdded}
        />
    </div>
  );
}

export default Dashboard;