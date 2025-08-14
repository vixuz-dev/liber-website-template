import { makeStyles } from "@material-ui/core";
import { MONTSERRAT_FONTS } from "../../../constants/fontConsts";

const UserInformationModalStyle = makeStyles((theme) => ({
    containerInputForm:{
        display:"flex",
        flexDirection:"column",
        alignItems:"start",
        marginBottom:20
    },
    label:{
        fontFamily: MONTSERRAT_FONTS.MONTSERRAT_BOLD,
        fontSize:15,
        textAlign:"start",
        marginBottom:10
    },
}))

export default UserInformationModalStyle;