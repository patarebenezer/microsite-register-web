export type TDescription = string | React.ReactElement;
export type TContent = {
  title: string;
  description: TDescription;
  lists?: string[];
};
export type TDataContent = {
  title: string;
  content: TContent[][];
};

export const dataWtf: TDataContent[] = [
  {
    title: 'Token FAQ',
    content: [
      [
        {
          title: 'How to Top up my Token by Fooma balance?',
          description: (
            <div key={String(new Date().getTime())}>
              You can top up the Token balance on the WTF landing page on the
              Fooma app. You can use various payment methods such as <b>Ovo</b>,{' '}
              <b>Gopay</b>, <b>Virtual Account</b>, and <b>Credit Card</b> to
              top up Token
            </div>
          ),
        },
        {
          title: 'Bagaimana saya bisa membeli Token saya?',
          description: (
            <div key={String(new Date().getTime())}>
              Kamu bisa membeli Token dengan fitur Top up di dalam halaman WTF
              yang ada di aplikasi Fooma. Kamu bisa menggunakan berbagai cara
              pembayaran untuk menambah Token seperti <b>Ovo</b>, <b>Gopay</b>,{' '}
              <b>Virtual Account</b>, dan juga <b>Kartu Kredit</b>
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
              <span className="text-[#0099FF]">www.wethefest.com</span>, Ismaya
              Live App and Fooma App for further price details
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
              <span className="text-[#0099FF]">www.wethefest.com</span>, Ismaya
              Live App and Fooma App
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

export const dataMarlo: TDataContent[] = [
  {
    title: 'Token',
    content: [
      [
        {
          title: 'How to Top up my Token balance?',
          description: (
            <div key={String(new Date().getTime())}>
              You can top up the Token balance on the <b>MaRLo landing</b> page
              on the Fooma app. You can use various payment methods such as{' '}
              <b>Ovo</b>, <b>Gopay</b>, <b>Virtual Account</b>, and{' '}
              <b>Credit Card</b> to top up Token
            </div>
          ),
        },
        {
          title: 'Bagaimana saya bisa membeli Token saya?',
          description: (
            <div key={String(new Date().getTime())}>
              Kamu bisa membeli Token dengan fitur Top up di dalam{' '}
              <b>halaman MaRLo</b> yang ada di aplikasi Fooma. Kamu bisa
              menggunakan berbagai cara pembayaran untuk menambah Token seperti{' '}
              <b>Ovo</b>, <b>Gopay</b>, <b>Virtual Account</b>, dan juga{' '}
              <b>Kartu Kredit</b>
            </div>
          ),
        },
      ],
      [
        {
          title: 'Is there any pre-sale promo for Token?',
          description:
            'Yes! If you purchase 6 Tokens, then you will get a voucher for free nachos, and if you purchase 12 Tokens, you will get a voucher for a free chicken wings. Do note that this offer is only valid if you top up before 9 September 00.00',
        },
        {
          title: 'Apakah ada hadiah untuk pembelian pre-sale Token?',
          description:
            'Ada dong, kalau kamu membeli 6 Token, kamu berhak mendapatkan voucher yang bisa ditukar dengan nachos di MaRLo. Sedangkan jika kamu membeli 12 Token, maka kamu berhak mendapatkan voucher free chicken wings di MaRLo. Sebagai catatan, penawaran ini hanya berlaku jika kamu melakukan top up sebelum tanggal 9 September pukul 00.00',
        },
      ],
      [
        {
          title:
            'If I purchase 18 Token, will I get free drinks & free snack vouchers?',
          description:
            'Unfortunately, the promo is not accumulative and only valid for 1st purchase only. This means if you purchase 18 Token, you will only receive one voucher of free snacks',
        },
        {
          title:
            'Jika saya membeli 18 Token, apakah saya akan mendapatkan voucher minuman & makanan ringan gratis?',
          description:
            'Promo pre-sale Token tidak berlaku akumulatif dan hanya berlaku untuk pembelian pertama saja, sehingga jika kamu membeli 18 Token, maka kamu hanya berhak mendapatkan 1 voucher makanan ringan gratis saja',
        },
      ],
      [
        {
          title: 'How much is 1 Token worth?',
          description:
            '1 Token is worth IDR 50,000 with a minimum order of 5 tokens',
        },
        {
          title: 'Berapa nilai 1 Token?',
          description:
            '1 Token setara dengan IDR 50,000 dengan minimum pembelian sebanyak 5 token',
        },
      ],
      [
        {
          title: 'Is Token refundable?',
          description:
            'Yes, Token is refundable, with the maximum refunded amount being 100 Token or IDR 5,000,000 and without minimum refunded amount',
        },
        {
          title: 'Apakah Token itu dapat diuangkan kembali?',
          description:
            'Ya, Token dapat diuangkan kembali dengan jumlah maksimum yang dapat diuangkan adalah sebanyak 100 Token atau setara dengan dengan IDR 5,000,000 dan tidak ada batas minimum untuk refund',
        },
      ],
      [
        {
          title: 'How to make a refund for my Token?',
          description:
            'You can request a refund at our booth near the body check area. The booth is open from 23:00 to 03:00. Please note that refunds are limited to one transaction, and any tokens obtained afterward cannot be refunded.',
        },
        {
          title: 'Bagaimana cara saya untuk melakukan refund?',
          description:
            'Anda dapat mengajukan pengembalian dana di booth kami yang terletak di dekat area Body Check. Booth akan dibuka dari pukul 23:00 hingga 04:00. Anda bisa mengunjungi booth kami untuk melakukan refund yang berada di area body check, tapi mohon diingat, proses refund hanya berlaku 1 kali, sehingga token yang anda beli atau dapatkan setelahnya tidak dapat diuangkan kembali',
        },
      ],
      [
        {
          title: 'How to check my Token balance?',
          description:
            'You can check the balance of your Token balance on the MaRLo page inside Fooma',
        },
        {
          title: 'Bagaimana cara untuk mengecek sisa Token saya?',
          description:
            'Anda bisa melihat sisa Token di dalam halaman MaRLo yang ada di dalam Fooma',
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
            'Please close the Fooma app and reopen it again. Make sure your internet connection is stable. If the problem persists, please reach out to Fooma’s team in the location',
        },
        {
          title:
            'Apa yang harus dilakukan jika sudah melakukan top up Token namun Token belum bertambah?',
          description:
            'Anda bisa untuk menutup aplikasi Fooma, lalu membukanya kembali. Pastikan internet anda dalam keadaan yang baik. Jika masalah masih terjadi, silahkan menghubungi tim Fooma yang tersebar di dalam lokasi',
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
            'The refund booth is located near the body check area on the 1st floor',
        },
        {
          title: 'Dimana lokasi Refund Booth Fooma?',
          description:
            'Refund booth terletak di area body check yang berada di lantai 1',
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
            'Enter the MaRLo landing page from the MaRLo button on the Homepage',
            'Tap Food & Drink button or banner on the MaRLo Page and scan qr provided in each outlet',
            'You can also select the area > outlet > menu after tapping the Food & Drink button on the MaRLo landing page',
          ],
        },
        {
          title:
            'Bagaimana cara melakukan order makanan atau minuman dengan Fooma?',
          description:
            'Customer dapat melakukan order makanan atau minuman melalui Fooma dengan:',
          lists: [
            'Masuk ke dalam halaman MaRLo dari tombol MaRLo yang tersedia di halaman utama',
            'Pilih tombol atau banner Food & drink di dalam halaman MaRLo dan scan kode qr yang ada di outlet.',
            'Kamu juga bisa pilih Pilih Area > Outlet > Menu setelah memilih tombol Food & Drink di halaman MaRLo.',
          ],
        },
      ],
      [
        {
          title:
            'What should I do if internet access cannot be used to place food or drink orders through Fooma?',
          description:
            'You can place your orders at each respective outlet manually and tap pay button at MaRLo page, or you can connect to Fooma’s exclusive wifi',
        },
        {
          title:
            'Apa yang harus dilakukan jika akses internet tidak bisa digunakan untuk melakukan order makanan atau minuman melalui Fooma?',
          description:
            'Anda dapat melakukan order secara manual pada masing-masing outlet dan pilih tombol pay di halaman MaRLo, atau anda bisa juga mengakses internet menggunakan Wifi khusus pengguna Fooma',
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
            'Make sure your internet connection is stable and try requesting the OTP again. If the problem persists, please reach out to Fooma’s team in the area',
        },
        {
          title:
            'Apa yang harus dilakukan jika saya tidak menerima OTP pendaftaran akun pada aplikasi Fooma?',
          description:
            'Pastikan internet anda dalam kondisi yang baik dan lakukan request OTP ulang. Jika masalah masih terjadi, silahkan menghubungi tim Fooma yang tersebar di dalam lokasi',
        },
      ],
      [
        {
          title: 'What if there is a persistent error in the Fooma app?',
          description:
            'Please check whether the installed Fooma app is the latest version and download the latest version of Fooma from the App Store or Play Store. If the problem persists,  please reach out to Fooma’s team in the area',
        },
        {
          title:
            'Bagaimana jika ada error pada aplikasi Fooma yang terus terjadi?',
          description:
            'Silakan mengecek apakah aplikasi Fooma yang terinstall adalah versi terbaru dan download versi terbaru Fooma di App Store atau Play Store. Jika masalah masih terjadi, silahkan menghubungi tim Fooma yang tersebar di dalam lokasi',
        },
      ],
    ],
  },
  {
    title: 'Other',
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
    ],
  },
];

export const dataDWP: TDataContent[] = [
  {
    title: 'Token',
    content: [
      [
        {
          title: 'How can I add tokens to my balance?',
          description: (
            <div className="text-base ml-4">
              <ol className="list-decimal space-y-1">
                <li>Open the FOOMA App.</li>
                <li>Tap the "Event" button located at the top left.</li>
                <li>Navigate to the DWP page.</li>
                <li>Click on the "Top Up" button at the top right.</li>
                <li>
                  Specify the quantity of tokens you wish to add (minimum 3
                  tokens).
                </li>
                <li>Select "Pay with Token."</li>
                <li>
                  Complete the payment using Gopay, Ovo, credit card, or Bank
                  Virtual Account.
                </li>
                <li>
                  Your token balance will be automatically updated. If not,
                  refresh the app by scrolling down or restart it.
                </li>
                <li>
                  Ensure a stable internet connection; you can use FOOMA Free
                  WiFi if needed.
                </li>
              </ol>
            </div>
          ),
        },
        {
          title: 'Bagaimana saya bisa membeli Token saya?',
          description: (
            <div className="text-base ml-4">
              <ol className="list-decimal space-y-1">
                <li>Buka Aplikasi FOOMA Anda.</li>
                <li>Ketuk tombol "Event" yang berada di pojok kiri atas.</li>
                <li>Buka halaman DWP.</li>
                <li>Klik tombol "Top Up" yang berada di pojok kanan atas.</li>
                <li>
                  Tentukan jumlah token yang ingin Anda tambahkan (minimum 3
                  token).
                </li>
                <li>Pilih "Bayar dengan Token."</li>
                <li>
                  Selesaikan pembayaran menggunakan Gopay, Ovo, kartu kredit,
                  atau Rekening Virtual Bank.
                </li>
                <li>
                  Saldo token Anda akan otomatis diperbarui. Jika tidak,
                  perbarui aplikasi dengan menggeser ke bawah atau restart
                  aplikasinya.
                </li>
                <li>
                  Pastikan koneksi internet stabil; Anda dapat menggunakan FOOMA
                  Free WiFi jika diperlukan.
                </li>
              </ol>
            </div>
          ),
        },
      ],
      [
        {
          title: 'How much is 1 Token worth?',
          description:
            '1 Token is worth IDR 50,000 with a minimum top-up of 3 tokens or equal to IDR 150,000.',
        },
        {
          title: 'Berapa nilai 1 Token?',
          description:
            '1 Token setara dengan IDR 50,000 dengan minimum pembelian sebanyak 3 token atau setara dengan IDR 150,000.',
        },
      ],
      [
        {
          title: 'Is Token refundable?',
          description:
            'Yes, Tokens are refundable, with a maximum refundable amount of 100 Tokens or IDR 5,000,000 and no minimum refundable amount, unless you have won a pre-campaign event and received a voucher. (Example: if you top up 5 Tokens and win the Seagram raffle, you cannot refund those 5 Tokens. Please note that the amount you top up and winnings cannot be refunded; only Tokens that have not won prizes are eligible for refunds.)',
        },
        {
          title: 'Apakah Token itu dapat diuangkan kembali?',
          description:
            'Ya, Token dapat dikembalikan, dengan jumlah maksimum pengembalian sebesar 100 Token atau IDR 5.000.000 dan tanpa jumlah minimum pengembalian, kecuali Anda telah memenangkan acara pra-kampanye dan mendapatkan voucher. (Contoh: jika Anda top up 5 token dan memenangkan undian Seagram, maka Anda tidak dapat mengembalikan 5 token. Harap dicatat bahwa nominal yang Anda top up dan memenangkan hadiah tidak dapat di refund. Hanya token yang tidak memenangkan hadiah yang dapat dikembalikan.).',
        },
      ],
      [
        {
          title: 'How to make a refund for my Token?',
          description:
            ' You can request a refund at our booth near the body check area. The booth is open from 00:00 to 04:00. Please note that refunds are limited to one transaction, and any tokens obtained afterward cannot be refunded.',
        },
        {
          title: 'Bagaimana cara saya untuk melakukan refund?',
          description:
            'Anda dapat mengajukan pengembalian dana di booth kami yang terletak di dekat area Body Check. Booth akan dibuka dari pukul 00:00 hingga 04:00. Anda bisa mengunjungi booth kami untuk melakukan refund yang berada di area body check, mohon diingat bahwa proses refund hanya berlaku 1 kali, sehingga token yang anda beli atau dapatkan setelahnya tidak dapat diuangkan kembali',
        },
      ],
      [
        {
          title: 'How to check my Token balance?',
          description:
            'You can check the balance of your Token balance on the Event - #DWPXV page inside Fooma',
        },
        {
          title: 'Bagaimana cara untuk mengecek sisa Token saya?',
          description:
            'Anda bisa melihat sisa Token di dalam halaman Event - #DWPXV yang ada di dalam Fooma',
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
            'Please close the Fooma app and reopen it again. Make sure your internet connection is stable. If the problem persists, please reach out to Fooma’s team in the location',
        },
        {
          title:
            'Apa yang harus dilakukan jika sudah melakukan top up Token namun Token belum bertambah?',
          description:
            'Anda bisa untuk menutup aplikasi Fooma, lalu membukanya kembali. Pastikan internet anda dalam keadaan yang baik. Jika masalah masih terjadi, silahkan menghubungi tim Fooma yang tersebar di dalam lokasi',
        },
      ],
      [
        {
          title: 'What is Fooma’s exclusive Wifi?',
          description:
            'Fooma’s free wifi is a dedicated Wifi network for all Fooma’s members, with this wifi, you are able to access & use Fooma without any connection issues.',
        },
        {
          title: 'Apa itu Wifi khusus pengguna Fooma?',
          description:
            'Wifi gratis Fooma adalah jaringan Wifi khusus yang bisa digunakan oleh pengguna Fooma, dengan wifi ini, kamu bisa menggunakan Fooma tanpa batas.',
        },
      ],
      [
        {
          title: 'Where is Fooma’s Refund booth located?',
          description:
            'The refund booth is located near the body check area on the 1st floor',
        },
        {
          title: 'Dimana lokasi Refund Booth Fooma?',
          description:
            'Refund booth terletak di area body check yang berada di lantai 1',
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
            'Enter the Event landing page from the Event - #DWPXV button on the Homepage',
            'Scanning the QR code from the Food & Drink button on the Event - #DWPXV Page.',
            'Select the area > outlet > menu by clicking the Food & Drink button on the Event - #DWPXV',
          ],
        },
        {
          title:
            'Bagaimana cara melakukan order makanan atau minuman dengan Fooma?',
          description:
            'Customer dapat melakukan order makanan atau minuman melalui Fooma dengan:',
          lists: [
            'Masuk ke dalam halaman Event - #DWPXV dari tombol Event yang tersedia di halaman utama',
            'Scan kode QR dari tombol Food & drink di dalam halaman Event - #DWPXV',
            'Pilih Area > Outlet > Menu di dalam halaman Event - #DWPXV',
          ],
        },
      ],
      [
        {
          title:
            'What should I do if internet access cannot be used to place food or drink orders through Fooma?',
          description:
            'You can connect to Fooma’s free wifi to order food or drinks.',
        },
        {
          title:
            'Apa yang harus dilakukan jika akses internet tidak bisa digunakan untuk melakukan order makanan atau minuman melalui Fooma?',
          description:
            'Anda dapat connect ke wifi Fooma untuk melakukan pemesanan makanan atau minuman',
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
            'Make sure your internet connection is stable and try requesting the OTP again. If the problem persists, please reach out to Fooma’s team in the area',
        },
        {
          title:
            'Apa yang harus dilakukan jika saya tidak menerima OTP pendaftaran akun pada aplikasi Fooma?',
          description:
            'Pastikan internet anda dalam kondisi yang baik dan lakukan request OTP ulang. Jika masalah masih terjadi, silahkan menghubungi tim Fooma yang tersebar di dalam lokasi',
        },
      ],
      [
        {
          title: 'What if there is a persistent error in the Fooma app?',
          description:
            'Please check whether the installed Fooma app is the latest version and download the latest version of Fooma from the App Store or Play Store. If the problem persists,  please reach out to Fooma’s team in the area',
        },
        {
          title:
            'Bagaimana jika ada error pada aplikasi Fooma yang terus terjadi?',
          description:
            'Silakan mengecek apakah aplikasi Fooma yang terinstall adalah versi terbaru dan download versi terbaru Fooma di App Store atau Play Store. Jika masalah masih terjadi, silahkan menghubungi tim Fooma yang tersebar di dalam lokasi',
        },
      ],
    ],
  },
  {
    title: 'Voucher',
    content: [
      [
        {
          title: 'How can i use my #DWPXV Voucher?',
          description:
            'Enter the Event - #DWPXV button on the Homepage > Click Voucher button on the Event Feature > Redeem your voucher by showing the QR Code',
        },
        {
          title: 'Bagaimana cara menggunakan Voucher #DWPXV saya?',
          description:
            'Masuk ke dalam halaman Event - #DWPXV dari tombol Event yang tersedia di halaman utama > Klik tombol Voucher pada Event Feature > Tukarkan voucher Anda dengan menunjukkan Kode QR.',
        },
      ],
    ],
  },
  {
    title: 'Other',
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
    ],
  },
];

export const dataROC: TDataContent[] = [
  {
    title: 'Balance',
    content: [
      [
        {
          title: 'How to Top up my balance?',
          description: (
            <div key={String(new Date().getTime())}>
              You can top up the balance on the <b>Rex Orange County 2023</b>{' '}
              landing page on the Fooma app. You can use various payment methods
              such as <b>Ovo</b>, <b>Gopay</b>, <b>Virtual Account</b>, and{' '}
              <b>Credit Card</b> to top up Balance
            </div>
          ),
        },
        {
          title: 'Bagaimana saya bisa melakukan top up balance saya?',
          description: (
            <div key={String(new Date().getTime())}>
              Kamu bisa melakukan Top up balance di dalam halaman{' '}
              <b>Rex Orange County 2023 </b>
              yang ada di aplikasi Fooma. Kamu bisa menggunakan berbagai cara
              pembayaran untuk menambah Balance seperti <b>Ovo</b>, <b>Gopay</b>
              , <b>Virtual Account</b>, dan juga <b>Kartu Kredit</b>
            </div>
          ),
        },
      ],
      [
        {
          title: 'Is balance refundable?',
          description: 'No, you can not refund the remaining balance',
        },
        {
          title: 'Apakah balance itu dapat diuangkan kembali?',
          description:
            'Tidak, kamu tidak bisa melakukan refund dari sisa balance',
        },
      ],
      [
        {
          title: 'Can I transfer my balance to another Fooma account?',
          description:
            'Unfortunately, no, you can’t transfer balance to another Fooma account',
        },
        {
          title:
            'Apakah saya bisa mengirim balance saya ke akun Fooma yang lain?',
          description:
            'Tidak bisa, balance yang ada di akun Fooma kamu tidak bisa dikirim ke akun Fooma lain',
        },
      ],
      [
        {
          title: 'How do I check my balance?',
          description:
            'You can check the balance of your balance on the Rex Orange County 2023 page inside Fooma',
        },
        {
          title: 'Bagaimana cara untuk mengecek sisa balance saya?',
          description:
            'Anda bisa melihat sisa balance di dalam halaman Rex Orange County 2023 yang ada di dalam Fooma',
        },
      ],
      [
        {
          title:
            'Will I get Fooma’s coins if I make a purchase at the Rex Orange County 2023 event?',
          description:
            'Sadly, no, you will not get Fooma’s coins when purchasing the F&B in the Rex Orange County event',
        },
        {
          title:
            'Apakah saya akan mendapat koin Fooma ketika bertransaksi di dalam Rex Orange County 2023 event?',
          description:
            'Tidak, anda tidak akan mendapatkan koin Fooma ketika bertransaksi di dalam Rex Orange County 2023 event',
        },
      ],
      [
        {
          title:
            'What should I do if I have already topped up my balance but the balance has not been updated?',
          description:
            'Please close the Fooma app and reopen it again. Make sure your internet connection is stable. If the problem persists, please go to Fooma’s Support team to be checked',
        },
        {
          title:
            'Apa yang harus dilakukan jika sudah melakukan top up balance namun balance belum bertambah?',
          description:
            'Anda bisa untuk menutup aplikasi Fooma, lalu membukanya kembali. Pastikan internet anda dalam keadaan yang baik. Jika masalah masih terjadi, silahkan menghubungi tim Support Fooma untuk diperiksa oleh tim.',
        },
      ],
    ],
  },
  {
    title: 'Order',
    content: [
      [
        {
          title: 'How to place an order for food or drinks using Fooma?',
          description:
            'Customers can place orders for food or drinks through Fooma by:',
          lists: [
            'Enter the Rex Orange County 2023 landing page from the Rex Orange County 2023 button on the Homepage',
            'Scanning the QR code from the Food & Drink button on the Rex Orange County Page 2023.',
            'Select the area > outlet > menu by clicking the Food & Drink button on the Rex Orange County 2023 landing page.',
          ],
        },
        {
          title:
            'Bagaimana cara melakukan order makanan atau minuman dengan Fooma?',
          description:
            'Customer dapat melakukan order makanan atau minuman melalui Fooma dengan:',
          lists: [
            'Masuk ke dalam halaman Rex Orange County 2023 dari tombol Rex Orange County 2023 yang tersedia di halaman utama',
            'Scan kode QR dari tombol Food & drink di dalam halaman Rex Orange County 2023',
            'Pilih Area > Outlet > Menu setelah meng-scan kode QR',
          ],
        },
      ],
    ],
  },
  {
    title: 'Error',
    content: [
      [
        {
          title:
            'What should I do if I don’t receive the account registration OTP on the Fooma app?',
          description:
            'Make sure your internet connection is stable and try requesting the OTP again. If the problem persists, please reach out to our booth or  our staff member in the area',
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
            'Please check whether the installed Fooma app is the latest version and download the latest version of Fooma from the App Store or Play Store. If the problem persists, please contact the nearest Fooma booth or the Fooma staff present at the Rex Orange County 2023 event location.',
        },
        {
          title:
            'Bagaimana jika ada error pada aplikasi Fooma yang terus terjadi?',
          description:
            'Silakan mengecek apakah aplikasi Fooma yang terinstall adalah versi terbaru dan download versi terbaru Fooma di App Store atau Play Store. Jika masalah masih terjadi, harap hubungi booth Fooma terdekat atau petugas Fooma yang tersebar di lokasi acara Rex Orange County 2023.',
        },
      ],
    ],
  },
  {
    title: 'Other',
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
    ],
  },
];

export const dataSOD: TDataContent[] = [
  {
    title: 'Token',
    content: [
      [
        {
          title: 'How to Top up my Token balance?',
          description: (
            <div key={String(new Date().getTime())}>
              You can top up the SOD Token balance on the <b>Scream or Dance</b>{' '}
              landing page on the Fooma app. You can use various payment methods
              such as <b>Ovo</b>, <b>Gopay</b>, <b>Virtual Account</b>, and{' '}
              <b>Credit Card</b> to top up Token
            </div>
          ),
        },
        {
          title: 'Bagaimana saya bisa membeli Token saya?',
          description: (
            <div key={String(new Date().getTime())}>
              Kamu bisa membeli SOD Token dengan fitur Top up di dalam halaman{' '}
              <b>Scream or Dance </b>
              yang ada di aplikasi Fooma. Kamu bisa menggunakan berbagai cara
              pembayaran untuk menambah Token seperti <b>Ovo</b>, <b>Gopay</b>,{' '}
              <b>Virtual Account</b>, dan juga <b>kartu kredit</b>
            </div>
          ),
        },
      ],
      [
        {
          title: 'Is there any pre-sale promo for Token?',
          description:
            'Yes! If you purchase 150,000 Tokens, then you will get a voucher for free Yakitori Platter, if you purchase 250,000 Tokens, you will get a voucher for a free Nasi Ayam Sambel Bawang. if you purchase 200,000 Tokens, you will get a voucher for a free Nasi Goreng Gila, and if you purchase 300,000 Tokens, you will get a voucher for a free Chicken Wings & Rice. Do note that this offer is only valid if you top up before 27th of October 2023 at 01:00pm.',
        },
        {
          title: 'Apakah ada hadiah untuk pembelian pre-sale Token?',
          description:
            'Ada dong, Jika pembelian 150.000 Token maka kamu akan mendapatkan voucher gratis Yakitori Platter, jika pembelian 250.000 Token kamu akan mendapatkan voucher gratis Nasi Ayam Sambel Bawang, jika membeli 200.000 Token akan mendapatkan voucher gratis Nasi Goreng Gila, dan jika membeli 300.000 Token kamu akan mendapatkan voucher gratis Chicken Wings & Rice. Perlu diperhatikan bahwa penawaran ini hanya berlaku jika Kamu Top Up Token sebelum tanggal 27 Oktober 2023 pukul 13:00.',
        },
      ],
      [
        {
          title: 'How much is 1 Token worth?',
          description:
            '1 Token is worth IDR 1 with a minimum top-up of 50,000 tokens or IDR 50,000',
        },
        {
          title: 'Berapa nilai 1 Token?',
          description:
            '1 Token setara dengan IDR 1 dengan minimum pembelian sebanyak 50,000 token atau IDR 50,000',
        },
      ],
      [
        {
          title: 'Is Token refundable?',
          description:
            'Yes, Token is refundable with maximum token refund IDR 5,000,000 and every increment of IDR 5,000',
        },
        {
          title: 'Apakah Token itu dapat diuangkan kembali?',
          description:
            'Ya, Token dapat diuangkan kembali dengan maksimum pengembalian token IDR 5,000,000 dan per kelipatan IDR 5,000',
        },
      ],
      [
        {
          title: 'How to make a refund for my Token?',
          description:
            'You can request a refund at our booth near the ticketing area. The booth is open from 01:30 to 04:00. Token can be only be refund after the show on the same period as the concert. Please note that refunds are limited to one transaction, and any tokens obtained afterward cannot be refunded.',
        },
        {
          title: 'Bagaimana cara saya untuk melakukan refund?',
          description:
            'Anda dapat mengajukan pengembalian dana di booth kami yang terletak di dekat area ticketing. Booth akan dibuka dari pukul 01:30 hingga 04:00. Token hanya dapat dikembalikan setelah konser berakhir pada periode yang sama dengan tiket Anda. Anda bisa mengunjungi booth kami untuk melakukan refund yang berada di area ticketing, tapi mohon diingat, proses refund hanya berlaku 1 kali, sehingga token yang anda beli atau dapatkan setelahnya tidak dapat diuangkan kembali.',
        },
      ],
      [
        {
          title: 'How to check my Token?',
          description:
            'You can check the balance of your Token balance on the Scream or Dance page inside Fooma',
        },
        {
          title: 'Bagaimana cara untuk mengecek sisa Token saya?',
          description:
            'Anda bisa melihat sisa Token di dalam halaman Scream or Dance yang ada di dalam Fooma',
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
            'Tidak, kamu tidak akan mendapatkan koin Fooma ketika bertransaksi menggunakan Token',
        },
      ],
      [
        {
          title:
            'What should I do if I have already topped up my Token but the Token balance has not been updated?',
          description:
            'Please close the Fooma app and reopen it again. Make sure your internet connection is stable. If the problem persists, please reach out to Fooma’s team in the location',
        },
        {
          title:
            'Apa yang harus dilakukan jika sudah melakukan top up Token namun Token belum bertambah?',
          description:
            'Anda bisa untuk menutup aplikasi Fooma, lalu membukanya kembali. Pastikan internet anda dalam keadaan yang baik. Jika masalah masih terjadi, silahkan menghubungi tim Fooma yang tersebar di dalam lokasi',
        },
      ],
      [
        {
          title:
            'I have purchased 150,000 Token, 200,000 Token, 250,000 Token, or 300,000 Token but why haven’t I received the free snack vouchers?',
          description:
            'The free snack vouchers will be given to you digitally via Fooma’s app a maximum of 1x24 hours after you make the purchase.',
        },
        {
          title:
            'Saya sudah membeli 150,000 Token, 200,000 Token, 250,000 Token, or 300,000 Token, tapi mengapa saya belum menerima voucher minuman atau makanan gratis?',
          description:
            'Voucher makanan gratis akan diberikan secara otomatis ke dalam aplikasi Fooma kamu maksimum 1x24 jam setelah pembelian token.',
        },
      ],
      [
        {
          title: 'What is Fooma’s exclusive Wifi?',
          description:
            'Fooma’s exclusive wifi is a dedicated Wifi network for all Fooma’s members, with this wifi, you are able to access & use Fooma without any connection issues.',
        },
        {
          title: 'Apa itu Wifi khusus pengguna Fooma?',
          description:
            'Wifi khusus pengguna Fooma adalah jaringan Wifi khusus yang bisa digunakan oleh pengguna Fooma, dengan wifi ini, kamu bisa menggunakan Fooma tanpa batas.',
        },
      ],
      [
        {
          title: 'Where is Fooma’s Refund booth located?',
          description:
            'The refund booth is located near the on the spot ticketing area',
        },
        {
          title: 'Dimana lokasi Refund Booth Fooma?',
          description: 'Refund booth terletak di area ticketing on the spot',
        },
      ],
    ],
  },
  {
    title: 'Order',
    content: [
      [
        {
          title: 'How to place an order for food or drinks using Fooma?',
          description:
            'Customers can place orders for food or drinks through Fooma by:',
          lists: [
            'Enter the Scream or Dance landing page from the Event button on the Homepage',
            'Scanning the QR code from the Food & Drink button on the Scream or Dance Page.',
            'Select the area > outlet > menu by clicking the Food & Drink button on the Scream or Dance landing page.',
          ],
        },
        {
          title:
            'Bagaimana cara melakukan order makanan atau minuman dengan Fooma?',
          description:
            'Customer dapat melakukan order makanan atau minuman melalui Fooma dengan:',
          lists: [
            'Masuk ke dalam halaman Scream or Dance dari tombol Event yang tersedia di halaman utama',
            'Scan kode QR dari tombol Food & drink di dalam halaman Scream or Dance',
            'Pilih Area > Outlet > Menu setelah meng-scan kode QR',
          ],
        },
      ],
      [
        {
          title:
            'What should I do if internet access cannot be used to place food or drink orders through Fooma?',
          description:
            'You can connect to Fooma’s free wifi to order food or drinks.',
        },
        {
          title:
            'Apa yang harus dilakukan jika akses internet tidak bisa digunakan untuk melakukan order makanan atau minuman melalui Fooma?',
          description:
            'Anda dapat connect ke wifi Fooma untuk melakukan pemesanan makanan atau minuman di Scream or Dance.',
        },
      ],
    ],
  },
  {
    title: 'Error',
    content: [
      [
        {
          title:
            'What should I do if I don’t receive the account registration OTP on the Fooma app?',
          description:
            'Make sure your internet connection is stable and try requesting the OTP again. If the problem persists, please reach out to Fooma’s team in the area',
        },
        {
          title:
            'Apa yang harus dilakukan jika saya tidak menerima OTP pendaftaran akun pada aplikasi Fooma?',
          description:
            'Pastikan internet anda dalam kondisi yang baik dan lakukan request OTP ulang. Jika masalah masih terjadi, silahkan menghubungi tim Fooma yang tersebar di dalam lokasi',
        },
      ],
      [
        {
          title: 'What if there is a persistent error in the Fooma app?',
          description:
            'Please check whether the installed Fooma app is the latest version and download the latest version of Fooma from the App Store or Play Store. If the problem persists,  please reach out to Fooma’s team in the area',
        },
        {
          title:
            'Bagaimana jika ada error pada aplikasi Fooma yang terus terjadi?',
          description:
            'Silakan mengecek apakah aplikasi Fooma yang terinstall adalah versi terbaru dan download versi terbaru Fooma di App Store atau Play Store. Jika masalah masih terjadi, silahkan menghubungi tim Fooma yang tersebar di dalam lokasi',
        },
      ],
    ],
  },
  {
    title: 'Other',
    content: [
      [
        {
          title: 'How to display the Fooma Membership QR code?',
          description:
            'Open the Fooma app > Click on the top most part to display the QR code.',
        },
        {
          title: 'Bagaimana menampilkan QR Membership Fooma?',
          description:
            'Masuk ke aplikasi Fooma > Klik pada bagian paling atas untuk menampilkan QR',
        },
      ],
      [
        {
          title:
            'What’s the difference between ordering from Booth and Trolley?',
          description:
            'Ordering from Booth can be done using the Fooma app by choosing the booth and menu, the order could be picked up once the notification arrived informing that the order is ready to be picked up. Ordering from the Trolley can be done by showing the payment QR. Simply click the “Pay” button in the Scream or Dance page in Fooma.',
        },
        {
          title: 'Apa perbedaan order dari Booth dan gerobak/asongan?',
          description:
            'Order pada Booth dilakukan dengan memesan lewat aplikasi Fooma, memilih booth dan menu yang diinginkan, serta mengambil pesanan saat sudah siap untuk diambil. Order pada gerobak/asongan dapat langsung menunjukkan QR payment dengan klik tombol “Pay” pada halaman Scream or Dance di Fooma.',
        },
      ],
    ],
  },
];

export const dataOctobeerfeast: TDataContent[] = [
  {
    title: 'Token',
    content: [
      [
        {
          title: 'How to Top up my Token balance?',
          description: (
            <div key={String(new Date().getTime())}>
              You can top up the Token balance on the <b>Oktobeerfeast</b>{' '}
              landing page on the Fooma app. You can use various payment methods
              such as <b>Ovo</b>, <b>Gopay</b>, <b>Virtual Account</b>, and{' '}
              <b>Credit Card</b> to top up Balance
            </div>
          ),
        },
        {
          title: 'Bagaimana saya bisa membeli Token saya?',
          description: (
            <div key={String(new Date().getTime())}>
              Kamu bisa membeli Token dengan fitur Top up di dalam halaman{' '}
              <b>Oktobeerfeast</b> yang ada di aplikasi Fooma. Kamu bisa
              menggunakan berbagai cara pembayaran untuk menambah Balance
              seperti <b>Ovo</b>, <b>Gopay</b>, <b>Virtual Account</b>, dan juga{' '}
              <b>Kartu Kredit</b>
            </div>
          ),
        },
      ],
      [
        {
          title: 'Is there any pre-sale promo for Token?',
          description:
            'Yes! If you purchase 6 Tokens, then you will get a voucher for free Pepperoni Giant Pizza Slice. If you purchase 5 Tokens, you will get a voucher for free Truffle Mushroom Giant Pizza Slice. If you purchase 4 Tokens, then you will get a voucher for free Chicken Schnitzel on a Cone. Do note that this offer is only valid if you top up before 21 October 15.00',
        },
        {
          title: 'Apakah ada hadiah untuk pembelian pre-sale Token?',
          description:
            'Ada dong, kalau kamu membeli 6 Token, kamu berhak mendapatkan voucher yang bisa ditukar dengan 1 Pepperoni Giant Pizza Slice di Oktobeerfeast. Sedangkan jika kamu membeli 5 Token, maka kamu berhak mendapatkan voucher gratis 1 Truffle Mushroom Giant Pizza Slice di Oktobeerfeast. Kalau kamu membeli 4 Token, kamu berhak mendapatkan voucher yang bisa ditukar dengan 1 Chicken Schnitzel on a Cone di Oktobeerfeast. Sebagai catatan, penawaran ini hanya berlaku jika kamu melakukan top up sebelum tanggal 21 Oktober pukul 15.00',
        },
      ],
      [
        {
          title: 'If I purchase 10 Tokens, will I get 2 vouchers?',
          description:
            'Unfortunately, the promo is not accumulative and only valid for first purchase only. This means if you purchase 10 Tokens, you will only receive one voucher of free Pepperoni Giant Pizza Slice',
        },
        {
          title:
            'Jika saya membeli 10 Token, apakah saya akan mendapatkan 2 voucher gratis?',
          description:
            'Promo pre-sale Token tidak berlaku akumulatif dan hanya berlaku untuk pembelian pertama saja, sehingga jika kamu membeli 10 Token, maka kamu hanya berhak mendapatkan 1 voucher Pepperoni Giant Pizza Slice saja',
        },
      ],
      [
        {
          title: 'How much is 1 Token worth?',
          description:
            '1 Token is worth IDR 30,000 with a minimum top-up of 3 tokens',
        },
        {
          title: 'Berapa nilai 1 Token?',
          description:
            '1 Token setara dengan IDR 30,000 dengan minimum pembelian sebanyak 3 token',
        },
      ],
      [
        {
          title: 'Is Token refundable?',
          description:
            'Yes, Token is refundable, with the maximum refunded amount being 33 Token or IDR 1,000,000 and without minimum refunded amount',
        },
        {
          title: 'Apakah Token itu dapat diuangkan kembali?',
          description:
            'Ya, Token dapat diuangkan kembali dengan jumlah maksimum yang dapat diuangkan adalah sebanyak 33 Token atau setara dengan dengan IDR 1,000,000 dan tidak ada batas minimum untuk refund',
        },
      ],
      [
        {
          title: 'How to make a refund for my Token?',
          description:
            'You can request a refund at our booth near Pizza E Birra outlet. The booth is open from 23:00 to 01:00. Please note that refunds are limited to one transaction, and any tokens obtained afterward cannot be refunded.',
        },
        {
          title: 'Bagaimana cara saya untuk melakukan refund?',
          description:
            'Anda dapat mengajukan pengembalian dana di booth kami yang terletak di dekat outlet Pizza E Birra. Booth akan dibuka dari pukul 23:00 hingga 01:00. Mohon diingat, proses refund hanya berlaku 1 kali, sehingga token yang anda beli atau dapatkan setelahnya tidak dapat diuangkan kembali',
        },
      ],
      [
        {
          title: 'How to check my Token balance?',
          description:
            'You can check the balance of your Token balance on the Oktobeerfeast page inside Fooma',
        },
        {
          title: 'Bagaimana cara untuk mengecek sisa Token saya?',
          description:
            'Anda bisa melihat sisa Token di dalam halaman Oktobeerfeast yang ada di dalam Fooma',
        },
      ],
      [
        {
          title: 'Will I get Fooma coins if I make a purchase with Token?',
          description:
            'Sadly no, you will not get Fooma coins when purchasing with Token',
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
            'Please close the Fooma app and reopen it again. Make sure your internet connection is stable. If the problem persists, please reach out to Fooma’s team in the location',
        },
        {
          title:
            'Apa yang harus dilakukan jika sudah melakukan top up Token namun Token belum bertambah?',
          description:
            'Anda bisa untuk menutup aplikasi Fooma, lalu membukanya kembali. Pastikan internet anda dalam keadaan yang baik. Jika masalah masih terjadi, silahkan menghubungi tim Fooma yang tersebar di dalam lokasi',
        },
      ],
      [
        {
          title:
            'I have purchased 6 Tokens, but why haven’t I received the free food vouchers?',
          description:
            'The free food vouchers will be given to you digitally via Fooma’s app a maximum of 1x24 hours after you make the purchase.',
        },
        {
          title:
            'Saya sudah membeli 6, tapi mengapa saya belum menerima voucher makanan gratis?',
          description:
            'Voucher makanan gratis akan diberikan secara otomatis ke dalam aplikasi Fooma kamu maksimum 1x24 jam setelah pembelian token.',
        },
      ],
      [
        {
          title: 'What is Fooma’s exclusive Wifi?',
          description:
            'Fooma’s exclusive wifi is a dedicated Wifi network for all Fooma’s members, with this wifi, you are able to access & use Fooma without any connection issues.',
        },
        {
          title: 'Apa itu Wifi khusus pengguna Fooma?',
          description:
            'Wifi khusus pengguna Fooma adalah jaringan Wifi khusus yang bisa digunakan oleh pengguna Fooma, dengan wifi ini, kamu bisa menggunakan Fooma tanpa batas.',
        },
      ],
      [
        {
          title: 'Where is Fooma’s Refund booth located?',
          description:
            'The refund booth is located near Pizza E Birra outlet in Gandaria City',
        },
        {
          title: 'Dimana lokasi Refund Booth Fooma?',
          description:
            'Refund booth terletak di area outlet Pizza E Birra di Gandaria City',
        },
      ],
    ],
  },
  {
    title: 'Order',
    content: [
      [
        {
          title: 'How to place an order for food or drinks using Fooma?',
          description:
            'Customers can place orders for food or drinks through Fooma by:',
          lists: [
            'Enter the Oktobeerfeast landing page from the Oktobeerfeast button on the Homepage',
            'Scanning the QR code from the Food & Drink button on the Oktobeerfeast Page.',
            'Select the area > outlet > menu by clicking the Food & Drink button on the Oktobeerfeast landing page.',
          ],
        },
        {
          title:
            'Bagaimana cara melakukan order makanan atau minuman dengan Fooma?',
          description:
            'Customer dapat melakukan order makanan atau minuman melalui Fooma dengan:',
          lists: [
            'Masuk ke dalam halaman Oktobeerfeast dari tombol Oktobeerfeast yang tersedia di halaman utama',
            'Scan kode QR dari tombol Food & drink di dalam halaman Oktobeerfeast',
            'Pilih Area > Outlet > Menu setelah meng-scan kode QR',
          ],
        },
      ],
      [
        {
          title:
            'What should I do if internet access cannot be used to place food or drink orders through Fooma?',
          description:
            'You can connect to Fooma’s free wifi to order food or drinks.',
        },
        {
          title:
            'Apa yang harus dilakukan jika akses internet tidak bisa digunakan untuk melakukan order makanan atau minuman melalui Fooma?',
          description:
            'Anda dapat connect ke wifi Fooma untuk melakukan pemesanan makanan atau minuman di Oktobeerfeast.',
        },
      ],
    ],
  },
  {
    title: 'Error',
    content: [
      [
        {
          title:
            'What should I do if I don’t receive the account registration OTP on the Fooma app?',
          description:
            'Make sure your internet connection is stable and try requesting the OTP again. If the problem persists, please reach out to our booth or  our staff member in the area',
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
            'Please check whether the installed Fooma app is the latest version and download the latest version of Fooma from the App Store or Play Store. If the problem persists, please contact the nearest Fooma booth or the Fooma staff present at the Oktobeerfeast event location.',
        },
        {
          title:
            'Bagaimana jika ada error pada aplikasi Fooma yang terus terjadi?',
          description:
            'Silakan mengecek apakah aplikasi Fooma yang terinstall adalah versi terbaru dan download versi terbaru Fooma di App Store atau Play Store. Jika masalah masih terjadi, harap hubungi booth Fooma terdekat atau petugas Fooma yang tersebar di lokasi acara Oktobeerfeast.',
        },
      ],
    ],
  },
  {
    title: 'Other',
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
    ],
  },
];
