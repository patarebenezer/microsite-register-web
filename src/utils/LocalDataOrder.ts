import {
  WTFPickup,
  WTFTopupToken,
  WTFTracking,
  howToOrder1Roc,
  howToOrder2Roc,
  howToOrder3Roc,
  orderMarlo1,
  orderMarlo2,
  orderMarlo3,
  orderMarlo4,
  orderMarlo5,
  orderOctobeerfeast1,
  orderOctobeerfeast2,
  orderOctobeerfeast3,
} from '@configs/Images';

export type TRenderContent = {
  title: string;
  desc: string;
  image?: any;
};

export const dataWtf: TRenderContent[] = [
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

export const dataMarlo: TRenderContent[] = [
  {
    title: 'Tap the Order Food & Drink Button in the Landing page',
    desc: '',
    image: orderMarlo1,
  },
  {
    title: 'Choose the area (General Admission, or Eat & Beats)',
    desc: '',
    image: orderMarlo2,
  },
  {
    title: 'Open the Menu & Choose the food',
    desc: '',
    image: orderMarlo3,
  },
  {
    title: 'Add any notes (we can customize it for you!)',
    desc: '',
    image: orderMarlo4,
  },
  {
    title: 'Pay & wait for the notification that your food is ready!',
    desc: '',
    image: orderMarlo5,
  },
];

export const dataDWP: TRenderContent[] = [
  {
    title: 'Tap the Order Food & Drink Button in the Landing page',
    desc: '',
    image: orderMarlo1,
  },
  {
    title: 'Choose the area (General Admission, or Eat & Beats)',
    desc: '',
    image: orderMarlo2,
  },
  {
    title: 'Open the Menu & Choose the food',
    desc: '',
    image: orderMarlo3,
  },
  {
    title: 'Add any notes (we can customize it for you!)',
    desc: '',
    image: orderMarlo4,
  },
  {
    title: 'Pay & wait for the notification that your food is ready!',
    desc: '',
    image: orderMarlo5,
  },
];

export const dataOctobeerfeast: TRenderContent[] = [
  {
    title: 'You can order for pick-up with event Token.',
    desc: 'Kamu dapat memesan makanan & minuman untuk diambil di tempat dengan Token event.',
    image: '',
  },
  {
    title:
      'You can top up your Token from “event screen” or “pick up cart detail screen”.',
    desc: 'Kamu dapat melakukan top up Token melalui "event screen" atau "pick up cart detail screen"',
    image: orderOctobeerfeast1,
  },
  {
    title:
      'You can order pick up by scanning qr code in provided in the area or you can choose which area you’d like to order from to see the list.',
    desc: 'Kamu dapat memesan untuk diambil di tempat dengan memindai kode QR yang tersedia di area tersebut atau dengan memilih area yang diinginkan untuk melihat menu makanan & minuman yang tersedia.',
    image: orderOctobeerfeast2,
  },
  {
    title:
      'Once your order are in, you will be given notification to pick up your order when it is ready.',
    desc: 'Setelah pesananmu diterima, Kamu akan menerima pemberitahuan untuk mengambil pesananmu ketika sudah siap.',
    image: orderOctobeerfeast3,
  },
];

export const dataROC: TRenderContent[] = [
  {
    title: 'You can order for pick-up with your balance.',
    desc: 'Kamu dapat memesan makanan & minuman untuk diambil di tempat dengan balance yang sudah kamu top up.',
    image: '',
  },
  {
    title:
      'You can top up your balance from “event screen” or “pick up cart detail screen”.',
    desc: 'Kamu dapat melakukan top up balance melalui "event screen" atau "pick up cart detail screen"',
    image: howToOrder1Roc,
  },
  {
    title:
      'You can order pick up by scanning qr code in provided in the area or you can choose which area you’d like to order from to see the list.',
    desc: 'Kamu dapat memesan untuk diambil di tempat dengan memindai kode QR yang tersedia di area tersebut atau dengan memilih area yang diinginkan untuk melihat menu makanan & minuman yang tersedia.',
    image: howToOrder2Roc,
  },
  {
    title:
      'Once your order are in, you will be given notification to pick up your order when it is ready.',
    desc: 'Setelah pesananmu diterima, Kamu akan menerima pemberitahuan untuk mengambil pesananmu ketika sudah siap.',
    image: howToOrder3Roc,
  },
];

export const dataSOD: TRenderContent[] = [
  {
    title: 'You can order for pick-up with your balance.',
    desc: 'Kamu dapat memesan makanan & minuman untuk diambil di tempat dengan balance yang sudah kamu top up.',
    image: '',
  },
  {
    title:
      'You can top up your balance from “event screen” or “pick up cart detail screen”.',
    desc: 'Kamu dapat melakukan top up balance melalui "event screen" atau "pick up cart detail screen"',
    image: howToOrder1Roc,
  },
  {
    title:
      'You can order pick up by scanning qr code in provided in the area or you can choose which area you’d like to order from to see the list.',
    desc: 'Kamu dapat memesan untuk diambil di tempat dengan memindai kode QR yang tersedia di area tersebut atau dengan memilih area yang diinginkan untuk melihat menu makanan & minuman yang tersedia.',
    image: howToOrder2Roc,
  },
  {
    title:
      'Once your order are in, you will be given notification to pick up your order when it is ready.',
    desc: 'Setelah pesananmu diterima, Kamu akan menerima pemberitahuan untuk mengambil pesananmu ketika sudah siap.',
    image: howToOrder3Roc,
  },
];
