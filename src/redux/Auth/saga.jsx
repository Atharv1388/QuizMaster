import { call, put, takeLatest } from "redux-saga/effects";
import {
  REGISTER_REQUEST_ADMIN,
  LOGIN_REQUEST_ADMIN,
} from "./actionTypes";

import {
  registerSuccessAdmin,
  registerFailureAdmin,
  loginSuccessAdmin,
  loginFailureAdmin,
} from "./action";

import { registerUser, loginUser } from "../../api/serverApi";

function* registerSaga(action) {
  try {
    const { email, password } = action.payload;

    const data = yield call(registerUser, email, password);

    yield put(registerSuccessAdmin(data));
  } catch (error) {
    yield put(registerFailureAdmin(error?.response || error?.message || "Registration failed"));
  }
}

function* loginSaga(action) {
  try {
    const { email, password } = action.payload;

    const data = yield call(loginUser, email, password);

    if (data?.token) {
      localStorage.setItem("authToken", data.token);
      localStorage.setItem("authRole", "admin");
    }

    yield put(loginSuccessAdmin({ token: data?.token }));
  } catch (error) {
    yield put(loginFailureAdmin(error?.response || error?.message || "Login failed"));
  }
}

export function* watchLogin() {
  yield takeLatest(REGISTER_REQUEST_ADMIN, registerSaga);
  yield takeLatest(LOGIN_REQUEST_ADMIN, loginSaga);
}

