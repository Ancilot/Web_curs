import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { fetchHomeInfo } from '../../http/api.jsx'
import { setHomeInfo, setHomeLoading, setHomeError } from '../../Store/Slices/homeSlice.js'
import './Home.css'

const Home = () => {
  const dispatch = useDispatch()
  const { info, loading, error } = useSelector(state => state.home)

  useEffect(() => {
    dispatch(setHomeLoading())
    fetchHomeInfo()
      .then(res => dispatch(setHomeInfo(res.data)))
      .catch(() => dispatch(setHomeError('Ошибка загрузки информации для главной')))
  }, [dispatch])

  if (loading) {
    return <div className="main-container">Загрузка...</div>
  }

  if (error) {
    return <div className="main-container">{error}</div>
  }

  if (!info || info.length === 0) {
    return (
      <div className="main-container">
        <p>Информация о компании пока не добавлена</p>
      </div>
    )
  }

  return (
    <div className="main-container">
      <div className="home-content">
        {info.map(item => (
          <div key={item.id} className="home-item">
            {item.image && (
              <img
                src={item.image}
                alt={item.title || ''}
                className="home-item__image"
              />
            )}

            <div className="home-item__content">
              {item.title && (
                <h2 className="home-title">{item.title}</h2>
              )}

              {item.meta && (
                <span className="home-item__meta">{item.meta}</span>
              )}

              {item.content && (
                <p className="home-preview">{item.content}</p>
              )}

              <Link
                to={`/home/${item.id}`}
                className="home-item__read-more"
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

export default Home
