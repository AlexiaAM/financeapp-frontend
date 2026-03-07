import { useState, useEffect, useCallback } from 'react';
import api from '../services/api';
import styles from '../styles/MonthlySummary.module.css';

function MonthlySummary() {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadSummary = useCallback(async () => {
    setLoading(true);
    try {
      const response = await api.get(`/transactions/summary?year=${year}&month=${month}`);
      setSummary(response.data);
    } catch (err) {
      console.error('Failed to load summary');
    } finally {
      setLoading(false);
    }
  }, [year, month]);

  useEffect(() => {
    loadSummary();
  }, [loadSummary]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const months = [
    'January', 'February', 'March', 'April',
    'May', 'June', 'July', 'August',
    'September', 'October', 'November', 'December'
  ];

  const years = Array.from({ length: 5 }, (_, i) => now.getFullYear() - i);

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.title}>Monthly Summary</h3>
        <div className={styles.selectors}>
          <select
            className={styles.select}
            value={month}
            onChange={(e) => setMonth(parseInt(e.target.value))}
          >
            {months.map((m, i) => (
              <option key={i + 1} value={i + 1}>{m}</option>
            ))}
          </select>
          <select
            className={styles.select}
            value={year}
            onChange={(e) => setYear(parseInt(e.target.value))}
          >
            {years.map(y => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <p className={styles.loading}>Loading...</p>
      ) : summary && (
        <div className={styles.grid}>
          <div className={styles.summaryCard}>
            <p className={styles.summaryLabel}>Income</p>
            <p className={`${styles.summaryAmount} ${styles.income}`}>
              {formatCurrency(summary.income)}
            </p>
          </div>
          <div className={styles.summaryCard}>
            <p className={styles.summaryLabel}>Expenses</p>
            <p className={`${styles.summaryAmount} ${styles.expense}`}>
              {formatCurrency(summary.expenses)}
            </p>
          </div>
          <div className={styles.summaryCard}>
            <p className={styles.summaryLabel}>Balance</p>
            <p className={`${styles.summaryAmount} ${summary.balance >= 0 ? styles.income : styles.expense}`}>
              {formatCurrency(summary.balance)}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default MonthlySummary;