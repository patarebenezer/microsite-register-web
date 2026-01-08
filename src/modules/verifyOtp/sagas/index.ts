import { call, delay, put, takeLatest } from 'redux-saga/effects';
import { actions as OtpActions } from '@modules/verifyOtp/stores';
import * as OtpServices from '@modules/verifyOtp/services';
import { RESPONSE_STATUS } from '@configs/Constants';
import { IPayloadOtpRequest, IPayloadVerifyOtpRequest } from '../types';

function* OnRequestOtpSaga(payload: IPayloadOtpRequest): any {
  try {
    if (!payload.payload.captcha) {
      return;
    }
    const response = yield call(OtpServices.OnRequestOtpServices, payload);

    switch (response?.status) {
      case RESPONSE_STATUS.SUCCESS:
        yield put(OtpActions.OnRequestOtpSucces(response));
        break;
      case RESPONSE_STATUS.NEED_ACTION:
        yield put(OtpActions.OnRequestOtpFailed(response));
        break;
      case RESPONSE_STATUS.ERROR:
        yield put(OtpActions.OnRequestOtpFailed(response));
        break;
      case RESPONSE_STATUS.BAD_REQUEST:
        yield put(OtpActions.OnRequestOtpFailed(response));
        break;
      default:
        yield put(OtpActions.OnRequestOtpFailed(response));
        break;
    }
  } catch (error) {
    yield put(OtpActions.OnRequestOtpFailed(error));
  } finally {
    yield delay(3000);
    yield put(OtpActions.OnRequestOtpReset({}));
  }
}

function* OnRequestVerifyOtpSaga(payload: IPayloadVerifyOtpRequest): any {
  try {
    if (!payload.payload.captcha) {
      return;
    }
    const response = yield call(
      OtpServices.OnRequestVerifyOtpServices,
      payload,
    );

    switch (response?.status) {
      case RESPONSE_STATUS.SUCCESS:
        yield put(OtpActions.OnRequestVerifyOtpSucces(response));

        break;
      case RESPONSE_STATUS.NEED_ACTION:
        yield put(OtpActions.OnRequestVerifyOtpFailed(response));
        break;
      case RESPONSE_STATUS.ERROR:
        yield put(OtpActions.OnRequestVerifyOtpFailed(response));
        break;
      case RESPONSE_STATUS.BAD_REQUEST:
        yield put(OtpActions.OnRequestVerifyOtpFailed(response));
        break;
      default:
        yield put(OtpActions.OnRequestVerifyOtpFailed(response));
        break;
    }
  } catch (error) {
    yield put(OtpActions.OnRequestVerifyOtpFailed(error));
  } finally {
    yield put(OtpActions.OnRequestVerifyOtpReset({}));
  }
}

const sagas = [
  takeLatest(OtpActions.OnRequestOtp.type, OnRequestOtpSaga),
  takeLatest(OtpActions.OnRequestVerifyOtp.type, OnRequestVerifyOtpSaga),
];

export default sagas;
