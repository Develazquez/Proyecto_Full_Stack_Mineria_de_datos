import React, { useEffect, useState } from 'react';
import { getTopDevelopers, getOverview } from '../services/api';

export default function OLAPDashboard() {
  const [devs, setDevs] = useState([]);
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getOverview(), getTopDevelopers()])
      .then(([overviewData, devsData]) => {
        setOverview(overviewData);
        setDevs(devsData);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div style={{ color: 'var(--text-secondary)' }}>Cargando datos del Data Warehouse...</div>;
  }

  return (
    <div>
      <h2 className="section-title">Data Warehouse Overview (DuckDB)</h2>
      {overview && (
        <div className="card-grid">
          <div className="dashboard-card accent-blue">
            <h4>Total Juegos</h4>
            <p>{overview.total_games.toLocaleString()}</p>
          </div>
          <div className="dashboard-card accent-purple">
            <h4>Dueños Estimados</h4>
            <p>{Math.round(overview.total_owners_estimated).toLocaleString()}</p>
          </div>
          <div className="dashboard-card accent-green">
            <h4>Precio Promedio</h4>
            <p>${overview.avg_price.toFixed(2)}</p>
          </div>
        </div>
      )}

      <h3 className="section-title" style={{ marginTop: '20px' }}>Top 10 Desarrolladores (por Dueños Totales)</h3>
      <div className="table-container">
        <table className="premium-table">
          <thead>
            <tr>
              <th>Desarrollador</th>
              <th>Dueños Totales</th>
              <th>Juegos Publicados</th>
            </tr>
          </thead>
          <tbody>
            {devs.map(d => (
              <tr key={d.developer}>
                <td style={{ fontWeight: '500' }}>{d.developer}</td>
                <td>{(d.total_owners / 1000000).toFixed(2)} M</td>
                <td>{d.num_games}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
