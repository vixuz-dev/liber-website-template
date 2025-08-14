import { makeStyles } from "@material-ui/core";
import { MONTSERRAT_FONTS } from "../../../constants/fontConsts";

const InputsDimensionsStyle = makeStyles((theme) => ({
    container:{
        marginLeft:60,
        marginTop:30
    },
    simpleText:{
        fontFamily:MONTSERRAT_FONTS.MONTSERRAT_MEDIUM,
        fontSize:20,
        color:"rgba(0, 0, 0, 0.5)",
        marginBottom:10
    },
    containerAlto:{
        display:"flex",
        alignItems:"center",
        justifyContent:"space-between",
        flexWrap:"wrap",
        [theme.breakpoints.down("md")]: {
            flexDirection:"column"
        },
    },
    containerMedidas:{
        display:"flex",
        alignItems:"center",
        justifyContent:"space-between",
        [theme.breakpoints.down("md")]: {
            flexDirection:"column"
        },
    },
    multiplicador:{
        fontFamily:MONTSERRAT_FONTS.MONTSERRAT_BOLD,
        fontSize:20,
        color:"rgba(0, 0, 0, 0.5)",
    },
    etiqueta:{
        background:"#F6FFFC",
        display:"flex",
        alignItems:"center", 
        justifyContent:"center",
        width:445,
        height:60,
        borderRadius:5,
        padding:10,
        marginLeft:110,
        marginTop:40
    },
    containerBoton:{
        display:"flex",
        alignItems:"center", 
        justifyContent:"center",
        width:445,
        height:60,
        borderRadius:5,
        padding:10,
        marginLeft:110,
        marginTop:40
    },
    segundo:{
        display:"flex",
        alignItems:"center",
        justifyContent:"space-between",
        marginTop:15
    },
    textEtiqueta:{
        fontFamily:MONTSERRAT_FONTS.MONTSERRAT_REGULAR,
        fontSize:9,
        textAlign:"center",
        margin:10

    },
    ojo:{
        margin:5
    },
    boton:{
        background:"#D15252",
        color:"#fff"
    }
}))
export default InputsDimensionsStyle