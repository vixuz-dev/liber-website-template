import { makeStyles } from "@material-ui/core";
import { MONTSERRAT_FONTS } from "../../../constants/fontConsts";

const SenderFormStyle = makeStyles((theme) => ({
    container:{
        borderRadius:20,
        boxShadow:"0px 0px 10px rgba(0, 0, 0, 0.25)",
        padding:20,
        margin:"0px 10px"
    },
    title:{
        fontFamily:MONTSERRAT_FONTS.MONTSERRAT_BOLD,
        fontSize:20
    },
    subtitle:{
        fontFamily:MONTSERRAT_FONTS.MONTSERRAT_REGULAR,
        fontSize:15,
        color:"rgba(0, 0, 0, 0.8)",
        
    },
    label:{
        fontFamily:MONTSERRAT_FONTS.MONTSERRAT_REGULAR,
        fontSize:10,
        marginBottom:5,
        marginTop:10
    },
    space:{
        marginLeft:10
    },
    divider:{
        backgroundColor:"rgba(0, 0, 0, 0.5)", 
        margin:"10px 0px",
    },
    textSelect:{
        display:"flex", 
        alignItems:"center", 
        marginLeft:10, 
        fontSize:10,
        fontFamily:MONTSERRAT_FONTS.MONTSERRAT_REGULAR
    }
}));
export default SenderFormStyle;