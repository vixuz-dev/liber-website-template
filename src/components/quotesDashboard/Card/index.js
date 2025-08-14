import { Box, Button, Hidden, Typography } from "@material-ui/core";
import React, { Fragment, useState } from "react";
import imgFlecha from "../../../assets/img/flechaCotizar.svg";
import CardStyle from "./CardStyle";
import DetailGuideModal from "../../sharedComponents/CardAutopaquete/DetailGuideModal";

const Card = (props) => {
  const { index, rate, handleButtonClick } = props;

  const classes = CardStyle();

  const [open, setOpen] = useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  const formatDate = (date) => {
    const fechaTexto = date;
    const fecha = new Date(fechaTexto);

    const opciones = {
      year: "numeric",
      month: "long",
      day: "numeric",
    };

    return fecha.toLocaleDateString("es-ES", opciones);
  };

  return (
    <Fragment>
      <Box
        key={index}
        className={
          rate.shipping_company === "LIBER"
            ? classes.containerResultTargetIsLiber
            : classes.containerResultTarget
        }
        id="resultSection"
      >
        <img src={rate.service_img} alt="" className={classes.imagenTarget} />
        <Box className={classes.containerTargetBody}>
          <Box className={classes.containerTitle}>
            <Typography className={classes.titleTarget}>
              {rate.provider === "AUTOPAQUETE" || rate.provider === "LIBER"
                ? rate.shipping_code
                    .substring(
                      rate.shipping_company.length + 1,
                      rate.shipping_code.length
                    )
                    .replaceAll("-", " ")
                    .replaceAll("_", " ")
                : rate.shipping_code.replaceAll("DOMESTIC ", "")}
            </Typography>
          </Box>
          <Typography className={classes.deliveryText}>
            Entrega estimada
          </Typography>
          <Typography className={classes.dayText}>
            {rate.provider.toLowerCase() === "dhl express"
              ? formatDate(rate.delivery_days)
              : rate.delivery_days}
          </Typography>

          <Typography className={classes.amount}>
            ${rate.total_rate}.00
          </Typography>
        </Box>
        <Hidden smDown>
          <Button
            className={classes.buttonDetails}
            onClick={() => setOpen(true)}
          >
            <Typography className={classes.textDetails}>
              Ver detalles...
            </Typography>
          </Button>
        </Hidden>
        <Box className={classes.contentButtons}>
          <Hidden mdUp>
            <Button
              className={classes.buttonDetails}
              onClick={() => setOpen(true)}
            >
              <Typography className={classes.textDetails}>
                Ver detalles...
              </Typography>
            </Button>
          </Hidden>
          <Button
            variant="contained"
            className={classes.buttonSelection}
            onClick={handleButtonClick}
          >
            <Typography className={classes.buttonText}>Obtener</Typography>
            <Typography className={classes.buttonArrow}>
              <img src={imgFlecha} alt="" />
            </Typography>
          </Button>
        </Box>
      </Box>
      <DetailGuideModal
        open={open}
        handleClose={handleClose}
        guideCost={
          rate.show_details
            ? rate.visual_guide_cost + rate.visual_inter_zone_cost
            : rate.inter_zone_cost + rate.guide_cost
        }
        service={
          rate.provider === "AUTOPAQUETE" || rate.provider === "LIBER"
            ? rate.shipping_code
                .substring(
                  rate.shipping_company.length + 1,
                  rate.shipping_code.length
                )
                .replaceAll("-", " ")
                .replaceAll("_", " ")
            : rate.shipping_code.replaceAll("DOMESTIC ", "")
        }
        shippingInsuranceCost={0}
        extraWeightCost={
          rate.show_details
            ? rate.visual_extra_weight_cost
            : rate.extra_weight_cost
        }
        company={rate.shipping_company}
        total={rate.total_rate}
        showDetails={rate.show_details}
        discount={rate.discount}
        previousTotal={rate.visual_total_rate}
      />
    </Fragment>
  );
};

export default Card;
