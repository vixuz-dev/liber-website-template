import { Box, Grid, Typography } from '@material-ui/core';
import React from 'react'
import ResultsStyle from './Results.style'

const ResultsQuotes = (props) => {

const classes = ResultsStyle();
const {tipoEnvio, total, tarifaBase, recoleccion } = props

  return (
    <Box className={classes.container}>
        <Grid container className={classes.containerGrid}>
          <Grid item md={6} sm={12} className={classes.containerLeft} > 
            <Grid item md={6} sm={12} className={classes.containerLeft1}>
              <Typography className={classes.text1}>ENTREGA</Typography>
              <Typography className={classes.text2}>{tipoEnvio}</Typography>
            </Grid>
            <Grid item md={6}  sm={12} className={classes.containerLeft1}>  
              <Typography className={classes.text1}>ENTREGADO POR</Typography>
              <Typography className={classes.text2}>Liber</Typography>
              <Typography className={classes.text2Div}>Tarifa base</Typography>
              <Typography className={classes.text2}>Recargo por recolección</Typography>
              <Typography className={classes.text1}>Total estimado</Typography>
            </Grid>
          </Grid>
          <Grid item md={6} sm={12} className={classes.containerRigth}> 
              <Typography className={classes.total}>${total} MXN</Typography>
              <Typography className={classes.text2}>${tarifaBase}MXN</Typography>
              <Typography className={classes.text2}>${recoleccion}MXN</Typography>
              <Typography className={classes.text1}>${total} MXN</Typography>
          </Grid>
        </Grid>
        <hr className={classes.hr} />
    </Box>  
  )
}

export default ResultsQuotes