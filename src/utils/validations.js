export const validateZipCodes = (zipcode) => {
  const pattern = /^\d{5}(?:[-\s]\d{4})?$/;
  return pattern.test(zipcode);
};
export const validateEmail = (email) => {
  // Expresión regular para validar el formato de correo electrónico
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};
