import axios from "axios";

const BASE_URL = "http://localhost/api";

// Авторизация
export const adminLogin = (data) => axios.post(`${BASE_URL}/auth/login.php`, data);

// Главная страница
export const fetchHomeInfo = () => axios.get(`${BASE_URL}/home/get.php`);
export const addHomeContent = (data) => {
  const formData = new FormData();
  formData.append('title', data.title);
  formData.append('content', data.content);
  formData.append('details', data.details || '');
  formData.append('image', data.image || '');
  formData.append('display_order', data.display_order);

  return axios.post(`${BASE_URL}/home/add.php`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
};

export const updateHomeContent = (data) => {
  const formData = new FormData();
  formData.append('id', data.id);
  formData.append('title', data.title);
  formData.append('content', data.content);
  formData.append('details', data.details || '');
  formData.append('image', data.image || '');
  formData.append('display_order', data.display_order);
  
  return axios.post(`${BASE_URL}/home/update.php`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
};
export const deleteHomeContent = (id) => {
  const formData = new FormData();
  formData.append('id', id);

  return axios.post(`${BASE_URL}/home/delete.php`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
};


// О компании
export const fetchCompanyInfo = () => axios.get(`${BASE_URL}/company/get.php`);
export const addCompanyInfo = (data) => {
  const formData = new FormData();
  formData.append('title', data.title);
  formData.append('content', data.content);
  formData.append('details', data.details || '');
  formData.append('image', data.image || '');

  return axios.post(`${BASE_URL}/company/add.php`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
};
export const updateCompanyInfo = (data) => {
  const formData = new FormData();

  formData.append('id', data.id);
  formData.append('title', data.title);
  formData.append('content', data.content);
   formData.append('details', data.details || '');
  formData.append('image', data.image || '');

  return axios.post(`${BASE_URL}/company/update.php`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
};
export const deleteCompanyInfo = (id) => {
  const formData = new FormData();
  formData.append('id', id);

  return axios.post(`${BASE_URL}/company/delete.php`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
};


// Услуги
export const fetchServices = () => axios.get(`${BASE_URL}/services/get.php`);
// Добавление услуги
export const addService = (data) => {
  const formData = new FormData()
  formData.append('title', data.title)
  formData.append('description', data.description)
  formData.append('image', data.image || '') // image может быть null
  return axios.post(`${BASE_URL}/services/add.php`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
}
// Обновление услуги
export const updateService = (data) => {
  const formData = new FormData()
  formData.append('id', data.id)
  formData.append('title', data.title)
  formData.append('description', data.description)
  formData.append('image', data.image || '') // image может быть null
  return axios.post(`${BASE_URL}/services/update.php`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
}

// Удаление услуги
export const deleteService = (id) => {
  const formData = new FormData()
  formData.append('id', id)
  return axios.post(`${BASE_URL}/services/delete.php`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
}

// Контакты
export const sendContactMessage = (data) => {
  const formData = new FormData();
  formData.append('name', data.name);
  formData.append('phone', data.phone);
  formData.append('email', data.email);
  formData.append('message', data.message);

  return axios.post(`${BASE_URL}/contacts/send.php`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
}

export const fetchContactMessages = () => axios.get(`${BASE_URL}/contacts/get.php`);
export const deleteContactMessage = (id) => axios.post(`${BASE_URL}/contacts/delete.php`, { id });
export const markContactAsRead = (id) => axios.post(`${BASE_URL}/contacts/mark_read.php`, { id });

// Загрузка изображений
export const uploadImage = (file) => {
  const formData = new FormData();
  formData.append("image", file);

  return axios.post(`${BASE_URL}/upload.php`, formData);
};

// Удаление изображения с сервера
export const deleteImageFile = (path) => {
  const formData = new FormData();
  formData.append('path', path);
  return axios.post(`${BASE_URL}/deleteImage.php`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
};


// Главная страница - детальная информация
export const fetchHomeItemDetail = (id) => {
  const formData = new FormData();
  formData.append('id', id);
  
  return axios.post(`${BASE_URL}/home/get_detail.php`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
};

// О компании - детальная информация
export const fetchCompanyItemDetail = (id) => {
  const formData = new FormData();
  formData.append('id', id);
  
  return axios.post(`${BASE_URL}/company/get_detail.php`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
};
// Настройки сайта
export const fetchSettings = () => axios.get(`${BASE_URL}/settings/get.php`);
export const updateSettings = (data) => axios.post(`${BASE_URL}/settings/update.php`, data);