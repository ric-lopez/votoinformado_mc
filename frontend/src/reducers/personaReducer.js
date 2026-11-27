import {
    USER_LOGIN_FAIL,
    USER_LOGIN_REQUEST,
    USER_LOGIN_SUCCESS,
    USER_LOGOUT,
  } from "./constants/userConstants";
  
  export const personaReducer = (state = {}, action) => {
    switch (action.type) {
      case PERSONA_REQUEST:
        return { loading: true };
      case PERSONA_SUCCESS:
        return { loading: false, personaInfo: action.payload };
      case PERSONA_FAIL:
        return { loading: false, error: action.payload };
      case PERSONA_LOGOUT:
        return {};
      default:
        return state;
    }
  };
  