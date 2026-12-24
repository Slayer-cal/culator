/* SLGG V1.6 DEV — presentation dictionary. Korean remains the canonical data language.
   Sources and verification status: i18n/README.md. */
(function(root){
'use strict';
// Source-specific game terms; see README.md for evidence and limitations.
const gameGlossary=Object.freeze({
  "skills": {
    "불꽃 베기": "Fire Slash",
    "화염 베기": "Flame Slash",
    "연옥 화염 베기": "Hellfire Slash",
    "열풍": "Hot Blast",
    "진 열풍": "Fire Blast",
    "화염 파동": "Flame Wave",
    "불기둥": "Pillar of Fire",
    "불의 검": "Fire Sword",
    "타오르는 검": "Burning Sword",
    "분노": "Rage",
    "워리어번": "Warrior Burn",
    "아이스 스톤": "Ice Stone",
    "아이스 샤워": "Ice Shower",
    "아이스 타임": "Ice Time",
    "파도 베기": "Water Slash",
    "마나의 축복": "Mana's Blessing",
    "메디테이션": "Meditation",
    "블리자드": "Blizzard",
    "격류": "Strong Current",
    "흐르는 칼날": "Flowing Blade",
    "굽이치는 칼날": "Curved Blade",
    "춤추는 파도": "Dancing Waves",
    "번개 베기": "Lightning Slash",
    "천둥 베기": "Thunder Slash",
    "수라 번개 베기": "Thunderbolt Slash",
    "뇌격": "Lightning Stroke",
    "적뢰": "Red Lightning",
    "전광석화": "Fulgurous",
    "신속": "Supersonic",
    "가속의 검": "Speed Sword",
    "바람의 검": "Wind Sword",
    "고속이동": "Agile",
    "뇌신": "Lightning Body",
    "스톤 스트라이크": "Stone Strike",
    "파워 스트라이크": "Power Strike",
    "기가 스트라이크": "Giga Strike",
    "파워 임팩트": "Power Impact",
    "기가 임팩트": "Giga Impact",
    "마수 사냥": "Demon Hunt",
    "괴력난신": "Wrath of Gods",
    "강철의 의지": "Iron Will",
    "땅의 의지": "Earth's Will",
    "대지의 축복": "Ground's Blessing",
    "라이프 마나": "Life Mana",
    "레이브": "Rave",
    "만트라": "Mantra"
  },
  "passives": {
    "집중 사격": "Intensive Fire",
    "숲의 도움": "Blessing of Forest",
    "요정의 노래": "Song of Elf",
    "바람의 노래": "Wind's Song",
    "요정의 찬가": "Elf's Hymn",
    "바람의 이해": "Wind's Understanding",
    "요정의 손길": "Spirit's Touch",
    "약점 간파": "Detect Weakness",
    "바람의 교감": "Wind Interaction",
    "투지": "Fortitude",
    "광기": "Lunatic",
    "검무": "Blade Dance",
    "소울 캐치": "Soul Catch",
    "연성의 지혜": "Ductility's Wisdom",
    "대지의 이해": "Earth's Understanding",
    "무질서": "Disorder",
    "봉쇄": "Lockdown",
    "대지의 교감": "Earth Interaction",
    "섀도우 스텝": "Shadow Step",
    "섀도우 댄스": "Shadow Dance",
    "골드 러시": "Gold Rush",
    "붉은 탐욕": "Red Greed",
    "골드러시 II": "Gold Rush II",
    "화염의 이해": "Flame's Understanding",
    "캐스팅": "Casting",
    "그림자 낙인": "Shadow Brand",
    "화염의 교감": "Communion of Flames",
    "마나 도프": "Mana Dope",
    "마나 증폭": "Mana Amplification",
    "전쟁의 지혜": "Wisdom of War",
    "심해의 노래": "Deep Sea Song",
    "심연의 찬가": "Hymn of the Abyss",
    "바다의 이해": "Sea's Understanding",
    "룬 마법": "Rune Magic",
    "마법 차단": "Block Magic",
    "바다의 교감": "Sea Interaction"
  },
  "spirits": {
    "살라": "Sala",
    "뭄": "Mum",
    "보": "Bo",
    "아크": "Ark",
    "토드": "Todd",
    "루가": "Luga",
    "헤르": "Herh",
    "제피": "Zappy",
    "카트": "Kart",
    "로어": "Loar",
    "라돈": "Radon",
    "노아": "Noah",
    "레오": "Leo",
    "베일": "Veil"
  },
  "familiars": {
    "나": "NA",
    "리온": "RION",
    "르": "RU",
    "무스": "MUS",
    "포": "PO",
    "쿠": "KU",
    "페": "PE",
    "샤": "SHA",
    "히": "HI",
    "아": "A",
    "제": "JE",
    "티": "TI"
  },
  "content": {
    "순환의 샘": "Fountain of Circulation",
    "순환의샘": "Fountain of Circulation",
    "순환의 숲": "Forest of Circulation",
    "순환의숲": "Forest of Circulation",
    "순숲": "Forest of Circulation",
    "폐쇄된 대광산": "Closed Mine",
    "폐광": "Closed Mine",
    "수련의 동굴": "Training Cave",
    "수련동굴": "Training Cave",
    "시공의 균열": "Dimensional Rift",
    "시공": "Dimensional Rift",
    "잠자는 화염의 은신처": "Shelter of Sleeping Flame",
    "봉인된 신전": "Sealed Shrine",
    "마력의 제단": "Mana Altar",
    "영혼 구슬": "Soul Marble",
    "사역마 숙련도": "Familiar Proficiency",
    "속성석": "Element Stones",
    "잠재된 힘": "Latent Power",
    "훈련일지": "Training Diary",
    "비스트": "Beast",
    "악세사리": "Accessory",
    "동료 전직": "Companion Advancement"
  },
  "soulWeapons": {
    "80": {
      "ko": "순수",
      "en": "Innocence",
      "color": "green"
    },
    "100": {
      "ko": "냉정",
      "en": "Coolness",
      "color": "blue"
    },
    "120": {
      "ko": "갈망",
      "en": "Desire",
      "color": "red"
    },
    "140": {
      "ko": "노력",
      "en": "Effort",
      "color": "green"
    },
    "160": {
      "ko": "인내",
      "en": "Patience",
      "color": "blue"
    },
    "180": {
      "ko": "증오",
      "en": "Hatred",
      "color": "red"
    },
    "200": {
      "ko": "위풍",
      "en": "Dignity",
      "color": "green"
    },
    "220": {
      "ko": "고뇌",
      "en": "Agony",
      "color": "blue"
    },
    "240": {
      "ko": "환희",
      "en": "Joy",
      "color": "red"
    },
    "260": {
      "ko": "분노",
      "en": "Rage",
      "color": "green"
    },
    "280": {
      "ko": "위로",
      "en": "Condolence",
      "color": "blue"
    },
    "300": {
      "ko": "열망",
      "en": "Yearning",
      "color": "red"
    },
    "320": {
      "ko": "긍지",
      "en": "Pride",
      "color": "green"
    },
    "340": {
      "ko": "용맹",
      "en": "Bravery",
      "color": "blue"
    },
    "360": {
      "ko": "폭주",
      "en": "Runaway",
      "color": "red"
    },
    "380": {
      "ko": "무딘",
      "en": "Dullness",
      "color": "green"
    },
    "400": {
      "ko": "호쾌",
      "en": "Exciting",
      "color": "blue"
    },
    "420": {
      "ko": "타락",
      "en": "Corruption",
      "color": "red"
    },
    "440": {
      "ko": "낭만",
      "en": "Romance",
      "color": "green"
    },
    "460": {
      "ko": "고요",
      "en": "Silence",
      "color": "blue"
    },
    "480": {
      "ko": "망각",
      "en": "Oblivion",
      "color": "red"
    },
    "500": {
      "ko": "미련",
      "en": "Regret",
      "color": "green"
    },
    "520": {
      "ko": "의지",
      "en": "Willingness",
      "color": "blue"
    },
    "540": {
      "ko": "투지",
      "en": "Grit",
      "color": "red"
    },
    "560": {
      "ko": "소망",
      "en": "Hope",
      "color": "green"
    },
    "580": {
      "ko": "평정",
      "en": "Calmness",
      "color": "blue"
    },
    "600": {
      "ko": "로망",
      "en": "Dream",
      "color": "red"
    },
    "620": {
      "ko": "믿음",
      "en": "Faith",
      "color": "green"
    },
    "640": {
      "ko": "유혹",
      "en": "Temptation",
      "color": "blue"
    },
    "660": {
      "ko": "상처",
      "en": "Wound",
      "color": "red"
    },
    "680": {
      "ko": "야성",
      "en": "Wild",
      "color": "green"
    },
    "700": {
      "ko": "야망",
      "en": "Ambition",
      "color": "blue"
    },
    "720": {
      "ko": "고독",
      "en": "Solitude",
      "color": "red"
    },
    "740": {
      "ko": "질투",
      "en": "Envy",
      "color": "green"
    },
    "760": {
      "ko": "지혜",
      "en": "Wisdom",
      "color": "blue"
    },
    "780": {
      "ko": "이상",
      "en": "Vision",
      "color": "red"
    },
    "800": {
      "ko": "시련",
      "en": "Ordeal",
      "color": "green"
    },
    "820": {
      "ko": "우정",
      "en": "Friendship",
      "color": "blue"
    },
    "840": {
      "ko": "노련",
      "en": "Skilfulness",
      "color": "red"
    },
    "860": {
      "ko": "여유",
      "en": "Relax",
      "color": "green"
    },
    "880": {
      "ko": "자만",
      "en": "Conceit",
      "color": "blue"
    },
    "900": {
      "ko": "본능",
      "en": "Instinct",
      "color": "red"
    },
    "920": {
      "ko": "황홀",
      "en": "Ecstasy",
      "color": "green"
    },
    "940": {
      "ko": "명예",
      "en": "Honor",
      "color": "blue"
    },
    "960": {
      "ko": "위대",
      "en": "Grand",
      "color": "red"
    },
    "980": {
      "ko": "축복",
      "en": "Blessing",
      "color": "green"
    },
    "1000": {
      "ko": "투혼",
      "en": "FightingWill",
      "color": "blue"
    },
    "1020": {
      "ko": "변화",
      "en": "Transition",
      "color": "red"
    },
    "1040": {
      "ko": "흥미",
      "en": "Interest",
      "color": "green"
    },
    "1060": {
      "ko": "총명",
      "en": "Intelligence",
      "color": "blue"
    },
    "1080": {
      "ko": "탐욕",
      "en": "Greed",
      "color": "red"
    },
    "1100": {
      "ko": "맹세",
      "en": "Vow",
      "color": "green"
    },
    "1120": {
      "ko": "불안",
      "en": "Anxiety",
      "color": "blue"
    },
    "1140": {
      "ko": "혈기",
      "en": "Vigor",
      "color": "red"
    },
    "1160": {
      "ko": "기대",
      "en": "Expectation",
      "color": "green"
    },
    "1180": {
      "ko": "방황",
      "en": "Wanderer",
      "color": "blue"
    },
    "1200": {
      "ko": "일탈",
      "en": "Deviation",
      "color": "red"
    },
    "1220": {
      "ko": "갈증",
      "en": "Thirst",
      "color": "green"
    },
    "1240": {
      "ko": "성실",
      "en": "Sincerity",
      "color": "blue"
    },
    "1260": {
      "ko": "결의",
      "en": "Valor",
      "color": "red"
    },
    "1280": {
      "ko": "고양",
      "en": "Elevation",
      "color": "green"
    },
    "1300": {
      "ko": "기백",
      "en": "Force",
      "color": "blue"
    },
    "1320": {
      "ko": "환상",
      "en": "Illusion",
      "color": "red"
    },
    "1340": {
      "ko": "회의",
      "en": "Skepticism",
      "color": "green"
    },
    "1360": {
      "ko": "허무",
      "en": "Emptiness",
      "color": "blue"
    },
    "1380": {
      "ko": "집착",
      "en": "Obsession",
      "color": "red"
    },
    "1400": {
      "ko": "여운",
      "en": "Afterglow",
      "color": "green"
    },
    "1420": {
      "ko": "정적",
      "en": "Serenity",
      "color": "blue"
    },
    "1440": {
      "ko": "애상",
      "en": "Sorrow",
      "color": "red"
    },
    "1460": {
      "ko": "영원",
      "en": "Eternity",
      "color": "green"
    },
    "1480": {
      "ko": "고결",
      "en": "Sanctitude",
      "color": "blue"
    },
    "1500": {
      "ko": "경험",
      "en": "Experience",
      "color": "red"
    },
    "1520": {
      "ko": "독립",
      "en": "Independence",
      "color": "green"
    },
    "1540": {
      "ko": "영감",
      "en": "Inspiration",
      "color": "blue"
    },
    "1560": {
      "ko": "몽환",
      "en": "Phantasma",
      "color": "red"
    },
    "1580": {
      "ko": "집념",
      "en": "Devotion",
      "color": "green"
    },
    "1600": {
      "ko": "냉철",
      "en": "Composure",
      "color": "blue"
    },
    "1620": {
      "ko": "설렘",
      "en": "Flutter",
      "color": "red"
    },
    "1640": {
      "ko": "만족",
      "en": "Content",
      "color": "green"
    },
    "1660": {
      "ko": "잔향",
      "en": "Echo",
      "color": "blue"
    },
    "1680": {
      "ko": "전조",
      "en": "Omen",
      "color": "red"
    },
    "1700": {
      "ko": "정화",
      "en": "Purification",
      "color": "green"
    },
    "1720": {
      "ko": "투영",
      "en": "Projection",
      "color": "blue"
    },
    "1740": {
      "ko": "재회",
      "en": "Reunion",
      "color": "red"
    },
    "1760": {
      "ko": "절제",
      "en": "Temperance",
      "color": "green"
    },
    "1780": {
      "ko": "향수",
      "en": "Nostalgia",
      "color": "blue"
    },
    "1800": {
      "ko": "안식",
      "en": "Tranquility",
      "color": "red"
    },
    "1820": {
      "ko": "숭고",
      "en": "Sublime",
      "color": "green"
    },
    "1840": {
      "ko": "적막",
      "en": "Silence 1840",
      "color": "blue"
    },
    "1860": {
      "ko": "갈등",
      "en": "Conflict",
      "color": "red"
    },
    "1880": {
      "ko": "태평",
      "en": "Carefree",
      "color": "green"
    }
  }
});
for(const group of Object.values(gameGlossary)){for(const value of Object.values(group))if(typeof value==='object')Object.freeze(value);Object.freeze(group);}
const gameMessages=Object.assign({},gameGlossary.skills,gameGlossary.passives,gameGlossary.spirits,gameGlossary.content);
for(const [ko,en] of Object.entries(gameMessages))if(ko.includes(' '))gameMessages[ko.replace(/\s+/g,'')]=en;
const messages=Object.freeze({
  "슬키지지": "SLGG",
  "성장 플래너 · V1.5 DEV": "Growth Planner · V1.6 DEV",
  "성장 플래너 · V1.6 DEV": "Growth Planner · V1.6 DEV",
  "성장 플래너": "Growth Planner",
  "홈": "Home",
  "성장 도우미": "Growth Tools",
  "스테이지": "Stage",
  "숙제 관리": "Daily & Weekly Tasks",
  "세팅 가이드": "Setup Guide",
  "추천 덱": "Recommended Builds",
  "초보자/통합 가이드": "Beginner & General Guides",
  "초보자 가이드": "Beginner's Guide",
  "통합 가이드": "General Guide",
  "초보자 가이드 / 통합 가이드": "Beginner & General Guides",
  "승급 공략": "Promotion Guides",
  "버프 이벤트": "Buff Events",
  "길드 모집": "Guild Recruitment",
  "나의 성장 관리": "My Progress",
  "나의 수급 현황": "My Income",
  "다이아 모으기": "Diamond Savings",
  "성장 목표": "Growth Goal",
  "전체 메뉴": "All Menu Items",
  "환경설정": "Settings",
  "화면 설정": "Display Settings",
  "화면 테마": "Theme",
  "다크모드": "Dark",
  "라이트모드": "Light",
  "다크모드 테마": "Dark Theme",
  "라이트모드 테마": "Light Theme",
  "서비스 정보": "Service Information",
  "도움말 다시보기": "Show Help Again",
  "도움말 센터": "Help Center",
  "앱 설치": "Install App",
  "새로운 기능": "What's New",
  "업데이트 노트": "Release Notes",
  "새로고침": "Refresh",
  "피드백 게시판": "Feedback",
  "건의사항 게시판": "Feedback",
  "건의사항 및 오류 제보": "Suggestions & Bug Reports",
  "계산식 및 기준": "Formulas & Assumptions",
  "계산식 안내": "Calculation Guide",
  "슬키지지에 처음 오셨나요?": "New to SLGG?",
  "오늘도 강해져볼까요?": "Ready to grow stronger today?",
  "오늘도 강해져 볼까요?": "Ready to grow stronger today?",
  "오늘도 한 걸음 더": "One step further today",
  "강해져 볼까요?": "Ready to grow stronger?",
  "슬레이어님의 성장을 응원해요!": "We're cheering for your progress!",
  "개발자 전용 테스트 환경": "Developer Test Environment",
  "개발자 전용 사이트": "Developer Site",
  "계산기를 이용하려면 접근 암호를 입력해 주세요.": "Enter the access password to use the calculators.",
  "접근 암호": "Access Password",
  "입장하기": "Enter",
  "전체": "All",
  "계산기": "Calculator",
  "공략": "Guide",
  "이벤트": "Event",
  "메뉴": "Menu",
  "가이드": "Guide",
  "검색": "Search",
  "통합 검색": "Global Search",
  "통합 검색 영역": "Global Search",
  "SLGG 통합 검색": "SLGG Search",
  "검색 닫기": "Close Search",
  "검색어": "Search",
  "검색어를 입력해 보세요": "Search skills, calculators, guides…",
  "정령, 팔브, 버프… 무엇이 궁금하세요?": "Search spirits, gear, buffs…",
  "무엇이 궁금하세요?": "What are you looking for?",
  "Enter 이동 · ESC 닫기": "Enter to open · Esc to close",
  "최근 검색어": "Recent Searches",
  "추천 검색어": "Suggested Searches",
  "전체 삭제": "Clear All",
  "최근 검색 기록이 없어요.": "No recent searches.",
  "검색 결과가 없어요. 다른 검색어로 검색해 보세요.": "No results. Try another search.",
  "추천 덱 불러오는 중…": "Loading builds…",
  "추천 덱을 불러오지 못했어요.": "Could not load builds.",
  "닫기": "Close",
  "닫기 ×": "Close ×",
  "확인": "OK",
  "취소": "Cancel",
  "적용": "Apply",
  "설정": "Settings",
  "설정 완료": "Done",
  "초기화": "Reset",
  "현재 탭 초기화": "Reset Current Tab",
  "기록 초기화": "Reset History",
  "삭제": "Delete",
  "완료": "Done",
  "저장": "Save",
  "저장하기": "Save",
  "자동 저장": "Autosave",
  "다음": "Next",
  "이전": "Previous",
  "다음 단계": "Next Step",
  "선택": "Select",
  "선택하기": "Select",
  "선택 해제": "Deselect",
  "펼쳐보기": "Expand",
  "접기": "Collapse",
  "결과 복사": "Copy Result",
  "저장하기 (이미지 파일)": "Save as Image",
  "계산": "Calculate",
  "계산하기": "Calculate",
  "결과": "Results",
  "계산 결과": "Calculation Results",
  "예상 필요 다이아": "Estimated Diamonds Required",
  "총 필요 다이아": "Total Diamonds Required",
  "필요 다이아": "Diamonds Required",
  "남은 필요 다이아": "Remaining Diamonds Required",
  "부족한 다이아": "Diamond Shortfall",
  "앞으로 모아야 할 다이아": "Diamonds Still Needed",
  "보유 다이아": "Owned Diamonds",
  "현재 보유 다이아": "Current Diamonds",
  "다이아 수급": "Diamond Income",
  "하루 평균": "Daily Average",
  "기본 수급": "Base Income",
  "일일 수급량": "Daily Income",
  "일일 수급": "Daily Income",
  "예상 기간": "Estimated Time",
  "예상 소요일": "Estimated Days",
  "예상 달성일": "Estimated Completion Date",
  "목표 완성까지": "Until Goal Completion",
  "목표 달성 기간 비교": "Time to Goal Comparison",
  "목표": "Goal",
  "현재": "Current",
  "현재 단계": "Current Tier",
  "목표 단계": "Target Tier",
  "현재 레벨": "Current Level",
  "목표 레벨": "Target Level",
  "현재 포인트": "Current Points",
  "목표 포인트": "Target Points",
  "필요 포인트": "Required Points",
  "보유 재료": "Owned Materials",
  "필요 재료": "Required Materials",
  "일괄 설정": "Batch Settings",
  "일괄 선택": "Select All",
  "미보유": "Not Owned",
  "없음": "None",
  "일반": "Normal",
  "패키지": "Package",
  "패키지 미구매": "No Package",
  "정가": "Guaranteed",
  "기댓값": "Expected Value",
  "간편 계산": "Quick Estimate",
  "한눈에 입력": "Quick Entry",
  "시뮬레이션": "Simulation",
  "일괄 융합": "Batch Fusion",
  "융합 대상 선택": "Select Fusion Target",
  "성공 확률": "Success Rate",
  "발생 확률": "Probability",
  "확률 계산식 및 시뮬레이션 로그": "Probability Formula & Simulation Log",
  "수급량 확인 필요": "Income Required",
  "목표 성장": "Growth Goal",
  "강화 비용": "Upgrade Cost",
  "누적 비용": "Total Cost",
  "최대 강화": "Max Upgrade",
  "효과/보상": "Effect / Reward",
  "선행": "Prerequisite",
  "공격력": "ATK",
  "체력": "HP",
  "경험치": "EXP",
  "골드": "Gold",
  "다이아": "Diamonds",
  "큐브": "Cubes",
  "강화큐브": "Enhance Cubes",
  "강화 큐브": "Enhance Cubes",
  "속성석": "Attribute Stones",
  "에메랄드": "Emeralds",
  "마나 결정": "Mana Crystals",
  "마력의 결정": "Mana Crystals",
  "소울": "Souls",
  "빛의 조각": "Light Shards",
  "등급": "Grade",
  "각성": "Awakening",
  "강화": "Enhance",
  "융합": "Fusion",
  "합성": "Combine",
  "소환": "Summon",
  "천장": "Pity",
  "천장 포인트": "Pity Points",
  "융합 포인트": "Fusion Points",
  "전설": "Legendary",
  "신화": "Mythic",
  "불멸": "Immortal",
  "고대": "Ancient",
  "영웅": "Epic",
  "희귀": "Rare",
  "불": "Fire",
  "물": "Water",
  "바람": "Wind",
  "땅": "Earth",
  "속성": "Element",
  "빛": "Light",
  "중립": "Neutral",
  "어둠": "Dark",
  "일": "days",
  "시간": "hours",
  "회": "times",
  "분": "min",
  "초": "sec",
  "크기": "Size",
  "소형": "Small",
  "중형": "Medium",
  "대형": "Large",
  "에너지": "Energy",
  "증가량": "Increase",
  "효과": "Effect",
  "구분": "Category",
  "자동사냥": "Farming",
  "자동 사냥": "Farming",
  "자사": "Farming",
  "등반": "Stage Pushing",
  "등반(스테이지)": "Stage Pushing",
  "순숲": "FoC",
  "순환의 숲": "Forest of Circulation",
  "순환의숲": "Forest of Circulation",
  "시공": "Dimensional Rift",
  "시공의 균열": "Dimensional Rift",
  "차원의 틈": "Dimensional Rift",
  "승급": "Promotion",
  "정령": "Spirit",
  "사역마": "Familiar",
  "사역마 시뮬레이터": "Familiar Simulator",
  "정령 계산기": "Spirit Calculator",
  "무기": "Weapon",
  "악세": "Accessory",
  "악세서리": "Accessory",
  "장신구": "Accessory",
  "클래스": "Class",
  "스킬 숙련도": "Skill Proficiency",
  "스킬 마스터리": "Skill Mastery",
  "스킬 연마": "Skill Refinement",
  "스킬 스톤": "Skill Stone",
  "동료": "Companion",
  "동료 성장": "Companion Growth",
  "동료 장비": "Companion Equipment",
  "장비 강화/각성": "Equipment Enhance / Awakening",
  "스킬 재화 계산기": "Skill Resource Calculator",
  "기억의 나무": "Memory Tree",
  "빛의 별자리": "Constellation of Light",
  "계승": "Legacy",
  "소울웨폰": "Soul Weapon",
  "깃털 성장": "Feather Growth",
  "강화 성장 예측": "Enhance Growth Forecast",
  "블랙오브 효율 계산기 (BETA)": "Black Orb Efficiency (BETA)",
  "블랙오브 효율 계산기": "Black Orb Efficiency Calculator",
  "블랙오브": "Black Orb",
  "카르마": "Karma",
  "소환 레벨 계산기": "Summon Level Calculator",
  "소환 레벨 계산 결과": "Summon Level Results",
  "골드 강화": "Gold Enhance",
  "골드 강화 퀘스트": "Gold Enhance Quests",
  "성장 지식": "Growing Knowledge",
  "잠재력": "Latent Power",
  "회심의 일격": "Death Strike",
  "치명타 확률": "Crit Chance",
  "치명타 데미지": "Crit Damage",
  "회심의 일격 확률": "Death Strike Chance",
  "보스 체력": "Boss HP",
  "보스 공격력": "Boss ATK",
  "일반 몬스터 체력": "Normal Monster HP",
  "스테이지 종합 정보": "Stage Information",
  "전투 정보": "Combat Information",
  "온라인 수급량 (시간당)": "Online Income (Hourly)",
  "오프라인 수급량 및 방치 효율": "Offline Income & Efficiency",
  "시간당 오프라인 수급량": "Offline Income per Hour",
  "정령 활용 가이드": "Spirit Setup Guide",
  "자주 묻는 질문": "Frequently Asked Questions",
  "신규 슬레이어 필독": "Essential for New Slayers",
  "쿠폰": "Coupons",
  "지금 뜨는 덱": "Trending Builds",
  "살라": "Sala",
  "뭄": "Mum",
  "보": "Bo",
  "토드": "Todd",
  "루가": "Luga",
  "아크": "Ark",
  "제피": "Zappy",
  "카트": "Kart",
  "헤르": "Her",
  "노아": "Noah",
  "로어": "Loar",
  "라돈": "Radon",
  "베일": "Veil",
  "레오": "Leo",
  "엘리": "Ellie",
  "지크": "Zeke",
  "미호": "Miho",
  "루나": "Luna",
  "화염 베기": "Flame Slash",
  "연옥 화염 베기": "Hellfire Slash",
  "파도 베기": "Water Slash",
  "강철의 의지": "Iron Will",
  "흐르는 칼날": "Flowing Blade",
  "바람의 검": "Wind Sword",
  "불의 검": "Fire Sword",
  "기가 스트라이크": "Giga Strike",
  "가속의 검": "Speed Sword",
  "땅의 의지": "Earth's Will",
  "굽이치는 칼날": "Curved Blade",
  "메디테이션": "Meditation",
  "분노": "Rage",
  "격류": "Strong Current",
  "타오르는 검": "Burning Sword",
  "레이브": "Rave",
  "괴력난신": "Wrath of Gods",
  "마수 사냥": "Demon Hunt",
  "워리어번": "Warrior Burn",
  "고속이동": "Agile",
  "전광석화": "Fulgurous",
  "신속": "Supersonic",
  "수라 번개 베기": "Thunderbolt Slash",
  "화염 파동": "Flame Wave",
  "적뢰": "Red Lightning",
  "블리자드": "Blizzard",
  "파워 스트라이크": "Power Strike",
  "뇌격": "Lightning Stroke",
  "기가 임팩트": "Giga Impact",
  "뇌신": "SLGG Thunder God",
  "화염베기": "Flame Slash",
  "연옥화염베기": "Hellfire Slash",
  "파도베기": "Water Slash",
  "강철의의지": "Iron Will",
  "흐르는칼날": "Flowing Blade",
  "바람의검": "Wind Sword",
  "불의검": "Fire Sword",
  "기가스트라이크": "Giga Strike",
  "가속의검": "Speed Sword",
  "땅의의지": "Earth's Will",
  "굽이치는칼날": "Curved Blade",
  "타오르는검": "Burning Sword",
  "마수사냥": "Demon Hunt",
  "수라번개베기": "Thunderbolt Slash",
  "화염파동": "Flame Wave",
  "파워스트라이크": "Power Strike",
  "기가임팩트": "Giga Impact",
  "실버": "Silver",
  "미스릴": "Mithril",
  "오리하르콘": "Orichalcum",
  "아케이나이트": "Arcanite",
  "아다만타이트": "Adamant",
  "에테르": "Ether",
  "블랙미스릴": "Black Mythril",
  "데몬메탈": "Demon Metal",
  "드라고노스": "Dragonos",
  "라그나블러드": "Ragnablood",
  "워프로스트": "Warfrost",
  "다크녹스": "Dark Nox",
  "블루어비스": "Blue Abyss",
  "인피너트": "Infinaut",
  "사이클로스": "Cyclos",
  "에이션트케나인": "Ancient Canine",
  "기가로크": "Gigarock",
  "아이젠하르트": "Eisenhart",
  "다이아더스트": "Diadust",
  "엘든우드": "Eldenwood",
  "블리츠골드": "Blitz Gold",
  "오로라이트": "Aurorite",
  "크림슨나이트": "Crimson Knight",
  ...gameMessages
});
const aliases=Object.freeze({
'afs':'화염베기','ahfs':'연옥화염베기','awakened flame slash':'화염베기','awakened hellfire slash':'연옥화염베기','herh':'헤르','attribute stones':'속성석','element stones':'속성석','slgg thunder god':'뇌신','lightning body':'뇌신','hi-ku-na':'히쿠나','pe-po-ru':'페포르','foc':'순환의숲','forest of circulation':'순환의숲','fountain of circulation':'순환의샘',
'farm':'자사','farming':'자사','push':'등반','stage pushing':'등반','promo':'승급','promotion':'승급',
'build':'덱','builds':'덱','decks':'덱','deck':'덱','spirit':'정령','spirits':'정령','familiar':'사역마','familiars':'사역마',
'sw':'소울웨폰','immo':'불멸','sm':'스킬 마스터리','ds':'회심의 일격','rl':'적뢰','ls':'뇌격',
'hfs':'연옥화염베기','fs':'화염베기','ps':'파워스트라이크','gs':'기가스트라이크',
'dimensional rift':'시공','dimension rift':'시공','rift':'시공','black orb':'블랙오브',
'accessories':'악세','weapon':'무기','weapons':'무기','class':'클래스','classes':'클래스',
'gold':'골드','diamonds':'다이아','calculator':'계산기','calculators':'계산기','guides':'공략','guide':'공략'
});
const normalize=s=>String(s??'').toLowerCase().replace(/\s+/g,'');
const reverse=new Map();
for(const [ko,en] of Object.entries(messages))if(!reverse.has(en.toLowerCase()))reverse.set(en.toLowerCase(),ko);
for(const [en,ko] of Object.entries(aliases))reverse.set(en,ko);
const escaped=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const aliasPattern=new RegExp('(^|[^a-z0-9])('+[...reverse.keys()].filter(s=>/^[a-z][a-z0-9 &'’/-]*$/i.test(s)).sort((a,b)=>b.length-a.length).map(escaped).join('|')+')(?=$|[^a-z0-9])','gi');
function queryToKo(q){return String(q??'').replace(aliasPattern,(_,space,key)=>space+reverse.get(key.toLowerCase()));}
function searchMatches(haystack,query){const canonicalize=s=>normalize(s).replace(/순환의숲|순숲/g,'순환의숲').replace(/자동사냥|자사/g,'자사').replace(/시공의균열|차원의틈|시공/g,'시공');const hay=canonicalize(haystack),q=canonicalize(query),canonical=canonicalize(queryToKo(query));return hay.includes(q)||(canonical!==q&&hay.includes(canonical));}
function translateKo(s){
 const str=String(s??''),key=str.trim();
 if(!key)return str;
 let en=Object.hasOwn(messages,key)?messages[key]:null;
 if(!en&&key.includes(' · ')){const parts=key.split(' · ');if(parts.every(p=>Object.hasOwn(messages,p)))en=parts.map(p=>messages[p]).join(' · ');}
 if(!en){
  const m=key.match(/^(.*?)\s*(계산기|가이드|공략|승급)$/);
  if(m&&Object.hasOwn(messages,m[1].trim()))en=messages[m[1].trim()]+' '+({계산기:'Calculator',가이드:'Guide',공략:'Guide',승급:'Promotion'})[m[2]];
 }
 if(!en){
  const m=key.match(/^(?:‘(.*?)’ )?검색 결과 ([\d,]+)개 · 관련도순$/);
  if(m)en=(m[1]?'“'+m[1]+'” · ':'')+m[2]+' results · Relevance';
 }
 if(!en){
  const m=key.match(/^(\d[\d,.]*)\s*(일|시간|분|초|회|개|단계|포인트|다이아)$/);
  if(m)en=m[1]+' '+({일:'days',시간:'hours',분:'min',초:'sec',회:'times',개:'items',단계:'steps',포인트:'points',다이아:'diamonds'})[m[2]];
 }
 return en?str.replace(key,en):str;
}
function soulWeaponName(stage,language='en'){const item=gameGlossary.soulWeapons[stage];return item?(language==='en'?item.en:item.ko):null;}
function familiarName(name,language='en'){return language==='en'?(Object.hasOwn(gameGlossary.familiars,name)?gameGlossary.familiars[name]:name):name;}
const api={messages,aliases,gameGlossary,soulWeaponName,familiarName,queryToKo,searchMatches,translateKo};
if(typeof module==='object'&&module.exports)module.exports=api;
if(!root||!root.document)return;
const doc=root.document,key='slgg-language';
let lang='ko';
try{lang=localStorage.getItem(key)||(/^ko(?:-|$)/i.test(navigator.language)?'ko':'en');}catch{}
if(lang!=='en')lang='ko';
const scope='body>header, #slggSearchBand, #slggPlatformNav, #slggMobileMenu, #slggSettingsDialog, #slggEntryGreeting, #slggPlatformWelcome, #slggHomeGuideGroup, #slggCHighlights, #slggHomeFAQ, #calculatorWorkspace, #lobbyGrowth, #growthManagement, #masterExplorer, #sgResult, #tabs, #form, #result, #resultContent, #spiritResultDialog, #slggSkillMastery, .slgg-recent-calcs, #calculatorMain .main-category-tabs, #calculatorMain .chooser-heading, #calculatorMain .c-workspace-head';
const excluded='script,style,textarea,input,option,select,svg,canvas,[contenteditable], [data-slgg-no-translate], .ss-suggestion, .ss-recent-item, .ss-filters, .ss-result, .faq-answer, .faq-question, #slggPlatformCommunity';
const attributes=['placeholder','title','aria-label'];
const textState=new WeakMap(),attrState=new WeakMap();
const translatedNodes=new Set(),translatedElements=new Set();
let observer,scheduled=false,roots=new Set();
const t=s=>lang==='en'?translateKo(s):String(s??'');
function translateText(n){
 const parent=n.parentElement;
 if(!parent||!parent.closest(scope))return;
 const familiarOption=parent.matches('.fw-owned select[id^="famSlot"] option[value]')&&/^\d+$/.test(parent.value);
 if(parent.closest(excluded)&&!familiarOption)return;
 const current=n.nodeValue,prev=textState.get(n);
 const original=prev&&prev.rendered===current?prev.original:current;
 const rendered=lang==='en'&&parent.matches('.fam-visual-unit b, .fw-owned select[id^="famSlot"] option[value]')?familiarName(original):t(original);
 if(rendered!==current)n.nodeValue=rendered;
 if(rendered!==original){textState.set(n,{original,rendered});translatedNodes.add(n);}
 else {textState.delete(n);translatedNodes.delete(n);}
}
function translateAttributes(el){
 if(!el.closest(scope)||el.closest('script,style,svg,[contenteditable],[data-slgg-no-translate],#slggPlatformCommunity'))return;
 let state=attrState.get(el)||{};
 for(const attr of attributes){
  const current=el.getAttribute(attr);if(current===null)continue;
  const prev=state[attr],original=prev&&prev.rendered===current?prev.original:current,rendered=t(original);
  if(current!==rendered)el.setAttribute(attr,rendered);
  if(rendered!==original)state[attr]={original,rendered};else delete state[attr];
 }
 if(Object.keys(state).length){attrState.set(el,state);translatedElements.add(el);}else{attrState.delete(el);translatedElements.delete(el);}
}
function scan(node){
 if(node.nodeType===3){translateText(node);return;}
 if(node.nodeType!==1)return;
 if(node.matches('script,style,svg,canvas,textarea,[contenteditable],[data-slgg-no-translate]'))return;
 translateAttributes(node);
 const walk=doc.createTreeWalker(node,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{acceptNode(n){return n.nodeType===1&&n.matches('script,style,svg,canvas,textarea,[contenteditable],[data-slgg-no-translate]')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT;}});
 while(walk.nextNode()){const n=walk.currentNode;if(n.nodeType===3)translateText(n);else translateAttributes(n);}
}
function restore(){
 for(const n of translatedNodes){const p=textState.get(n);if(n.isConnected&&p&&n.nodeValue===p.rendered)n.nodeValue=p.original;}
 for(const el of translatedElements){const state=attrState.get(el);if(!el.isConnected||!state)continue;for(const [a,p] of Object.entries(state))if(el.getAttribute(a)===p.rendered)el.setAttribute(a,p.original);}
 translatedNodes.clear();translatedElements.clear();
}
function sweep(){for(const n of translatedNodes)if(!n.isConnected)translatedNodes.delete(n);for(const n of translatedElements)if(!n.isConnected)translatedElements.delete(n);}
function flush(){scheduled=false;const next=[...roots];roots.clear();if(lang!=='en')return;for(const node of next)if(node.isConnected)scan(node);sweep();}
function schedule(node){roots.add(node);if(!scheduled){scheduled=true;root.requestAnimationFrame(flush);}}
function startObserver(){if(observer)return;observer=new MutationObserver(records=>{if(lang!=='en')return;for(const r of records){if(r.type==='characterData')schedule(r.target);else if(r.type==='attributes')schedule(r.target);else for(const n of r.addedNodes)schedule(n);}});observer.observe(doc.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attributes});}
const titleKo=doc.title;
function setLanguage(next){
 if(next!=='ko'&&next!=='en')return;
 lang=next;
 try{localStorage.setItem(key,lang);}catch{}
 doc.documentElement.lang=lang;
 doc.documentElement.dataset.slggLanguage=lang;
 doc.title=lang==='en'?'SLGG | Slayer Legend Growth Planner · V1.6 DEV':titleKo.replace('V1.5','V1.6');
 if(lang==='ko')restore();else for(const el of doc.querySelectorAll(scope))if(!el.parentElement?.closest(scope))scan(el);
 const group=doc.getElementById('slggLanguageToggle');
 if(group){group.setAttribute('aria-label',lang==='en'?'Language':'언어');for(const b of group.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.lang===lang));}
 root.dispatchEvent(new CustomEvent('slgg:languagechange',{detail:{language:lang}}));
}
function mount(){
 const host=doc.querySelector('header .header-actions');if(!host)return;
 if(!doc.getElementById('slggLanguageToggle')){
  const group=doc.createElement('div');group.id='slggLanguageToggle';group.setAttribute('role','group');group.setAttribute('data-slgg-no-translate','');
  for(const l of ['ko','en']){const b=doc.createElement('button');b.type='button';b.dataset.lang=l;b.textContent=l.toUpperCase();b.setAttribute('aria-label',l==='ko'?'한국어':'English (beta)');b.addEventListener('click',()=>setLanguage(l));group.append(b);}
  const settings=host.querySelector('#slggSettingsOpen');host.insertBefore(group,settings||null);
 }
 startObserver();setLanguage(lang);
}
root.SLGGI18n=Object.assign(api,{t,setLanguage});Object.defineProperty(api,"language",{get:()=>lang});
if(doc.readyState==='loading')doc.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})(typeof window==='undefined'?null:window);
