import React from 'react';
import './Header.css';

const Header = ({ restaurante }) => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="header-content">
          <h1 className="restaurant-name">{restaurante.nome}</h1>
          <p className="restaurant-description">{restaurante.descricao}</p>

          <div className="restaurant-info">
            <div className="info-item">
              <span className="icon">📞</span>
              <span>{restaurante.telefone}</span>
            </div>
            <div className="info-item">
              <span className="icon">📍</span>
              <span>{restaurante.endereco}</span>
            </div>
            <div className="info-item">
              <span className="icon">🕐</span>
              <span>{restaurante.horario}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
