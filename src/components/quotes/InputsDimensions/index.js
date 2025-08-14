import { Box, Button, TextField, Typography } from '@material-ui/core';
import React from 'react'
import { MONTSERRAT_FONTS } from '../../../constants/fontConsts';
import InputsDimensionsStyle from './InputsDimentionsStyle'
import VisibilityIcon from '@material-ui/icons/Visibility';

const InputsDimensions = () => {
const classes = InputsDimensionsStyle();

  return (  
    <Box className={classes.container}>
            <Typography className={classes.simpleText}>Dimensiones del paquete(Cm)</Typography>
            <Box className={classes.containerMedidas}>
                <TextField
                type="text" 
                placeholder='Alto'
                name='Alto'
                id="input-with-icon-textfield"
                variant="outlined"
                InputProps={{
                    style: {
                    background: "white",
                    borderRadius: 15,
                    width: 167,
                    textAlign: "center",
                    height: 65,
                    fontFamily:MONTSERRAT_FONTS.MONTSERRAT_REGULAR,
                    fontSize:15 
                    },
                }}
                />
                <Typography className={classes.multiplicador}>X</Typography>
                <TextField
                type="text" 
                placeholder='Ancho'
                name='Ancho'
                id="input-with-icon-textfield"
                variant="outlined"
                InputProps={{
                    style: {
                    background: "white",
                    borderRadius: 15,
                    width: 167,
                    textAlign: "center",
                    height: 65,
                    fontFamily:MONTSERRAT_FONTS.MONTSERRAT_REGULAR,
                    fontSize:15
                        },
                    }}
                />
                <Typography className={classes.multiplicador}>X</Typography>
                <TextField
                type="text" 
                placeholder='Largo'
                name='Largo'
                id="input-with-icon-textfield"
                variant="outlined"
                InputProps={{
                    style: {
                    background: "white",
                    borderRadius: 15,
                    width: 167,
                    textAlign: "center",
                    height: 65,
                    fontFamily:MONTSERRAT_FONTS.MONTSERRAT_REGULAR,
                    fontSize:15
                        },
                    }}
                /> 
            </Box>

            <Box>
                <Box className={classes.segundo}>
                    <Box style={{display:"flex", flexDirection:"column"}}>
                        <Typography className={classes.simpleText}>Peso (Kg)</Typography>
                        <TextField
                        type="text" 
                        placeholder='Peso'
                        name='Peso'
                        id="input-with-icon-textfield"
                        variant="outlined"
                        InputProps={{
                            style: {
                            background: "white",
                            borderRadius: 15,
                            width: 167,
                            textAlign: "center",
                            height: 65,
                            fontFamily:MONTSERRAT_FONTS.MONTSERRAT_REGULAR,
                            fontSize:15
                                },
                            }}
                        /> 
                    </Box>
                    <Box className={classes.etiqueta}>
                        <VisibilityIcon className={classes.ojo}/>
                        <Typography className={classes.textEtiqueta}>
                        Revisa que las dimensiones de tu paquete  sean correctas, 
                        ya que si  detecta un sobrepeso, se generará un costo extra 
                        al momento de la recolección.
                        </Typography>
                    </Box>
                </Box>
                <Box className={classes.segundo}>
                    <Box style={{display:"flex", flexDirection:"column"}}>
                        <Typography className={classes.simpleText}>Peso (Kg)</Typography>
                        <TextField
                        type="text" 
                        placeholder='Largo'
                        name='Largo'
                        id="input-with-icon-textfield"
                        variant="outlined"
                        InputProps={{
                            style: {
                            background: "white",
                            borderRadius: 15,
                            width: 167,
                            textAlign: "center",
                            height: 65,
                            fontFamily:MONTSERRAT_FONTS.MONTSERRAT_REGULAR,
                            fontSize:15
                                },
                            }}
                        /> 
                    </Box>
                    <Box className={classes.containerBoton}>
                        <Button variant='contained' className={classes.boton}>Mostrar Tarifa</Button>
                    </Box>
                </Box>
            </Box>
    </Box>
  )
}

export default InputsDimensions