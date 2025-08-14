import React, { useState, useEffect } from "react";
import { Box, Typography } from "@material-ui/core";
import { useNavigate } from "react-router-dom";
import ErrorAnimation from "../../../components/sharedComponents/ErrorAnimation";
import PaymentErrorStyles from "./PaymentErrorStyles";
import { ROUTES_CONSTANTS } from "../../../constants/routesConstants";

const PaymentError = () => {
  const classes = PaymentErrorStyles();
  const navigate = useNavigate();

  const [seconds, setSeconds] = useState(3)




  useEffect(() => {
    const countdown = setInterval(() => {
      setSeconds((prevSeconds) => {
        if (prevSeconds === 1) {
          clearInterval(countdown);
          navigate(ROUTES_CONSTANTS.CREACION_DE_GUIAS);
        }
        return prevSeconds - 1;
      });
    }, 1000);

    return () => clearInterval(countdown);
  }, [navigate]);

  return (
    <>
      <Box className={classes.container}>
        <Box className={classes.messageContainer}>
          <Typography className={classes.paymentSuccessHeader}>
            Hubo un error al efectuar tú pago
          </Typography>
          <ErrorAnimation />
          <Typography variant="caption" className={classes.redirectMessage}>
            Serás redireccionado en {seconds} segundo{seconds !== 1 && "s"}
          </Typography>
        </Box>
      </Box>
    </>
  );
};

export default PaymentError;


