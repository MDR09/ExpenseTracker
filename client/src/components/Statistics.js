import React, { useState, useContext, useEffect } from 'react';
import ExpenseContext from '../context/ExpenseContext';
import './Statistics.css';
import { formatCurrency } from '../utils/helpers';

const Statistics = ({ filters }) => {
  const { statistics, getStatistics, loading } = useContext(ExpenseContext);

  useEffect(() => {
    getStatistics(filters);
  }, [filters]);

  // Show empty state with placeholder data instead of loading
  if (!statistics) {
    return (
      <div className="statistics-container">
        <div className="stats-grid">
          <div className="stat-card placeholder">
            <div className="stat-label">Total Expenses</div>
            <div className="stat-value">$0.00</div>
            <div className="stat-subtitle">0 transactions</div>
          </div>
          <div className="stat-card placeholder">
            <div className="stat-label">Average Expense</div>
            <div className="stat-value">$0.00</div>
            <div className="stat-subtitle">Per transaction</div>
          </div>
          <div className="stat-card placeholder">
            <div className="stat-label">Highest Expense</div>
            <div className="stat-value">$0.00</div>
            <div className="stat-subtitle">Maximum amount</div>
          </div>
          <div className="stat-card placeholder">
            <div className="stat-label">Lowest Expense</div>
            <div className="stat-value">$0.00</div>
            <div className="stat-subtitle">Minimum amount</div>
          </div>
        </div>
        <div className="category-breakdown placeholder">
          <h3>💡 No Data Yet</h3>
          <p className="no-data-message">Add your first expense to see statistics here!</p>
        </div>
      </div>
    );
  }

  const { total, byCategory } = statistics;

  return (
    <div className="statistics-container">
      <div className="stats-header">
        <h2>📊 Financial Overview</h2>
        <p className="overview-subtitle">Your spending summary and insights</p>
      </div>
      
      <div className="stats-grid">
        <div className="stat-card stat-primary">
          <div className="stat-icon">💰</div>
          <div className="stat-details">
            <div className="stat-label">Total Expenses</div>
            <div className="stat-value">{formatCurrency(total.totalAmount)}</div>
            <div className="stat-subtitle">{total.count} transactions</div>
          </div>
        </div>

        <div className="stat-card stat-success">
          <div className="stat-icon">📈</div>
          <div className="stat-details">
            <div className="stat-label">Average Expense</div>
            <div className="stat-value">{formatCurrency(total.avgAmount)}</div>
            <div className="stat-subtitle">Per transaction</div>
          </div>
        </div>

        <div className="stat-card stat-warning">
          <div className="stat-icon">📊</div>
          <div className="stat-details">
            <div className="stat-label">Highest Expense</div>
            <div className="stat-value">{formatCurrency(total.maxAmount)}</div>
            <div className="stat-subtitle">Maximum amount</div>
          </div>
        </div>

        <div className="stat-card stat-info">
          <div className="stat-icon">💵</div>
          <div className="stat-details">
            <div className="stat-label">Lowest Expense</div>
            <div className="stat-value">{formatCurrency(total.minAmount)}</div>
            <div className="stat-subtitle">Minimum amount</div>
          </div>
        </div>
      </div>

      <div className="category-breakdown">
        <div className="breakdown-header">
          <h3>🏆 Top Spending Categories</h3>
          <span className="breakdown-count">{byCategory.length} categories</span>
        </div>
        <div className="categories-list">
          {byCategory.length > 0 ? (
            byCategory.slice(0, 6).map((cat, index) => (
              <div key={index} className="category-item" style={{animationDelay: `${index * 0.05}s`}}>
                <div className="category-rank">{index + 1}</div>
                <div className="category-info">
                  <span className="category-name">{cat._id}</span>
                  <div className="category-bar">
                    <div 
                      className="category-bar-fill" 
                      style={{
                        width: `${(cat.totalAmount / (byCategory[0]?.totalAmount || 1)) * 100}%`
                      }}
                    ></div>
                  </div>
                </div>
                <div className="category-stats">
                  <span className="category-amount">{formatCurrency(cat.totalAmount)}</span>
                  <span className="category-count">{cat.count} items</span>
                </div>
              </div>
            ))
          ) : (
            <div className="no-categories">
              <p>No spending data available</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Statistics;
