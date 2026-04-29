import type { Board, Post } from "@/types/arcanum";

export const boards: Board[] = [
  {
    id: "b-hermetic",
    name: {
      en: "Hermetic Archive",
      ko: "헤르메스 아카이브",
      ja: "ヘルメス文書館",
      pt: "Arquivo Hermetico"
    },
    slug: "hermetic-archive",
    description: {
      en: "Primary texts, rituals, and commentary around Western esotericism.",
      ko: "서양 오컬트의 원전, 의식, 주석을 모으는 게시판입니다.",
      ja: "西洋秘教の原典、儀式、注釈を扱う掲示板です。",
      pt: "Textos primarios, rituais e comentarios sobre esoterismo ocidental."
    },
    icon: "H",
    category: "Western Esotericism",
    countryCode: "GB",
    createdBy: "Archivist Rowan",
    postCount: 128,
    tags: ["hermeticism", "alchemy", "ritual"]
  },
  {
    id: "b-dokkaebi",
    name: {
      en: "Korean Spirit Fieldnotes",
      ko: "한국 영혼 현장노트",
      ja: "韓国精霊フィールドノート",
      pt: "Notas de campo dos espiritos coreanos"
    },
    slug: "korean-spirit-fieldnotes",
    description: {
      en: "Local folklore, oral histories, and living regional traditions.",
      ko: "지역 설화, 구전 기록, 현재 이어지는 민속 전통을 기록합니다.",
      ja: "地域伝承、口承史、現在も続く民俗伝統を記録します。",
      pt: "Folclore local, historias orais e tradicoes regionais vivas."
    },
    icon: "K",
    category: "Myth & Folklore",
    countryCode: "KR",
    createdBy: "Mirae",
    postCount: 84,
    tags: ["folklore", "shamanism", "fieldwork"]
  },
  {
    id: "b-oro",
    name: {
      en: "Oroboros Lab",
      ko: "오로보로스 연구실",
      ja: "ウロボロス研究室",
      pt: "Laboratorio Oroboros"
    },
    slug: "oroboros-lab",
    description: {
      en: "Symbol systems, divination experiments, and comparative occult tools.",
      ko: "상징 체계, 점술 실험, 비교 오컬트 도구를 다룹니다.",
      ja: "象徴体系、占術実験、比較オカルト道具を扱います。",
      pt: "Sistemas simbolicos, experimentos divinatorios e ferramentas ocultistas comparadas."
    },
    icon: "O",
    category: "Prophecy & Oracle",
    countryCode: "US",
    createdBy: "Nocturne",
    postCount: 57,
    tags: ["tarot", "symbols", "oracle"]
  },
  {
    id: "b-lemuria",
    name: {
      en: "Lemuria Index",
      ko: "레무리아 색인",
      ja: "レムリア索引",
      pt: "Indice Lemuria"
    },
    slug: "lemuria-index",
    description: {
      en: "Lost civilizations, UFO lore, and alternate archaeological claims.",
      ko: "잃어버린 문명, UFO 전승, 대안 고고학 주장을 검토합니다.",
      ja: "失われた文明、UFO 伝承、代替考古学の主張を検討します。",
      pt: "Civilizacoes perdidas, tradicoes de UFO e alegacoes arqueologicas alternativas."
    },
    icon: "L",
    category: "UFO & Lost Civilizations",
    countryCode: "BR",
    createdBy: "Caio",
    postCount: 42,
    tags: ["ufo", "lemuria", "archaeology"]
  }
];

export const posts: Post[] = [
  {
    id: "p-emerald",
    boardId: "b-hermetic",
    authorName: "Archivist Rowan",
    authorCountry: "GB",
    title: {
      en: "Emerald Tablet translation comparison",
      ko: "에메랄드 타블렛 번역 비교",
      ja: "エメラルド・タブレット翻訳比較",
      pt: "Comparacao de traducoes da Tabua de Esmeralda"
    },
    content: {
      en: "A line-by-line comparison of three public translations, focused on correspondences, materia, and the phrase as above so below.",
      ko: "세 공개 번역본을 줄 단위로 비교하며 대응, 물질, 위와 같이 아래도 같다는 구절을 중심으로 봅니다.",
      ja: "三つの公開翻訳を行ごとに比較し、照応、物質、上なるものは下なるものの句を中心に読みます。",
      pt: "Comparacao linha a linha de tres traducoes publicas, focada em correspondencias, materia e na frase assim em cima como embaixo."
    },
    tags: ["hermeticism", "translation", "alchemy"],
    viewCount: 2890,
    likeCount: 231,
    commentCount: 34,
    createdAt: "2026-04-22T09:30:00.000Z"
  },
  {
    id: "p-mountain",
    boardId: "b-dokkaebi",
    authorName: "Mirae",
    authorCountry: "KR",
    title: {
      en: "Mountain shrine symbols in Gangwon oral stories",
      ko: "강원 구전 이야기 속 산신당 상징",
      ja: "江原の口承に見る山の祠の象徴",
      pt: "Simbolos de santuarios de montanha em narrativas de Gangwon"
    },
    content: {
      en: "Notes from interviews about shrine ribbons, threshold stones, and recurring guardian motifs in mountain village narratives.",
      ko: "산촌 이야기에서 반복되는 신당 리본, 문턱돌, 수호자 모티프에 관한 인터뷰 노트입니다.",
      ja: "山村の物語に現れる祠のリボン、境界石、守護者モチーフについての聞き取りノートです。",
      pt: "Notas de entrevistas sobre fitas de santuario, pedras de limiar e motivos guardioes em aldeias de montanha."
    },
    tags: ["folklore", "fieldwork", "korea"],
    viewCount: 914,
    likeCount: 88,
    commentCount: 12,
    createdAt: "2026-04-26T13:10:00.000Z"
  },
  {
    id: "p-tarot",
    boardId: "b-oro",
    authorName: "Nocturne",
    authorCountry: "US",
    title: {
      en: "Building a tagged tarot spread library",
      ko: "태그 기반 타로 스프레드 라이브러리 만들기",
      ja: "タグ付きタロット展開ライブラリを作る",
      pt: "Criando uma biblioteca de tiragens de tarot com tags"
    },
    content: {
      en: "Proposal for searchable spread metadata: question type, card count, ritual duration, and reader difficulty.",
      ko: "질문 유형, 카드 수, 의식 시간, 리더 난이도로 검색 가능한 스프레드 메타데이터 제안입니다.",
      ja: "質問タイプ、カード枚数、儀式時間、読み手の難度で検索できる展開メタデータ案です。",
      pt: "Proposta de metadados pesquisaveis: tipo de pergunta, numero de cartas, duracao ritual e dificuldade."
    },
    tags: ["tarot", "tags", "oracle"],
    viewCount: 1430,
    likeCount: 127,
    commentCount: 21,
    createdAt: "2026-04-28T06:20:00.000Z"
  },
  {
    id: "p-lemuria",
    boardId: "b-lemuria",
    authorName: "Caio",
    authorCountry: "BR",
    title: {
      en: "Lemuria claims that deserve a source audit",
      ko: "출처 검토가 필요한 레무리아 주장들",
      ja: "出典監査が必要なレムリア説",
      pt: "Alegacoes sobre Lemuria que merecem auditoria de fontes"
    },
    content: {
      en: "A neutral audit list for commonly repeated Lemuria claims, grouped by primary source, modern retelling, and unsupported leap.",
      ko: "자주 반복되는 레무리아 주장을 원출처, 현대 재서술, 근거 없는 비약으로 나눈 중립 검토 목록입니다.",
      ja: "よく繰り返されるレムリア説を原典、現代の再話、根拠のない飛躍に分けた中立的な監査リストです。",
      pt: "Lista neutra de auditoria para alegacoes frequentes sobre Lemuria, separada por fonte primaria, releitura moderna e salto sem suporte."
    },
    tags: ["lemuria", "sources", "ufo"],
    viewCount: 752,
    likeCount: 64,
    commentCount: 9,
    createdAt: "2026-04-24T18:45:00.000Z"
  }
];

export const categories = Array.from(new Set(boards.map((board) => board.category)));
export const tags = Array.from(new Set([...boards.flatMap((board) => board.tags), ...posts.flatMap((post) => post.tags)])).sort();
