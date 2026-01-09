<?php

// ВАЖНО: эти настройки ДОЛЖНЫ быть ДО session_start()
ini_set('session.use_strict_mode', 1);

// Для React (localhost:5173) → PHP (localhost)
ini_set('session.cookie_samesite', 'None');
ini_set('session.cookie_secure', 'false'); // true — только если HTTPS
ini_set('session.cookie_httponly', 'true');

// Имя cookie 
session_name('SECURITY_FIRM_SESSID');

// Старт сессии
session_start();

// Защита от фиксации сессии
if (!isset($_SESSION['_initiated'])) {
    session_regenerate_id(true);
    $_SESSION['_initiated'] = true;
}
