import React from 'react';

import { useTranslation } from 'next-i18next';

import SEO from '@components/Seo';
import Image from 'next/image';
import {
  howToTopup1Roc,
  howToTopup2Roc,
  howToTopup3Roc,
  howToTopup4Roc,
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
      image: howToTopup1Roc,
    },
    {
      title: 'Type in the amount of balance you want to top up',
      desc: '',
      image: howToTopup2Roc,
    },
    {
      title: 'And choose the payment method you want!',
      desc: '',
      image: howToTopup3Roc,
    },
    {
      title: 'Your Balance has been topped up',
      desc: '',
      image: howToTopup4Roc,
    },
    {
      title:
        'Make sure to top up according to your needs since it cannot be refunded',
      desc: '',
      image: '',
    },
  ];

  return (
    <>
      <SEO
        seoTitle="ROC | Top Up Token"
        seoDesc=""
        seoSlug="roc-tut"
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
