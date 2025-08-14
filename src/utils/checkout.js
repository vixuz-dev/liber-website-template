import CryptoJS from "crypto-js";
import { v4 as uuidv4 } from "uuid";
import valid from "card-validator";

/**
 * Genera un hash HMACSHA256 y lo codifica en Base64.
 * @param {string} data - El string que se va a hashear.
 * @param {string} secretKey - La clave secreta para HMAC.
 * @returns {string} El hash codificado en Base64.
 */
export const generateHMACSHA256Base64 = (data, secretKey) => {
  // Crear el hash HMAC
  const hash = CryptoJS.HmacSHA256(data, secretKey);

  // Codificar el hash en Base64
  const base64Hash = CryptoJS.enc.Base64.stringify(hash);

  return base64Hash;
};

/**
 * Calcula la comisión basada en una cantidad dada con una tasa del 3.49% más IVA.
 *
 * @param {number} cantidad - La cantidad sobre la cual se calcula la comisión.
 * @returns {number} - La comisión calculada con IVA incluido.
 *
 * @example
 * const cantidad = 1000;
 * const comision = calcularComision(cantidad);
 * console.log(`La comisión para ${cantidad} es: ${comision.toFixed(2)}`);
 */
export function getMercadoPagoComission(cantidad) {
  const tasaComision = 0.0442;
  const valorFijo = 4.64;
  const comision = cantidad * tasaComision;
  const comisionTotal = comision + valorFijo;
  return parseFloat(comisionTotal);
}

/**
 * Calculates the total amount with Fiserv commission and IVA.
 *
 * This function takes an initial amount, applies a Fiserv commission rate of 2.2%,
 * and then applies an IVA (Value Added Tax) rate of 16% to the amount including the commission.
 * The final amount is returned as a numeric value rounded to two decimal places.
 *
 * @param {number} amount - The initial amount to which the commission and IVA will be applied.
 * @returns {number} - The final total amount after applying the commission and IVA, rounded to two decimal places.
 *
 * @example
 * const total = getFiservTotalWithCommission(100);
 * console.log(total); // Output: 119.55
 */
export const getFiservTotalWithCommission = (amount) => {
  const commissionRate = 2.2 / 100; // 2.2%
  const ivaRate = 16 / 100; // 16% IVA

  const commission = amount * commissionRate;
  const iva = amount * ivaRate;
  const totalCommissionAndIVA = commission + iva;

  return Number(totalCommissionAndIVA.toFixed(2));
};

export const getOrderIDByUuid = () => {
  const uuid = uuidv4();
  const orderID = uuid.replace(/-/g, "");
  return orderID;
};


export const getMercadoPagoErrorMessage = (statusDetail) => {
  const messages = {
    cc_rejected_bad_filled_card_number: "Número de tarjeta incorrecto.",
    cc_rejected_bad_filled_date: "Fecha de expiración incorrecta.",
    cc_rejected_bad_filled_other: "Datos de la tarjeta incorrectos.",
    cc_rejected_insufficient_amount: "Fondos insuficientes.",
    cc_rejected_blacklist: "Tarjeta bloqueada por el emisor.",
    cc_rejected_call_for_authorize: "Debes autorizar este pago con tu banco.",
    cc_rejected_card_disabled: "La tarjeta está deshabilitada.",
    cc_rejected_high_risk: "Pago rechazado por riesgo elevado.",
    cc_rejected_duplicated_payment: "Pago duplicado.",
    cc_rejected_other_reason: "Tu pago ha sido rechazado",
    cc_rejected_bad_filled_security_code: "Código de Seguridad inválido",
    cc_rejected_card_type_not_allowed: "La tarjeta no está permitida para realizar el pago",
    cc_rejected_max_attempts: "Rechazado debido a intentos excedidos del pin de la tarjeta"
  };

  return messages[statusDetail] || "El pago fue rechazado.";
};



export const getMercadoPagoPaymentMethodId = (cardNumber) => {
  const result = valid.number(cardNumber);

  if (!result.card) return null;

  const type = result.card.type; // Ej: 'mastercard'

  const cardTypeToMercadoPagoId = {
    visa: "visa",
    mastercard: "master",
    "american-express": "amex",
    amex: "amex",
    discover: "discover",
    "diners-club": "diners",
    diners: "diners",
    jcb: "jcb",
    maestro: "maestro",
    unionpay: "unionpay",
  };

  return cardTypeToMercadoPagoId[type] || null;
};
