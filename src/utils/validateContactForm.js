export function validateContactForm(data) {
  const errors = {}

  if (!data.name.trim()) {
    errors.name = 'El nombre es obligatorio'
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(data.email)) {
    errors.email = 'Ingresá un correo válido'
  }

  if (!data.phone.trim()) {
    errors.phone = 'El teléfono es obligatorio'
  }

  if (!data.checkIn) {
    errors.checkIn = 'Seleccioná una fecha de entrada'
  }

  if (!data.checkOut) {
    errors.checkOut = 'Seleccioná una fecha de salida'
  } else if (data.checkIn && data.checkOut <= data.checkIn) {
    errors.checkOut = 'La salida debe ser posterior a la entrada'
  }

  if (!data.guests || Number(data.guests) < 1) {
    errors.guests = 'Indicá la cantidad de huéspedes'
  }

  if (!data.message.trim() || data.message.trim().length < 10) {
    errors.message = 'Contanos un poco más en tu mensaje (mínimo 10 caracteres)'
  }

  return errors
}