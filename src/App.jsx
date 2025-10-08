import { useState, useEffect } from 'react'
import useWeather from './hooks/useWeather'
import { formatDayDate } from './utils/formatDate'
import ToggleTheme from './components/ToggleTheme'
import SearchBar from './components/SearchBar'
import Loader from './components/Loader'
import WeatherIcon, { MetricIcon } from './components/WeatherIcon'
import ForecastList from './components/ForecastList'

export default function App() {
  const { weather, loading, error, fetchByQuery, fetchByCoords, clearWeather } = useWeather()
  const [mode, setMode] = useState('search')
  const [uiError, setUiError] = useState('')

  useEffect(() => {
    clearWeather()
    setUiError('')
  }, [mode])

  async function handleSearchExact(q) {
    const data = await fetchByQuery(q, 'search')
    if (!data) return
    if (data.location && data.location.name.toLowerCase() !== q.toLowerCase()) {
      setUiError('City not found')
      return
    }
    setUiError('')
  }

  useEffect(() => {
    if (mode === 'location') {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          fetchByCoords(pos.coords.latitude, pos.coords.longitude)
          setUiError('')
        },
        () => setUiError('Unable to retrieve location'),
        { timeout: 8000 }
      )
    }
  }, [mode])

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 to-white dark:from-gray-900 dark:to-gray-800 transition-colors">
      <div className="w-full max-w-6xl mx-auto px-6">
        <div className="relative flex items-center justify-center mb-6">
          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-blue-700 to-purple-700 text-transparent bg-clip-text text-center">
            Weather Forecast Dashboard
          </h1>
          <div className="absolute right-0">
            <ToggleTheme />
          </div>
        </div>

        <div className="w-full mb-4">
          <div className="flex w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <button
              onClick={() => setMode('search')}
              className={`w-1/2 px-4 py-2 transition ${
                mode === 'search'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 dark:text-gray-200'
              }`}
            >
              Search
            </button>
            <button
              onClick={() => setMode('location')}
              className={`w-1/2 px-4 py-2 transition ${
                mode === 'location'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 dark:text-gray-200'
              }`}
            >
              Current Location
            </button>
          </div>
        </div>

        {mode === 'search' && <SearchBar onSearch={handleSearchExact} />}

        {(uiError || error) && (
          <div className="mt-2 p-3 rounded-lg bg-red-100 dark:bg-red-700 text-red-700 dark:text-red-100 text-center w-full">
            {uiError || error}
          </div>
        )}
        {loading && <Loader />}

        {weather && !loading && !(uiError || error) && (
          <>
            <div className="w-full my-8 p-8 rounded-3xl bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg shadow-xl flex flex-col md:flex-row md:items-center md:justify-between gap-8">
              <div className="flex items-center gap-6 flex-1">
                <div className="p-3 rounded-2xl bg-gradient-to-br from-white to-blue-50 dark:from-gray-700 dark:to-gray-800">
                  <WeatherIcon
                    condition={weather.current.condition.text}
                    isDay={weather.current.is_day === 1}
                    size={84}
                  />
                </div>
                <div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">
                    {formatDayDate(weather.forecast.forecastday[0].date)}
                  </div>
                  <div className="text-3xl font-extrabold mt-2 text-gray-900 dark:text-white">
                    {Math.round(weather.current.temp_c)}°C
                  </div>
                  <div className="text-lg mt-1 text-gray-700 dark:text-gray-200 capitalize">
                    {weather.current.condition.text}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                    {weather.location.name}, {weather.location.country}
                  </div>
                </div>
              </div>

              <div className="flex gap-4 w-full md:w-1/2 justify-around">
                <div className="flex flex-col items-center p-4 rounded-xl bg-white dark:bg-gray-800/80 shadow flex-1">
                  <MetricIcon type="humidity" size={28} />
                  <div className="text-sm text-gray-600 dark:text-gray-300 mt-2">Humidity</div>
                  <div className="text-xl font-semibold mt-1 text-gray-900 dark:text-white">
                    {weather.current.humidity}%
                  </div>
                </div>
                <div className="flex flex-col items-center p-4 rounded-xl bg-white dark:bg-gray-800/80 shadow flex-1">
                  <MetricIcon type="wind" size={28} />
                  <div className="text-sm text-gray-600 dark:text-gray-300 mt-2">Wind</div>
                  <div className="text-xl font-semibold mt-1 text-gray-900 dark:text-white">
                    {weather.current.wind_kph} kph
                  </div>
                </div>
                <div className="flex flex-col items-center p-4 rounded-xl bg-white dark:bg-gray-800/80 shadow flex-1">
                  <MetricIcon type="pressure" size={28} />
                  <div className="text-sm text-gray-600 dark:text-gray-300 mt-2">Pressure</div>
                  <div className="text-xl font-semibold mt-1 text-gray-900 dark:text-white">
                    {weather.current.pressure_mb} mb
                  </div>
                </div>
              </div>
            </div>

            <ForecastList forecast={weather.forecast.forecastday.slice(1)} />
          </>
        )}
      </div>
    </div>
  )
}