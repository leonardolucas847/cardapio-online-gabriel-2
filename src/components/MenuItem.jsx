import React from 'react';
import './MenuItem.css';

const MenuItem = ({ item }) => {
  return (
    <div className={`menu-item ${item.destaque ? 'destaque' : ''}`}>
      <div className="item-content">
        <div className="item-text">
          <div className="item-header">
            <h3 className="item-name">{item.nome}</h3>
            {item.destaque && <span className="destaque-badge">⭐ Destaque</span>}
          </div>
          <p className="item-description">{item.descricao}</p>
          <div className="item-footer">
            <span className="item-price">R$ {item.preco.toFixed(2)}</span>
          </div>
        </div>

        <div className="item-image-container">
          <div className="image-placeholder">
            <div className="placeholder-text">
              {item.nome.split(' ').map(word => word[0]).join('').toUpperCase()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuItem;
