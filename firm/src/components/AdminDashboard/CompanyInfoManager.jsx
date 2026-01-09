import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { 
  fetchCompanyInfo, 
  updateCompanyInfo, 
  addCompanyInfo, 
  deleteCompanyInfo,
  uploadImage,
  deleteImageFile
} from '../../http/api.jsx'
import { setCompanyInfo } from '../../store/Slices/companySlice'

const SERVER_URL = 'http://localhost'

const CompanyInfoManager = () => {
  const dispatch = useDispatch()
  const { info } = useSelector(state => state.company)

  const [forms, setForms] = useState([])
  const [selectedIndex, setSelectedIndex] = useState(null)
  const [form, setForm] = useState({
    id: null,
    title: '',
    content: '',
    details: '',      // новое поле
    image: null,
    imagePreview: null,
    selectedFile: null
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = () => {
    fetchCompanyInfo()
      .then(res => {
        setForms(res.data || [])
        dispatch(setCompanyInfo(res.data))
      })
      .catch(err => console.error('Ошибка загрузки:', err))
  }

  const handleNewBlock = () => {
    setSelectedIndex(null)
    setForm({ id: null, title: '', content: '', details: '', image: null, imagePreview: null, selectedFile: null })
  }

  const handleSelect = (index) => {
    setSelectedIndex(index)
    const item = forms[index]
    setForm({
      id: item.id,
      title: item.title || '',
      content: item.content || '',
      details: item.details || '',      // новое поле
      image: item.image || null,
      imagePreview: item.image || null,
      selectedFile: null
    })
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleImageUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    setLoading(true)
    try {
      setForm({ ...form, selectedFile: file, imagePreview: URL.createObjectURL(file) })
      e.target.value = ''
    } catch (error) {
      console.error('Ошибка загрузки изображения:', error)
      alert('Ошибка загрузки изображения')
      e.target.value = ''
    }
    setLoading(false)
  }

  const handleRemoveImage = async () => {
    if (!form.image && !form.selectedFile) return
    if (!window.confirm('Удалить изображение?')) return

    setLoading(true)
    try {
      if (form.image) {
        await deleteImageFile(form.image)

        if (form.id) {
          await updateCompanyInfo({ 
            id: form.id, 
            title: form.title, 
            content: form.content, 
            details: form.details,   // учитываем новое поле
            image: null 
          })
        }
      }

      setForm({ ...form, image: null, imagePreview: null, selectedFile: null })
      const input = document.getElementById('companyImage')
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

    try {
      if (form.selectedFile) {
        const res = await uploadImage(form.selectedFile)
        imagePath = SERVER_URL + res.data.path
      }

      const submitData = { 
        title: form.title, 
        content: form.content, 
        details: form.details,    // новое поле
        image: imagePath 
      }

      if (form.id) {
        await updateCompanyInfo({ id: form.id, ...submitData })
        alert('Блок обновлён!')
      } else {
        const res = await addCompanyInfo(submitData)
        alert('Новый блок создан!')
      }

      setForm({ id: null, title: '', content: '', details: '', image: null, imagePreview: null, selectedFile: null })
      setSelectedIndex(null)
      loadData()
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
      await deleteCompanyInfo(id)
      setForm({ id: null, title: '', content: '', details: '', image: null, imagePreview: null, selectedFile: null })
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
          <input id="title" name="title" placeholder="Заголовок" value={form.title} onChange={handleChange} required />

          <label htmlFor="content">Описание</label>
          <textarea id="content" name="content" placeholder="Описание" value={form.content} onChange={handleChange} rows="4" required />

          <label htmlFor="details">Подробности</label>
          <textarea id="details" name="details" placeholder="Подробности" value={form.details} onChange={handleChange} rows="6" />

          <label htmlFor="companyImage">Изображение</label>
          <input id="companyImage" type="file" accept="image/*" onChange={handleImageUpload} />

          {form.imagePreview && (
            <div style={{ marginTop: '10px' }}>
              <small>Текущее изображение:</small>
              <br />
              <img src={form.imagePreview} alt="Preview" width="150" />
              <br />
              <button type="button" onClick={handleRemoveImage} style={{ marginTop: '5px', fontSize: '12px' }}>
                Удалить изображение
              </button>
            </div>
          )}

          <div style={{ marginTop: '10px', display: 'flex', gap: '15px' }}>
            <button type="submit" disabled={loading}>
              {form.id ? (loading ? 'Сохранение...' : 'Обновить') : (loading ? 'Сохранение...' : 'Создать')}
            </button>

            <button type="button" onClick={handleNewBlock} style={{ background: '#666', color: '#fff', padding: '5px 10px' }}>
              Новый блок
            </button>

            {selectedIndex !== null && (
              <button type="button" onClick={handleNewBlock} style={{ background: '#999', color: '#fff', padding: '5px 10px' }}>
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
              {item.image && <img src={item.image} alt={item.title} style={{ maxWidth: '150px' }} />}
              <div>
                <h3>{item.title || 'Без названия'}</h3>
                <p>{(item.content || '').substring(0, 100)}...</p>
              </div>
              <div style={{ marginLeft: 'auto', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                <button
                  onClick={(e) => { e.stopPropagation(); handleDelete(item.id) }}
                  style={{ background: '#ff4444' }}
                  title="Удалить"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}

          {forms.length === 0 && <p style={{ textAlign: 'center', color: '#999' }}>Нет данных</p>}
        </div>
      </div>
    </div>
  )
}

export default CompanyInfoManager
