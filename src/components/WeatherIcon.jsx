import { WiDaySunny, WiNightClear, WiDayCloudy, WiCloud, WiFog, WiRain, WiSnow, WiThunderstorm, WiStrongWind, WiBarometer, WiHumidity } from 'react-icons/wi'

export default function WeatherIcon({ condition = '', isDay = true, size = 72 }) {
  const k = (condition || '').toLowerCase()
  if (/sun|clear/.test(k)) return isDay ? <WiDaySunny size={size} className="text-yellow-400" /> : <WiNightClear size={size} className="text-indigo-200" />
  if (/partly|patchy/.test(k) && /cloud/.test(k)) return <WiDayCloudy size={size} className="text-gray-400" />
  if (/cloud|overcast/.test(k)) return <WiCloud size={size} className="text-gray-500" />
  if (/mist|fog|haze/.test(k)) return <WiFog size={size} className="text-gray-400" />
  if (/rain|drizzle|shower/.test(k)) return <WiRain size={size} className="text-blue-500" />
  if (/snow|sleet|blizzard/.test(k)) return <WiSnow size={size} className="text-blue-200" />
  if (/thunder|storm/.test(k)) return <WiThunderstorm size={size} className="text-purple-600" />
  if (/wind/.test(k)) return <WiStrongWind size={size} className="text-gray-500" />
  return <WiDayCloudy size={size} className="text-gray-400" />
}

export const MetricIcon = ({ type, size = 28 }) => {
  if (type === 'humidity') return <WiHumidity size={size} className="text-blue-500" />
  if (type === 'wind') return <WiStrongWind size={size} className="text-gray-600" />
  if (type === 'pressure') return <WiBarometer size={size} className="text-indigo-500" />
  return null
}
