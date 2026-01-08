import { useTranslation } from 'next-i18next';

import SEO from '@components/Seo';

import {
  LIST_COIN,
  LIST_MIGRATIONS,
  LIST_GENERAL,
  LIST_MEMBERSHIP,
} from './constant';
import React from 'react';

export default function TermConditionModule() {
  const { i18n } = useTranslation('');

  const renderGeneral = (
    <div className="space-y-2 text-sm">
      <h1 className="font-bold text-xl">General</h1>
      <p>
        This Privacy Policy (&quot;Policy&quot;) applies to all Users of our
        websites, mobile applications (not limited to User application and
        merchant application), services, and products (together, the &quot;FOOMA
        Platform&quot;), and this Policy describes how we collect, store, use,
        process, retain, transfer, disclose, and protect your Personal Data
        while using FOOMA Platform, unless otherwise covered by a separate
        privacy policy.
      </p>
      <ul className="list-disc list-inside space-y-2">
        {LIST_GENERAL.map((field: any, index: number) => (
          <li key={index} className="leading-5 font-medium">
            {field.data}
          </li>
        ))}
      </ul>
    </div>
  );

  const renderMigration = (
    <div className="space-y-2 text-sm">
      <h1 className="font-bold text-xl">MIGRATION</h1>
      <ul className="list-disc list-inside space-y-2">
        {LIST_MIGRATIONS.map((field: any, index: number) => (
          <li key={index} className="leading-5 font-medium">
            {field.data}
          </li>
        ))}
      </ul>
    </div>
  );

  const renderCoin = (
    <div className="space-y-2">
      <h1 className="font-bold text-xl">COINS AND REWARDS</h1>
      <ul className="list-disc list-inside space-y-2">
        {LIST_COIN.map((field: any, index: number) => (
          <li key={index} className="leading-5 font-medium">
            {field.data}
          </li>
        ))}
      </ul>
    </div>
  );

  const renderMembership = (
    <div className="space-y-2">
      <h1 className="font-bold text-xl">MEMBERSHIP TIER AND BENEFITS</h1>
      <ul className="list-disc list-inside space-y-2">
        {LIST_MEMBERSHIP.map((field: any, idxI: number) => {
          if (field.children) {
            return (
              <ol
                key={idxI}
                className="pl-5 mt-2 space-y-2 list-decimal list-inside"
              >
                {field.children.map((v: any, idx: number) => (
                  <React.Fragment key={`${idxI}__${idx}`}>
                    <li className="leading-5 font-medium">{v.title}</li>
                    <p className="leading-5 font-medium">{v.desc}</p>
                  </React.Fragment>
                ))}
              </ol>
            );
          }
          return (
            <li key={idxI} className="leading-5 font-medium">
              {field.data}
            </li>
          );
        })}
      </ul>
    </div>
  );

  const renderBirthday = (
    <div className="space-y-2">
      <h1 className="text-xl">
        <b>PROGRAM</b>: Birthday Discount
      </h1>
      <p>
        <b>DESCRIPTIONS</b>: Get 10% Off on Food & Non-Alcoholic Beverages.
        Claim your birthday discount from D Day until D+6 from your birthday
        date
      </p>
      <p>
        <b>TERMS AND CONDITION:</b>
      </p>
      <ul className="list-decimal list-inside space-y-2 text-sm leading-5 font-medium">
        <li>Valid D-Day until D+6 from Birthday date.</li>
        <li>Valid at all Ismaya outlets.</li>
        <li>
          Valid for Dine in and delivery, applicable everyday (Monday to
          Sunday).
        </li>
        <li>Valid for food and non-alcoholic beverages.</li>
        <li>Can not be accumulated with other vouchers programs.</li>
        <li>
          Not valid at Djournal Coffee Terminal 3 Soekarno Hatta Airport, Pizza
          E Birra Makassar, Tokyo Belly and The People’s Cafe Balikpapan, and
          Kitchenette Medan.
        </li>
      </ul>
      <div>
        <b>HOW TO USE:</b>
      </div>
      <ul className="list-decimal list-inside space-y-2 text-sm leading-5 font-medium">
        <li>Claim Birthday voucher on Fooma app.</li>
        <li>Visit Ismaya outlets.</li>
        <li>
          Inform staff to claim the birthday discount and show the voucher code.
        </li>
        <li>Enjoy the discount.</li>
      </ul>
    </div>
  );

  const renderAnniv = (
    <div className="space-y-2">
      <h1 className="text-xl mb-4">
        <b>PROGRAM</b>: Anniversary Discount
      </h1>
      <h2 className="text-justify">
        <b>DESCRIPTIONS</b>: Get 10% off on food and non-alcoholic beverages.
        Claim your anniversary discount from D-Day until D+6 from your wedding
        date.
      </h2>
      <h2>
        <b>TERMS AND CONDITION:</b>
      </h2>
      <ul className="list-decimal list-inside text-sm leading-5 font-medium space-y-2">
        <li>Valid on D-Day until D+6 from wedding anniversary date</li>
        <li>Valid at all Ismaya outlets.</li>
        <li>Dine-in only. Applicable everyday (Monday to Sunday).</li>
        <li>Valid for food and non-alcoholic beverages.</li>
        <li>Can not be accumulated with other vouchers programs.</li>
        <li>
          Not valid at Djournal Coffee Terminal 3 Soekarno Hatta Airport, Pizza
          E Birra Makassar, Tokyo Belly and The People’s Cafe Balikpapan, and
          Kitchenette Medan.
        </li>
      </ul>
      <h2>
        <b>HOW TO USE:</b>
      </h2>
      <ul className="list-decimal list-inside leading-5 font-medium space-y-2">
        <li>Claim anniversary voucher on Fooma app.</li>
        <li>
          Do a reservation and register your voucher code on the Fooma app.
        </li>
        <li>
          Inform staff to claim the birthday discount and show the voucher code.
        </li>
        <li>Enjoy the discount.</li>
      </ul>
    </div>
  );

  const renderOngkir = (
    <div className="space-y-2">
      <h1 className="text-xl mb-4">
        <b>PROGRAM</b>: Diskon Ongkir (Delivery Only)
      </h1>
      <h2>
        <b>DESCRIPTIONS</b>: Get x Delivery Discount on Your Order
      </h2>
      <h2>
        <b>TERMS AND CONDITION:</b>
      </h2>
      <ul className="list-decimal list-inside leading-5 font-medium space-y-2">
        <li>Valid with minimum order X.</li>
        <li>Valid for delivery only.</li>
        <li>Valid with any payment method.</li>
      </ul>
      <div>
        <b>HOW TO USE:</b>
      </div>
      <ul className="list-decimal list-inside leading-5 font-medium space-y-2">
        <li>Redeem vouchers.</li>
        <li>Input or use vouchers code.</li>
      </ul>
    </div>
  );

  const renderWelcome = (
    <div className="space-y-2">
      <h1 className="text-xl mb-4">
        <b>PROGRAM</b>: Welcome Coins
      </h1>
      <h2>
        <b>DESCRIPTIONS</b>: Unlock your next tier to get bonus coins and more
        benefits.
      </h2>
      <h2>
        <b>TERMS AND CONDITION:</b>
      </h2>
      <ul className="list-decimal list-inside leading-5 font-medium space-y-2">
        <li>
          Bonus coins will be automatically added after you reach a new tier
          upgrade maximum 3 business days.
        </li>
        <li>Get 5,000 bonus coins for upgrading to Silver tier.</li>
        <li>One time redeem only.</li>
      </ul>
      <h2>
        <b>HOW TO USE:</b>
      </h2>
      <p>
        Bonus coins will automatically be assigned to members accounts when they
        reach a new tier.
      </p>
    </div>
  );

  const renderQueue = (
    <div className="space-y-2">
      <h1 className="text-xl mb-4">
        <b>PROGRAM</b>: Priority Queue
      </h1>
      <h2>
        <b>DESCRIPTIONS</b>: Get priority waitlist in all our outlets.
      </h2>
      <h2>
        <b>TERMS AND CONDITION:</b>
      </h2>
      <ul className="list-decimal list-inside space-y-2 leading-5 font-medium">
        <li>Could be used for the registered member only.</li>
        <li>Can be used with other benefits.</li>
      </ul>
      <div>
        <b>HOW TO USE:</b>
      </div>
      <div>Show your card on the FOOMA app to our team.</div>
    </div>
  );

  const renderAdvance = (
    <div className="space-y2">
      <h1 className="text-xl">
        <b>PROGRAM</b>: Advance Reservations without MC
      </h1>
      <h2>
        <b>DESCRIPTIONS</b>: No minimum charge on your reservations.
      </h2>
      <h2>
        <b>TERMS AND CONDITION:</b>
      </h2>
      <ul className="list-decimal list-inside leading-5 font-medium space-y-2">
        <li>Limited for selected tables only.</li>
        <li>Can not be accumulated with other vouchers programs.</li>
      </ul>
      <div>
        <b>HOW TO USE:</b>
      </div>
      <ul className="list-decimal list-inside leading-5 font-medium space-y-2">
        <li>Show your wallet on the FOOMA app to our team.</li>
        <li>Do a reservation only from the FOOMA app.</li>
      </ul>
    </div>
  );

  const renderValet = (
    <div className="space-y-2">
      <h1 className="text-xl">
        <b>PROGRAM</b>: Valet Parking*
      </h1>
      <h2>
        <b>DESCRIPTIONS</b>: Get free valet parking on Djournal House and
        Dragonfly.
      </h2>
      <h2>
        <b>TERMS AND CONDITION:</b>
      </h2>
      <ul className="list-decimal list-inside leading-5 font-medium space-y-2">
        <li>Only valid only at Dragonfly and Djournal House.</li>
      </ul>
      <div>
        <b>HOW TO USE:</b>
      </div>
      <ul className="list-decimal list-inside leading-5 font-medium space-y-2">
        <li>Show your wallet on the FOOMA app to our team.</li>
      </ul>
    </div>
  );

  const renderTable = (
    <div className="space-y-2">
      <h1 className="text-xl">
        <b>PROGRAM</b>: Table Placement Priority
      </h1>
      <h2>
        <b>DESCRIPTIONS</b>: Now you can choose your favorite spot.
      </h2>
      <h2>
        <b>TERMS AND CONDITION:</b>
      </h2>
      <ul className="list-decimal list-inside leading-5 font-medium space-y-2">
        <li>Could be used for the registered member only.</li>
        <li>Can be used with other benefits.</li>
      </ul>
      <h2>
        <b>HOW TO USE:</b>
      </h2>
      <p>Reservation only from FOOMA app.</p>
    </div>
  );

  const renderExclusive = (
    <div className="space-y-2">
      <h1 className="text-xl">
        <b>PROGRAM</b>: Exclusive Invitation for Newly Released Items
      </h1>
      <h2>
        <b>DESCRIPTIONS</b>: Get a chance to become the first to taste our new
        menu.
      </h2>
      <h2>
        <b>TERMS AND CONDITION:</b>
      </h2>
      <ul className="list-decimal list-inside leading-5 font-medium space-y-2">
        <li>Only valid for you and your plus 1.</li>
        <li>Can not be rescheduled.</li>
      </ul>
      <h2>
        <b>HOW TO USE:</b>
      </h2>
      <p>
        Show your invitation letter to our operational team and fill your
        reservation on our form.
      </p>
    </div>
  );

  const renderSpending = (
    <div className="space-y-2">
      <h1 className="text-xl">
        <b>PROGRAM</b>: Spending Mission
      </h1>
      <h2>
        <b>DESCRIPTIONS</b>: One of the following or combination of:
      </h2>
      <ul className="list-decimal list-inside leading-5 font-medium space-y-2">
        <li>Bonus Coins</li>
        <li>Cash Voucher</li>
        <li>Percentage Discount</li>
        <li>Free Item</li>
      </ul>
      <h2>
        <b>TERMS AND CONDITION:</b>
      </h2>
      <ul className="list-disc list-inside leading-5 font-medium space-y-2">
        <li>This mission is valid until [date].</li>
        <li>There is a minimum spending of IDR [x].</li>
        <li>This mission is valid at [brand/outlet].</li>
        <li>
          The Bonus Coins Rewards will automatically be assigned to your account
          after you complete the mission.
        </li>
        <li>Valid for dine-in and takeaway. [conditional]</li>
        <li>
          Not valid at Djournal Coffee Terminal 3 Soekarno Hatta Airport, Pizza
          E Birra Makassar, Tokyo Belly and The People’s Cafe Balikpapan, and
          Kitchenette Medan.
        </li>
      </ul>
      <h2>
        <b>HOW TO USE:</b>
      </h2>
      <h2>Bonus Coins:</h2>
      <ul className="list-disc list-inside leading-5 font-medium space-y-2">
        <li>Visit Fooma merchants.</li>
        <li>There is a minimum spending of IDR [x].</li>
        <li>Use your Fooma account while making an order or transactions.</li>
        <li>Bonus Coins will be automatically assigned to your account.</li>
        <p>
          Cash Voucher/Percentage Discounts (already have the voucher code):
        </p>
        <li>Visit Fooma merchants.</li>
        <li>
          Inform staff to claim the birthday discount and show the voucher code.
        </li>
        <li>Enjoy the discount.</li>
        <p>Cash Voucher/Percentage Discounts (for next visit):</p>
        <li>Visit Fooma merchants.</li>
        <li>Use your Fooma account while making an order or transactions.</li>
        <li>The voucher will be automatically assigned to your account.</li>
      </ul>
    </div>
  );

  const renderFrequency = (
    <div className="space-y-2">
      <h1 className="text-xl">
        <b>PROGRAM</b>: Frequency Mission
      </h1>
      <h2>
        <b>DESCRIPTIONS</b>: One of the following or combination of:
      </h2>
      <ul className="list-decimal list-inside leading-5 font-medium space-y-2">
        <li>Bonus Coins</li>
        <li>Cash Voucher</li>
        <li>Percentage Discount</li>
        <li>Free Item</li>
      </ul>
      <h2>
        <b>TERMS AND CONDITION:</b>
      </h2>
      <ul className="list-disc list-inside leading-5 font-medium space-y-2">
        <li>This mission is valid until [date].</li>
        <li>There is a minimum spending of IDR [x].</li>
        <li>This mission is valid at [brand/outlet].</li>
        <li>
          The Bonus Coins Rewards will automatically be assigned to your account
          after you complete the mission.
        </li>
        <li>Valid for dine-in and takeaway. [conditional]</li>
        <li>
          Not valid at Djournal Coffee Terminal 3 Soekarno Hatta Airport, Pizza
          E Birra Makassar, Tokyo Belly and The People’s Cafe Balikpapan, and
          Kitchenette Medan.
        </li>
      </ul>
      <h2>
        <b>HOW TO USE:</b>
      </h2>
      <p>Bonus Coins:</p>
      <ul className="list-disc list-inside leading-5 font-medium space-y-2">
        <li>Visit Fooma merchants.</li>
        <li>There is a minimum spending of IDR [x].</li>
        <li>Use your Fooma account while making an order or transactions.</li>
        <li>Bonus Coins will be automatically assigned to your account.</li>
        <p>
          Cash Voucher/Percentage Discounts (already have the voucher code):
        </p>
        <li>Visit Fooma merchants.</li>
        <li>
          Inform staff to claim the birthday discount and show the voucher code.
        </li>
        <li>Enjoy the discount.</li>
        <p>Cash Voucher/Percentage Discounts (for next visit):</p>
        <li>Visit Fooma merchants.</li>
        <li>Use your Fooma account while making an order or transactions.</li>
        <li>The voucher will be automatically assigned to your account.</li>
      </ul>
    </div>
  );

  return (
    <>
      <SEO
        seoTitle="Partnership Register | Term & Conditions"
        seoDesc=""
        seoSlug="term-conditions"
        seoLang={i18n.language}
      />
      <div className="bg-scaffold-100 space-y-8 text-white w-full min-h-[100svh] py-4 px-6 max-w-xl mx-auto text-sm">
        {renderGeneral}
        {renderMigration}
        {renderCoin}
        {renderMembership}
        {renderBirthday}
        {renderAnniv}
        {renderOngkir}
        {renderWelcome}
        {renderQueue}
        {renderAdvance}
        {renderValet}
        {renderTable}
        {renderExclusive}
        {renderSpending}
        {renderFrequency}
      </div>
    </>
  );
}
