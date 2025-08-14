import axios from "axios";
import { getCookie } from "../utils/sessionCookie";
const { REACT_APP_LIBER_API_URL } = process.env;

export const addExcel = (payload) => {
  const request = {
    method: "POST",
    data: payload,
    url: `${REACT_APP_LIBER_API_URL}/extras/upload-excel-file`,
    headers: {
      "content-type": "application/json",
      auth_Token: getCookie("accessToken"),
    },
  };

  return axios(request);
};

export const addGuide = (payload) => {
  const request = {
    method: "POST",
    data: payload,
    url: `${REACT_APP_LIBER_API_URL}/guides/create-guides`,
    headers: {
      "content-type": "application/json",
      auth_Token: getCookie("accessToken"),
    },
  };

  return axios(request);
};

export const verifyPostalCode = (payload) => {
  const request = {
    method: "POST",
    url: `${REACT_APP_LIBER_API_URL}/zones/check-existence-postal-code`,
    data: payload,
    body: JSON.stringify(payload),
    headers: {
      "content-type": "application/json",
      auth_Token: getCookie("accessToken"),
    },
  };

  return axios(request);
};

export const getLocation = (payload) => {
  const request = {
    method: "POST",
    url: `${REACT_APP_LIBER_API_URL}/delivery_man/get-latitude-longitude`,
    data: payload,
    body: JSON.stringify(payload),
    headers: {
      "content-type": "application/json",
      auth_Token: getCookie("accessToken"),
    },
  };

  return axios(request);
};

export const addNewDirection = (payload) => {
  const request = {
    method: "POST",
    url: `${REACT_APP_LIBER_API_URL}/business/add-location`,
    data: payload,
    body: JSON.stringify(payload),
    headers: {
      "content-type": "application/json",
      auth_Token: getCookie("accessToken"),
    },
  };
  return axios(request);
};

export const getInfoNegocio = () => {
  const request = {
    method: "GET",
    url: `${REACT_APP_LIBER_API_URL}/business/get-complete-info`,
    headers: {
      "content-type": "application/json",
      auth_Token: getCookie("accessToken"),
    },
  };

  return axios(request);
};

export const updateDirection = (payload) => {
  const request = {
    method: "POST",
    url: `${REACT_APP_LIBER_API_URL}/business/update-location`,
    data: payload,
    body: JSON.stringify(payload),
    headers: {
      "content-type": "application/json",
      auth_Token: getCookie("accessToken"),
    },
  };
  return axios(request);
};
