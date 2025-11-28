import { combineReducers } from "redux";
import { loginReducer } from "./Auth/reducer";
import quizReducer from "./Quiz/reducer";

export const rootReducer = combineReducers({
  login: loginReducer,
  quiz: quizReducer,
});

