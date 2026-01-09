import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { fetchHomeItemDetail, fetchCompanyItemDetail } from '../../http/api.jsx'
import './DetailPage.css'

const DetailPage = ({ type = 'home' }) => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchData = type === 'home' ? fetchHomeItemDetail : fetchCompanyItemDetail
    
    fetchData(id)
      .then(res => {
        setItem(res.data)
        setLoading(false)
      })
      .catch(() => {
        setError('Ошибка загрузки детальной информации')
        setLoading(false)
      })
  }, [id, type])

  if (loading) return <div className="main-container">Загрузка...</div>
  if (error) return <div className="main-container">{error}</div>
  if (!item) return <div className="main-container">Информация не найдена</div>

  return (
    <div className="main-container detail-page">
      <button 
        className="back-button"
        onClick={() => navigate(-1)}
      >
        ← Назад
      </button>
      
      <article className="detail-content">

  {item.image && (
    <div className="detail-image-container">
      <img src={item.image} alt={item.title} className="detail-image" />
    </div>
  )}

  <h1 className="detail-title">{item.title}</h1>

  {item.meta && <div className="detail-meta">{item.meta}</div>}

  <p className="detail-content-text">{item.content}</p>

  {item.details && (
    <>
      <h3>Подробности:</h3>
    <div className="detail-details">
      {item.details.replace(/<br\s*\/?>/gi, '\n')}
    </div>
    </>
  )}
</article>

    </div>
  )
}

export default DetailPage