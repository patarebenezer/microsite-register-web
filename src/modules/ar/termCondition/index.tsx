import React from 'react';
import { useTranslation } from 'next-i18next';
import SEO from '@components/Seo';

type TDataContent = {
  content: string;
  children: string[];
};

export default function ARTnCModule() {
  const { i18n } = useTranslation('');

  const data: TDataContent[] = [
    {
      content:
        'Sebuah iPhone 14 untuk 1 pemenang bisa didapatkan dengan ketentuan sebagai berikut:',
      children: [
        'Member Fooma yang sudah melakukan registrasi, melakukan mission pada permainan dan menjadi top leaderboard pada akhir periode campaign, 17 Agustus 2023 pukul 21.00 WIB',
        'Pengumuman pemenang hadiah 1 iPhone 14 akan dilakukan paling lambat pada 18 Agustus 2023 21:00 WIB.',
        'Pengumuman pemenang dilakukan PT Selera Kreasi Bangsa melalui Instagram Story @Fooma_id dan akan mendapatkan pemberitahuan melalui inbox di dalam aplikasi Fooma.',
        'Hadiah iPhone 14 yang diterima belum dipotong pajak dan akan dibagikan pada pemenang paling lambat 30 September 2023.',
        'Warna iPhone 14 yang diterima oleh pemenang akan mengikuti kesediaan produk yang ada.',
        'Keputusan penentuan dan segala keputusan atau kebijakan terkait dengan pemberian hadiah atau penentuan pemenang adalah sepenuhnya hak PT Selera Kreasi Bangsa yang bersifat mutlak dan tidak dapat diganggu gugat.',
        'Apabila kami menemukan adanya indikasi penyalahgunaan ataupun kecurangan yang dapat merugikan PT Selera Kreasi Bangsa ataupun pihak-pihak lainnya, kami mempunyai hak untuk menolak ataupun mendiskualifikasi keikutsertaan member dalam program ini maupun program lain yang kami lakukan di kemudian hari tanpa perlu memberikan pemberitahuan terlebih dahulu ataupun penjelasan lebih lanjut kepada member.',
        'PT Selera Kreasi Bangsa dapat meninjau dan mengubah syarat dan ketentuan ini atas kebijakan sendiri dari waktu ke waktu untuk memastikan bahwa syarat dan ketentuan ini sesuai dengan perkembangan di masa depan dan/atau perubahan persyaratan hukum atau peraturan, yang dapat dilihat melalui aplikasi Fooma. Member Fooma setuju bahwa member bertanggung jawab untuk meninjau syarat dan ketentuan ini secara teratur untuk mengetahui perubahan terbaru pada syarat dan ketentuan yang berlaku. Dengan mengikuti program ini, meskipun setelah adanya perubahan pada syarat dan ketentuan ini, maka hal tersebut akan dianggap telah sesuai dengan persetujuan investor terhadap syarat dan ketentuan dan segala perubahan yang berlaku.',
      ],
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
      <div className="w-screen h-screen bg-[#060D2C]">
        <div className="w-full max-w-xl h-full mx-auto p-5 text-[#FFFFFF] overflow-auto space-y-4">
          <div>
            {data?.map((_data: TDataContent, _indexData: number) => (
              <>
                <div key={_indexData} className="text-base">
                  {_data?.content}
                </div>

                {_data?.children && (
                  <ol className="ml-4 mt-4 space-y-4 list-decimal">
                    {_data?.children?.map((_child: string, _index: number) => (
                      <li key={_index}>{_child}</li>
                    ))}
                  </ol>
                )}
              </>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
