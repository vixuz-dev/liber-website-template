import axios from "axios";
const { REACT_APP_LIBER_API_URL } = process.env;

export const calculateDistance = (payload) => {
  const request = {
    method: "POST",
    url: `${REACT_APP_LIBER_API_URL}/zones/calculate-distance-postal-codes`,
    data: payload,
    body: JSON.stringify(payload),
    headers: {
      "content-type": "application/json",
    }
  };

  return axios(request);
};
