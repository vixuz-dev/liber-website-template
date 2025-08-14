import { makeStyles } from "@material-ui/core";
import { MONTSERRAT_FONTS } from "../../../constants/fontConsts";
import { MAIN_COLORS } from "../../../constants/theme/colors";

const CreateMercadoPagoPaymentFormStyles = makeStyles((theme) => ({
  formContainer: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-start",
    alignItems: "center",
    gap: theme.spacing(2),
    width: "100%",
    maxWidth: 600,
    margin: "auto",
    padding: theme.spacing(4),
    fontFamily: MONTSERRAT_FONTS.MONTSERRAT_REGULAR,
    backgroundColor: MAIN_COLORS.WHITE,
    borderRadius: 10,
    maxHeight: "100vh",
    overflowY: "auto", 
    overflowX: "hidden",
    boxSizing: "border-box",
    position: "relative",
    [theme.breakpoints.down("xs")]: {
      height: "100vh",
      borderRadius: 0,
    },
  },
  title: {
    fontFamily: MONTSERRAT_FONTS.MONTSERRAT_SEMIBOLD,
    fontSize: 22,
    marginBottom: theme.spacing(2),
    textAlign: "center",
    color: MAIN_COLORS.MAIN_RED_BLACK,
  },
  textField: {
    backgroundColor: MAIN_COLORS.WHITE,
    borderRadius: 15,
    height: 65,
    textAlign: "start",
    paddingLeft: 15,
    marginBottom: 20,
    color: "rgb(153, 153, 153)",
    fontFamily: MONTSERRAT_FONTS.MONTSERRAT_MEDIUM,
    fontSize: 20,

    "& .MuiInputBase-root": {
      height: "100%",
    },
    "& .MuiOutlinedInput-root": {
      borderRadius: 15,
     
    },
  },
  inlineFields: {
    display: "flex",
    gap: theme.spacing(2),
    marginTop: theme.spacing(1),
  },
  button: {
    width: "100%",
    height: 45,
    borderRadius: 10,
    backgroundColor: MAIN_COLORS.MAIN_RED_BLACK,
    color: MAIN_COLORS.WHITE,
    fontFamily: MONTSERRAT_FONTS.MONTSERRAT_SEMIBOLD,
    textTransform: "none",
    marginTop: theme.spacing(2),
    "&:hover": {
      backgroundColor: MAIN_COLORS.MAIN_RED,
    },
  },
  statusText: {
    textAlign: "center",
    marginTop: theme.spacing(2),
    fontSize: 14,
  },
  cancelButton: {
    borderRadius: 10,
    textTransform: "none",
    borderColor: "#ccc",
    color: "#555",
    fontWeight: 500,
    "&:hover": {
      backgroundColor: "#f5f5f5",
      borderColor: "#999",
    },
  },
}));

export default CreateMercadoPagoPaymentFormStyles;
