export const fieldRules = {
  name: {
    attributes: { minlength: 2, maxlength: 60 },
    pattern: /^\p{L}[\p{L}\p{M} .'’-]{1,59}$/u,
    message: 'Escriba su nombre, solo letras.',
  },
  phone: {
    attributes: { minlength: 8, maxlength: 20 },
    pattern: /^\+?[0-9 ()-]{8,20}$/,
    message: 'Escriba un teléfono de al menos 8 dígitos.',
  },
};
