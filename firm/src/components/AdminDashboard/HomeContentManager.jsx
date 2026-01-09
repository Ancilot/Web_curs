import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { 
  fetchHomeInfo, 
  updateHomeContent, 
  addHomeContent,
  deleteHomeContent,
  uploadImage,
  deleteImageFile
} from '../../http/api.jsx'
import { setHomeInfo } from '../../Store/Slices/homeSlice'

const HomeContentManager = () => {
  const dispatch = useDispatch()
  const { info } = useSelector(state => state.home)
  const [forms, setForms] = useState([])
  const [selectedIndex, setSelectedIndex] = useState(null)
  const [form, setForm] = useState({ 
    id: null,
    title: '', 
    content: '', 
    details: '',       // новое поле
    image: null, 
    imagePreview: null,
    selectedFile: null,
    display_order: 0 
  })
  const [loading, setLoading] = useState(false)

  const SERVER_URL = 'http://localhost'

  useEffect(() => {
    loadData()
  }, [])

  const loadData = () => {
    fetchHomeInfo()
      .then(res => {
        setForms(res.data)
        dispatch(setHomeInfo(res.data))
      })
      .catch(err => console.error('Ошибка загрузки:', err))
  }

  const handleNewBlock = () => {
    setSelectedIndex(null)
    setForm({
      id: null,
      title: '',
      content: '',
      details: '',    // сброс
      image: null,
      imagePreview: null,
      selectedFile: null,
      display_order: 0
    })
  }

  const handleSelect = (index) => {
    setSelectedIndex(index)
    const selectedForm = forms[index]
    setForm({
      id: selectedForm.id,
      title: selectedForm.title || '',
      content: selectedForm.content || '',
      details: selectedForm.details || '',  // новое поле
      image: selectedForm.image || null,
      imagePreview: selectedForm.image || null,
      selectedFile: null,
      display_order: selectedForm.display_order || 0
    })
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (!file) return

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
      if (form.image) {
        await deleteImageFile(form.image)
        if (form.id) {
          await updateHomeContent({ 
            id: form.id, 
            title: form.title, 
            content: form.content, 
            details: form.details,   // не забываем
            display_order: form.display_order, 
            image: null 
          })
        }
      }

      setForm({ ...form, image: null, imagePreview: null, selectedFile: null })

      const input = document.getElementById('imageUpload')
      if (input) input.value = ''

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
        alert(`Ошибка: ${error.response?.data?.error || error.message}`)
        setLoading(false)
        return
      }
    }

    const submitData = {
      title: form.title,
      content: form.content,
      details: form.details,   // новое поле
      display_order: parseInt(form.display_order) || 0,
      image: imagePath
    }

    try {
      if (form.id) {
        await updateHomeContent({ id: form.id, ...submitData })
        alert('Блок обновлён!')
      } else {
        const res = await addHomeContent(submitData)
        alert('Новый блок создан!')
      }

      loadData()
      setForm({
        id: null,
        title: '',
        content: '',
        details: '',   // сброс
        image: null,
        imagePreview: null,
        selectedFile: null,
        display_order: 0
      })
      setSelectedIndex(null)

    } catch (error) {
      console.error('Ошибка сохранения:', error)
      alert(error.response?.data?.error || 'Ошибка сохранения')
    }

    setLoading(false)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Удалить этот блок?')) return

    setLoading(true)
    try {
      await deleteHomeContent(id)

      setForm({
        id: null,
        title: '',
        content: '',
        details: '',   // сброс
        image: null,
        imagePreview: null,
        selectedFile: null,
        display_order: 0
      })
      setSelectedIndex(null)

      loadData()
    } catch (error) {
      console.error('Ошибка удаления:', error)
      alert('Ошибка удаления')
    }
    setLoading(false)
  }

  return (
    <div>
      <div className="admin-form">
        <h2>{selectedIndex !== null ? `Редактировать блок #${form.id}` : 'Выберите блок для редактирования'}</h2>
        <form onSubmit={handleSubmit}>
          
          <label htmlFor="title">Заголовок</label>
          <input
            id="title"
            name="title"
            placeholder="Заголовок"
            value={form.title}
            onChange={handleChange}
            required
          />

          <label htmlFor="content">Содержание</label>
          <textarea
            id="content"
            name="content"
            placeholder="Содержание"
            value={form.content}
            onChange={handleChange}
            rows="4"
            required
          />

          <label htmlFor="details">Подробности</label>
          <textarea
            id="details"
            name="details"
            placeholder="Подробности"
            value={form.details}
            onChange={handleChange}
            rows="6"
          />

          <label htmlFor="display_order">Порядок отображения</label>
          <input
            id="display_order"
            name="display_order"
            type="number"
            placeholder="Порядок отображения"
            value={form.display_order}
            onChange={handleChange}
          />

          <label htmlFor="imageUpload">Изображение</label>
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
              onClick={handleNewBlock} 
              style={{ background: '#666', color: '#fff', padding: '5px 10px' }}
            >
              Новый блок
            </button>

            {selectedIndex !== null && (
              <button 
                type="button" 
                onClick={() => {
                  setForm({ id: null, title: '', content: '', details: '', image: null, imagePreview: null, selectedFile: null, display_order: 0 })
                  setSelectedIndex(null)
                }}
                style={{ background: '#999', color: '#fff', padding: '5px 10px' }}
              >
                Отмена
              </button>
            )}
          </div>

        </form>
      </div>

      <div className="admin-form">
        <h2>Все блоки ({forms.length})</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {forms.map((item, index) => (
            <div 
              key={item.id} 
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
              {item.image && (
                <img src={item.image} alt={item.title} style={{ maxWidth: '150px' }} />
              )}
              <div>
                <h3>{item.title || 'Без названия'}</h3>
                <p>{(item.content || '').substring(0, 100)}...</p>
                <small>Порядок: {item.display_order || 0}</small>
              </div>
              <div style={{ marginLeft: 'auto', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                <button 
                  onClick={(e) => { 
                    e.stopPropagation(); 
                    handleDelete(item.id) 
                  }} 
                  style={{ background: '#ff4444' }}
                  title="Удалить"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}

          {forms.length === 0 && (
            <p style={{ textAlign: 'center', color: '#999' }}>Нет добавленных блоков</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default HomeContentManager
