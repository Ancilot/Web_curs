import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { 
  fetchServices, 
  addService, 
  updateService, 
  deleteService,
  uploadImage,
  deleteImageFile
} from '../../http/api.jsx'
import { setServices } from '../../store/Slices/servicesSlice'

const ServicesManager = () => {
  const dispatch = useDispatch()
  const { list } = useSelector(state => state.services)

  const [forms, setForms] = useState([]) // Все услуги
  const [selectedIndex, setSelectedIndex] = useState(null) // Выбранная услуга
  const [form, setForm] = useState({
    id: null,
    title: '',
    description: '',
    image: null,
    imagePreview: null,
    selectedFile: null
  })
  const [loading, setLoading] = useState(false)

  const SERVER_URL = 'http://localhost'

  useEffect(() => {
    loadData()
  }, [])

  const loadData = () => {
    fetchServices()
      .then(res => {
        setForms(res.data || [])
        dispatch(setServices(res.data))
      })
      .catch(err => console.error('Ошибка загрузки услуг:', err))
  }

  const handleNewService = () => {
    setSelectedIndex(null)
    setForm({
      id: null,
      title: '',
      description: '',
      image: null,
      imagePreview: null,
      selectedFile: null
    })
  }

  const handleSelect = (index) => {
    setSelectedIndex(index)
    const selectedForm = forms[index]
    setForm({
      id: selectedForm.id,
      title: selectedForm.title || '',
      description: selectedForm.description || '',
      image: selectedForm.image || null,
      imagePreview: selectedForm.image || null,
      selectedFile: null
    })
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (!file) return

    // Если имя файла совпадает с уже существующим, используем его
    if (file.name === form.image?.split('/').pop()) {
      setForm({ ...form, imagePreview: form.image, selectedFile: null })
    } else {
      setForm({ ...form, selectedFile: file, imagePreview: URL.createObjectURL(file) })
    }

    e.target.value = ''
  }

  const handleDeleteImage = async () => {
    if (!form.image && !form.selectedFile) return
    if (!window.confirm('Удалить изображение?')) return

    setLoading(true)
    try {
      // Если изображение уже на сервере
      if (form.image) {
        await deleteImageFile(form.image)

        // Если услуга существует, обновляем её в БД
        if (form.id) {
          await updateService({
            id: form.id,
            title: form.title,
            description: form.description,
            image: null
          })
        }
      }

      // Сбрасываем форму локально
      setForm({ ...form, image: null, imagePreview: null, selectedFile: null })

      const input = document.getElementById('imageUpload')
      if (input) input.value = ''

      // Обновляем список только для существующей услуги
      if (form.id) loadData()
    } catch (error) {
      console.error('Ошибка удаления изображения:', error)
      alert('Не удалось удалить изображение')
    }
    setLoading(false)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    let imagePath = form.image

    if (form.selectedFile) {
      try {
        const res = await uploadImage(form.selectedFile)
        imagePath = SERVER_URL + res.data.path
      } catch (error) {
        console.error('Ошибка загрузки изображения:', error)
        alert('Ошибка загрузки изображения')
        setLoading(false)
        return
      }
    }

    const submitData = {
      title: form.title,
      description: form.description,
      image: imagePath
    }

    try {
      if (form.id) {
        await updateService({ id: form.id, ...submitData })
        alert('Услуга обновлена!')
      } else {
        await addService(submitData)
        alert('Новая услуга создана!')
      }

      loadData()
      setForm({ id: null, title: '', description: '', image: null, imagePreview: null, selectedFile: null })
      setSelectedIndex(null)
    } catch (error) {
      console.error('Ошибка сохранения услуги:', error)
      alert('Ошибка сохранения!')
    }
    setLoading(false)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Удалить эту услугу?')) return

    setLoading(true)
    try {
      await deleteService(id)
      setForm({ id: null, title: '', description: '', image: null, imagePreview: null, selectedFile: null })
      setSelectedIndex(null)
      loadData()
    } catch (error) {
      console.error('Ошибка удаления услуги:', error)
      alert('Ошибка удаления!')
    }
    setLoading(false)
  }

  return (
    <div>
      {/* Форма редактирования/создания услуги */}
      <div className="admin-form">
        <h2>{selectedIndex !== null ? 'Редактировать услугу' : 'Создать новую услугу'}</h2>
        <form onSubmit={handleSubmit}>
          <label htmlFor="title">Название услуги</label>
          <input
            id="title"
            name="title"
            placeholder="Название услуги"
            value={form.title}
            onChange={handleChange}
            required
          />

          <label htmlFor="description">Описание услуги</label>
          <textarea
            id="description"
            name="description"
            placeholder="Описание услуги"
            value={form.description}
            onChange={handleChange}
            rows="4"
            required
          />

          <label htmlFor="imageUpload">Изображение услуги</label>
          <input
            id="imageUpload"
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
          />

          {form.imagePreview && (
            <div style={{ marginTop: '10px' }}>
              <small>Текущее изображение:</small>
              <br />
              <img src={form.imagePreview} alt="Preview" width="100" />
              <button
                type="button"
                onClick={handleDeleteImage}
                style={{ marginLeft: '10px', fontSize: '12px', padding: '2px 5px' }}
              >
                Удалить изображение
              </button>
            </div>
          )}

          <div style={{ marginTop: '10px', display: 'flex', gap: '15px' }}>
            <button type="submit" disabled={loading}>
              {form.id ? (loading ? 'Сохранение...' : 'Обновить') : (loading ? 'Сохранение...' : 'Создать')}
            </button>

            <button
              type="button"
              onClick={handleNewService}
              style={{ background: '#666', color: '#fff', padding: '5px 10px' }}
            >
              Новая услуга
            </button>

            {selectedIndex !== null && (
              <button
                type="button"
                onClick={handleNewService}
                style={{ background: '#999', color: '#fff', padding: '5px 10px' }}
              >
                Отмена
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Список услуг */}
      <div className="admin-form">
        <h2>Список услуг ({forms.length})</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {forms.map((service, index) => (
            <div
              key={service.id}
              className="admin-card"
              style={{
                border: selectedIndex === index ? '2px solid #007BFF' : '1px solid #ccc',
                padding: '10px',
                cursor: 'pointer',
                display: 'flex',
                gap: '10px'
              }}
              onClick={() => handleSelect(index)}
            >
              {service.image && <img src={service.image} alt={service.title} style={{ maxWidth: '150px' }} />}
              <div>
                <h3>{service.title || 'Без названия'}</h3>
                <p>{(service.description || '').substring(0, 100)}...</p>
              </div>
              <div style={{ marginLeft: 'auto' }}>
                <button
                  onClick={(e) => { e.stopPropagation(); handleDelete(service.id) }}
                  style={{ background: '#ff4444' }}
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
          {forms.length === 0 && (
            <p style={{ textAlign: 'center', color: '#999' }}>Нет добавленных услуг</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default ServicesManager
