import { makeStyles } from "@material-ui/core/styles";
const ImageContainerstyles = makeStyles((theme) => ({
  mainImageContainer: {
    minWidth: 257,
    minHeight: 379,
    maxWidth: 257,
    maxHeight: 379,
    position: "relative",
    display: "inline-block",
  },
  textContainer: {
    position: "absolute",
    top: 10,
    left: 10,
  },
}));

export default ImageContainerstyles;
