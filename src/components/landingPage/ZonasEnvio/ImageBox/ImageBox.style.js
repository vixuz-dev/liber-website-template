import { makeStyles } from "@material-ui/core";

const ImageBoxStyle = makeStyles((theme) => ({
  containerImage: {
    width: 400,
    height: 500,
    display: "flex",
    justifyContent: "center",
    alignItems: "start",
    [theme.breakpoints.down(1111, "lg")]: {
      width: 200,
      height: 200,
    },

  },

  imageZonas: {
    [theme.breakpoints.down("md")]: {
      width: 400,
      height: 400,
    },
  },
}));

export default ImageBoxStyle;
