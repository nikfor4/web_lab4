import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { loginAction } from '../store';

const AuthPage = () => {
  const [isLoginMode, setIsLoginMode] = useState(true);
  
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: ''
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async () => {
    if (!formData.username || !formData.password) {
      toast.error("Введите логин и пароль");
      return;
    }

    try {
      const response = await fetch('api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: formData.username,
          password: formData.password
        })
      });

      const data = await response.json();

      if (response.ok) {
        dispatch(loginAction({ username: formData.username, token: data.token }));
        toast.success("Вход выполнен!");
        navigate('/graph');
      } else {
        toast.error(data.message || "Ошибка входа");
      }
    } catch (error) {
      console.error(error);
      toast.error("Ошибка соединения с сервером");
    }
  };

  const handleRegister = async () => {
    if (!formData.username || !formData.password) {
        toast.error("Заполните поля"); 
        return;
    }
    if (formData.password !== formData.confirmPassword) {
        toast.error("Пароли не совпадают");
        return;
    }

    try {
      const response = await fetch('api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: formData.username,
          password: formData.password
        })
      });

      const data = await response.json();

      if (response.ok) {
        toast.success(data.message);
        setIsLoginMode(true);
        setFormData({ username: '', password: '', confirmPassword: '' });
      } else {
        toast.error(data.message || "Ошибка регистрации");
      }
    } catch (error) {
      console.error(error);
      toast.error("Ошибка соединения с сервером");
    }
  };

  return (
    <div className="main-wrapper">
     
      <header className="app-header">
        <div className="header-content">
          <span>Никифоров Кирилл</span>
          <span>Группа: P3209</span>
          <span>Вариант: 5252</span>
        </div>
      </header>

    
      <div className="auth-container">
        <div className="auth-card">
          <h2>{isLoginMode ? 'Вход' : 'Регистрация'}</h2>
          
          <div className="input-group">
            <input
              type="text"
              name="username"
              placeholder="Логин"
              value={formData.username}
              onChange={handleChange}
            />
          </div>
          
          <div className="input-group">
            <input
              type="password"
              name="password"
              placeholder="Пароль"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          {!isLoginMode && (
            <div className="input-group">
              <input
                type="password"
                name="confirmPassword"
                placeholder="Повторите пароль"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
            </div>
          )}

          <div className="actions">
            {isLoginMode ? (
              <button className="primary-btn" onClick={handleLogin}>Войти</button>
            ) : (
              <button className="primary-btn" onClick={handleRegister}>Зарегистрироваться</button>
            )}
          </div>

          <div className="toggle-link" onClick={() => setIsLoginMode(!isLoginMode)}>
            {isLoginMode ? 'Нет аккаунта? Зарегистрироваться' : 'Уже есть аккаунт? Войти'}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;