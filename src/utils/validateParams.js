const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const isValidString = (text) => {
  if (text && text != '') {
    return true;
  }
  return false;
};

const isValidInteger = (value) => {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0;
};

const arePasswordsEqual = (password1, password2) => {
  return password1 === password2;
};

const isValidTime = (time) => {
  // Valida formato HH:mm en 24 horas
  const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;
  return timeRegex.test(time);
};

const isValidDate = (dateString) => {
  const date = new Date(dateString);
  return !isNaN(date.getTime());
};

const validateFormData = (input) => {
  if (typeof input === 'object' && input !== null) {
    for (const key in input) {
      if (input[key] === null || input[key] === undefined || input[key] === '') {
        return { valid: false, error: `${key} es requerido` };
      }
    }
  } else {
    if (input === null || input === undefined || input === '') {
      return { valid: false, error: `El valor es requerido` };
    }
  }
  return { valid: true };
};

module.exports = {
  isValidEmail,
  arePasswordsEqual,
  validateFormData,
  isValidTime,
  isValidString,
  isValidInteger,
  isValidDate
};
