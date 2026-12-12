export interface CapsuleItem {
  id: string;
  title: string;
  message: string;
  capsuleColor: string;
  type: 'note' | 'voucher';
  voucherCode?: string;
}

export interface GoldenCapsuleConfig {
  title: string;
  letter: string;
  question: string;
  acceptLabel: string;
  declinePrompts: string[];
  forgivenTitle: string;
  forgivenMessage: string;
}

export const giftConfig = {
  appTitle: 'Lovey-Dovey Gashapon',
  recipientName: 'Sayang',
  senderName: 'Aku',
  introHint: 'Geser untuk putar mesin, lalu ketuk tombol di bawah.',

  capsules: [
    {
      id: 'kapsul-1',
      title: 'aku minta maaff yaa',
      message:
        'aku minta maaff kemarin udah menambah beban pekerjaan kamu dan ikut marah juga.. aku minta maaff masalahnya ga langsung diselesaiin.. aku minta maaff aku begitu lagi.. aku nyesel udah begitu lagi.. aku minta maaff sayangg',
      capsuleColor: '#F7B2BD',
      type: 'note',
    },
    {
      id: 'kapsul-2',
      title: 'Hukuman aku',
      message:
        'buat hukuman buat apa yang udah aku lakuin kita udah sepakat yaaa.. dan akan aku lakuin.. aku bakal semangat biar bisa turun minimal 2kg sampe akhir januari nantii, syukur2 kalo lebih dari 2kg',
      capsuleColor: '#FDE2B8',
      type: 'note',
    },
    {
      id: 'kapsul-3',
      title: 'Aku mohon sayangg',
      message:
        'sayangg aku mohon yaa tetep sama akuu.. aku bakal bebenah diri supaya ga kaya gitu lagii.. aku juga gamau begitu teruss.. gamau juga nantinya hubungan kita jadi semakin jelek.. aku gamauu.. jadi aku bebenah lagii tapi kamu tetep sama aku yaa..',
      capsuleColor: '#D8C8F2',
      type: 'note',
    },
    {
      id: 'kapsul-4',
      title: 'Aku mau kamu senyum lagii',
      message:
        'sayang aku abis ini senyum lagi yaa soalnya kalo senyum tambah cantik tauu hihi. benerann tambah cantikk. jadi senyum lagi yaa. ikan hiu makan tahu, lopyuuu mwaaaa',
      capsuleColor: '#BFE3D0',
      type: 'note',
    },
  ] as CapsuleItem[],

  goldenCapsule: {
    title: 'Buat kamu yang paling sabar',
    letter:
      'timaacii sayangg sudah mau ngegacha bola2 nyaa hehe, aku tau sabar kamu akan abis jadi aku gamau sampe sabar itu abiss.. dan akan lebih bebenah supaya bisa lebih baik lagii\n\nSekarang tinggal satu hal yang paling aku tunggu:',
    question: 'Maafin aku ya?',
    acceptLabel: 'Iya, aku maafin',
    declinePrompts: [
      'Belum mau...',
      'Masa nggak luluh dikit?',
      'Aku tambahin jajan lagi deh',
      'Janji beneran nggak ngulangin',
      'Tombol ini udah nggak mempan',
    ],
    forgivenTitle: 'Yeay, makasih Sayang!',
    forgivenMessage:
      'Screenshot halaman ini buat klaim semua voucher yang tadi keluar ya. Aku sayang kamu.',
  } as GoldenCapsuleConfig,
};
