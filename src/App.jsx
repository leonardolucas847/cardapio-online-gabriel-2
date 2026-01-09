import React from 'react';
import './App.css';
import Header from './components/Header';
import CategorySection from './components/CategorySection';
import Footer from './components/Footer';
import menuData from './data/menuData';

const App = () => {
  return (
    <div className="App">
      <Header restaurante={menuData.restaurante} />

      <main className="main-content">
        <div className="container">
          {menuData.categorias.map(categoria => (
            <CategorySection
              key={categoria.id}
              categoria={categoria}
            />
          ))}
        </div>
      </main>

      <Footer restaurante={menuData.restaurante} />
    </div>
  );
};

export default App;
