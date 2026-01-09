import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { fetchCompanyInfo } from '../../http/api.jsx'
import { setCompanyInfo, setLoading, setError } from '../../store/Slices/companySlice.js'
import './AboutCompany.css'

const AboutCompany = () => {
  const dispatch = useDispatch()
  const { info, loading, error } = useSelector(state => state.company)

  useEffect(() => {
    dispatch(setLoading())
    fetchCompanyInfo()
      .then(res => dispatch(setCompanyInfo(res.data)))
      .catch(() => dispatch(setError('Ошибка загрузки информации о компании')))
  }, [dispatch])

  if (loading) return <div className="main-container">Загрузка...</div>
  if (error) return <div className="main-container">{error}</div>

  if (!info || info.length === 0) {
    return (
      <div className="main-container">
        <p>Информация о компании пока не добавлена</p>
      </div>
    )
  }

  return (
    <div className="main-container">
      <h1
        style={{
          textAlign: 'center',
          marginBottom: '30px',
          color: '#f39c12'
        }}
      >
        О нашей компании
      </h1>

      <div className="about-content">
        {info.map(item => (
          <div key={item.id} className="about-item">
            {item.image && (
              <img
                src={item.image}
                alt={item.title || ''}
                className="about-item__image"
              />
            )}

            <div className="about-item__content">
              {item.title && <h2 className="about-title">{item.title}</h2>}
              {item.meta && (
                <span className="about-item__meta">{item.meta}</span>
              )}
              {item.content && (
                <p className="about-preview">{item.content}</p>
              )}

              <Link
                to={`/company/${item.id}`}
                className="about-item__read-more"
              >
                Подробнее
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AboutCompany
