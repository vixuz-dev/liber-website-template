import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  FormControl,
  Grid,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@material-ui/core";
import React, { Fragment, useEffect, useState } from "react";
import OriginInformationStyles from "./OriginInformationStyles";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import { useSelector, useDispatch } from "react-redux";
import {
  selectBusinessLocations,
  setBusinessLocationsInformation,
} from "../../../store/reducers/business/BusinessInformationSlice";
import FormBottomButtons from "../FormBottomButtons";
import {
  addNewDirection,
  getInfoNegocio,
  getLocation,
  updateDirection,
  verifyPostalCode,
} from "../../../api/guidesFormApi";
import useLogout from "../../../hooks/useLogout";
import { notification } from "../../../utils/notification";
import Loader from "../../../components/Loader";
import { AUTH_MESSAGES } from "../../../constants/messages";

const OriginInformation = (props) => {
  const classes = OriginInformationStyles();
  const {
    handleClickNextStep,
    selectedLocation,
    setSelectedLocation,
    enableDirty,
    valueOrigin,
    setValueOrigin,
    verifyCodeOrigin,
    setVerifyCodeOrigin,
    verifyPhoneOrigin,
    setVerifyPhoneOrigin,
    locationOriginSelected,
    setLocationOriginSelected,
    valueOriginLocation,
    setValueOriginLocation,
  } = props;

  const [logout] = useLogout();
  const dispatch = useDispatch();

  const [openModal, setOpenModal] = useState(false);
  const [flagAdd, setflagAdd] = useState(false);
  const [idPostalCode, setIdPostalCode] = useState("");
  const [openDialog, setOpenDialog] = useState(false);

  const businessLocations = useSelector(selectBusinessLocations);
  const aliases = businessLocations.map((obj) => obj.alias);

  const disableButtton =
    //selectedLocation.alias === "" ||
    selectedLocation.fullname === "" ||
    selectedLocation.state === "" ||
    selectedLocation.city === "" ||
    !verifyPhoneOrigin ||
    selectedLocation.colony === "" ||
    selectedLocation.street_name === "" ||
    selectedLocation.ext_number === "" ||
    !verifyCodeOrigin;

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, []);

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleAliasDropdownChange = async (field) => {
    const location = await businessLocations.filter(
      (location) => location.alias === field
    );

    setValueOrigin(field);

    if (location.length > 0) {
      setSelectedLocation({
        alias: location[0].alias,
        city: location[0].city,
        colony: location[0].colony,
        ext_number: location[0].ext_number,
        id_location: location[0].id_location,
        int_number: location[0].int_number,
        location_references: location[0].location_references,
        postal_code: location[0].postal_code,
        id_postal_code: location[0].id_postal_code,
        principal: location[0].principal,
        state: location[0].state,
        street_name: location[0].street_name,
        fullname: location[0].fullname,
        telephone_number: location[0].telephone_number,
        latitude: location[0].latitude,
        longitude: location[0].longitude,
      });
      setVerifyCodeOrigin(true);
      setVerifyPhoneOrigin(true);
      setValueOriginLocation(location[0]);
    } else {
      setSelectedLocation({
        alias: "",
        city: "",
        colony: "",
        ext_number: "",
        id_location: "",
        int_number: "",
        location_references: "",
        postal_code: "",
        id_postal_code: "",
        principal: "",
        state: "",
        street_name: "",
        fullname: "",
        telephone_number: "",
        latitude: 0,
        longitude: 0,
      });
      setVerifyCodeOrigin(false);
      setVerifyPhoneOrigin(false);
      setValueOriginLocation(null);
    }

    enableDirty();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSelectedLocation((prevState) => ({
      ...prevState,
      [name]: value,
    }));

    if (name === "postal_code") {
      let justNumbers = /^[0-9]+$/;
      if (value.length === 5 && value.match(justNumbers)) {
        setVerifyCodeOrigin(true);
      } else {
        setVerifyCodeOrigin(false);
      }
    }
    if (name === "telephone_number") {
      let justNumbers = /^[0-9]+$/;
      if (
        !value.match(justNumbers) ||
        value.length > 10 ||
        value.length < 10 ||
        value === "0000000000"
      ) {
        setVerifyPhoneOrigin(false);
      } else {
        setVerifyPhoneOrigin(true);
      }
    }
  };

  const handleGetLocation = async () => {
    setLocationOriginSelected({
      state: selectedLocation.state,
      city: selectedLocation.city,
      street_name: selectedLocation.street_name,
      ext_number: selectedLocation.ext_number,
      postal_code: selectedLocation.postal_code,
      colony: selectedLocation.colony,
      isSelected: true,
    });

    let validateRecipient =
      valueOriginLocation?.street_name === selectedLocation.street_name &&
      valueOriginLocation?.ext_number === selectedLocation.ext_number &&
      valueOriginLocation?.city === selectedLocation.city &&
      valueOriginLocation?.state === selectedLocation.state &&
      valueOriginLocation?.colony === selectedLocation.colony &&
      valueOriginLocation?.postal_code === selectedLocation.postal_code;

    let validate =
      locationOriginSelected.street_name === selectedLocation.street_name &&
      locationOriginSelected.ext_number === selectedLocation.ext_number &&
      locationOriginSelected.city === selectedLocation.city &&
      locationOriginSelected.state === selectedLocation.state &&
      locationOriginSelected.colony === selectedLocation.colony &&
      locationOriginSelected.postal_code === selectedLocation.postal_code;

    if (locationOriginSelected.isSelected) {
      if (valueOriginLocation === null) {
        if (!validate || selectedLocation.latitude === 0) {
          return await getLocationOrigin();
        }
      } else {
        if (!validateRecipient || selectedLocation.latitude === 0) {
          return await getLocationOrigin();
        }
      }
    } else {
      if (valueOriginLocation === null) {
        if (selectedLocation.latitude === 0) {
          return await getLocationOrigin();
        }
      } else {
        if (!validateRecipient || selectedLocation.latitude === 0) {
          return await getLocationOrigin();
        }
      }
    }

    return {
      latitude: selectedLocation.latitude,
      longitude: selectedLocation.longitude,
    };
  };

  const getLocationOrigin = async () => {
    let payloadLocation = {
      street: selectedLocation.street_name,
      street_number: selectedLocation.ext_number,
      city: selectedLocation.city,
      state: selectedLocation.state,
      colony: selectedLocation.colony,
      postal_code: selectedLocation.postal_code,
    };

    let location = {
      latitude: selectedLocation.latitude,
      longitude: selectedLocation.longitude,
    };

    await getLocation(payloadLocation)
      .then((res) => {
        if (
          res.data.status_Code === 200 &&
          res.data.status_Message === "Longitude y latitude exists"
        ) {
          setSelectedLocation((prevState) => ({
            ...prevState,
            latitude: res.data.latitude,
            longitude: res.data.longitude,
          }));

          location = {
            latitude: res.data.latitude,
            longitude: res.data.longitude,
          };
        } else if (res.data.status_Code === 401) {
          notification("La sesión ha caducado");
          logout();
        }
      })
      .catch((err) => {});

    return location;
  };

  const handleNext = async () => {
    await handleGetLocation();

    if (valueOriginLocation !== null) {
      let sameInfo =
        valueOriginLocation.street_name === selectedLocation.street_name &&
        valueOriginLocation.ext_number === selectedLocation.ext_number &&
        valueOriginLocation.city === selectedLocation.city &&
        valueOriginLocation.state === selectedLocation.state &&
        valueOriginLocation.colony === selectedLocation.colony &&
        valueOriginLocation.postal_code === selectedLocation.postal_code &&
        valueOriginLocation.int_number === selectedLocation.int_number &&
        valueOriginLocation.location_references ===
          selectedLocation.location_references &&
        valueOriginLocation.fullname === selectedLocation.fullname &&
        valueOriginLocation.telephone_number ===
          selectedLocation.telephone_number &&
        valueOriginLocation.latitude === selectedLocation.latitude &&
        valueOriginLocation.longitude === selectedLocation.longitude;

      if (!sameInfo) {
        setSelectedLocation((prevState) => ({
          ...prevState,
          id_location: "",
        }));
      } else {
        setSelectedLocation((prevState) => ({
          ...prevState,
          id_location: valueOriginLocation.id_location,
        }));
      }
    }

    handleClickNextStep();
  };

  const handleValidatePostalCode = (value) => {
    let payload = { postal_code: selectedLocation.postal_code };

    verifyPostalCode(payload)
      .then((res) => {
        if (
          res.data.status_Code === 200 &&
          res.data.status_Message === "postal code is validated"
        ) {
          value === "add"
            ? handleAddNewDirection(res.data.id_postal_code)
            : updateDirectionFuntion(res.data.id_postal_code);
        } else {
          setflagAdd(value === "add" ? true : false);
          setIdPostalCode(res.data.id_postal_code);
          setOpenDialog(true);
        }
      })
      .catch((err) => {
        setIdPostalCode("");
        notification("Ocurrió un error al guardar la información");
      });
  };

  const handleAddNewDirection = async (newIdPostalCode) => {
    setOpenModal(true);

    let location = await handleGetLocation();

    const payload = {
      business_location: {
        id_postal_code: newIdPostalCode,
        alias: selectedLocation.alias,
        state: selectedLocation.state,
        city: selectedLocation.city,
        colony: selectedLocation.colony,
        street: selectedLocation.street_name,
        ext_number: selectedLocation.ext_number,
        int_number: selectedLocation.int_number,
        references: selectedLocation.location_references,
        latitude: location.latitude,
        longitude: location.longitude,
        fullname: selectedLocation.fullname,
        telephone_number: selectedLocation.telephone_number,
      },
    };

    addNewDirection(payload)
      .then((res) => {
        if (
          res.data.status_Code === 201 &&
          res.data.status_Message === AUTH_MESSAGES.LOCATION_ADD
        ) {
          setSelectedLocation((prevState) => ({
            ...prevState,
            id_location: res.data.new_id_location,
            id_postal_code: newIdPostalCode,
          }));
          getInfoNegocio()
            .then((res) => {
              if (
                res.data.status_Code === 200 &&
                res.data.status_Message === AUTH_MESSAGES.INFO_COMPLETE
              ) {
                setOpenModal(false);
                const newBusinessLocation = res.data.business_Locations;
                dispatch(setBusinessLocationsInformation(newBusinessLocation));
                notification("La dirección se agrego correctamente", "success");
                setValueOriginLocation(selectedLocation);
                setValueOrigin(selectedLocation.alias);
              } else if (res.data.status_Code === 401) {
                setOpenModal(false);
                notification("La sesión ha caducado");
                logout();
              } else {
                setOpenModal(false);
                notification(
                  "Ocurrio un error al actualizar la información del perfil"
                );
              }
            })
            .catch((err) => {
              setOpenModal(false);
              notification(
                "Ocurrio un error al actualizar la información del perfil"
              );
            });
        } else if (
          res.data.status_Code === 200 &&
          res.data.status_Message === "alias repeats"
        ) {
          setOpenModal(false);
          notification(
            `Ya existe una dirección con el alias ${selectedLocation.alias}`
          );
        } else if (res.data.status_Code === 401) {
          setOpenModal(false);
          notification("La sesión ha caducado");
          logout();
        } else {
          setOpenModal(false);
          notification("Ocurrio un error al agregar dirección");
        }
      })
      .catch((err) => {
        setOpenModal(false);
        notification("Ocurrio un error al agregar dirección");
      });
  };

  const updateDirectionFuntion = async (newIdPostalCode) => {
    setOpenModal(true);
    let location = await handleGetLocation();

    const payloadUpdate = {
      business_location: {
        id_location: selectedLocation.id_location,
        id_postal_code: newIdPostalCode,
        alias: selectedLocation.alias,
        state: selectedLocation.state,
        city: selectedLocation.city,
        colony: selectedLocation.colony,
        street_name: selectedLocation.street_name,
        ext_number: selectedLocation.ext_number,
        int_number: selectedLocation.int_number,
        references: selectedLocation.location_references,
        latitude: location.latitude,
        longitude: location.longitude,
        fullname: selectedLocation.fullname,
        telephone_number: selectedLocation.telephone_number,
      },
    };

    updateDirection(payloadUpdate)
      .then((res) => {
        if (
          res.data.status_Code === 200 &&
          res.data.status_Message === AUTH_MESSAGES.LOCATION_UPDATE
        ) {
          notification("La dirección se actualizó correctamente", "success");
          getInfoNegocio()
            .then((res) => {
              if (
                res.data.status_Code === 200 &&
                res.data.status_Message === AUTH_MESSAGES.INFO_COMPLETE
              ) {
                const updateBusinessLocation = res.data.business_Locations;
                dispatch(
                  setBusinessLocationsInformation(updateBusinessLocation)
                );
                setOpenModal(false);
              } else if (res.data.status_Code === 401) {
                setOpenModal(false);
                notification("La sesión ha caducado");
                logout();
              } else {
                notification(
                  "Ocurrio un error al actualizar la información del perfil"
                );
                setOpenModal(false);
              }
            })
            .catch((err) => {
              setOpenModal(false);
              notification(
                "Ocurrio un error al actualizar la información del perfil"
              );
            });
        } else if (
          res.data.status_Code === 200 &&
          res.data.status_Message === "alias repeats"
        ) {
          setOpenModal(false);
          notification(
            `Ya existe una dirección con el alias ${selectedLocation.alias}`
          );
        } else if (res.data.status_Code === 401) {
          setOpenModal(false);
          notification("La sesión ha caducado");
          logout();
        } else {
          setOpenModal(false);
          notification("Ocurrio un error al actualizar la dirección");
        }
      })
      .catch((err) => {
        setOpenModal(false);
        notification("Ocurrio un error al actualizar la dirección");
      });
  };

  return (
    <Fragment>
      <Grid container className={classes.mainContainer}>
        <Grid item xs={12}>
          <Typography className={classes.container}>
            Selecciona la dirección de origen
          </Typography>
        </Grid>
        {/* Mostramos este drowpdown unicamente si hay más de una dirección */}
        {aliases.length > 0 && (
          <Grid item xs={12}>
            <FormControl className={classes.selectDirection}>
              <Select
                variant="outlined"
                onChange={(e) => {
                  handleAliasDropdownChange(e.target.value);
                }}
                IconComponent={ExpandMoreIcon}
                className={classes.styleSelect}
                value={valueOrigin}
              >
                <MenuItem value="NONE" className={classes.selectItem}>
                  Selecciona una dirección origen
                </MenuItem>
                {aliases.map((alias) => (
                  <MenuItem
                    key={alias}
                    value={alias}
                    className={classes.selectItem}
                  >
                    {alias}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
        )}
        {valueOrigin === "NONE" && (
          <Grid item xs={12} className={classes.mainFormContainer}>
            <FormControl className={classes.largeTextFieldAlias}>
              <Typography className={classes.inputDescription}>
                Alias (Solo llenar cuando se quiere guardar el domicilio)
              </Typography>
              <TextField
                variant="outlined"
                value={selectedLocation.alias}
                name="alias"
                onChange={handleChange}
                inputProps={{
                  className: classes.inputTextFile,
                }}
              />
            </FormControl>
          </Grid>
        )}
        <Grid
          item
          xs={12}
          sm={12}
          md={6}
          lg={6}
          className={classes.mainFormContainer}
        >
          <FormControl className={classes.largeTextField}>
            <Typography className={classes.inputDescription}>
              Nombre <strong style={{ color: "red" }}>*</strong>
            </Typography>
            <TextField
              variant="outlined"
              value={selectedLocation.fullname}
              name="fullname"
              onChange={handleChange}
              inputProps={{
                className: classes.inputTextFile,
                maxLength: 29,
              }}
            />
          </FormControl>
        </Grid>
        <Grid
          item
          xs={12}
          sm={12}
          md={6}
          lg={6}
          className={classes.mainFormContainer}
        >
          <FormControl className={classes.largeTextField}>
            <Typography className={classes.inputDescription}>
              Teléfono <strong style={{ color: "red" }}>*</strong>
            </Typography>
            <TextField
              variant="outlined"
              value={selectedLocation.telephone_number}
              error={
                !verifyPhoneOrigin && selectedLocation.telephone_number !== ""
              }
              helperText={
                !verifyPhoneOrigin && selectedLocation.telephone_number !== ""
                  ? "Ingresa un número de teléfono correcto"
                  : ""
              }
              name="telephone_number"
              onChange={handleChange}
              inputProps={{
                className: classes.inputTextFile,
                maxLength: 10,
              }}
            />
          </FormControl>
        </Grid>
        <Grid
          item
          xs={12}
          sm={12}
          md={6}
          lg={6}
          className={classes.mainFormContainer}
        >
          <FormControl className={classes.largeTextField}>
            <Typography className={classes.inputDescription}>
              Colonia <strong style={{ color: "red" }}>*</strong>
            </Typography>
            <TextField
              variant="outlined"
              value={selectedLocation.colony}
              name="colony"
              onChange={handleChange}
              inputProps={{
                className: classes.inputTextFile,
              }}
            />
          </FormControl>
        </Grid>
        <Grid
          item
          xs={12}
          sm={12}
          md={6}
          lg={6}
          className={classes.mainFormContainer}
        >
          <FormControl className={classes.largeTextField}>
            <Typography className={classes.inputDescription}>
              Calle <strong style={{ color: "red" }}>*</strong>
            </Typography>
            <TextField
              variant="outlined"
              value={selectedLocation.street_name}
              name="street_name"
              onChange={handleChange}
              inputProps={{
                className: classes.inputTextFile,
              }}
            />
          </FormControl>
        </Grid>
        <Grid
          item
          xs={12}
          sm={12}
          md={4}
          lg={4}
          className={classes.mainFormContainer}
        >
          <FormControl className={classes.smallTextField}>
            <Typography className={classes.inputDescription}>
              Código Postal <strong style={{ color: "red" }}>*</strong>
            </Typography>
            <TextField
              variant="outlined"
              value={selectedLocation.postal_code}
              name="postal_code"
              onChange={handleChange}
              error={!verifyCodeOrigin && selectedLocation.postal_code !== ""}
              helperText={
                !verifyCodeOrigin &&
                selectedLocation.postal_code !== "" &&
                "Ingresa un código postal válido"
              }
              inputProps={{
                className: classes.inputTextFile,
                maxLength: 5,
              }}
            />
          </FormControl>
        </Grid>
        <Grid
          item
          xs={12}
          sm={12}
          md={4}
          lg={4}
          className={classes.mainFormContainer}
        >
          <FormControl className={classes.smallTextField}>
            <Typography className={classes.inputDescription}>
              Número Externo <strong style={{ color: "red" }}>*</strong>
            </Typography>
            <TextField
              variant="outlined"
              value={selectedLocation.ext_number}
              name="ext_number"
              onChange={handleChange}
              inputProps={{
                className: classes.inputTextFile,
                maxLength: 5,
              }}
            />
          </FormControl>
        </Grid>
        <Grid
          item
          xs={12}
          sm={12}
          md={4}
          lg={4}
          className={classes.mainFormContainer}
        >
          <FormControl className={classes.smallTextField}>
            <Typography className={classes.inputDescription}>
              Número Interno
            </Typography>
            <TextField
              variant="outlined"
              value={selectedLocation.int_number}
              name="int_number"
              onChange={handleChange}
              inputProps={{
                className: classes.inputTextFile,
                maxLength: 5,
              }}
            />
          </FormControl>
        </Grid>
        <Grid
          item
          xs={12}
          sm={12}
          md={6}
          lg={6}
          className={classes.mainFormContainer}
        >
          <FormControl className={classes.mediumTextField}>
            <Typography className={classes.inputDescription}>
              Ciudad <strong style={{ color: "red" }}>*</strong>
            </Typography>
            <TextField
              variant="outlined"
              value={selectedLocation.city}
              name="city"
              onChange={handleChange}
              inputProps={{
                className: classes.inputTextFile,
              }}
            />
          </FormControl>
        </Grid>
        <Grid
          item
          xs={12}
          sm={12}
          md={6}
          lg={6}
          className={classes.mainFormContainer}
        >
          <FormControl className={classes.largeTextField}>
            <Typography className={classes.inputDescription}>
              Estado <strong style={{ color: "red" }}>*</strong>
            </Typography>
            <TextField
              variant="outlined"
              value={selectedLocation.state}
              name="state"
              onChange={handleChange}
              inputProps={{
                className: classes.inputTextFile,
              }}
            />
          </FormControl>
        </Grid>
        <Grid
          item
          xs={12}
          sm={12}
          md={12}
          className={classes.mainFormContainer}
        >
          <FormControl className={classes.largeTextField}>
            <Typography className={classes.inputDescription}>
              Referencias del domiclio
            </Typography>
            <TextField
              variant="outlined"
              multiline
              value={selectedLocation.location_references}
              name="location_references"
              onChange={handleChange}
              className={classes.textFieldMultiline}
              inputProps={{
                className: classes.inputTextFieldMultiline,
                maxLength: 20,
              }}
            />
          </FormControl>
        </Grid>
        <Grid
          item
          xs={12}
          sm={12}
          md={12}
          className={classes.mainFormContainer}
        >
          {selectedLocation.id_location === "" ? (
            <Button
              onClick={() => handleValidatePostalCode("add")}
              className={classes.buttonAddDirection}
              disabled={disableButtton || selectedLocation.alias === ""}
            >
              Guardar dirección
            </Button>
          ) : (
            <Button
              onClick={() => {
                if (
                  selectedLocation.postal_code !==
                  valueOriginLocation.postal_code
                ) {
                  handleValidatePostalCode("update");
                } else {
                  updateDirectionFuntion(selectedLocation.id_postal_code);
                }
              }}
              classN
              className={classes.buttonAddDirection}
              disabled={disableButtton}
            >
              Actualizar
            </Button>
          )}
        </Grid>
        <Grid
          item
          xs={12}
          sm={12}
          md={12}
          className={classes.mainFormContainer}
        >
          <FormBottomButtons
            disableNext={disableButtton}
            handleNext={handleNext}
          />
        </Grid>
      </Grid>
      <Dialog
        open={openDialog}
        onClose={handleCloseDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">{"Nota"}</DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            El código postal agregado por el momento no cuenta con servicio de
            recolección de la paquetería Liber, de igual forma podrá utilizar la
            plataforma para generar generar sus guías con las diferentes
            paqueterías que tenemos, entre ellas estan: (Liber, Estafeta, Fedex,
            J&T, entre otras). Una vez que el administrados agregue su código
            postal a la las zonas de cobertura podrá tener el servicio de
            recolección.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button
            variant="contained"
            className={classes.backButton}
            onClick={handleCloseDialog}
          >
            Cerrar
          </Button>
          <Button
            variant="contained"
            className={classes.continue}
            onClick={() => {
              setOpenDialog(false);
              flagAdd
                ? handleAddNewDirection(idPostalCode)
                : updateDirectionFuntion(idPostalCode);
            }}
            autoFocus
          >
            Continuar
          </Button>
        </DialogActions>
      </Dialog>
      <Loader showLoader={openModal} text={"Cargando..."} />
    </Fragment>
  );
};

export default OriginInformation;
