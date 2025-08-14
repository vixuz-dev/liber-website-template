import { makeStyles } from "@material-ui/core";
import { MONTSERRAT_FONTS } from "../../../../constants/fontConsts";

const SimpleTextStyle = makeStyles((theme)=>({

    text:{
        textAlign:"start",
        padding:"0px 250px",
        fontFamily:MONTSERRAT_FONTS.MONTSERRAT_REGULAR,
        fontSize:25,
        [theme.breakpoints.down("md")]:{
            padding:"0px 20px",
            fontSize:12,
        },
    }

}))

export default SimpleTextStyle;