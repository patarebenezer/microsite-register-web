import React from 'react';

import { useTranslation } from 'next-i18next';

import { StaticImageData } from 'next/image';
import Seo from '@components/Seo';

type TRenderContent = {
  title: string;
  desc: string;
  image?: StaticImageData;
};

export default function WTFH2OModule() {
  const { t, i18n } = useTranslation('');

  const data: TRenderContent[] = [
    {
      title: 'WE`VE GOT SOMETHING  SPECIAL FOR YOU!',
      desc: '',
    },
    {
      title:
        'Purchase a minimum of 50 DWPXV Tokens on FOOMA, and you`ll unlock a fantastic reward – exclusive DWPXV official merchandise, courtesy of Monstore. ',
      desc: '',
    },
  ];

  const dataTnc: TRenderContent[] = [
    {
      title:
        'This campaign is valid for the first 50 users to top up their tokens on FOOMA.',
      desc: '',
    },
    {
      title: 'The campaign runs from November 6th to November 30th, 2023.',
      desc: '',
    },
    {
      title:
        'Winners will be announced on November 30th, 2023 and will contacted through the information used for token purchases.',
      desc: '',
    },
    {
      title: 'The DWP merchandise is available while stocks last.',
      desc: '',
    },
    {
      title: 'FOOMA can change or end the promo if unexpected things happen.',
      desc: '',
    },
    {
      title:
        'Kindly note that to enter the giveaway, participants must top up a minimum of 50 tokens. Winners are not allowed to refund the 50 tokens used to enter the giveaway. However, any additional tokens beyond that can be refunded.',
      desc: '',
    },
  ];

  return (
    <>
      <Seo
        seoTitle="DWP | Free Merchandise"
        seoDesc=""
        seoSlug="dwp-fm"
        seoLang={i18n.language}
      />
      <div className="bg-[#121937] text-[#FFFFFF]  w-full min-h-[100svh] py-4 px-4 max-w-xl mx-auto text-sm">
        <div>
          {data?.map((content: TRenderContent, idx: number) => (
            <>
              <div key={idx} className="space-y-6">
                <div className="font-normal">{content?.title}</div>
                <div className="font-normal">{content?.desc}</div>
              </div>
            </>
          ))}
        </div>
        <div className="font-semibold mb-3">Term & Conditions:</div>
        <ul className="pl-4 space-y-4 list-decimal">
          {dataTnc?.map((content: TRenderContent, idx: number) => (
            <>
              <li key={idx}>
                <div className="font-normal">{content?.title}</div>
                <div className="font-normal">{content?.desc}</div>
              </li>
            </>
          ))}
        </ul>
      </div>
    </>
  );
}
