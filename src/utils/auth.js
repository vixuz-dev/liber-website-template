import CryptoJS from "crypto-js";
const { REACT_APP_ENCRYPT_KEY } = process.env;

export const encryptPassword = (pwd) => {
  let newPassword = CryptoJS.SHA512(pwd, REACT_APP_ENCRYPT_KEY).toString();
  return newPassword;
};
