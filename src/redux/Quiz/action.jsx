import {
  QUIZ_PUBLISH_REQUEST,
  QUIZ_PUBLISH_SUCCESS,
  QUIZ_PUBLISH_FAILURE,
  QUIZ_FETCH_REQUEST,
  QUIZ_FETCH_SUCCESS,
  QUIZ_FETCH_FAILURE,
} from "./actionTypes";

export const publishQuizRequest = (data) => ({
  type: QUIZ_PUBLISH_REQUEST,
  payload: data,
});

export const publishQuizSuccess = (data) => ({
  type: QUIZ_PUBLISH_SUCCESS,
  payload: data,
});

export const publishQuizFailure = (error) => ({
  type: QUIZ_PUBLISH_FAILURE,
  payload: error,
});

export const fetchQuizzesRequest = (language) => ({
  type: QUIZ_FETCH_REQUEST,
  payload: { language },
});

export const fetchQuizzesSuccess = (data) => ({
  type: QUIZ_FETCH_SUCCESS,
  payload: data,
});

export const fetchQuizzesFailure = (error) => ({
  type: QUIZ_FETCH_FAILURE,
  payload: error,
});

