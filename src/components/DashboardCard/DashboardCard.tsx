import React from 'react';
import './DashboardCard.css';

interface DashboardCardProps {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  available: boolean;
  onClick: (id: string) => void;
}

const DashboardCard: React.FC<DashboardCardProps> = ({
  id,
  title,
  description,
  icon,
  color,
  available,
  onClick
}) => {
  return (
    <div
      className={`dashboard-card ${!available ? 'unavailable' : ''}`}
      onClick={() => available && onClick(id)}
      style={{ '--card-color': color } as React.CSSProperties}
    >
      <div className="card-header">
        <div className="card-icon">
          {icon}
        </div>
        <div className="card-status">
          {available ? (
            <div className="status-dot active"></div>
          ) : (
            <span className="coming-soon-badge">Soon</span>
          )}
        </div>
      </div>
      
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-description">{description}</p>
      </div>
      
      <div className="card-footer">
        <div className="card-action">
          {available ? (
            <>
              <span>Explore</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </>
          ) : (
            <span>Coming Soon</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardCard;
