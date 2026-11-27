import {
} from "../reducers/constants/personaConstants";

import getPersona from "../actions/personaActions.js";
import axios from "axios";

export const getPersona = (idPersona) => async (dispatch) => {
  try {
    dispatch({ type: PERSONA_REQUEST });

    const config = {
      headers: {
        "Content-type": "application/json",
      },
    };

    const { data } = await axios.post(
      `http://localhost:5000/persona/`,
      { idPersona },
      config
    );

    dispatch({ type: PERSONA_SUCCESS, payload: data });

    localStorage.setItem("personaInfo", JSON.stringify(data));
  } catch (error) {
    dispatch({
      type: PERSONA_FAIL,
      payload:
        "Persona no encontrada",
    });
  }
};