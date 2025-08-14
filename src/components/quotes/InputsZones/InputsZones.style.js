import { makeStyles } from "@material-ui/core";
import { MONTSERRAT_FONTS } from "../../../constants/fontConsts";

const InputsZonesStyles = makeStyles((theme) =>({
    containerInputsZones:{
        display:"flex",
        alignItems:"start",
        marginLeft:60,
        flexDirection:"column"
    },
    boxInputsZones:{
        display:"flex",
        justifyContent:"space-around",
        [theme.breakpoints.down("md")]: {
            flexDirection:"column"
        },
    },
    inputZone:{
        backgroundColor: "white",
        borderRadius: 15,
        width: 530,
        height: 65,
        textAlign:"start", 
        paddingLeft:15,
        marginBottom:20,
        color:"rgb(153, 153, 153)",
        border:"1px solid #E8E9F1",
        fontFamily:MONTSERRAT_FONTS.MONTSERRAT_MEDIUM,
        fontSize:20,
        "&:focus": {
            outline:"none",
            backgroundColor:"#ffff",
            border:"2px solid #FFF0DF"
        },
        [theme.breakpoints.down("md")]: {
            height: 55,
            width: 310,
        },
    },
    inputCp:{
        backgroundColor: "white",
        borderRadius: 15,
        width: 170,
        height: 65,
        textAlign:"start", 
        paddingLeft:15,
        marginBottom:20,
        color:"rgb(153, 153, 153)",
        border:"1px solid #E8E9F1",
        fontFamily:MONTSERRAT_FONTS.MONTSERRAT_MEDIUM,
        fontSize:20,
        marginLeft:20,
        "&:focus": {
            outline:"none",
            backgroundColor:"#ffff",
            border:"2px solid #FFF0DF"
        },
        [theme.breakpoints.down("md")]: {
            height: 55,
            marginLeft:0,
        },
    }
}))
export default InputsZonesStyles;