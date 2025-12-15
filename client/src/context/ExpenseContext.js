import React, { createContext, useState, useCallback, useContext } from 'react';
import axios from 'axios';
import AuthContext from './AuthContext';

const ExpenseContext = createContext();

export const ExpenseProvider = ({ children }) => {
  const { token } = useContext(AuthContext);
  const [expenses, setExpenses] = useState([]);
  const [categorySummary, setCategorySummary] = useState([]);
  const [monthlySummary, setMonthlySummary] = useState([]);
  const [statistics, setStatistics] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({});

  const axiosConfig = {
    headers: { Authorization: `Bearer ${token}` },
  };

  const createExpense = useCallback(
    async (expenseData) => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.post('/api/expenses', expenseData, axiosConfig);
        setExpenses([response.data.expense, ...expenses]);
        return response.data.expense;
      } catch (err) {
        const message = err.response?.data?.message || 'Failed to create expense';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [expenses, axiosConfig]
  );

  const getExpenses = useCallback(
    async (filters = {}) => {
      setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams(filters);
        const response = await axios.get(`/api/expenses?${params}`, axiosConfig);
        setExpenses(response.data.expenses);
        setPagination(response.data.pagination);
        return response.data;
      } catch (err) {
        const message = err.response?.data?.message || 'Failed to fetch expenses';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [axiosConfig]
  );

  const getExpense = useCallback(
    async (id) => {
      try {
        const response = await axios.get(`/api/expenses/${id}`, axiosConfig);
        return response.data.expense;
      } catch (err) {
        throw err;
      }
    },
    [axiosConfig]
  );

  const updateExpense = useCallback(
    async (id, expenseData) => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.put(`/api/expenses/${id}`, expenseData, axiosConfig);
        setExpenses(
          expenses.map((exp) => (exp._id === id ? response.data.expense : exp))
        );
        return response.data.expense;
      } catch (err) {
        const message = err.response?.data?.message || 'Failed to update expense';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [expenses, axiosConfig]
  );

  const deleteExpense = useCallback(
    async (id) => {
      setLoading(true);
      setError(null);
      try {
        await axios.delete(`/api/expenses/${id}`, axiosConfig);
        setExpenses(expenses.filter((exp) => exp._id !== id));
      } catch (err) {
        const message = err.response?.data?.message || 'Failed to delete expense';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [expenses, axiosConfig]
  );

  const getCategorySummary = useCallback(
    async (filters = {}) => {
      setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams(filters);
        const response = await axios.get(`/api/expenses/analytics/category-summary?${params}`, axiosConfig);
        setCategorySummary(response.data || []);
        return response.data;
      } catch (err) {
        const message = err.response?.data?.message || 'Failed to fetch category summary';
        setError(message);
        console.error('Category summary error:', err);
        setCategorySummary([]);
      } finally {
        setLoading(false);
      }
    },
    [axiosConfig]
  );

  const getMonthlySummary = useCallback(
    async (year) => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(`/api/expenses/analytics/monthly-summary?year=${year}`, axiosConfig);
        setMonthlySummary(response.data || []);
        return response.data;
      } catch (err) {
        const message = err.response?.data?.message || 'Failed to fetch monthly summary';
        setError(message);
        console.error('Monthly summary error:', err);
        setMonthlySummary([]);
      } finally {
        setLoading(false);
      }
    },
    [axiosConfig]
  );

  const getStatistics = useCallback(
    async (filters = {}) => {
      setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams(filters);
        const response = await axios.get(`/api/expenses/analytics/statistics?${params}`, axiosConfig);
        setStatistics(response.data.stats);
        return response.data;
      } catch (err) {
        const message = err.response?.data?.message || 'Failed to fetch statistics';
        setError(message);
        console.error('Statistics error:', err);
        setStatistics(null);
      } finally {
        setLoading(false);
      }
    },
    [axiosConfig]
  );

  const value = {
    expenses,
    categorySummary,
    monthlySummary,
    statistics,
    loading,
    error,
    pagination,
    createExpense,
    getExpenses,
    getExpense,
    updateExpense,
    deleteExpense,
    getCategorySummary,
    getMonthlySummary,
    getStatistics,
  };

  return (
    <ExpenseContext.Provider value={value}>{children}</ExpenseContext.Provider>
  );
};

export default ExpenseContext;
