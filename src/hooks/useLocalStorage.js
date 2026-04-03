// src/hooks/useLocalStorage.js
import { useState, useEffect } from 'react'

/**
 * Works like useState but persists value in localStorage.
 * @param {string} key   - localStorage key
 * @param {*} initial    - default value if key doesn't exist
 */
export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key)
      return stored !== null ? JSON.parse(stored) : initial
    } catch {
      return initial
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage might be full or unavailable — fail silently
    }
  }, [key, value])

  return [value, setValue]
}