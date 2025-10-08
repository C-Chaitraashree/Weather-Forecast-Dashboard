import { useState, useRef } from 'react'

export default function SearchBar({ onSearch }) {
  const [q, setQ] = useState('')
  const timer = useRef(null)

  function handleChange(e) {
    const value = e.target.value
    setQ(value)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      if (value) onSearch(value)
    }, 500)
  }

  return (
    <div className="flex gap-3 mb-4">
      <div className="flex items-center flex-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-3 py-2 shadow-sm">
        <input
          value={q}
          onChange={handleChange}
          placeholder="Search city (exact name)"
          className="w-full bg-transparent outline-none text-sm text-gray-800 dark:text-gray-100"
        />
      </div>
    </div>
  )
}
