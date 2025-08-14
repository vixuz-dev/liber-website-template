import { Box, Typography } from '@material-ui/core';
import React from 'react'
import TitleDescriptionSmallStyle from './TitleDescriptoin.Style'


const TitleDescriptionSmall = (props) => {

const classes = TitleDescriptionSmallStyle();    
  return (
    <Box className={classes.containerText}>
        <Typography className={classes.title} >
            {props.title}
        </Typography>
        <Typography className={classes.description}>
            {props.description}
        </Typography>
    </Box>
  )
}

export default TitleDescriptionSmall