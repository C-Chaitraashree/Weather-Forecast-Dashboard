import WeatherIcon from './WeatherIcon'
import { formatDayDate } from '../utils/formatDate'

export default function ForecastList({ forecast }) {
  return (
    <div className="mt-6 flex flex-wrap justify-center gap-4">
      {forecast.map((day) => (
        <div
          key={day.date}
          className="p-5 w-36 sm:w-40 md:w-44 rounded-2xl bg-white/70 dark:bg-gray-800/70 backdrop-blur-md shadow-lg hover:scale-105 transform transition duration-200 text-center"
        >
          <div className="text-sm font-semibold text-gray-700 dark:text-gray-200">
            {formatDayDate(day.date)}
          </div>
          <div className="flex justify-center my-2">
            <WeatherIcon condition={day.day.condition.text} isDay={true} size={48} />
          </div>
          <div className="text-lg font-medium text-gray-900 dark:text-white">
            {Math.round(day.day.maxtemp_c)}° / {Math.round(day.day.mintemp_c)}°C
          </div>
          <div className="text-sm mt-1 text-gray-600 dark:text-gray-300">
            {day.day.condition.text}
          </div>
        </div>
      ))}
    </div>
  )
}
