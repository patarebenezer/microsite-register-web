import React from 'react';

import { useTranslation } from 'next-i18next';

import SEO from '@components/Seo';
import Image, { StaticImageData } from 'next/image';
import {
  howToTopup1,
  howToTopup2,
  howToTopup3,
  howToTopup4,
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
      image: howToTopup1,
    },
    {
      title: 'Choose the amount you want (min 3 tokens)',
      desc: '',
      image: howToTopup2,
    },
    {
      title: 'And choose the payment method you want!',
      desc: '',
      image: howToTopup3,
    },
    {
      title: 'Your token has been top up',
      desc: '',
      image: howToTopup4,
    },
  ];

  return (
    <>
      <SEO
        seoTitle="Octobeerfest | Top Up Token"
        seoDesc=""
        seoSlug="octobeerfest-tut"
        seoLang={i18n.language}
      />
      <div className="bg-[#f0efe8] space-y-8 text-[#5E528F] w-full min-h-[100vh] py-4 px-6 max-w-xl mx-auto text-base">
        <ul className="pl-4 space-y-4 list-decimal">
          {data?.map((content: TRenderContent, idx: number) => (
            <li key={idx}>
              <div className="font-semibold">{content?.title}</div>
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
