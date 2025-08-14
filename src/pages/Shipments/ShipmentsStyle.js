import { makeStyles } from "@material-ui/core";
import { MONTSERRAT_FONTS } from "../../constants/fontConsts";

const ShipmentsStyle = makeStyles((theme) => ({
  title: {
    marginTop: 20,
    fontFamily: MONTSERRAT_FONTS.MONTSERRAT_SEMIBOLD,
    marginBottom: 20,

    [theme.breakpoints.down(700)]: {
      fontSize: 18,
    },
  },
}));
export default ShipmentsStyle;
