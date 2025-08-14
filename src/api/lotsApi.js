import axios from "axios";
import { getCookie } from "../utils/sessionCookie";
const { REACT_APP_LIBER_API_URL } = process.env;

export const getLots = () => {
  const request = {
    method: "GET",
    url: `${REACT_APP_LIBER_API_URL}/batchs/get-pending-batches`,
    headers: {
      "content-type": "application/json",
      auth_Token: getCookie("accessToken"),
    },
  };

  return axios(request);
};
