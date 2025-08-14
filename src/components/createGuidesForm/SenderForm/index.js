import { Box, Grid, TextField, Typography } from "@material-ui/core";
import React from "react";
import SenderFormStyle from "./SenderFormStyle";
// import SearchIcon from '@material-ui/icons/Search';

import { useSelector } from "react-redux";
import { selectBusinessInformation } from "../../../store/reducers/business/BusinessInformationSlice";
import { selectBusinessLocations } from "../../../store/reducers/business/BusinessInformationSlice";

const SenderForm = () => {
  const classes = SenderFormStyle();
  const businessUserInformation = useSelector(selectBusinessInformation);
  const businessLocation = useSelector(selectBusinessLocations);

  const {
    user_name,
    paternal_lastname,
    maternal_lastname,
    telephone_number,
    // business_name,
  } = businessUserInformation;

  const {
    // state,
    // city,
    colony,
    street,
    // ext_number,
    // int_number,
    // postal_code,
    // references,
  } = businessLocation;

  const fullname = `${user_name} ${paternal_lastname} ${maternal_lastname}`;

  return (
    <Box className={classes.container}>
      <Typography className={classes.title}>Remitente</Typography>
      <Typography className={classes.subtitle}>
        Quien envia el paquete
      </Typography>
      <Grid container>
        <Grid item md={12}>
          <p className={classes.label}>Nombre</p>
          <TextField
            id="outlined-basic"
            variant="outlined"
            focused={false}
            disabled
            className={classes.inputComun}
            value={user_name}
            inputProps={{
              disableUnderline: false,
              style: {
                borderRadius: 15,
                textAlign: "start",
                background: "#fff",
                width: 320,
                height: 10,
              },
            }}
          />
        </Grid>
        <Grid item md={12}>
          <p className={classes.label}>Empresa</p>
          <TextField
            id="outlined-basic"
            variant="outlined"
            focused={false}
            disabled
            className={classes.inputComun}
            value={fullname}
            inputProps={{
              disableUnderline: false,
              style: {
                borderRadius: 15,
                textAlign: "start",
                background: "#fff",
                width: 230,
                height: 10,
              },
            }}
          />
        </Grid>
        <Grid item md={12}>
          <p className={classes.label}>Teléfono*</p>
          <TextField
            id="outlined-basic"
            variant="outlined"
            focused={false}
            disabled
            className={classes.inputComun}
            value={telephone_number}
            inputProps={{
              disableUnderline: false,
              style: {
                borderRadius: 15,
                textAlign: "start",
                background: "#fff",
                width: 230,
                height: 10,
              },
            }}
          />
        </Grid>
        <hr className={classes.divider} />
        {/* <Grid item md={12}>
        <p className={classes.label}>Dirección</p>
          <FormControl fullWidth>
          <InputLabel id="demo-simple-select-label" className={classes.textSelect}><SearchIcon/>Buscar y seleccionar domicilio</InputLabel>    
          <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            variant='outlined'
            // value={direction}
            // onChange={handleChange}
            fullWidth
            inputProps={{
              style: {
                borderRadius: 15,
                textAlign: "start",
                background: "#fff",
                height:2,
              },
            }}
          >
            <MenuItem value={10}>Direccion 1</MenuItem>
            <MenuItem value={20}>Direccion 2</MenuItem>
            <MenuItem value={30}>Direccion 3</MenuItem>
          </Select>
          </FormControl>
        </Grid> */}
        <Grid item md={12}>
          <p className={classes.label}>Colonia</p>
          <TextField
            id="outlined-basic"
            variant="outlined"
            focused={false}
            disabled
            className={classes.inputComun}
            value={colony}
            inputProps={{
              disableUnderline: false,
              style: {
                borderRadius: 15,
                textAlign: "start",
                background: "#fff",
                width: 230,
                height: 10,
              },
            }}
          />
        </Grid>
        <Grid item md={12}>
          <p className={classes.label}>Calle</p>
          <TextField
            id="outlined-basic"
            variant="outlined"
            focused={false}
            disabled
            className={classes.inputComun}
            value={street}
            inputProps={{
              disableUnderline: false,
              style: {
                borderRadius: 15,
                textAlign: "start",
                background: "#fff",
                width: 230,
                height: 10,
              },
            }}
          />
        </Grid>
        <Grid item md={4} className={classes.space}>
          <p className={classes.label}>Número Interior</p>
          <TextField
            id="outlined-basic"
            variant="outlined"
            focused={false}
            disabled
            className={classes.inputComun}
            value={businessLocation[0].ext_number}
            inputProps={{
              disableUnderline: false,
              style: {
                borderRadius: 15,
                textAlign: "start",
                background: "#fff",
                width: 80,
                height: 10,
              },
            }}
          />
        </Grid>
        <Grid item md={4} className={classes.space}>
          <p className={classes.label}>Número Exterior</p>
          <TextField
            id="outlined-basic"
            variant="outlined"
            focused={false}
            disabled
            className={classes.inputComun}
            value={businessLocation[0].ext_number}
            inputProps={{
              disableUnderline: false,
              style: {
                borderRadius: 15,
                textAlign: "start",
                background: "#fff",
                width: 80,
                height: 10,
              },
            }}
          />
        </Grid>
        <Grid item md={4}>
          <p className={classes.label}>Codigo Postal</p>
          <TextField
            id="outlined-basic"
            variant="outlined"
            focused={false}
            disabled
            className={classes.inputComun}
            value={businessLocation[0].postal_code}
            inputProps={{
              disableUnderline: false,
              style: {
                borderRadius: 15,
                textAlign: "start",
                background: "#fff",
                width: 80,
                height: 10,
              },
            }}
          />
        </Grid>
        <Grid item md={6}>
          <p className={classes.label}>Estado</p>
          <TextField
            id="outlined-basic"
            variant="outlined"
            focused={false}
            disabled
            className={classes.inputComun}
            value={businessLocation[0].state}
            inputProps={{
              disableUnderline: false,
              style: {
                borderRadius: 15,
                textAlign: "start",
                background: "#fff",
                width: 230,
                height: 10,
              },
            }}
          />
        </Grid>
        <Grid item md={12}>
          <p className={classes.label}>Ciudad</p>
          <TextField
            id="outlined-basic"
            variant="outlined"
            focused={false}
            disabled
            className={classes.inputComun}
            value={businessLocation[0].city}
            inputProps={{
              disableUnderline: false,
              style: {
                borderRadius: 15,
                textAlign: "start",
                background: "#fff",
                width: 230,
                height: 2,
              },
            }}
          />
        </Grid>
        <Grid item md={12}>
          <p className={classes.label}>Referencia de la dirección</p>
          <TextField
            fullWidth
            id="outlined-basic"
            variant="outlined"
            focused={false}
            disabled
            className={classes.inputComun}
            value={businessLocation[0].location_references}
            inputProps={{
              disableUnderline: false,
              style: {
                borderRadius: 15,
                textAlign: "start",
                background: "#fff",

                height: 2,
              },
            }}
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default SenderForm;
