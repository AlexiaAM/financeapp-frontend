import { useState } from 'react';
import styles from '../styles/TransactionList.module.css';
import api from '../services/api';
import EditTransactionModal from './EditTransactionModal';

function TransactionList({ transactions, onTransactionDeleted, onTransactionUpdated }) {
  const [editingTransaction, setEditingTransaction] = useState(null);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this transaction?')) return;
    try {
      await api.delete(`/transactions/${id}`);
      onTransactionDeleted();
    } catch (err) {
      alert('Failed to delete transaction');
    }
  };

  return (
    <div className={styles.card}>
      <h3 className={styles.title}>Recent Transactions</h3>
      {transactions.length === 0 ? (
        <p className={styles.empty}>No transactions yet. Add one above!</p>
      ) : (
        transactions.map(transaction => (
          <div key={transaction.id} className={styles.row}>
            <div className={styles.left}>
              <p className={styles.description}>
                {transaction.description || transaction.category.name}
              </p>
              <p className={styles.date}>{formatDate(transaction.date)}</p>
            </div>
            <div className={styles.right}>
              <p className={`${styles.amount} ${transaction.type === 'INCOME' ? styles.income : styles.expense}`}>
                {transaction.type === 'INCOME' ? '+' : '-'}
                {formatCurrency(transaction.amount)}
              </p>
              <button
                className={styles.editButton}
                onClick={() => setEditingTransaction(transaction)}
              >
                Edit
              </button>
              <button
                className={styles.deleteButton}
                onClick={() => handleDelete(transaction.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}

      {editingTransaction && (
        <EditTransactionModal
          transaction={editingTransaction}
          onClose={() => setEditingTransaction(null)}
          onUpdated={() => {
            setEditingTransaction(null);
            onTransactionUpdated();
          }}
        />
      )}
    </div>
  );
}

export default TransactionList;