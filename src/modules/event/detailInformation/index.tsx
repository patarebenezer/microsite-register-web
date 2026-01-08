import React, { useMemo } from 'react';
import { useTranslation } from 'next-i18next';
import SEO from '@components/Seo';
import { TDataContent } from '@utils/LocalDataDetailInformation';

function hexToRgb(hex: any) {
  // Konversi hex ke RGB
  const bigint = parseInt(hex.slice(1), 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `${r}, ${g}, ${b}`;
}

export default function DetailInformationModule({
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

  let localData: TDataContent[] = [];

  const data1: TDataContent[] = [
    {
      title: 'TOP UP MINIMUM OF 5 TOKENS WILL GET FREE LIQUOR BOTTLE (RAFFLE)',
      content: [
        'Top up at least 5 tokens on FOOMA for a chance to win 1 of 26 FREE Alcohol Bottles.',
        'Each purchase of 5 tokens gives you 1 entry into the prize draw.',
        'For 26 lucky winners will get a FREE Liquor Bottle, chosen randomly.',
        "You can't swap the prize for cash or anything else.",
        'This campaign runs from November 6th, 2023 to November 30th, 2023.',
        'Winners will be announced Weekly (Nov 17th, Nov 24th, and Dec 1st 2023) on FOOMA Instagram. Winners also be notified through the contact information used for token purchase.',
        "If there's fraud, technical problems, or issues beyond our control, Fooma might cancel or change the promo.",
        'By participating, entrants agree to these terms and conditions.',
        'Kindly note that winners are not allowed to refund the tokens used to enter the giveaway. However, any additional tokens beyond that can be refunded.',
        "FOOMA isn't responsible for any losses or injuries related to this promotion or prize use.",
      ],
    },
    {
      title: 'TOP UP MINIMUM OF 50 TOKENS AT FOOMA AND GET FREE MERCHANDISE',
      content: [
        'Top up a minimum of 50 tokens on FOOMA for a chance to win special DWP merchandise from Monstore.',
        'This promo is for the first 50 users to top up their tokens on FOOMA.',
        'The promo runs from November 6th to November 30th, 2023.',
        'Winners will be announced on November 30th, 2023 and will contacted through the information used for token purchases.',
        'The DWP merchandise is available while stocks last.',
        'FOOMA can change or end the promo if unexpected things happen.',
        'Kindly note that to enter the giveaway, participants must top up a minimum of 50 tokens. Winners are not allowed to refund the 50 tokens used to enter the giveaway. However, any additional tokens beyond that can be refunded.',
      ],
    },
  ];

  const data2: TDataContent[] = [
    {
      title:
        'TOP UP MINIMUM OF 10 TOKENS ON FOOMA AND GET FREE 1 TOKEN (FOR THE FIRST 300 PARTICIPANTS',
      content: [
        'Top up a minimum of 10 Tokens on FOOMA for a chance to get a free 1 Token.',
        'This promo is for the first 300 participants to top up their tokens on FOOMA. ',
        'This promo runs from December 6th to December 9th, 2023.',
        'A free Token will be automatically injected into participant accounts, with a maximum H+1 after payment.',
        'A free Token is available while quotas last.',
        'FOOMA can change or end the promo if unexpected things happen.',
        'Kindly note that participants are not allowed to refund the 10 tokens used to enter this program. However, any additional tokens beyond that can be refunded.',
      ],
    },
  ];

  const defaultData: TDataContent[] = [
    {
      title: 'TOP UP MINIMUM OF 5 TOKENS WILL GET FREE LIQUOR BOTTLE (RAFFLE)',
      content: [
        'Top up at least 5 tokens to FOOMA for a chance to win 1 of 30 FREE Vodka Bottles.',
        'Each purchase of 5 tokens gives you 1 entry into the prize draw.',
        'For 30 lucky winners will get a FREE Vodka Bottle, chosen randomly.',
        "You can't swap the prize for cash or anything else.",
        'The promo runs from November 6th, 2023, to November 30th, 2023.',
        'Winners will be announced on December 5th, 2023, and notified through the contact information used for token purchase.',
        "If there's fraud, technical problems, or issues beyond our control, Fooma might cancel or change the promo.",
        'By participating, entrants agree to these terms and conditions.',
        "FOOMA isn't responsible for any losses or injuries related to this promotion or prize use.",
      ],
    },
    {
      title: 'TOP UP MINIMUM 50 TOKEN GET FREE MERCHANDISE',
      content: [
        'Top up a minimum of 50 tokens on FOOMA for a chance to win special DWP merchandise from Monstore.',
        'This promo is for the first 100 people to top up their tokens on FOOMA.',
        'The promo runs from November 6th to November 30th, 2023.',
        'Winners will be announced on December 5th, 2023, and contacted through the information used for token purchases.',
        'The DWP merchandise is available while stocks last.',
        'FOOMA can change or end the promo if unexpected things happen.',
      ],
    },
  ];

  switch (slug?.toLocaleLowerCase().toString().trim()) {
    case '1700023973517':
    case '1700025039048':
      localData = data1;
      break;
    case '1701581186456':
    case '1701863372566':
      localData = data2;
      break;
    //* depend programId
    // TODO
    // case '1111':
    //   localData = data2;
    //   break;
    default:
      localData = defaultData;
      break;
  }
  const RenderHeader = useMemo(() => {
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
          className="w-screen h-screen"
        >
          <div className="w-full max-w-xl h-full mx-auto p-5 overflow-auto space-y-10">
            {localData?.map((_data: TDataContent, _indexData: number) => (
              <div key={_indexData} className="space-y-4">
                <div className="text-xl font-black leading-loose">
                  {_data?.title}
                </div>

                <div className="text-base ml-4">
                  <ol className="list-decimal space-y-4">
                    {_data?.content?.map(
                      (_description, _indexDescription: number) => (
                        <li
                          key={_indexDescription}
                          className="space-y-2 leading-7"
                        >
                          <div className="font-normal">{_description}</div>
                        </li>
                      ),
                    )}
                  </ol>
                </div>
              </div>
            ))}
          </div>
        </div>
      </>
    );
  }, [slug, i18n.language, localData, bgColor, textColor]);

  const RenderMain = useMemo(() => <>{RenderHeader}</>, [RenderHeader]);
  return RenderMain;
}
