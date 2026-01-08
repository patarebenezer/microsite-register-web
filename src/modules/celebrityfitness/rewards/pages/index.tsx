import React, { useMemo } from 'react';
import { BaseContainer } from '@components/index';
import Image from 'next/image';
import GooglePlayStore from '@assets/images/register/GooglePlay.png';
import AppStore from '@assets/images/register/AppStore.png';
import { ThankYouTalenta } from '@configs/Images';
import { useAppSelector } from '@hooks/useStore';
import { useMount } from '@utils/commons';
import { isEmpty } from 'lodash';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';
import Link from 'next/link';

export default function MainDashboard() {
  const router = useRouter();
  const { t, i18n } = useTranslation('');
  const { step2 } = useAppSelector((state) => state.bootstrap);

  useMount(() => {
    if (isEmpty(step2.phoneNumber)) {
      router.replace('/celebrityfitness/');
    }
  });

  const RenderHeader = useMemo(() => {
    const child_thankyou = t('complete.download').split('\n');
    const child = t('complete.thankyou_new').split('\n');

    return (
      <div>
        <div className="relative p-4 -mt-6 bg-green-soft rounded-3xl">
          <div className="container mt-6">
            <div className="flex-1 mx-[4vw]">
              <div className="font-Circular  font-semi-normal text-black-dark mb-[9px] text-xl text-center ">
                {child_thankyou[0]}
                <br />
                {child_thankyou[1]}
              </div>
            </div>
            <Link href="https://fooma.onelink.me/LFAt/FoomaPartnerShip">
              <a
                target="_blank"
                rel="noopener noreferrer"
                className="link-item"
              >
                <div className="flex flex-row items-center justify-center max-w-xl mx-auto">
                  <figure className="mt-4 image">
                    <picture>
                      <Image
                        className="image"
                        src={GooglePlayStore}
                        alt="google-playstore"
                      />
                    </picture>
                  </figure>
                  <figure className="mt-4 ml-6 image">
                    <picture>
                      <Image
                        className="image"
                        src={AppStore}
                        alt="apps-store"
                      />
                    </picture>
                  </figure>
                </div>
              </a>
            </Link>
          </div>
        </div>
      </div>
    );
  }, [t]);

  const RenderMain = useMemo(() => {
    return (
      <BaseContainer
        noTitle
        seoTitle="partnership success register"
        seoSlug="thankyou"
        seoDesc=""
        seoLang={i18n.language}
      >
        <figure className="image">
          <picture>
            <div>
              <Image
                className="image"
                src={ThankYouTalenta}
                alt="ads-banner-sm"
              />
            </div>
          </picture>
        </figure>

        {RenderHeader}
      </BaseContainer>
    );
  }, [RenderHeader, i18n.language]);

  return RenderMain;
}
