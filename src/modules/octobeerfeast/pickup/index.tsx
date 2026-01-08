import React from 'react';

import { useTranslation } from 'next-i18next';

import SEO from '@components/Seo';
import Image, { StaticImageData } from 'next/image';
import {
  howToPickup1,
  howToPickup2,
  howToPickup3,
  howToPickup4,
  howToPickup5,
  howToPickup6,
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
      title: 'Tap Food & Drink feature',
      desc: '',
      image: howToPickup1,
    },
    {
      title: 'Choose outlet',
      desc: '',
      image: howToPickup2,
    },
    {
      title: 'Open the Menu & Choose the food',
      desc: '',
      image: howToPickup3,
    },
    {
      title: 'Add any notes (we can customize it for you!)',
      desc: '',
      image: howToPickup4,
    },
    {
      title: 'Pay & wait for the notification that your food is ready!',
      desc: '',
      image: howToPickup5,
    },
  ];

  return (
    <>
      <SEO
        seoTitle="Octobeerfest | How to Pickup"
        seoDesc=""
        seoSlug="octobeerfest-h2o"
        seoLang={i18n.language}
      />
      <div className="bg-[#f0efe8] space-y-8 text-[#5E528F] w-full min-h-[100svh] py-4 px-6 max-w-xl mx-auto text-base">
        <ul className="pl-4 space-y-4 list-decimal">
          {data?.map((content: TRenderContent, idx: number) => (
            <>
              <li key={idx}>
                <div className="font-semibold">{content?.title}</div>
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
            <Image src={howToPickup6} alt="" />
          </div>
        </ul>
      </div>
    </>
  );
}
