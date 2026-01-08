import React from 'react';

import { useTranslation } from 'next-i18next';

import SEO from '@components/Seo';
import Image, { StaticImageData } from 'next/image';
import {
  lineUpNifra,
  lineUpMatrick,
  lineUpMarlo,
  lineup,
} from '@configs/Images';

type TRenderContent = {
  name: string;
  time: string;
  image?: StaticImageData;
};

export default function WTFH2OModule() {
  const { i18n } = useTranslation('');

  const data: TRenderContent[] = [
    {
      name: 'Nifra',
      time: '20:00 \n WIB',
      image: lineUpNifra,
    },
    {
      name: 'Matrick',
      time: '21:30 \n WIB',
      image: lineUpMatrick,
    },
    {
      name: 'MaRLo',
      time: '23:30 \n WIB',
      image: lineUpMarlo,
    },
  ];

  return (
    <>
      <SEO
        seoTitle="Marlo | Line Up"
        seoDesc=""
        seoSlug="wtf-h2o"
        seoLang={i18n.language}
      />
      <div className="bg-[#060D2C] text-[#FFFFFF] w-full min-h-screen py-4 max-w-xl mx-auto text-base">
        {/* <div className="pt-5">
          <div className="border-b border-dashed border-[#FFFFFF]/30">
            <div className="flex justify-end text-right">
              Open Gate: Meet &amp; Greet MaRLo
            </div>
            <div className="flex justify-end text-right text-[#FFFFFF]/80 mb-4">
              19:00 - 20:00 WIB
            </div>
          </div>
          {data?.map((content: TRenderContent, idx: number) => (
            <>
              <div className="border-b border-dashed py-4 border-[#FFFFFF]/30 flex items-center justify-between">
                <div className="text-[#FFFFFF] flex items-center">
                  {content?.image && (
                    <div className="[64px] py-2 ">
                      <Image src={content?.image} alt="" />
                    </div>
                  )}
                  <div className="mr-4 ml-4">{content?.name}</div>
                  {content?.name === 'MaRLo' && (
                    <div className="[24px] mt-1">
                      <Image src={star} alt="" />
                    </div>
                  )}
                </div>
                <div
                  className="text-[#FFFFFF]/80 text-right"
                  dangerouslySetInnerHTML={{
                    __html: content?.time.replace('\n', '<br />'),
                  }}
                />
              </div>
            </>
          ))}

          <div className="flex justify-end text-right mt-4">Clear Area</div>
          <div className="flex justify-end text-right text-[#FFFFFF]/80 mb-4">
            03:30 - 04:00 WIB
          </div>
        </div> */}
        <Image src={lineup} alt="" />
      </div>
    </>
  );
}
