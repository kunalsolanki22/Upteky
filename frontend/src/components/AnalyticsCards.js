import React from 'react';
import './AnalyticsCards.css';

const AnalyticsCards = ({ stats }) => {
  return (
    <div className="analytics-cards">
      <div className="analytics-card">
        <div className="analytics-card-header">
          <div className="card-icon total">📊</div>
          <div className="card-content">
            <h3>Total Feedbacks</h3>
            <p className="card-value">{stats.total}</p>
          </div>
        </div>
        <div className="card-footer">All time submissions</div>
      </div>

      <div className="analytics-card">
        <div className="analytics-card-header">
          <div className="card-icon average">⭐</div>
          <div className="card-content">
            <h3>Average Rating</h3>
            <p className="card-value">{stats.averageRating.toFixed(2)}</p>
          </div>
        </div>
        <div className="card-footer">Out of 5.0 stars</div>
      </div>

      <div className="analytics-card">
        <div className="analytics-card-header">
          <div className="card-icon positive">👍</div>
          <div className="card-content">
            <h3>Positive (4+)</h3>
            <p className="card-value">{stats.positive}</p>
          </div>
        </div>
        <div className="card-footer">High satisfaction</div>
      </div>

      <div className="analytics-card">
        <div className="analytics-card-header">
          <div className="card-icon negative">👎</div>
          <div className="card-content">
            <h3>Negative (&lt;3)</h3>
            <p className="card-value">{stats.negative}</p>
          </div>
        </div>
        <div className="card-footer">Needs attention</div>
      </div>
    </div>
  );
};

export default AnalyticsCards;

