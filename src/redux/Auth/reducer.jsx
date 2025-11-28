import {
    REGISTER_REQUEST_ADMIN,
    REGISTER_SUCCESS_ADMIN,
    REGISTER_FAILURE_ADMIN,
    LOGIN_REQUEST_ADMIN,
    LOGIN_SUCCESS_ADMIN,
    LOGIN_FAILURE_ADMIN,
    LOGOUT,
  } from "./actionTypes";
  
  const initialState = {
    admin: {
      loading: false,
      user: null,
      error: null,
    },
  };
  
  export const loginReducer = (state = initialState, action) => {
    switch (action.type) {
      case REGISTER_REQUEST_ADMIN:
        return { ...state, admin: { loading: true, user: null, error: null } };
  
      case REGISTER_SUCCESS_ADMIN:
        return { ...state, admin: { loading: false, user: action.payload, error: null } };
  
      case REGISTER_FAILURE_ADMIN:
        return { ...state, admin: { loading: false, user: null, error: action.payload } };
  
      case LOGIN_REQUEST_ADMIN:
        return { ...state, admin: { loading: true, user: null, error: null } };
  
      case LOGIN_SUCCESS_ADMIN:
        return { ...state, admin: { loading: false, user: action.payload, error: null } };
  
      case LOGIN_FAILURE_ADMIN:
        return { ...state, admin: { loading: false, user: null, error: action.payload } };
  
      case LOGOUT:
        return {
          admin: { loading: false, user: null, error: null },
        };
  
      default:
        return state;
    }
  };
  
  