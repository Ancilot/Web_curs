import { useState, useEffect } from 'react'
import axios from 'axios'
import './ContactsManager.css'

const ContactsManager = () => {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedMessage, setSelectedMessage] = useState(null)

  useEffect(() => {
    fetchMessages()
  }, [])

  const fetchMessages = async () => {
    try {
      const response = await axios.get('http://localhost/api/contacts/get.php')
      // Фильтруем null значения и добавляем проверку полей
      const filteredMessages = response.data
        .filter(msg => msg !== null)
        .map(msg => ({
          id: msg.id || 0,
          name: msg.name || 'Без имени',
          phone: msg.phone || 'Не указан',
          email: msg.email || 'Не указан',
          message: msg.message || 'Нет сообщения',
          is_read: msg.is_read || false,
          created_at: msg.created_at || new Date().toISOString()
        }))
        .reverse() // новые сообщения первыми
      
      setMessages(filteredMessages)
    } catch (error) {
      console.error('Ошибка загрузки сообщений:', error)
      setMessages([]) // Устанавливаем пустой массив при ошибке
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteMessage = async (id) => {
    if (!window.confirm('Удалить это сообщение?')) return
    
    try {
      await axios.post('http://localhost/api/contacts/delete.php', { id })
      fetchMessages()
      setSelectedMessage(null)
    } catch (error) {
      console.error('Ошибка удаления:', error)
      alert('Ошибка удаления сообщения')
    }
  }

  const markAsRead = async (id) => {
    try {
      await axios.post('http://localhost/api/contacts/mark_read.php', { id })
      fetchMessages()
    } catch (error) {
      console.error('Ошибка обновления:', error)
    }
  }

  if (loading) {
    return <div className="loading">Загрузка сообщений...</div>
  }

  return (
    <div className="contacts-manager">
      <div className="messages-list">
        <h2>Сообщения ({messages.length})</h2>
        
        {messages.length === 0 ? (
          <div className="empty-messages">
            📭 Нет сообщений
          </div>
        ) : (
          <div className="messages-container">
            {messages.map(message => (
              <div 
                key={message.id} 
                className={`message-item ${!message.is_read ? 'unread' : ''} ${selectedMessage?.id === message.id ? 'selected' : ''}`}
                onClick={() => setSelectedMessage(message)}
              >
                <div className="message-header">
                  <strong>{message.name}</strong>
                  <small>
                    {message.created_at 
                      ? new Date(message.created_at).toLocaleDateString() 
                      : 'Нет даты'
                    }
                  </small>
                </div>
                
                {/* Безопасное использование substring */}
                <p className="message-preview">
                  {message.message 
                    ? (message.message.length > 100 
                        ? message.message.substring(0, 100) + '...' 
                        : message.message)
                    : 'Нет текста сообщения'
                  }
                </p>
                
                {!message.is_read && (
                  <span className="unread-badge">Новое</span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="message-detail">
        {selectedMessage ? (
          <>
            <div className="message-header">
              <h3>Сообщение от: {selectedMessage.name}</h3>
              <div className="message-actions">
                <button onClick={() => markAsRead(selectedMessage.id)}>
                  {selectedMessage.is_read ? '✓ Прочитано' : 'Отметить как прочитанное'}
                </button>
                <button 
                  onClick={() => handleDeleteMessage(selectedMessage.id)}
                  className="delete-btn"
                >
                  Удалить
                </button>
              </div>
            </div>
            
            <div className="message-info">
              <p><strong>📞 Телефон:</strong> {selectedMessage.phone}</p>
              <p><strong>📧 Email:</strong> {selectedMessage.email}</p>
              <p><strong>📅 Дата:</strong> {
                selectedMessage.created_at 
                  ? new Date(selectedMessage.created_at).toLocaleString() 
                  : 'Дата не указана'
              }</p>
            </div>
            
            <div className="message-content">
              <h4>Текст сообщения:</h4>
              <p>{selectedMessage.message || 'Нет текста сообщения'}</p>
            </div>
          </>
        ) : (
          <div className="select-message">
            <p>{messages.length > 0 ? '👈 Выберите сообщение для просмотра' : '📭 Нет сообщений для просмотра'}</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default ContactsManager