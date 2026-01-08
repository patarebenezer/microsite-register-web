import Image from 'next/image';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { get, isEmpty } from 'lodash';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import { actions as BootstrapActions } from '@bootstraps/stores';
import {
  SmartFrenXIsmaya,
  IconGlobe,
  PersonalData360Smartfren,
} from '@configs/Images';
import { useAppDispatch, useAppSelector } from '@hooks/useStore';
import { actions as VerifyActions } from '@modules/verifyNumber/stores';
import { actions as OtpActions } from '@modules/verifyOtp/stores';
import { parseOperator, useMount, usePrevious } from '@utils/commons';
import {
  BaseContainer,
  Button,
  InputHandphone,
  Loading,
  SwitchLang,
} from '@components/index';
import { actions as BoostrapActions } from '@bootstraps/stores';

interface DOMEvent<T extends EventTarget> extends Event {
  readonly target: T;
}

const PHONE_NUMBER_REGEX = /^8[1235789][0-9]{7,10}$/;

export default function MainComponent() {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const { executeRecaptcha } = useGoogleReCaptcha();
  const { t, i18n } = useTranslation('');
  const { step1, deviceId } = useAppSelector((state) => state.bootstrap);
  const { action, VerifyNumberOnRequestResponse, VerifyNumberOnRequestParam } =
    useAppSelector((state) => state.verify);
  const { OnRequestOtpFetch } = useAppSelector((state) => state.otp);

  const [operator, setOperator] = useState<string | null | undefined>('');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [isError, setIsError] = useState<boolean>(false);
  const [isSubmit, setSubmit] = useState<boolean>(false);

  const prevAction = usePrevious(action);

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

  const onActionChange = useCallback(
    (Action?: string) => {
      const Actions: any | 0 = {
        [VerifyActions.VerifyNumberOnRequestSucces.type]: () => {
          const statusIsNumber = get(
            VerifyNumberOnRequestResponse,
            'body.data.checkPhoneNumber.status',
            'NOT_REGISTERED',
          );
          const phoneNumber: string = get(
            VerifyNumberOnRequestParam,
            'phoneNumber',
            null,
          );
          console.log('statusIsNumber', statusIsNumber);
          switch (statusIsNumber) {
            case 'NOT_REGISTERED':
              dispatch(
                BootstrapActions.BootstrapSetStep3({
                  name: 'verifyMember',
                  token: '',
                  status: true,
                }),
              ),
                router.push({
                  pathname: '/smartfren/form-data',
                });
              break;
            case 'REGISTERED':
              router.replace({
                pathname: '/smartfren/more-rewards',
              });
              break;
            case 'CREATE_PIN':
              router.replace({
                pathname: '/smartfren/more-rewards',
              });
              break;
            case 'PIN':
              router.replace({
                pathname: '/smartfren/more-rewards',
              });
              break;
            case 'OTP':
              sendOtp(statusIsNumber, phoneNumber);
              router.push({
                pathname: '/smartfren/verify-otp',
              });
              break;
            default:
              break;
          }
          setSubmit(false);
        },
        [VerifyActions.VerifyNumberOnRequestFailed.type]: () => {
          setSubmit(false);
          dispatch(
            BoostrapActions.BootstrapSetStep2({
              name: 'verifyMember',
              phoneNumber: phoneNumber,
              token: '',
              status: '',
            }),
          );
          router.replace({
            pathname: '/smartfren/more-rewards',
          });
        },
        DEFAULT: () => {},
      };

      return (Actions[Action ?? 0] || Actions.DEFAULT)();
    },
    [
      VerifyNumberOnRequestParam,
      VerifyNumberOnRequestResponse,
      dispatch,
      phoneNumber,
      router,
      sendOtp,
    ],
  );

  const onChangetext = useCallback((val: DOMEvent<HTMLInputElement>) => {
    setPhoneNumber(val.target.value);
  }, []);

  const onSubmit = useCallback(async () => {
    const _operator: any = parseOperator(`0${phoneNumber.replace('0', '')}`);

    if (_operator?.operator !== 'smartfren') {
      setIsError(true);
      return;
    }

    if (!executeRecaptcha) {
      console.log('Execute recaptcha not yet available');
      return;
    }

    if (!isSubmit) {
      setSubmit(true);
      const captcha = await executeRecaptcha('__EventCheckUserExist_Legit');
      setOperator(_operator.operator);
      if (operator !== null) {
        dispatch(
          VerifyActions.VerifyNumberOnRequest({
            phoneNumber,
            captcha,
            source: 'smartfren',
          }),
        );
        return;
      }
    }
  }, [dispatch, executeRecaptcha, isSubmit, operator, phoneNumber]);

  useMount(() => {
    if (isEmpty(step1.token)) {
      router.replace('/smartfren');
    }
  });

  useEffect(() => {
    const _operator = parseOperator(`0${phoneNumber.replace('0', '')}`);

    setOperator(_operator.operator);
  }, [phoneNumber]);

  useEffect(() => {
    if (prevAction && prevAction !== action) {
      console.log('action', action);
      onActionChange(action);
    }
  }, [action, onActionChange, prevAction]);

  const RenderHeader = useMemo(() => {
    return (
      <div>
        <div className="relative p-4 mb-2 -mt-6 bg-white rounded-3xl">
          <div className="container mt-6">
            <div className="flex-1">
              <Image
                className="image"
                src={SmartFrenXIsmaya}
                alt="ads-banner"
              />
              <div className="text-lg text-left font-Circular font-semi-normal text-green-soft">
                {t('smartfren.verify.step1of2')}
              </div>
              <div className="font-Circular text-left font-semi-normal text-black-dark mb-[26px] text-2xl">
                {t('smartfren.verify.verifyNumber')}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }, [t]);

  const renderBottomContainer = useMemo(() => {
    return (
      <div className="px-3 py-4 mb-4 text-center">
        <Button
          disabled={
            phoneNumber === '' ||
            (!PHONE_NUMBER_REGEX.test(phoneNumber) && phoneNumber.length > 0) ||
            operator === null ||
            isError
          }
          onPress={onSubmit}
        >
          <div className="text-base font-Circular white-light font-semi-normal">
            {t('smartfren.verify.buttonVerify')}
          </div>
        </Button>
      </div>
    );
  }, [isError, onSubmit, operator, phoneNumber, t]);

  const RenderMain = useMemo(() => {
    return (
      <BaseContainer
        noTitle
        bottomContainer={renderBottomContainer}
        seoTitle="verify your number"
        seoSlug="verify-number"
        seoDesc=""
        seoLang={i18n.language}
        // onBackPress={() => router.back()}
      >
        {isSubmit ? <Loading title="loading.." visible={true} /> : null}

        <div className="flex flex-row absolute top-[20px] xl:pr-[380px] lg:pr-[250px] md:pr-[200px] pr-4 right-0 z-20 ">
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
                  src={PersonalData360Smartfren}
                  alt="registration-sm"
                />
              </div>
            </picture>
          </figure>
        </div>
        {RenderHeader}
        <InputHandphone
          type="tel"
          value={phoneNumber}
          placeholder={t('smartfren.verify.placeholder')}
          helperText={
            isError
              ? t('smartfren.verify.errorNumberValidation')
              : t('smartfren.verify.verifyNumberInfo')
          }
          className="font-Circular"
          classNameDiv="font-Circular mt-5 mr-5"
          onChange={(val) => {
            onChangetext(val);
            setIsError(false);
          }}
          color={isError ? 'error' : 'primary'}

          // className="font-Circular bg-slate-600  border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5  dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
        />
      </BaseContainer>
    );
  }, [
    RenderHeader,
    i18n.language,
    isError,
    isSubmit,
    onChangetext,
    phoneNumber,
    renderBottomContainer,
    t,
  ]);

  return RenderMain;
}
