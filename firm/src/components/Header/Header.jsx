import { Link } from 'react-router-dom';
import './Header.css'; 
const Header = () => {
  return (
    <header className="header">
      <div className="logo">
        <h1>Охранная фирма "Безопасность"</h1>
      </div>
      <nav>
        <ul className="nav__list">
          <li className="nav__item">
            <Link to="/">Главная</Link>
          </li>
          <li className="nav__item">
            <Link to="/about">О компании</Link>
          </li>
          <li className="nav__item">
            <Link to="/services">Услуги</Link>
          </li>
          <li className="nav__item">
            <Link to="/contact">Обратная связь</Link>
          </li>
          <li className="nav__item">
            <Link to="/admin">Вход админа</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
