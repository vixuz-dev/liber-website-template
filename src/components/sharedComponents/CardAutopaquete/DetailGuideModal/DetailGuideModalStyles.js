import { makeStyles } from "@material-ui/core";
import { MONTSERRAT_FONTS } from "../../../../constants/fontConsts";
import { MAIN_COLORS } from "../../../../constants/theme/colors";

const ErrorAutopaqueteModalStyles = makeStyles((theme) => ({
  content: {
    maxWidth: 687,
    maxHeight: 350,
    width: "90%",
    height: "90%",
    overflow: "auto",
    background: "white",
    borderRadius: 30,
    padding: 40,
    [theme.breakpoints.down(600)]: {
      maxHeight: 300,
    },
  },
  contentWithDiscount: {
    maxWidth: 687,
    maxHeight: 420,
    width: "90%",
    height: "90%",
    overflow: "auto",
    background: "white",
    borderRadius: 30,
    padding: 40,
    [theme.breakpoints.down(600)]: {
      maxHeight: 370,
    },
  },
  contentText: {
    height: 230,
    [theme.breakpoints.down(600)]: {
      height: 180,
    },
  },
  contentTextWhitDiscount: {
    height: 300,
    [theme.breakpoints.down(600)]: {
      height: 250,
    },
  },
  title: {
    fontFamily: MONTSERRAT_FONTS.MONTSERRAT_BOLD,
    fontSize: 24,
    marginBottom: 30,
    textAlign: "center",
    [theme.breakpoints.down(900)]: {
      fontSize: 21,
    },
    [theme.breakpoints.down(600)]: {
      fontSize: 18,
      marginBottom: 15,
    },
    [theme.breakpoints.down(500)]: {
      fontSize: 16,
    },
    [theme.breakpoints.down(430)]: {
      fontSize: 15,
      marginBottom: 20,
    },
  },
  text: {
    fontFamily: MONTSERRAT_FONTS.MONTSERRAT_MEDIUM,
    fontSize: 18,
    color: "#5A5151",
    marginBottom: 10,
    display: "flex",
    justifyContent: "space-between",
    [theme.breakpoints.down(1250)]: {
      fontSize: 17,
    },
    [theme.breakpoints.down(900)]: {
      fontSize: 16,
    },
    [theme.breakpoints.down(600)]: {
      fontSize: 14,
      marginBottom: 8,
    },
    [theme.breakpoints.down(500)]: {
      fontSize: 13,
    },
    [theme.breakpoints.down(430)]: {
      fontSize: 12.5,
      marginBottom: 7,
    },
    [theme.breakpoints.down(370)]: {
      fontSize: 12,
    },
  },
  textContentDiscount: {
    fontFamily: MONTSERRAT_FONTS.MONTSERRAT_MEDIUM,
    fontSize: 18,
    color: "#53ca98",
    marginBottom: 10,
    display: "flex",
    justifyContent: "space-between",
    [theme.breakpoints.down(1250)]: {
      fontSize: 17,
    },
    [theme.breakpoints.down(900)]: {
      fontSize: 16,
    },
    [theme.breakpoints.down(600)]: {
      fontSize: 14,
      marginBottom: 8,
    },
    [theme.breakpoints.down(500)]: {
      fontSize: 13,
    },
    [theme.breakpoints.down(430)]: {
      fontSize: 12.5,
      marginBottom: 7,
    },
    [theme.breakpoints.down(370)]: {
      fontSize: 12,
    },
  },
  textNumber: {
    fontFamily: MONTSERRAT_FONTS.MONTSERRAT_MEDIUM,
    fontSize: 18,
    color: "#5A5151",
    marginLeft: 20,
    [theme.breakpoints.down(1250)]: {
      fontSize: 17,
    },
    [theme.breakpoints.down(900)]: {
      fontSize: 16,
    },
    [theme.breakpoints.down(600)]: {
      fontSize: 14,
    },
    [theme.breakpoints.down(500)]: {
      fontSize: 13,
    },
    [theme.breakpoints.down(430)]: {
      fontSize: 12.5,
    },
    [theme.breakpoints.down(370)]: {
      fontSize: 12,
    },
  },
  textPreviousTotal: {
    fontFamily: MONTSERRAT_FONTS.MONTSERRAT_MEDIUM,
    fontSize: 18,
    color: "#5A5151",
    marginLeft: 20,
    textDecoration: "line-through",
    [theme.breakpoints.down(1250)]: {
      fontSize: 17,
    },
    [theme.breakpoints.down(900)]: {
      fontSize: 16,
    },
    [theme.breakpoints.down(600)]: {
      fontSize: 14,
    },
    [theme.breakpoints.down(500)]: {
      fontSize: 13,
    },
    [theme.breakpoints.down(430)]: {
      fontSize: 12.5,
    },
    [theme.breakpoints.down(370)]: {
      fontSize: 12,
    },
  },
  textDiscount: {
    fontFamily: MONTSERRAT_FONTS.MONTSERRAT_MEDIUM,
    fontSize: 18,
    color: "#53ca98",
    marginLeft: 20,
    [theme.breakpoints.down(1250)]: {
      fontSize: 17,
    },
    [theme.breakpoints.down(900)]: {
      fontSize: 16,
    },
    [theme.breakpoints.down(600)]: {
      fontSize: 14,
    },
    [theme.breakpoints.down(500)]: {
      fontSize: 13,
    },
    [theme.breakpoints.down(430)]: {
      fontSize: 12.5,
    },
    [theme.breakpoints.down(370)]: {
      fontSize: 12,
    },
  },
  textButton: {
    fontSize: 15,
    color: MAIN_COLORS.WHITE,
    [theme.breakpoints.down(600)]: {
      fontSize: 13,
    },
  },
  contentButton: {
    display: "flex",
    justifyContent: "end",
  },
  button: {
    height: 40,
    width: 150,
    backgroundColor: "#D15353",
    borderRadius: 10,
    boxShadow: "none",
    border: "1px solid",
    borderColor: MAIN_COLORS.MAIN_RED_20_OPACITY,
    textTransform: "none",
    fontFamily: MONTSERRAT_FONTS.MONTSERRAT_REGULAR,
    "&:hover": {
      backgroundColor: "#D15353",
      boxShadow: "none",
      opacity: 0.7,
    },
    [theme.breakpoints.down(600)]: {
      height: 33,
      width: 110,
      marginTop: 5,
    },
  },
}));
export default ErrorAutopaqueteModalStyles;
