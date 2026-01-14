// 성경 책 데이터
export interface BibleBook {
  id: string;
  name: string;
  chapters: number;
  testament: 'old' | 'new';
}

export const bibleBooks: BibleBook[] = [
  // 구약
  { id: 'genesis', name: '창세기', chapters: 50, testament: 'old' },
  { id: 'exodus', name: '출애굽기', chapters: 40, testament: 'old' },
  { id: 'leviticus', name: '레위기', chapters: 27, testament: 'old' },
  { id: 'numbers', name: '민수기', chapters: 36, testament: 'old' },
  { id: 'deuteronomy', name: '신명기', chapters: 34, testament: 'old' },
  { id: 'joshua', name: '여호수아', chapters: 24, testament: 'old' },
  { id: 'judges', name: '사사기', chapters: 21, testament: 'old' },
  { id: 'ruth', name: '룻기', chapters: 4, testament: 'old' },
  { id: '1samuel', name: '사무엘상', chapters: 31, testament: 'old' },
  { id: '2samuel', name: '사무엘하', chapters: 24, testament: 'old' },
  { id: 'psalms', name: '시편', chapters: 150, testament: 'old' },
  { id: 'proverbs', name: '잠언', chapters: 31, testament: 'old' },
  
  // 신약
  { id: 'matthew', name: '마태복음', chapters: 28, testament: 'new' },
  { id: 'mark', name: '마가복음', chapters: 16, testament: 'new' },
  { id: 'luke', name: '누가복음', chapters: 24, testament: 'new' },
  { id: 'john', name: '요한복음', chapters: 21, testament: 'new' },
  { id: 'acts', name: '사도행전', chapters: 28, testament: 'new' },
  { id: 'romans', name: '로마서', chapters: 16, testament: 'new' },
  { id: '1corinthians', name: '고린도전서', chapters: 16, testament: 'new' },
  { id: '2corinthians', name: '고린도후서', chapters: 13, testament: 'new' },
  { id: 'galatians', name: '갈라디아서', chapters: 6, testament: 'new' },
  { id: 'ephesians', name: '에베소서', chapters: 6, testament: 'new' },
  { id: 'philippians', name: '빌립보서', chapters: 4, testament: 'new' },
  { id: 'colossians', name: '골로새서', chapters: 4, testament: 'new' },
  { id: 'revelation', name: '요한계시록', chapters: 22, testament: 'new' },
];

// 성경 버전
export interface BibleVersion {
  id: string;
  name: string;
  shortName: string;
  language: string;
  description: string;
}

export const bibleVersions: BibleVersion[] = [
  { id: 'krv', name: '개역개정', shortName: '개역개정', language: '한국어', description: '대한성서공회 표준 번역' },
  { id: 'nkrv', name: '새번역', shortName: '새번역', language: '한국어', description: '새로운 한글 번역' },
  { id: 'niv', name: 'New International Version', shortName: 'NIV', language: 'English', description: 'Modern English Translation' },
  { id: 'kjv', name: 'King James Version', shortName: 'KJV', language: 'English', description: 'Classic English Translation' },
  { id: 'esv', name: 'English Standard Version', shortName: 'ESV', language: 'English', description: 'Literal Translation' },
  { id: 'nlt', name: 'New Living Translation', shortName: 'NLT', language: 'English', description: 'Easy-to-read Translation' },
];

// 샘플 구절 데이터
export interface Verse {
  verse: number;
  text: string;
}

export const sampleVerses: Record<string, Record<number, Verse[]>> = {
  genesis: {
    1: [
      { verse: 1, text: '태초에 하나님이 천지를 창조하시니라' },
      { verse: 2, text: '땅이 혼돈하고 공허하며 흑암이 깊음 위에 있고 하나님의 영은 수면 위에 운행하시니라' },
      { verse: 3, text: '하나님이 이르시되 빛이 있으라 하시니 빛이 있었고' },
      { verse: 4, text: '빛이 하나님이 보시기에 좋았더라 하나님이 빛과 어둠을 나누사' },
      { verse: 5, text: '하나님이 빛을 낮이라 부르시고 어둠을 밤이라 부르시니라 저녁이 되고 아침이 되니 이는 첫째 날이니라' },
    ],
  },
  john: {
    1: [
      { verse: 1, text: '태초에 말씀이 계시니라 이 말씀이 하나님과 함께 계셨으니 이 말씀은 곧 하나님이시니라' },
      { verse: 2, text: '그가 태초에 하나님과 함께 계셨고' },
      { verse: 3, text: '만물이 그로 말미암아 지은 바 되었으니 지은 것이 하나도 그가 없이는 된 것이 없느니라' },
      { verse: 4, text: '그 안에 생명이 있었으니 이 생명은 사람들의 빛이라' },
      { verse: 5, text: '빛이 어둠에 비치되 어둠이 깨닫지 못하더라' },
    ],
    3: [
      { verse: 16, text: '하나님이 세상을 이처럼 사랑하사 독생자를 주셨으니 이는 그를 믿는 자마다 멸망하지 않고 영생을 얻게 하려 하심이라' },
      { verse: 17, text: '하나님이 그 아들을 세상에 보내신 것은 세상을 심판하려 하심이 아니요 그로 말미암아 세상이 구원을 받게 하려 하심이라' },
    ],
  },
  psalms: {
    23: [
      { verse: 1, text: '여호와는 나의 목자시니 내게 부족함이 없으리로다' },
      { verse: 2, text: '그가 나를 푸른 풀밭에 누이시며 쉴 만한 물가로 인도하시는도다' },
      { verse: 3, text: '내 영혼을 소생시키시고 자기 이름을 위하여 의의 길로 인도하시는도다' },
      { verse: 4, text: '내가 사망의 음침한 골짜기로 다닐지라도 해를 두려워하지 않을 것은 주께서 나와 함께 하심이라 주의 지팡이와 막대기가 나를 안위하시나이다' },
    ],
  },
  matthew: {
    5: [
      { verse: 3, text: '심령이 가난한 자는 복이 있나니 천국이 그들의 것임이요' },
      { verse: 4, text: '애통하는 자는 복이 있나니 그들이 위로를 받을 것임이요' },
      { verse: 5, text: '온유한 자는 복이 있나니 그들이 땅을 기업으로 받을 것임이요' },
      { verse: 6, text: '의에 주리고 목마른 자는 복이 있나니 그들이 배부를 것임이요' },
      { verse: 7, text: '긍휼히 여기는 자는 복이 있나니 그들이 긍휼히 여김을 받을 것임이요' },
      { verse: 8, text: '마음이 청결한 자는 복이 있나니 그들이 하나님을 볼 것임이요' },
    ],
  },
};

// 빈 장에 대한 기본 메시지
export function getVerses(bookId: string, chapter: number): Verse[] {
  return sampleVerses[bookId]?.[chapter] || [
    { verse: 1, text: '이 장의 내용은 아직 로드되지 않았습니다.' },
  ];
}
