import { makeStyles } from "@material-ui/core";
import { MONTSERRAT_FONTS } from "../../../constants/fontConsts";


const ResultsStyle = makeStyles((theme) => ({
    container:{
        margin: "20px 0px"
    },
    containerGrid:{
        padding:80
    },
    containerLeft:{
        display:"flex",
    },
    containerLeft1:{
        display:"flex",
        flexDirection:"column",
        alignItems:"start"
    },
    containerRigth:{
        display:"flex",
        flexDirection:"column",
        alignItems:"end"
    },

    title:{
        fontFamily: MONTSERRAT_FONTS.MONTSERRAT_BOLD,
        fontSize:25,
        marginBottom:20,
        textAlign:"center"
    },
    hr:{
        border:"none",
        height:1,
        backgroundColor:"rgba(0, 0, 0, 0.25)",
        margin:0,
        padding:0,
        width:"100%"
    },
    text1:{
        fontFamily:MONTSERRAT_FONTS.MONTSERRAT_BOLD,
        fontSize:15,
    },
    text2:{
        fontFamily:MONTSERRAT_FONTS.MONTSERRAT_MEDIUM,
        fontSize:15,

    },
    text2Div:{
        fontFamily:MONTSERRAT_FONTS.MONTSERRAT_MEDIUM,
        fontSize:15,
        marginTop:50
    },
    total:{
        fontFamily:MONTSERRAT_FONTS.MONTSERRAT_BOLD,
        fontSize:30,
        backgroundColor:"#F8822E",
        borderRadius:15,
        color:"#fff",
        width:280,
        padding:"15px 0px",
        textAlign:"center",
        marginBottom:22
        

    }

}))
export default ResultsStyle