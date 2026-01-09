import React from 'react';
import MenuItem from './MenuItem';
import './CategorySection.css';

const CategorySection = ({ categoria }) => {
  return (
    <section className="category-section">
      <div className="category-header">
        <h2 className="category-title">{categoria.nome}</h2>
        <div className="category-decoration"></div>
      </div>

      <div className="items-grid">
        {categoria.itens.map(item => (
          <MenuItem key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
};

export default CategorySection;
