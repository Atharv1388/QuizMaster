import { all } from "redux-saga/effects";
import { watchLogin } from "./Auth/saga";
import { watchQuiz } from "./Quiz/saga";

export default function* rootSaga() {
  yield all([watchLogin(), watchQuiz()]);
}

