/* eslint-disable react/no-unescaped-entities */

import Image from 'next/image';
import { get, size, isEmpty } from 'lodash';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { event } from 'nextjs-google-analytics';
import { useTimer } from 'react-timer-hook';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import { actions as OtpActions } from '@modules/verifyOtp/stores';

import { IconGlobe, RegistrationCelebrityFitness } from '@configs/Images';
import { actions as BootstrapActions } from '@bootstraps/stores';
import { actions as RegisterActions } from '@modules/formData/stores';
import { useAppDispatch, useAppSelector } from '@hooks/useStore';
import { ShowNumberPhoneSplit, useMount, usePrevious } from '@utils/commons';
import {
  BaseContainer,
  OtpInput,
  Button,
  Loading,
  AlertToast,
  SwitchLang,
} from '@components/index';

const expiredOTP = 120;

interface IPropsAlert {
  open: boolean;
  status: 'success' | 'info' | 'warning' | 'error';
  message: string;
}

export default function MainComponent() {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const { executeRecaptcha } = useGoogleReCaptcha();
  const { t, i18n } = useTranslation('');

  const {
    OnRequestOtpFetch,

    OnRequestOtpResponse,
    OnRequestVerifyOtpResponse,
  } = useAppSelector((state) => state.otp);
  const { step2, otpIsSend, deviceId, step4 } = useAppSelector(
    (state) => state.bootstrap,
  );
  const { action } = useAppSelector((state) => state.register);
  const [otp, setOtp] = useState('');
  const [time, setTime] = useState<Date>(new Date());
  const [state, setState] = useState<IPropsAlert>({
    open: false,
    message: '',
    status: 'error',
  });

  const prevActionVerify = usePrevious(action);
  const { status, open, message } = state;
  const statusIsNumber: string = step2.status;
  const phoneNumber: string = step2.phoneNumber;
  const OtpIsSuccessSend: boolean = get(
    OnRequestOtpResponse,
    'body.data.sendOTP.success',
    true,
  );

  const { restart, minutes, seconds } = useTimer({
    expiryTimestamp: time,
    onExpire: () => {
      console.log('onExpire');
      dispatch(BootstrapActions.BootstrapSetOtp(false));
      return;
    },
  });

  const startTimer = useCallback(({ seconds = expiredOTP }) => {
    const time = new Date();
    time.setSeconds(time.getSeconds() + seconds);
    setTime(time);
    restart(time);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const parseTime = (time: any) => {
    time = String(time);
    return time.length === 1 ? '0' + time : time;
  };

  const OnChangeText = useCallback((val: string) => {
    setOtp(val);
  }, []);

  const sendOtp = useCallback(
    async (status: string, phoneNumber: string) => {
      if (!executeRecaptcha) {
        console.log('Execute recaptcha not yet available');
        return;
      }
      const captcha = await executeRecaptcha('__EventSendOtp_Legit');
      if (!OnRequestOtpFetch && captcha) {
        dispatch(
          OtpActions.OnRequestOtp({
            phoneNumber: phoneNumber,
            captcha,
            deviceId: deviceId,
          }),
        );
        dispatch(BootstrapActions.BootstrapSetOtp(true));
      }
    },
    [OnRequestOtpFetch, deviceId, dispatch, executeRecaptcha],
  );

  console.log('actions', action);
  const onActionChange = useCallback(
    (Action?: string) => {
      const Actions: number | any = {
        [RegisterActions.RegisterOnRequestSucces.type]: () => {
          // const objIsEmpty = isEmpty(
          //   get(OnRequestVerifyOtpResponse, 'body.data'),
          // );

          // if (objIsEmpty) {
          //   const messageError = get(
          //     OnRequestVerifyOtpResponse,
          //     'body.errors.0.message',
          //     'Error',
          //   );
          //   setState((prevState) => ({
          //     ...prevState,
          //     status: 'error',
          //     vertical: 'top',
          //     open: true,
          //     horizontal: 'center',
          //     message: messageError,
          //   }));
          //   return;
          // }

          router.replace({
            pathname: '/celebrityfitness/thankyou',
          });
        },
        [RegisterActions.RegisterOnRequestFailed.type]: () => {
          setState((prevState) => ({
            ...prevState,
            status: 'error',
            vertical: 'top',
            open: true,
            horizontal: 'center',
            message: 'Code OTP is wrong',
          }));
        },
        [OtpActions.OnRequestOtpSucces.type]: () => {
          setState((prevState) => ({
            ...prevState,
            status:
              get(OnRequestOtpResponse, 'body.data.sendOTP.success', true) ===
              true
                ? 'info'
                : 'error',
            vertical: 'top',
            open: true,
            horizontal: 'center',
            message:
              get(OnRequestOtpResponse, 'body.data.sendOTP.success', true) ===
              true
                ? 'success send'
                : 'failed send',
          }));
        },
        DEFAULT: () => {},
      };
      return (Actions[Action ?? 0] || Actions.DEFAULT)();
    },
    [OnRequestOtpResponse, router],
  );

  const submitHandler = useCallback(async () => {
    if (!executeRecaptcha) {
      console.log('Execute recaptcha not yet available');
      return;
    }

    const captcha = await executeRecaptcha('__EventRegisterMember_Legit');

    if (captcha) {
      dispatch(
        RegisterActions.RegisterOnRequest({
          captcha: captcha,
          phoneNumber: step2.phoneNumber,
          fullname: step4.fullname,
          email: step4.email,
          status: step2.status,
          dateOfBirth: '1990-01-01', // dayjs(valueDob).format('YYYY-MM-DD').toString(),
          partnerName: step4.source,
          otp,
          deviceId: deviceId,
          source: step4.source,
        }),
      );
    }
  }, [
    dispatch,
    executeRecaptcha,
    otp,
    step2.phoneNumber,
    step2.status,
    step4,
    deviceId,
  ]);

  useMount(() => {
    if (isEmpty(step2.phoneNumber)) {
      router.replace('/celebrityfitness');
    }
  });

  useEffect(() => {
    if (OnRequestOtpFetch) {
      return;
    }
    if (OtpIsSuccessSend) {
      event('otp_send_success', {
        category: 'verify_otp',
        label: phoneNumber,
      });
      dispatch(OtpActions.setResetOnRequestVerifyOtpResponse({}));
      return;
    }
    event('otp_send_failed', {
      category: 'verify_otp',
      label: phoneNumber,
    });

    setState((prevState) => ({
      ...prevState,
      status: 'error',
      vertical: 'top',
      open: true,
      horizontal: 'center',
      message:
        i18n.language === 'en' ? 'Failed Send OTP' : 'Otp gagal terkirim',
    }));
    dispatch(OtpActions.setResetOnRequestVerifyOtpResponse({}));
  }, [
    OnRequestOtpFetch,
    OtpIsSuccessSend,
    dispatch,
    i18n.language,
    phoneNumber,
  ]);

  useEffect(() => {
    if (prevActionVerify && prevActionVerify !== action) {
      onActionChange(action);
    }
  }, [action, onActionChange, prevActionVerify]);

  useEffect(() => {
    if (otp?.length >= 4 && phoneNumber?.length) {
      submitHandler();
    }
  }, [OtpIsSuccessSend, otp, phoneNumber, submitHandler]);

  useEffect(() => {
    startTimer({ seconds: expiredOTP });
  }, [phoneNumber, sendOtp, startTimer, statusIsNumber]);

  const RenderHeader = useMemo(() => {
    return (
      <div>
        <div className="bg-white rounded-3xl relative  p-4 -mt-6 h-[40px]">
          <div className="container">
            <div className="items-center justify-center flex-1">
              <div className="text-lg text-center font-Circular text-green-soft ">
                {t('mekari.otp.sendto')}{' '}
                {ShowNumberPhoneSplit(step2.phoneNumber)}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }, [step2.phoneNumber, t]);

  const renderBottomContainer = useMemo(() => {
    const sendWording = `${t('mekari.otp.resendOtp')} ${parseTime(
      minutes,
    )} : ${parseTime(seconds)}`;
    const sendWordingResend = `${t('mekari.otp.resentManualOTp')}`;

    return (
      <div className="px-3 py-4 mb-4 text-center" onClick={() => {}}>
        <Button
          href="/form-data"
          disabled={
            otp.length !== 4 || size(phoneNumber) === 0 || !OtpIsSuccessSend
          }
          onPress={() => {}}
        >
          <div className="text-base font-Circular white-light font-semi-normal">
            {t('mekari.otp.button')}
          </div>
        </Button>
        <div
          className="pt-2 text-lg font-Circular text-green-soft"
          onClick={() => {
            if (!OnRequestOtpFetch && !otpIsSend) {
              sendOtp(statusIsNumber, phoneNumber);
              startTimer({ seconds: expiredOTP });
            }
          }}
        >
          {otpIsSend && !onload ? sendWording : sendWordingResend}
        </div>
      </div>
    );
  }, [
    t,
    minutes,
    seconds,
    otp.length,
    phoneNumber,
    OtpIsSuccessSend,
    otpIsSend,
    OnRequestOtpFetch,
    sendOtp,
    statusIsNumber,
    startTimer,
  ]);

  const RenderMain = useMemo(() => {
    return (
      <BaseContainer
        bottomContainer={renderBottomContainer}
        onBackPress={() => router.back()}
        seoTitle="partnership verify otp"
        seoSlug="verify-otp"
        seoDesc=""
        seoLang={i18n.language}
      >
        {OnRequestOtpFetch ? (
          <Loading title="loading.." visible={true} />
        ) : null}

        <div className="flex flex-row absolute top-[20px] xl:pr-[420px] lg:pr-[250px] md:pr-[180px] sm:pr-[130px] pr-4 right-0 z-20 ">
          <figure className="image">
            <picture>
              <div className="text-right mt-0.5 mr-0.5 sm:block md:hidden lg:hidden xl:hidden 2xl:hidden">
                <Image className="image" src={IconGlobe} alt="globe" />
              </div>
            </picture>
          </figure>
          <SwitchLang />
        </div>
        <div>
          <figure className="image">
            <picture>
              <div>
                <Image
                  className="image"
                  src={RegistrationCelebrityFitness}
                  alt="registration-sm"
                />
              </div>
            </picture>
          </figure>
        </div>
        {RenderHeader}

        <div className="p-4">
          <OtpInput
            classCustom="mt-8 w-full text-gray-200"
            auto={true}
            value={otp}
            onlyNum
            onChange={OnChangeText}
          />
        </div>
        <AlertToast
          open={open}
          message={message}
          handleClose={() =>
            setState((prev) => ({
              ...prev,
              open: !open,
            }))
          }
          status={status}
        />
      </BaseContainer>
    );
  }, [
    OnChangeText,
    OnRequestOtpFetch,
    RenderHeader,
    i18n.language,
    message,
    open,
    otp,
    renderBottomContainer,
    router,
    status,
  ]);

  return RenderMain;
}
