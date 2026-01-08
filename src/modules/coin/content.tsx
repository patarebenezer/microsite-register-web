import { TextL } from '@components/Text';
import { BrowseRewards, CoinDetail, CuttingBill } from '@configs/Images';
import Image from 'next/image';

export const Content1 = () => {
  return (
    <TextL className="text-base font-normal text-white">
      Fooma Coins is a universal point system that is given as rewards to users
      after completing an order in the form of cashback balance that can be used
      both for redeem item or pay order.
    </TextL>
  );
};

export const Content2 = () => {
  return (
    <div className="flex flex-col gap-5 text-base font-normal text-white">
      <TextL>
        To use Fooma Coins, you can select one from two option of method to use
      </TextL>

      <ul className="pl-4 space-y-5 list-decimal">
        <li>
          <TextL>
            You only have to slide on Fooma coins in the cart detail page
          </TextL>
          <div className="relative w-[calc(100%+24px)] py-2 -ml-6">
            <Image src={CuttingBill} alt="" />
          </div>
        </li>

        <li>
          <TextL>or tap the redeem button at selected reward items.</TextL>
          <div className="relative w-[calc(100%+24px)] py-2 -ml-6">
            <Image src={BrowseRewards} alt="" />
          </div>
        </li>
      </ul>

      <TextL>
        You can also combine Fooma Coins with other payment methods when you use
        it to pay bills.
      </TextL>
    </div>
  );
};

export const Content3 = () => {
  return (
    <div className="flex flex-col gap-5 text-base font-normal text-white">
      <TextL>
        Fooma Coins will expire after a year after the date you received.
        Example: You have Fooma Coins in 6 February 2023, then Fooma Coins will
        expire on 5 February 2023
      </TextL>

      <TextL>
        Do not hesitate to do more transactions and level up, so you have the
        opportunity to get more Fooma Coins and use them before they expire.
      </TextL>
    </div>
  );
};

export const Content4 = () => {
  return (
    <div className="flex flex-col gap-5 text-base font-normal text-white">
      <TextL>
        In the Fooma app, Fooma Coins history can be viewed on ‘History’ menu by
        following these steps : 
      </TextL>

      <ul className="pl-4 space-y-5 list-decimal">
        <li>
          <TextL>
            Tap Fooma Coins in the home, Coins &gt; See details or select
            Rewards &gt; Coins &gt; See details or select Profile &gt; My order
            &gt; Fooma coins &gt; History
          </TextL>
          <div className="relative w-[calc(100%+24px)] py-2 -ml-6">
            <Image src={CoinDetail} alt="" />
          </div>
        </li>
      </ul>
    </div>
  );
};
