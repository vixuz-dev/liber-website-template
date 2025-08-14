import axios from "axios";
const { REACT_APP_LIBER_API_URL } = process.env;

/**
 * Crea un token de tarjeta de crédito mediante Mercado Pago.
 *
 * @param {Object} payload - Datos de la tarjeta.
 * @param {string} payload.cardNumber - Número de tarjeta (sin espacios).
 * @param {number} payload.expirationMonth - Mes de expiración (ej. 11).
 * @param {number} payload.expirationYear - Año de expiración completo (ej. 2025).
 * @param {string} payload.securityCode - CVV de la tarjeta (3 o 4 dígitos).
 * @param {string} payload.cardholderName - Nombre completo del titular de la tarjeta.
 * @param {string} payload.docType - Tipo de documento (ej. CURP, DNI).
 * @param {string} payload.docNumber - Número de documento de identidad.
 *
 * @returns {Promise<Object>} - Respuesta con el token generado o error.
 * @example
 * const tokenData = await createMercadoPagoToken({
 *   cardNumber: "5474925432670366",
 *   expirationMonth: 11,
 *   expirationYear: 2025,
 *   securityCode: "123",
 *   cardholderName: "Juan Pérez",
 *   docType: "CURP",
 *   docNumber: "TEST123456HDFLNS09"
 * });
 */
export const createMercadoPagoToken = (payload) => {
  const request = {
    method: "POST",
    data: payload,
    body: JSON.stringify(payload),
    url: `${REACT_APP_LIBER_API_URL}/payments/mercado-pago-pay/create-token`,
    headers: {
      "Content-Type": "application/json",
    },
  };

  return axios(request);
};

/**
 * Crea un pago usando un token generado de Mercado Pago.
 *
 * @param {Object} payload - Datos para el pago.
 * @param {string} payload.token - Token de tarjeta generado previamente.
 * @param {number} payload.transactionAmount - Monto a pagar (ej. 200.00).
 * @param {string} payload.description - Descripción del pago.
 * @param {string} payload.paymentMethodId - Método de pago (ej. visa, master).
 * @param {number} payload.installments - Número de cuotas (normalmente 1).
 * @param {string} payload.email - Email del comprador.
 *
 * @returns {Promise<Object>} - Respuesta con el estado del pago o error.
 * @example
 * const paymentData = await createMercadoPagoPayment({
 *   token: "123abc456def",
 *   transactionAmount: 200.00,
 *   description: "Pago desde formulario con tarjeta",
 *   paymentMethodId: "visa",
 *   installments: 1,
 *   email: "cliente@demo.com"
 * });
 */
export const createMercadoPagoPayment = (payload) => {
  const request = {
    method: "POST",
    data: payload,
    body: JSON.stringify(payload),
    url: `${REACT_APP_LIBER_API_URL}/payments/mercado-pago-pay/create-payment`,
    headers: {
      "Content-Type": "application/json",
    },
  };

  return axios(request);
};
