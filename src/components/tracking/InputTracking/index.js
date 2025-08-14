import { Box, Button } from "@material-ui/core";
import TextField from "@material-ui/core/TextField";
import React from "react";
import InputTrackingStyle from "./InputTracking.style";

const InputTracking = () => {

  const classes = InputTrackingStyle();

  return (
    <Box style={{display:"flex", alignItems:"center"}}>
      <TextField
        variant="outlined"
        InputProps={{
          style: { backgroundColor: "white", borderRadius: 15, marginRight:30},
         
        }}
      />
      <Button
        variant="contained"
        style={{ backgroundColor: "#F8822E", color: "white" }}
        className={classes.boton}
      >
        Rastrear
      </Button>
    </Box>
  );
};

export default InputTracking;
