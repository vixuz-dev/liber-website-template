import {
  FormControl,
  Grid,
  MenuItem,
  Select,
  TextField,
  Typography,
  Button,
} from "@material-ui/core";
import React, { Fragment, useEffect, useState } from "react";
import TabOriginAddressStyles from "./TabOriginAddressStyles";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import { useDispatch, useSelector } from "react-redux";
import {
  selectBusinessLocations,
  setBusinessLocationsInformation,
} from "../../../../store/reducers/business/BusinessInformationSlice";
import {
  addNewDirection,
  getInfoNegocio,
  getLocation,
  updateDirection,
  verifyPostalCode,
} from "../../../../api/massDeliveryApi";
import ErrorsModal from "./ErrorModal";
import useLogout from "../../../../hooks/useLogout";
import Loader from "../../../Loader";
import { notification } from "../../../../utils/notification";
import { AUTH_MESSAGES } from "../../../../constants/messages";

const TabOriginAddress = (props) => {
  const {
    handleTabs,
    handleTabAddress,
    setSelectedLocation,
    selectedLocation,
    disableTabsAddress,
    enableDirty,
    setError,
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

  const classes = TabOriginAddressStyles();
  const businessLocations = useSelector(selectBusinessLocations);

  const [openModal, setOpenModal] = useState(false);

  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState(false);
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
        enableDirty();
        disableTabsAddress();
        setError(true);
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

  const validatePostalCode = (value) => {
    let payload = { postal_code: selectedLocation.postal_code };

    verifyPostalCode(payload)
      .then((res) => {
        if (
          res.data.status_Code === 200 &&
          res.data.status_Message === "postal code is validated"
        ) {
          setSelectedLocation((prevState) => ({
            ...prevState,
            zoneName: res.data.zone_name,
            id_postal_code: res.data.id_postal_code,
          }));

          if (value === "next") {
            if (valueOriginLocation !== null) {
              let sameInfo =
                valueOriginLocation.street_name ===
                  selectedLocation.street_name &&
                valueOriginLocation.ext_number ===
                  selectedLocation.ext_number &&
                valueOriginLocation.city === selectedLocation.city &&
                valueOriginLocation.state === selectedLocation.state &&
                valueOriginLocation.colony === selectedLocation.colony &&
                valueOriginLocation.postal_code ===
                  selectedLocation.postal_code &&
                valueOriginLocation.int_number ===
                  selectedLocation.int_number &&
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
            handleClick();
          } else {
            value === "add"
              ? handleAddNewDirection(res.data.id_postal_code)
              : updateDirectionFuntion(res.data.id_postal_code);
          }
        } else {
          setMessage(
            "Por el momento el código postal para la dirección no se encuentra dentro de nuestras zonas con servicio, por lo que deberá agregar otra dirección para seguir con el proceso."
          );
          setOpen(true);
          setSelectedLocation((prevState) => ({
            ...prevState,
            zoneName: "",
            id_postal_code: "",
          }));
        }
      })
      .catch((err) => {
        setMessage(
          "Por el momento el código postal para la dirección no se encuentra dentro de nuestras zonas con servicio, por lo que deberá agregar otra dirección para seguir con el proceso."
        );
        setOpen(true);
        setSelectedLocation((prevState) => ({
          ...prevState,
          zoneName: "",
          id_postal_code: "",
        }));
      });
  };

  const handleClose = () => {
    setOpen(false);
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
        zoneName: "",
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
    disableTabsAddress();
    setError(true);
  };

  const handleClick = () => {
    handleTabs("", 1);
    handleTabAddress();
    enableDirty();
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
          notification("Ocurrio un error al guardar dirección");
        }
      })
      .catch((err) => {
        setOpenModal(false);
        notification("Ocurrio un error al guardar dirección");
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

  const handleNext = async () => {
    await handleGetLocation();

    validatePostalCode("next");
  };

  return (
    <Fragment>
      <Grid container className={classes.mainContainer}>
        <Grid item xs={12}>
          <Typography className={classes.container}>
            Selecciona la dirección de origen
          </Typography>
        </Grid>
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
          sm={6}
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
          sm={6}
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
          sm={4}
          md={4}
          lg={4}
          className={classes.mainFormContainer}
        >
          <FormControl className={classes.smallTextField}>
            <Typography className={classes.inputDescription}>
              Núm. Externo <strong style={{ color: "red" }}>*</strong>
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
          sm={4}
          md={4}
          lg={4}
          className={classes.mainFormContainer}
        >
          <FormControl className={classes.smallTextField}>
            <Typography className={classes.inputDescription}>
              Núm. Interno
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
          sm={6}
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
          sm={6}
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
              className={classes.textFieldMultiline}
              name="location_references"
              onChange={handleChange}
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
              onClick={() => validatePostalCode("add")}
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
                  validatePostalCode("update");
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
        <Button
          variant="outlined"
          className={classes.button}
          onClick={handleNext}
          disabled={disableButtton}
        >
          Continuar
        </Button>
      </Grid>
      <ErrorsModal open={open} message={message} handleClose={handleClose} />
      <Loader showLoader={openModal} text={"Cargando..."} />
    </Fragment>
  );
};

export default TabOriginAddress;
