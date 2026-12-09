
import { useState } from 'react'
import './App.css'

function App() {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function getWeather() {
    setLoading(true)
    setError('')

    try {
      const response = await fetch(
        'https://api.open-meteo.com/v1/forecast?latitude=53.35&longitude=83.76&current=temperature_2m,apparent_temperature,wind_speed_10m,weather_code&timezone=auto'
      )

      if (!response.ok) {
        throw new Error('Не удалось получить данные')
      }

      const data = await response.json()
      setWeather(data.current)
    } catch {
      setError('Не удалось загрузить погоду. Попробуйте ещё раз.')
    } finally {
      setLoading(false)
    }
  }

  function getWeatherInfo(code) {
    if (code === 0) return { icon: '☀️', description: 'Ясное небо' }
    if ([1, 2, 3].includes(code)) return { icon: '☁️', description: 'Облачно' }
    if ([45, 48].includes(code)) return { icon: '🌫️', description: 'Туман' }
    if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) {
      return { icon: '🌧️', description: 'Дождь' }
    }
    if ([71, 73, 75, 77, 85, 86].includes(code)) {
      return { icon: '❄️', description: 'Снег' }
    }
    if ([95, 96, 99].includes(code)) {
      return { icon: '⛈️', description: 'Гроза' }
    }

    return { icon: '🌤️', description: 'Переменная погода' }
  }

  const info = weather ? getWeatherInfo(weather.weather_code) : null

  return (
    <main className="app">
      <div className="weather-card">
        <div className="top">
          <span className="brand">WEATHER</span>
          <span className="location"> Барнаул, Россия</span>
        </div>

        <div className="heading">
          <p>ПОГОДА СЕГОДНЯ</p>
          <h1>Погода в Барнауле</h1>
          <span>Узнайте, что происходит за окном</span>
        </div>

        <button
          className="update-button"
          onClick={getWeather}
          disabled={loading}
        >
          {loading ? 'Загружаем...' : 'Обновить погоду'}
          <span>↗</span>
        </button>

        {error && <p className="error">{error}</p>}

        {weather && (
          <section className="weather-content">
            <div className="main-weather">
              <div className="weather-icon">{info.icon}</div>
              <div>
                <div className="temperature">
                  {Math.round(weather.temperature_2m)}°
                </div>
                <p className="description">{info.description}</p>
              </div>
            </div>

            <div className="weather-details">
              <div className="detail">
                <span className="detail-icon">🌡️</span>
                <div>
                  <span>Ощущается как</span>
                  <strong>{weather.apparent_temperature}°C</strong>
                </div>
              </div>

              <div className="detail">
                <span className="detail-icon">💨</span>
                <div>
                  <span>Скорость ветра</span>
                  <strong>{weather.wind_speed_10m} км/ч</strong>
                </div>
              </div>
            </div>
          </section>
        )}

        {!weather && !error && (
          <div className="empty">
            <div className="empty-icon">🌤️</div>
            <p>Погода ждёт вас</p>
            <span>Нажмите кнопку, чтобы получить актуальные данные</span>
          </div>
        )}

        <div className="footer">
          <span>Данные о погоде</span>
          <span>Open-Meteo API</span>
        </div>
      </div>
    </main>
  )
}

export default App
