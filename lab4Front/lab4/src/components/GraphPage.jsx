import React, { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { logoutAction, setPointsAction, addPointAction } from '../store';

const GraphPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token, points } = useSelector(state => state);

  const [x, setX] = useState(0);    
  const [y, setY] = useState('');  
  const [r, setR] = useState(1);    

  const canvasRef = useRef(null);


  const xValues = [-3, -2, -1, 0, 1, 2, 3, 4, 5];
  const rValues = [-3, -2, -1, 0, 1, 2, 3, 4, 5];


  const checkHitOnFrontend = (xVal, yVal, rVal) => {
    if (rVal <= 0) return false;

   
    if (xVal <= 0 && yVal >= 0) {
      return yVal <= xVal + (rVal / 2.0);
    }

    
    if (xVal <= 0 && yVal <= 0) {
      return (xVal * xVal + yVal * yVal) <= (rVal * rVal);
    }

   
    if (xVal >= 0 && yVal <= 0) {
      return xVal <= rVal && yVal >= -(rVal / 2.0);
    }

    return false;
  };

  useEffect(() => {
    const fetchPoints = async () => {
      try {
        const response = await fetch('api/points', {
          method: 'GET',
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (response.ok) {
          const data = await response.json();
          dispatch(setPointsAction(data)); 
        }
      } catch (error) {
        console.error("Ошибка загрузки точек:", error);
      }
    };
    fetchPoints();
  }, [token, dispatch]);

 
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

  
    const centerX = width / 2;
    const centerY = height / 2;
    const scale = 40; 
    ctx.clearRect(0, 0, width, height);

  
    if (r > 0) {
      ctx.fillStyle = '#4299e1';

      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(centerX - (r/2) * scale, centerY);
      ctx.lineTo(centerX, centerY - (r/2) * scale);
      ctx.fill();

    
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, r * scale, 0.5 * Math.PI, 1 * Math.PI);
      ctx.fill();

  
      ctx.fillRect(centerX, centerY, r * scale, (r/2) * scale);
    }

    
    ctx.strokeStyle = 'black';
    ctx.lineWidth = 1;

    ctx.beginPath();
    ctx.moveTo(0, centerY);
    ctx.lineTo(width, centerY);
    ctx.stroke();


    ctx.beginPath();
    ctx.moveTo(centerX, 0);
    ctx.lineTo(centerX, height);
    ctx.stroke();

      ctx.fillStyle = 'black';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';

    for (let i = -5; i <= 5; i++) {
      if (i === 0) continue;
      const xPos = centerX + i * scale;
      const yPos = centerY - i * scale;

    
      ctx.beginPath();
      ctx.moveTo(xPos, centerY - 3);
      ctx.lineTo(xPos, centerY + 3);
      ctx.stroke();
      ctx.fillText(i.toString(), xPos, centerY + 5);

    
      ctx.beginPath();
      ctx.moveTo(centerX - 3, yPos);
      ctx.lineTo(centerX + 3, yPos);
      ctx.stroke();
      

      ctx.save();
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(i.toString(), centerX - 5, yPos);
      ctx.restore();
    }

    ctx.fillText("X", width - 10, centerY - 15);
    ctx.fillText("Y", centerX + 10, 5);


    points.forEach(p => {
      const pX = centerX + p.x * scale;
      const pY = centerY - p.y * scale;

      ctx.beginPath();
      ctx.arc(pX, pY, 4, 0, 2 * Math.PI);

    
      const isHitNow = checkHitOnFrontend(p.x, p.y, r);
      
      ctx.fillStyle = isHitNow ? '#2ecc71' : '#e74c3c'; 
      ctx.fill();

      ctx.strokeStyle = 'white';
      ctx.stroke();
    });

  }, [r, points]);

  const handleCanvasClick = async (e) => {
    if (r <= 0) {
      toast.error("Выберите положительный радиус R для отправки!");
      return;
    }

    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const width = canvas.width;
    const height = canvas.height;
    const scale = 40;

    const rawX = (clickX - width / 2) / scale;
    const rawY = (height / 2 - clickY) / scale;

    const formattedX = parseFloat(rawX.toFixed(2));
    const formattedY = parseFloat(rawY.toFixed(2));

    await sendPoint(formattedX, formattedY, r);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const yParsed = parseFloat(y.replace(',', '.'));
    
    if (isNaN(yParsed) || yParsed < -5 || yParsed > 5) {
      toast.error("Y должен быть числом от -5 до 5");
      return;
    }

    if (r <= 0) {
      toast.error("Радиус R должен быть положительным!");
      return;
    }

    await sendPoint(x, yParsed, r);
  };

  const sendPoint = async (xVal, yVal, rVal) => {
    try {
      const response = await fetch('api/points', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ x: xVal, y: yVal, r: rVal })
      });

      const data = await response.json();

      if (response.ok) {
        dispatch(addPointAction(data));
      } else {
        toast.error(data.message || "Ошибка сервера");
      }
    } catch (e) {
      console.error(e);
      toast.error("Ошибка сети");
    }
  };

  const handleLogout = () => {
    dispatch(logoutAction()); 
    navigate('/login');
  };

  return (
    <div className="main-wrapper">
      <header className="app-header">
        <div className="header-content">
          <span>Никифоров Кирилл</span>
          <span>Группа: P3209</span>
          <span>Вариант: 5252</span>
          <button className="logout-btn" onClick={handleLogout}>Выйти</button>
        </div>
      </header>

      <div className="graph-page-container">
        <div className="left-column">
          
          <div className="card graph-card">
            <canvas 
              ref={canvasRef}
              width={400} 
              height={400}
              onClick={handleCanvasClick}
              style={{ cursor: r > 0 ? 'crosshair' : 'not-allowed' }}
            />
          </div>

          <div className="card form-card">
            <form onSubmit={handleSubmit}>
              
              <div className="form-group">
                <label>X:</label>
                <div className="radio-group">
                  {xValues.map(val => (
                    <label 
                      key={val} 
                      className={`radio-label ${x === val ? 'active' : ''}`}
                    >
                      <input 
                        type="radio" 
                        name="x" 
                        value={val} 
                        checked={x === val}
                        onChange={() => setX(val)}
                      />
                      {val}
                    </label>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label>Y (-5 ... 5):</label>
                <input 
                  type="text" 
                  value={y}
                  onChange={(e) => setY(e.target.value)}
                  placeholder="Введите значение" 
                />
              </div>

              <div className="form-group">
                <label>R:</label>
                <div className="radio-group">
                  {rValues.map(val => (
                    <label 
                      key={val} 
                      className={`radio-label ${r === val ? 'active' : ''} ${val <= 0 ? 'disabled' : ''}`}
                    >
                      <input 
                        type="radio" 
                        name="r" 
                        value={val} 
                        checked={r === val}
                        onChange={() => setR(val)}
                      />
                      {val}
                    </label>
                  ))}
                </div>
              </div>

              <button type="submit" className="primary-btn">
                Проверить
              </button>
            </form>
          </div>
        </div>

        <div className="right-column">
          <div className="card table-card">
            <h3>История</h3>
            <div className="table-responsive">
              {points.length === 0 ? (
                <p className="no-data">Нет результатов</p>
              ) : (
                <table>
                  <thead>
                    <tr>
                      <th>X</th>
                      <th>Y</th>
                      <th>R</th>
                      <th>Результат</th>
                      <th>Время</th>
                      <th>Скрипт(Нс)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {points.map((p, i) => (
                      <tr key={i} className={p.result ? 'hit' : 'miss'}>
                        <td>{parseFloat(p.x).toFixed(2)}</td>
                        <td>{parseFloat(p.y).toFixed(2)}</td>
                        <td>{p.r}</td>
                        <td>{p.result ? 'Попал' : 'Мимо'}</td>
                        <td>{p.executedAt}</td>
                        <td>{p.executionTime}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GraphPage;