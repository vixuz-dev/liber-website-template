import { makeStyles } from "@material-ui/styles";
import { MONTSERRAT_FONTS } from "../../../constants/fontConsts";

const AddressFormStyle = makeStyles((theme) => ({

    container:{
        borderRadius:20,
        boxShadow:"0px 0px 10px rgba(0, 0, 0, 0.25)",
        padding:20,
        height:"100%",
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
        marginBottom:10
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
    textSelect:{
        display:"flex", 
        alignItems:"center", 
        marginLeft:10, 
        fontSize:10,
        fontFamily:MONTSERRAT_FONTS.MONTSERRAT_REGULAR
    }
}))
export default AddressFormStyle;