import { makeStyles } from "@material-ui/core/styles";
import { MONTSERRAT_FONTS } from "../../../constants/fontConsts";

const LoaderStyles = makeStyles((theme) => ({
  loaderContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    zIndex: 13000,
  },
  loaderText: {
    color: theme.palette.common.white,
    fontFamily: MONTSERRAT_FONTS.MONTSERRAT_REGULAR,
    fontSize: 20,
    marginTop: 20,
    [theme.breakpoints.down("sm")]: {
      fontSize: 16,
    },
  },
}));

export default LoaderStyles;
