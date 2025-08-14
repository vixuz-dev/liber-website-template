import React, { useState, useCallback } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  CircularProgress,
} from "@material-ui/core";
import { Alert } from "@material-ui/lab";
import Card from "react-credit-cards";
import "react-credit-cards/es/styles-compiled.css";
import CreateMercadoPagoPaymentFormStyles from "./CreateMercadoPagoPaymentForm.styles";
import { AddCreditsToAccount } from "../../../api/checkoutApi";
import { useDispatch, useSelector } from "react-redux";
import { setCredits } from "../../../store/reducers/user/UserInformationSlice";
import { notification } from "../../../utils/notification";
import { getCredits } from "../../../api/getCredits";
import { getCookie } from "../../../utils/sessionCookie";
import {
  createMercadoPagoPayment,
  createMercadoPagoToken,
} from "../../../api/mercadoPagoAPI";
import { selectBusinessInformation } from "../../../store/reducers/business/BusinessInformationSlice";
import {
  getMercadoPagoErrorMessage,
  getMercadoPagoPaymentMethodId,
} from "../../../utils/checkout";

const CreateMercadoPagoPaymentForm = ({
  handleClose,
  closePaymentModal,
  amount,
  credits,
}) => {
  const classes = CreateMercadoPagoPaymentFormStyles();
  const dispatch = useDispatch();
  const businessUserInformation = useSelector(selectBusinessInformation);
  const payerEmail = businessUserInformation?.email || "noemail@gmail.com";

  const [formData, setFormData] = useState({
    number: "",
    name: "",
    expiry: "",
    cvc: "",
    amount,
  });

  const [focused, setFocused] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;

    if (name === "number" && !/^\d{0,16}$/.test(value)) return;
    if (name === "cvc" && !/^\d{0,4}$/.test(value)) return;
    if (name === "expiry" && !/^\d{0,5}$/.test(value)) return;
    if (name === "name" && !/^[a-zA-Z\s]*$/.test(value)) return;

    setFormData((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleFocus = useCallback((e) => {
    setFocused(e.target.name);
  }, []);

  const validateForm = () => {
    if (formData.number.length < 13) return "Número de tarjeta inválido.";
    if (!formData.name.trim()) return "Nombre del titular requerido.";
    if (formData.expiry.length !== 4) return "Fecha de expiración inválida.";
    if (formData.cvc.length < 3) return "CVV inválido.";

    const now = new Date();
    const cardMonth = parseInt(formData.expiry.slice(0, 2), 10);
    const cardYear = parseInt("20" + formData.expiry.slice(2, 4), 10);
    const cardDate = new Date(cardYear, cardMonth - 1);
    if (cardDate < now) return "La tarjeta está expirada.";

    if (!amount || isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) {
      return "El monto no es válido.";
    }

    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    const error = validateForm();
    if (error) {
      setStatus({ error });
      setLoading(false);
      return;
    }

    try {
      const expiry = formData.expiry;
      const expMonth = parseInt(expiry.substring(0, 2));
      const expYear = parseInt(`20${expiry.substring(2, 4)}`);

      const tokenResponse = await createMercadoPagoToken({
        cardNumber: formData.number,
        expirationMonth: expMonth,
        expirationYear: expYear,
        securityCode: formData.cvc,
        cardholderName: formData.name,
      });

      const tokenData = tokenResponse.data;

      if (!tokenData.token) {
        setStatus({ error: "No se pudo generar el token de la tarjeta." });
        setLoading(false);
        return;
      }

      const paymentResponse = await createMercadoPagoPayment({
        token: tokenData.token,
        transactionAmount: parseFloat(formData.amount),
        description: "Pago desde formulario con tarjeta",
        paymentMethodId: getMercadoPagoPaymentMethodId(formData.number),
        installments: 1,
        email: payerEmail,
        payerName: businessUserInformation?.user_name || "",
        payerLastName: `${businessUserInformation?.paternal_lastname || ""} ${
          businessUserInformation?.maternal_lastname || ""
        }`.trim(),
        payerDocumentType: "RFC",
        payerDocumentNumber: "123456789012",
      });

      const paymentResult = paymentResponse.data;
      setStatus(paymentResult);

      if (paymentResult.status === "approved") {
        const paymentInfo = {
          payment_method: "Mercado Pago",
          credits_amount: parseFloat(credits),
          order_id: paymentResult.id,
          total: parseFloat(formData.amount),
          subtotal: parseFloat(formData.amount),
          commission: 0,
          payment_status: paymentResult.status,
          payment_verification: true,
        };

        const accessToken = getCookie("accessToken");

        AddCreditsToAccount(paymentInfo)
          .then((resCredits) => {
            if (resCredits.data.status_Code === 201) {
              getCredits(accessToken).then((res) => {
                if (res.data.status_Code === 200) {
                  const credits = res.data.credits;
                  dispatch(setCredits(credits));
                  notification(
                    "Se actualizó su saldo correctamente",
                    "success"
                  );
                  setFormData({
                    number: "",
                    name: "",
                    expiry: "",
                    cvc: "",
                    amount,
                  });
                  closePaymentModal();
                  handleClose();
                }
              });
            }
          })
          .catch((err) => {
            console.log("Error al agregar créditos:", err);
          });
      } else {
        const errorMsg = getMercadoPagoErrorMessage(
          paymentResult.status_detail
        );
        setStatus({ error: errorMsg });
      }
    } catch (error) {
      console.error("Error en pago:", error);
      const message =
        error?.response?.data?.message ||
        "Ocurrió un error al procesar el pago.";
      setStatus({ error: message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box className={classes.formContainer}>
      <Box display="flex" justifyContent="center" mb={3}>
        <Card
          number={formData.number}
          name={formData.name}
          expiry={formData.expiry}
          cvc={formData.cvc}
          focused={focused}
          placeholders={{ name: "Tu Nombre", expiry: "MM/AA" }}
        />
      </Box>

      <Typography variant="subtitle1" align="center" gutterBottom>
        Usted pagará: <strong>${formData.amount}</strong>
      </Typography>

      <form onSubmit={handleSubmit} autoComplete="off">
        <TextField
          label="Número de tarjeta"
          variant="outlined"
          name="number"
          value={formData.number}
          onChange={handleInputChange}
          onFocus={handleFocus}
          placeholder="5474 9254 3267 0366"
          className={classes.textField}
          fullWidth
          InputLabelProps={{ shrink: true }}
        />
        {status?.error && formData.number.length < 13 && (
          <Alert severity="error">Número de tarjeta inválido.</Alert>
        )}

        <TextField
          label="Nombre del titular"
          variant="outlined"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          onFocus={handleFocus}
          placeholder="Juan Pérez"
          className={classes.textField}
          fullWidth
          InputLabelProps={{ shrink: true }}
        />
        {status?.error && !formData.name.trim() && (
          <Alert severity="error">Nombre del titular requerido.</Alert>
        )}

        <Box className={classes.inlineFields}>
          <Box flex={1} mr={1}>
            <TextField
              variant="outlined"
              label="MM/YY"
              name="expiry"
              value={formData.expiry}
              onChange={handleInputChange}
              onFocus={handleFocus}
              placeholder="1130"
              className={classes.textField}
              InputLabelProps={{ shrink: true }}
            />
            {status?.error && formData.expiry.length !== 4 && (
              <Alert severity="error">Fecha de expiración inválida.</Alert>
            )}
          </Box>
          <Box flex={1}>
            <TextField
              variant="outlined"
              label="CVV"
              name="cvc"
              value={formData.cvc}
              onChange={handleInputChange}
              onFocus={handleFocus}
              placeholder="123"
              className={classes.textField}
              InputLabelProps={{ shrink: true }}
            />
            {status?.error && formData.cvc.length < 3 && (
              <Alert severity="error">CVV inválido.</Alert>
            )}
          </Box>
        </Box>

        <Box mt={2}>
          <Button
            type="submit"
            variant="contained"
            fullWidth
            className={classes.button}
            disabled={
              loading || !amount || isNaN(amount) || parseFloat(amount) <= 0
            }
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : "Pagar"}
          </Button>
        </Box>

        <Box mt={2}>
          <Button
            variant="outlined"
            fullWidth
            onClick={handleClose}
            className={classes.cancelButton}
            color="secondary"
          >
            Cancelar
          </Button>
        </Box>

        {status && status.error && (
          <Box
            mt={2}
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Alert severity="error">{status.error}</Alert>
          </Box>
        )}
      </form>
    </Box>
  );
};

export default CreateMercadoPagoPaymentForm;
