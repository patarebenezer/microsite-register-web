import React from 'react';
import { useTranslation } from 'next-i18next';
import SEO from '@components/Seo';

type TDataContent = {
  content: string;
  children?: string[];
};

export default function WTFTnCModule() {
  const { i18n } = useTranslation('');

  const data: TDataContent[] = [
    {
      content:
        'All food and beverage transactions within the WTF23 area must use Token as the payment currency',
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
      content:
        'Token stored within Fooma will only be applicable for use based on the WTF effective dates',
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
      children: [
        'Day 1 will open from 08.00 PM - 02:00 AM',
        'Day 2 will open from 08.00 PM - 02:00 AM',
        'Day 3 will open from 08.00 PM - 02:00 AM',
      ],
    },
    {
      content:
        'Refund booth is located beside the locker area near the General Admission (GA) entrance gate in Zone 12 of GBK',
    },
    {
      content: 'Each Token may only be refunded once',
    },
    {
      content:
        'Wristband must remain worn on the wrist at the time of token refund as verification',
    },
    {
      content:
        'Wristband that has been removed and/or cut is not eligible for a token refund',
    },
  ];

  return (
    <>
      <SEO
        seoTitle="We The Fest | Term and Condition"
        seoDesc=""
        seoSlug="wtf-tnc"
        seoLang={i18n.language}
      />
      <div className="w-screen h-screen bg-[#FEFFD3]">
        <div className="w-full max-w-xl h-full mx-auto p-5 text-[#1A1A1A]/80 overflow-auto space-y-4">
          <div className="ml-4">
            <ol className="space-y-4 list-decimal">
              {data?.map((_data: TDataContent, _indexData: number) => (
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
