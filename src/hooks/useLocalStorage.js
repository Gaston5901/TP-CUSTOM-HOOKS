






import { useState, useEffect, useCallback } from 'react';

function useLocalStorage(key, defaultValue) {
  const getStoredValue = () => {
    if (typeof window === 'undefined') return defaultValue;
    try {
      const item = window.localStorage.getItem(key);
      return item !== null ? JSON.parse(item) : defaultValue;
    } catch (e) {
      return defaultValue;
    }
  };

  const [value, setValue] = useState(getStoredValue);

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      // Manejo de error opcional
    }
  }, [key, value]);

  const setStoredValue = useCallback((newValue) => {
    setValue(newValue);
  }, []);

  return [value, setStoredValue];
}

export default useLocalStorage;
