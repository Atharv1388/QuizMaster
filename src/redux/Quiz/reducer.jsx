import {
    QUIZ_PUBLISH_REQUEST,
    QUIZ_PUBLISH_SUCCESS,
    QUIZ_PUBLISH_FAILURE,
    QUIZ_FETCH_REQUEST,
    QUIZ_FETCH_SUCCESS,
    QUIZ_FETCH_FAILURE,
  } from "./actionTypes";
  
  const initialState = {
    loading: false,
    quiz: null,
    error: null,
    list: [],
  };
  
  const QuizReducer = (state = initialState, action) => {
    switch (action.type) {
      case QUIZ_PUBLISH_REQUEST:
        return { ...state, loading: true };
  
      case QUIZ_PUBLISH_SUCCESS:
        return { ...state, loading: false, quiz: action.payload };
  
      case QUIZ_PUBLISH_FAILURE:
        return { ...state, loading: false, error: action.payload };
  
      case QUIZ_FETCH_REQUEST:
        return { ...state, loading: true, error: null };
  
      case QUIZ_FETCH_SUCCESS:
        return { ...state, loading: false, list: action.payload ?? [] };
  
      case QUIZ_FETCH_FAILURE:
        return { ...state, loading: false, error: action.payload };
  
      default:
        return state;
    }
  };
  
  export default QuizReducer;
  
  