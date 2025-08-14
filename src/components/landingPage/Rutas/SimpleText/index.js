import { Box, Typography } from '@material-ui/core'
import React from 'react'
import SimpleTextStyle from './SimpleText.style'

const SimpleText = (props) => {

const classes = SimpleTextStyle();
  return (
    <Box className={classes.containerText}>
        <Typography className={classes.text}>
          {props.description}
        </Typography>
    </Box>
  )
}

export default SimpleText