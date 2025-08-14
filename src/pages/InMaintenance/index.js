import { Container, Typography } from "@material-ui/core";
import React from "react";
import InMaintenanceStyles from "./InMaintenance.styles";
import InMaintenanceLogo from "../../assets/img/InMaintenance.svg";
import Layout from "../../components/Layout/Layout";

const InMaintenance = () => {
  const classes = InMaintenanceStyles();

  return (
    <Layout>
      <Container className={classes.container}>
        <Container className={classes.paper}>
          <Typography className={classes.header} variant="h4" gutterBottom>
            Lo sentimos, nos encontramos en mantenimiento.
          </Typography>
          <img
            src={InMaintenanceLogo}
            alt="Mantenimiento"
            className={classes.image}
          />
          <Typography className={classes.footerText} variant="h4" gutterBottom>
            Nuestro sitio web está teniendo actualizaciones en este momento,
            consulta más tarde la página nuevamente{" "}
          </Typography>
        </Container>
      </Container>
    </Layout>
  );
};

export default InMaintenance;
