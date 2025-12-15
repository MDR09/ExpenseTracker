import React, { useState, useContext, useEffect } from 'react';
import ExpenseContext from '../context/ExpenseContext';
import AuthContext from '../context/AuthContext';
import CategoryChart from './CategoryChart';
import MonthlyChart from './MonthlyChart';
import ExpenseList from './ExpenseList';
import ExpenseForm from './ExpenseForm';
import Statistics from './Statistics';
import RecentActivity from './RecentActivity';
import Sidebar from './Sidebar';
import './Dashboard.css';

const Dashboard = () => {
  const { logout, user } = useContext(AuthContext);
  const {
    expenses,
    categorySummary,
    monthlySummary,
    getExpenses,
    getCategorySummary,
    getMonthlySummary,
    loading,
    error,
  } = useContext(ExpenseContext);
  const [showForm, setShowForm] = useState(false);
  const [filters, setFilters] = useState({});
  const [currentYear] = useState(new Date().getFullYear());
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    // Fetch initial data
    getExpenses({ ...filters, limit: 10, page: 1 });
    getCategorySummary(filters);
    getMonthlySummary(currentYear);
  }, []);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    getExpenses({ ...newFilters, limit: 10, page: 1 });
    getCategorySummary(newFilters);
  };

  const handleExpenseAdded = () => {
    setShowForm(false);
    getExpenses({ ...filters, limit: 10, page: 1 });
    getCategorySummary(filters);
  };

  return (
    <div className="dashboard-wrapper">
      <Sidebar 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
        user={user}
        expenses={expenses}
      />
      <div className="dashboard">
        <header className="dashboard-header">
          <div className="header-content">
            <div>
              <h1>Dashboard</h1>
              <p className="header-subtitle">Track and manage your expenses</p>
            </div>
            <button onClick={logout} className="logout-button">
              <span>🚪</span> Logout
            </button>
          </div>
        </header>

        {error && <div className="error-banner">⚠️ {error}</div>}

        <div className="dashboard-content">
          {activeTab === 'overview' && (
            <>
              <div className="add-expense-section">
                <button
                  onClick={() => setShowForm(!showForm)}
                  className="add-expense-button-premium"
                >
                  <span>➕</span> {showForm ? 'Cancel' : 'Add New Expense'}
                </button>
              </div>

              {showForm && (
                <div className="form-container-premium">
                  <ExpenseForm onExpenseAdded={handleExpenseAdded} />
                </div>
              )}

              <Statistics filters={filters} />
              <RecentActivity expenses={expenses} />
            </>
          )}

          {activeTab === 'analytics' && (
            <>
              <div className="add-expense-section">
                <button
                  onClick={() => setShowForm(!showForm)}
                  className="add-expense-button-premium"
                >
                  <span>➕</span> {showForm ? 'Cancel' : 'Add New Expense'}
                </button>
              </div>

              {showForm && (
                <div className="form-container-premium">
                  <ExpenseForm onExpenseAdded={handleExpenseAdded} />
                </div>
              )}

              <div className="charts-container-premium">
                <div className="chart-item-premium">
                  <h2>💰 Expenses by Category</h2>
                  <CategoryChart data={categorySummary} />
                </div>
                <div className="chart-item-premium">
                  <h2>📅 Monthly Expenses Trend</h2>
                  <MonthlyChart data={monthlySummary} year={currentYear} />
                </div>
              </div>
            </>
          )}

          {activeTab === 'transactions' && (
            <>
              <div className="add-expense-section">
                <button
                  onClick={() => setShowForm(!showForm)}
                  className="add-expense-button-premium"
                >
                  <span>➕</span> {showForm ? 'Cancel' : 'Add New Expense'}
                </button>
              </div>

              {showForm && (
                <div className="form-container-premium">
                  <ExpenseForm onExpenseAdded={handleExpenseAdded} />
                </div>
              )}

              <div className="transactions-section">
                <h2>💳 Recent Transactions</h2>
                <ExpenseList
                  expenses={expenses}
                  onFiltersChange={handleFilterChange}
                  loading={loading}
                />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
