import React from 'react';

import { useTranslation } from 'next-i18next';

import SEO from '@components/Seo';
import Image, { StaticImageData } from 'next/image';
import {
  topupTokenMarlo1,
  topupTokenMarlo2,
  topupTokenMarlo3,
  topupTokenMarlo4,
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
      title: 'Tap the top up button on the top right',
      desc: '',
      image: topupTokenMarlo1,
    },
    {
      title: 'Choose the amount you want (min 5 tokens)',
      desc: '',
      image: topupTokenMarlo2,
    },
    {
      title: 'And choose the payment method you want!',
      desc: '',
      image: topupTokenMarlo3,
    },
    {
      title: 'Your token has been top up',
      desc: '',
      image: topupTokenMarlo4,
    },
  ];

  return (
    <>
      <SEO
        seoTitle="Marlo | How to Order"
        seoDesc=""
        seoSlug="wtf-h2o"
        seoLang={i18n.language}
      />
      <div className="bg-[#060D2C] space-y-8 text-[#FFFFFF] w-full min-h-[100vh] py-4 px-6 max-w-xl mx-auto text-base">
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
