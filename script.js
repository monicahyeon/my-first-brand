const svgUri = (svg) => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.trim());

const THUMBS = {
  1: svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280"><rect width="400" height="280" fill="#FAFAF7"/><circle cx="200" cy="140" r="52" fill="#FF4F1F"/><circle cx="115" cy="95" r="24" fill="#111111"/><circle cx="285" cy="95" r="24" fill="#2563EB"/><circle cx="120" cy="195" r="20" fill="#10B981"/><circle cx="280" cy="195" r="20" fill="#F59E0B"/><line x1="200" y1="140" x2="115" y2="95" stroke="#111111" stroke-width="3"/><line x1="200" y1="140" x2="285" y2="95" stroke="#111111" stroke-width="3"/><line x1="200" y1="140" x2="120" y2="195" stroke="#111111" stroke-width="3"/><line x1="200" y1="140" x2="280" y2="195" stroke="#111111" stroke-width="3"/><text x="200" y="147" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="800" fill="#fff">ME</text></svg>`),
  2: svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280"><rect width="400" height="280" fill="#F3F4F6"/><rect x="65" y="95" width="80" height="110" fill="#FFFFFF" stroke="#111111" stroke-width="3"/><rect x="160" y="75" width="80" height="130" fill="#111111"/><rect x="255" y="110" width="80" height="95" fill="#2563EB"/><rect x="82" y="118" width="46" height="24" fill="#FF4F1F"/><rect x="177" y="100" width="46" height="24" fill="#FAFAF7"/><circle cx="295" cy="145" r="16" fill="#FAFAF7"/><line x1="40" y1="205" x2="360" y2="205" stroke="#111111" stroke-width="3"/></svg>`),
  3: svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280"><rect width="400" height="280" fill="#FFFBEB"/><rect x="110" y="65" width="180" height="150" fill="#FFFFFF" stroke="#111111" stroke-width="3"/><rect x="110" y="65" width="180" height="32" fill="#111111"/><circle cx="165" cy="145" r="24" fill="#F59E0B"/><rect x="205" y="122" width="60" height="12" fill="#111111"/><rect x="205" y="144" width="48" height="10" fill="#888"/><rect x="205" y="164" width="54" height="10" fill="#888"/><text x="200" y="87" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="700" fill="#fff">PRODUCT</text></svg>`),
  4: svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280"><rect width="400" height="280" fill="#EEF2FF"/><rect x="60" y="85" width="280" height="110" rx="55" fill="#FFFFFF" stroke="#111111" stroke-width="3"/><text x="200" y="152" text-anchor="middle" font-family="sans-serif" font-size="38" font-weight="900" fill="#111111" letter-spacing="2">NAME!</text><circle cx="315" cy="95" r="18" fill="#FF4F1F"/></svg>`),
  5: svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280"><rect width="400" height="280" fill="#FAFAF7"/><rect x="65" y="70" width="65" height="140" fill="#FF4F1F" stroke="#111111" stroke-width="2"/><rect x="135" y="70" width="65" height="140" fill="#F59E0B" stroke="#111111" stroke-width="2"/><rect x="205" y="70" width="65" height="140" fill="#10B981" stroke="#111111" stroke-width="2"/><rect x="275" y="70" width="65" height="140" fill="#2563EB" stroke="#111111" stroke-width="2"/></svg>`),
  6: svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280"><rect width="400" height="280" fill="#F5F5F7"/><text x="120" y="175" text-anchor="middle" font-family="serif" font-size="110" font-weight="700" fill="#111111">Aa</text><text x="285" y="170" text-anchor="middle" font-family="sans-serif" font-size="92" font-weight="800" fill="#FF4F1F">가</text><line x1="55" y1="185" x2="345" y2="185" stroke="#111111" stroke-width="2" stroke-dasharray="6 6"/></svg>`),
  7: svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280"><rect width="400" height="280" fill="#FAFAF7"/><circle cx="135" cy="140" r="46" fill="#111111"/><rect x="200" y="94" width="92" height="92" fill="#2563EB"/><polygon points="200,72 246,148 154,148" fill="#FF4F1F" opacity="0.9"/></svg>`),
  8: svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280"><rect width="400" height="280" fill="#ECFDF5"/><polygon points="120,105 200,70 280,105 280,195 200,230 120,195" fill="#FFFFFF" stroke="#111111" stroke-width="3"/><polygon points="120,105 200,140 200,230 120,195" fill="#10B981"/><polygon points="200,140 280,105 280,195 200,230" fill="#111111"/><line x1="120" y1="105" x2="200" y2="140" stroke="#111111" stroke-width="3"/><line x1="200" y1="140" x2="280" y2="105" stroke="#111111" stroke-width="3"/></svg>`),
  9: svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280"><rect width="400" height="280" fill="#FAFAF7"/><rect x="65" y="65" width="270" height="150" fill="#FFFFFF" stroke="#111111" stroke-width="3"/><line x1="155" y1="65" x2="155" y2="215" stroke="#D4D4D8" stroke-width="2"/><line x1="245" y1="65" x2="245" y2="215" stroke="#D4D4D8" stroke-width="2"/><line x1="65" y1="140" x2="335" y2="140" stroke="#D4D4D8" stroke-width="2"/><circle cx="110" cy="102" r="18" fill="#FF4F1F"/><rect x="182" y="84" width="36" height="36" fill="#111111"/><rect x="268" y="84" width="44" height="14" fill="#2563EB"/><rect x="268" y="106" width="30" height="10" fill="#111111"/><text x="200" y="185" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="800" fill="#111111" letter-spacing="3">DESIGN SYSTEM</text></svg>`),
  10: svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280"><rect width="400" height="280" fill="#111111"/><rect x="80" y="75" width="240" height="145" fill="#FAFAF7"/><polygon points="65,75 335,75 315,112 85,112" fill="#FF4F1F"/><rect x="115" y="135" width="75" height="85" fill="#2563EB"/><rect x="215" y="135" width="75" height="45" fill="#111111"/><circle cx="252" cy="157" r="10" fill="#F59E0B"/></svg>`)
};

const BRAND_DATA = {
  fullPackagePrice: 89000,
  lessons: [
    {
      id: 1, code: "LESSON 01", title: "나는 무엇을 좋아할까?", topic: "자기 탐색", price: 9000, duration: "25분", thumbnail: THUMBS[1], deliverable: "나의 취향 지도",
      summary: "자신이 좋아하는 것과 잘하는 것을 발견하고 브랜드 아이디어로 연결하는 첫 번째 단계입니다.",
      goal: "자신이 좋아하는 것과 잘하는 것을 발견하고 브랜드 아이디어로 연결할 수 있다.",
      target: "초등 3학년 ~ 고등 3학년 (사전 지식 불필요)",
      curriculum: ["1. 좋아함을 발견하는 질문 5가지", "2. 마인드맵으로 생각 넓히기", "3. 취향 지도 실습 및 정리"],
      theory: "좋은 브랜드는 ‘내가 진짜 좋아하는 것’에서 시작됩니다. 남을 따라 하기보다 내가 자주 찾는 색깔, 물건, 이야기를 적어 보면 세상에 하나뿐인 브랜드의 씨앗이 보입니다.",
      visualTip: "가운데에 ‘나(ME)’를 크게 적고, 4개의 가지(색깔·동물·취미·물건)를 뻗어 자유롭게 연결해 보세요.",
      levels: {
        BEGINNER: "좋아하는 색깔, 음식, 동물, 물건을 각각 2개씩 그림이나 단어로 적어 나의 취향 지도를 완성해요.",
        EXPLORER: "좋아하는 대상과 그 이유를 연결하고, 다른 친구들에게도 도움될 만한 주제를 1개 골라봐요.",
        CREATOR: "나의 관심사 중 지속 가능한 시장 가치가 있는 키워드를 추출해 브랜드 핵심 테마로 정의해요."
      },
      practiceSteps: ["종이 가운데에 내 이름을 쓰고 동그라미를 그립니다.", "좋아하는 색깔, 음식, 동물, 취미, 물건을 각각 적어 선으로 이어봅니다.", "가장 자주 떠오르거나 눈이 가는 키워드 3개에 동그라미를 쳐 봅니다."],
      preview: "오늘부터 여러분은 ‘나만의 가게’를 여는 디자이너입니다. 멋진 그림을 그리기 전에 먼저 내 마음속 보물창고를 열어볼까요?",
      quiz: { question: "나만의 브랜드 아이디어를 찾을 때 가장 좋은 출발점은 무엇일까요?", options: ["유명한 회사의 로고를 똑같이 베껴 그리는 것", "내가 좋아하고 자주 관찰하는 것에서 출발하는 것", "가장 비싼 물건만 파는 것"], answer: 1, explanation: "내가 진짜 좋아하고 잘 아는 주제에서 시작해야 재미있고 설득력 있는 브랜드가 만들어집니다." }
    },
    {
      id: 2, code: "LESSON 02", title: "세상에 어떤 가게가 있을까?", topic: "브랜드 관찰", price: 10000, duration: "30분", thumbnail: THUMBS[2], deliverable: "브랜드 관찰 노트",
      summary: "브랜드의 의미를 이해하고 주변 가게들의 시각적 특징과 차이를 관찰합니다.",
      goal: "브랜드의 의미를 이해하고 주변 브랜드의 특징을 발견할 수 있다.",
      target: "초등 3학년 ~ 고등 3학년",
      curriculum: ["1. 상품과 브랜드는 무엇이 다를까?", "2. 기억에 남는 가게의 3가지 비밀", "3. 우리 동네 브랜드 관찰 노트"],
      theory: "물건(상품)은 우리가 쓰는 것이고, 브랜드는 그 물건을 떠올릴 때 느껴지는 ‘기분과 약속’입니다. 간판 색깔, 로고 모양, 포장지 느낌만 봐도 어느 가게인지 알 수 있다면 그게 바로 브랜드의 힘이에요.",
      visualTip: "서로 다른 가게 3곳의 색깔, 글씨 느낌, 대표 그림을 나란히 비교해 보면 공통점과 차이가 한눈에 보입니다.",
      levels: {
        BEGINNER: "자주 가는 가게 2곳을 골라 간판 색깔과 그림을 관찰해 적어보아요.",
        EXPLORER: "비슷한 물건을 파는 두 가게가 왜 다른 느낌을 주는지 시각 요소를 비교해 봐요.",
        CREATOR: "경쟁 브랜드의 타깃 고객, 가격대, 시각적 아이덴티티를 분석해 차별화 포인트를 도출해요."
      },
      practiceSteps: ["평소 좋아하는 가게나 앱 3곳을 떠올립니다.", "각 가게의 대표 색깔과 가장 먼저 떠오르는 그림을 적습니다.", "내가 왜 그 가게를 좋아하는지 한 문장으로 정리합니다."],
      preview: "같은 공책을 팔아도 어떤 가게는 따뜻하고, 어떤 가게는 멋지고 깔끔합니다. 그 차이를 만드는 비밀을 찾아볼까요?",
      quiz: { question: "‘상품’과 ‘브랜드’의 차이를 가장 잘 설명한 것은?", options: ["상품은 파는 물건이고, 브랜드는 그 가게만의 느낌과 약속이다.", "상품과 브랜드는 완전히 똑같은 말이다.", "브랜드는 큰 회사만 가질 수 있다."], answer: 0, explanation: "브랜드는 물건을 넘어 사람들이 기억하는 가게의 인상, 색깔, 글씨, 이야기를 모두 포함합니다." }
    },
    {
      id: 3, code: "LESSON 03", title: "내가 사장님이라면?", topic: "상품 기획", price: 11000, duration: "30분", thumbnail: THUMBS[3], deliverable: "가상 상품 기획서",
      summary: "내가 만들고 싶은 상품과 그 상품을 사용할 사람을 구체화하여 기획합니다.",
      goal: "자신이 만들고 싶은 상품과 그 상품을 사용할 사람을 구체화할 수 있다.",
      target: "초등 3학년 ~ 고등 3학년",
      curriculum: ["1. 누가 내 가게에 올까?", "2. 친구들의 불편함을 해결하는 상품", "3. 한 장짜리 가상 상품 기획서"],
      theory: "좋은 상품은 ‘누군가의 작은 불편함’을 해결하거나 ‘하루를 더 즐겁게’ 만들어 줍니다. “모두에게 팔 거야”보다 “책상을 깔끔하게 정리하고 싶은 친구에게 팔 거야”처럼 구체적으로 생각해 보세요.",
      visualTip: "상품 기획서에는 [누구에게 / 무엇을 / 왜 좋은지] 3가지 칸만 채워도 멋진 출발이 됩니다.",
      levels: {
        BEGINNER: "내가 팔고 싶은 물건 1개를 정하고, 선물하고 싶은 사람을 적어보아요.",
        EXPLORER: "고객이 겪는 작은 문제를 찾고, 그 문제를 해결하는 상품의 특징을 2가지 이상 정리해요.",
        CREATOR: "페르소나를 설정하고 핵심 가치 제안(Value Proposition)과 가격 전략을 문서화해요."
      },
      practiceSteps: ["Lesson 01의 취향 지도에서 가장 재미있는 주제를 하나 고릅니다.", "그 상품을 가장 좋아할 사람(고객)을 한 명 떠올려 적습니다.", "상품의 이름, 특징, 손님에게 주고 싶은 기분을 정리합니다."],
      preview: "오늘부터 여러분은 사장님입니다! 어떤 손님을 초대해서 무엇을 선물하고 싶나요?",
      quiz: { question: "좋은 상품을 기획할 때 먼저 생각하면 좋은 질문은?", options: ["이 물건을 누가, 언제, 왜 필요로 할까?", "가장 어려운 단어로 설명할 수 있을까?", "아무도 안 써도 내가 좋으면 끝일까?"], answer: 0, explanation: "사용할 사람(고객)과 그 사람의 필요를 이해하면 훨씬 매력적인 상품이 탄생합니다." }
    },
    {
      id: 4, code: "LESSON 04", title: "내 가게의 이름을 지어보자!", topic: "네이밍", price: 10000, duration: "25분", thumbnail: THUMBS[4], deliverable: "브랜드 이름 및 한 줄 소개",
      summary: "브랜드의 특징을 반영한 기억하기 쉬운 이름과 소개 문장을 만듭니다.",
      goal: "브랜드의 특징을 반영한 이름과 소개 문장을 만들 수 있다.",
      target: "초등 3학년 ~ 고등 3학년",
      curriculum: ["1. 소리 내어 읽기 쉬운 이름의 특징", "2. 이름 짓기 3가지 방법(뜻·소리·합성)", "3. 이름 후보 5개 만들고 최종 선택"],
      theory: "좋은 브랜드 이름은 짧고, 소리 내어 읽기 쉬우며, 어떤 가게인지 살짝 짐작할 수 있게 해 줍니다. 한 줄 소개는 “우리 가게는 ○○를 좋아하는 사람들을 위한 △△ 상점입니다”라고 쓰면 누구나 바로 이해할 수 있어요.",
      visualTip: "이름 후보 5개를 크게 적고 소리 내어 3번씩 읽어보며 가장 입에 잘 붙는 이름을 골라 보세요.",
      levels: {
        BEGINNER: "좋아하는 단어 2개를 합쳐서 재미있는 가게 이름 후보 5개를 적어보아요.",
        EXPLORER: "의미형, 감성형, 합성어 등 다양한 방식으로 후보를 만들고 기준표로 평가해요.",
        CREATOR: "브랜드 슬로건, 톤앤매너, 한 줄 엘리베이터 피치를 일관되게 설계해요."
      },
      practiceSteps: ["내 상품과 어울리는 단어를 10개 자유롭게 적습니다.", "단어를 조합하거나 줄여서 브랜드 이름 후보 5개를 만듭니다.", "최종 이름 1개와 한 줄 소개 문장을 완성합니다."],
      preview: "이름은 브랜드가 손님에게 건네는 첫인사입니다. 한 번 들으면 잊히지 않는 이름을 지어볼까요?",
      quiz: { question: "기억하기 쉬운 좋은 브랜드 이름의 특징은?", options: ["10글자가 넘고 발음하기 어려운 이름", "짧고 소리 내어 읽기 쉬우며 브랜드 느낌이 담긴 이름", "아무 뜻도 없고 읽기 힘든 영어 알파벳 나열"], answer: 1, explanation: "부르기 쉽고 기억에 남는 이름이 친구들에게도 쉽게 전해집니다." }
    },
    {
      id: 5, code: "LESSON 05", title: "색깔에도 기분이 있다고?", topic: "컬러 디자인", price: 11000, duration: "30분", thumbnail: THUMBS[5], deliverable: "브랜드 컬러 팔레트",
      summary: "색상이 전달하는 인상을 이해하고 브랜드에 어울리는 대표색과 보조색을 구성합니다.",
      goal: "색상이 전달하는 인상을 이해하고 브랜드에 어울리는 색상을 선택할 수 있다.",
      target: "초등 3학년 ~ 고등 3학년",
      curriculum: ["1. 빨강·파랑·노랑·초록이 주는 기분", "2. 대표 색깔과 보조 색깔 정하기", "3. 브랜드 컬러 팔레트 완성"],
      theory: "색깔은 말없이도 기분을 전해 줍니다. 주황은 밝고 신나는 느낌, 파랑은 차분하고 믿음직한 느낌, 초록은 자연과 편안함을 떠올리게 해요. 색을 너무 많이 쓰기보다 ‘대표 색 1개 + 보조 색 1개 + 바탕 색’으로 정리하면 훨씬 세련돼 보입니다.",
      visualTip: "바탕색(60%) · 대표색(30%) · 강조색(10%) 비율로 쓰면 눈이 편하고 깔끔한 디자인이 됩니다.",
      levels: {
        BEGINNER: "내 가게의 기분에 맞는 대표 색 1개와 보조 색 1개를 골라 칠해보아요.",
        EXPLORER: "명도(밝기)와 채도(선명함) 차이를 이용해 글자가 잘 보이는 배색을 만들어요.",
        CREATOR: "HEX 컬러 코드와 접근성(명도 대비)을 고려한 브랜드 컬러 시스템을 정의해요."
      },
      practiceSteps: ["내 브랜드가 손님에게 주고 싶은 기분 단어 2개를 고릅니다.", "그 기분과 가장 어울리는 대표 색상을 선택합니다.", "대표 색을 돋보이게 할 보조 색상과 바탕 색상을 조합합니다."],
      preview: "빨간색 간판과 파란색 간판은 왜 다른 기분이 들까요? 색깔의 마법을 배워봅시다.",
      quiz: { question: "브랜드가 깔끔하고 기억에 잘 남게 하려면 색깔을 어떻게 쓰는 것이 좋을까요?", options: ["무지개 색깔을 전부 똑같은 양으로 섞어 쓴다.", "대표 색 1~2개를 정하고 일정한 비율로 사용한다.", "매번 다른 색깔을 무작위로 바꾼다."], answer: 1, explanation: "적은 수의 색을 규칙적으로 사용할수록 브랜드가 훨씬 선명하게 기억됩니다." }
    },
    {
      id: 6, code: "LESSON 06", title: "글씨도 디자인이 될까?", topic: "타이포그래피", price: 11000, duration: "30분", thumbnail: THUMBS[6], deliverable: "브랜드 타이포그래피 가이드",
      summary: "글자의 모양, 크기, 굵기 차이를 이해하고 브랜드에 어울리는 글자 스타일을 선택합니다.",
      goal: "글자의 모양에 따른 인상 차이를 이해하고 브랜드에 어울리는 글자 스타일을 선택할 수 있다.",
      target: "초등 3학년 ~ 고등 3학년",
      curriculum: ["1. 반듯한 글씨 vs 이야기책 같은 글씨", "2. 읽기 쉬운 크기와 간격(가독성)", "3. 나만의 글자 스타일 정하기"],
      theory: "같은 말도 어떤 글씨체(폰트)로 쓰느냐에 따라 느낌이 완전히 달라집니다. 반듯한 고딕체는 깔끔하고 현대적이며, 끝이 장식된 명조체는 따뜻하고 차분한 느낌을 줘요. 중요한 제목은 크게, 설명은 읽기 편하게 작게 쓰는 것이 핵심입니다.",
      visualTip: "제목 글씨와 본문 글씨의 크기 차이를 뚜렷하게 주면 읽기 훨씬 편해집니다.",
      levels: {
        BEGINNER: "같은 가게 이름을 3가지 글씨 느낌으로 써 보고 가장 어울리는 하나를 골라요.",
        EXPLORER: "제목·부제목·본문의 크기와 굵기 규칙을 정해 계층 구조를 만들어요.",
        CREATOR: "자간·행간과 웹 가독성 원칙을 반영한 타이포그래피 스케일을 설계해요."
      },
      practiceSteps: ["내 브랜드 이름을 고딕, 명조, 모노스페이스 스타일로 비교해 봅니다.", "브랜드 성격과 가장 잘 맞는 글자 스타일을 하나 정합니다.", "제목과 설명 글자의 크기 규칙을 정합니다."],
      preview: "글씨는 읽는 도구이면서 동시에 그림이기도 합니다. 목소리처럼 개성 있는 글씨를 골라보세요.",
      quiz: { question: "타이포그래피에서 ‘가독성’은 무엇을 뜻할까요?", options: ["글자를 최대한 작고 복잡하게 꾸미는 것", "글자를 얼마나 쉽고 편안하게 읽을 수 있는지", "글자 색을 배경색과 똑같이 만드는 것"], answer: 1, explanation: "아무리 예쁜 글씨라도 읽기 어려우면 좋은 디자인이 될 수 없습니다." }
    },
    {
      id: 7, code: "LESSON 07", title: "그림 하나로 나를 표현해 봐!", topic: "로고 디자인", price: 12000, duration: "35분", thumbnail: THUMBS[7], deliverable: "브랜드 로고",
      summary: "점·선·면과 기본 도형을 활용해 브랜드의 특징을 표현하는 심볼과 로고를 제작합니다.",
      goal: "기본적인 도형과 형태를 활용하여 브랜드의 특징을 표현하는 로고를 제작할 수 있다.",
      target: "초등 3학년 ~ 고등 3학년",
      curriculum: ["1. 복잡한 그림을 단순한 도형으로 바꾸기", "2. 작게 줄여도 잘 보이는 로고의 비밀", "3. 흑백과 컬러 로고 완성하기"],
      theory: "좋은 로고는 동그라미, 네모, 세모 같은 단순한 도형으로 만들어집니다. 너무 복잡하게 그리면 작아졌을 때 알아보기 힘들기 때문이에요. 먼저 흑백으로 그려보고 멋지다면 컬러를 입혀도 아주 잘 어울립니다.",
      visualTip: "로고를 손톱 크기만큼 작게 줄였을 때도 무엇인지 보인다면 성공적인 로고입니다!",
      levels: {
        BEGINNER: "동그라미·네모·세모 중 2개를 합쳐서 내 가게 심볼을 그려보아요.",
        EXPLORER: "심볼과 브랜드 이름을 조합한 기본형/가로형 로고를 제작해요.",
        CREATOR: "여백 규정(Clear Space)과 흑백/컬러 반전 버전을 포함한 마크를 설계해요."
      },
      practiceSteps: ["내 브랜드를 대표하는 사물이나 이미지를 1개 떠올립니다.", "점, 선, 원, 사각형, 삼각형으로 단순하게 줄여 봅니다.", "흑백 버전과 대표 컬러 버전을 모두 확인합니다."],
      preview: "동그라미 하나, 세모 하나만으로도 멋진 브랜드 얼굴을 만들 수 있습니다.",
      quiz: { question: "좋은 로고 디자인의 조건으로 가장 알맞은 것은?", options: ["선과 색을 최대한 많이 넣어 복잡하게 만든다.", "단순해서 기억하기 쉽고 작게 줄여도 잘 보인다.", "사진을 그대로 잘라 붙인다."], answer: 1, explanation: "단순한 형태일수록 다양한 물건과 화면에서 선명하고 오래 기억됩니다." }
    },
    {
      id: 8, code: "LESSON 08", title: "내 상품을 예쁘게 꾸며보자!", topic: "패키지 디자인", price: 12000, duration: "35분", thumbnail: THUMBS[8], deliverable: "상품 패키지 디자인",
      summary: "브랜드의 로고, 색상, 글씨를 활용해 상품 패키지와 정보 배치를 디자인합니다.",
      goal: "브랜드의 시각 요소를 활용하여 상품 패키지를 디자인할 수 있다.",
      target: "초등 3학년 ~ 고등 3학년",
      curriculum: ["1. 상자 위에서 먼저 보여야 할 정보 순서", "2. 레이아웃과 여백 정리하기", "3. 가상 상품 패키지 디자인하기"],
      theory: "패키지는 손님이 상품을 처음 만나는 포장지입니다. 가장 먼저 보여야 할 것은 [로고/브랜드 이름 → 상품 이름 → 짧은 설명] 순서예요. 빈 공간(여백)을 넉넉히 두면 상품이 훨씬 깔끔하고 고급스럽게 보입니다.",
      visualTip: "중요한 글자를 상자 가운데 또는 위쪽에 크게 배치하고 나머지는 작게 정리해 보세요.",
      levels: {
        BEGINNER: "상자 그림 위에 로고, 상품 이름, 내 대표 색깔을 예쁘게 배치해 보아요.",
        EXPLORER: "정보의 우선순위를 정해 앞면과 옆면의 레이아웃을 구성해요.",
        CREATOR: "실제 사용 환경과 개봉 경험(Unboxing)을 고려한 패키지 시스템을 설계해요."
      },
      practiceSteps: ["앞에서 만든 로고, 대표 색상, 글자 스타일을 준비합니다.", "가장 크게 보여줄 브랜드 이름과 상품 이름을 배치합니다.", "여백이 답답하지 않은지 확인하고 가상 패키지를 완성합니다."],
      preview: "선물 상자를 열기 전부터 두근거리게 만드는 패키지 디자인의 비밀을 알아봅니다.",
      quiz: { question: "패키지 디자인에서 ‘여백(빈 공간)’이 중요한 이유는?", options: ["재료를 아끼려고 아무것도 안 그리는 것이다.", "정보가 깔끔하게 보이고 중요한 내용이 더 잘 눈에 띈다.", "디자인을 덜 완성한 것처럼 보이게 한다."], answer: 1, explanation: "적절한 여백은 시선을 편안하게 하고 브랜드의 핵심 요소에 집중하게 만듭니다." }
    },
    {
      id: 9, code: "LESSON 09", title: "우리 가게만의 규칙 만들기", topic: "디자인 시스템", price: 12000, duration: "35분", thumbnail: THUMBS[9], deliverable: "나만의 브랜드 디자인 시스템",
      summary: "로고, 색상, 글자가 항상 일관되게 사용되도록 우리 가게만의 약속(규칙)을 만듭니다.",
      goal: "브랜드의 로고, 색상, 글자가 일관되게 사용되도록 기본적인 디자인 규칙을 만들 수 있다.",
      target: "초등 3학년 ~ 고등 3학년",
      curriculum: ["1. 디자인 시스템이란? (우리 가게의 약속)", "2. 올바른 사용 vs 잘못된 사용", "3. 나만의 브랜드 가이드북 완성"],
      theory: "디자인 시스템이란 ‘우리 가게의 색깔과 글씨, 그림을 사용하는 약속’입니다. 이 약속이 있으면 포스터, 스티커, 홈페이지 어디에 붙여도 “아! 저 가게네!” 하고 한눈에 알아볼 수 있습니다.",
      visualTip: "로고를 찌그러뜨리거나 약속하지 않은 색으로 바꾸지 않기로 약속하는 것만으로도 훌륭한 규칙입니다.",
      levels: {
        BEGINNER: "내 가게의 로고, 대표 색, 글씨를 한 장에 모아 ‘우리 가게 약속’을 만들어요.",
        EXPLORER: "올바른 사용 예시(O)와 피해야 할 예시(X)를 비교해 규칙표로 정리해요.",
        CREATOR: "컬러·타이포·컴포넌트·여백 규칙을 포함한 실무형 디자인 가이드라인을 구축해요."
      },
      practiceSteps: ["지금까지 만든 로고, 컬러 팔레트, 글자 스타일을 한곳에 모읍니다.", "꼭 지켜야 할 규칙 3가지를 쉬운 문장으로 적습니다.", "하지 말아야 할 예시 1가지를 표시해 가이드북을 완성합니다."],
      preview: "여러 사람이 함께 만들어도 하나의 브랜드처럼 보이게 하는 마법의 약속, 디자인 시스템을 배워요.",
      quiz: { question: "‘디자인 시스템’을 가장 쉽게 설명한 말은?", options: ["매번 다른 색과 글씨를 마음대로 바꾸는 방법", "우리 가게의 색깔, 글씨, 그림을 일관되게 사용하는 약속", "컴퓨터가 자동으로 그림을 지우는 프로그램"], answer: 1, explanation: "일관된 약속이 있어야 어디서 봐도 같은 브랜드로 기억됩니다." }
    },
    {
      id: 10, code: "LESSON 10", title: "드디어, 나의 첫 번째 가게!", topic: "가상 상점", price: 12000, duration: "40분", thumbnail: THUMBS[10], deliverable: "가상 브랜드 상점 및 소개 자료",
      summary: "완성된 브랜드의 특징과 상품의 가치를 모아 가상 상점을 열고 다른 사람에게 소개합니다.",
      goal: "완성된 브랜드의 특징과 상품의 가치를 다른 사람에게 설명할 수 있다.",
      target: "초등 3학년 ~ 고등 3학년",
      curriculum: ["1. 손님이 기분 좋게 둘러보는 상점 구성", "2. 브랜드 스토리 한 페이지 정리", "3. 브랜드 스튜디오에서 가상 상점 오픈"],
      theory: "드디어 마지막 단계입니다! 지금까지 모은 취향, 이름, 색깔, 글씨, 로고, 패키지, 규칙을 합쳐 하나의 가게로 완성해 보세요. 완성한 브랜드는 다른 사람에게 “왜 만들었는지, 무엇이 좋은지” 자신 있게 들려줄 수 있습니다.",
      visualTip: "BRAND STUDIO 메뉴에서 지금까지 정한 요소를 입력해 실제 가상 상점 화면을 확인해 보세요.",
      levels: {
        BEGINNER: "내 가게 이름, 로고, 대표 상품을 한 화면에 모아 친구에게 소개해 보아요.",
        EXPLORER: "상점 배너, 상품 소개 문구, 브랜드 스토리를 연결해 하나의 경험으로 완성해요.",
        CREATOR: "전체 브랜딩 프로세스를 포트폴리오 케이스 스터디 형태로 구조화해 발표해요."
      },
      practiceSteps: ["상단 메뉴의 BRAND STUDIO로 이동합니다.", "브랜드 이름, 판매 상품, 소개 문장, 색상, 글자 스타일, 심볼을 선택합니다.", "완성된 패키지와 가상 상점 미리보기를 확인하며 나만의 브랜드를 소개합니다."],
      preview: "10개의 레슨을 모두 지나 여러분만의 첫 번째 가게가 문을 엽니다. 축하합니다!",
      quiz: { question: "완성된 브랜드를 다른 사람에게 소개할 때 가장 중요한 내용은?", options: ["누구에게 어떤 즐거움이나 도움을 주는 브랜드인지 이야기한다.", "내가 쓴 컴퓨터 기종만 길게 설명한다.", "아무 설명 없이 가격표만 보여준다."], answer: 0, explanation: "브랜드의 가치와 이야기가 전해질 때 사람들의 마음이 움직입니다." }
    }
  ],
  gallery: [
    { brand: "COSMO PAPER", theme: "우주를 좋아하는 학생의 문구점", product: "별자리 모눈 노트 & 행성 스티커", desc: "밤하늘을 기록하는 것을 좋아하는 초등학교 5학년의 상상 속 문구 브랜드.", primary: "#1E293B", accent: "#38BDF8", shape: "circle" },
    { brand: "PAW & CO.", theme: "동물을 좋아하는 학생의 반려동물 소품점", product: "산책 네임택 & 미니 간식 파우치", desc: "강아지와 고양이가 편안하게 쓸 수 있는 다정한 색감의 가상 소품 가게.", primary: "#92400E", accent: "#F59E0B", shape: "diamond" },
    { brand: "STAMP LOG", theme: "여행을 좋아하는 학생의 여행 기록 상점", product: "도시 스탬프 엽서 & 티켓 북마크", desc: "다녀온 곳의 티켓과 메모를 깔끔하게 모아두는 중학생의 가상 기록 상점.", primary: "#1D4ED8", accent: "#FF4F1F", shape: "square" },
    { brand: "DOT STICKER", theme: "그림을 좋아하는 학생의 스티커 상점", product: "도형 표정 리무버블 스티커팩", desc: "동그라미와 세모로 기분을 표현하는 손그림 기반 가상 스티커 브랜드.", primary: "#111111", accent: "#EC4899", shape: "triangle" },
    { brand: "RE:NOTE", theme: "환경에 관심 있는 학생의 친환경 문구 브랜드", product: "재생지 체크리스트 & 나무 연필 세트", desc: "버려지는 종이를 줄이고 오래 쓰는 디자인을 제안하는 고등학생의 가상 브랜드.", primary: "#065F46", accent: "#10B981", shape: "circle" }
  ]
};

const STORAGE = { cart: "mfb_cart_v1", done: "mfb_done_lessons_v1", level: "mfb_level_v1", studio: "mfb_studio_v1" };
const readStore = (k, fb) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch { return fb; } };
const writeStore = (k, v) => localStorage.setItem(k, JSON.stringify(v));

let state = {
  route: "home", selectedLessonId: 1, topicFilter: "전체", search: "",
  level: readStore(STORAGE.level, "BEGINNER"),
  cart: readStore(STORAGE.cart, []),
  done: readStore(STORAGE.done, []),
  studio: readStore(STORAGE.studio, {
    name: "SUNNY STUDIO", product: "모눈 노트 & 스티커 세트",
    slogan: "매일을 밝고 깔끔하게 기록하는 나만의 문구점",
    primary: "#FF4F1F", accent: "#111111", font: "sans", shape: "circle"
  }),
  quizState: {}
};

const won = (n) => `${Number(n || 0).toLocaleString("ko-KR")}원`;
const showToast = (msg) => {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("is-show");
  clearTimeout(window.__mfbToast);
  window.__mfbToast = setTimeout(() => el.classList.remove("is-show"), 2300);
};

function saveState() {
  writeStore(STORAGE.cart, state.cart);
  writeStore(STORAGE.done, state.done);
  writeStore(STORAGE.level, state.level);
  writeStore(STORAGE.studio, state.studio);
  updateCartBadge();
}
function updateCartBadge() {
  const el = document.getElementById("cartBadge");
  if (el) el.textContent = state.cart.length;
}
function getShapeSvg(shape, primary, accent, size = 64) {
  if (shape === "square") return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true"><rect x="10" y="10" width="44" height="44" fill="${primary}"/><rect x="24" y="24" width="20" height="20" fill="${accent}"/></svg>`;
  if (shape === "triangle") return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true"><polygon points="32,8 56,54 8,54" fill="${primary}"/><circle cx="32" cy="40" r="9" fill="${accent}"/></svg>`;
  if (shape === "diamond") return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true"><polygon points="32,6 58,32 32,58 6,32" fill="${primary}"/><rect x="24" y="24" width="16" height="16" fill="${accent}"/></svg>`;
  return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="24" fill="${primary}"/><rect x="30" y="30" width="22" height="22" rx="4" fill="${accent}"/></svg>`;
}
function fontStack(type) {
  if (type === "serif") return "var(--font-serif)";
  if (type === "mono") return "var(--font-mono)";
  return "var(--font-sans)";
}
function navigate(hash) { window.location.hash = hash; }
function parseHash() {
  const h = (window.location.hash || "#home").replace(/^#/, "");
  if (h.startsWith("detail/")) { state.route = "detail"; state.selectedLessonId = Number(h.split("/")[1]) || 1; }
  else if (h.startsWith("learn/")) { state.route = "learn"; state.selectedLessonId = Number(h.split("/")[1]) || 1; }
  else if (["home", "courses", "studio", "gallery", "cart", "about"].includes(h)) state.route = h;
  else state.route = "home";
  render();
  window.scrollTo({ top: 0, behavior: "instant" });
}
function addToCart(itemId) {
  if (state.cart.includes(itemId)) return showToast("이미 가상 장바구니에 담겨 있습니다.");
  state.cart.push(itemId); saveState(); showToast("가상 장바구니에 담았습니다.");
}
function removeFromCart(itemId) {
  state.cart = state.cart.filter((x) => x !== itemId); saveState(); render();
}
function toggleLessonDone(id) {
  if (state.done.includes(id)) { state.done = state.done.filter((x) => x !== id); showToast("학습 완료 표시를 해제했습니다."); }
  else { state.done.push(id); showToast("학습을 완료했습니다! 진도율이 저장됩니다."); }
  saveState(); render();
}

function renderHome() {
  const pct = Math.round((state.done.length / BRAND_DATA.lessons.length) * 100);
  return `
    <div class="container">
      <section class="hero">
        <div>
          <p class="kicker">PROJECT-BASED DESIGN E-LEARNING</p>
          <h1>세상에 하나뿐인<br>나의 브랜드 만들기</h1>
          <p>좋아하는 것을 발견하고, 상상하고, 디자인하며 나만의 가게를 만들어 보세요. 초등 3학년부터 고등 3학년까지 10개의 레슨으로 브랜드 하나를 완성합니다.</p>
          <div class="hero-actions">
            <button class="btn btn-primary" onclick="navigate('courses')">전체 10개 과정 보기</button>
            <button class="btn btn-accent" onclick="navigate('studio')">브랜드 스튜디오 체험</button>
            <button class="btn" onclick="navigate('learn/1')">학습실 체험하기</button>
          </div>
        </div>
        <div class="hero-graphic">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;">
            <span class="pill">MY FIRST BRAND</span>
            <span style="font-size:12px;font-weight:700;color:var(--muted);">10 LESSONS · PBL</span>
          </div>
          <div style="display:flex;gap:14px;align-items:center;margin-bottom:20px;">
            ${getShapeSvg("circle", "#FF4F1F", "#111111", 72)}
            ${getShapeSvg("square", "#2563EB", "#FAFAF7", 72)}
            ${getShapeSvg("triangle", "#10B981", "#111111", 72)}
          </div>
          <p style="margin:0 0 8px;font-size:13px;font-weight:700;">나의 현재 학습 진도율 (${state.done.length}/10)</p>
          <div class="progress-wrap"><div class="progress-bar" style="width:${pct}%"></div></div>
          <p style="margin:0;font-size:12px;color:var(--muted);">브라우저(LocalStorage)에 진도가 자동 저장됩니다.</p>
        </div>
      </section>
      <section class="page-section">
        <p class="kicker">FEATURED LESSONS</p>
        <h2 class="page-title">추천 교육 콘텐츠</h2>
        <p class="page-lead">자기 탐색부터 가상 상점 오픈까지, 10개의 단계를 따라가면 자연스럽게 나만의 브랜드 디자인 가이드북이 완성됩니다.</p>
        <div class="grid-3">${BRAND_DATA.lessons.slice(0, 3).map(renderLessonCard).join("")}</div>
      </section>
      <section class="page-section" style="padding-top:0;">
        <p class="kicker">BRAND GALLERY PREVIEW</p>
        <h2 class="page-title">가상 수강생 작품 예시</h2>
        <p class="page-lead">이해도를 돕기 위해 제작한 가상의 학생 작품 예시입니다. 실제 수강생의 작품이 아닙니다.</p>
        <div class="grid-3">
          ${BRAND_DATA.gallery.slice(0, 3).map(g => `
            <article class="card">
              <div style="padding:28px;border-bottom:2px solid var(--ink);background:${g.primary};color:#fff;display:flex;justify-content:space-between;align-items:center;">
                <div><div style="font-size:18px;font-weight:800;">${g.brand}</div><div style="font-size:12px;opacity:0.85;">${g.product}</div></div>
                ${getShapeSvg(g.shape, g.accent, "#FFFFFF", 52)}
              </div>
              <div class="card-body">
                <span class="pill" style="align-self:flex-start;">가상 예시</span>
                <h3 class="card-title">${g.theme}</h3>
                <p class="card-desc">${g.desc}</p>
              </div>
            </article>`).join("")}
        </div>
        <div style="margin-top:20px;"><button class="btn" onclick="navigate('gallery')">작품 갤러리 전체 보기</button></div>
      </section>
    </div>`;
}

function renderLessonCard(l) {
  const isDone = state.done.includes(l.id);
  return `
    <article class="card">
      <div class="card-thumb"><img src="${l.thumbnail}" alt="${l.code} ${l.title} 일러스트 썸네일" loading="lazy" /></div>
      <div class="card-body">
        <div class="card-meta"><span>${l.code} · ${l.topic}</span><span>${l.duration}</span></div>
        <h3 class="card-title">${l.title}</h3>
        <p class="card-desc">${l.summary}</p>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;">
          <span class="pill">결과물: ${l.deliverable}</span>
          ${isDone ? `<span class="pill pill-done">완료됨</span>` : ""}
        </div>
        <div class="card-foot">
          <span class="price">${won(l.price)}</span>
          <div style="display:flex;gap:6px;">
            <button class="btn btn-sm" onclick="navigate('detail/${l.id}')">상세보기</button>
            <button class="btn btn-sm btn-primary" onclick="addToCart(${l.id})">담기</button>
          </div>
        </div>
      </div>
    </article>`;
}

function renderCourses() {
  const topics = ["전체", ...new Set(BRAND_DATA.lessons.map((l) => l.topic))];
  const q = state.search.trim().toLowerCase();
  const filtered = BRAND_DATA.lessons.filter((l) => {
    const matchTopic = state.topicFilter === "전체" || l.topic === state.topicFilter;
    const matchQ = !q || l.title.toLowerCase().includes(q) || l.summary.toLowerCase().includes(q) || l.deliverable.toLowerCase().includes(q);
    return matchTopic && matchQ;
  });
  return `
    <div class="container page-section">
      <p class="kicker">ALL COURSES (10 LESSONS)</p>
      <h1 class="page-title">전체 이러닝 콘텐츠</h1>
      <p class="page-lead">모든 과정은 <strong>BEGINNER(초등) · EXPLORER(중등) · CREATOR(고등)</strong> 3단계 난이도 가이드를 함께 제공합니다.</p>
      <div class="toolbar">
        <div class="filter-group" role="tablist" aria-label="주제 필터">
          ${topics.map((t) => `<button class="nav-btn ${state.topicFilter === t ? "is-active" : ""}" style="border:1px solid var(--ink);" onclick="setTopicFilter('${t}')">${t}</button>`).join("")}
        </div>
        <input class="search-input" type="search" id="courseSearch" value="${state.search}" placeholder="강의명, 결과물 검색..." aria-label="강의 검색" />
      </div>
      <div class="toolbar" style="background:var(--bg);">
        <div><strong>전체 10개 과정 패키지</strong><span style="font-size:13px;color:var(--muted);margin-left:8px;">개별 합계 108,000원 → 가상 패키지 가격 <strong>${won(BRAND_DATA.fullPackagePrice)}</strong></span></div>
        <button class="btn btn-accent btn-sm" onclick="addToCart('FULL_PACKAGE')">패키지 장바구니 담기</button>
      </div>
      ${filtered.length ? `<div class="grid-3">${filtered.map(renderLessonCard).join("")}</div>` : `<p style="text-align:center;padding:60px 0;color:var(--muted);">검색 조건에 맞는 교육 콘텐츠가 없습니다.</p>`}
    </div>`;
}

function renderDetail() {
  const l = BRAND_DATA.lessons.find((x) => x.id === state.selectedLessonId) || BRAND_DATA.lessons[0];
  const related = BRAND_DATA.lessons.filter((x) => x.id !== l.id).slice(0, 3);
  const isDone = state.done.includes(l.id);
  return `
    <div class="container page-section">
      <button class="btn btn-sm" style="margin-bottom:20px;" onclick="navigate('courses')">← 전체 목록으로</button>
      <div class="detail-grid">
        <div class="panel" style="padding:0;overflow:hidden;">
          <img src="${l.thumbnail}" alt="${l.title}" style="width:100%;border-bottom:2px solid var(--ink);" />
          <div style="padding:20px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
              <span class="pill">${l.code} · ${l.topic}</span>
              <span style="font-size:13px;font-weight:700;">예상 학습 시간: ${l.duration}</span>
            </div>
            <div style="font-size:24px;font-weight:900;margin-bottom:14px;">${won(l.price)}</div>
            <div style="display:flex;flex-direction:column;gap:8px;">
              <button class="btn btn-primary" onclick="addToCart(${l.id})">가상 장바구니 담기</button>
              <button class="btn btn-accent" onclick="navigate('learn/${l.id}')">무료 미리보기 &amp; 학습실 이동</button>
              <button class="btn" onclick="toggleLessonDone(${l.id})">${isDone ? "✓ 학습 완료됨 (해제)" : "학습 완료 체크"}</button>
            </div>
          </div>
        </div>
        <div class="panel">
          <p class="kicker">${l.code}</p>
          <h1 class="page-title" style="font-size:28px;">${l.title}</h1>
          <p style="color:var(--muted);margin-bottom:20px;">${l.summary}</p>
          <h3>학습 목표</h3><p>${l.goal}</p>
          <h3>학습 대상 및 결과물</h3>
          <ul class="list-clean"><li><strong>대상:</strong> ${l.target}</li><li><strong>완성 결과물:</strong> ${l.deliverable}</li></ul>
          <h3>교육 커리큘럼</h3><ul class="list-clean">${l.curriculum.map((c) => `<li>${c}</li>`).join("")}</ul>
          <h3>연령대별 난이도 안내</h3>
          <div class="filter-group" style="margin-bottom:10px;">
            ${["BEGINNER", "EXPLORER", "CREATOR"].map((lv) => `<button class="nav-btn ${state.level === lv ? "is-active" : ""}" style="border:1px solid var(--ink);" onclick="setLevel('${lv}')">${lv}</button>`).join("")}
          </div>
          <div style="border:1.5px solid var(--ink);padding:14px;background:var(--bg);font-size:14px;"><strong>${state.level} 가이드:</strong> ${l.levels[state.level]}</div>
          <h3 style="margin-top:20px;">무료 미리보기</h3>
          <blockquote style="margin:0;border-left:4px solid var(--accent);padding:8px 14px;background:var(--bg);font-size:14px;">${l.preview}</blockquote>
        </div>
      </div>
      <section style="margin-top:48px;"><h2 style="font-size:20px;margin-bottom:16px;">함께 보면 좋은 관련 교육 콘텐츠</h2><div class="grid-3">${related.map(renderLessonCard).join("")}</div></section>
    </div>`;
}

function renderLearningRoom() {
  const l = BRAND_DATA.lessons.find((x) => x.id === state.selectedLessonId) || BRAND_DATA.lessons[0];
  const pct = Math.round((state.done.length / BRAND_DATA.lessons.length) * 100);
  const nextId = l.id < 10 ? l.id + 1 : 1;
  const isDone = state.done.includes(l.id);
  const qAns = state.quizState[l.id];
  return `
    <div class="container page-section">
      <div class="toolbar">
        <div><span class="pill">${l.code} / 10</span><strong style="margin-left:8px;">${l.title}</strong></div>
        <div style="min-width:220px;">
          <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;"><span>전체 진도율</span><span>${state.done.length}/10 (${pct}%)</span></div>
          <div class="progress-wrap"><div class="progress-bar" style="width:${pct}%"></div></div>
        </div>
      </div>
      <div class="detail-grid">
        <div class="panel">
          <p class="kicker">THEORY &amp; VISUAL GUIDE</p>
          <h2 style="margin-top:0;">이론 학습 카드</h2>
          <p style="font-size:15px;">${l.theory}</p>
          <img src="${l.thumbnail}" alt="${l.title} 시각 자료" style="border:2px solid var(--ink);margin:14px 0;width:100%;" />
          <div style="border:1.5px solid var(--ink);padding:12px;background:var(--bg);font-size:13px;"><strong>시각 포인트:</strong> ${l.visualTip}</div>
          <p style="font-size:12px;color:var(--muted);margin-top:12px;">※ 본 학습실은 영상 대신 텍스트·시각자료·퀴즈·실습으로 구성된 체험형 샘플 콘텐츠입니다.</p>
        </div>
        <div class="panel">
          <p class="kicker">STEP-BY-STEP PRACTICE</p>
          <h2 style="margin-top:0;">단계별 실습 안내 (${state.level})</h2>
          <p style="font-size:13px;background:var(--bg);padding:10px;border:1px solid var(--line);">${l.levels[state.level]}</p>
          <ol class="list-clean" style="margin-bottom:24px;">${l.practiceSteps.map((s) => `<li>${s}</li>`).join("")}</ol>
          <p class="kicker">CHECK QUIZ</p>
          <h3 style="margin-top:0;">${l.quiz.question}</h3>
          <div>
            ${l.quiz.options.map((opt, idx) => {
              let cls = "quiz-option";
              if (qAns !== undefined) { if (idx === l.quiz.answer) cls += " is-correct"; else if (idx === qAns) cls += " is-wrong"; }
              return `<button class="${cls}" onclick="answerQuiz(${l.id}, ${idx})">${idx + 1}. ${opt}</button>`;
            }).join("")}
          </div>
          ${qAns !== undefined ? `<p style="font-size:13px;padding:10px;border:1.5px solid var(--ink);background:var(--bg);"><strong>${qAns === l.quiz.answer ? "정답입니다! " : "아쉬워요! "}</strong>${l.quiz.explanation}</p>` : ""}
          <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:20px;">
            <button class="btn ${isDone ? "" : "btn-accent"}" onclick="toggleLessonDone(${l.id})">${isDone ? "✓ 학습 완료됨" : "학습 완료 체크"}</button>
            <button class="btn btn-primary" onclick="navigate('learn/${nextId}')">${l.id < 10 ? "다음 차시 이동 →" : "처음 차시로 이동"}</button>
            ${l.id === 10 ? `<button class="btn" onclick="navigate('studio')">브랜드 스튜디오로 이동 →</button>` : ""}
          </div>
        </div>
      </div>
    </div>`;
}

function renderStudio() {
  const s = state.studio;
  return `
    <div class="container page-section">
      <p class="kicker">INTERACTIVE BRAND STUDIO</p>
      <h1 class="page-title">나만의 브랜드 만들기 스튜디오</h1>
      <p class="page-lead">입력하고 선택한 정보가 오른쪽 로고 · 상품 패키지 · 가상 상점 미리보기에 실시간으로 반영됩니다.</p>
      <div class="studio-layout">
        <div class="panel">
          <label class="field">브랜드 이름<input type="text" id="stName" value="${s.name}" maxlength="24" /></label>
          <label class="field">대표 판매 상품<input type="text" id="stProduct" value="${s.product}" maxlength="32" /></label>
          <label class="field">브랜드 한 줄 소개<textarea id="stSlogan" rows="2" maxlength="80">${s.slogan}</textarea></label>
          <div class="grid-2">
            <label class="field">대표 색상<input type="color" id="stPrimary" value="${s.primary}" style="height:44px;width:100%;border:1.5px solid var(--ink);cursor:pointer;" /></label>
            <label class="field">보조 색상<input type="color" id="stAccent" value="${s.accent}" style="height:44px;width:100%;border:1.5px solid var(--ink);cursor:pointer;" /></label>
          </div>
          <div class="grid-2">
            <label class="field">글자 스타일<select id="stFont"><option value="sans" ${s.font === "sans" ? "selected" : ""}>고딕 (깔끔한 느낌)</option><option value="serif" ${s.font === "serif" ? "selected" : ""}>명조 (따뜻한 느낌)</option><option value="mono" ${s.font === "mono" ? "selected" : ""}>모노 (정돈된 느낌)</option></select></label>
            <label class="field">심볼 도형<select id="stShape"><option value="circle" ${s.shape === "circle" ? "selected" : ""}>원 + 사각형</option><option value="square" ${s.shape === "square" ? "selected" : ""}>사각형 조합</option><option value="triangle" ${s.shape === "triangle" ? "selected" : ""}>삼각형 + 원</option><option value="diamond" ${s.shape === "diamond" ? "selected" : ""}>마름모 조합</option></select></label>
          </div>
        </div>
        <div>
          <div class="preview-box">
            <div style="font-size:11px;font-weight:700;color:var(--muted);margin-bottom:10px;">가상 상점 미리보기</div>
            <div class="store-banner" id="stStoreBanner" style="background:${s.primary};color:#fff;font-family:${fontStack(s.font)};">
              <div id="stLogoWrap" style="display:flex;justify-content:center;margin-bottom:10px;">${getShapeSvg(s.shape, "#FFFFFF", s.accent, 64)}</div>
              <h2 id="stPrevName" style="margin:0 0 6px;font-size:28px;letter-spacing:0.04em;">${s.name}</h2>
              <p id="stPrevSlogan" style="margin:0;font-size:14px;opacity:0.92;">${s.slogan}</p>
            </div>
          </div>
          <div class="preview-box">
            <div style="font-size:11px;font-weight:700;color:var(--muted);margin-bottom:14px;">상품 패키지 미리보기</div>
            <div class="pkg-mockup" id="stPkgMockup" style="background:#fff;font-family:${fontStack(s.font)};">
              <div id="stPkgBar" style="height:10px;background:${s.primary};margin:-20px -20px 16px -20px;"></div>
              <div id="stPkgShape" style="display:flex;justify-content:center;margin-bottom:10px;">${getShapeSvg(s.shape, s.primary, s.accent, 48)}</div>
              <div id="stPkgBrand" style="font-size:12px;font-weight:800;letter-spacing:0.08em;color:${s.accent};">${s.name}</div>
              <div id="stPkgProd" style="font-size:16px;font-weight:800;margin:6px 0 0;">${s.product}</div>
            </div>
          </div>
        </div>
      </div>
    </div>`;
}

function renderGallery() {
  return `
    <div class="container page-section">
      <p class="kicker">BRAND GALLERY</p>
      <h1 class="page-title">가상 학생 브랜드 전시관</h1>
      <p class="page-lead">교육과정을 마쳤을 때 어떤 브랜드가 탄생할 수 있는지 보여주는 가상의 예시 작품 5종입니다. 실제 수강생의 작품이 아닙니다.</p>
      <div class="grid-3">
        ${BRAND_DATA.gallery.map((g) => `
          <article class="card">
            <div style="padding:32px;background:${g.primary};color:#fff;border-bottom:2px solid var(--ink);display:flex;justify-content:space-between;align-items:center;">
              <div><div style="font-size:20px;font-weight:900;">${g.brand}</div><div style="font-size:12px;opacity:0.85;">${g.product}</div></div>
              ${getShapeSvg(g.shape, g.accent, "#FFFFFF", 56)}
            </div>
            <div class="card-body">
              <span class="pill" style="align-self:flex-start;">가상 학생 작품 예시</span>
              <h3 class="card-title">${g.theme}</h3>
              <p class="card-desc">${g.desc}</p>
            </div>
          </article>`).join("")}
      </div>
    </div>`;
}

function renderCart() {
  let total = 0;
  const rows = state.cart.map((item) => {
    if (item === "FULL_PACKAGE") {
      total += BRAND_DATA.fullPackagePrice;
      return `<div class="cart-row"><div><strong>전체 10개 과정 패키지</strong><div style="font-size:12px;color:var(--muted);">LESSON 01 ~ 10 전체 포함</div></div><div style="display:flex;align-items:center;gap:14px;"><strong>${won(BRAND_DATA.fullPackagePrice)}</strong><button class="btn btn-sm" onclick="removeFromCart('FULL_PACKAGE')">삭제</button></div></div>`;
    }
    const l = BRAND_DATA.lessons.find((x) => x.id === item);
    if (!l) return "";
    total += l.price;
    return `<div class="cart-row"><div><strong>${l.code}. ${l.title}</strong><div style="font-size:12px;color:var(--muted);">${l.deliverable}</div></div><div style="display:flex;align-items:center;gap:14px;"><strong>${won(l.price)}</strong><button class="btn btn-sm" onclick="removeFromCart(${l.id})">삭제</button></div></div>`;
  }).join("");
  return `
    <div class="container page-section">
      <p class="kicker">SHOPPING CART (DEMO)</p>
      <h1 class="page-title">가상 장바구니</h1>
      <p class="page-lead">실제 결제, 카드 정보 입력, 회원가입 및 개인정보 수집 없이 주문 흐름만 체험할 수 있습니다.</p>
      <div class="panel">
        ${state.cart.length ? rows : `<p style="text-align:center;color:var(--muted);padding:32px 0;">장바구니가 비어 있습니다.</p>`}
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:20px;font-size:18px;font-weight:900;"><span>선택 상품 총액</span><span>${won(total)}</span></div>
        <div style="margin-top:20px;display:flex;gap:10px;flex-wrap:wrap;">
          <button class="btn btn-primary" onclick="demoOrder()">가상 주문 체험하기</button>
          <button class="btn" onclick="navigate('courses')">콘텐츠 더 둘러보기</button>
        </div>
      </div>
    </div>`;
}

function renderAbout() {
  return `
    <div class="container page-section">
      <p class="kicker">ABOUT PROJECT</p>
      <h1 class="page-title">교육 철학 및 프로젝트 소개</h1>
      <div class="panel" style="max-width:820px;">
        <h2 style="margin-top:0;">“디자인을 직업으로 삼지 않아도, 누구나 창의적으로 생각할 수 있습니다.”</h2>
        <p><strong>MY FIRST BRAND</strong>는 초등학교 3학년부터 고등학교 3학년까지 자신의 좋아하는 것에서 출발해 하나의 가상 브랜드와 상점을 완성해 보는 프로젝트 기반(PBL) 이러닝 콘텐츠 포트폴리오입니다.</p>
        <ul class="list-clean">
          <li><strong>목적:</strong> 교육 콘텐츠 기획, 교수설계, 디자인 시스템, 프런트엔드 구현, 사용자 경험(UX) 설계 역량 시연</li>
          <li><strong>안전 안내:</strong> 본 사이트는 가상의 교육 서비스 포트폴리오이며, 실제 결제·회원가입·개인정보 수집 기능은 일체 포함하지 않습니다.</li>
          <li><strong>디자인 시스템:</strong> 높은 가독성의 아이보리·블랙 베이스와 기하학적 도형, 일관된 2px 보더 그리드를 웹사이트 전체에 적용했습니다.</li>
        </ul>
      </div>
    </div>`;
}

function render() {
  const main = document.getElementById("app");
  document.querySelectorAll(".nav-btn[data-route]").forEach((btn) => btn.classList.toggle("is-active", btn.dataset.route === state.route));
  if (state.route === "home") main.innerHTML = renderHome();
  else if (state.route === "courses") main.innerHTML = renderCourses();
  else if (state.route === "detail") main.innerHTML = renderDetail();
  else if (state.route === "learn") main.innerHTML = renderLearningRoom();
  else if (state.route === "studio") main.innerHTML = renderStudio();
  else if (state.route === "gallery") main.innerHTML = renderGallery();
  else if (state.route === "cart") main.innerHTML = renderCart();
  else if (state.route === "about") main.innerHTML = renderAbout();
  bindDynamicEvents();
  updateCartBadge();
}

function bindDynamicEvents() {
  const searchEl = document.getElementById("courseSearch");
  if (searchEl) {
    searchEl.addEventListener("input", (e) => {
      state.search = e.target.value; render();
      const ref = document.getElementById("courseSearch");
      if (ref) { ref.focus(); ref.setSelectionRange(ref.value.length, ref.value.length); }
    });
  }
  if (document.getElementById("stName")) {
    const sync = () => {
      state.studio = {
        name: document.getElementById("stName").value || "MY BRAND",
        product: document.getElementById("stProduct").value || "대표 상품",
        slogan: document.getElementById("stSlogan").value || "브랜드 한 줄 소개",
        primary: document.getElementById("stPrimary").value,
        accent: document.getElementById("stAccent").value,
        font: document.getElementById("stFont").value,
        shape: document.getElementById("stShape").value
      };
      saveState();
      const s = state.studio;
      document.getElementById("stPrevName").textContent = s.name;
      document.getElementById("stPrevSlogan").textContent = s.slogan;
      document.getElementById("stStoreBanner").style.background = s.primary;
      document.getElementById("stStoreBanner").style.fontFamily = fontStack(s.font);
      document.getElementById("stLogoWrap").innerHTML = getShapeSvg(s.shape, "#FFFFFF", s.accent, 64);
      document.getElementById("stPkgMockup").style.fontFamily = fontStack(s.font);
      document.getElementById("stPkgBar").style.background = s.primary;
      document.getElementById("stPkgShape").innerHTML = getShapeSvg(s.shape, s.primary, s.accent, 48);
      document.getElementById("stPkgBrand").style.color = s.accent;
      document.getElementById("stPkgBrand").textContent = s.name;
      document.getElementById("stPkgProd").textContent = s.product;
    };
    ["stName", "stProduct", "stSlogan", "stPrimary", "stAccent", "stFont", "stShape"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) { el.addEventListener("input", sync); el.addEventListener("change", sync); }
    });
  }
}

window.setTopicFilter = (t) => { state.topicFilter = t; render(); };
window.setLevel = (lv) => { state.level = lv; saveState(); render(); };
window.answerQuiz = (lessonId, idx) => { state.quizState[lessonId] = idx; render(); };
window.demoOrder = () => {
  if (!state.cart.length) return showToast("먼저 가상 장바구니에 콘텐츠를 담아주세요.");
  state.cart = []; saveState(); render(); showToast("가상 주문 체험이 완료되었습니다! (실제 결제 없음)");
};

window.addEventListener("hashchange", parseHash);
document.addEventListener("DOMContentLoaded", parseHash);
