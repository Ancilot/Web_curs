import { Link } from 'react-router-dom'
import './AdminHeader.css'

const AdminHeader = ({ onLogout }) => {
  return (
    <header className="admin-header">
      <div className="admin-header-content">
        <div className="admin-logo">
          <Link to="/">🏠 Вернуться на сайт</Link>
          <h2>Панель администратора</h2>
        </div>
        <div className="admin-user">
          <span>👤 Администратор</span>
          <button onClick={onLogout} className="logout-button">
            🚪 Выйти
          </button>
        </div>
      </div>
    </header>
  )
}

export default AdminHeader