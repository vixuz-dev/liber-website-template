import axios from "axios";
import { getCookie } from "../utils/sessionCookie";
const { REACT_APP_LIBER_API_URL } = process.env;

export const getThirdOrders = (payload) => {
  const request = {
    method: "POST",
    url: `${REACT_APP_LIBER_API_URL}/autopaquete/get-shippings`,
    data: payload,
    headers: {
      "content-type": "application/json",
      auth_Token: getCookie("accessToken"),
    },
  };

  return axios(request);
};

export const getGuidesDHLStatus = (trackingId) => {
  let payload = {
    trackingNumber: trackingId,
    only_last_event: true,
  };

  const request = {
    method: "POST",
    data: payload,
    url: `${REACT_APP_LIBER_API_URL}/shipping-guide-providers/dhl/tracking`,
    headers: {
      "content-type": "application/json",
    },
  };

  return axios(request);
};
