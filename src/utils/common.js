const CryptoJS = require("crypto-js");
const { REACT_APP_ENCRYPT_KEY } = process.env;
export const encryptPassword = (password) => {
  const ctObj = CryptoJS.AES.encrypt(password, REACT_APP_ENCRYPT_KEY);
  const ctStr = ctObj.toString();
  return ctStr;
};
