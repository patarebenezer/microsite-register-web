import React, { useMemo } from 'react';
import { useTranslation } from 'next-i18next';
import SEO from '@components/Seo';
import { TDataContent, dataOctobeerfeast } from '@utils/LocalDataAbout';

function hexToRgb(hex: any) {
  // Konversi hex ke RGB
  const bigint = parseInt(hex.slice(1), 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `${r}, ${g}, ${b}`;
}

export default function EventTermConditionModule({
  slug = '',
  bgcolor = '',
  textcolor = '',
}) {
  const { i18n } = useTranslation('');
  const hexColor = `#${bgcolor}`;
  const hexColorText = `#${textcolor}`;
  const bgColors = `rgb(${hexToRgb(hexColor)})`;
  const textColors = `rgb(${hexToRgb(hexColorText)})`;

  let localData: TDataContent[] = [];

  const data: TDataContent[] = useMemo(
    () => [
      {
        title: 'DJAKARTA WAREHOUSE PROJECT',
        data: [
          {
            content:
              'Djakarta Warehouse Project began its journey in 2008 as merely a club event that took place in Jakarta’s renowned Blowfish club called Blowfish Warehouse Project. The festival upholds one of the most consequential values that Indonesia possesses; diversity. A wide spectrum of sub-genres under the dance music category are given a platform through the multiple stages in the festival, one of them being the bird-shaped main stage called ‘Garuda Land’ inspired by the country’s coat of arms, Garuda Pancasila.',
          },
          {
            content:
              'Throughout its ten editions, some of the world’s biggest acts have graced the stages of Djakarta Warehouse Project including Calvin Harris, Steve Aoki, Carl Cox, Skrillex, Tiesto, Diplo, Major Lazer, Martin Garrix, David Guetta, Armin van Buuren, Axwell x Ingrosso, and DJ Snake, amongst many. Starting from 2010, the festival has been held annually in the month of December as a one-day festival until it expanded into a two-day festival in 2014 and welcomed the world’s biggest paint party, Life in Color.',
          },
          {
            content:
              'In 2015, Djakarta Warehouse Project was crowned ‘The Best EDM Festival of 2015’ by EDM Sauce. In 2016, the festival saw more than 20,000 international attendees from 39 countries around the globe over the course of two days. The festival has also hosted the Asian debut of Barcelona’s Elrow touring concept in 2017 with its very own special stage and spectacle of colours. In the same year, hip hop acts made their debut at the festival as the entire 88rising clan and Desiigner descended to the festival. In 2018, the festival made a triumphant return for its 10th Anniversary Edition on 7, 8 & 9 December 2018 at GWK Cultural Park, Bali for its first ever 3-day edition. A record-breaking homecoming celebration took place at JiExpo Kemayoran, Jakarta, on 13, 14 & 15 December 2019, drawing over 90,000 attendee.',
          },
          {
            content:
              'After two years of being held virtually until 2021 with DWPV and DWPV 2.0 , 2022 saw the return of the offline version of Djakarta Warehouse Project, missed by many, this epic comeback succeeded at drawing attendees from over 34 countries across 3 days.',
          },
          {
            content:
              'Djakarta Warehouse Project #DWPXV is celebrating the 15th anniversary this December, this edition is not just about the music; it’s about unity, diversity, and the shared love for electronic music that has brought us all together over the years and set to take place from 8-10 December 2023 in GWK Cultural Park, Bali, Indonesia.',
          },
        ],
      },
    ],
    [],
  );

  switch (slug?.toLocaleLowerCase()) {
    case 'octobeerfeast':
      localData = dataOctobeerfeast;
      break;
    default:
      localData = data;
      break;
  }

  let bgColor = bgColors ? bgColors : '#060D2C';
  let textColor = textColors ? textColors : '#FFF';

  const RenderHeader = useMemo(() => {
    if (slug) {
      return (
        <>
          <SEO
            seoTitle={`${slug} | About`}
            seoDesc=""
            seoSlug={`${slug} about`}
            seoLang={i18n.language}
          />
          <div
            style={{ backgroundColor: bgColor, color: textColor }}
            className={`w-screen h-screen`}
          >
            <div
              className={`w-full max-w-xl h-full mx-auto p-5 overflow-auto space-y-4`}
            >
              <div className="ml-4">
                <div
                  className="text-xl text-left"
                  dangerouslySetInnerHTML={{
                    __html: localData?.[0]?.title?.replace('\n', '<br />'),
                  }}
                />
                {localData?.[0]?.data?.map(
                  (_data: TDataContent, _indexData: number) => (
                    <div className="my-4" key={_indexData}>
                      <div className="text-sm font-normal leading-5">
                        {_data?.content}
                      </div>
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>
        </>
      );
    }
  }, [bgColor, i18n.language, localData, slug, textColor]);

  const RenderMain = useMemo(() => <>{RenderHeader}</>, [RenderHeader]);
  return RenderMain;
}
