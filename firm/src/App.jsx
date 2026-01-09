import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./components/Home/Home.jsx";
import About from "./components/AboutCompany/AboutCompany.jsx";
import Services from "./components/Services/Services.jsx";
import Contact from "./components/Contacts/Contact.jsx";
import AdminLogin from "./components/AdminLogin/AdminLogin.jsx";
import AdminDashboard from "./components/AdminDashboard/AdminDashboard.jsx";
import DetailPage from "./components/DetailPage/DetailPage.jsx"; // Импортируем компонент детальной страницы
import Header from "./components/Header/Header.jsx";
import Footer from "./components/Footer/Footer.jsx";

import './App.css';

const App = () => {
  const [isDataLoaded, setIsDataLoaded] = useState(false);

  useEffect(() => {
    // Симуляция асинхронной загрузки контента
    const timer = setTimeout(() => {
      setIsDataLoaded(true); // когда данные загружены — отображаем футер
    }, 1000); // 1 секунда, можно заменить на реальный fetch

    return () => clearTimeout(timer);
  }, []);

  return (
    <BrowserRouter>
      <div className="app-container">
        <Header />
        <main className="app-main">
          <Routes>
            {/* Основные страницы */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            
            {/* Детальные страницы */}
            <Route path="/home/:id" element={<DetailPage type="home" />} />
            <Route path="/company/:id" element={<DetailPage type="company" />} />
            
            {/* Админка */}
            <Route path="/admin" element={<AdminLogin />} />
            <Route path="/dashboard" element={<AdminDashboard />} />
          </Routes>
        </main>
        {isDataLoaded && <Footer />}
      </div>
    </BrowserRouter>
  );
};

export default App;