import React, { useState } from "react";
import UserInformationModalStyle from "./UserInformationModalStyle";
import { Box, TextField } from "@material-ui/core";
// import { updateUser } from '../../../api/userApi';
// import { getCookie } from '../../../utils/sessionCookie';
// import { AUTH_MESSAGES } from '../../../constants/messages';

const UserInformationModal = () => {
  const classes = UserInformationModalStyle();
  // const accessToken = JSON.parse(getCookie('data')).body.auth_Token
  // let userWithInformation = false

  const [businessInfo, setBusinessInfo] = useState({
    business_owner: "",
    paternal_lastname: "",
    manternal_lastname: "",
    tel_number: "",
    business_name: "",
  });
  // const handleUpdataInfo = () =>{
  //   const payload = {
  //     "business_info": {
  //         "business_owner": businessInfo.business_owner,
  //         "paternal_lastname": businessInfo.paternal_lastname,
  //         "manternal_lastname": businessInfo.manternal_lastname,
  //         "tel_number": businessInfo.tel_number,
  //         "business_name": businessInfo.business_name
  //     }
  //   };
  //   updateUser(payload, accessToken)
  //   .then(res => {
  //     if(res.data.status_Code === 200 && res.data.status_Message === AUTH_MESSAGES.INFO_WAS_ADD){
  //
  //     //   userWithInformation = true
  //     }
  //   })
  //   .catch(error => {
  //   })
  // }

  return (
    <div className={classes.container}>
      <Box className={classes.containerInputForm}>
        <p className={classes.label}>Nombre</p>
        <TextField
          id="outlined-basic"
          variant="outlined"
          value={businessInfo.business_name}
          onChange={(e) =>
            setBusinessInfo({ ...businessInfo, business_name: e.target.value })
          }
          inputProps={{
            style: {
              borderRadius: 15,
              width: 340,
              height: 15,
              textAlign: "start",
              background: "#fff",
            },
          }}
        />
      </Box>
      <Box className={classes.containerInputForm}>
        <p className={classes.label}>Apellido Paterno</p>
        <TextField
          id="outlined-basic"
          variant="outlined"
          value={businessInfo.paternal_lastname}
          onChange={(e) =>
            setBusinessInfo({
              ...businessInfo,
              paternal_lastname: e.target.value,
            })
          }
          inputProps={{
            style: {
              borderRadius: 15,
              width: 340,
              height: 15,
              textAlign: "start",
              background: "#fff",
            },
          }}
        />
      </Box>
      <Box className={classes.containerInputForm}>
        <p className={classes.label}>Apellido Materno</p>
        <TextField
          id="outlined-basic"
          variant="outlined"
          value={businessInfo.manternal_lastname}
          onChange={(e) =>
            setBusinessInfo({
              ...businessInfo,
              manternal_lastname: e.target.value,
            })
          }
          inputProps={{
            style: {
              borderRadius: 15,
              width: 340,
              height: 15,
              textAlign: "start",
              background: "#fff",
            },
          }}
        />
      </Box>
      <Box className={classes.containerInputForm}>
        <p className={classes.label}>Empresa/Negocio</p>
        <TextField
          id="outlined-basic"
          variant="outlined"
          value={businessInfo.business_owner}
          onChange={(e) =>
            setBusinessInfo({ ...businessInfo, business_owner: e.target.value })
          }
          inputProps={{
            style: {
              borderRadius: 15,
              width: 340,
              height: 15,
              textAlign: "start",
              background: "#fff",
            },
          }}
        />
      </Box>
      <Box className={classes.containerInputForm}>
        <p className={classes.label}>Telefono</p>
        <TextField
          id="outlined-basic"
          variant="outlined"
          value={businessInfo.tel_number}
          onChange={(e) =>
            setBusinessInfo({ ...businessInfo, tel_number: e.target.value })
          }
          inputProps={{
            style: {
              borderRadius: 15,
              width: 340,
              height: 15,
              textAlign: "start",
              background: "#fff",
            },
          }}
        />
      </Box>
    </div>
  );
};

export default UserInformationModal;
