import { Box,  Grid, TextField, Typography } from '@material-ui/core'
import React, { useState } from 'react'
import AddressFormStyle from './AddresseFormStyle'
import { useDispatch } from 'react-redux';
import { addGuide } from '../../../api/massDeliveryApi';
// import SearchIcon from '@material-ui/icons/Search';


const AddresseForm = () => {
const classes = AddressFormStyle();
//Redux
const dispatch = useDispatch();

// states
const [customerInformation, setCustomerInformation] = useState({
  fullName: "",
  telephone: "",
  colony: "",
  street: "",
  extNumber: "",
  intNumber: "",
  postalCode: "",
  state: "",
  city: "",
  directionReferences: "",
});

const disableNextButton = 
  customerInformation.fullName === "" ||
  customerInformation.telephone === "" ||
  customerInformation.colony === "" ||
  customerInformation.street === "" ||
  customerInformation.extNumber === "" ||
  customerInformation.postalCode === "" || 
  customerInformation.state === "" ||
  customerInformation.city === "" ||
  customerInformation.directionReferences === ""

// api call
addGuide()

// const [fullName, setfullName] = useState('')
// const [telephone, setTelephone] = useState('')
// const [colony, setColony] = useState('')
// const [street, setStreet] = useState('')
// const [extNumber, setExtNumber] = useState('')
// const [intNumber, setIntNumber] = useState('')
// const [postalCode, setPostalCode] = useState('')
// const [state, setState] = useState('')
// const [city, setCity] = useState('')
// const [directionReferences, setDirectionReferences] = useState('')


  return (
    <Box className={classes.container}>
    <Typography className={classes.title}>Destinatario</Typography>
    <Typography className={classes.subtitle}>Quien recibe el paquete</Typography>
    <Grid container>
      {/* <Grid mt={2}  item md={12}>
          <FormControl  fullWidth>
          <InputLabel id="demo-simple-select-label" className={classes.textSelect}><SearchIcon/>Buscar y seleccionar destinatario</InputLabel>    
          <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            variant='outlined'
            value={Destinatario}
            onChange={handleChange}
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
      <p className={classes.label}>Nombre</p>
          <TextField
            name='nombre'
            id="outlined-basic" 
            variant='outlined'
            focused={false}
            className={classes.inputComun}
            inputProps={{
              disableUnderline: false,
              style: {
                borderRadius: 15,
                textAlign: "start",
                background: "#fff",
                width: 320, 
                height:10,
              },
            }}/>
      </Grid>
      <Grid item md={12}>
      <p className={classes.label}>Teléfono*</p>
          <TextField
            id="outlined-basic" 
            variant='outlined'
            focused={false}
            className={classes.inputComun}
            inputProps={{
              disableUnderline: false,
              style: {
                borderRadius: 15,
                textAlign: "start",
                background: "#fff",
                width: 230, 
                height:10,
              },
            }}/>
      </Grid>
      <Grid item md={12}>
      <p className={classes.label}>Colonia</p>
          <TextField
            id="outlined-basic" 
            variant='outlined'
            focused={false}
            className={classes.inputComun}
            inputProps={{
              disableUnderline: false,
              style: {
                borderRadius: 15,
                textAlign: "start",
                background: "#fff",
                width: 230, 
                height:10,
              },
            }}/>
      </Grid>
      <Grid item md={7}>
      <p className={classes.label}>Calle</p>
          <TextField
            id="outlined-basic" 
            variant='outlined'
            focused={false}
            className={classes.inputComun}
            inputProps={{
              disableUnderline: false,
              style: {
                borderRadius: 15,
                textAlign: "start",
                background: "#fff",
                width: 230, 
                height:10,
              },
            }}/>
      </Grid>
      <Grid item md={3} className={classes.space}>
      <p className={classes.label}>Número Ext</p>
          <TextField
            id="outlined-basic" 
            variant='outlined'
            focused={false}
            className={classes.inputComun}
            inputProps={{
              disableUnderline: false,
              style: {
                borderRadius: 15,
                textAlign: "start",
                background: "#fff",
                width: 80, 
                height:10,
              },
            }}/>
      </Grid>
      <Grid item md={3} className={classes.space}>
      <p className={classes.label}>Número Int</p>
          <TextField
            id="outlined-basic" 
            variant='outlined'
            focused={false}
            className={classes.inputComun}
            inputProps={{
              disableUnderline: false,
              style: {
                borderRadius: 15,
                textAlign: "start",
                background: "#fff",
                width: 80, 
                height:10,
              },
            }}/>
      </Grid>
      <Grid item md={4}>
      <p className={classes.label}>Codigo Postal</p>
          <TextField
            id="outlined-basic" 
            variant='outlined'
            focused={false}
            className={classes.inputComun}
            inputProps={{
              disableUnderline: false,
              style: {
                borderRadius: 15,
                textAlign: "start",
                background: "#fff",
                width: 80, 
                height:10,
              },
            }}/>
      </Grid>
      <Grid item md={6}>
      <p className={classes.label}>Estado</p>
          <TextField
            id="outlined-basic" 
            variant='outlined'
            focused={false}
            className={classes.inputComun}
            inputProps={{
              disableUnderline: false,
              style: {
                borderRadius: 15,
                textAlign: "start",
                background: "#fff",
                width: 230, 
                height:10,
              },
            }}/>
      </Grid>
      <Grid item md={12}>
      <p className={classes.label}>Ciudad</p>
          <TextField
            id="outlined-basic" 
            variant='outlined'
            focused={false}
            className={classes.inputComun}
            inputProps={{
              disableUnderline: false,
              style: {
                borderRadius: 15,
                textAlign: "start",
                background: "#fff",
                width: 230, 
                height:2,
              },
            }}/>
      </Grid>
      <Grid item md={12}>
      <p className={classes.label}>Referencia de la dirección</p>
          <TextField
            fullWidth
            id="outlined-basic" 
            variant='outlined'
            focused={false}
            className={classes.inputComun}
            inputProps={{
              disableUnderline: false,
              style: {
                borderRadius: 15,
                textAlign: "start",
                background: "#fff",
         
                height:2,
              },
            }}/>
      </Grid>
    </Grid>

  </Box>
  )
}

export default AddresseForm