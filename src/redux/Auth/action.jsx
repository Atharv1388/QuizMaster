import {
    REGISTER_REQUEST_ADMIN,
    REGISTER_SUCCESS_ADMIN,
    REGISTER_FAILURE_ADMIN,
    LOGIN_REQUEST_ADMIN,
    LOGIN_SUCCESS_ADMIN,
    LOGIN_FAILURE_ADMIN,
    LOGOUT,
  } from "./actionTypes";
  
  export const registerRequestAdmin = (data) => ({
    type: REGISTER_REQUEST_ADMIN,
    payload: data,
  });
  
  export const registerSuccessAdmin = (user) => ({
    type: REGISTER_SUCCESS_ADMIN,
    payload: user,
  });
  
  export const registerFailureAdmin = (error) => ({
    type: REGISTER_FAILURE_ADMIN,
    payload: error,
  });
  
  export const loginRequestAdmin = (data) => ({
    type: LOGIN_REQUEST_ADMIN,
    payload: data,
  });
  
  export const loginSuccessAdmin = (user) => ({
    type: LOGIN_SUCCESS_ADMIN,
    payload: user,
  });
  
  export const loginFailureAdmin = (error) => ({
    type: LOGIN_FAILURE_ADMIN,
    payload: error,
  });
  
  export const logout = () => ({
    type: LOGOUT,
  });
  
  