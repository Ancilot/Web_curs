import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { sendContactMessage } from '../../http/api.jsx'
import { setLoading, setError, setSuccess } from '../../store/Slices/contactsSlice.js'

const Contact = () => {
  const dispatch = useDispatch()
  const { loading, error, success } = useSelector(state => state.contacts)

  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(setLoading())
    sendContactMessage(form)
      .then(() => {
        dispatch(setSuccess('Сообщение отправлено!'))
        // Сброс формы после успешной отправки
        setForm({ name: '', phone: '', email: '', message: '' })
      })
      .catch(() => dispatch(setError('Ошибка отправки сообщения')))
  }

  return (
    <div className="main-container">
      <h1>Связаться с нами</h1>
      <form onSubmit={handleSubmit}>
        <input 
          name="name" 
          placeholder="Имя" 
          value={form.name}
          onChange={handleChange} 
          required 
        />
        <input 
          name="phone" 
          placeholder="Телефон" 
          value={form.phone}
          onChange={handleChange} 
          required 
        />
        <input 
          name="email" 
          type="email" 
          placeholder="Email" 
          value={form.email}
          onChange={handleChange} 
          required 
        />
        <textarea 
          name="message" 
          placeholder="Сообщение" 
          value={form.message}
          onChange={handleChange} 
          required 
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Отправка...' : 'Отправить'}
        </button>
      </form>
      {error && <p style={{color:'red'}}>{error}</p>}
      {success && <p style={{color:'green'}}>{success}</p>}
    </div>
  )
}

export default Contact
