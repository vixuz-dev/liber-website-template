import { Box, Typography } from "@material-ui/core/";
import React from "react";
import ImageContainerstyles from "./ImageContainer.styles";

const ImageContainer = (props) => {
  const { backgroundImg } = props;
  const classes = ImageContainerstyles();

  return (
    <Box className={classes.mainImageContainer}>
      <img src={backgroundImg} alt="backgroundImg˝" />
      <Box className={classes.textContainer}>
        <Typography style={{ fontSize: 24, fontWeight: "bold", color:"#'ffffff" }}>
          Envíos <br/> confiables
        </Typography>
      </Box>
    </Box>
  );
};

export default ImageContainer;
