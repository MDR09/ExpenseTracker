import React from 'react';
import './RecentActivity.css';

const RecentActivity = ({ expenses = [] }) => {
  const recent = [...expenses].sort((a,b) => new Date(b.date) - new Date(a.date)).slice(0,5);

  return (
    <div className="recent-activity">
      <div className="recent-header">
        <h3>🕘 Recent Activity</h3>
        <p className="muted">Latest transactions</p>
      </div>
      <ul className="recent-list">
        {recent.length === 0 && <li className="empty">No recent transactions</li>}
        {recent.map((e) => (
          <li key={e._id || e.id || Math.random()} className="recent-item">
            <div className="ra-left">
              <div className="ra-cat">{e.category || 'Other'}</div>
              <div className="ra-desc">{e.description || ''}</div>
            </div>
            <div className="ra-right">
              <div className="ra-amount">${Number(e.amount).toFixed(2)}</div>
              <div className="ra-date">{new Date(e.date).toLocaleDateString()}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecentActivity;
