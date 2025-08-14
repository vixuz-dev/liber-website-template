import { Box, Grid, Typography } from "@material-ui/core";
import React, { Fragment, useEffect, useState } from "react";
import FeeChooseStyles from "./FeeChooseStyles";
import FormBottomButtons from "../FormBottomButtons";
import CardAutopaquete from "../../../components/sharedComponents/CardAutopaquete";
import {
  getRates,
  validateLiber,
  getRatesAPIDHL,
} from "../../../api/guidesFormApi";
import { notification } from "../../../utils/notification";
import { Skeleton } from "@material-ui/lab";
import NotRows from "../../../assets/img/orders/no-results.png";
import useLogout from "../../../hooks/useLogout";

const FeeChoose = (props) => {
  const {
    handleClickBackStep,
    handleClickNextStep,
    selectedLocation,
    recipient_info,
    setFeeChoose,
    setRates,
    rates,
    setSelected,
    selected,
    postalCodeSelected,
    setPostalCodeSelected,
    setToCollect,
    setAmountReceivable,
    setAmountCorrect,
    packageInformation,
    setPostalCodeOriginSelected,
    postalCodeOriginSelected,
    setPackageSelected,
    packageSelected,
    verifyLiber,
  } = props;
  const classes = FeeChooseStyles();
  const [logout] = useLogout();

  const [loader, setLoader] = useState(false);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, []);

  useEffect(() => {
    async function getAllRates() {
      if (
        postalCodeSelected !== recipient_info.postal_code ||
        postalCodeOriginSelected !== selectedLocation.postal_code ||
        packageSelected.long_product !== packageInformation.long_product ||
        packageSelected.broad_product !== packageInformation.broad_product ||
        packageSelected.high_product !== packageInformation.high_product ||
        packageSelected.weigth_product !== packageInformation.weigth_product
      ) {
        setLoader(true);
        setSelected("");

        setPackageSelected({
          long_product: packageInformation.long_product,
          broad_product: packageInformation.broad_product,
          high_product: packageInformation.high_product,
          weigth_product: packageInformation.weigth_product,
        });

        setPostalCodeSelected(recipient_info.postal_code);
        setPostalCodeOriginSelected(selectedLocation.postal_code);

        let extra_weight = 0,
          extra_weight_cost = 0,
          inter_zone_cost = 0,
          is_option_express = false,
          is_option_liber = false;

        if (verifyLiber) {
          let payloadValidatedLiber = {
            postal_code_origin: selectedLocation.postal_code,
            postal_code_destiny: recipient_info.postal_code,
            package_weight:
              packageInformation.weigth_product >
              packageInformation.volumetric_weigth
                ? packageInformation.weigth_product
                : packageInformation.volumetric_weigth,
          };

          await validateLiber(payloadValidatedLiber)
            .then((res) => {
              if (
                res.data.status_Code === 200 &&
                res.data.status_Message === "reachable postal codes"
              ) {
                extra_weight = res.data.extra_weight;
                extra_weight_cost = res.data.extra_weight_cost;
                inter_zone_cost = res.data.inter_zone_cost;
                is_option_express = res.data.is_option_express;
                is_option_liber = res.data.is_option_liber;
              } else if (res.data.status_Code === 401) {
                notification(res.data.status_Message);
                logout();
              } else {
                extra_weight = 0;
                extra_weight_cost = 0;
                inter_zone_cost = 0;
                is_option_express = false;
                is_option_liber = false;
              }
            })
            .catch((err) => {
              extra_weight = 0;
              extra_weight_cost = 0;
              inter_zone_cost = 0;
              is_option_express = false;
              is_option_liber = false;
            });
        }

        let guidesOptions = [];

        let payload = {
          postal_code_origin: selectedLocation.postal_code,
          postal_code_destiny: recipient_info.postal_code,
          is_option_liber: is_option_liber,
          is_option_express: is_option_express,
          inter_zone_cost: inter_zone_cost,
          extra_weight: extra_weight,
          extra_weight_cost: extra_weight_cost,
          info_package: {
            package_height: packageInformation.high_product,
            package_width: packageInformation.broad_product,
            package_depth: packageInformation.long_product,
            package_weight: packageInformation.weigth_product,
            package_value: 0,
          },
        };

        await getRates(payload)
          .then((res) => {
            if (
              res.data.status_Code === 200 &&
              res.data.status_Message === "there are rates"
            ) {
              guidesOptions.push(...res.data.rates_list);

              setFeeChoose((prevState) => ({
                ...prevState,
                idPostalCode: res.data.id_postal_code_destiny,
                idPostalCodeOrigin: res.data.id_postal_code_origin,
              }));
            } else {
              setRates([]);
            }
          })
          .catch((err) => {
            setRates([]);
            setPostalCodeSelected("");
          });

        //Obtener opcions API DHL
        const payloadDHL = {
          shipper: {
            postal_code_origin: selectedLocation.postal_code,
            cityName: selectedLocation.city,
            addressLine1: `${selectedLocation.street_name} ${selectedLocation.ext_number}`,
          },
          receiver: {
            postal_code_destiny: recipient_info.postal_code.toString(),
            cityName: recipient_info.city,
            addressLine1: `${recipient_info.street_name} ${recipient_info.ext_number}`,
          },
          info_package: {
            weight: packageInformation.weigth_product,
            length: packageInformation.long_product,
            width: packageInformation.broad_product,
            height: packageInformation.high_product,
          },
        };

        await getRatesAPIDHL(payloadDHL).then((res) => {
          if (res.data.statusCode === 200) {
            let guidesDHL = [];

            res.data.rate_list.forEach((element) => {
              guidesDHL.push({
                ...element,
                service_img:
                  "https://assets-liber.s3.us-east-1.amazonaws.com/images/DHL+images.png",
              });
            });

            guidesOptions.push(...guidesDHL);

            if (res.data.rate_list.length > 0)
              setFeeChoose((prevState) => ({
                ...prevState,
                idPostalCode: res.data.id_postal_code_destiny,
                idPostalCodeOrigin: res.data.id_postal_code_origin,
              }));
          }
        });

        const otherOption = guidesOptions.filter(
          (p) => p.shipping_company !== "LIBER"
        );

        const liberOption = guidesOptions.filter(
          (p) => p.shipping_company === "LIBER"
        );

        const joinOptions = [
          ...liberOption,
          ...otherOption.sort((a, b) =>
            a.shipping_company.localeCompare(b.shipping_company)
          ),
        ];

        setRates(joinOptions);
        setLoader(false);
      }
    }

    getAllRates();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleClick = (value) => {
    const {
      shipping_code,
      shipping_services,
      subtotal_rate,
      total_rate,
      shipping_company,
      extra_weight,
      extra_weight_cost,
      inter_zone_cost,
      guide_cost,
      percent,
      discount,
      provider,
      product_code,
      local_product_code,
    } = value;

    setSelected(shipping_code);

    setFeeChoose((prevState) => ({
      ...prevState,
      tipo_envio:
        shipping_company === "LIBER"
          ? shipping_services.toLowerCase()
          : shipping_code,
      subtotal: subtotal_rate,
      total: total_rate,
      company: provider,
      extra_weight: extra_weight,
      extra_weight_cost: extra_weight_cost,
      inter_zone_cost: inter_zone_cost,
      guide_cost: guide_cost,
      percentaje_discount: percent,
      discount: discount,
      productCode: product_code,
      localProductCode: local_product_code,
    }));

    setToCollect("NONE");
    setAmountReceivable(0);
    setAmountCorrect(false);
  };

  return (
    <Fragment>
      {!loader && (
        <Box className={classes.contentButtons}>
          <FormBottomButtons
            disableNext={selected !== "" ? false : true}
            handleNext={rates.length > 0 ? handleClickNextStep : undefined}
            handleBack={handleClickBackStep}
          />
        </Box>
      )}
      <Box>
        {loader ? (
          <Skeleton animation="wave" className={classes.skeleton} />
        ) : rates.length > 0 ? (
          <Fragment>
            <Typography className={classes.headerTitle}>
              Selecciona la paquetería para el envío de tu paquete{" "}
            </Typography>
            <Grid container className={classes.container}>
              {rates.map((value, indice) => {
                return (
                  <CardAutopaquete
                    key={indice}
                    indice={indice}
                    company={value.shipping_company}
                    service={
                      value.provider === "AUTOPAQUETE" ||
                      value.provider === "LIBER"
                        ? value.shipping_code
                            .substring(
                              value.shipping_company.length + 1,
                              value.shipping_code.length
                            )
                            .replaceAll("-", " ")
                            .replaceAll("_", " ")
                        : value.shipping_code.replaceAll("DOMESTIC ", "")
                    }
                    deliveryDay={value.delivery_days}
                    total={value.total_rate}
                    isLiber={value.shipping_company === "LIBER" ? true : false}
                    url={value.service_img}
                    isSelected={selected === value.shipping_code ? true : false}
                    handleClick={() => handleClick(value)}
                    extra_weight={value.extra_weight}
                    extra_weight_cost={value.extra_weight_cost}
                    inter_zone_cost={value.inter_zone_cost}
                    guide_cost={value.guide_cost}
                    textButton={"Seleccionar"}
                    showDetails={value.show_details}
                    discount={value.discount}
                    previousTotal={value.visual_total_rate}
                    visualGuideCost={value.visual_guide_cost}
                    visualExtraWeightCost={value.visual_extra_weight_cost}
                    visualInterZoneCost={value.visual_inter_zone_cost}
                    provider={value.provider}
                  />
                );
              })}
            </Grid>
          </Fragment>
        ) : (
          <Box className={classes.containerNoRecords}>
            <img
              src={NotRows}
              alt="Sin registros"
              className={classes.imageNoRecords}
            />
            <Typography className={classes.textNoRecords}>
              No se encontraron tarifas disponibles.
            </Typography>
          </Box>
        )}
      </Box>
    </Fragment>
  );
};

export default FeeChoose;
