import { call, put, takeLatest } from 'redux-saga/effects';
import { actions as RegisterNumberActions } from '@modules/formData/stores';
import * as RegisterServices from '@modules/formData/services';
import { RESPONSE_STATUS } from '@configs/Constants';
import { IPayloadRegister } from '../types';
import { event } from 'nextjs-google-analytics';

function* RegisterOnRequestSaga(payload: IPayloadRegister): any {
  try {
    const response = yield call(
      RegisterServices.RegisterOnRequestServices,
      payload,
    );
    if (!response) {
      return;
    }
    console.log('response>>sagas', response);
    event('RegisterOnRequestSaga', {
      category: 'register_member',
      label: JSON.stringify(response.data),
    });
    switch (response?.status) {
      case RESPONSE_STATUS.SUCCESS:
        yield put(RegisterNumberActions.RegisterOnRequestSucces(response));
        break;
      case RESPONSE_STATUS.NEED_ACTION:
        yield put(RegisterNumberActions.RegisterOnRequestFailed(response));
        break;
      case RESPONSE_STATUS.ERROR:
        event('RegisterOnRequestSagaFailed', {
          category: 'register_member',
          label: JSON.stringify(response?.data),
        });
        yield put(RegisterNumberActions.RegisterOnRequestFailed(response));
        break;
      case RESPONSE_STATUS.BAD_REQUEST:
        yield put(RegisterNumberActions.RegisterOnRequestFailed(response));
        break;
      default:
        yield put(RegisterNumberActions.RegisterOnRequestFailed(response));
        break;
    }
  } catch (error) {
    console.log('response>>sagas', error);
    yield put(RegisterNumberActions.RegisterOnRequestFailed(error));
  }
}

const sagas = [
  takeLatest(
    RegisterNumberActions.RegisterOnRequest.type,
    RegisterOnRequestSaga,
  ),
];

export default sagas;
