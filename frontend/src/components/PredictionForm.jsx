import React, { useState } from 'react';
import { predictRegression, predictClassification } from '../services/api';

export default function PredictionForm() {
  const [formData, setFormData] = useState({
    developer: 'Valve',
    publisher: 'Valve',
    price: 0,
    initialprice: 0,
    discount: 0,
    average_forever: 500,
    ccu: 1000
  });
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ 
      ...formData, 
      [e.target.name]: e.target.type === 'number' ? Number(e.target.value) : e.target.value 
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const [regRes, clfRes] = await Promise.all([
        predictRegression(formData),
        predictClassification(formData)
      ]);
      setResults({ reg: regRes, clf: clfRes });
    } catch (error) {
      alert("Error en la predicción. Revisa la consola o asegúrate de que el backend esté encendido.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="section-title">Predecir Éxito de un Juego</h2>
      <div className="form-container">
        <form onSubmit={handleSubmit}>
          <div className="form-group-grid" style={{ marginBottom: '16px' }}>
            <div className="form-field">
              <label>Desarrollador</label>
              <input name="developer" className="input-style" placeholder="Ej: Valve" value={formData.developer} onChange={handleChange} required />
            </div>
            <div className="form-field">
              <label>Publisher</label>
              <input name="publisher" className="input-style" placeholder="Ej: Valve" value={formData.publisher} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-group-grid" style={{ marginBottom: '16px' }}>
            <div className="form-field">
              <label>Precio Actual ($)</label>
              <input name="price" type="number" step="0.01" className="input-style" value={formData.price} onChange={handleChange} required />
            </div>
            <div className="form-field">
              <label>Precio Inicial ($)</label>
              <input name="initialprice" type="number" step="0.01" className="input-style" value={formData.initialprice} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-group-grid" style={{ marginBottom: '16px' }}>
            <div className="form-field">
              <label>Descuento (%)</label>
              <input name="discount" type="number" min="0" max="100" className="input-style" value={formData.discount} onChange={handleChange} required />
            </div>
            <div className="form-field">
              <label>Tiempo de Juego Promedio (min)</label>
              <input name="average_forever" type="number" min="0" className="input-style" value={formData.average_forever} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-field" style={{ marginBottom: '24px' }}>
            <label>Jugadores Concurrentes (CCU)</label>
            <input name="ccu" type="number" min="0" className="input-style" value={formData.ccu} onChange={handleChange} required />
          </div>

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Calculando Predicciones...' : 'Calcular Predicción ML'}
          </button>
        </form>
      </div>

      {results && (
        <div className="results-card">
          <h3>📊 Resultados de Modelos XGBoost</h3>
          <div className="result-row">
            <span>Ventas Estimadas (Regresión)</span>
            <span style={{ color: 'var(--color-accent-blue)', fontSize: '1.1rem' }}>
              {Math.round(results.reg.predicted_owners).toLocaleString()} dueños
            </span>
          </div>
          <div className="result-row">
            <span>¿Es Juego Altamente Exitoso?</span>
            <span>
              {results.clf.is_highly_successful ? (
                <span className="badge-success">SÍ</span>
              ) : (
                <span className="badge-danger">NO</span>
              )}
            </span>
          </div>
          <div className="result-row">
            <span>Probabilidad de Éxito</span>
            <span style={{ fontWeight: '600' }}>
              {(results.clf.probability * 100).toFixed(2)}%
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
