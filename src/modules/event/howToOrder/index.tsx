import React, { useMemo } from 'react';

import { useTranslation } from 'next-i18next';

import SEO from '@components/Seo';
import Image from 'next/image';
import {
  TRenderContent,
  dataDWP,
  dataMarlo,
  dataOctobeerfeast,
  dataROC,
  dataSOD,
  dataWtf,
} from '@utils/LocalDataOrder';
import { WTFPickup, WTFTopupToken, WTFTracking } from '@configs/Images';

function hexToRgb(hex: any) {
  // Konversi hex ke RGB
  const bigint = parseInt(hex.slice(1), 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `${r}, ${g}, ${b}`;
}

export default function EventHowToOrderModule({
  slug = '',
  bgcolor = '',
  textcolor = '',
}) {
  const { i18n } = useTranslation('');
  const hexColor = `#${bgcolor}`;
  const hexColorText = `#${textcolor}`;
  const bgColors = `rgb(${hexToRgb(hexColor)})`;
  const textColors = `rgb(${hexToRgb(hexColorText)})`;

  let bgColor = bgColors ? bgColors : '#060D2C';
  let textColor = textColors ? textColors : '#FFF';
  let localData: TRenderContent[] = [];

  const data: TRenderContent[] = [
    {
      title: 'You can order for pick-up with event token.',
      desc: 'Kamu dapat memesan makanan & minuman untuk diambil di tempat dengan token event.',
    },
    {
      title:
        'You can top up your token from “event screen” or “pick up cart detail screen”.',
      desc: 'kamu dapat melakukan top up token melalui "event screen" atau "pick up cart detail screen"',
      image: WTFTopupToken,
    },
    {
      title:
        'You can order pick up by scanning qr code in provided in the area or you can choose which area you’d like to order from to see the list.',
      desc: 'kamu dapat memesan untuk diambil di tempat dengan memindai kode QR yang tersedia di area tersebut atau dengan memilih area yang diinginkan untuk melihat menu makanan & minuman yang tersedia.',
      image: WTFPickup,
    },
    {
      title:
        'Once your order are in, you will be given notification to pick up your order when it is ready.',
      desc: 'Setelah pesananmu diterima, Kamu akan menerima pemberitahuan untuk mengambil pesananmu ketika sudah siap.',
      image: WTFTracking,
    },
  ];

  switch (slug?.toLocaleLowerCase()) {
    case 'wtf':
      localData = dataWtf;
      break;
    case 'marlo-altitude':
      localData = dataMarlo;
      break;
    case 'dwp':
      localData = dataDWP;
      break;
    case 'octobeerfeast':
      localData = dataOctobeerfeast;
      break;
    case 'oktobeerfeast':
      localData = dataOctobeerfeast;
      break;
    case 'rex-orange-country-2023':
      localData = dataROC;
      break;
    case 'scream-of-dance':
      localData = dataSOD;
      break;
    case 'scream-or-dance':
      localData = dataSOD;
      break;
    default:
      localData = data;
      break;
  }
  const RenderHeader = useMemo(() => {
    return (
      <>
        <SEO
          seoTitle={`${slug} | How To Order`}
          seoDesc=""
          seoSlug={`${slug}h2o`}
          seoLang={i18n.language}
        />
        <div
          style={{ backgroundColor: bgColor, color: textColor }}
          className={`space-y-8 w-full min-h-[100svh] py-4 px-6 max-w-xl mx-auto text-base`}
        >
          <ul className="pl-4 space-y-4 list-decimal">
            {localData?.map((content: TRenderContent, idx: number) => (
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
  }, [bgColor, i18n.language, localData, slug, textColor]);

  const RenderMain = useMemo(() => <>{RenderHeader}</>, [RenderHeader]);
  return RenderMain;
}
