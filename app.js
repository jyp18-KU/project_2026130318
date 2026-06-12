/* ----------------------------------------------------
   DATASETS DEFINITION (Foods & Drinks)
   ---------------------------------------------------- */
const foodsData = [
  {
    name: "삼겹살",
    emoji: "🐷",
    category: "고기 요리",
    sweetness: 1,
    saltiness: 3,
    sourness: 1,
    bitterness: 1,
    umami: 4.5,
    fattyness: 5,
    spiciness: 1,
    aromaIntensity: 3.5,
    aromaType: "Roast Mutton & Beef",
    cookingMethod: "구이",
    texture: "껍질의 탱글함, 근육의 씹는 맛, 지방의 극진한 고소함"
  },
  {
    name: "마라탕",
    emoji: "🌶️",
    category: "중식/면류",
    sweetness: 1.5,
    saltiness: 4.5,
    sourness: 2,
    bitterness: 2,
    umami: 4,
    fattyness: 3.5,
    spiciness: 5,
    aromaIntensity: 5,
    aromaType: "Spicy & Szechuan Pepper",
    cookingMethod: "국물 요리",
    texture: "얼얼하고 매운 국물이 가득 밴 다양한 채소와 쫄깃한 포두부"
  },
  {
    name: "치킨",
    emoji: "🍗",
    category: "튀김 요리",
    sweetness: 2,
    saltiness: 3,
    sourness: 1,
    bitterness: 1,
    umami: 4,
    fattyness: 4,
    spiciness: 1.5,
    aromaIntensity: 3,
    aromaType: "Fried Batter & Malt",
    cookingMethod: "튀김",
    texture: "첫입의 바삭한 껍질 식감과 연이어 터지는 풍성한 육즙"
  },
  {
    name: "스테이크",
    emoji: "🥩",
    category: "양식/고기",
    sweetness: 1,
    saltiness: 3,
    sourness: 1,
    bitterness: 1,
    umami: 5,
    fattyness: 3.5,
    spiciness: 1,
    aromaIntensity: 4,
    aromaType: "Heavy Beef Roast",
    cookingMethod: "구이",
    texture: "그릴에서 구운 겉면의 바삭함과 부드러운 육질의 씹히는 느낌"
  },
  {
    name: "초밥",
    emoji: "🍣",
    category: "일식",
    sweetness: 2,
    saltiness: 2,
    sourness: 2.5,
    bitterness: 1,
    umami: 4,
    fattyness: 2,
    spiciness: 1,
    aromaIntensity: 2,
    aromaType: "Vinegar Rice & Sea Aroma",
    cookingMethod: "날것",
    texture: "차가우며 부드러운 회와 온기가 도는 밥알의 조화"
  },
  {
    name: "떡볶이",
    emoji: "🌶️",
    category: "한식/분식",
    sweetness: 4,
    saltiness: 3.5,
    sourness: 1.5,
    bitterness: 1,
    umami: 3.5,
    fattyness: 1.5,
    spiciness: 4.2,
    aromaIntensity: 3.5,
    aromaType: "Chili Paste & Sweetness",
    cookingMethod: "조림",
    texture: "쫀득쫀득하게 씹히는 쌀떡의 쾌감과 매콤달콤한 소스 질감"
  },
  {
    name: "연어회",
    emoji: "🐟",
    category: "회/해산물",
    sweetness: 1,
    saltiness: 1.5,
    sourness: 1.5,
    bitterness: 1,
    umami: 4.5,
    fattyness: 4.5,
    spiciness: 1,
    aromaIntensity: 2,
    aromaType: "Fatty Fish Aroma",
    cookingMethod: "날것",
    texture: "이 사이로 녹아내리듯 스러지는 고소하고 부드러운 생선 지방감"
  },
  {
    name: "피자",
    emoji: "🍕",
    category: "양식",
    sweetness: 2.5,
    saltiness: 4,
    sourness: 2.5,
    bitterness: 1,
    umami: 4,
    fattyness: 3.8,
    spiciness: 1.5,
    aromaIntensity: 3.5,
    aromaType: "Tomato & Cheese",
    cookingMethod: "구이",
    texture: "테두리 도우의 바삭 고소함과 끊임없이 늘어나는 모차렐라 치즈"
  },
  {
    name: "곱창",
    emoji: "🔥",
    category: "고기 요리",
    sweetness: 1,
    saltiness: 3.5,
    sourness: 1,
    bitterness: 1.5,
    umami: 4.5,
    fattyness: 4.8,
    spiciness: 1.5,
    aromaIntensity: 4,
    aromaType: "Roast Offal & Garlic",
    cookingMethod: "구이",
    texture: "질깃하지만 씹을수록 풍성하게 터져 나오는 깊은 곱의 곱창 고소함"
  },
  {
    name: "양꼬치",
    emoji: "🍢",
    category: "중식/고기",
    sweetness: 1,
    saltiness: 3,
    sourness: 1,
    bitterness: 1.5,
    umami: 4.5,
    fattyness: 4,
    spiciness: 2,
    aromaIntensity: 4.5,
    aromaType: "Cumin & Exotic Spice",
    cookingMethod: "구이",
    texture: "숯불 향이 그윽하게 밴 특유의 쫄깃쫄깃하고 육즙 많은 식감"
  }
];

const drinksData = [
  {
    name: "아사히 슈퍼드라이",
    category: "맥주",
    subCategory: "드라이 라거 (Dry Lager)",
    origin: "일본 (Japan)",
    abv: "약 5.0%",
    aroma: { grain: 3, hop: 2, fruit: 1, flower: 1, yeast: 1, oak: 0, peat: 0 },
    flavor: { sweet: 1.2, salty: 0, sour: 1.5, bitter: 2, umami: 2, refreshing: 5, body: 2 },
    tasteJourney: {
      first: "입안 가득 차는 시원함과 아주 가벼운 곡물의 쌉싸름함",
      middle: "홉 특유의 정갈한 쓴맛이 과하지 않게 중심을 잡음",
      end: "여운을 남기지 않고 즉각적으로 씻겨나가는 드라이 피니시",
      fizz: "매우 강렬함 (지방질 세척에 탁월)"
    },
    keywords: ["Crisp", "Clean", "Dry", "Refreshing", "Light Grain"],
    expertBonus: ["삼겹살", "치킨", "곱창", "양꼬치", "피자"],
    reason: "아사히 슈퍼드라이의 강렬한 탄산감과 혀끝에 남는 신속하고 쌉쌀한 '카라구치(드라이)' 마무리는 느끼한 기름기와 고기 튀김 특유의 잡맛을 단번에 날려줍니다. 삼겹살이나 프라이드치킨처럼 바삭하고 묵직한 고기 요리와 이상적으로 결합합니다."
  },
  {
    name: "카베르네 소비뇽",
    category: "와인",
    subCategory: "드라이 레드와인 (Red Wine)",
    origin: "칠레/프랑스",
    abv: "13.5% ~ 14.5%",
    aroma: { grain: 0, hop: 0, fruit: 4, flower: 2, yeast: 1, oak: 4, peat: 0 },
    flavor: { sweet: 1, salty: 0, sour: 3.2, bitter: 4.2, umami: 2, refreshing: 1.5, body: 4.2 },
    tasteJourney: {
      first: "블랙베리와 다크 체리의 짙고 두터운 어두운 과실 향",
      middle: "오크통 숙성에서 오는 묵직한 바닐라와 삼나무 터치",
      end: "입안 전체에 기분 좋은 떫은 탄닌감과 신맛이 균형 있게 맴돎",
      fizz: "없음 (부드러운 구조감)"
    },
    keywords: ["Bold", "Tannic", "Oaky", "Dark Berry", "Full-bodied"],
    expertBonus: ["스테이크", "삼겹살"],
    reason: "와인의 풍성한 쓴맛(탄닌) 성분이 스테이크 등 붉은 육류 단백질과 결합하여 고기를 더 살살 녹도록 부드럽게 만들어 줍니다. 지방과 단백질이 고루 섞인 구이 요리나 두툼한 스테이크의 질감을 우아하게 완성시켜 줍니다."
  },
  {
    name: "소비뇽 블랑",
    category: "와인",
    subCategory: "드라이 화이트와인 (White Wine)",
    origin: "뉴질랜드 (New Zealand)",
    abv: "12.5% 내외",
    aroma: { grain: 0, hop: 1, fruit: 4.8, flower: 3, yeast: 1, oak: 0, peat: 0 },
    flavor: { sweet: 1.5, salty: 0, sour: 4.5, bitter: 1, umami: 1.5, refreshing: 4.5, body: 2 },
    tasteJourney: {
      first: "레몬그라스, 청자몽 등 코끝을 강하게 찌르는 상큼한 시트러스 향",
      middle: "갓 깎은 잔디밭 같은 싱그러움과 미네랄이 주는 맑음",
      end: "침샘이 솟구치게 하는 훌륭한 산미가 끝까지 이어짐",
      fizz: "매우 약한 미세기포감"
    },
    keywords: ["Zesty", "Citrus", "Crisp Grass", "High Acidity"],
    expertBonus: ["초밥", "연어회"],
    reason: "높은 젖산 및 시트러스 아로마가 생선회의 비릴 수 있는 생선 오일을 깨끗하게 치워내고 청명한 미각을 돌려놓습니다. 연어회의 지방감을 깔끔하게 조절해주고 초밥 밥알의 식감을 더 탱글탱글하게 받쳐줍니다."
  },
  {
    name: "맥캘란 12년 더블캐스크",
    category: "위스키",
    subCategory: "싱글몰트 위스키 (Single Malt)",
    origin: "스코틀랜드 (Scotland)",
    abv: "40.0%",
    aroma: { grain: 2, hop: 0, fruit: 4.2, flower: 2, yeast: 1, oak: 4.5, peat: 1 },
    flavor: { sweet: 3.5, salty: 0, sour: 1.5, bitter: 2, umami: 2, refreshing: 1, body: 4.5 },
    tasteJourney: {
      first: "버터스카치 캔디의 크리미한 달콤함과 건과일의 풍성함",
      middle: "정향, 시나몬 등 오크에서 발현된 따스하고 알싸한 한 스푼",
      end: "알코올 특유의 기분 좋은 후끈거림과 나무 바닐라 여운",
      fizz: "없음 (스피릿의 깊고 부드러움)"
    },
    keywords: ["Sherry Wood", "Vanilla", "Dried Fruit", "Rich Body"],
    expertBonus: ["스테이크", "양꼬치"],
    reason: "높은 알코올 농도는 구운 스테이크나 고기 요리의 육즙과 훌륭한 대비를 보입니다. 오크 배럴에서 추출된 꿀, 토피넛, 그리고 우디한 한방 풍미는 그릴에 불향 가득 구워낸 살코기의 고소한 단맛을 배가시켜 줍니다."
  },
  {
    name: "아드벡 10년",
    category: "위스키",
    subCategory: "피티드 싱글몰트 (Peated Whisky)",
    origin: "스코틀랜드 (Islay)",
    abv: "46.0%",
    aroma: { grain: 1, hop: 0, fruit: 2, flower: 1, yeast: 1, oak: 3.5, peat: 5 },
    flavor: { sweet: 2, salty: 2.5, sour: 2, bitter: 3.5, umami: 3, refreshing: 1, body: 4.8 },
    tasteJourney: {
      first: "소독약, 장작 타는 연기, 해초 등 대담하고 강렬한 스모키함",
      middle: "부드러운 레몬 라임의 산뜻함과 은근한 블랙 커피",
      end: "바닷바람 같은 짭조름함과 길게 이어지는 재(Ash)의 풍미",
      fizz: "없음"
    },
    keywords: ["Smoky Peat", "Sea Salt", "Charcoal", "Bold Medicine"],
    expertBonus: ["삼겹살", "양꼬치", "곱창"],
    reason: "숯불과 훈제 고기의 강력한 육향에 뒤지지 않는 압도적인 피트 향(Peat)이 일품입니다. 삼겹살이나 양고기를 구울 때 고기의 단백질 오일이 아드벡의 날카롭고 짭짜름한 훈제 아로마를 훌륭하게 껴안아 최고의 이색 마리아주를 형성합니다."
  },
  {
    name: "쿠보타 센주",
    category: "사케",
    subCategory: "긴죠 사케 (Ginjoshu)",
    origin: "일본 (Japan)",
    abv: "15.0%",
    aroma: { grain: 3.2, hop: 0, fruit: 2.2, flower: 2, yeast: 2, oak: 0, peat: 0 },
    flavor: { sweet: 2, salty: 0, sour: 1.8, bitter: 1.5, umami: 3, refreshing: 3, body: 2.5 },
    tasteJourney: {
      first: "갓 쪄낸 흰 쌀의 은은하고 정갈한 고소함과 단 향",
      middle: "풋사과나 배 껍질을 스치는 옅고 산뜻한 수줍은 풍미",
      end: "잔여물을 일체 남기지 않고 눈처럼 깨끗하게 증발하는 느낌",
      fizz: "매우 은은함"
    },
    keywords: ["Clean", "Dry Sake", "Rice Umami", "Delicate", "Crisp End"],
    expertBonus: ["초밥", "연어회"],
    reason: "사케 특유의 과하지 않은 감칠맛(우마미)과 절제된 단맛이 날생선 특유의 쫄깃한 식감과 절묘한 페어링을 만듭니다. 생선의 맑고 미세한 향취를 침범하지 않는 든든한 조연의 맛을 구현합니다."
  },
  {
    name: "복순도가 손막걸리",
    category: "막걸리",
    subCategory: "스파클링 막걸리 (Sparkling Rice Wine)",
    origin: "한국 울산",
    abv: "약 6.5%",
    aroma: { grain: 4.2, hop: 0, fruit: 3, flower: 1, yeast: 4.5, oak: 0, peat: 0 },
    flavor: { sweet: 4.2, salty: 0, sour: 4.2, bitter: 1, umami: 3.5, refreshing: 4.8, body: 3.2 },
    tasteJourney: {
      first: "천연 효모 탄산이 샴페인처럼 강력하게 입안을 자극함",
      middle: "유산균 음료를 마시는 듯한 상큼하고 달달한 요거트 풍미",
      end: "쌀 막걸리 특유의 고소함과 산미가 단 침을 돌게 하며 마감",
      fizz: "샴페인 급으로 매우 강함"
    },
    keywords: ["Fizzy Sparkle", "Yogurt Sweet", "Lactic Acid", "Creamy Rice"],
    expertBonus: ["떡볶이", "마라탕", "치킨", "삼겹살"],
    reason: "톡 쏘는 강력한 탄산과 시트러스 급 유산균 산미가 매운 자극(떡볶이, 마라탕)을 매끈하게 감싸주며 중화시킵니다. 튀김옷의 무거운 기름기 역시 강력한 천연 버블로 씻어내어 치킨이나 고기 요리와의 동반감이 아주 우수합니다."
  },
  {
    name: "느린마을 막걸리",
    category: "막걸리",
    subCategory: "수제 생막걸리",
    origin: "한국 포천",
    abv: "약 6.0%",
    aroma: { grain: 4.8, hop: 0, fruit: 2, flower: 1, yeast: 3.5, oak: 0, peat: 0 },
    flavor: { sweet: 3.8, salty: 0, sour: 1.8, bitter: 1, umami: 4.2, refreshing: 1.8, body: 3.8 },
    tasteJourney: {
      first: "천연 단 곡물 향과 사과, 바나나 같은 향이 은은함",
      middle: "인공감미료가 배제된 크리미하고 부드러운 우유 같은 바디감",
      end: "목 너머로 묵직하고 담백한 누룩의 곡물 풍미가 남음",
      fizz: "적은 편 (부드러운 크림 질감)"
    },
    keywords: ["No Aspartame", "Creamy Milk", "Sweet Banana", "Full Rice Body"],
    expertBonus: ["떡볶이", "삼겹살"],
    reason: "아스파탐 없는 전통 방식으로 양조하여, 우유처럼 묵직하고 걸쭉한 질감이 매운 떡볶이 소스의 매콤함을 중화시켜 포근하게 덮어줍니다. 쌀이 주는 묵직한 고소함이 전통적인 구이 요리나 매운 한식 안주류에 안정감을 부여합니다."
  },
  {
    name: "화요 25",
    category: "소주",
    subCategory: "증류식 Soju (Premium Soju)",
    origin: "한국 여주",
    abv: "25.0%",
    aroma: { grain: 3.8, hop: 0, fruit: 1.5, flower: 1.5, yeast: 2, oak: 0, peat: 0 },
    flavor: { sweet: 2, salty: 0, sour: 1.2, bitter: 2, umami: 3, refreshing: 3.5, body: 3.2 },
    tasteJourney: {
      first: "쌀 증류액다운 맑고 투명하면서도 깊이 있는 누룩의 향취",
      middle: "가열 증류된 알코올의 포근한 열기가 스멀스멀 올라옴",
      end: "어떠한 당분 끈적거림도 없이 물처럼 정갈하고 매끄럽게 종료",
      fizz: "없음"
    },
    keywords: ["Pure Distilled", "Clean Rice", "Warm Alcohol", "Minimal Style"],
    expertBonus: ["삼겹살", "곱창", "양꼬치", "마라탕"],
    reason: "희석식 화학 소주와 차원이 다른 맑은 곡물향과 은근한 알코올 볼륨감이 돋보입니다. 곱창이나 구운 고기류의 육즙 및 기름진 미각을 소주 알코올 분자가 정돈하여 정갈하게 입안을 행구며 다음 한 점을 부릅니다."
  },
  {
    name: "이강주",
    category: "전통주",
    subCategory: "조선 3대 명주 (Spiced Liquor)",
    origin: "한국 전주",
    abv: "19.0%",
    aroma: { grain: 2.5, hop: 0, fruit: 3.5, flower: 4, yeast: 2, oak: 0, peat: 0 },
    flavor: { sweet: 2.8, salty: 0, sour: 2.2, bitter: 2.2, umami: 2, refreshing: 2.5, body: 3 },
    tasteJourney: {
      first: "상큼하고 부드러운 전주 배의 감미와 울금의 은근함",
      middle: "알싸한 생강과 계피의 화사하고 시원한 계열의 향취",
      end: "전통주 특유의 약재의 고상한 향과 알싸한 스파이시 마감",
      fizz: "없음"
    },
    keywords: ["Juicy Pear", "Ginger Heat", "Cinnamon Spice", "Traditional Spiced"],
    expertBonus: ["삼겹살", "곱창", "양꼬치"],
    reason: "이강주 고유의 배, 생강, 계피 배합은 고기 요리의 누린내나 불필요한 지방의 잡내를 시원한 한약재의 스파이시함으로 깔끔하게 차단합니다. 삼겹살이나 양꼬치와 같이 다채롭고 향이 튀는 한식/중식 고기구이에 독특한 향취 레이어를 추가합니다."
  },
  {
    name: "제주 펠롱 에일",
    category: "맥주",
    subCategory: "크래프트 페일 에일 (Pale Ale)",
    origin: "한국 제주",
    abv: "5.5%",
    aroma: { grain: 2, hop: 4.2, fruit: 4.2, flower: 3, yeast: 1, oak: 0, peat: 0 },
    flavor: { sweet: 2.2, salty: 0, sour: 2.5, bitter: 3.8, umami: 2, refreshing: 3.8, body: 3 },
    tasteJourney: {
      first: "한라봉과 한열 감귤을 연상시키는 싱그러운 시트러스 향",
      middle: "에일 효모 특유의 고소함과 홉의 화사하고 묵직한 존재감",
      end: "홉의 쌉싸름한 쓴맛이 뒤에 여운을 주며 깔끔히 마무리",
      fizz: "중간 이상"
    },
    keywords: ["Jeju Citrus", "Floral Hop", "Hoppy Bitter", "Craft Pale Ale"],
    expertBonus: ["피자", "치킨"],
    reason: "감귤 아로마의 상큼함과 홉의 강한 쓴맛(Bitterness)은 치즈나 기름이 듬뿍 도는 피자, 후라이드 치킨류에 훌륭하게 작용합니다. 강렬하게 어우러지는 단짠과 느끼함의 장벽을 청량감과 홉향으로 기분 좋게 뚫어줍니다."
  },
  {
    name: "참이슬/처음처럼",
    category: "소주",
    subCategory: "희석식 소주 (Common Soju)",
    origin: "한국",
    abv: "약 16.0%",
    aroma: { grain: 1, hop: 0, fruit: 1, flower: 0, yeast: 0, oak: 0, peat: 0 },
    flavor: { sweet: 2.5, salty: 0, sour: 1, bitter: 2.2, umami: 1, refreshing: 3.2, body: 2.2 },
    tasteJourney: {
      first: "감미료 특유의 은근한 단맛과 알코올의 휘발감",
      middle: "부담 없는 가벼운 목 넘김과 정돈된 물맛",
      end: "약간의 쓴맛과 함께 잔잔하고 깔끔한 차가운 마무리",
      fizz: "없음"
    },
    keywords: ["Light Sweetness", "Cold Neutral", "Cost-effective", "Simple clean"],
    expertBonus: ["삼겹살", "곱창", "마라탕"],
    reason: "차가운 희석식 소주의 정갈하고 맑은 주정 질감은 삼겹살이나 양념 곱창의 기름진 단백질을 씻어내고, 얼큰한 국물 요리의 매운 통증을 단번에 식혀주는 극단의 가성비 세척제 역할을 합니다."
  }
];

/* ----------------------------------------------------
   APPLICATION STATE
   ---------------------------------------------------- */
let selectedFood = null;
let isTweakMode = false;
let activeFoodValues = {
  sweetness: 0,
  saltiness: 0,
  sourness: 0,
  umami: 0,
  fattyness: 0,
  spiciness: 0
};

/* ----------------------------------------------------
   INITIALIZATION & INTERACTIVE UTILITIES
   ---------------------------------------------------- */
window.addEventListener("DOMContentLoaded", () => {
  // Setup Search Auto-Complete Events
  const searchBox = document.getElementById("foodSearchInput");
  const clearBtn = document.getElementById("clearSearchBtn");
  const listContainer = document.getElementById("autocompleteList");

  searchBox.addEventListener("input", (e) => {
    const query = e.target.value.trim();
    if (query.length > 0) {
      clearBtn.style.display = "block";
      showAutocomplete(query);
    } else {
      clearBtn.style.display = "none";
      listContainer.style.display = "none";
    }
  });

  clearBtn.addEventListener("click", () => {
    searchBox.value = "";
    clearBtn.style.display = "none";
    listContainer.style.display = "none";
    resetDashboard();
  });

  // Close autocomplete on click outside
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-wrapper")) {
      listContainer.style.display = "none";
    }
  });

  // Default state initialization
  resetDashboard();
});

function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

/* ----------------------------------------------------
   AUTOCOMPLETE SYSTEM
   ---------------------------------------------------- */
function showAutocomplete(query) {
  const listContainer = document.getElementById("autocompleteList");
  listContainer.innerHTML = "";
  
  const filtered = foodsData.filter(food => 
    food.name.toLowerCase().includes(query.toLowerCase())
  );

  if (filtered.length === 0) {
    listContainer.style.display = "none";
    return;
  }

  filtered.slice(0, 5).forEach(food => {
    const item = document.createElement("div");
    item.className = "autocomplete-item";
    
    // Highlight logic
    const index = food.name.toLowerCase().indexOf(query.toLowerCase());
    const before = food.name.substring(0, index);
    const match = food.name.substring(index, index + query.length);
    const after = food.name.substring(index + query.length);
    
    item.innerHTML = `
      <span>${food.emoji} ${before}<strong>${match}</strong>${after}</span>
      <span class="autocomplete-item-category">${food.category}</span>
    `;
    
    item.addEventListener("click", () => {
      selectFoodItem(food);
      listContainer.style.display = "none";
      document.getElementById("foodSearchInput").value = food.name;
    });
    
    listContainer.appendChild(item);
  });

  listContainer.style.display = "block";
}

function selectSuggestedFood(foodName) {
  const food = foodsData.find(f => f.name === foodName);
  if (food) {
    selectFoodItem(food);
    document.getElementById("foodSearchInput").value = food.name;
    document.getElementById("clearSearchBtn").style.display = "block";
  }
}

/* ----------------------------------------------------
   AI PAIRING MATCH ENGINE ALGORITHM
   ---------------------------------------------------- */
function selectFoodItem(food) {
  selectedFood = food;
  
  // Update values
  activeFoodValues = {
    sweetness: food.sweetness,
    saltiness: food.saltiness,
    sourness: food.sourness,
    umami: food.umami,
    fattyness: food.fattyness,
    spiciness: food.spiciness
  };

  // Set sliders values in case user switches to Tweak Mode
  Object.keys(activeFoodValues).forEach(key => {
    document.getElementById(`slider_${key}`).value = activeFoodValues[key];
  });

  // Disable tweak mode when a pre-defined food is selected for consistency
  if (isTweakMode) {
    toggleTweakMode();
  }

  updateDashboardUI();
}

function toggleTweakMode() {
  isTweakMode = !isTweakMode;
  const btn = document.getElementById("tweakToggleBtn");
  
  // Toggle button active class
  if (isTweakMode) {
    btn.classList.add("active");
    btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 6 6 18M6 6l12 12"/></svg> 수동 조절 모드 끄기`;
    
    // Hide standard bars, show sliders
    Object.keys(activeFoodValues).forEach(key => {
      document.getElementById(`container_${key}`).style.display = "none";
      document.getElementById(`slider_${key}`).style.display = "block";
    });
    
    if (!selectedFood) {
      document.getElementById("foodNameDisplay").innerHTML = "🔬 커스텀 푸드 튜닝";
      document.getElementById("foodTagRow").innerHTML = `<span class="food-tag">풍미 시뮬레이터</span>`;
      document.getElementById("foodDescText").innerHTML = "아래 슬라이더들을 조절하면 실시간으로 맛의 변화에 맞춰 술 추천 순위가 변경됩니다.";
    }
  } else {
    btn.classList.remove("active");
    btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg> 직접 풍미 튜닝하기`;
    
    // Hide sliders, show bars
    Object.keys(activeFoodValues).forEach(key => {
      document.getElementById(`container_${key}`).style.display = "block";
      document.getElementById(`slider_${key}`).style.display = "none";
    });

    if (selectedFood) {
      selectFoodItem(selectedFood);
    } else {
      resetDashboard();
    }
  }
}

function updateTunedValue(key) {
  const val = parseFloat(document.getElementById(`slider_${key}`).value);
  activeFoodValues[key] = val;
  document.getElementById(`val_${key}`).innerText = val.toFixed(1);
  
  // Instantly calculate pairings
  calculateAndRenderPairings();
}

function resetDashboard() {
  selectedFood = null;
  isTweakMode = false;
  const tweakBtn = document.getElementById("tweakToggleBtn");
  if (tweakBtn) {
    tweakBtn.classList.remove("active");
    tweakBtn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg> 직접 풍미 튜닝하기`;
  }

  document.getElementById("foodNameDisplay").innerText = "음식을 검색해 주세요";
  document.getElementById("foodTagRow").innerHTML = "";
  document.getElementById("foodDescText").innerText = "음식 메뉴를 검색하면 상세 질감과 특징이 분석되어 술 추천이 시작됩니다.";

  Object.keys(activeFoodValues).forEach(key => {
    activeFoodValues[key] = 0;
    document.getElementById(`val_${key}`).innerText = "0";
    document.getElementById(`bar_${key}`).style.width = "0%";
    
    const container = document.getElementById(`container_${key}`);
    const slider = document.getElementById(`slider_${key}`);
    if (container) container.style.display = "block";
    if (slider) slider.style.display = "none";
  });

  document.getElementById("resultsContent").innerHTML = `
    <div style="text-align:center; padding:60px 0; color:var(--text-muted); font-size:14px; background:white; border-radius:var(--radius-md); border:1px dashed var(--border-light);">
      음식을 검색하여 추천 결과를 확인해보세요.
    </div>
  `;
}

function updateDashboardUI() {
  // Update Name & tags
  if (selectedFood) {
    document.getElementById("foodNameDisplay").innerHTML = `${selectedFood.emoji} ${selectedFood.name}`;
    document.getElementById("foodTagRow").innerHTML = `
      <span class="food-tag">${selectedFood.category}</span>
      <span class="food-tag">조리: ${selectedFood.cookingMethod}</span>
    `;
    document.getElementById("foodDescText").innerHTML = `<strong>식감/특징:</strong> ${selectedFood.texture}`;
  }

  // Update values and bar widths
  Object.keys(activeFoodValues).forEach(key => {
    const val = activeFoodValues[key];
    document.getElementById(`val_${key}`).innerText = val.toFixed(1);
    
    // Calculate percentage (1~5 map to 0~100%)
    const pct = ((val - 0) / 5) * 100;
    document.getElementById(`bar_${key}`).style.width = `${pct}%`;
  });

  // Show loader, then show results
  document.getElementById("dashboard").style.display = "none";
  document.getElementById("loader").style.display = "flex";

  setTimeout(() => {
    document.getElementById("loader").style.display = "none";
    document.getElementById("dashboard").style.display = "grid";
    calculateAndRenderPairings();
  }, 500);
}

function calculateAndRenderPairings() {
  const resultsContainer = document.getElementById("resultsContent");
  resultsContainer.innerHTML = "";

  const food = activeFoodValues;
  const matchedList = drinksData.map(drink => {
    let score = 50; // Base score

    // 1. Grease-Cutting Rule (지방감과 청량감/신도 결합)
    if (food.fattyness > 3) {
      // Carbonated/Refreshing drink cuts the fat
      score += (drink.flavor.refreshing * 5) * (food.fattyness - 2.5) * 0.4;
      // High acidity (sour) also cuts the fat
      score += (drink.flavor.sour * 3) * (food.fattyness - 2.5) * 0.2;
    }

    // 2. Spicy cooling rule (매운맛과 단맛/탄산의 마일드화)
    if (food.spiciness > 3) {
      // Sweet drinks soothe spicy
      score += (drink.flavor.sweet * 6) * (food.spiciness - 2.5) * 0.3;
      // Light crisp beer also refreshes
      if (drink.subCategory.includes("라거") || drink.subCategory.includes("에일")) {
        score += 8;
      }
      // High alcohol makes spicy pain worse!
      if (parseFloat(drink.abv) > 30 && drink.aroma.peat < 4) {
        score -= 15;
      }
    }

    // 3. Intensity balance rule (바디감 매칭)
    const foodIntensity = (food.fattyness * 0.4) + (food.umami * 0.4) + (food.spiciness * 0.2);
    const drinkIntensity = (drink.flavor.body * 0.6) + (drink.flavor.sweet * 0.2) + (drink.flavor.bitter * 0.2);
    const diff = Math.abs(foodIntensity - drinkIntensity);
    score += (4 - diff) * 4; // Max bonus 16 pts

    // 4. Complementary flavor matches
    if (food.saltiness > 3) {
      score += (drink.flavor.sweet * 3) * (food.saltiness - 2.5) * 0.3;
      score += (drink.flavor.sour * 3) * (food.saltiness - 2.5) * 0.2;
    }
    if (food.umami > 3) {
      score += (drink.flavor.umami * 4) * (food.umami - 2) * 0.2;
    }

    // 5. Expert Manual Match Bonuses
    if (selectedFood) {
      if (drink.expertBonus.includes(selectedFood.name)) {
        score += 15; // Strong professional synergy bonus
      }
    }

    let finalPercent = Math.min(98, Math.max(52, Math.round(score)));

    return {
      drink: drink,
      percent: finalPercent
    };
  });

  // Sort by score descending
  matchedList.sort((a, b) => b.percent - a.percent);

  // Take Top 3
  const top3 = matchedList.slice(0, 3);

  top3.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = `rec-card ${index === 0 ? 'card-premium' : ''}`;
    
    const rankClass = `rank-${index + 1}`;
    const rankText = `${index + 1}위 추천`;

    card.innerHTML = `
      <div class="rec-card-rank-badge ${rankClass}">${rankText}</div>
      
      <div class="rec-card-header">
        <div class="rec-drink-info">
          <h4>${item.drink.name}</h4>
          <div class="rec-drink-type">
            <span>${item.drink.category}</span>
            <span>•</span>
            <span>${item.drink.subCategory}</span>
          </div>
        </div>
        <div class="match-gauge-wrapper">
          <span class="match-rate-text">${item.percent}%</span>
          <span class="match-badge">적합도</span>
        </div>
      </div>

      <div class="rec-reason-short">
        ${item.drink.reason.substring(0, 115)}...
      </div>

      <div class="rec-card-footer">
        <div class="drink-specs">
          <div class="drink-spec-item">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10zM2 12h20"/></svg>
            ${item.drink.origin}
          </div>
          <div class="drink-spec-item">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
            ${item.drink.abv}
          </div>
        </div>
        
        <button class="view-detail-btn" onclick="openDrinkDetail('${item.drink.name}', ${item.percent})">
          상세 향미 보기
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </button>
      </div>
    `;

    resultsContainer.appendChild(card);
    
    setTimeout(() => {
      card.classList.add("show");
    }, index * 100);
  });
}

/* ----------------------------------------------------
   DETAIL SPECS VIEW MODAL (Tables/Stars render)
   ---------------------------------------------------- */
function openDrinkDetail(drinkName, matchPct) {
  const drink = drinksData.find(d => d.name === drinkName);
  if (!drink) return;

  const modalBody = document.getElementById("drinkDetailModalBody");
  
  const getStars = (val) => {
    const rounded = Math.round(val);
    let stars = "";
    for (let i = 0; i < 5; i++) {
      stars += i < rounded ? "★" : "☆";
    }
    return stars;
  };

  const keywordsHTML = drink.keywords.map(kw => `<span class="keyword-pill"># ${kw}</span>`).join("");

  let aromaRows = "";
  const aromaLabels = { grain: "곡물향", hop: "홉 향", fruit: "과일향", flower: "꽃 향", yeast: "효모향", oak: "오크향", peat: "피트향" };
  Object.keys(drink.aroma).forEach(key => {
    const score = drink.aroma[key];
    if (score > 0) {
      aromaRows += `
        <div class="analysis-row">
          <span>${aromaLabels[key]}</span>
          <span class="stars-cell">${getStars(score)}</span>
        </div>
      `;
    }
  });

  let flavorRows = "";
  const flavorLabels = { sweet: "단맛", salty: "짠맛", sour: "신맛", bitter: "쓴맛(탄닌)", umami: "감칠맛", refreshing: "청량감", body: "바디감" };
  Object.keys(drink.flavor).forEach(key => {
    const score = drink.flavor[key];
    flavorRows += `
      <div class="analysis-row">
        <span>${flavorLabels[key]}</span>
        <span class="stars-cell">${getStars(score)}</span>
      </div>
    `;
  });

  modalBody.innerHTML = `
    <div class="modal-drink-header">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <h3 class="modal-drink-title">${drink.name}</h3>
        <span style="font-size:24px; font-weight:800; color:var(--color-primary); font-family:var(--font-eng);">${matchPct}% 적합</span>
      </div>
      <p class="modal-drink-subtitle">
        <span>${drink.category} • ${drink.subCategory}</span>
        <span>|</span>
        <span>도수: ${drink.abv}</span>
        <span>|</span>
        <span>원산지: ${drink.origin}</span>
      </p>
    </div>

    <div class="keyword-pill-container">
      ${keywordsHTML}
    </div>

    <div class="profile-tables-grid">
      <div class="analysis-table-card">
        <h5>👃 향 (Aroma) 분석</h5>
        ${aromaRows}
        <div class="analysis-note">주요 발효 아로마 분석 결과</div>
      </div>

      <div class="analysis-table-card">
        <h5>👅 맛 (Flavor) 분석</h5>
        ${flavorRows}
        <div class="analysis-note">미각 세포 감지 5요소 및 목넘김</div>
      </div>
    </div>

    <h4 class="modal-section-title">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
      맛의 진행 단계 (Taste Journey)
    </h4>
    <div class="journey-timeline">
      <div class="journey-step">
        <div class="journey-dot-col">
          <div class="journey-dot"></div>
          <div class="journey-line"></div>
        </div>
        <div>
          <h6>첫맛 (First Attack)</h6>
          <p>${drink.tasteJourney.first}</p>
        </div>
      </div>

      <div class="journey-step">
        <div class="journey-dot-col">
          <div class="journey-dot"></div>
          <div class="journey-line"></div>
        </div>
        <div>
          <h6>중간맛 (Mid-taste)</h6>
          <p>${drink.tasteJourney.middle}</p>
        </div>
      </div>

      <div class="journey-step">
        <div class="journey-dot-col">
          <div class="journey-dot"></div>
          <div class="journey-line"></div>
        </div>
        <div>
          <h6>끝맛 (Finish)</h6>
          <p>${drink.tasteJourney.end}</p>
        </div>
      </div>

      <div class="journey-step">
        <div class="journey-dot-col">
          <div class="journey-dot"></div>
        </div>
        <div>
          <h6>탄산감 & 바디감</h6>
          <p>${drink.tasteJourney.fizz}</p>
        </div>
      </div>
    </div>

    <h4 class="modal-section-title">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
      AI 페어링 추천 이유
    </h4>
    <div class="modal-reason-box">
      <strong>왜 잘 어울릴까요?</strong><br>
      <span style="display:block; margin-top:8px;">${drink.reason}</span>
    </div>
  `;

  openModal("drinkDetailModal");
}

/* ----------------------------------------------------
   MOCKUP SYSTEM: SOOL-MBTI QUIZ PROCESS
   ---------------------------------------------------- */
let currentQuizStep = 0;
let quizAnswers = [];
const quizQuestions = [
  {
    q: "주로 어떤 주류를 마실 때 가장 행복감을 느끼시나요?",
    a: [
      { text: "시원하고 가슴 뻥 뚫리는 맥주나 스파클링 와인", val: "refreshing" },
      { text: "천천히 음미하며 맛의 변화를 느끼는 와인/사케", val: "complex" },
      { text: "깔끔하고 잡미 없는 고도수 위스키/증류소주", val: "bold" },
      { text: "달콤하고 부드러운 우유 같은 막걸리", val: "sweet" }
    ]
  },
  {
    q: "술의 도수(알코올 함량)에 대한 선호도는 어떠신가요?",
    a: [
      { text: "취하지 않는 가볍고 상쾌한 저도수 (5% 내외)", val: "low" },
      { text: "대화 나누기 딱 좋은 평이한 도수 (10~17% 내외)", val: "medium" },
      { text: "뜨끈한 타오름이 느껴지는 화끈한 고도수 (20% 이상)", val: "high" }
    ]
  },
  {
    q: "평소 선호하시는 안주의 스타일은?",
    a: [
      { text: "삼겹살, 곱창처럼 묵직하고 기름진 요리", val: "fatty" },
      { text: "마라탕, 떡볶이처럼 매콤하고 자극적인 요리", val: "spicy" },
      { text: "초밥, 생선회처럼 담백하고 차가운 요리", val: "clean" }
    ]
  }
];

function openMbtiModal() {
  currentQuizStep = 0;
  quizAnswers = [];
  renderQuizStep();
  openModal("mbtiModal");
}

function renderQuizStep() {
  const container = document.getElementById("mbtiQuizContainer");
  
  if (currentQuizStep < quizQuestions.length) {
    const item = quizQuestions[currentQuizStep];
    const progressPct = ((currentQuizStep + 1) / quizQuestions.length) * 100;
    
    let optionsHTML = item.a.map((opt, i) => `
      <button class="mbti-option-btn" onclick="selectQuizOption('${opt.val}')">
        ${i+1}. ${opt.text}
      </button>
    `).join("");

    container.innerHTML = `
      <div class="mbti-progress-bar">
        <div class="mbti-progress-fill" style="width: ${progressPct}%"></div>
      </div>
      <div class="mbti-question">Q${currentQuizStep+1}. ${item.q}</div>
      <div class="mbti-options">
        ${optionsHTML}
      </div>
    `;
  } else {
    renderQuizResult();
  }
}

function selectQuizOption(val) {
  quizAnswers.push(val);
  currentQuizStep++;
  renderQuizStep();
}

function renderQuizResult() {
  const container = document.getElementById("mbtiQuizContainer");
  
  let typeCode = "SOOL-P";
  let typeTitle = "청량한 스파클링 파티원 (Sparkling)";
  let matchedBrand = "복순도가 손막걸리";
  let typeDesc = "당신은 톡 쏘는 청량감과 달콤새콤한 풍미를 선호하는 파티 메이커입니다! 탄산감이 가득하며 기름지거나 매운 음식을 싹 씻어주는 스파클링 막걸리나 탄산 라거가 당신의 완벽한 짝꿍입니다.";

  const firstChoice = quizAnswers[0];
  const secondChoice = quizAnswers[1];

  if (firstChoice === "bold" || secondChoice === "high") {
    typeCode = "SOOL-T";
    typeTitle = "진중하고 깊은 위스키 명상가 (Deep & Bold)";
    matchedBrand = "맥캘란 12년 더블캐스크";
    typeDesc = "당신은 가볍게 취하기보다는 도수 높은 한 잔을 정성스레 음미하는 사색가 타입입니다. 셰리 캐스크의 그윽한 오크 향과 진한 바디감을 가진 고급 싱글몰트 위스키를 적극 추천합니다.";
  } else if (firstChoice === "complex" && secondChoice === "medium") {
    typeCode = "SOOL-F";
    typeTitle = "정밀한 풍미의 예술적 감상가 (Elegant)";
    matchedBrand = "소비뇽 블랑 와인 / 쿠보타 센주 사케";
    typeDesc = "당신은 과실의 산뜻한 아로마나 정갈한 쌀의 감칠맛처럼 미세한 풍미 균형을 느끼는 미식가 타입입니다. 초밥이나 생선회와 훌륭한 산도를 이루는 소비뇽 블랑이 잘 어울립니다.";
  } else if (firstChoice === "sweet") {
    typeCode = "SOOL-M";
    typeTitle = "포근하고 부드러운 정감형 (Sweet Milk)";
    matchedBrand = "느린마을 막걸리";
    typeDesc = "당신은 자극적이지 않고 부드러운 우유 같은 쌀 막걸리의 달콤함을 선호하는 다정다감한 성격의 소유자입니다. 매운 안주를 달래주는 생막걸리와 꿀 페어링이 나옵니다.";
  }

  container.innerHTML = `
    <div class="mbti-result-card">
      <span class="mbti-type-badge">${typeCode}</span>
      <h4>${typeTitle}</h4>
      <p>${typeDesc}</p>
      <div style="background-color:var(--bg-base); padding:16px; border-radius:12px; font-weight:700; margin-bottom:24px;">
        🎁 당신과 99% 매칭되는 추천 브랜드:<br>
        <span style="color:var(--color-primary); font-size:18px;">${matchedBrand}</span>
      </div>
      <button class="btn btn-secondary" style="width: 100%; justify-content: center;" onclick="openMbtiModal()">
        테스트 다시 하기
      </button>
    </div>
  `;
}

/* ----------------------------------------------------
   MOCKUP SYSTEM: SOMMELIER NOTES
   ---------------------------------------------------- */
let currentNoteRating = 4;
function openNotesModal() {
  currentNoteRating = 4;
  setNoteRating(4);
  openModal("notesModal");
}

function setNoteRating(rating) {
  currentNoteRating = rating;
  const stars = document.getElementById("ratingInputContainer").children;
  for (let i = 0; i < 5; i++) {
    if (i < rating) {
      stars[i].classList.add("active");
    } else {
      stars[i].classList.remove("active");
    }
  }
}

function toggleNoteTag(tagId) {
  const btn = document.getElementById(`tag_${tagId}`);
  btn.classList.toggle("selected");
}

function saveTastingNote() {
  closeModal("notesModal");
  showToast("📝 테이스팅 기록 카드가 작성되었습니다!");
}

/* ----------------------------------------------------
   CONTACT FORM SUBMIT
   ---------------------------------------------------- */
function openContactModal() {
  openModal("contactModal");
}

function handleContactSubmit(event) {
  event.preventDefault();
  
  document.getElementById("contactName").value = "";
  document.getElementById("contactEmail").value = "";
  document.getElementById("contactMsg").value = "";
  
  closeModal("contactModal");
  showToast("📧 피드백 이메일이 가상으로 전송되었습니다!");
}

/* ----------------------------------------------------
   COMMON MODAL ENGINE
   ---------------------------------------------------- */
function openModal(id) {
  document.getElementById(id).style.display = "flex";
  document.body.style.overflow = "hidden";
}

function closeModal(id) {
  document.getElementById(id).style.display = "none";
  document.body.style.overflow = "";
}

function closeModalOnOverlay(event, id) {
  if (event.target === document.getElementById(id)) {
    closeModal(id);
  }
}

function showToast(msg) {
  const toast = document.getElementById("toastMessage");
  toast.innerText = msg;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}
