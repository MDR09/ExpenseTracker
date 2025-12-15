import React, { useState, useContext, useEffect } from 'react';
import ExpenseContext from '../context/ExpenseContext';
import './ExpenseList.css';
import { formatCurrency, formatDate } from '../utils/helpers';

const ExpenseList = ({ expenses, onFiltersChange, loading }) => {
  const { deleteExpense } = useContext(ExpenseContext);
  const [filters, setFilters] = useState({});
  const [expandedId, setExpandedId] = useState(null);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    const newFilters = { ...filters, [name]: value };
    if (!value) {
      delete newFilters[name];
    }
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      try {
        await deleteExpense(id);
      } catch (error) {
        console.error('Failed to delete expense');
      }
    }
  };

  return (
    <div className="expense-list-container">
      <div className="list-filters">
        <input
          type="date"
          name="startDate"
          value={filters.startDate || ''}
          onChange={handleFilterChange}
          placeholder="Start Date"
        />
        <input
          type="date"
          name="endDate"
          value={filters.endDate || ''}
          onChange={handleFilterChange}
          placeholder="End Date"
        />
        <select
          name="category"
          value={filters.category || ''}
          onChange={handleFilterChange}
        >
          <option value="">All Categories</option>
          <option value="Food">Food</option>
          <option value="Transportation">Transportation</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Shopping">Shopping</option>
          <option value="Utilities">Utilities</option>
          <option value="Health">Health</option>
          <option value="Education">Education</option>
          <option value="Other">Other</option>
        </select>
      </div>

      {loading ? (
        <div className="loading">Loading expenses...</div>
      ) : expenses.length === 0 ? (
        <div className="no-expenses">
          <p>No expenses found. Start tracking your spending!</p>
        </div>
      ) : (
        <div className="expense-items">
          {expenses.map((expense) => (
            <div
              key={expense._id}
              className="expense-item"
              onClick={() =>
                setExpandedId(expandedId === expense._id ? null : expense._id)
              }
            >
              <div className="expense-header">
                <div className="expense-main-info">
                  <span className="category-badge">{expense.category}</span>
                  <span className="expense-description">
                    {expense.description || 'No description'}
                  </span>
                </div>
                <div className="expense-amount">
                  {formatCurrency(expense.amount)}
                </div>
              </div>

              {expandedId === expense._id && (
                <div className="expense-details">
                  <div className="detail-row">
                    <span className="label">Date:</span>
                    <span>{formatDate(expense.date)}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Payment Method:</span>
                    <span>{expense.paymentMethod}</span>
                  </div>
                  {expense.tags && expense.tags.length > 0 && (
                    <div className="detail-row">
                      <span className="label">Tags:</span>
                      <div className="tags">
                        {expense.tags.map((tag, idx) => (
                          <span key={idx} className="tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="detail-actions">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(expense._id);
                      }}
                      className="delete-button"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ExpenseList;
