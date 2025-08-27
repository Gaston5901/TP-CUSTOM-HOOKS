
import useForm from '../hooks/useForm';

const PracticeArea = () => {
  const { values, handleChange, reset } = useForm({ name: '', email: '' });
  return (
    <form style={{ border: '1px solid #e2e8f0', borderRadius: 8, padding: 16, minWidth: 300, marginTop: 24 }} onSubmit={e => e.preventDefault()}>
      <h5>Demo useForm</h5>
      <div style={{ marginBottom: 12 }}>
        <label>Nombre: <input name="name" value={values.name} onChange={handleChange} /></label>
      </div>
      <div style={{ marginBottom: 12 }}>
        <label>Email: <input name="email" value={values.email} onChange={handleChange} /></label>
      </div>
      <button className="demo-button" type="button" onClick={reset}>Reset</button>
      <div style={{ marginTop: 12 }}>
        <strong>Valores actuales:</strong>
        <pre style={{ background: '#f7fafc', padding: 8, borderRadius: 4 }}>{JSON.stringify(values, null, 2)}</pre>
      </div>
    </form>
  );
};

const Exercise4 = () => (
  <div style={{ maxWidth: '800px', margin: '0 auto' }}>
    <div className="theory-content">
      <h2>🔥 Ejercicio 4: useForm Hook</h2>
      <div className="exercise-demo">
        <h3>🎮 Área de Práctica</h3>
        <PracticeArea />
      </div>
    </div>
  </div>
);



const SolutionDemo = () => {
  // Implementación simplificada para la demo
  const validationRules = {
    required: (value) => {
      if (typeof value === 'string') return value.trim().length > 0
      return value != null && value !== ''
    },
    email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
    minLength: (value, length) => value && value.length >= length,
    custom: (value, validator) => validator(value)
  }

  const useForm = ({ initialValues = {}, validationSchema = {}, onSubmit }) => {
    const [values, setValues] = useState(initialValues)
    const [errors, setErrors] = useState({})
    const [touched, setTouched] = useState({})
    const [isSubmitting, setIsSubmitting] = useState(false)

    const validateField = (name, value) => {
      const fieldRules = validationSchema[name]
      if (!fieldRules) return null

      for (const rule of fieldRules) {
        const { rule: ruleName, value: ruleValue, message } = rule
        const validator = validationRules[ruleName]
        
        if (validator && !validator(value, ruleValue)) {
          return message
        }
      }
      return null
    }

    const handleChange = (event) => {
      const { name, value, type, checked } = event.target
      const fieldValue = type === 'checkbox' ? checked : value
      setValues(prev => ({ ...prev, [name]: fieldValue }))
    }

    const handleBlur = (event) => {
      const { name } = event.target
      setTouched(prev => ({ ...prev, [name]: true }))
      const error = validateField(name, values[name])
      setErrors(prev => ({ ...prev, [name]: error }))
    }

    const handleSubmit = async (event) => {
      event.preventDefault()
      
      // Validar todos los campos
      const newErrors = {}
      Object.keys(validationSchema).forEach(fieldName => {
        const error = validateField(fieldName, values[fieldName])
        if (error) newErrors[fieldName] = error
      })
      
      setErrors(newErrors)
      setTouched(Object.keys(validationSchema).reduce((acc, key) => ({ ...acc, [key]: true }), {}))
      
      if (Object.keys(newErrors).length === 0) {
        setIsSubmitting(true)
        try {
          await onSubmit(values)
        } finally {
          setIsSubmitting(false)
        }
      }
    }

    const reset = () => {
      setValues(initialValues)
      setErrors({})
      setTouched({})
      setIsSubmitting(false)
    }

    return {
      values,
      errors,
      touched,
      isSubmitting,
      handleChange,
      handleBlur,
      handleSubmit,
      reset
    }
  }

  // Demo del hook en uso
  const registrationForm = useForm({
    initialValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      acceptTerms: false
    },
    validationSchema: {
      name: [
        { rule: 'required', message: 'El nombre es requerido' },
        { rule: 'minLength', value: 2, message: 'Mínimo 2 caracteres' }
      ],
      email: [
        { rule: 'required', message: 'El email es requerido' },
        { rule: 'email', message: 'Email inválido' }
      ],
      password: [
        { rule: 'required', message: 'La contraseña es requerida' },
        { rule: 'minLength', value: 6, message: 'Mínimo 6 caracteres' }
      ],
      confirmPassword: [
        { rule: 'required', message: 'Confirma tu contraseña' },
        { 
          rule: 'custom', 
          value: (value) => value === registrationForm.values.password,
          message: 'Las contraseñas no coinciden' 
        }
      ],
      acceptTerms: [
        { rule: 'required', message: 'Debes aceptar los términos' }
      ]
    },
    onSubmit: async (values) => {
      await new Promise(resolve => setTimeout(resolve, 2000))
      alert('¡Formulario enviado exitosamente!\n' + JSON.stringify(values, null, 2))
    }
  })

  return (
    <div className="exercise-demo">
      <h4>🎮 Demo del useForm Hook</h4>
      
      <form onSubmit={registrationForm.handleSubmit} style={{ maxWidth: '400px', margin: '0 auto' }}>
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
            Nombre Completo
          </label>
          <input
            type="text"
            name="name"
            value={registrationForm.values.name}
            onChange={registrationForm.handleChange}
            onBlur={registrationForm.handleBlur}
            className="demo-input"
            style={{ 
              width: '100%',
              borderColor: registrationForm.touched.name && registrationForm.errors.name ? '#e53e3e' : '#e2e8f0'
            }}
          />
          {registrationForm.touched.name && registrationForm.errors.name && (
            <div style={{ color: '#e53e3e', fontSize: '0.875rem', marginTop: '0.25rem' }}>
              {registrationForm.errors.name}
            </div>
          )}
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
            Email
          </label>
          <input
            type="email"
            name="email"
            value={registrationForm.values.email}
            onChange={registrationForm.handleChange}
            onBlur={registrationForm.handleBlur}
            className="demo-input"
            style={{ 
              width: '100%',
              borderColor: registrationForm.touched.email && registrationForm.errors.email ? '#e53e3e' : '#e2e8f0'
            }}
          />
          {registrationForm.touched.email && registrationForm.errors.email && (
            <div style={{ color: '#e53e3e', fontSize: '0.875rem', marginTop: '0.25rem' }}>
              {registrationForm.errors.email}
            </div>
          )}
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
            Contraseña
          </label>
          <input
            type="password"
            name="password"
            value={registrationForm.values.password}
            onChange={registrationForm.handleChange}
            onBlur={registrationForm.handleBlur}
            className="demo-input"
            style={{ 
              width: '100%',
              borderColor: registrationForm.touched.password && registrationForm.errors.password ? '#e53e3e' : '#e2e8f0'
            }}
          />
          {registrationForm.touched.password && registrationForm.errors.password && (
            <div style={{ color: '#e53e3e', fontSize: '0.875rem', marginTop: '0.25rem' }}>
              {registrationForm.errors.password}
            </div>
          )}
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
            Confirmar Contraseña
          </label>
          <input
            type="password"
            name="confirmPassword"
            value={registrationForm.values.confirmPassword}
            onChange={registrationForm.handleChange}
            onBlur={registrationForm.handleBlur}
            className="demo-input"
            style={{ 
              width: '100%',
              borderColor: registrationForm.touched.confirmPassword && registrationForm.errors.confirmPassword ? '#e53e3e' : '#e2e8f0'
            }}
          />
          {registrationForm.touched.confirmPassword && registrationForm.errors.confirmPassword && (
            <div style={{ color: '#e53e3e', fontSize: '0.875rem', marginTop: '0.25rem' }}>
              {registrationForm.errors.confirmPassword}
            </div>
          )}
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <input
              type="checkbox"
              name="acceptTerms"
              checked={registrationForm.values.acceptTerms}
              onChange={registrationForm.handleChange}
              onBlur={registrationForm.handleBlur}
            />
            Acepto los términos y condiciones
          </label>
          {registrationForm.touched.acceptTerms && registrationForm.errors.acceptTerms && (
            <div style={{ color: '#e53e3e', fontSize: '0.875rem', marginTop: '0.25rem' }}>
              {registrationForm.errors.acceptTerms}
            </div>
          )}
        </div>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <button 
            type="submit" 
            className="demo-button"
            disabled={registrationForm.isSubmitting}
            style={{ flex: 1 }}
          >
            {registrationForm.isSubmitting ? 'Enviando...' : 'Registrarse'}
          </button>
          
          <button 
            type="button" 
            onClick={registrationForm.reset}
            className="demo-button"
            style={{ background: '#e2e8f0', color: '#4a5568' }}
          >
            Reset
          </button>
        </div>
      </form>

      <div style={{ 
        marginTop: '2rem', 
        padding: '1rem', 
        background: '#e6fffa', 
        borderRadius: '8px',
        fontSize: '0.875rem'
      }}>
        <strong>💡 Características demostradas:</strong>
        <ul style={{ margin: '0.5rem 0', paddingLeft: '1rem' }}>
          <li>Validación en tiempo real (onBlur)</li>
          <li>Múltiples tipos de validación</li>
          <li>Validación condicional (confirm password)</li>
          <li>Estados de error por campo</li>
          <li>Estado de submitting</li>
          <li>Reset de formulario</li>
        </ul>
      </div>
    </div>
  )
}

export default Exercise4
