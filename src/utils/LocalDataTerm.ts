export type TDataContent = {
  content: string;
  children?: string[];
};
export type TDescription = string | React.ReactElement;
export type TContentFaq = {
  title: string;
  description: TDescription;
  lists?: string[];
};
export type TDataContentFaq = {
  title: string;
  content: any;
  description?: TDescription;
  lists?: string[];
};

export const dataWtf: TDataContent[] = [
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

export const dataMarlo: TDataContent[] = [
  {
    content:
      'All food and beverage transactions within the Altitude area must use Token as the payment currency',
  },
  {
    content:
      'Fooma’s Token will be in digital form and stored within the app for a limited time period',
  },
  {
    content:
      'The minimum top-up value for a Token is 5 Tokens or equal to IDR 250,000.',
  },
  { content: 'All transactions are absolute and irrevocable' },
  {
    content:
      'Tokens cannot be transferred or given to others. The token can only be used by the owner of the associated account in Fooma’s application',
  },
  {
    content:
      'Token stored within Fooma will only be applicable for use based on the Altitude effective dates',
  },
  {
    content: 'The token may be refunded at the Refund Booth',
  },
  {
    content: 'Max. Refund = 100 Tokens (IDR 5,000,000)',
  },
  {
    content: 'The refund booth will open from 23.00 PM - 04:00 AM',
  },
  {
    content:
      'Wristband must remain worn on the wrist at the time of token refund as verification',
  },
  // {
  //   content: 'Refund booth',
  //   children: [
  //     'Day 1 will open from 08.00 PM - 02:00 AM',
  //     'Day 2 will open from 08.00 PM - 02:00 AM',
  //     'Day 3 will open from 08.00 PM - 02:00 AM',
  //   ],
  // },
  {
    content:
      'Wristband that has been removed and/or cut is not eligible for a token refund',
  },
];

export const dataDWP: TDataContent[] = [
  {
    content:
      'All food and beverage transactions within the #DWPXV area must use Token as the payment currency',
  },
  {
    content:
      'Fooma’s Token will be in digital form and stored within the app for a limited time period',
  },
  {
    content:
      'The minimum top-up value for a Token is 3 Tokens or equal to IDR 150,000.',
  },
  { content: 'All transactions are absolute and irrevocable' },
  {
    content:
      'Tokens cannot be transferred or given to others. The token can only be used by the owner of the associated account in Fooma’s application',
  },
  {
    content:
      'Token stored within Fooma will only be applicable for use based on the #DWPXV effective dates (December 8th, 9th, 10th, 2023)',
  },
  {
    content: 'The token may be refunded at the Refund Booth',
  },
  {
    content: 'Max. Refund = 100 Tokens (IDR 5,000,000)',
  },
  {
    content: 'The refund booth will open from 00.00 PM - 04:00 AM',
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

export const dataOctobeerfeast: TDataContent[] = [
  {
    content:
      'First Drink Charge is eligible for Free Flow Beer, Free Flow Beer will be available at 17:00 - 19:00 at Pizza e Birra booth and mini bar.',
  },
  {
    content:
      'All food and beverages transactions within Oktobeerfeast event must use Token as the payment currency.',
  },
  {
    content:
      'Fooma’s Token will be in digital form and stored within the app for a limited time period.',
  },
  {
    content: 'The minimum top-up value for a Token is 3 or equal to IDR 90.000',
  },
  {
    content: 'All transactions are absolute and irrevocable',
  },
  {
    content:
      'Token cannot be transferred or given to others. Token can only be used by the owner of the associated account in Fooma’s application.',
  },
  {
    content:
      'Token stored within Fooma will only be applicable for use based on the Oktobeerfeast effective dates.',
  },
  {
    content: 'The Token may be refunded at the Refund Booth',
  },
  {
    content: 'The refund booth will be open from 23.00-01.00',
  },
  {
    content:
      'Wristband must remain worn on the wrist at the time of token refund as verification',
  },
  {
    content:
      'Wristband that has been removed and/or cut is not eligible for a token refund.',
  },
];

export const dataROC: TDataContent[] = [
  {
    content:
      'All food and beverage transactions within the Rex Orange County 2023 F&B Area must use Fooma as the payment channel',
  },
  {
    content:
      'Fooma’s balance will be in digital form and stored within the app for a limited time.',
  },
  {
    content: 'There is no minimum top-up value for the balance.',
  },
  {
    content: 'All transactions are absolute and irrevocable',
  },
  {
    content:
      'Balance cannot be transferred or given to others. The balance can only be used by the owner of the associated account in Fooma’s application',
  },
  {
    content: 'The balance cannot be transferred or refunded.',
  },
  {
    content:
      'Balances stored within Fooma will only be applicable for use based on the Rex Orange County 2023 effective dates, October 14-15th 2023.',
  },
];

export const dataSOD: TDataContent[] = [
  {
    content:
      'First Drink Charge is eligible for Free Flow Beer, Free Flow Beer will be available at 17:00 - 19:00 at Pizza e Birra booth and mini bar.',
  },
  {
    content:
      'All food and beverages transactions within Scream or Dance event must use Token as the payment currency.',
  },
  {
    content:
      'Fooma’s Token will be in digital form and stored within the app for a limited time period.',
  },
  {
    content:
      'The minimum top-up value for a Token is 4 or equal to IDR 120.000',
  },
  {
    content: 'All transactions are absolute and irrevocable',
  },
  {
    content:
      'Token cannot be transferred or given to others. Token can only be used by the owner of the associated account in Fooma’s application.',
  },
  {
    content:
      'Token stored within Fooma will only be applicable for use based on the Scream or Dance effective dates.',
  },
  {
    content: 'The Token may be refunded at the Refund Booth',
  },
  {
    content: 'The refund booth will be open from 23.00-01.00',
  },
  {
    content:
      'Wristband must remain worn on the wrist at the time of token refund as verification',
  },
  {
    content:
      'Wristband that has been removed and/or cut is not eligible for a token refund.',
  },
];
