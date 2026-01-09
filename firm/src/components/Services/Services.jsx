import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchServices } from '../../http/api.jsx'
import { setServices, setLoading, setError } from '../../store/Slices/servicesSlice.js'
import './Services.css'

const Services = () => {
  const dispatch = useDispatch()
  const { list, loading, error } = useSelector(state => state.services)

  useEffect(() => {
    dispatch(setLoading())
    fetchServices()
      .then(res => {
        // Проверяем, что данные массив
        if (Array.isArray(res.data)) {
          dispatch(setServices(res.data))
        } else {
          dispatch(setError('Некорректный формат данных'))
        }
      })
      .catch(() => dispatch(setError('Ошибка загрузки услуг')))
  }, [dispatch])

  if (loading) return <div>Загрузка...</div>
  if (error) return <div>{error}</div>

 return (
  <div className="main-container">
    {Array.isArray(list) && list.length > 0 ? (
      list.map((service, index) => (
        <div key={service.id ?? index} className="card">
          {service.image && (
            <img src={service.image} alt={service.title} />
          )}

          <div className="card-content">
            <h2>{service.title}</h2>
            <p>{service.description}</p>
          </div>
        </div>
      ))
    ) : (
      <p>Список пока пуст</p>
    )}
  </div>
)
}

export default Services
