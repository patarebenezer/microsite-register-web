import React from 'react';

import { useTranslation } from 'next-i18next';

import SEO from '@components/Seo';

type T = string | React.ReactElement;

type TRenderChildContent = { title: string; content: T[] };
type TRenderContent = {
  title: string;
  desc: string;
  children?: TRenderChildContent;
};

export default function PBSIFAQModuleModule() {
  const { i18n } = useTranslation('');

  const data: TRenderContent[] = [
    {
      title: 'Apa manfaat menggunakan fitur Token dalam aplikasi Fooma?',
      desc: 'Token digunakan sebagai alat pembayaran utama pada event yang terkait dan sedang berjalan. Sehingga, Anda dapat melakukan transaksi pembelian makanan, minuman, dan produk lainnya menggunakan Token.',
    },
    {
      title: 'Bagaimana Anda dapat memperoleh Token dalam aplikasi Fooma?',
      desc: 'Anda dapat melakukan top up Token melalui berbagai metode pembayaran, termasuk Credit Card, Virtual Account (melalui bank BNI, BRI, dan Mandiri), serta e-Wallet (ShopeePay, Gopay, dan OVO). Anda juga dapat melakukan top up Token melalui booth Fooma dengan maksimum top up sejumlah 500.000 Token.',
    },
    {
      title: 'Apakah pada setiap event Token yang digunakan selalu sama?',
      desc: 'Token pada aplikasi Fooma memiliki nilai yang setara dengan Rupiah dimana 1 Token setara 1 Rupiah.',
    },
    {
      title: 'Apakah ada batasan jumlah Token yang bisa didapatkan?',
      desc: 'Secara umum tidak ada batasan jumlah Token yang bisa Anda miliki, kecuali ada peraturan khusus pada event tertentu. Anda dapat melakukan top up Token sesuai kebutuhan dan preferensi Anda.',
    },
    {
      title: 'Bagaimana jika Token yang di top-up tidak masuk ke akun Saya?',
      desc: 'Setiap pembelian Token baik melalui aplikasi Fooma maupun booth Fooma akan langsung terhubung dengan akun yang Anda daftarkan. Jika terdapat kendala saat top up Token silahkan lakukan langkah berikut:',
      children: {
        title:
          'Cek mutasi akun pada metode pembayaran yang Anda pilih, pastikan transaksi sudah berhasil',
        content: [
          'Secara umum tidak ada batasan jumlah Token yang bisa Anda miliki, kecuali ada peraturan khusus pada event tertentu. Anda dapat melakukan top up Token sesuai kebutuhan dan preferensi Anda.',
          'Tunggu beberapa menit sampai Token berhasil ditambahkan ke jumlah total Token yang Anda punya',
          <div key={Math.random()}>
            Jika masih terkendala, Anda dapat menghubungi customer service kami
            melalui{' '}
            <a
              href="https://api.whatsapp.com/send/?phone=62817831363&text&type=phone_number&app_absent=0"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#CE0E2D]"
            >
              +62 817 831 363
            </a>{' '}
            atau petugas di booth Fooma di dalam venue event yang sedang
            berlangsung
          </div>,
        ],
      },
    },
    {
      title: 'Apakah Token dapat ditransfer atau diberikan kepada orang lain?',
      desc: 'Token tidak dapat ditransfer atau diberikan kepada orang lain. Token hanya dapat digunakan oleh pemilik akun terkait.',
    },
    {
      title: 'Bagaimana melihat jumlah Token yang Anda miliki?',
      desc: 'Anda dapat melihat jumlah Token yang Anda miliki dengan masuk ke halaman utama Fooma, lalu mengakses menu Indonesia Open 2023, kemudian melihat jumlah Token pada bagian paling atas di halaman Indonesia Open 2023.',
    },
    {
      title:
        'Apakah ada batasan maksimum pada berapa banyak Token yang dapat digunakan dalam satu transaksi?',
      desc: 'Transaksi yang Anda lakukan melalui aplikasi Fooma tidak memiliki batasan transaksi. Namun, jika Anda melakukan pembayaran langsung di merchant menggunakan fitur Pay with QR pada aplikasi Fooma, melalui fitur ini Anda hanya dapat melakukan pembayaran maksimum sejumlah 500.000 Token per transaksi.',
    },
    {
      title:
        'Apa yang terjadi jika Token tidak digunakan selama event berlangsung?',
      desc: 'Token yang tidak digunakan akan tetap berlaku selama event Indonesia Open 2023. Namun, Token akan hangus pada tanggal 18 Juni 2023 saat event Indonesia Open 2023 berakhir.',
    },
    {
      title: 'Apakah mungkin melakukan refund Token?',
      desc: 'Anda dapat melakukan refund Token selama event Indonesia Open 2023 melalui booth refund yang sudah kami siapkan di dalam venue. Refund dapat dilakukan dengan minimum Token sejumlah 5.000 dan selanjutnya berlaku kelipatan per 5.000 Token dengan maksimum refund sejumlah 500.000 Token. Selanjutnya, refund hanya dapat dilakukan di booth refund yang sudah kami siapkan dari jam 18.00 hingga 21.00.',
    },
  ];

  return (
    <>
      <SEO
        seoTitle="PBSI | FAQ"
        seoDesc=""
        seoSlug="pbsi-faq"
        seoLang={i18n.language}
      />
      <div className="bg-[#FFF9ED] space-y-8 text-[#1A1A1A] w-full min-h-[100svh] py-4 px-6 max-w-xl mx-auto text-base">
        <ul className="list-decimal pl-4 space-y-4">
          {data?.map((content: TRenderContent, idx: number) => (
            <li key={idx}>
              <div>
                <div className="font-bold">{content?.title}</div>
                <div className="font-normal">{content?.desc}</div>
              </div>
              {content?.children && (
                <div className="mt-1">
                  <div className="font-normal">{content?.children?.title}</div>
                  <ul className="list-disc pl-4 space-y-1">
                    {content?.children?.content?.map(
                      (child: T, index: number) => (
                        <li key={index}>{child}</li>
                      ),
                    )}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
