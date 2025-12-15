import React, { useState, useEffect, useRef } from 'react';
import './Sidebar.css';

const Sidebar = ({ activeTab, onTabChange, user, expenses = [] }) => {
  const [isOpen, setIsOpen] = useState(true);
  const [collapsed, setCollapsed] = useState(false);
  const [showUserModal, setShowUserModal] = useState(false);
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth <= 768 : false);
  const modalCloseRef = useRef(null);

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: '📊', color: '#667eea' },
    { id: 'analytics', label: 'Analytics', icon: '📈', color: '#764ba2' },
    { id: 'transactions', label: 'Transactions', icon: '💳', color: '#f093fb' },
  ];

  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  const handleTabChange = (tabId) => {
    onTabChange(tabId);
  };

  const highestExpense = expenses.length > 0 ? Math.max(...expenses.map(e => e.amount)) : 0;
  const lowestExpense = expenses.length > 0 ? Math.min(...expenses.map(e => e.amount)) : 0;

  // Keep body class in sync so dashboard layout can adjust.
  // Only apply the collapsed class when the sidebar is visible (open).
  React.useEffect(() => {
    if (collapsed && isOpen) document.body.classList.add('sidebar-collapsed');
    else document.body.classList.remove('sidebar-collapsed');
    return () => document.body.classList.remove('sidebar-collapsed');
  }, [collapsed, isOpen]);

  // Track mobile breakpoint for overlay behavior
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Focus management for modal + Esc key handling
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (showUserModal) setShowUserModal(false);
        else if (isMobile && isOpen) setIsOpen(false);
      }
    };

    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [showUserModal, isMobile, isOpen]);

  useEffect(() => {
    if (showUserModal) {
      setTimeout(() => modalCloseRef.current?.focus(), 50);
    }
  }, [showUserModal]);

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        className="sidebar-toggle"
        aria-label="Toggle sidebar"
        onClick={() => setIsOpen(!isOpen)}
      >
        ☰
      </button>

      {/* User Profile Modal */}
      {showUserModal && (
        <>
          <div className="modal-overlay" onClick={() => setShowUserModal(false)}></div>
          <div className="user-modal" role="dialog" aria-modal="true" aria-labelledby="profile-title">
            <button ref={modalCloseRef} className="modal-close" onClick={() => setShowUserModal(false)}>✕</button>
            <div className="modal-header">
              <div className="modal-avatar">
                {user?.email?.charAt(0).toUpperCase() || 'U'}
              </div>
              <h2 id="profile-title">Profile Details</h2>
            </div>

            <div className="modal-content">
              <div className="profile-field">
                <label>Email Address</label>
                <p className="field-value">{user?.email || 'Not provided'}</p>
              </div>

              <div className="profile-field">
                <label>Account Status</label>
                <p className="field-value"><span className="status-badge online">● Active</span></p>
              </div>

              <div className="profile-section">
                <h3>💰 Financial Summary</h3>
                <div className="profile-stats">
                  <div className="profile-stat">
                    <span className="pstat-label">Total Spent</span>
                    <span className="pstat-value">${totalExpenses.toFixed(2)}</span>
                  </div>
                  <div className="profile-stat">
                    <span className="pstat-label">Transactions</span>
                    <span className="pstat-value">{expenses.length}</span>
                  </div>
                  {expenses.length > 0 && (
                    <>
                      <div className="profile-stat">
                        <span className="pstat-label">Average</span>
                        <span className="pstat-value">${(totalExpenses / expenses.length).toFixed(2)}</span>
                      </div>
                      <div className="profile-stat">
                        <span className="pstat-label">Highest</span>
                        <span className="pstat-value">${highestExpense.toFixed(2)}</span>
                      </div>
                      <div className="profile-stat">
                        <span className="pstat-label">Lowest</span>
                        <span className="pstat-value">${lowestExpense.toFixed(2)}</span>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Show server-synced profile details (name and joined date) */}
              <div className="profile-field">
                <label>Full Name</label>
                <p className="field-value">{user?.username}</p>
              </div>

              <div className="profile-field">
                <label>Member Since</label>
                <p className="field-value">{user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : '—'}</p>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Sidebar */}
      <aside className={`sidebar ${isOpen ? 'open' : 'closed'} ${collapsed ? 'collapsed' : ''}`}>
        <div className={`sidebar-header ${collapsed ? 'collapsed' : ''}`}>
          <div className="logo-section">
            <div className="logo-icon">💰</div>
            <div className="logo-text">
              <h1>Expense Tracker</h1>
              <p>Smart Finance</p>
            </div>
          </div>
          <div className="header-actions">
            <button className="close-btn" onClick={() => setIsOpen(false)}>
              ✕
            </button>
          </div>
        </div>

        {/* Always render a compact user button (falls back to Guest). */}
        <button
          className="user-info-btn"
          onClick={() => setShowUserModal(true)}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setShowUserModal(true); }}
          title="View profile details"
          aria-haspopup="dialog"
          aria-expanded={showUserModal}
        >
          <div className="user-avatar">
            {user?.email?.charAt(0).toUpperCase() || 'G'}
          </div>
          {!collapsed && (
            <div className="user-details">
              <p className="user-name">{user?.username || user?.name || user?.email?.split('@')[0] || 'Guest'}</p>
              <p className="user-status">● {user ? 'Online' : 'Guest'}</p>
            </div>
          )}
          {!collapsed && <span className="view-profile-icon">→</span>}
        </button>

        <nav className="sidebar-nav">
          <p className="nav-section-title">Navigation</p>
          {menuItems.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activeTab === item.id ? 'active' : ''} ${collapsed ? 'icon-only' : ''}`}
              onClick={() => {
                handleTabChange(item.id);
                setIsOpen(true);
              }}
              style={{
                '--item-color': item.color,
              }}
            >
              <span className="nav-icon">{item.icon}</span>
              {!collapsed && <span className="nav-label">{item.label}</span>}
              {activeTab === item.id && <span className="nav-indicator">→</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-stats">
          <p className="stats-title">💼 Summary</p>
          <div className="stat-mini">
            <span className="stat-icon">💰</span>
            <div className="stat-info">
              <span className="stat-label">Total Spent</span>
              <span className="stat-value">${totalExpenses.toFixed(2)}</span>
            </div>
          </div>
          <div className="stat-mini">
            <span className="stat-icon">📝</span>
            <div className="stat-info">
              <span className="stat-label">Transactions</span>
              <span className="stat-value">{expenses.length}</span>
            </div>
          </div>
          {expenses.length > 0 && (
            <div className="stat-mini">
              <span className="stat-icon">📊</span>
              <div className="stat-info">
                <span className="stat-label">Average</span>
                <span className="stat-value">${(totalExpenses / expenses.length).toFixed(2)}</span>
              </div>
            </div>
          )}
        </div>

        <div className="sidebar-footer">
          <button className="footer-item">
            <span>⚙️</span>
            <span>Settings</span>
          </button>
          <button className="footer-item">
            <span>❓</span>
            <span>Help & Support</span>
          </button>
        </div>
      </aside>

      {/* Overlay for mobile only */}
      {isOpen && isMobile && (
        <div
          className="sidebar-overlay"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </>
  );
};

export default Sidebar;
