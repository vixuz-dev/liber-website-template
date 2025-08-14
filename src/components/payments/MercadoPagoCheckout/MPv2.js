import React, { useEffect } from "react";
const { REACT_APP_MERCADO_PAGO_PK } = process.env;
const MercadoPagoCheckout = () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://sdk.mercadopago.com/js/v2";
    script.async = true;
    document.body.appendChild(script);

    script.onload = () => {
      const mp = new window.MercadoPago(REACT_APP_MERCADO_PAGO_PK);

      const cardForm = mp.cardForm({
        amount: "100.5",
        autoMount: true,
        form: {
          id: "paymentForm",
          cardholderName: {
            id: "form-checkout__cardholderName",
            placeholder: "Cardholder name",
          },
          cardholderEmail: {
            id: "form-checkout__cardholderEmail",
            placeholder: "E-mail",
          },
          cardNumber: {
            id: "form-checkout__cardNumber",
            placeholder: "Card number",
          },
          expirationDate: {
            id: "form-checkout__expirationDate",
            placeholder: "MM/YY",
          },
          securityCode: {
            id: "form-checkout__securityCode",
            placeholder: "Security code",
          },
          installments: {
            id: "form-checkout__installments",
            placeholder: "Installments",
          },
          issuer: { id: "form-checkout__issuer" }, 
        },
        callbacks: {
          onFormMounted: (error) => {
            if (error)
              return console.warn("Form Mounted handling error: ", error);
          },
          onSubmit: (event) => {
            event.preventDefault();

            const { formData, cardholderEmail } = cardForm.getCardFormData();

            fetch("/process_payment", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify(formData),
            })
              .then((response) => response.json())
              .then((data) => {
                if (data.error) {
                  // Maneja el error
                } else {
                  // Procesa el pago exitoso
                }
              });
          },
          onFetching: (resource) => {
            // Maneja la animación de carga
          },
        },
      });
    };
  }, []);

  return (
    <form id="paymentForm">
      <input
        type="text"
        id="form-checkout__cardholderName"
        placeholder="Cardholder name"
      />
      <input
        type="email"
        id="form-checkout__cardholderEmail"
        placeholder="Email"
      />
      <input
        type="text"
        id="form-checkout__cardNumber"
        placeholder="Card number"
      />
      <input
        type="text"
        id="form-checkout__expirationDate"
        placeholder="MM/YY"
      />
      <input
        type="text"
        id="form-checkout__securityCode"
        placeholder="Security code"
      />
      <input
        type="number"
        id="form-checkout__installments"
        placeholder="Installments"
        min="1"
        max="12"
      />
      <button type="submit">Pay</button>
    </form>
  );
};

export default MercadoPagoCheckout;
