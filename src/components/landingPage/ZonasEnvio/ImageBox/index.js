import { Box } from '@material-ui/core';
import React from 'react'
import ImageBoxStyle from './ImageBox.style'


const ImageBox = (props) => {

const classes = ImageBoxStyle();    
  return (
    <Box className={classes.containerImage}>
        <img src={props.image} className={classes.imageZonas} alt="imagen Zonas" style={{width:`${props.width}px`, height:`${props.heigth}px` }} />
    </Box>
  )
}

export default ImageBox