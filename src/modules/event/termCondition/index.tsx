import React, { useMemo } from 'react';
import { useTranslation } from 'next-i18next';
import SEO from '@components/Seo';
import {
  TDataContent,
  dataMarlo,
  dataWtf,
  dataDWP,
  dataOctobeerfeast,
  dataROC,
  TDataContentFaq,
} from '@utils/LocalDataTerm';
import { dataSOD } from '@utils/LocalDataFaq';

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
  let localDataFaq: TDataContentFaq[] = [];

  const data: TDataContent[] = useMemo(
    () => [
      {
        content: `All food and beverage transactions within the ${slug} area must use Token as the payment currency`,
      },
      {
        content:
          'Fooma’s Token will be in digital form and stored within the app for a limited time period',
      },
      {
        content:
          'The minimum top-up value for Token is 4 Tokens or equal to IDR 120,000.',
      },
      { content: 'All transactions are absolute and irrevocable' },
      {
        content:
          'Token cannot be transferred or given to others. Token can only be used by the owner of the associated account in Fooma’s application',
      },
      {
        content:
          'Token is different from E-Token. Token is made exclusively by Fooma & only available in Fooma’s application. While E-Token is made by Loket.com and stored in the RFID bracelet',
      },
      {
        content:
          'Token cannot be transferred or refunded to E-Token or vice versa. Token is only refundable to Indonesian Rupiah',
      },
      {
        content: `Token stored within Fooma will only be applicable for use based on the ${slug} effective dates`,
      },
      {
        content:
          'Token may be refunded at the Refund Booth and Refund period will follow ticket’s eligibility',
      },
      {
        content: 'Max. Refund = 100 Tokens (IDR 3,000,000)',
      },
      {
        content: 'Refund booth',
        children: ['Will open from 08.00 PM - 22:00 AM'],
      },
      {
        content:
          'Refund booth is located beside the locker area near the General Admission (GA) entrance gate in Zone 12 of GBK',
      },
      {
        content: 'Each Token may only be refunded once',
      },
    ],
    [slug],
  );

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
    case 'rex-orange-country-2023':
      localData = dataROC;
      break;
    case 'scream-of-dance':
      localDataFaq = dataSOD;
      break;
    case 'scream-or-dance':
      localDataFaq = dataSOD;
      break;
    default:
      localData = data;
      break;
  }

  let bgColor = bgColors ? bgColors : '#060D2C';
  let textColor = textColors ? textColors : '#FFF';

  const RenderHeader = useMemo(() => {
    if (slug === 'scream-or-dance' || slug === 'scream-of-dance') {
      return (
        <>
          <SEO
            seoTitle={`${slug} | FAQ`}
            seoDesc=""
            seoSlug={`${slug}h2o`}
            seoLang={i18n.language}
          />
          <div
            style={{ backgroundColor: bgColor, color: textColor }}
            className={`w-screen h-screen`}
          >
            <div
              className={`w-full max-w-xl h-full mx-auto p-5 overflow-auto space-y-4`}
            >
              {localDataFaq?.map(
                (_data: TDataContentFaq, _indexData: number) => (
                  <div key={_indexData} className="space-y-4">
                    <div className="text-xl font-black">{_data?.title}</div>

                    <div className="text-base ml-4">
                      <ol className="list-decimal space-y-4">
                        {_data?.content?.map?.(
                          (
                            _languages: TDataContentFaq[],
                            _indexContent: number,
                          ) => (
                            <li key={_indexContent} className="space-y-4">
                              {_languages?.map(
                                (
                                  _language: TDataContentFaq,
                                  _indexContent: number,
                                ) => (
                                  <div
                                    key={_indexContent}
                                    className="space-y-1"
                                  >
                                    {_language?.title && (
                                      <div className="font-bold">
                                        {_language?.title}
                                      </div>
                                    )}

                                    {_language?.description && (
                                      <div className="font-normal">
                                        {_language?.description}
                                      </div>
                                    )}

                                    {_language?.lists && (
                                      <div className="ml-4">
                                        <ul className="list-disc">
                                          {_language?.lists?.map(
                                            (
                                              _list: string,
                                              _indexList: number,
                                            ) => (
                                              <li key={_indexList}>{_list}</li>
                                            ),
                                          )}
                                        </ul>
                                      </div>
                                    )}
                                  </div>
                                ),
                              )}
                            </li>
                          ),
                        )}
                      </ol>
                    </div>
                  </div>
                ),
              )}
            </div>
          </div>
        </>
      );
    } else {
      return (
        <>
          <SEO
            seoTitle={`${slug} | Term and Condition`}
            seoDesc=""
            seoSlug={`${slug}tnc`}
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
                <ol className="space-y-4 list-decimal">
                  {localData?.map((_data: TDataContent, _indexData: number) => (
                    <li key={_indexData}>
                      <div className="text-base">{_data?.content}</div>
                      {_data?.children && (
                        <ol className="ml-4 list-disc">
                          {_data?.children?.map(
                            (_child: string, _index: number) => (
                              <li key={_index}>{_child}</li>
                            ),
                          )}
                        </ol>
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </>
      );
    }
  }, [bgColor, i18n.language, localData, localDataFaq, slug, textColor]);

  const RenderMain = useMemo(() => <>{RenderHeader}</>, [RenderHeader]);
  return RenderMain;
}
