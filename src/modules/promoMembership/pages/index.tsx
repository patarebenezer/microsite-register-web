import React, { useMemo } from 'react';
import { BaseContainer } from '@components/index';
import Image from 'next/image';
import {
  BannerPromoMembership,
  BannerPromoMembershipMisterAladin,
  BannerPromoMembershipFHP,
  BannerPromoMembershipScout,
  ReyId,
  NXTPUSH,
  LokaBanner,
  CoinCashback,
  DiscountOngkir,
  EventTalent,
  EventTiamo,
  PorkBelly,
  TuesdayPasta,
  Serba35K,
  Futr,
  Kedo,
  MrFox,
  STP,
  Bengkel,
  SMI,
  Here,
  Japfa,
  Toscana,
  EmtekGroup,
  Sanskara,
  EventGoShip,
  EventMrFox,
  EventRamadhan,
  Ramadhan2023,
  AlHasri,
  MDirect,
  OsteriaGia,
  TokyoBelly,
  Inare,
  EventResto,
  EventLifestyle,
  Estadana,
  NMA,
  Eastventures,
  Hippi,
  EventSoho,
  EventThrTokbel,
  SkyeRare,
  SohoMei2023,
  EventAllFoodMei,
  SehatQ,
  Shopee,
  EventVinoInBruzzo,
  EventFOXAnniversary,
  EventSOHO,
  EventSocialGarden,
  EventKitcheneteMei,
  EventPEBMei,
  EventPEBJuni,
  EventEspressoJuni,
  EventVoucher50KJuni,
  EventVoucher75KJuni,
  EventVoucher225KJuni,
  EventSweetuesday,
  EventBy1Get1,
  EventVoucher100KJuni,
  EventThurstdayWtf,
  EventFriyay,
  EventEnjoy,
  EventSogar,
  EventExclusive,
  hNmPng,
} from '@configs/Images';
import { useTranslation } from 'next-i18next';

type props = {
  slug?: string;
};

const HEADERLESS_SLUG = ['event-talent-ismaya-20', 'event-coin-cashback'];
const KITCHENETTE_SLUG = [
  'event-kitchenette-pork-belly',
  'event-kitchenette-tuesday-pasta',
];

const GENERAL_SLUG = [
  'futrphuture',
  'stp',
  'kedo',
  'bengkel',
  'smi',
  'here',
  'japfa',
  'emtek-group',
  'sanskara',
  'sehatq',
  'shopee',
  'alhasri',
  'mdirect',
  'estadana',
  'eastventures',
  'hippi',
  'nma',
  'emtek',
  'inare',
];

export default function MainDashboard({ slug = '' }: props) {
  const { t, i18n } = useTranslation('');

  let contentTerm = '';
  let contentUse = '';
  let imageBanner = BannerPromoMembershipMisterAladin;

  switch (slug?.toLocaleLowerCase()) {
    case 'smartfren':
      contentTerm = 'promo-membership-smartfren.term-list';
      contentUse = 'promo-membership-smartfren.how-list';
      imageBanner = BannerPromoMembership;
      break;
    case 'mister-aladin':
      contentTerm = 'promo-membership-mister-aladin.term-list';
      contentUse = 'promo-membership-mister-aladin.how-list';
      imageBanner = BannerPromoMembershipMisterAladin;
      break;
    case 'falcon-house':
      contentTerm = 'promo-membership-fhp.term-list';
      contentUse = 'promo-membership-fhp.how-list';
      imageBanner = BannerPromoMembershipFHP;
      break;
    case 'kawan-lama':
      contentTerm = 'promo-membership-kawan-lama.term-list';
      contentUse = 'promo-membership-kawan-lama.how-list';
      imageBanner = BannerPromoMembership;
      break;
    case 'scout':
      contentTerm = 'promo-membership-scout.term-list';
      contentUse = 'promo-membership-scout.how-list';
      imageBanner = BannerPromoMembershipScout;
      break;
    case 'emtek':
      imageBanner = EmtekGroup;
      break;
    case 'rey-id':
      contentTerm = 'promo-membership-rey-id.term-list';
      contentUse = 'promo-membership-rey-id.how-list';
      imageBanner = ReyId;
      break;
    case 'nxtpush':
      contentTerm = 'promo-membership-nxtpush.term-list';
      contentUse = 'promo-membership-nxtpush.how-list';
      imageBanner = NXTPUSH;
      break;
    case 'loka':
      contentTerm = 'promo-membership-loka.term-list';
      contentUse = 'promo-membership-loka.how-list';
      imageBanner = LokaBanner;
      break;
    case 'event-discount-ongkir':
      contentTerm = 'promo-membership-discount-ongkir.term-list';
      contentUse = 'promo-membership-discount-ongkir.how-list';
      imageBanner = DiscountOngkir;
      break;
    case 'event-coin-cashback':
      contentTerm = 'promo-membership-coin-cashback.term-list';
      contentUse = 'promo-membership-coin-cashback.how-list';
      imageBanner = CoinCashback;
      break;
    case 'event-talent-ismaya-20':
      imageBanner = EventTalent;
      break;
    case 'event-tiamo-sicilia':
      imageBanner = EventTiamo;
      break;
    case 'event-osteria-gia-april-2023':
      imageBanner = OsteriaGia;
      break;
    case 'cimb-niaga-ismaya-resto':
      imageBanner = EventResto;
      break;
    case 'cimb-niaga-ismaya-lifestyle':
      imageBanner = EventLifestyle;
      break;
    case 'event-toko-belly-april-2023':
      imageBanner = TokyoBelly;
      break;
    case 'event-serba-35-senin-kamis':
      imageBanner = Serba35K;
      break;
    case 'event-kitchenette-pork-belly':
      imageBanner = PorkBelly;
      break;
    case 'event-kitchenette-tuesday-pasta':
      imageBanner = TuesdayPasta;
      break;
    case 'futrphuture':
      imageBanner = Futr;
      break;
    case 'stp':
      imageBanner = STP;
      break;
    case 'kedo':
      imageBanner = Kedo;
      break;
    case 'event-mr-fox':
      imageBanner = MrFox;
      break;
    case 'bengkel':
      imageBanner = Bengkel;
      break;
    case 'smi':
      imageBanner = SMI;
      break;
    case 'here':
      imageBanner = Here;
      break;
    case 'japfa':
      imageBanner = Japfa;
      break;
    case 'event-vino-in-toscana':
      imageBanner = Toscana;
      break;
    case 'mr-fox-foxy-wander':
      imageBanner = EventMrFox;
      break;
    case 'go-ship-b1g1':
      imageBanner = EventGoShip;
      break;
    case 'soho-april-mei-2023':
      imageBanner = EventSoho;
      break;
    case 'tokbel-thr-mei-2023':
      imageBanner = EventThrTokbel;
      break;
    case 'mr-fox-annifoxsary-mei-2023':
      imageBanner = EventFOXAnniversary;
      break;
    case 'soho-with-no-limit-mei-2023':
      imageBanner = EventSOHO;
      break;
    case 'kitchenette-pasta-palooza-mei-2023':
      imageBanner = EventKitcheneteMei;
      break;
    case 'free-wtf-pizza-ebirra-mei-2023':
      imageBanner = EventPEBMei;
      break;
    case 'social-garden-free-gin-mei-2023':
      imageBanner = EventSocialGarden;
      break;
    case 'free-wtf-pizza-ebirra-juni-2023':
      imageBanner = EventPEBJuni;
      break;
    case 'espresso-based-drinks-juni-2023':
      imageBanner = EventEspressoJuni;
      break;
    case 'your-voucher-50k-juni-2023':
      imageBanner = EventVoucher50KJuni;
      break;
    case 'your-voucher-100k-juni-2023':
      imageBanner = EventVoucher100KJuni;
      break;
    case 'your-voucher-75k-juni-2023':
      imageBanner = EventVoucher75KJuni;
      break;
    case 'your-voucher-225k-juni-2023':
      imageBanner = EventVoucher225KJuni;
      break;
    case 'thurstyday-wtf-juni-2023':
      imageBanner = EventThurstdayWtf;
      break;
    case 'friyay-basic-juni-2023':
      imageBanner = EventFriyay;
      break;
    case 'friyay-silver-juni-2023':
      imageBanner = EventFriyay;
      break;
    case 'friyay-gold-juni-2023':
      imageBanner = EventFriyay;
      break;
    case 'friyay-diamond-juni-2023':
      imageBanner = EventFriyay;
      break;
    case 'friyay-black-juni-2023':
      imageBanner = EventFriyay;
      break;
    case 'sweetuesday-surprise-treats-juni-2023':
      imageBanner = EventSweetuesday;
      break;
    case 'by-1-get-1-snacks-juni-2023':
      imageBanner = EventBy1Get1;
      break;
    case 'enjoy-complimentary-juni-2023':
      imageBanner = EventEnjoy;
      break;
    case 'sogar-must-haves-standouts-juni-2023':
      imageBanner = EventSogar;
      break;
    case 'exclusive-20-coins-rewards':
      imageBanner = EventExclusive;
      break;
    case 'all-food-15-mei-2023':
      imageBanner = EventAllFoodMei;
      break;
    case 'vino-in-bruzzo-mei-2023':
      imageBanner = EventVinoInBruzzo;
      break;
    case 'kitchenette-ramadhan-spesial':
      imageBanner = EventRamadhan;
      break;
    case 'emtek-group':
      imageBanner = EmtekGroup;
      break;
    case 'sanskara':
      imageBanner = Sanskara;
      break;
    case 'shopee':
      imageBanner = Shopee;
      break;
    case 'sehatq':
      imageBanner = SehatQ;
      break;
    case 'alhasri':
      imageBanner = AlHasri;
      break;
    case 'mdirect':
      imageBanner = MDirect;
      break;
    case 'estadana':
      imageBanner = Estadana;
      break;
    case 'eastventures':
      imageBanner = Eastventures;
      break;
    case 'hippi':
      imageBanner = Hippi;
      break;
    case 'nma':
      imageBanner = NMA;
      break;
    case 'inare':
      imageBanner = Inare;
      break;
    case 'tpc-jajanan-favorit-ramadan':
      imageBanner = Ramadhan2023;
      break;
    case 'skye-rare-mei-2023':
      imageBanner = SkyeRare;
      break;
    case 'social-house-mei-2023':
      imageBanner = SohoMei2023;
      break;
    case 'hnm-agustus-2023':
      imageBanner = hNmPng;
      break;

    default:
      contentTerm = 'promo-membership-smartfren.term-list';
      contentUse = 'promo-membership-smartfren.how-list';
      imageBanner = BannerPromoMembership;
      break;
  }
  const RenderHeader = useMemo(() => {
    if (HEADERLESS_SLUG.includes(slug)) {
      return null;
    }

    if (KITCHENETTE_SLUG.includes(slug)) {
      const desc = t(`${slug}.desc`).split('\n');
      const term = t(`${slug}.term`).split('\n');

      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          {desc.map((v: string, index: number) => (
            <p key={index}>{v}</p>
          ))}
          <ol className="space-y-1 list-outside">
            {term.map((v: string, index: number) => (
              <li key={index}>{v}</li>
            ))}
          </ol>
          <div>
            <p>More info: </p>
            <p>visit our instagram @k1tchenette</p>
          </div>
        </div>
      );
    } else if (GENERAL_SLUG.includes(slug)) {
      const termTitle = t(`${slug}.term-title`);
      const termList = t(`${slug}.term-list`).split('\n');
      const howTitle = t(`${slug}.how-title`);
      const howList = t(`${slug}.how-list`).split('\n');

      return (
        <div className="p-4 space-y-8 text-sm text-left text-white font-Circular">
          <div className="space-y-2">
            <p>{termTitle}</p>
            <ol className="space-y-1 list-outside">
              {termList.map((v: string, index: number) => (
                <li key={index}>{v}</li>
              ))}
            </ol>
          </div>
          <div className="space-y-2">
            <p>{howTitle}</p>
            <ol className="space-y-1 list-outside">
              {howList.map((v: string, index: number) => (
                <li key={index}>{v}</li>
              ))}
            </ol>
          </div>
        </div>
      );
    } else if (slug === 'event-tiamo-sicilia') {
      const [
        hi,
        paragraph_one,
        int_chef,
        paragraph_one_extra,
        exc_chef,
        paragraph_two,
        actor,
        place_one,
        place_two,
      ] = t('event-tiamo-sicilia').split('\n');

      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <p>{hi}</p>
          <p>
            {`${paragraph_one} `}
            <span className="font-bold">{int_chef}</span>,{' '}
            {`${paragraph_one_extra} `}
            <span className="font-bold">{exc_chef}</span>.
          </p>
          <p>{paragraph_two}</p>
          <div>
            <p className="font-bold">{actor}</p>
            <p>{place_one}</p>
            <p>{place_two}</p>
          </div>
        </div>
      );
    } else if (slug === 'event-osteria-gia-april-2023') {
      const [
        hi,
        paragraph_one,
        int_chef,
        paragraph_one_extra,
        exc_chef,
        paragraph_two,
        actor,
        place_one,
        place_two,
      ] = t('event-osteria-gia').split('\n');

      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <p>{hi}</p>
          <p>
            {`${paragraph_one} `}
            <span className="font-bold">{int_chef}</span>{' '}
            {`${paragraph_one_extra} `}
          </p>
          <div>
            <span>{exc_chef}</span>
            <p>{paragraph_two}</p>
            <p>{actor}</p>
            <p>{place_one}</p>
            <p>{place_two}</p>
          </div>
        </div>
      );
    } else if (slug === 'cimb-niaga-ismaya-resto') {
      const [
        hi,
        paragraph_one,
        int_chef,
        paragraph_one_extra,
        exc_chef,
        paragraph_two,
        actor,
        place_one,
        place_two,
      ] = t('cimb-niaga-ismaya-resto').split('\n');

      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <p>{hi}</p>
          <div>
            <p>{`${paragraph_one} `}</p>
            <p>{int_chef}</p>
          </div>
          <p> {`${paragraph_one_extra} `}</p>
          <div>
            <span>{exc_chef}</span>
            <p>{paragraph_two}</p>
            <p>{actor}</p>
            <p>{place_one}</p>
            <p>{place_two}</p>
          </div>
        </div>
      );
    } else if (slug === 'cimb-niaga-ismaya-lifestyle') {
      const [
        hi,
        paragraph_one,
        int_chef,
        paragraph_one_extra,
        exc_chef,
        paragraph_two,
        actor,
        place_one,
        place_two,
      ] = t('cimb-niaga-ismaya-lifestyle').split('\n');

      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <p>{hi}</p>
          <div>
            <p>{`${paragraph_one} `}</p>
            <p>{int_chef}</p>
          </div>
          <p> {`${paragraph_one_extra} `}</p>
          <div>
            <span>{exc_chef}</span>
            <p>{paragraph_two}</p>
            <p>{actor}</p>
            <p>{place_one}</p>
            <p>{place_two}</p>
          </div>
        </div>
      );
    } else if (slug === 'event-toko-belly-april-2023') {
      const [
        hi,
        paragraph_one,
        int_chef,
        paragraph_one_extra,
        exc_chef,
        paragraph_two,
        actor,
        place_one,
        place_two,
      ] = t('event-tokyo-belly').split('\n');

      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <p>{hi}</p>
          <p>
            {`${paragraph_one} `}
            <span>{int_chef}</span> {`${paragraph_one_extra} `}
            <span>{exc_chef}</span>
          </p>
          <div>
            <p>{paragraph_two}</p>
            <p>{actor}</p>
            <p>{place_one}</p>
            <p>{place_two}</p>
          </div>
        </div>
      );
    } else if (slug === 'event-mr-fox') {
      const [
        hi,
        paragraph_one,
        int_chef,
        paragraph_one_extra,
        exc_chef,
        paragraph_two,
        actor,
        place_one,
        place_two,
      ] = t('event-mr-fox').split('\n');

      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <p>{hi}</p>
          <p>
            {`${paragraph_one} `}
            <span className="font-bold">{int_chef}</span>,{' '}
            {`${paragraph_one_extra} `}
            <span className="font-bold">{exc_chef}</span>.
          </p>
          <p>{paragraph_two}</p>
          <div>
            <p className="font-bold">{actor}</p>
            <p>{place_one}</p>
            <p>{place_two}</p>
          </div>
        </div>
      );
    } else if (slug === 'event-serba-35-senin-kamis') {
      const [
        paragraph_one,
        paragraph_two,
        paragraph_three,
        actor,
        place_one,
        place_two,
      ] = t('event-serba-35-senin-kamis').split('\n');

      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <p>{`${paragraph_one} `}</p>
          <p>
            <span>{`${paragraph_two} `}</span>
          </p>
          <p>
            <span>{paragraph_three}</span>
          </p>
          <div>
            {/* <p>{actor}</p> */}
            <p>{place_one}</p>
            {/* <p>{place_two}</p> */}
          </div>
        </div>
      );
    } else if (slug === 'event-vino-in-toscana') {
      const description = t('toscana.description');
      const loc = t('toscana.loc').split('\n');
      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <p>{description}</p>
          <div>
            {loc.map((v, index) => (
              <p key={index}>{v}</p>
            ))}
          </div>
        </div>
      );
    } else if (slug === 'mr-fox-foxy-wander') {
      const title = t('mr-fox.title');
      const description = t('mr-fox.description').split('\n');
      const footer = t('mr-fox.footer').split('\n');
      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <div className="space-y-2">
            <p>{title}</p>
            <ol className="space-y-2 list-outside">
              {description.map((v, index) => (
                <li key={index}>{v}</li>
              ))}
            </ol>
            <br />
            <div className="space-y-2">
              {footer.map((v, index) => (
                <p key={index}>{v}</p>
              ))}
            </div>
          </div>
        </div>
      );
    } else if (slug === 'go-ship-b1g1') {
      const description = t('goship.description').split('\n');
      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <div className="space-y-2">
            {description.map((v, index) => (
              <p key={index}>{v}</p>
            ))}
          </div>
        </div>
      );
    } else if (slug === 'soho-april-mei-2023') {
      const description = t('soho-event.description').split('\n');
      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <div className="space-y-3">
            {description.map((v, index) => (
              <p key={index}>{v}</p>
            ))}
          </div>
        </div>
      );
    } else if (slug === 'tokbel-thr-mei-2023') {
      const description = t('tokbel-thr-mei-2023.description').split('\n');
      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <div className="space-y-3">
            {description.map((v, index) => (
              <p key={index}>{v}</p>
            ))}
          </div>
        </div>
      );
    } else if (slug === 'mr-fox-annifoxsary-mei-2023') {
      const description = t('mr-fox-annifoxsary-mei-2023.description').split(
        '\n',
      );
      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <div className="space-y-3">
            {description.map((v, index) => (
              <p key={index}>{v}</p>
            ))}
          </div>
        </div>
      );
    } else if (slug === 'social-garden-free-gin-mei-2023') {
      const description = t(
        'social-garden-free-gin-mei-2023.description',
      ).split('\n');
      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <div className="space-y-3">
            {description.map((v, index) => (
              <p key={index}>{v}</p>
            ))}
          </div>
        </div>
      );
    } else if (slug === 'soho-with-no-limit-mei-2023') {
      const description = t('soho-with-no-limit-mei-2023.description').split(
        '\n',
      );
      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <div className="space-y-3">
            {description.map((v, index) => (
              <p key={index}>{v}</p>
            ))}
          </div>
        </div>
      );
    } else if (slug === 'kitchenette-pasta-palooza-mei-2023') {
      const description = t(
        'kitchenette-pasta-palooza-mei-2023.description',
      ).split('\n');
      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <div className="space-y-3">
            {description.map((v, index) => (
              <p key={index}>{v}</p>
            ))}
          </div>
        </div>
      );
    } else if (slug === 'free-wtf-pizza-ebirra-mei-2023') {
      const description = t('free-wtf-pizza-ebirra-mei-2023.description').split(
        '\n',
      );
      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <div className="space-y-3">
            {description.map((v, index) => (
              <p key={index}>{v}</p>
            ))}
          </div>
        </div>
      );
    } else if (slug === 'free-wtf-pizza-ebirra-juni-2023') {
      const description = t(
        'free-wtf-pizza-ebirra-juni-2023.description',
      ).split('\n');
      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <div className="space-y-3">
            {description.map((v, index) => (
              <p key={index}>{v}</p>
            ))}
          </div>
        </div>
      );
    } else if (slug === 'espresso-based-drinks-juni-2023') {
      const description = t(
        'espresso-based-drinks-juni-2023.description',
      ).split('\n');
      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <div className="space-y-3">
            {description.map((v, index) => (
              <p key={index}>{v}</p>
            ))}
          </div>
        </div>
      );
    } else if (slug === 'your-voucher-50k-juni-2023') {
      const description = t('your-voucher-50k-juni-2023.description').split(
        '\n',
      );
      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <div className="space-y-3">
            {description.map((v, index) => (
              <p key={index}>{v}</p>
            ))}
          </div>
        </div>
      );
    } else if (slug === 'sweetuesday-surprise-treats-juni-2023') {
      const description = t(
        'sweetuesday-surprise-treats-juni-2023.description',
      ).split('\n');
      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <div className="space-y-3">
            {description.map((v, index) => (
              <p key={index}>{v}</p>
            ))}
          </div>
        </div>
      );
    } else if (slug === 'by-1-get-1-snacks-juni-2023') {
      const description = t('by-1-get-1-snacks-juni-2023.description').split(
        '\n',
      );
      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <div className="space-y-3">
            {description.map((v, index) => (
              <p key={index}>{v}</p>
            ))}
          </div>
        </div>
      );
    } else if (slug === 'your-voucher-100k-juni-2023') {
      const description = t('your-voucher-100k-juni-2023.description').split(
        '\n',
      );
      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <div className="space-y-3">
            {description.map((v, index) => (
              <p key={index}>{v}</p>
            ))}
          </div>
        </div>
      );
    } else if (slug === 'your-voucher-75k-juni-2023') {
      const description = t('your-voucher-75k-juni-2023.description').split(
        '\n',
      );
      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <div className="space-y-3">
            {description.map((v, index) => (
              <p key={index}>{v}</p>
            ))}
          </div>
        </div>
      );
    } else if (slug === 'your-voucher-225k-juni-2023') {
      const description = t('your-voucher-225k-juni-2023.description').split(
        '\n',
      );
      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <div className="space-y-3">
            {description.map((v, index) => (
              <p key={index}>{v}</p>
            ))}
          </div>
        </div>
      );
    } else if (slug === 'thurstyday-wtf-juni-2023') {
      const description = t('thurstyday-wtf-juni-2023.description').split('\n');
      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <div className="space-y-3">
            {description.map((v, index) => (
              <p key={index}>{v}</p>
            ))}
          </div>
        </div>
      );
    } else if (slug === 'friyay-basic-juni-2023') {
      const description = t('friyay-basic-juni-2023.description').split('\n');
      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <div className="space-y-3">
            {description.map((v, index) => (
              <p key={index}>{v}</p>
            ))}
          </div>
        </div>
      );
    } else if (slug === 'friyay-silver-juni-2023') {
      const description = t('friyay-silver-juni-2023.description').split('\n');
      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <div className="space-y-3">
            {description.map((v, index) => (
              <p key={index}>{v}</p>
            ))}
          </div>
        </div>
      );
    } else if (slug === 'friyay-gold-juni-2023') {
      const description = t('friyay-gold-juni-2023.description').split('\n');
      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <div className="space-y-3">
            {description.map((v, index) => (
              <p key={index}>{v}</p>
            ))}
          </div>
        </div>
      );
    } else if (slug === 'friyay-diamond-juni-2023') {
      const description = t('friyay-diamond-juni-2023.description').split('\n');
      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <div className="space-y-3">
            {description.map((v, index) => (
              <p key={index}>{v}</p>
            ))}
          </div>
        </div>
      );
    } else if (slug === 'friyay-black-juni-2023') {
      const description = t('friyay-black-juni-2023.description').split('\n');
      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <div className="space-y-3">
            {description.map((v, index) => (
              <p key={index}>{v}</p>
            ))}
          </div>
        </div>
      );
    } else if (slug === 'enjoy-complimentary-juni-2023') {
      const description = t('enjoy-complimentary-juni-2023.description').split(
        '\n',
      );
      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <div className="space-y-3">
            {description.map((v, index) => (
              <p key={index}>{v}</p>
            ))}
          </div>
        </div>
      );
    } else if (slug === 'sogar-must-haves-standouts-juni-2023') {
      const description = t(
        'sogar-must-haves-standouts-juni-2023.description',
      ).split('\n');
      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <div className="space-y-3">
            {description.map((v, index) => (
              <p key={index}>{v}</p>
            ))}
          </div>
        </div>
      );
    } else if (slug === 'exclusive-20-coins-rewards') {
      const description = t('exclusive-20-coins-rewards.description').split(
        '\n',
      );
      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <div className="space-y-3">
            {description.map((v, index) => (
              <p key={index}>{v}</p>
            ))}
          </div>
        </div>
      );
    } else if (slug === 'skye-rare-mei-2023') {
      const description = t('skye-rare-mei-2023.description').split('\n');
      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <div className="space-y-3">
            {description.map((v, index) => (
              <p key={index}>{v}</p>
            ))}
          </div>
        </div>
      );
    } else if (slug === 'social-house-mei-2023') {
      const description = t('social-house-mei-2023.description').split('\n');
      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <div className="space-y-3">
            {description.map((v, index) => (
              <p key={index}>{v}</p>
            ))}
          </div>
        </div>
      );
    } else if (slug === 'hnm-agustus-2023') {
      const description = t('hnm-agustus-2023.description').split('\n');
      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <div className="space-y-3">
            {description.map((v, index) => (
              <p key={index}>{v}</p>
            ))}
          </div>
        </div>
      );
    } else if (slug === 'all-food-15-mei-2023') {
      const title = t('all-food-15-mei-2023.title');
      const description = t('all-food-15-mei-2023.description').split('\n');
      const footer = t('all-food-15-mei-2023.footer').split('\n');
      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <div className="space-y-3">
            <p>{title}</p>
            <ol className="list-outside">
              {description.map((v, index) => (
                <li key={index}>{v}</li>
              ))}
            </ol>
            <br />
            <div>
              {footer.map((v, index) => (
                <p key={index}>{v}</p>
              ))}
            </div>
          </div>
        </div>
      );
    } else if (slug === 'vino-in-bruzzo-mei-2023') {
      const title = t('vino-in-bruzzo-mei-2023.title');
      const description = t('vino-in-bruzzo-mei-2023.description');
      const footer = t('vino-in-bruzzo-mei-2023.footer').split('\n');
      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <p>{title}</p>
          <p>{description}</p>
          <div>
            {footer.map((v, index) => (
              <p key={index}>{v}</p>
            ))}
          </div>
        </div>
      );
    } else if (slug === 'kitchenette-ramadhan-spesial') {
      const description = t('kitchenete-ramadhan.description').split('\n');
      const menu1Title = t('kitchenete-ramadhan.menu1Title').split('\n');
      const menu1 = t('kitchenete-ramadhan.menu1').split('\n');
      const menu2 = t('kitchenete-ramadhan.menu2').split('\n');
      const menu2Title = t('kitchenete-ramadhan.menu2Title').split('\n');
      const menu3Title = t('kitchenete-ramadhan.menu3Title').split('\n');
      const menu3 = t('kitchenete-ramadhan.menu3').split('\n');
      const footer = t('kitchenete-ramadhan.footer').split('\n');
      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <div className="space-y-2">
            {description.map((v, index) => (
              <p key={index}>{v}</p>
            ))}
            <div className="space-y-2">
              <b>{menu1Title}</b>
              <ol className="space-y-2 list-outside">
                {menu1.map((v, index) => (
                  <li key={index}>{v}</li>
                ))}
              </ol>
              <br />
            </div>
            <div className="space-y-2">
              <b>{menu2Title}</b>
              <ol className="space-y-2 list-outside">
                {menu2.map((v, index) => (
                  <li key={index}>{v}</li>
                ))}
              </ol>
              <br />
            </div>
            <div className="space-y-2">
              <b>{menu3Title}</b>
              <ol className="space-y-2 list-outside">
                {menu3.map((v, index) => (
                  <li key={index}>{v}</li>
                ))}
              </ol>
              <br />
            </div>
            <div className="space-y-2">
              <p>{footer}</p>
            </div>
          </div>
        </div>
      );
    } else if (slug === 'tpc-jajanan-favorit-ramadan') {
      const description = t('tpc-jajanan-favorit-ramadan.description').split(
        '\n',
      );

      return (
        <div className="p-4 space-y-4 text-sm text-left text-white font-Circular">
          <div className="space-y-2">
            {description.map((v, idx: number) => (
              <p key={idx}>{v}</p>
            ))}
          </div>
        </div>
      );
    }

    const child_term = t(contentTerm).split('\n');
    const child_how = t(contentUse).split('\n');

    if (slug === 'event-discount-ongkir') {
      return (
        <div className="p-4 space-y-8 text-sm text-left text-white font-Circular">
          <div className="space-y-2">
            <p>How to use</p>
            <ol className="space-y-1 list-outside">
              {child_how.map((v: string, index: number) => (
                <li key={index}>{v}</li>
              ))}
            </ol>
          </div>
          <div className="space-y-2">
            <p>Terms & Conditions:</p>
            <ol className="space-y-1 list-outside">
              {child_term.map((v: string, index: number) => (
                <li key={index}>{v}</li>
              ))}
            </ol>
          </div>
        </div>
      );
    }

    return (
      <div>
        <div className="relative p-4 mt-4 bg-scaffold-100 rounded-3xl">
          <div className="container mt-6">
            <div className="flex flex-col">
              <div className="font-Circular font-bold text-white mb-[16px] text-3xl text-left ">
                Congratulation on being fooma!
              </div>
              <div className="font-Circular font-bold text-white mb-[16px] text-3xl text-left ">
                You are eligible to use yours only special discounts at all
                Ismaya outlet, whenever!
              </div>
              <div className="font-Circular font-bold text-white mb-[9px] text-md text-left ">
                {t(
                  slug === 'smartfren'
                    ? 'promo-membership-smartfren.how-title'
                    : 'promo-membership-kawan-lama.how-title',
                )}
              </div>
              <div className="font-Circular font-semi-bold text-white mb-[9px] text-sm text-left ">
                {child_how[0]}
                <br />
                {child_how[1]}
                <br />
                {child_how[2]}
                <br />
                {child_how[3]}
              </div>
              <div className="font-Circular font-bold text-white mb-[9px] text-md text-left ">
                {t(
                  slug === 'smartfren'
                    ? 'promo-membership-smartfren.term'
                    : 'promo-membership-kawan-lama.term',
                )}
              </div>
              <div className="font-Circular font-semi-bold text-white mb-[9px] text-sm text-left ">
                {child_term[0]}
                <br />
                {child_term[1]}
                <br />
                {child_term[2]}
                <br />
                {child_term[3]}
                <br />
                {child_term[4]}
                <br />
                {child_term[5]}
                <br />
                {child_term[6]}
                <br />
                {child_term[7]}
                <br />
                {child_term[8]}
                <br />
                {child_term[9]}
                <br />
                {child_term[10]}
                <br />
                {child_term[11]}
                <br />
                {child_term[12]}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }, [contentTerm, contentUse, slug, t]);

  const RenderMain = useMemo(
    () => (
      <BaseContainer
        noTitle
        seoTitle="partnership success register"
        seoSlug="thankyou"
        seoDesc=""
        isMembership
        seoLang={i18n.language}
      >
        <figure className="image">
          <picture>
            <div>
              <Image className="image" src={imageBanner} alt="promo-banner" />
            </div>
          </picture>
        </figure>
        {RenderHeader}
      </BaseContainer>
    ),
    [RenderHeader, i18n.language, imageBanner],
  );

  return RenderMain;
}
