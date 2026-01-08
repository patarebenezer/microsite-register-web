import { useTranslation } from 'next-i18next';
import SEO from '@components/Seo';
import { TMenuLists, menuLists } from './constant';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { TextXXL } from '@components/Text';

type props = {
  slug?: string;
};

export default function PrivacyPolicyModule({ slug = '' }: props) {
  const { i18n } = useTranslation('');
  const router = useRouter();

  const [content, setContent] = useState<TMenuLists>();

  useEffect(() => {
    const isExistContent = menuLists?.find((_menu) => _menu?.slug === slug);

    if (isExistContent) {
      setContent(() => isExistContent);
      return;
    }

    router.push('/coin');
  }, [router, slug]);

  return (
    <>
      <SEO seoTitle="Coin" seoDesc="" seoSlug="coin" seoLang={i18n.language} />

      <div className="bg-scaffold-100 text-white w-full min-h-[100svh] py-4 px-6 max-w-xl mx-auto">
        <div className="mb-5">
          <TextXXL className="text-base text-white font-bold">
            {content?.label}
          </TextXXL>
        </div>

        {content?.content && content?.content()}
      </div>
    </>
  );
}
