import type { NextPage } from 'next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import DetailInformationModule from '@modules/event/detailInformation';

const Home: NextPage = (props) => {
  return <DetailInformationModule {...props} />;
};

export default Home;

/**
 *
 * @param context klo tau types context boleh di ubah ya
 * @returns
 */
export const getServerSideProps = async (context: any) => {
  const {
    locale,
    defaultLocale,
    params: { slug, bgcolor, textcolor },
  } = context;
  if (!locale) {
    throw new Error('locale not found');
  }
  return {
    props: {
      ...(await serverSideTranslations(locale ?? defaultLocale, ['common'])),
      slug: slug?.toString(),
      bgcolor: bgcolor,
      textcolor: textcolor,
    },
  };
};
