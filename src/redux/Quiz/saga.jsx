import { call, put, takeLatest } from "redux-saga/effects";
import { publishQuiz, getQuizzesByLanguage } from "../../api/serverApi";
import { QUIZ_PUBLISH_REQUEST, QUIZ_FETCH_REQUEST } from "./actionTypes";
import { publishQuizSuccess, publishQuizFailure, publishQuizRequest, fetchQuizzesRequest, fetchQuizzesSuccess, fetchQuizzesFailure } from "./action";
import { isAxiosError } from "axios";

function* publishQuizSaga(action) {
  try {
    const data = yield call(publishQuiz, action.payload);
    yield put(publishQuizSuccess(data));
  } catch (error) {
    let message = "Quiz publish failed";
    if (isAxiosError(error)) {
      message = error.response?.data?.message ?? error.message ?? message;
    } else if (error instanceof Error) {
      message = error.message;
    }
    yield put(publishQuizFailure(message));
  }
}

function normalizeQuestions(language, data) {
  const payload = data?.quiz?.questions || data?.quizzes?.[0]?.questions || data?.questions || data?.quizzes || data || [];
  return (payload || []).map((q, idx) => ({
    id: q?._id ?? `${language}-srv-${idx}`,
    text: q?.text ?? q?.questionText,
    options: q?.options ?? (q?.type === "truefalse" ? ["False", "True"] : []),
    correctAnswer: q?.correctAnswer,
    type: q?.type ?? "mcq",
  }));
}

function* fetchQuizzesSaga(action) {
  try {
    const language = action.payload.language;
    const data = yield call(getQuizzesByLanguage, language);
    // Don't normalize - preserve the quiz structure for type selection
    yield put(fetchQuizzesSuccess(data));
  } catch (error) {
    let message = "Fetch quizzes failed";
    if (isAxiosError(error)) {
      message = error.response?.data?.message ?? error.message ?? message;
    } else if (error instanceof Error) {
      message = error.message;
    }
    yield put(fetchQuizzesFailure(message));
  }
}

export function* watchQuiz() {
  yield takeLatest(QUIZ_PUBLISH_REQUEST, publishQuizSaga);
  yield takeLatest(QUIZ_FETCH_REQUEST, fetchQuizzesSaga);
}

