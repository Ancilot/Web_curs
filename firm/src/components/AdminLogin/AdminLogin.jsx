import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { adminLogin } from '../../http/api.jsx'
import { setLoading, setError, loginSuccess } from '../../store/Slices/adminSlice.js'
import { useNavigate } from 'react-router-dom'
import './AdminLogin.css'

const AdminLogin = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error } = useSelector(state => state.admin)

  const [form, setForm] = useState({ login: '', password: '' })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(setLoading())
    
    adminLogin(form)
      .then((response) => {
        dispatch(loginSuccess())
        // Сохраняем в localStorage для сохранения сессии
        localStorage.setItem('adminLoggedIn', 'true')
        navigate('/dashboard')
      })
      .catch((error) => {
        dispatch(setError(error.response?.data?.error || 'Неверные данные'))
      })
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>🔐 Вход администратора</h1>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="login">Логин:</label>
            <input 
              id="login"
              name="login" 
              placeholder="Введите логин" 
              onChange={handleChange} 
              required 
              disabled={loading}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Пароль:</label>
            <input 
              id="password"
              name="password" 
              type="password" 
              placeholder="Введите пароль" 
              onChange={handleChange} 
              required 
              disabled={loading}
            />
          </div>
          
          <button type="submit" disabled={loading} className="login-button">
            {loading ? 'Вход...' : 'Войти'}
          </button>
          
          {error && <p className="error-message">{error}</p>}
        </form>
        
        <div className="login-footer">
          <p>Охранная фирма "Безопасность" &copy; 2025</p>
        </div>
      </div>
    </div>
  )
}

export default AdminLogin