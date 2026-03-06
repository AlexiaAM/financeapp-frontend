import { useState, useEffect } from 'react';
import api from '../services/api';
import styles from '../styles/Balance.module.css';

function Balance() {
  const [balance, setBalance] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/transactions/balance')
      .then(response => {
        setBalance(response.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  return (
    <div className={styles.card}>
      <p className={styles.label}>Current Balance</p>
      {loading ? (
        <p className={styles.amount}>Loading...</p>
      ) : (
        <p className={`${styles.amount} ${balance >= 0 ? styles.positive : styles.negative}`}>
          {formatCurrency(balance)}
        </p>
      )}
    </div>
  );
}

export default Balance;