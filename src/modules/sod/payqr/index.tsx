import React from 'react';

import { useTranslation } from 'next-i18next';

import SEO from '@components/Seo';
import Image, { StaticImageData } from 'next/image';
import { payQr1Roc, payQr2Roc, payQr3Roc } from '@configs/Images';

type TRenderContent = {
  title: string;
  desc: string;
  image?: StaticImageData;
};

export default function WTFH2OModule() {
  const { i18n } = useTranslation('');

  const data: TRenderContent[] = [
    {
      title: 'Tap Pay button on the top right',
      desc: '',
      image: payQr1Roc,
    },
    {
      title: 'Show the QR to the cashiers (be mindful of the time limit)',
      desc: '',
      image: payQr2Roc,
    },
    {
      title: 'Your order has been paid!',
      desc: '',
      image: payQr3Roc,
    },
  ];

  return (
    <>
      <SEO
        seoTitle="SOD | How to Pay QR"
        seoDesc=""
        seoSlug="sod-pqr"
        seoLang={i18n.language}
      />
      <div className="bg-[#1e1d34] space-y-8 text-[#FFFFFF]  w-full min-h-[100svh] py-4 px-6 max-w-xl mx-auto text-base">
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
        </ul>
      </div>
    </>
  );
}
