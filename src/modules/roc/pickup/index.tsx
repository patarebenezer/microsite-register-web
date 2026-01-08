import React from 'react';

import { useTranslation } from 'next-i18next';

import SEO from '@components/Seo';
import Image, { StaticImageData } from 'next/image';
import {
  howToPickup1Roc,
  howToPickup2Roc,
  howToPickup3Roc,
  howToPickup4Roc,
  howToPickup5Roc,
  howToPickup6Roc,
} from '@configs/Images';

type TRenderContent = {
  title: string;
  desc: string;
  image?: StaticImageData;
};

export default function WTFH2OModule() {
  const { i18n } = useTranslation('');

  const data: TRenderContent[] = [
    {
      title: 'Tap the Order Food & Drink Button in the Landing page',
      desc: '',
      image: howToPickup1Roc,
    },
    {
      title: 'Choose the F&B Area',
      desc: '',
      image: howToPickup2Roc,
    },
    {
      title: 'Open the Menu & Choose the food',
      desc: '',
      image: howToPickup3Roc,
    },
    {
      title: 'Add any notes (we can customize it for you!)',
      desc: '',
      image: howToPickup4Roc,
    },
    {
      title: 'Pay & wait for the notification that your food is ready!',
      desc: '',
      image: howToPickup5Roc,
    },
  ];

  return (
    <>
      <SEO
        seoTitle="ROC | How to Pickup"
        seoDesc=""
        seoSlug="roc-h2p"
        seoLang={i18n.language}
      />
      <div className="bg-[#060D2C] space-y-8 text-[#FFFFFF]  w-full min-h-[100svh] py-4 px-6 max-w-xl mx-auto text-base">
        <ul className="pl-4 space-y-4 list-decimal">
          {data?.map((content: TRenderContent, idx: number) => (
            <>
              <li key={idx}>
                <div className="font-normal">{content?.title}</div>
                <div className="font-normal">{content?.desc}</div>
              </li>
              {content?.image && (
                <div className="relative text-center w-[calc(100%+24px)] py-2 -ml-6">
                  <Image src={content?.image} alt="" />
                </div>
              )}
            </>
          ))}
          <div className="relative text-center w-[calc(100%+24px)] py-2 -ml-6">
            <Image src={howToPickup6Roc} alt="" />
          </div>
        </ul>
      </div>
    </>
  );
}
