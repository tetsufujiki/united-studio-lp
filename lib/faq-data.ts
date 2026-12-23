/**
 * FAQ Data - Single Source of Truth for FAQ content
 * Used by both the FAQ page display and JSON-LD schema generation
 */

export interface FAQItem {
  cancellation?: boolean;
  question: string;
  answer: string;
  followUpAnswer?: string;
  supportingLink?: {
    label: string;
    href: string;
  };
  link?: {
    label: string;
    href: string;
    newTab?: boolean;
    separateLine?: boolean;
    includeInStructuredData?: boolean;
  };
}

export interface FAQSection {
  id: string;
  number: number;
  title: string;
  items: FAQItem[];
}

export const faqSections: FAQSection[] = [
  {
    id: 'recording',
    number: 1,
    title: '録音について',
    items: [
      {
        question: '東京で歌ってみた録音に対応したスタジオを探しています。',
        answer: 'USI新河岸音楽工務所は東京・板橋の完全予約制レコーディングスタジオです。録音からMix・Masteringまでエンジニア付きでサポートします。',
        link: {
          label: '歌ってみた録音の詳しい流れはこちら',
          href: 'https://utattemita.united-studio.com/',
          newTab: false,
          separateLine: true,
          includeInStructuredData: true,
        },
      },
      {
        question: 'レコーディングにはエンジニアが付きますか？',
        answer: 'はい。すべてのセッションにエンジニアが同席します。録音から編集・Mix・Masteringまで、一人のエンジニアが一貫して担当するため、録音中に共有した表現や音の方向性を完成までつなげられます。',
      },
      {
        question: '初めてですが大丈夫ですか？',
        answer: 'もちろん大丈夫です。初めての方にも多くご利用いただいています。歌唱経験や録音経験にかかわらず、通常の2時間セッションで完成まで進められるよう、エンジニアが録音の進行や仕上げをサポートします。少しずつ緊張もほぐれ、楽しく収録できる方がほとんどです。',
      },
      {
        question: '用意するものはありますか？',
        answer: '伴奏音源（カラオケ）をご用意ください。歌詞カードは必要に応じてご準備ください。あとは喉を潤すお水などをご持参いただければ大丈夫です。',
      },
      {
        question: 'ボーカル録音だけでも利用できますか？',
        supportingLink: {
          label: 'ボーカルのみのレコーディングについて詳しく見る',
          href: 'https://studio.united-studio.com/vocal-recording',
        },
        answer: 'はい、ボーカル録音だけでもご利用いただけます。\n\nお客様の9割以上が、ボーカル録音・歌ってみた・カバー曲などの歌録りです。安心してお任せください。',
        followUpAnswer: '声優・歌唱オーディション提出用の録音や、ボイスサンプル、ナレーション収録については、専用ページのFAQでも詳しくご案内しています。',
        link: {
          label: '声優・歌唱オーディション録音について詳しく見る',
          href: 'https://studio.united-studio.com/audition-recording',
          newTab: false,
          separateLine: true,
          includeInStructuredData: true,
        },
      },
    ],
  },
  {
    id: 'time',
    number: 2,
    title: '時間について',
    items: [
      {
        question: '録音からMix・Masteringまで当日中に完成しますか？',
        answer: '通常のボーカル収録では、録音から編集・Mix・Masteringまで、2時間のセッション内で完了し、その日のうちに完成音源をお持ち帰りいただいています。',
      },
      {
        question: '1曲にどのくらいの時間がかかりますか？',
        answer: '歌録りに必要な時間は、お客様によって異なります。一般的には歌録りに約1時間程度かけることが多く、その後残り時間でピッチ・リズム修正、ミックス、マスタリングなどの仕上げ作業を行います。',
      },
      {
        question: '2時間で2曲歌えますか？',
        answer: '可能です。ただし1曲あたり歌入れ約30分、仕上げ約30分程度のペースとなります。歌い直しやパート数が多い場合は時間内に仕上がらない場合があります。',
      },
      {
        question: '当日の延長はできますか？',
        answer: 'はい、後の時間に空きがあれば、1時間単位で延長が可能です。',
      },
      {
        question: 'スタジオに早めに入れますか？',
        answer: 'スタジオ内には、ご利用開始までお待ちいただける場所がございません。他のお客様のご利用もございますので、ご予約の開始時刻に合わせてお越しください。',
      },
      {
        question: '予約の変更・キャンセルはできますか？',
        cancellation: true,
        answer: 'マイページから以下の期限までお手続きいただけます。予約変更はご利用日の前日23:59まで、キャンセルはご予約開始時刻の直前までです。直前の変更やキャンセルで、次回のご予約が事前払いになる場合があります。',
        link: {
          label: 'キャンセルポリシーを見る',
          href: 'https://reserve.united-studio.com/cancellation-policy',
          newTab: false,
          separateLine: true,
          includeInStructuredData: true,
        },
      },
    ],
  },
  {
    id: 'audio-source',
    number: 3,
    title: '音源について',
    items: [
      {
        question: 'カラオケ音源はどのように送ればいいですか？',
        answer: 'ご予約確定後、[[マイページ]]でご利用日を選び、音源や歌詞、楽譜、参考動画などをお送りください。Google Driveやギガファイル便の共有リンクも送れます。\n\n事前にお送りいただくと当日の録音がスムーズです。当日、USBメモリでお持ちいただいても構いません。',
      },
      {
        question: 'カラオケ音源はどこで入手できますか？',
        answer: 'YouTubeなどで公開されているカラオケ音源を利用できる場合があります。ただし著作権や利用許諾条件を必ずご確認ください。当スタジオでは音源の準備や提供は行っておりません。',
      },
      {
        question: 'ミックスは別料金ですか？',
        answer: 'いいえ。ミックス・マスタリングはスタジオ利用料金に含まれます。予約時間内で仕上げまで進めます。多人数での収録や特に複雑な制作の場合は、追加時間や別日のセッションをご相談することがあります。',
      },
      {
        question: 'Mixは別の方にお願いするので歌だけ録って欲しいです。',
        answer: 'はい。レコーディングした音素材をファイルでお渡しいたします。収録開始時にお知らせください。',
      },
    ],
  },
  {
    id: 'data',
    number: 4,
    title: 'データについて',
    items: [
      {
        question: '完成した音源や動画はどのように受け取れますか？',
        answer: '納品のお知らせがメールで届いたら、[[マイページ]]から音源や動画をスマートフォンやパソコンにダウンロードできます。対応する形式なら、その場で再生して確認できます。容量が大きい場合はWi-Fiのご利用がおすすめです。',
      },
      {
        question: '後日、録音したボーカルデータなどをいただくことはできますか？',
        answer: 'はい。必要な録音データが残っていればお渡しできます。次回のご予約時間内に書き出す場合は追加料金はかかりません。次回を待たずに新たに書き出す場合は、平日7,000円（税込）から、土日祝日は実際の作業開始時刻に応じたスタジオ利用料金の1時間分からです。音声素材での納品が必要な場合は、収録開始時にお知らせください。',
        supportingLink: { label: '時間外作業料金（第8条）', href: 'https://reserve.united-studio.com/terms#article-8' },
      },
      {
        question: '納品ファイルはいつまで保存されますか？',
        answer: 'マイページでの保存期間は納品から原則30日間です。表示されている期限までに、ご自身の端末に保存して、正常に開けることをご確認ください。',
      },
      {
        question: '先日録音した音素材は貰えますか？',
        answer: 'はい、お渡し可能です。次回のご予約がある場合は、ご来店時に書き出し作業を行いお渡しいたします。\n\nお急ぎの場合は、時間外作業として対応いたします。その場合は、スタジオ利用料金1時間分を頂戴し、データを書き出してお送りいたします。',
      },
    ],
  },
  {
    id: 'video',
    number: 5,
    title: '動画撮影について',
    items: [
      {
        question: '2時間で撮影込みは可能ですか？',
        answer: '可能です。歌の完成まで約90分、残り時間で動画撮影を行うケースが一般的です。ご希望に応じて時間配分を調整できます。',
      },
      {
        question: 'YouTubeへアップできますか？',
        answer: 'はい。完成した音源入り動画をそのままアップロードできます。タイトル設定やサムネイル作成などの編集はお客様ご自身でお願いいたします。',
      },
      {
        question: '録音しながら撮影できますか？',
        answer: '録音作業中はスタッフによるカメラ操作ができないため、撮影はお客様ご自身でお願いいたします。カメラマンに同行いただくことも可能です。',
      },
    ],
  },
  {
    id: 'equipment',
    number: 6,
    title: '楽器・設備について',
    items: [
      {
        question: '弾き語りのレコーディングはできますか？',
        answer: '可能です。通常は楽器演奏を録音した後にボーカルを収録する方法をおすすめしております。',
      },
      {
        question: '楽器は貸してもらえますか？',
        answer: '基本的にお持ち込みをお願いしております。常設機材として KORG SV-2S 88鍵ステージピアノをご利用いただけます。',
      },
      {
        question: '機材リストはありますか？',
        answer: 'スタジオ環境・常設機材一覧は',
        link: {
          label: 'こちら',
          href: 'https://studio.united-studio.com/studio',
        },
      },
    ],
  },
  {
    id: 'people',
    number: 7,
    title: 'ご利用人数について',
    items: [
      {
        question: '2人での利用は可能ですか？料金は変わりますか？',
        answer: 'はい、2名様でのご利用も可能です。料金は変わりません。',
      },
      {
        question: '同時に何名のレコーディングができますか？',
        answer: 'コーラスなど同時録音が必要な場合、5〜6名程度まで対応可能です。人数が多い場合は時間に余裕を持ったご予約をおすすめいたします。',
      },
      {
        question: '付き添いや見学はできますか？',
        answer: 'はい、可能です。マネージャーさんやディレクターさんはもちろん、付き添いや見学の方も一緒にお越しいただけます。',
      },
    ],
  },
];

/**
 * Generate FAQ Page JSON-LD schema
 * Returns a complete FAQPage schema with proper structure and references
 */
export function generateFAQPageSchema() {
  const mainEntity = faqSections.flatMap(section =>
    section.items.map(item => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: [
          item.answer,
          item.supportingLink && `${item.supportingLink.label}: ${item.supportingLink.href}`,
          item.followUpAnswer,
          item.link?.includeInStructuredData && `${item.link.label}: ${item.link.href}`,
        ].filter(Boolean).join('\n\n').replaceAll('[[マイページ]]', 'マイページ'),
      },
    }))
  );

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://rec.united-studio.com/faq#webpage',
    url: 'https://rec.united-studio.com/faq',
    name: 'よくある質問 | USI新河岸音楽工務所',
    inLanguage: 'ja-JP',
    about: {
      '@id': 'https://rec.united-studio.com/#localbusiness',
    },
    mainEntity,
  };
}
