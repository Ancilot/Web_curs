import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__content">
        <div className="footer__contacts">
          <h3>Контакты</h3>
          <p>Телефон: +7 (999) 123-45-67</p>
          <p>Email: info@securityfirm.ru</p>
          <p>Адрес: г. Москва, ул. Безопасности, д. 1</p>
        </div>
        <div className="footer__copyright">
          <p>© 2025 Охранная фирма "Безопасность". Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
