import { makeStyles } from "@material-ui/core";
import {
  MONTSERRAT_FONTS,
  POPPINS_FONTS,
} from "../../../../constants/fontConsts";

const TitleDescriptionSmallStyle = makeStyles((theme) => ({
  containerText: {
    display: "flex",
    justifyContent: "center",
    alignItems: "start",
    flexDirection: "column",
    flexWrap: "wrap",
    marginBottom: 60,
    padding: 0,
  },
  title: {
    textAlign: "justify",
    marginBottom: 20,
    fontFamily: POPPINS_FONTS.POPPINS_SEMIBOLD,
    fontSize: 25,
    [theme.breakpoints.down("md")]: {
      fontSize: 20,
    },
  },
  description: {
    textAlign: "justify",
    fontFamily: MONTSERRAT_FONTS.MONTSERRAT_REGULAR,
    fontSize: 25,
    [theme.breakpoints.down("md")]: {
      fontSize: 16,
    },
  },
}));

export default TitleDescriptionSmallStyle;
