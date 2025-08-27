import { useState, useEffect } from 'react'

const Exercise2 = () => {
  const [showSolution, setShowSolution] = useState(false)

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div className="theory-content">
        <h2>🎯 Ejercicio 2: useLocalStorage Hook</h2>
        
        <div className="highlight-box">
          <h3>🎯 Objetivo</h3>
          <p>
            Crear un custom hook llamado <code>useLocalStorage</code> que sincronice 
            automáticamente el estado de un componente con localStorage.
          </p>
        </div>

        <h3>📋 Requisitos</h3>
        <ul>
          <li>El hook debe aceptar una <code>key</code> y un <code>defaultValue</code></li>
          <li>Debe cargar el valor desde localStorage al inicializar</li>
          <li>Debe guardar automáticamente en localStorage cuando el valor cambie</li>
          <li>Debe manejar errores de serialización/deserialización</li>
          <li>Debe retornar el valor actual y una función para actualizarlo</li>
          <li>Debe funcionar con cualquier tipo de dato serializable</li>
        </ul>

        <h3>💡 Pistas</h3>
        <ul>
          <li>Usa <code>JSON.stringify</code> y <code>JSON.parse</code> para serialización</li>
          <li>Maneja casos donde localStorage no esté disponible (SSR)</li>
          <li>Usa <code>useEffect</code> para sincronizar con localStorage</li>
          <li>Considera el performance con <code>useCallback</code></li>
        </ul>

        <h3>🧪 Casos de Uso Esperados</h3>
        <div className="code-block">
{`// Uso básico
const [name, setName] = useLocalStorage('username', '')

// Con objetos
const [user, setUser] = useLocalStorage('user', { name: '', email: '' })

// Con arrays
const [todos, setTodos] = useLocalStorage('todos', [])`}
        </div>

        <h3>⚠️ Consideraciones Especiales</h3>
        <ul>
          <li><strong>SSR:</strong> localStorage no está disponible en el servidor</li>
          <li><strong>Errores:</strong> JSON.parse puede fallar con datos corruptos</li>
          <li><strong>Límites:</strong> localStorage tiene límites de tamaño</li>
          <li><strong>Sincronización:</strong> ¿Qué pasa si localStorage cambia en otra pestaña?</li>
        </ul>

        <div className="exercise-demo">
          <h3>🎮 Área de Práctica</h3>
          <PracticeArea />
        </div>

        <div style={{ marginTop: '2rem' }}>
          <button 
            className="demo-button"
            onClick={() => setShowSolution(!showSolution)}
          >
            {showSolution ? 'Ocultar Solución' : 'Ver Solución'}
          </button>
        </div>

        {showSolution && (
          <div style={{ marginTop: '1rem' }}>
            <h3>✅ Solución</h3>
            <div className="code-block">
{`// hooks/useLocalStorage.js
import { useState, useEffect, useCallback } from 'react'

function useLocalStorage(key, defaultValue) {
  // Función helper para leer de localStorage
  const readFromStorage = useCallback(() => {
    if (typeof window === 'undefined') {
      return defaultValue
    }

    try {
      const item = window.localStorage.getItem(key)
      return item !== null ? JSON.parse(item) : defaultValue
    } catch (error) {
      console.warn(\`Error reading localStorage key "\${key}":\`, error)
      return defaultValue
    }
  }, [key, defaultValue])

  // Estado inicializado con valor de localStorage
  const [value, setValue] = useState(readFromStorage)

  // Función para actualizar valor y localStorage
  const setStoredValue = useCallback((newValue) => {
    try {
      // Permite funciones actualizadoras como useState
      const valueToStore = newValue instanceof Function ? newValue(value) : newValue
      
      setValue(valueToStore)
      
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(valueToStore))
      }
    } catch (error) {
      console.error(\`Error setting localStorage key "\${key}":\`, error)
    }
  }, [key, value])

  // Sincronizar con localStorage si cambia externamente
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === key && e.newValue !== null) {
        try {
          setValue(JSON.parse(e.newValue))
        } catch (error) {
          console.warn(\`Error parsing localStorage change for key "\${key}":\`, error)
        }
      }
    }

    if (typeof window !== 'undefined') {
      window.addEventListener('storage', handleStorageChange)
      return () => window.removeEventListener('storage', handleStorageChange)
    }
  }, [key])

  return [value, setStoredValue]
}

export default useLocalStorage`}
            </div>

            <h4>Versión Simplificada (para empezar):</h4>
            <div className="code-block">
{`function useLocalStorage(key, defaultValue) {
  const [value, setValue] = useState(() => {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : defaultValue
    } catch {
      return defaultValue
    }
  })

  const setStoredValue = (newValue) => {
    setValue(newValue)
    localStorage.setItem(key, JSON.stringify(newValue))
  }

  return [value, setStoredValue]
}`}
            </div>

            <SolutionDemo />
          </div>
        )}
      </div>
    </div>
  )
}

import useLocalStorage from '../hooks/useLocalStorage';

const PracticeArea = () => {
  const [name, setName] = useLocalStorage('username', '');
  const [theme, setTheme] = useLocalStorage('theme', 'light');

  return (
    <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', marginTop: 24 }}>
      <div style={{ border: '1px solid #e2e8f0', borderRadius: 8, padding: 16, minWidth: 200 }}>
        <h5>Nombre guardado</h5>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Tu nombre" style={{ marginRight: 8 }} />
        <div style={{ marginTop: 8 }}>Valor en localStorage: <strong>{name}</strong></div>
      </div>
      <div style={{ border: '1px solid #e2e8f0', borderRadius: 8, padding: 16, minWidth: 200 }}>
        <h5>Tema guardado</h5>
        <select value={theme} onChange={e => setTheme(e.target.value)}>
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
        <div style={{ marginTop: 8 }}>Tema actual: <strong>{theme}</strong></div>
      </div>
    </div>
  );
};

const SolutionDemo = () => {
  // Implementación simplificada del hook para la demo
  const useLocalStorage = (key, defaultValue) => {
    const [value, setValue] = useState(() => {
      try {
        const item = localStorage.getItem(key)
        return item ? JSON.parse(item) : defaultValue
      } catch {
        return defaultValue
      }
    })

    const setStoredValue = (newValue) => {
      const valueToStore = newValue instanceof Function ? newValue(value) : newValue
      setValue(valueToStore)
      try {
        localStorage.setItem(key, JSON.stringify(valueToStore))
      } catch (error) {
        console.error('Error saving to localStorage:', error)
      }
    }

    return [value, setStoredValue]
  }

  const [name, setName] = useLocalStorage('demo-name', '')
  const [age, setAge] = useLocalStorage('demo-age', 0)
  const [preferences, setPreferences] = useLocalStorage('demo-preferences', {
    theme: 'light',
    language: 'es',
    notifications: true
  })

  return (
    <div className="exercise-demo">
      <h4>🎮 Demo de la Solución</h4>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
        {/* Demo string */}
        <div style={{ padding: '1rem', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
          <h5>String en localStorage</h5>
          <input
            type="text"
            placeholder="Tu nombre"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="demo-input"
            style={{ width: '100%', margin: '0.5rem 0' }}
          />
          <p>Guardado: <strong>{name || 'Sin nombre'}</strong></p>
          <button className="demo-button" onClick={() => setName('')}>
            Limpiar
          </button>
        </div>

        {/* Demo number */}
        <div style={{ padding: '1rem', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
          <h5>Number en localStorage</h5>
          <input
            type="number"
            placeholder="Tu edad"
            value={age}
            onChange={(e) => setAge(Number(e.target.value))}
            className="demo-input"
            style={{ width: '100%', margin: '0.5rem 0' }}
          />
          <p>Guardado: <strong>{age} años</strong></p>
          <button className="demo-button" onClick={() => setAge(prev => prev + 1)}>
            +1 Año
          </button>
        </div>

        {/* Demo object */}
        <div style={{ padding: '1rem', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
          <h5>Object en localStorage</h5>
          <div style={{ margin: '0.5rem 0' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input
                type="checkbox"
                checked={preferences.notifications}
                onChange={(e) => setPreferences(prev => ({
                  ...prev,
                  notifications: e.target.checked
                }))}
              />
              Notificaciones
            </label>
          </div>
          <select
            value={preferences.theme}
            onChange={(e) => setPreferences(prev => ({ ...prev, theme: e.target.value }))}
            className="demo-input"
            style={{ width: '100%', margin: '0.5rem 0' }}
          >
            <option value="light">Claro</option>
            <option value="dark">Oscuro</option>
          </select>
          <p style={{ fontSize: '0.875rem' }}>
            <strong>Objeto guardado:</strong><br/>
            {JSON.stringify(preferences, null, 2)}
          </p>
        </div>
      </div>

      <div style={{ 
        marginTop: '1rem', 
        padding: '1rem', 
        background: '#e6fffa', 
        borderRadius: '8px',
        fontSize: '0.875rem'
      }}>
        <strong>💡 Prueba esto:</strong> Recarga la página y verás que los valores se mantienen. 
        También puedes abrir las DevTools → Application → Local Storage para ver los datos guardados.
      </div>
    </div>
  )
}

export default Exercise2
