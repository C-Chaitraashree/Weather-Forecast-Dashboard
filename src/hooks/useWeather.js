import { useState } from 'react'
import { WEATHER_API_KEY } from '../config'

export default function useWeather() {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function fetchByQuery(q, mode = 'search') {
    setLoading(true)
    setError(null)
    setWeather(null)
    try {
      const res = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=${WEATHER_API_KEY}&q=${encodeURIComponent(
          q
        )}&days=8&aqi=no&alerts=no`
      )
      const data = await res.json()

      if (data.error) {
        if (data.error.code === 1002 || data.error.code === 2006) {
          setError('Invalid or missing API key')
        } else if (mode === 'search') {
          setError('City not found')
        } else if (mode === 'location') {
          setError('Unable to retrieve location')
        }
        return null
      }

      setWeather(data)
      return data
    } catch {
      setError('Invalid or missing API key')
      return null
    } finally {
      setLoading(false)
    }
  }

  async function fetchByCoords(lat, lon) {
    return fetchByQuery(`${lat},${lon}`, 'location')
  }

  function clearWeather() {
    setWeather(null)
    setError(null)
  }

  return { weather, loading, error, fetchByQuery, fetchByCoords, clearWeather }
}
