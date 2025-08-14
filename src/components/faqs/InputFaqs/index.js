import { Box, Button, TextField } from '@material-ui/core';
import React from 'react'
import InputFaqsStyle from './InputFaqs.style'

const InputFaqs = () => {

const classes = InputFaqsStyle();

  return (
    <Box className={classes.container}> 
        <TextField  
        variant="outlined"
        InputProps={{
          style: { backgroundColor: "white", borderRadius: 15, width:600, height:150 },
        }}
        />
        <Button className={classes.boton}
        >Enviar
        </Button>
    </Box>
  )
}

export default InputFaqs