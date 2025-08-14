import axios from "axios";
import { getCookie } from "../utils/sessionCookie";
const { REACT_APP_LIBER_API_URL } = process.env;

export const changePreferences = (payload) => {
  const request = {
    method: "POST",
    data: payload,
    url: `${REACT_APP_LIBER_API_URL}/business/update-preferences`,
    headers: {
      "content-type": "application/json",
      auth_Token: getCookie("accessToken"),
    },
  };

  return axios(request);
};

export const changeNotificationsPreferences = (payload) => {
  const request = {
    method: "POST",
    data: payload,
    url: `${REACT_APP_LIBER_API_URL}/business/update-whatsapp-notification-preferences`,
    headers: {
      "content-type": "application/json",
      auth_Token: getCookie("accessToken"),
    },
  };

  return axios(request);
};
