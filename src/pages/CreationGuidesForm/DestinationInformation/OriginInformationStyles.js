// CreationGuidesForms/DestionationInformation/ OriginInformationStyles.js
import { makeStyles } from "@material-ui/core";
import { MONTSERRAT_FONTS, POPPINS_FONTS } from "../../../constants/fontConsts";
import { MAIN_COLORS } from "../../../constants/theme/colors";

const DestinationInformationStyles = makeStyles((theme) => ({
  mainContainer: {
    maxWidth: 700,
    display: "flex",
    justifyContent: "space-between",
  },
  container: {
    fontFamily: POPPINS_FONTS.POPPINS_REGULAR,
    fontSize: 18,
    [theme.breakpoints.down(600)]: {
      fontSize: 16,
      width: "95%",
    },
  },
  mainFormContainer: {
    marginTop: 44,
    [theme.breakpoints.down(1150)]: {
      marginTop: 20,
    },
  },
  input: {
    borderRadius: 15,
    textAlign: "start",
    background: MAIN_COLORS.WHITE,
  },
  selectDirection: {
    width: 320,
    marginTop: 44,
    [theme.breakpoints.down(700)]: {
      width: 300,
    },
    [theme.breakpoints.down(460)]: {
      width: 250,
      marginTop: 25,
    },
    [theme.breakpoints.down(380)]: {
      width: 200,
    },
  },
  inputTextFile: {
    [theme.breakpoints.down(1150)]: {
      height: 30,
      padding: "6px 14px",
      fontSize: 13.5,
    },
    [theme.breakpoints.down(670)]: {
      height: 26,
      padding: "6px 14px",
      fontSize: 12.5,
    },
  },
  textFieldMultiline: {
    width: 400,
    [theme.breakpoints.down(600)]: {
      width: 300,
    },
    [theme.breakpoints.down(460)]: {
      width: 250,
    },
    [theme.breakpoints.down(410)]: {
      width: 230,
    },
    [theme.breakpoints.down(390)]: {
      width: 200,
    },
  },
  inputTextFieldMultiline: {
    [theme.breakpoints.down(1150)]: {
      fontSize: 13.5,
    },
    [theme.breakpoints.down(670)]: {
      fontSize: 12,
    },
  },
  styleAutocomplete: {
    width: 450,
    [theme.breakpoints.down(700)]: {
      width: 300,
    },
    [theme.breakpoints.down(460)]: {
      width: 250,
    },
    [theme.breakpoints.down(410)]: {
      width: 230,
    },
    [theme.breakpoints.down(390)]: {
      width: 200,
    },
  },
  optionAutocomplete: {
    [theme.breakpoints.down(1150)]: {
      fontSize: 13.5,
    },
    [theme.breakpoints.down(670)]: {
      fontSize: 12.5,
    },
  },
  inputAutocomplete: {
    height: 20,
    padding: "10px 14px",
    [theme.breakpoints.down(1150)]: {
      padding: "6px 14px",
      fontSize: 13.5,
      height: 20,
    },
  },
  labelAutocomplete: {
    [theme.breakpoints.down(1150)]: {
      padding: 0,
      fontSize: 13.5,
    },
    [theme.breakpoints.down(670)]: {
      fontSize: 12.5,
    },
  },
  largeTextField: {
    width: 320,
    [theme.breakpoints.down("lg")]: {
      width: 290,
    },
    [theme.breakpoints.down(1120)]: {
      width: 250,
    },
    [theme.breakpoints.down(1030)]: {
      width: 230,
    },
    [theme.breakpoints.down(410)]: {
      width: 200,
    },
  },
  mediumTextField: {
    width: 260,
    [theme.breakpoints.down("lg")]: {
      width: 240,
    },
    [theme.breakpoints.down(1120)]: {
      width: 200,
    },
    [theme.breakpoints.down(1030)]: {
      width: 180,
    },
  },
  smallTextField: {
    width: 150,
  },
  selectInput: {
    borderColor: MAIN_COLORS.WHITE,
    fontFamily: MONTSERRAT_FONTS.MONTSERRAT_REGULAR,
    fontSize: 12,
  },
  inputDescription: {
    fontFamily: MONTSERRAT_FONTS.MONTSERRAT_REGULAR,
    fontSize: 10,
    marginBottom: 16,
    marginLeft: 5,
    [theme.breakpoints.down(1150)]: {
      marginBottom: 5,
    },
  },
  hidePersonalInformationText: {
    fontFamily: MONTSERRAT_FONTS.MONTSERRAT_REGULAR,
    fontSize: 10,
    marginLeft: 5,
  },
  root: {
    color: MAIN_COLORS.LIGHT_GRAY,
    borderRadius: "50px !important",
    "& .Mui-checked": {
      color: MAIN_COLORS.BLACK,
    },
  },
  checked: {
    color: MAIN_COLORS.BLACK + "!important",
  },
  tooltipText: {
    fontFamily: POPPINS_FONTS.POPPINS_REGULAR,
    fontSize: 15,
  },
  error: {
    marginTop: 20,
    color: "#f50057",
    [theme.breakpoints.down(1150)]: {
      fontSize: 14.5,
      width: "95%",
    },
    [theme.breakpoints.down(700)]: {
      fontSize: 12.5,
    },
  },
  switch: {
    fontSize: 14,
    fontFamily: MONTSERRAT_FONTS.MONTSERRAT_REGULAR,
  },
}));
export default DestinationInformationStyles;
