import 'date-fns';
import { Box } from "@material-ui/core";
import React from "react";
import InputsZonesStyles from "./InputsZones.style";
// import DateFnsUtils from '@date-io/date-fns';
import Autocomplete from "react-google-autocomplete";
// import {
//   MuiPickersUtilsProvider,
//   KeyboardDatePicker,
// } from '@material-ui/pickers';


const InputsZones = () => {

  const classes = InputsZonesStyles();
  // const [selectedDate, setSelectedDate] = useState(
  //   new Date("2023-08-18T21:11:54")
  // );

  // const handleDateChange = (date) => {
  //   setSelectedDate(date);
  // };

  return (
    <Box className={classes.containerInputsZones}>
      <Box className={classes.boxInputsZones}>
        <Autocomplete
          apiKey={"AIzaSyAuZtxoMwRVPZHcSfq_2B56_JxckrqU1T8"}
          onPlaceSelected={(place) => {
          }}
          className={classes.inputZone}
          placeholder="Desde"
        />
        <input type="number" maxLength="5" className={classes.inputCp} placeholder='Codigo Postal'/>
      </Box>
      <Box className={classes.containerInputs}>
        <Autocomplete
          apiKey={"AIzaSyAuZtxoMwRVPZHcSfq_2B56_JxckrqU1T8"}
          onPlaceSelected={(place) => {
          }}
          className={classes.inputZone}
          placeholder="Hasta"
        />
        <input  type="number" maxLength="5"  className={classes.inputCp} placeholder='Codigo Postal'/>
      </Box>
    </Box>
  );
};

export default InputsZones;
