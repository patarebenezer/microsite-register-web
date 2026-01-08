import { useTranslation } from 'next-i18next';
import SEO from '@components/Seo';
import { TextL } from '@components/Text';
import { Chevron } from '@configs/Images';
import Image from 'next/image';
import classNames from 'classnames';
import { TMenuLists, menuLists } from './constant';
import { useRouter } from 'next/router';

export default function PrivacyPolicyModule() {
  const { i18n } = useTranslation('');
  const router = useRouter();

  return (
    <>
      <SEO seoTitle="Coin" seoDesc="" seoSlug="coin" seoLang={i18n.language} />

      <div className="bg-scaffold-100 text-white w-full min-h-[100svh] py-4 px-6 max-w-xl mx-auto">
        {menuLists?.map((_menu: TMenuLists, _idx: number) => (
          <div
            key={_idx}
            onClick={() => router.push('/coin/' + _menu?.slug)}
            className={classNames(
              'w-full h-14 flex justify-between items-center cursor-pointer',
              _idx && 'border-t border-white/[0.12]',
            )}
          >
            <TextL className="text-base text-white font-medium">
              {_menu?.label}
            </TextL>

            <Image src={Chevron} alt="" width={24} height={24} />
          </div>
        ))}
      </div>
    </>
  );
}
