import React from 'react';

import { useTranslation } from 'next-i18next';

import SEO from '@components/Seo';
import Image from 'next/image';
import {
  howToTopup1Dwp,
  howToTopup2Dwp,
  howToTopup3Dwp,
  howToTopup4Dwp,
} from '@configs/Images';

type TRenderContent = {
  title: string;
  desc: string;
  image?: any;
};

export default function WTFH2OModule() {
  const { i18n } = useTranslation('');

  const data: TRenderContent[] = [
    {
      title: 'Tap the top up button on the top right',
      desc: '',
      image: howToTopup1Dwp,
    },
    {
      title: 'Choose the amount you want (min 5 tokens)',
      desc: '',
      image: howToTopup2Dwp,
    },
    {
      title: 'And choose the payment method you want!',
      desc: '',
      image: howToTopup3Dwp,
    },
    {
      title: 'Your token has been top up',
      desc: '',
      image: howToTopup4Dwp,
    },
  ];

  return (
    <>
      <SEO
        seoTitle="DWP | Top Up Token"
        seoDesc=""
        seoSlug="dwp-tut"
        seoLang={i18n.language}
      />
      <div className="bg-[#060D2C] space-y-8 text-[#FFFFFF]  w-full min-h-[100vh] py-4 px-6 max-w-xl mx-auto text-base">
        <ul className="pl-4 space-y-4 list-decimal">
          {data?.map((content: TRenderContent, idx: number) => (
            <li key={idx}>
              <div className="font-normal">{content?.title}</div>
              <div className="font-normal">{content?.desc}</div>
              {content?.image && (
                <div className="relative py-2 text-center items-center justify-center mx-auto -ml-6">
                  {' '}
                  <Image src={content?.image} alt="" />
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
