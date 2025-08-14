import { makeStyles } from "@material-ui/core";
import { MONTSERRAT_FONTS } from "../../constants/fontConsts";

const BalanceStyle = makeStyles((theme) => ({
  title: {
    marginTop: 20,
    fontFamily: MONTSERRAT_FONTS.MONTSERRAT_SEMIBOLD,
    marginBottom: 5,
    fontSize: 20,
    textAlign: "center",
    [theme.breakpoints.down(700)]: {
      fontSize: 18,
    },
  },
}));
export default BalanceStyle;
