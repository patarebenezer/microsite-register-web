import React from 'react';

import { useTranslation } from 'next-i18next';

import SEO from '@components/Seo';

export default function PBSITnCModule() {
  const { i18n } = useTranslation('');

  const data: string[] = [
    'Fitur Token hanya berlaku untuk event Indonesia Open 2023 yang diselenggarakan dari tanggal 13 hingga 18 Juni 2023',
    'Token hanya tersedia dalam aplikasi Fooma hingga 18 Juni 2023 selama acara Indonesia Open 2023.',
    'Setiap Token memiliki nilai perbandingan dengan 1 Token setara 1 Rupiah.',
    'Pengguna dapat memperoleh Token melalui top up melalui berbagai metode pembayaran, termasuk Credit Card, Virtual Account (melalui bank BNI, BRI, dan Mandiri), serta e-Wallet (ShopeePay, Gopay, dan OVO). Top up juga dapat dilakukan di booth Fooma pada event yang sedang berlangsung dengan maksimum top up sejumlah 500.000 Token.',
    'Transaksi di dalam venue Indonesia Open 2023 (pembelian makanan, minuman, dan produk lainnya) melalui aplikasi Fooma hanya dapat dilakukan dengan pembayaran menggunakan Token.',
    'Setiap pembayaran yang dilakukan langsung di merchant menggunakan fitur Pay with QR pada aplikasi Fooma dibatasi sejumlah maksimum 500.000 Token per transaksi.',
    'Token tidak dapat ditransfer atau diberikan kepada orang lain. Token hanya dapat digunakan oleh pemilik akun terkait di aplikasi Fooma.',
    'Token yang tidak digunakan selama acara Indonesia Open 2023 akan tetap berlaku selama event berlangsung. Namun, Token akan hangus pada saat event berakhir.',
    'Anda dapat melakukan refund Token selama event Indonesia Open 2023 melalui booth refund yang sudah kami siapkan di dalam venue. Refund dapat dilakukan dengan minimum Token sejumlah 5.000 dan selanjutnya berlaku kelipatan per 5.000 Token dengan maksimum refund sejumlah 500.000 Token. Selanjutnya, refund hanya dapat dilakukan di booth refund yang sudah kami siapkan dari jam 18.00 hingga 21.00.',
    'Semua transaksi yang menggunakan Token adalah final dan tidak dapat dibatalkan. Setelah transaksi selesai, tidak ada kemungkinan untuk membatalkan atau mengubahnya.',
    'Syarat dan Ketentuan ini bersifat mutlak ditentukan oleh Fooma dan dapat berubah sewaktu-waktu. Informasi Syarat dan Ketentuan dapat selalu Anda temukan pada halaman ini.',
  ];

  return (
    <>
      <SEO
        seoTitle="PBSI | Term and Condition"
        seoDesc=""
        seoSlug="pbsi-tnc"
        seoLang={i18n.language}
      />
      <div className="bg-[#FFF9ED] space-y-8 text-[#1A1A1A] w-full min-h-[100svh] py-4 px-6 max-w-xl mx-auto text-base">
        <ul className="list-decimal pl-4 space-y-4">
          {data?.map((content: string, idx: number) => (
            <li key={idx} className="font-normal">
              {content}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
