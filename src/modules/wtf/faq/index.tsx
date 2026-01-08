import React from 'react';
import { useTranslation } from 'next-i18next';
import SEO from '@components/Seo';

type TDescription = string | React.ReactElement;
type TContent = { title: string; description: TDescription; lists?: string[] };
type TDataContent = {
  title: string;
  content: TContent[][];
};

export default function WTFFAQModule() {
  const { i18n } = useTranslation('');

  const data: TDataContent[] = [
    {
      title: 'Token FAQ',
      content: [
        [
          {
            title: 'How to Top up my Token by Fooma balance?',
            description: (
              <div key={String(new Date().getTime())}>
                You can top up the Token balance on the WTF landing page on the
                Fooma app. You can use various payment methods such as{' '}
                <b>Ovo</b>, <b>Gopay</b>, <b>Virtual Account</b>, and{' '}
                <b>Credit Card</b> to top up Token
              </div>
            ),
          },
          {
            title: 'Bagaimana saya bisa membeli Token saya?',
            description: (
              <div key={String(new Date().getTime())}>
                Kamu bisa membeli Token dengan fitur Top up di dalam halaman WTF
                yang ada di aplikasi Fooma. Kamu bisa menggunakan berbagai cara
                pembayaran untuk menambah Token seperti <b>Ovo</b>, <b>Gopay</b>
                , <b>Virtual Account</b>, dan juga <b>Kartu Kredit</b>
              </div>
            ),
          },
        ],
        [
          {
            title: 'Is there any pre-sale promo for Token?',
            description:
              'Yes! If you purchase 6 Token, then you will get a voucher for free drinks, and if you purchase 12 Token, you will get a voucher for a free snack',
          },
          {
            title: 'Apakah ada hadiah untuk pembelian pre-sale Token?',
            description:
              'Ada dong, kalau kamu membeli 6 Token, kamu berhak mendapatkan voucher yang bisa ditukar dengan minuman gratis di WTF. Sedangkan jika kamu membeli 12 Token, maka kamu berhak mendapatkan voucher makanan ringan gratis di WTF',
          },
        ],
        [
          {
            title:
              'If I purchase 18 Token, will I get free drinks & free snack vouchers?',
            description:
              'Unfortunately, the promo is not accumulative and only valid for 1st purchase only. This means if you purchase 18 Token, you will only receive the free snack voucher',
          },
          {
            title:
              'Jika saya membeli 18 Token, apakah saya akan mendapatkan voucher minuman & makanan ringan gratis?',
            description:
              'Promo pre-sale Token tidak berlaku akumulatif dan hanya berlaku untuk pembelian pertama saja, sehingga jika kamu membeli 18 Token, maka kamu hanya berhak mendapatkan voucher makanan ringan gratis saja',
          },
        ],
        [
          {
            title: 'How much is 1 Token worth?',
            description:
              '1 Token is worth IDR 30,000 with a minimum order of 4 tokens',
          },
          {
            title: 'Berapa nilai 1 Token?',
            description:
              '1 Token setara dengan IDR 30,000 dengan minimum pembelian sebanyak 4 token',
          },
        ],
        [
          {
            title: 'Is Token refundable?',
            description:
              'Yes, Token is refundable, with the maximum refunded amount being 100 Token or IDR 3,000,000 and without minimum refunded amount',
          },
          {
            title: 'Apakah Token itu dapat diuangkan kembali?',
            description:
              'Ya, Token dapat diuangkan kembali dengan jumlah maksimum yang dapat diuangkan adalah sebanyak 100 Token atau setara dengan dengan IDR 3,000,000 dan tidak ada batas minimum untuk refund',
          },
        ],
        [
          {
            title:
              'What is the difference between Token and E-Token in my RFID bracelet?',
            description:
              'Token is created exclusively by Fooma, and can be used exclusively in the #WTF23 via Fooma’s application, while E-Token is only available at top up booth & will be stored in the RFID bracelet',
          },
          {
            title:
              'Apa perbedaan antara Token dengan Token yang saya top up di gelang RFID saya?',
            description:
              'Token diciptakan secara exclusive oleh Fooma, dan hanya bisa digunakan di aplikasi Fooma dalam #WTF23, sedangkan E-Token tersedia di booth top up & disimpan di dalam gelang RFID',
          },
        ],
        [
          {
            title: 'Can I transfer my Token to E-Token or vice versa?',
            description:
              'Unfortunately no, you can’t transfer Token to E-Token or vice versa, but you are able to refund the Token back to Indonesian Rupiah',
          },
          {
            title:
              'Apakah saya bisa memindahkan Token saya ke E-Token dan begitu juga sebaliknya?',
            description:
              'Tidak, kamu tidak bisa memindahkan Token ke E-Token begitu juga sebaliknya, namun kamu bisa me-refund Token kembali ke Indonesia Rupiah',
          },
        ],
        [
          {
            title: 'How to make a refund for my Token?',
            description:
              'You can visit our booth to make the refund. But please bear in mind, you are only able to make a refund once, you will not able to refund the token you get or gain afterward',
          },
          {
            title: 'Bagaimana cara saya untuk melakukan refund?',
            description:
              'Anda bisa mengunjungi booth kami untuk melakukan refund, tapi mohon diingat, proses refund hanya berlaku 1 kali, sehingga token yang anda beli atau dapatkan setelahnya tidak dapat diuangkan kembali',
          },
        ],
        [
          {
            title: 'How to check my Token balance?',
            description:
              'You can check the balance of your Token balance on the WTF page inside Fooma',
          },
          {
            title: 'Bagaimana cara untuk mengecek sisa Token saya?',
            description:
              'Anda bisa melihat sisa Token di dalam halaman WTF yang ada di dalam Fooma',
          },
        ],
        [
          {
            title: 'Will I get Fooma’s coins if I make a purchase with Token?',
            description:
              'Sadly no, you will not get Fooma’s coins when purchasing with Token',
          },
          {
            title:
              'Apakah saya akan mendapat koin Fooma ketika bertransaksi menggunakan Token?',
            description:
              'Tidak, anda tidak akan mendapatkan koin Fooma ketika bertransaksi menggunakan Token',
          },
        ],
        [
          {
            title:
              'What should I do if I have already topped up my Token but the Token balance has not been updated?',
            description:
              'Please close the Fooma app and reopen it again. Make sure your internet connection is stable. If the problem persists, please visit Fooma’s booth to be checked by our team',
          },
          {
            title:
              'Apa yang harus dilakukan jika sudah melakukan top up Token namun Token belum bertambah?',
            description:
              'Anda bisa untuk menutup aplikasi Fooma, lalu membukanya kembali. Pastikan internet anda dalam keadaan yang baik. Jika masalah masih terjadi, silahkan menghubungi  mengunjungi booth Fooma untuk diperiksa oleh tim Fooma',
          },
        ],
        [
          {
            title:
              'I have purchased 6 Token or 12 Token, but why I haven’t received the free drinks or free snack vouchers?',
            description:
              'The free drinks or free snack vouchers will be given to you digitally via Fooma’s app a maximum of 2x24 hours after you make the purchase.',
          },
          {
            title:
              'Saya sudah membeli 6 atau 12 Token, tapi mengapa saya belom menerima voucher minuman atau makanan gratis?',
            description:
              'Voucher minuman atau makanan gratis akan diberikan secara otomatis ke dalam applikasi Fooma kamu maksimum 2x24 jam setelah pembelian token.',
          },
        ],
        [
          {
            title: 'What is Fooma’s exclusive Wifi?',
            description:
              'Fooma’s exclusive wifi is a dedicated Wifi network for all Fooma’s members, with this wifi, you are able to access & use Fooma without any connection issues. You can connect to Fooma’s exclusive Wifi using your registered Fooma phone number.',
          },
          {
            title: 'Apa itu Wifi khusus pengguna Fooma?',
            description:
              'Wifi khusus pengguna Fooma adalah jaringan Wifi khusus yang bisa digunakan oleh pengguna Fooma, dengan wifi ini, kamu bisa menggunakan Fooma tanpa batas. Kamu hanya perlu connect ke dalam Wifi tersebut menggunakan nomor telepon yang sudah terdaftar di dalam aplikasi Fooma untuk bisa mengakses internet.',
          },
        ],
        [
          {
            title: 'Where is Fooma’s Refund booth located?',
            description:
              'The refund booth is located beside the locker area near the General Admission (GA) entrance gate in Zone 12 of GBK',
          },
          {
            title: 'Dimana lokasi Refund Booth Fooma?',
            description:
              'Refund booth terletak di sebelah area locker yang berada di dekat pintu masuk General Admission di dalam Zona 12 GBK',
          },
        ],
      ],
    },
    {
      title: 'Order FAQ',
      content: [
        [
          {
            title: 'How to place an order for food or drinks using Fooma?',
            description:
              'Customers can place orders for food or drinks through Fooma by:',
            lists: [
              'Enter the WTF landing page from the WTF button on the Homepage',
              'Tap Food & Drink button or banner on the WTF Page and scan qr provided in each outlet',
              'You can also select the area > outlet > menu after tapping the Food & Drink button on the WTF landing page',
            ],
          },
          {
            title:
              'Bagaimana cara melakukan order makanan atau minuman dengan Fooma?',
            description:
              'Customer dapat melakukan order makanan atau minuman melalui Fooma dengan:',
            lists: [
              'Masuk ke dalam halaman WTF dari tombol WTF yang tersedia di halaman utama',
              'Pilih tombol atau banner Food & drink di dalam halaman WTF dan scan kode qr yang ada di outlet.',
              'Kamu juga bisa pilih Pilih Area > Outlet > Menu setelah memilih tombol Food & Drink di halaman WTF.',
            ],
          },
        ],
        [
          {
            title:
              'What should I do if internet access cannot be used to place food or drink orders through Fooma?',
            description:
              'You can place your orders at each respective outlet manually and tap pay button at WTF page, or you can connect to Fooma’s exclusive wifi',
          },
          {
            title:
              'Apa yang harus dilakukan jika akses internet tidak bisa digunakan untuk melakukan order makanan atau minuman melalui Fooma?',
            description:
              'Anda dapat melakukan order secara manual pada masing-masing outlet dan pilih tombol pay di halaman WTF, atau anda bisa juga mengakses internet menggunakan Wifi khusus pengguna Fooma',
          },
        ],
      ],
    },
    {
      title: 'Error FAQ',
      content: [
        [
          {
            title:
              'What should I do if I don’t receive the account registration OTP on the Fooma app?',
            description:
              'Make sure your internet connection is stable and try requesting the OTP again. If the problem persists, please reach out to our booth or our staff member in the area',
          },
          {
            title:
              'Apa yang harus dilakukan jika saya tidak menerima OTP pendaftaran akun pada aplikasi Fooma?',
            description:
              'Pastikan internet anda dalam kondisi yang baik dan lakukan request OTP ulang. Jika masalah masih terjadi, customer dapat mengunjungi booth kami atau tim kami yang berada di area.',
          },
        ],
        [
          {
            title: 'What if there is a persistent error in the Fooma app?',
            description:
              'Please check whether the installed Fooma app is the latest version and download the latest version of Fooma from the App Store or Play Store. If the problem persists, please contact the nearest Fooma booth or the Fooma staff present at the WTF 2023 event location.',
          },
          {
            title:
              'Bagaimana jika ada error pada aplikasi Fooma yang terus terjadi?',
            description:
              'Silakan mengecek apakah aplikasi Fooma yang terinstall adalah versi terbaru dan download versi terbaru Fooma di App Store atau Play Store. Jika masalah masih terjadi, harap hubungi booth Fooma terdekat atau petugas Fooma yang tersebar di lokasi acara WTF 2023.',
          },
        ],
      ],
    },
    {
      title: 'Other FAQ',
      content: [
        [
          {
            title: 'How to display the Fooma Membership QR code?',
            description:
              'Open the Fooma app > Reward > Click on the topmost part to display the QR code',
          },
          {
            title: 'Bagaimana menampilkan QR Membership Fooma?',
            description:
              'Masuk ke aplikasi Fooma > Reward > Klik pada bagian paling atas untuk menampilkan QR',
          },
        ],
        [
          {
            title: 'How do I get there?',
            description: (
              <div key={String(new Date().getTime())}>
                Please stay tuned on{' '}
                <span className="text-[#0099FF]">Fooma App</span> and for more
                info about getting to and from the festival
              </div>
            ),
          },
          {
            title: 'Bagaimana Saya Bisa Kesana',
            description: (
              <div key={String(new Date().getTime())}>
                Anda bisa melihat bagaimana cara untuk pergi menuju ke festival
                dan pergi keluar dari festival melalui fitur{' '}
                <span className="text-[#0099FF]">venue</span> di Aplikasi Fooma
                pada portal we the fest 2023
              </div>
            ),
          },
        ],
        [
          {
            title: 'What are the ticket prices for WTF?',
            description: (
              <div key={String(new Date().getTime())}>
                Please go to{' '}
                <span className="text-[#0099FF]">www.wethefest.com</span>,
                Ismaya Live App and Fooma App for further price details
              </div>
            ),
          },
          {
            title: 'Berapa harga tiket untuk WTF?',
            description: (
              <div key={String(new Date().getTime())}>
                Silakan kunjungi{' '}
                <span className="text-[#0099FF]">www.wethefest.com</span>,
                Aplikasi Ismaya Live dan Fooma App untuk rincian harga lebih
                lanjut
              </div>
            ),
          },
        ],
        [
          {
            title: 'Can I buy a cabana banana ticket class?',
            description:
              'Yes, you can buy Cabana Banana ticket class. Please visit www.wethefest.com or Ismaya Live App or Fooma App for more info',
          },
          {
            title: 'Bagaimana cara saya bisa membeli tiket Cabana Banana?',
            description: (
              <div key={String(new Date().getTime())}>
                Anda dapat membeli tiket Cabana Banana. Silahkan kunjungi:{' '}
                <span className="text-[#0099FF]">www.wethefest.com</span>,
                Aplikasi Ismaya Live dan Aplikasi Fooma untuk informasi lebih
                lanjut
              </div>
            ),
          },
        ],
        [
          {
            title: 'How can I Buy the tickets?',
            description: (
              <div key={String(new Date().getTime())}>
                You can buy tickets through our official website,{' '}
                <span className="text-[#0099FF]">www.wethefest.com</span>,
                Ismaya Live App and Fooma App
              </div>
            ),
          },
          {
            title: 'Bagaimana cara saya membeli tiket WTF?',
            description: (
              <div key={String(new Date().getTime())}>
                Tiket dapat dibeli melalui situs resmi kami,{' '}
                <span className="text-[#0099FF]">www.wethefest.com</span>,
                Aplikasi Ismaya Live dan Fooma App
              </div>
            ),
          },
        ],
        [
          {
            title:
              'If i buy the tickets on the designated #wtf23 ticket boxes, will I get the physical tickets right away?',
            description:
              'All ticket purchases, aside from on site purchases, will receive an e-voucher that must be exchanged with a wristband. E-voucher exchange venue and time will be announced a few weeks before the event day',
          },
          {
            title:
              'Jika saya membeli tiket di booth tiket #WTF23, apakah saya akan langsung menerima tiket fisiknya?',
            description:
              'Semua pembelian tiket, kecuali pembelian tiket di venue, akan menerima e-voucher yang harus ditukarkan dengan wristband. Tempat dan penukaran e-voucher akan kami infokan beberapa minggu sebelum hari-H',
          },
        ],
      ],
    },
  ];

  return (
    <>
      <SEO
        seoTitle="We The Fest | FAQ"
        seoDesc=""
        seoSlug="wtf-faq"
        seoLang={i18n.language}
      />
      <div className="w-screen h-screen bg-[#FEFFD3]">
        <div className="w-full max-w-xl h-full mx-auto p-5 text-[#1A1A1A]/80 overflow-auto space-y-4">
          {data?.map((_data: TDataContent, _indexData: number) => (
            <div key={_indexData} className="space-y-4">
              <div className="text-xl font-black">{_data?.title}</div>

              <div className="text-base ml-4">
                <ol className="list-decimal space-y-4">
                  {_data?.content?.map?.(
                    (_languages: TContent[], _indexContent: number) => (
                      <li key={_indexContent} className="space-y-4">
                        {_languages?.map(
                          (_language: TContent, _indexContent: number) => (
                            <div key={_indexContent} className="space-y-1">
                              {_language?.title && (
                                <div className="font-bold">
                                  {_language?.title}
                                </div>
                              )}

                              {_language?.description && (
                                <div className="font-normal">
                                  {_language?.description}
                                </div>
                              )}

                              {_language?.lists && (
                                <div className="ml-4">
                                  <ul className="list-disc">
                                    {_language?.lists?.map(
                                      (_list: string, _indexList: number) => (
                                        <li key={_indexList}>{_list}</li>
                                      ),
                                    )}
                                  </ul>
                                </div>
                              )}
                            </div>
                          ),
                        )}
                      </li>
                    ),
                  )}
                </ol>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
