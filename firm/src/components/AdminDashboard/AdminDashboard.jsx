import { useState } from 'react'
import { useSelector } from 'react-redux'
import { Navigate, useNavigate, Link } from 'react-router-dom'
import './AdminDashboard.css'

// Импорт локальных компонентов админки
import HomeContentManager from './HomeContentManager'
import CompanyInfoManager from './CompanyInfoManager'
import ServicesManager from './ServicesManager'
import ContactsManager from './ContactsManager'

const AdminDashboard = () => {
  const { isLoggedIn } = useSelector(state => state.admin)
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('home')

  // Проверка аутентификации
  if (!isLoggedIn && !localStorage.getItem('adminLoggedIn')) {
    return <Navigate to="/admin" />
  }

  const handleLogout = () => {
    localStorage.removeItem('adminLoggedIn')
    navigate('/admin')
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomeContentManager />
      case 'company':
        return <CompanyInfoManager />
      case 'services':
        return <ServicesManager />
      case 'contacts':
        return <ContactsManager />
      default:
        return <HomeContentManager />
    }
  }

  return (
    <div className="admin-dashboard">
      {/* Хедер */}
      <header className="admin-header">
        <div className="admin-header-content">
          <div className="admin-logo">
            <Link to="/">🏠 Вернуться на сайт</Link>
            <h2>Панель администратора</h2>
          </div>
          <div className="admin-user">
            <span>👤 Администратор</span>
            <button onClick={handleLogout} className="logout-button">
              🚪 Выйти
            </button>
          </div>
        </div>
      </header>
      
      {/* Основной контент */}
      <div className="admin-container">
        {/* Боковое меню */}
        <nav className="admin-sidebar">
          <button 
            className={`admin-tab ${activeTab === 'home' ? 'active' : ''}`}
            onClick={() => setActiveTab('home')}
          >
            <span className="tab-icon">🏠</span>
            <span className="tab-text">Главная страница</span>
          </button>
          
          <button 
            className={`admin-tab ${activeTab === 'company' ? 'active' : ''}`}
            onClick={() => setActiveTab('company')}
          >
            <span className="tab-icon">ℹ️</span>
            <span className="tab-text">О компании</span>
          </button>
          
          <button 
            className={`admin-tab ${activeTab === 'services' ? 'active' : ''}`}
            onClick={() => setActiveTab('services')}
          >
            <span className="tab-icon">🛠️</span>
            <span className="tab-text">Услуги</span>
          </button>
          
          <button 
            className={`admin-tab ${activeTab === 'contacts' ? 'active' : ''}`}
            onClick={() => setActiveTab('contacts')}
          >
            <span className="tab-icon">📧</span>
            <span className="tab-text">Сообщения</span>
          </button>
          
          <div className="sidebar-footer">
            <button 
              className="admin-tab logout"
              onClick={handleLogout}
            >
              <span className="tab-icon">🚪</span>
              <span className="tab-text">Выйти</span>
            </button>
          </div>
        </nav>

        {/* Контент панели */}
        <main className="admin-content">
          <div className="content-header">
            <h1>
              {activeTab === 'home' && 'Управление главной страницей'}
              {activeTab === 'company' && 'Управление информацией о компании'}
              {activeTab === 'services' && 'Управление услугами'}
              {activeTab === 'contacts' && 'Просмотр сообщений от клиентов'}
            </h1>
          </div>
          
          <div className="content-body">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  )
}

export default AdminDashboard