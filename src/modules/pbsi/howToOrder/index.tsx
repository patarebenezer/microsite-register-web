import React from 'react';

import { useTranslation } from 'next-i18next';

import SEO from '@components/Seo';
import Image, { StaticImageData } from 'next/image';
import { PBSIPickup, PBSITopupToken, PBSITracking } from '@configs/Images';

type TRenderContent = {
  title: string;
  desc: string;
  image?: StaticImageData;
};

export default function PBSIH2OModule() {
  const { i18n } = useTranslation('');

  const data: TRenderContent[] = [
    {
      title: 'You can order for pick-up with event token.',
      desc: 'Kamu dapat memesan makanan & minuman untuk diambil di tempat dengan token event.',
    },
    {
      title:
        'You can top up your token from “event screen” or “pick up cart detail screen”.',
      desc: 'kamu dapat melakukan top up token melalui "event screen" atau "pick up cart detail screen"',
      image: PBSITopupToken,
    },
    {
      title:
        'You can order pick up by scanning qr code in provided in the area or you can choose which area you’d like to order from to see the list.',
      desc: 'kamu dapat memesan untuk diambil di tempat dengan memindai kode QR yang tersedia di area tersebut atau dengan memilih area yang diinginkan untuk melihat menu makanan & minuman yang tersedia.',
      image: PBSIPickup,
    },
    {
      title:
        'Once your order are in, you will be given notification to pick up your order when it is ready.',
      desc: 'Setelah pesananmu diterima, Kamu akan menerima pemberitahuan untuk mengambil pesananmu ketika sudah siap.',
      image: PBSITracking,
    },
  ];

  return (
    <>
      <SEO
        seoTitle="PBSI | How to Order"
        seoDesc=""
        seoSlug="pbsi-h2o"
        seoLang={i18n.language}
      />
      <div className="bg-[#FFF9ED] space-y-8 text-[#1A1A1A] w-full min-h-[100svh] py-4 px-6 max-w-xl mx-auto text-base">
        <ul className="list-decimal pl-4 space-y-4">
          {data?.map((content: TRenderContent, idx: number) => (
            <>
              <li key={idx}>
                <div className="font-bold">{content?.title}</div>
                <div className="font-normal">{content?.desc}</div>
              </li>
              {content?.image && (
                <div className="relative w-[calc(100%+24px)] py-2 -ml-6">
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
