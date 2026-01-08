import Image from 'next/image';
import classNames from 'classnames';
import { useRouter } from 'next/router';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { get } from 'lodash';
import { useTranslation } from 'next-i18next';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import Stack from '@mui/material/Stack';
import {
  CelebrityFitnessXIsmaya,
  IconGlobe,
  RegistrationCelebrityFitness,
} from '@configs/Images';
import { useAppDispatch, useAppSelector } from '@hooks/useStore';
import Checklist from '@assets/images/register/Checklist.png';
import {
  IsValidEmail,
  ShowNumberPhoneSplit,
  useMount,
  usePrevious,
} from '@utils/commons';
import {
  BaseContainer,
  Button,
  InputText,
  InputHandphone,
  TextXXL,
  AlertToast,
  SwitchLang,
  Loading,
} from '@components/index';
import { actions as OtpActions } from '@modules/verifyOtp/stores';
import { actions as BootstrapActions } from '@bootstraps/stores';
interface DOMEvent<T extends EventTarget> extends Event {
  readonly target: T;
}

interface IPropsAlert {
  isOpen: boolean;
  status: 'success' | 'info' | 'warning' | 'error';
  message: string;
}

const MainRegister = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const { t, i18n } = useTranslation('');
  const { executeRecaptcha } = useGoogleReCaptcha();
  const { step2, step3, deviceId } = useAppSelector((state) => state.bootstrap);
  const { RegisterOnRequestResponseError } = useAppSelector(
    (state) => state.register,
  );

  const { action } = useAppSelector((state) => state.otp);
  const otp = useAppSelector((state) => state.otp);
  const [isSubmit, setSubmit] = useState(false);
  const [state, setState] = useState({
    fullname: '',
    email: '',
  });
  const [stateAlert, setStateAlert] = useState<IPropsAlert>({
    isOpen: false,
    message: '',
    status: 'error',
  });

  const prevAction = usePrevious(action);
  const { phoneNumber } = step2;

  const { status, isOpen, message } = stateAlert;
  const messageErrorRegister = get(
    RegisterOnRequestResponseError,
    'body.errors.0.message',
    'Failed Register',
  );
  console.log('action>>', otp);
  const onActionChange = useCallback(
    (Action?: string) => {
      const Actions: any | 0 = {
        [OtpActions.OnRequestVerifyOtpFailed.type]: () => {
          setSubmit(false);
        },
        [OtpActions.OnRequestOtpReset.type]: () => {
          setSubmit(false);
        },
        [OtpActions.OnRequestOtpSucces.type]: () => {
          dispatch(BootstrapActions.BootstrapSetOtp(true));
          setSubmit(false);
          setSubmit(false);
          router.replace({
            pathname: '/celebrityfitness/verify-otp',
          });
        },
        DEFAULT: () => {},
      };

      return (Actions[Action ?? 0] || Actions.DEFAULT)();
    },
    [dispatch, router],
  );

  const onChangeText = useCallback(
    (val: DOMEvent<HTMLInputElement>, param: string) => {
      setState((prevState) => ({
        ...prevState,
        [param]: val.target.value,
      }));
    },
    [],
  );

  const submit = useCallback(async () => {
    const { fullname, email } = state;
    if (fullname.length > 3 && IsValidEmail(email)) {
      if (!executeRecaptcha) {
        console.log('Execute recaptcha not yet available');
        return;
      }
      setSubmit(true);
      const captcha = await executeRecaptcha('__EventSendOtp_Legit');

      dispatch(
        BootstrapActions.BootstrapSetStep4({
          name: 'registerMember',
          fullname: fullname,
          email: email,
          dateOfBirth: '1990-01-01',
          pin: '1111',
          source: 'celebrityfitness',
        }),
      );

      dispatch(BootstrapActions.BootstrapSetOtp(true));

      dispatch(
        OtpActions.OnRequestOtp({
          phoneNumber: phoneNumber,
          captcha,
          deviceId: deviceId,
        }),
      );
      // const captcha = await executeRecaptcha('__EventRegisterMember_Legit');
      // dispatch(
      //   RegisterActions.RegisterOnRequest({
      //     captcha: captcha,
      //     phoneNumber: step2.phoneNumber,
      //     fullname: fullname,
      //     email,
      //     status: step2.status,
      //     dateOfBirth: '1990-01-01', // dayjs(valueDob).format('YYYY-MM-DD').toString(),
      //     partnerName: 'MEKARI',
      //   }),
      // );
    }
  }, [deviceId, dispatch, executeRecaptcha, phoneNumber, state]);

  useMount(() => {
    if (!step3.status) {
      router.replace('/celebrityfitness/');
    }
  });

  useEffect(() => {
    if (prevAction && prevAction !== action) {
      onActionChange(action);
    }
  }, [action, onActionChange, prevAction]);

  const RenderHeader = useMemo(() => {
    return (
      <div>
        <div className="relative p-4 -mt-6 bg-white rounded-3xl">
          <div className="container mt-6">
            <Image
              className="image"
              src={CelebrityFitnessXIsmaya}
              alt="ads-banner"
            />
            <div className="flex-1">
              <div className="text-lg text-left font-Circular font-semi-normal text-green-soft">
                {t('mekari.formData.step1of2')}
              </div>
              <div className="font-Circular text-left font-semi-normal text-black-dark mb-[26px] text-2xl">
                {t('mekari.formData.fill')}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }, [t]);

  const RenderForm = useMemo(() => {
    return (
      <Stack spacing={1}>
        <div className="flex flex-row">
          <InputHandphone
            value={ShowNumberPhoneSplit(phoneNumber)}
            onChange={(val: object) => {
              console.log('val', val);
            }}
            type="tel"
            className="w-auto"
            classNameDiv="font-Circular mt-5 mr-3"
            placeholder={t('mekari.formData.phoneNumber')}
            disabled
          />
          <div className="pr-5 mt-6">
            <figure className="image">
              <picture>
                <Image className="image" src={Checklist} alt="icon-checklist" />
              </picture>
            </figure>
          </div>
        </div>
        <InputText
          value={state.fullname}
          onChange={(val) => onChangeText(val, 'fullname')}
          placeholder={t('mekari.formData.fullname')}
          errorText={'errMobilePhoneNumber'}
          className="w-auto"
          helperText="minimal 4 characters"
        />

        <div className="flex flex-row">
          <InputText
            type="email"
            value={state.email}
            onChange={(val) => onChangeText(val, 'email')}
            placeholder={t('mekari.formData.email')}
            errorText={'errMobilePhoneNumber'}
            className="w-auto"
          />

          <div
            className={classNames('pr-5 mt-6', {
              hidden: !IsValidEmail(state.email),
            })}
          >
            <figure className="image">
              <picture>
                <Image className="image" src={Checklist} alt="icon-checklist" />
              </picture>
            </figure>
          </div>
        </div>
      </Stack>
    );
  }, [onChangeText, phoneNumber, state.email, state.fullname, t]);

  const renderBottomContainer = useCallback(() => {
    return (
      <div className="px-3 py-4 mb-4 text-center">
        <Button
          disabled={
            isSubmit ||
            state.fullname.length < 4 ||
            state.email.length < 10 ||
            !IsValidEmail(state.email)
          }
          href="/thankyou"
          onPress={submit}
        >
          <TextXXL>Register</TextXXL>
        </Button>
      </div>
    );
  }, [isSubmit, state.fullname.length, state.email, submit]);

  const RenderMain = useMemo(() => {
    return (
      <BaseContainer
        noTitle
        bottomContainer={renderBottomContainer()}
        seoTitle="partnership form data"
        seoSlug="form-data"
        seoDesc=""
        seoLang={i18n.language}
      >
        {isSubmit ? <Loading title="loading.." visible={true} /> : null}

        <div className="flex flex-row absolute top-[20px] pr-4 right-0 z-20 ">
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
        {RenderForm}
        <AlertToast
          open={isOpen}
          message={message}
          handleClose={() =>
            setStateAlert((prev) => ({
              ...prev,
              isOpen: !isOpen,
            }))
          }
          status={status}
        />
      </BaseContainer>
    );
  }, [
    renderBottomContainer,
    i18n.language,
    isSubmit,
    RenderHeader,
    RenderForm,
    isOpen,
    message,
    status,
  ]);

  return RenderMain;
};

export default MainRegister;
