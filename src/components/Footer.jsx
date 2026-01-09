import React from 'react';
import './Footer.css';

const Footer = ({ restaurante }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">{restaurante.nome}</h3>
            <p className="footer-address">{restaurante.endereco}</p>
            <p className="footer-phone">📞 {restaurante.telefone}</p>
          </div>

          <div className="footer-section">
            <h4 className="footer-subtitle">Horário de Funcionamento</h4>
            <p className="footer-hours">{restaurante.horario}</p>
          </div>

          <div className="footer-section">
            <h4 className="footer-subtitle">Formas de Pagamento</h4>
            <div className="payment-methods">
              <span>💳</span>
              <span>📱</span>
              <span>💵</span>
              <span>🏦</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">
            © {currentYear} {restaurante.nome} - Cardápio Digital. Todos os direitos reservados.
          </p>
          <p className="footer-note">
            Desenvolvido com React.js
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
