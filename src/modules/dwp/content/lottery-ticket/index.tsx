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
      title: 'YOUR CHANCE FOR A FREE LIQUOR BOTTLE AT DWP!',
      desc: '',
    },
    {
      title:
        'Go purchase a minimum of 5 DWPXV tokens on FOOMA, and you`re in the running to win a FREE Liquor Bottle!',
      desc: '',
    },
    {
      title:
        'We`re selecting 26 lucky winners from the participants. Act fast and get ready to celebrate at DWP 2023!',
      desc: '',
    },
  ];

  const dataTnc: TRenderContent[] = [
    {
      title:
        'Top up at least 5 tokens on FOOMA for a chance to win 1 of 26 FREE Liquor Bottles.',
      desc: '',
    },
    {
      title: 'Each purchase of 5 tokens gives you 1 entry into the prize draw.',
      desc: '',
    },
    {
      title:
        'For 26 lucky winners will get a FREE Liquor Bottle, chosen randomly.',
      desc: '',
    },
    {
      title: 'You can`t swap the prize for cash or anything else.',
      desc: '',
    },
    {
      title:
        'This campaign runs from November 6th, 2023 to November 30th, 2023.',
      desc: '',
    },
    {
      title:
        'Winners will be announced Weekly (Nov 17th, Nov 24th, and Dec 1st 2023) on FOOMA Instagram. Winners also be notified through the contact information used for token purchase.',
      desc: '',
    },
    {
      title:
        'If there`s fraud, technical problems, or issues beyond our control, Fooma might cancel or change the promo.',
      desc: '',
    },
    {
      title: 'By participating, entrants agree to these terms and conditions.',
      desc: '',
    },
    {
      title:
        'Kindly note that winners are not allowed to refund the tokens used to enter the giveaway. However, any additional tokens beyond that can be refunded.',
      desc: '',
    },
    {
      title:
        'Participants must be 21 years of age or older. FOOMA isn`t responsible for any losses or injuries related to this promotion or prize use.',
      desc: '',
    },
  ];

  return (
    <>
      <Seo
        seoTitle="DWP | Lottery Ticket"
        seoDesc=""
        seoSlug="dwp-lt"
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
