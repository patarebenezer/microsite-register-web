import Image from 'next/image';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/router';
import { Carousel } from 'react-responsive-carousel';
import { useTranslation } from 'next-i18next';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import { actions as BootstrapActions } from '@bootstraps/stores';
import { AlertToast, BaseContainer, Button, Loading } from '@components/index';
import { useAppDispatch, useAppSelector } from '@hooks/useStore';
import { actions as AuthActions } from '@modules/onBoarding/stores';
import { useMount, usePrevious, uuidv4 } from '@utils/commons';
import {
  OnBoardingCelebrityFitnessFirst,
  OnBoardingCelebrityFitnessSecond,
  OnBoardingCelebrityFitnessThird,
} from '@configs/Images';
import 'react-responsive-carousel/lib/styles/carousel.min.css'; // requires a loader
import { getCookie } from '@utils/cookie';

interface IPropsAlert {
  open: boolean;
  status: 'success' | 'info' | 'warning' | 'error';
  message: string;
}

const MainComponent = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const { executeRecaptcha } = useGoogleReCaptcha();

  const { action } = useAppSelector((state) => state.auth);
  const { t, i18n } = useTranslation('');
  const prevAction = usePrevious(action);

  const [isSubmit, setSubmit] = useState<boolean>(false);
  const [state, setState] = useState<IPropsAlert>({
    open: false,
    message: '',
    status: 'error',
  });

  const pathName = router.pathname;
  const { status, open, message } = state;

  const onActionChange = useCallback(
    (Action?: string) => {
      const Actions: any | 0 = {
        [AuthActions.AuthOnRequestTokenSucces.type]: () => {
          setSubmit(false);
          router.replace('/celebrityfitness/verify-number');
        },
        [AuthActions.AuthOnRequestTokenFailed.type]: () => {
          setState((prevState) => ({
            ...prevState,
            status: 'error',
            vertical: 'top',
            open: true,
            horizontal: 'center',
            message: 'Please try again',
          }));
          setSubmit(false);
        },
        DEFAULT: () => {},
      };

      return (Actions[Action ?? 0] || Actions.DEFAULT)();
    },
    [router],
  );

  const onSubmit = useCallback(async () => {
    if (!isSubmit) {
      const cookiesDeviceId = getCookie('deviceIDPartnerShipMicrosite');
      setSubmit(false);
      dispatch(BootstrapActions.BootstrapSetDeviceId(uuidv4()));
      dispatch(
        BootstrapActions.BootstrapSetStep1({
          name: 'onBoarding',
          token: 'onBoarding',
        }),
      );
      dispatch(AuthActions.AuthOnRequestTokenSucces(cookiesDeviceId));
      router.replace('/celebrityfitness/verify-number');
    }
  }, [dispatch, isSubmit, router]);

  useMount(() => {
    dispatch(BootstrapActions.BootstrapResetStep1());
    dispatch(BootstrapActions.BootstrapResetStep2());
    dispatch(BootstrapActions.BootstrapResetStep3());
    dispatch(BootstrapActions.BootstrapResetStep4());
    dispatch(BootstrapActions.BootstrapSetPartner(pathName.replace('/', '')));
  });

  useEffect(() => {
    if (prevAction && prevAction !== action) {
      onActionChange(action);
    }
  }, [action, onActionChange, prevAction]);

  const RenderHeader = useMemo(() => {
    const child = t('celebrityfitness.onboarding.header_title').split('\n');
    return (
      <div>
        <div className="relative p-4 mb-2 -mt-[150px] bg-white rounded-3xl">
          <div className="container mt-6">
            <div className="font-Circular text-left font-bold text-black-dark mb-[26px] text-6xl">
              {t('celebrityfitness.onboarding.head_title')}
            </div>
            <div className="flex">
              <div className="font-Circular text-left font-semi-normal  text-black-dark mb-[26px] text-lg">
                {child[0]}
                <br />
                {child[1]}
                <br />
                {child[2]}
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
        <Button disabled={false} onPress={onSubmit}>
          <div className="text-base font-Circular white-light font-semi-normal">
            <div className="navbar-brand">
              <a> {t('celebrityfitness.onboarding.quick_register')}</a>
            </div>
          </div>
        </Button>
      </div>
    );
  }, [onSubmit, t]);

  const RenderMain = useMemo(() => {
    return (
      <BaseContainer
        noTitle
        bottomContainer={renderBottomContainer}
        seoTitle="partnership"
        seoSlug="onboarding"
        seoDesc=""
        seoLang={i18n.language}
      >
        {isSubmit ? <Loading title="loading.." visible={true} /> : null}
        <Carousel
          showThumbs={false}
          showStatus={false}
          infiniteLoop
          emulateTouch
          autoPlay
          useKeyboardArrows
          transitionTime={1000}
          renderIndicator={(onClickHandler, isSelected, index, label) => {
            const defStyle = {
              marginLeft: 20,
              color: 'white',
              cursor: 'pointer',
            };
            const style = isSelected
              ? { ...defStyle, color: 'red' }
              : { ...defStyle };
            return (
              <span
                style={style}
                onClick={onClickHandler}
                onKeyDown={onClickHandler}
                // value={index}
                key={index}
                role="button"
                tabIndex={0}
                aria-label={`${label} ${index + 1}`}
              ></span>
            );
          }}
        >
          {[
            OnBoardingCelebrityFitnessFirst,
            OnBoardingCelebrityFitnessSecond,
            OnBoardingCelebrityFitnessThird,
          ]?.map((_banner, _idx) => (
            <div key={_idx}>
              <figure className="image">
                <picture>
                  <Image className="image" src={_banner} alt="ads-banner-sm" />
                </picture>
              </figure>
            </div>
          ))}
        </Carousel>
        {RenderHeader}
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
    RenderHeader,
    i18n.language,
    isSubmit,
    message,
    open,
    renderBottomContainer,
    status,
  ]);

  return RenderMain;
};

export default MainComponent;
