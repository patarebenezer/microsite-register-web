import CoinDetailModule from '@modules/coin/detail';

// export default CoinDetailModule;

import type { NextPage } from 'next';

const CoinDetail: NextPage = (props) => {
  return <CoinDetailModule {...props} />;
};

export default CoinDetail;

export const getServerSideProps = async (context: any) => {
  const {
    params: { slug },
  } = context;
  return {
    props: {
      slug: slug?.toString()?.toLowerCase(),
    },
  };
};
