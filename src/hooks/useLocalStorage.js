import { useEffect, useState } from 'react'

function getInitialValue(key, initialValue) {
  if (typeof window === 'undefined') return typeof initialValue === 'function' ? initialValue() : initialValue

  try {
    const stored = window.localStorage.getItem(key)
    if (stored == null) {
      return typeof initialValue === 'function' ? initialValue() : initialValue
    }
    return JSON.parse(stored)
  } catch {
    return typeof initialValue === 'function' ? initialValue() : initialValue
  }
}

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => getInitialValue(key, initialValue))

  useEffect(() => {
    if (typeof window === 'undefined') return
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // ignore write errors (e.g. storage full, private mode)
    }
  }, [key, value])

  return [value, setValue]
}

