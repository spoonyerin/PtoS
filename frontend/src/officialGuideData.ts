// 첨부 조사 자료 「캡스톤설계프로젝트 기관별 공식 확인 가이드 DB」(2026-11-30)를 바탕으로 한 화면 안내.
// 공식 홈페이지 주소는 문자 링크의 안전 판정 목록으로 사용하지 않는다. 분석/API 계약과 무관한 프론트엔드 자료다.
export type GuideCategory = { id: string; name: string; description: string; asset: string | null; selectionLabel: string }
export type GuideOrganization = {
  id: string; categoryId: string; name: string; aliases: string[]; title: string
  advice: [string, string][]; links: { label: string; href: string; detail: string }[]
  sourceUrl: string; checkedAt: string
}

export const guideCategories: GuideCategory[] = [
  {
    "id": "bank",
    "name": "은행·카드사",
    "description": "대출 및 결제 승인 문자 확인 방법",
    "asset": "risk-impersonation.svg",
    "selectionLabel": "은행·카드사"
  },
  {
    "id": "delivery",
    "name": "택배사·우체국",
    "description": "주소 재입력·반송 문자 확인 방법",
    "asset": "guide-box.svg",
    "selectionLabel": "택배사"
  },
  {
    "id": "justice",
    "name": "경찰·검찰·사법기관",
    "description": "출석 요구·사건·법원 문서 확인 방법",
    "asset": "guide-police.svg",
    "selectionLabel": "기관"
  },
  {
    "id": "finance",
    "name": "금융감독·서민금융",
    "description": "금융지원·채무조정·신고 상담 안내",
    "asset": "guide-investigation.svg",
    "selectionLabel": "기관"
  },
  {
    "id": "public",
    "name": "통신사·정부지원금",
    "description": "요금·환급·지원금 안내 확인 방법",
    "asset": "guide-call.svg",
    "selectionLabel": "기관·통신사"
  },
  {
    "id": "other",
    "name": "기타",
    "description": "쇼핑·계정·공공요금 안내 확인 방법",
    "asset": "icon-···.svg",
    "selectionLabel": "서비스·기관"
  }
]

export const guideOrganizations: GuideOrganization[] = [
  {
    "id": "kb-bank",
    "categoryId": "bank",
    "name": "KB국민은행",
    "aliases": [
      "국민은행",
      "KB",
      "KB스타뱅킹"
    ],
    "title": "의심되는 인증서·대출 안내,\n이렇게 확인하세요",
    "advice": [
      [
        "해외 인증서 발급 안내를 받았다면",
        "먼저 KB스타뱅킹을 직접 열어 인증서와 거래내역을 확인하세요."
      ],
      [
        "앱 설치·송금 요구에 응하지 않기",
        "인증서 문제를 해결한다며 앱을 설치하거나 돈을 보내라고 하면 중단하세요."
      ],
      [
        "문자 속 번호로 바로 전화하지 않기",
        "문자에 적힌 상담 번호 대신 공식 홈페이지에서 연락처를 확인하세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "KB국민은행 공식 홈페이지",
        "href": "https://www.kbstar.com/",
        "detail": "KB스타뱅킹 또는 공식 홈페이지에서 직접 확인"
      }
    ],
    "sourceUrl": "https://obank.kbstar.com/quics?articleClass=1&articleId=111769&bbsMode=view&boardId=669&compId=b058334&page=C020722&searchCondition=title&viewPage=1",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "shinhan-bank",
    "categoryId": "bank",
    "name": "신한은행",
    "aliases": [
      "신한",
      "SOL뱅크"
    ],
    "title": "의심되는 투자·대출 안내,\n이렇게 확인하세요",
    "advice": [
      [
        "저금리·투자 권유는 앱에서 확인하기",
        "신한 SOL뱅크에서 실제 상품과 상담 내역을 확인하세요."
      ],
      [
        "문자·오픈채팅의 APK 설치하지 않기",
        "앱은 공식 앱스토어에서 설치하고 외부 설치파일은 열지 마세요."
      ],
      [
        "개인계좌 송금 요구에 주의하기",
        "투자나 대출을 이유로 여러 개인계좌에 돈을 보내라고 하면 중단하세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "신한은행 공식 홈페이지",
        "href": "https://www.shinhan.com/",
        "detail": "신한 SOL뱅크 또는 공식 홈페이지에서 상품 확인"
      }
    ],
    "sourceUrl": "https://solgit.shinhan.com/sc26090299.html",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "hana",
    "categoryId": "bank",
    "name": "하나은행",
    "aliases": [
      "KEB하나은행",
      "하나원큐"
    ],
    "title": "의심되는 본인확인·보안 문자,\n이렇게 확인하세요",
    "advice": [
      [
        "하나원큐에서 직접 확인하기",
        "앱을 직접 열어 거래와 보안 안내를 확인하세요."
      ],
      [
        "개인정보·앱 설치 요구에 주의하기",
        "기관을 사칭해 정보 입력이나 외부 앱 설치를 요구하면 중단하세요."
      ],
      [
        "특정 사업의 안내를 전체 문자에 적용하지 않기",
        "일부 지원사업의 URL 미포함 안내가 모든 하나은행 문자에 적용되는 것은 아니에요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "하나은행 공식 홈페이지",
        "href": "https://www.hanabank.com/",
        "detail": "하나원큐의 스미싱 확인 기능도 이용할 수 있어요"
      }
    ],
    "sourceUrl": "https://www.hanabank.com/cont/customer/customer04/customer0402/1526750_114300.jsp",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "woori",
    "categoryId": "bank",
    "name": "우리은행",
    "aliases": [
      "우리WON뱅킹"
    ],
    "title": "의심되는 보안 업데이트 문자,\n이렇게 확인하세요",
    "advice": [
      [
        "우리WON뱅킹을 직접 열기",
        "실제 거래와 보안 안내를 앱에서 확인하세요."
      ],
      [
        "비밀번호·보안카드 정보 알려주지 않기",
        "업데이트를 이유로 금융정보나 출처 불명 앱 설치를 요구하면 중단하세요."
      ],
      [
        "링크가 있다는 이유만으로 단정하지 않기",
        "마케팅에 동의한 고객에게 링크가 포함된 정상 안내가 올 수 있어요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "우리은행 공식 홈페이지",
        "href": "https://www.wooribank.com/",
        "detail": "www.wooribank.com"
      },
      {
        "label": "우리은행 고객센터 1588-5000",
        "href": "tel:15885000",
        "detail": "문자 속 번호 대신 공식 번호로 직접 확인하기"
      }
    ],
    "sourceUrl": "https://spot.wooribank.com/pot/Dream?ARTICLE_ID=16714&__STEP=1&withyou=BPPBC0035",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "nh",
    "categoryId": "bank",
    "name": "NH농협은행",
    "aliases": [
      "농협은행",
      "NH스마트뱅킹"
    ],
    "title": "의심되는 거래·보안 안내,\n이렇게 확인하세요",
    "advice": [
      [
        "실제 거래는 NH 공식 앱에서 확인하기",
        "거래 알림이 낯설다면 앱이나 홈페이지를 직접 열어 확인하세요."
      ],
      [
        "보안팀 사칭 첨부파일 열지 않기",
        "메일·문자의 첨부파일과 외부 링크를 통한 설치 요구에 주의하세요."
      ],
      [
        "원격제어 앱 설치하지 않기",
        "거래 확인을 이유로 휴대폰을 원격조작하게 하지 마세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "NH농협은행 공식 홈페이지",
        "href": "https://www.nhbank.com/",
        "detail": "www.nhbank.com"
      },
      {
        "label": "고객행복센터 1661-3000",
        "href": "tel:16613000",
        "detail": "문자 속 번호 대신 공식 번호로 직접 확인하기"
      }
    ],
    "sourceUrl": "https://www.nhbank.com/finance/goSubPage.do?year=2019",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "kakao-bank",
    "categoryId": "bank",
    "name": "카카오뱅크",
    "aliases": [
      "카뱅",
      "KakaoBank"
    ],
    "title": "의심되는 승인·출금 문자,\n이렇게 확인하세요",
    "advice": [
      [
        "앱에서 실제 이용내역 확인하기",
        "카카오뱅크 앱을 직접 열어 승인·출금과 고객센터 안내를 확인하세요."
      ],
      [
        "AI 스미싱 문자확인 이용하기",
        "앱 고객센터의 문자확인 기능으로 의심 안내를 확인할 수 있어요."
      ],
      [
        "원격제어·전화 유도에 주의하기",
        "대표번호처럼 보여도 링크나 원격제어 앱으로 유도하면 응하지 마세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "카카오뱅크 공식 홈페이지",
        "href": "https://www.kakaobank.com/",
        "detail": "앱 고객센터 → AI 스미싱 문자확인"
      },
      {
        "label": "카카오뱅크 고객센터 1599-3333",
        "href": "tel:15993333",
        "detail": "문자 속 번호 대신 공식 번호로 직접 확인하기"
      }
    ],
    "sourceUrl": "https://www.kakaobank.com/Corp/News/Notices/view/20048",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "shinhan-card",
    "categoryId": "bank",
    "name": "신한카드",
    "aliases": [
      "SOL Pay",
      "신한SOL페이"
    ],
    "title": "신청하지 않은 카드·결제 안내,\n이렇게 확인하세요",
    "advice": [
      [
        "SOL Pay에서 발급·이용내역 확인하기",
        "신청하지 않은 카드나 해외결제 알림은 앱에서 직접 확인하세요."
      ],
      [
        "취소를 빌미로 한 전화 유도 주의하기",
        "문자 속 번호로 연락해 앱 설치나 정보 입력을 요구하면 중단하세요."
      ],
      [
        "알림톡·SMS 자체로 단정하지 않기",
        "정상 알림톡이 SMS로 대체될 수 있으므로 실제 이용내역과 대조하세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "신한카드 공식 홈페이지",
        "href": "https://www.shinhancard.com/",
        "detail": "SOL Pay에서 카드 발급·이용내역 직접 확인"
      }
    ],
    "sourceUrl": "https://www.shinhancard.com/pconts/html/helpdesk/dataRoom/MOBFM12048/1222696_1127.html",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "samsung-card",
    "categoryId": "bank",
    "name": "삼성카드",
    "aliases": [
      "모니모"
    ],
    "title": "사용하지 않은 결제 승인 문자,\n이렇게 확인하세요",
    "advice": [
      [
        "삼성카드·모니모에서 이용내역 확인하기",
        "본인이 이용한 결제인지 앱에서 직접 확인하세요."
      ],
      [
        "취소 명목의 원격조작 거절하기",
        "전화로 앱 설치나 금융정보를 요구하면 응하지 마세요."
      ],
      [
        "피해가 의심되면 공식 신고 경로 이용하기",
        "앱의 카드관리 → 사고접수 → 보이스피싱 신고를 확인하세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "삼성카드 공식 홈페이지",
        "href": "https://www.samsungcard.com/",
        "detail": "www.samsungcard.com"
      },
      {
        "label": "삼성카드 고객센터 1588-8700",
        "href": "tel:15888700",
        "detail": "문자 속 번호 대신 공식 번호로 직접 확인하기"
      }
    ],
    "sourceUrl": "https://www.samsungcard.com/personal/customer-service/provention/accident/UHPPCC0354M1.jsp",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "hyundai-card",
    "categoryId": "bank",
    "name": "현대카드",
    "aliases": [],
    "title": "신청하지 않은 카드 배송 안내,\n이렇게 확인하세요",
    "advice": [
      [
        "현대카드 앱에서 신청내역 확인하기",
        "카드 배송기사를 자처해도 앱에서 발급·배송 내역을 먼저 확인하세요."
      ],
      [
        "원격처리 요구 거절하기",
        "배송 확인을 이유로 앱 설치나 휴대폰 원격조작을 허용하지 마세요."
      ],
      [
        "금융정보 알려주지 않기",
        "신청하지 않은 카드를 취소한다며 비밀번호 등 금융정보를 요구하면 중단하세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "현대카드 공식 홈페이지",
        "href": "https://www.hyundaicard.com/",
        "detail": "www.hyundaicard.com"
      },
      {
        "label": "현대카드 고객센터 1577-6000",
        "href": "tel:15776000",
        "detail": "문자 속 번호 대신 공식 번호로 직접 확인하기"
      }
    ],
    "sourceUrl": "https://gwww.hyundaicard.com/cpb/gs/CPBGS2011_01.hc",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "kb-card",
    "categoryId": "bank",
    "name": "KB국민카드",
    "aliases": [
      "국민카드",
      "KB카드",
      "KB Pay"
    ],
    "title": "의심되는 카드 발급·승인 문자,\n이렇게 확인하세요",
    "advice": [
      [
        "KB Pay에서 발급·승인내역 확인하기",
        "본인이 신청하거나 결제한 내역인지 먼저 확인하세요."
      ],
      [
        "가짜 카드사 번호로 연락하지 않기",
        "배송기사가 알려준 다른 상담 번호 대신 공식 경로로 확인하세요."
      ],
      [
        "개인정보·송금 요구에 응하지 않기",
        "발급 취소를 이유로 금융정보나 돈을 요구하면 중단하세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "KB국민카드 공식 홈페이지",
        "href": "https://card.kbcard.com/",
        "detail": "card.kbcard.com"
      },
      {
        "label": "KB국민카드 고객센터 1588-1688",
        "href": "tel:15881688",
        "detail": "문자 속 번호 대신 공식 번호로 직접 확인하기"
      }
    ],
    "sourceUrl": "https://card.kbcard.com/SVC/DVIEW/HSFM0002",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "epost",
    "categoryId": "delivery",
    "name": "우체국 택배",
    "aliases": [
      "우체국소포",
      "ePOST"
    ],
    "title": "의심되는 배송 문자,\n이렇게 확인하세요",
    "advice": [
      [
        "주소 오류·반송 안내는 직접 조회하기",
        "인터넷우체국에서 운송장 번호와 실제 배송 상태를 확인하세요."
      ],
      [
        "재배송비·개인정보 요구에 주의하기",
        "주소 오류를 이유로 돈을 내거나 정보를 다시 입력하라고 하면 먼저 확인하세요."
      ],
      [
        "출처 불명 앱·APK 설치하지 않기",
        "배송 조회를 위해 문자로 받은 설치파일을 열지 마세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "인터넷우체국 배송조회",
        "href": "https://trace.epost.go.kr/xtts/tt/epost/mobile/Trace.jsp",
        "detail": "운송장 번호로 실제 배송 상태 확인"
      },
      {
        "label": "우편고객센터 1588-1300",
        "href": "tel:15881300",
        "detail": "문자 속 번호 대신 공식 번호로 직접 확인하기"
      }
    ],
    "sourceUrl": "https://trace.epost.go.kr/xtts/tt/epost/mobile/Trace.jsp",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "cj",
    "categoryId": "delivery",
    "name": "CJ대한통운",
    "aliases": [
      "CJ",
      "대한통운"
    ],
    "title": "의심되는 배송·반품 문자,\n이렇게 확인하세요",
    "advice": [
      [
        "공식 배송조회에서 운송장 확인하기",
        "CJ대한통운 앱이나 홈페이지의 조회/예약 → 배송조회에서 확인하세요."
      ],
      [
        "주소 확인 명목의 정보 입력 주의하기",
        "주소 확인·배송조회를 빌미로 외부 페이지에 개인정보를 입력하지 마세요."
      ],
      [
        "앱은 공식 앱스토어에서 설치하기",
        "과거 앱 안내 링크를 현재 모든 문자에 적용할 수는 없어요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "CJ대한통운 공식 홈페이지",
        "href": "https://www.cjlogistics.com/",
        "detail": "조회/예약 → 배송조회"
      },
      {
        "label": "CJ대한통운 고객센터 1588-1255",
        "href": "tel:15881255",
        "detail": "문자 속 번호 대신 공식 번호로 직접 확인하기"
      }
    ],
    "sourceUrl": "https://www.cjlogistic.com/ko/support/faq?searchFaqSubCd=D002001",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "hanjin",
    "categoryId": "delivery",
    "name": "한진택배",
    "aliases": [
      "한진",
      "Hanjin"
    ],
    "title": "의심되는 배송 실패·주소 안내,\n이렇게 확인하세요",
    "advice": [
      [
        "공식 홈페이지에서 배송 확인하기",
        "배송 실패나 주소 오류 안내는 운송장 번호로 직접 조회하세요."
      ],
      [
        "외부 결제·개인정보 요구 주의하기",
        "주소 수정 명목으로 결제나 개인정보 입력을 요구하면 먼저 확인하세요."
      ],
      [
        "직접 신청한 ARS 문자와 구분하기",
        "고객이 먼저 전화해 시각 ARS를 선택하면 URL 문자를 받을 수 있어요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "한진택배 공식 홈페이지",
        "href": "https://www.hanjin.com/",
        "detail": "공식 배송조회에서 직접 확인"
      },
      {
        "label": "한진택배 고객센터 1588-0011",
        "href": "tel:15880011",
        "detail": "문자 속 번호 대신 공식 번호로 직접 확인하기"
      }
    ],
    "sourceUrl": "https://hanjin.com/kor/CMS/Contents/Contents.do?mCode=MN062",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "lotte",
    "categoryId": "delivery",
    "name": "롯데택배",
    "aliases": [
      "롯데글로벌로지스"
    ],
    "title": "의심되는 배송·분실보상 문자,\n이렇게 확인하세요",
    "advice": [
      [
        "이름·주소·운송장 확인은 공식 경로로 하기",
        "롯데글로벌로지스 배송조회에서 실제 내역을 확인하세요."
      ],
      [
        "분실보상 명목의 사칭 링크 주의하기",
        "외부 페이지에서 개인정보나 결제를 요구하면 먼저 고객센터에 확인하세요."
      ],
      [
        "정상 배송 안내에도 링크가 올 수 있어요",
        "배송예정·배송출발 안내에 배송정보·위탁장소 선택 링크가 포함될 수 있어요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "롯데글로벌로지스 공식 홈페이지",
        "href": "https://www.lotteglogis.com/",
        "detail": "www.lotteglogis.com"
      },
      {
        "label": "롯데택배 고객센터 1588-2121",
        "href": "tel:15882121",
        "detail": "문자 속 번호 대신 공식 번호로 직접 확인하기"
      }
    ],
    "sourceUrl": "https://www.lotteglogis.com/mobile/customs/notice/view?no=PN2025052927670",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "logen",
    "categoryId": "delivery",
    "name": "로젠택배",
    "aliases": [
      "로젠",
      "Logen"
    ],
    "title": "의심되는 배송조회·예약 문자,\n이렇게 확인하세요",
    "advice": [
      [
        "로젠 공식 사이트에서 운송장 조회하기",
        "문자 링크 대신 공식 홈페이지를 직접 열어 확인하세요."
      ],
      [
        "로젠을 사칭한 APK 설치하지 않기",
        "배송조회 안내라도 출처 불명의 설치파일은 열지 마세요."
      ],
      [
        "앱은 공식 앱스토어에서 설치하기",
        "Google Play나 App Store에서 공식 앱인지 확인하고 설치하세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "로젠택배 공식 홈페이지",
        "href": "https://www.ilogen.com/",
        "detail": "운송장 번호로 배송조회"
      }
    ],
    "sourceUrl": "https://www.ilogen.com/m/customer/notice/1621",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "cu",
    "categoryId": "delivery",
    "name": "CU 편의점택배",
    "aliases": [
      "CU POST",
      "CU알뜰택배"
    ],
    "title": "의심되는 택배 도착·QR 안내,\n이렇게 확인하세요",
    "advice": [
      [
        "CU POST에서 배송·QR 확인하기",
        "앱이나 홈페이지에서 배송조회와 QR 재발송을 직접 진행하세요."
      ],
      [
        "보관기한을 빌미로 한 외부 결제 주의하기",
        "도착·보관기한 안내로 외부 결제를 요구하면 실제 내역부터 확인하세요."
      ],
      [
        "외부 로그인 요구에 응하지 않기",
        "QR 재발송 안내의 낯선 로그인 페이지에 정보를 입력하지 마세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "CU POST 공식 홈페이지",
        "href": "https://www.cupost.co.kr/",
        "detail": "배송조회·QR 재발송 직접 확인"
      }
    ],
    "sourceUrl": "https://www.cupost.co.kr/postbox/main.cupost",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "gs",
    "categoryId": "delivery",
    "name": "GS 편의점택배",
    "aliases": [
      "GS25 편의점택배",
      "GS Postbox",
      "반값택배"
    ],
    "title": "의심되는 반값택배·QR 안내,\n이렇게 확인하세요",
    "advice": [
      [
        "GS Postbox에서 도착·QR 확인하기",
        "앱이나 공식 홈페이지에서 실제 배송 상태와 QR을 확인하세요."
      ],
      [
        "가짜 결제·로그인 페이지 주의하기",
        "반값택배 도착을 빌미로 외부 로그인이나 결제를 요구하면 중단하세요."
      ],
      [
        "정상 알림톡과 QR 서비스도 있어요",
        "알림 자체로 단정하지 말고 공식 서비스의 내 배송내역과 비교하세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "GS Postbox 공식 홈페이지",
        "href": "https://www.cvsnet.co.kr/",
        "detail": "배송조회·QR 재발송 직접 확인"
      }
    ],
    "sourceUrl": "https://www.cvsnet.co.kr/customer-center/communityid/inquiry/list.do",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "kd",
    "categoryId": "delivery",
    "name": "경동택배",
    "aliases": [
      "경동화물",
      "KD Express"
    ],
    "title": "의심되는 화물 도착·보관료 안내,\n이렇게 확인하세요",
    "advice": [
      [
        "공식 배송조회에서 운송장 확인하기",
        "경동택배 홈페이지에서 실제 화물 도착 여부를 확인하세요."
      ],
      [
        "개인계좌 보관료 송금 요구 주의하기",
        "화물 도착을 이유로 개인계좌 송금을 요구하면 공식 영업소에 확인하세요."
      ],
      [
        "공식 영업소 연락처로 확인하기",
        "문자 속 담당자 대신 홈페이지에 안내된 영업소를 찾아 문의하세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "경동택배 공식 홈페이지",
        "href": "https://kdexp.com/",
        "detail": "배송조회·공식 영업소 연락처 확인"
      }
    ],
    "sourceUrl": "https://kdexp.com/cs/faq.do",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "police",
    "categoryId": "justice",
    "name": "경찰청",
    "aliases": [
      "경찰",
      "대한민국 경찰청"
    ],
    "title": "의심되는 수사·출석 요구,\n이렇게 확인하세요",
    "advice": [
      [
        "계좌 안전조치 명목의 송금 거절하기",
        "범죄 연루를 주장하며 안전계좌로 돈을 옮기라는 요구에 응하지 마세요."
      ],
      [
        "앱 설치·비밀번호 요구 거절하기",
        "수사 확인을 이유로 앱 설치나 계좌 비밀번호를 요구하면 중단하세요."
      ],
      [
        "관할기관에 별도로 확인하기",
        "상대가 알려준 번호 대신 공식 홈페이지에서 관할기관 연락처를 찾으세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "경찰청 공식 홈페이지",
        "href": "https://www.police.go.kr/",
        "detail": "관할기관·공식 연락처 확인"
      },
      {
        "label": "피해·긴급 신고 112",
        "href": "tel:112",
        "detail": "문자 속 번호 대신 공식 번호로 직접 확인하기"
      }
    ],
    "sourceUrl": "https://www.police.go.kr/user/bbs/BD_selectBbs.do?q_bbsCode=1007&q_bbscttSn=20260520094732676",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "investigation",
    "categoryId": "justice",
    "name": "국가수사본부",
    "aliases": [
      "국수본"
    ],
    "title": "의심되는 수사관·특별수사팀 연락,\n이렇게 확인하세요",
    "advice": [
      [
        "가짜 공문·사건번호만 믿지 않기",
        "문서나 사건번호를 보여줘도 실제 부서와 담당자를 별도로 확인하세요."
      ],
      [
        "안전계좌 송금·메신저 이동 거절하기",
        "수사를 이유로 돈을 옮기거나 외부 메신저로 이동하라는 요구에 응하지 마세요."
      ],
      [
        "경찰청 공식 조직·연락처로 확인하기",
        "상대가 준 연락처 대신 공식 홈페이지에서 확인하세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "경찰청 공식 홈페이지",
        "href": "https://www.police.go.kr/",
        "detail": "국가수사본부 조직·연락처 확인"
      },
      {
        "label": "피해·긴급 신고 112",
        "href": "tel:112",
        "detail": "문자 속 번호 대신 공식 번호로 직접 확인하기"
      }
    ],
    "sourceUrl": "https://www.police.go.kr/user/bbs/BD_selectBbs.do?q_bbsCode=1007&q_bbscttSn=20260520094732676",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "police-civil",
    "categoryId": "justice",
    "name": "경찰민원24",
    "aliases": [
      "경찰민원포털"
    ],
    "title": "의심되는 경찰 민원·소명 안내,\n이렇게 확인하세요",
    "advice": [
      [
        "경찰민원24에서 민원내역 확인하기",
        "공식 사이트를 직접 열어 실제로 신청한 민원인지 확인하세요."
      ],
      [
        "출석·소명 명목의 가짜 로그인 주의하기",
        "문자로 받은 로그인 페이지에 인증정보를 입력하지 마세요."
      ],
      [
        "신청하지 않은 민원은 별도 확인하기",
        "낯선 민원이나 증명서 발급 안내라면 관할기관에 문의하세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "경찰민원24",
        "href": "https://minwon24.police.go.kr/",
        "detail": "신청한 민원·증명 내역 직접 확인"
      }
    ],
    "sourceUrl": "https://minwon24.police.go.kr/",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "efine",
    "categoryId": "justice",
    "name": "교통민원24",
    "aliases": [
      "이파인",
      "eFINE"
    ],
    "title": "의심되는 과태료·범칙금 안내,\n이렇게 확인하세요",
    "advice": [
      [
        "이파인에서 미납 내역 직접 조회하기",
        "교통민원24 웹이나 공식 앱에서 실제 단속·미납 내역을 확인하세요."
      ],
      [
        "가짜 결제·앱 설치 요구 주의하기",
        "교통법규 위반을 이유로 낯선 결제창이나 APK로 유도하면 중단하세요."
      ],
      [
        "정상 전자고지와 구분하기",
        "공식 모바일 전자고지나 동의한 국민비서 알림도 있으니 실제 내역과 대조하세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "교통민원24 이파인",
        "href": "https://www.efine.go.kr/",
        "detail": "과태료·범칙금 직접 조회"
      }
    ],
    "sourceUrl": "https://www.efine.go.kr/notification/notice/notificationNoticeDetail.do%3Bjsessionid%3DmEDrKri7opRpuzkHEny2weXSJzHwvald78xUFUfvFFuL3sbklOiO%21-1925416705%21-1207627926?cond_search=&mid=0000022349&pageIndex=1",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "prosecution",
    "categoryId": "justice",
    "name": "대검찰청",
    "aliases": [
      "대검",
      "공소청"
    ],
    "title": "의심되는 검사·수사관 연락,\n이렇게 확인하세요",
    "advice": [
      [
        "구속 협박·안전계좌 요구에 응하지 않기",
        "사건을 무마한다며 돈을 옮기거나 앱을 설치하라는 요구를 거절하세요."
      ],
      [
        "공식 조직과 담당자 직접 확인하기",
        "공문이나 직함만 믿지 말고 공식 사이트에서 기관 연락처를 확인하세요."
      ],
      [
        "기관명만으로 진위를 단정하지 않기",
        "문서에 적힌 기관명과 실제 사건·담당기관을 공식 경로에서 대조하세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "검찰 관련 공식 홈페이지",
        "href": "https://www.spo.go.kr/",
        "detail": "공식 조직·기관 연락처 확인"
      },
      {
        "label": "검찰 민원 상담 1301",
        "href": "tel:1301",
        "detail": "문자 속 번호 대신 공식 번호로 직접 확인하기"
      }
    ],
    "sourceUrl": "https://www.spo.go.kr/site/spo/06/10602010100002018100812.jsp",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "seoul-prosecution",
    "categoryId": "justice",
    "name": "서울중앙지방검찰청",
    "aliases": [
      "서울중앙지검",
      "서울중앙지방공소청"
    ],
    "title": "의심되는 사건번호·공문 안내,\n이렇게 확인하세요",
    "advice": [
      [
        "검사·수사관 사칭 연락에 주의하기",
        "가짜 사건번호나 공문을 보여줘도 담당기관에 직접 확인하세요."
      ],
      [
        "안전계좌 송금 요구 거절하기",
        "사건 확인을 이유로 돈을 보내거나 계좌정보를 알려주지 마세요."
      ],
      [
        "문서의 기관·담당자 별도 확인하기",
        "상대가 알려준 번호 대신 공식 사이트의 연락처를 이용하세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "서울중앙 기관 공식 홈페이지",
        "href": "https://www.spo.go.kr/site/seoul/main.do",
        "detail": "기관 조직·민원 연락처 확인"
      },
      {
        "label": "검찰 민원 상담 1301",
        "href": "tel:1301",
        "detail": "문자 속 번호 대신 공식 번호로 직접 확인하기"
      }
    ],
    "sourceUrl": "https://spo.go.kr/site/seoul/05/10502000000002018102506.jsp",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "kics",
    "categoryId": "justice",
    "name": "형사사법포털",
    "aliases": [
      "KICS"
    ],
    "title": "의심되는 사건조회·벌금 안내,\n이렇게 확인하세요",
    "advice": [
      [
        "KICS에서 사건·민원 직접 조회하기",
        "형사사법포털을 직접 열어 본인의 사건과 민원을 확인하세요."
      ],
      [
        "벌금 명목의 가짜 로그인 주의하기",
        "문자 속 KICS 사칭 페이지에 인증정보를 입력하지 마세요."
      ],
      [
        "사건조회를 위한 외부 앱 설치 거절하기",
        "안내받은 설치파일 대신 공식 서비스를 직접 이용하세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "형사사법포털 KICS",
        "href": "https://www.kics.go.kr/",
        "detail": "사건조회·민원 직접 확인"
      }
    ],
    "sourceUrl": "https://kics.go.kr/notify/notify.html",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "court",
    "categoryId": "justice",
    "name": "대한민국 법원 전자소송",
    "aliases": [
      "전자소송포털",
      "ECFS"
    ],
    "title": "의심되는 소송·문서 등재 안내,\n이렇게 확인하세요",
    "advice": [
      [
        "전자소송포털에서 사건 문서 확인하기",
        "공식 포털을 직접 열어 실제 사건과 등재된 문서를 확인하세요."
      ],
      [
        "지급명령 명목의 가짜 결제 주의하기",
        "문자 링크에서 로그인·결제를 요구하면 포털에서 먼저 확인하세요."
      ],
      [
        "정상 문서 등재 알림도 있어요",
        "전자소송 동의자에게 이메일이나 SMS로 문서 등재 사실을 알릴 수 있어요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "대한민국 법원 전자소송포털",
        "href": "https://ecfs.scourt.go.kr/",
        "detail": "실제 사건·문서 등재 내역 직접 확인"
      }
    ],
    "sourceUrl": "https://ecfs.scourt.go.kr/psp/index.on?m=PSPA13M02&s=PSPA0VM01&searchWord=%EC%9E%84%EC%B0%A8%EA%B6%8C",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "fss",
    "categoryId": "finance",
    "name": "금융감독원",
    "aliases": [
      "금감원",
      "FSS",
      "1332"
    ],
    "title": "의심되는 계좌 안전조치 연락,\n이렇게 확인하세요",
    "advice": [
      [
        "안전계좌·현금 전달 요구 거절하기",
        "범죄 연루를 이유로 송금·현금 전달·앱 설치를 요구하면 응하지 마세요."
      ],
      [
        "다른 기기에서 다시 확인하기",
        "악성 앱이 통화를 가로챌 수 있어 다른 전화로 공식 번호에 확인하세요."
      ],
      [
        "공식 상담 경로 이용하기",
        "금융민원·불법사금융·피싱 상담은 공식 홈페이지나 1332를 이용하세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "금융감독원 공식 홈페이지",
        "href": "https://www.fss.or.kr/",
        "detail": "www.fss.or.kr"
      },
      {
        "label": "금융감독원 상담 1332",
        "href": "tel:1332",
        "detail": "문자 속 번호 대신 공식 번호로 직접 확인하기"
      }
    ],
    "sourceUrl": "https://www.fss.or.kr/",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "fsc",
    "categoryId": "finance",
    "name": "금융위원회",
    "aliases": [
      "금융위",
      "FSC"
    ],
    "title": "의심되는 정부 금융지원 안내,\n이렇게 확인하세요",
    "advice": [
      [
        "공식 보도자료에서 정책 확인하기",
        "실제로 발표된 지원사업인지 금융위원회 홈페이지에서 검색하세요."
      ],
      [
        "보상·저금리 대환 선입금 요구 거절하기",
        "개인정보 유출 보상이나 지원금을 빌미로 돈을 먼저 요구하면 중단하세요."
      ],
      [
        "사업별 안내 조건을 구분하기",
        "특정 사업의 URL 미포함 안내를 모든 금융위원회 문자에 적용하지 마세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "금융위원회 공식 홈페이지",
        "href": "https://www.fsc.go.kr/",
        "detail": "보도자료에서 해당 정책·지원사업 검색"
      }
    ],
    "sourceUrl": "https://www.fsc.go.kr/po010102/85338",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "kinfa",
    "categoryId": "finance",
    "name": "서민금융진흥원",
    "aliases": [
      "서금원",
      "KINFA",
      "1397"
    ],
    "title": "의심되는 정부지원 대출 권유,\n이렇게 확인하세요",
    "advice": [
      [
        "앱의 사칭문자 진위확인 이용하기",
        "서민금융진흥원 앱의 확인 기능이나 1397에서 직접 확인하세요."
      ],
      [
        "수수료·보증료 개인계좌 송금 거절하기",
        "저금리 대환을 약속하며 돈을 먼저 요구하면 응하지 마세요."
      ],
      [
        "광고성 대출 권유와 제도 안내 구분하기",
        "진흥원은 금융상품 광고성 전화·문자·SNS를 하지 않는다고 안내해요. 단순 제도 안내는 별개예요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "서민금융진흥원 공식 홈페이지",
        "href": "https://www.kinfa.or.kr/",
        "detail": "앱 → 서금원 사칭문자 진위확인"
      },
      {
        "label": "서민금융 상담 1397",
        "href": "tel:1397",
        "detail": "문자 속 번호 대신 공식 번호로 직접 확인하기"
      }
    ],
    "sourceUrl": "https://www.kinfa.or.kr/cyber/customerServiceCenter/customerDeclareCenterPrecautions.do",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "ccrs",
    "categoryId": "finance",
    "name": "신용회복위원회",
    "aliases": [
      "신복위",
      "CCRS"
    ],
    "title": "의심되는 채무조정·상환 요구,\n이렇게 확인하세요",
    "advice": [
      [
        "공식 상담으로 채무조정 확인하기",
        "신용회복위원회 홈페이지나 공식 상담번호로 내 상담내역을 확인하세요."
      ],
      [
        "선입금·수수료 요구 거절하기",
        "채무조정이나 개인회생을 빌미로 돈을 먼저 보내라고 하면 중단하세요."
      ],
      [
        "기존 대출 즉시 상환 요구 주의하기",
        "상대가 알려준 계좌로 상환하기 전에 공식 경로에서 절차를 확인하세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "신용회복위원회 공식 홈페이지",
        "href": "https://www.ccrs.or.kr/",
        "detail": "www.ccrs.or.kr"
      },
      {
        "label": "신용회복위원회 상담 1600-5500",
        "href": "tel:16005500",
        "detail": "문자 속 번호 대신 공식 번호로 직접 확인하기"
      }
    ],
    "sourceUrl": "https://fsc.go.kr/no010101/87702?curPage=1&srchBeginDt=&srchCtgry=&srchEndDt=%2F1000&srchKey=all&srchText=",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "kdic",
    "categoryId": "finance",
    "name": "예금보험공사",
    "aliases": [
      "예보",
      "KDIC"
    ],
    "title": "의심되는 예금보험금·환급 안내,\n이렇게 확인하세요",
    "advice": [
      [
        "공식 홈페이지에서 신청내역 확인하기",
        "예금보호·착오송금 반환 제도와 본인 신청내역을 직접 확인하세요."
      ],
      [
        "선납 수수료 요구 주의하기",
        "환급금을 받으려면 먼저 돈을 보내야 한다는 요구에 응하지 마세요."
      ],
      [
        "비밀번호·OTP 알려주지 않기",
        "환급 확인을 이유로 인증정보를 전달하지 마세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "예금보험공사 공식 홈페이지",
        "href": "https://www.kdic.or.kr/",
        "detail": "제도·신청내역 직접 확인"
      }
    ],
    "sourceUrl": "https://www.kdic.or.kr/cm/prvcPrcsHstry/IdvpnInfoPrcsLaw15.do",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "kamco",
    "categoryId": "finance",
    "name": "한국자산관리공사",
    "aliases": [
      "캠코",
      "KAMCO"
    ],
    "title": "의심되는 기금·채무지원 안내,\n이렇게 확인하세요",
    "advice": [
      [
        "새출발기금·새도약기금 공식 경로 확인하기",
        "캠코 홈페이지에서 해당 사업과 실제 신청내역을 확인하세요."
      ],
      [
        "심사비·보증료 선입금 거절하기",
        "기금 지원을 약속하며 돈을 먼저 요구하면 중단하세요."
      ],
      [
        "문자·앱을 통한 대출 모집 주의하기",
        "캠코는 대출중개업자나 스마트폰 앱·음성메시지·문자로 대출 모집을 하지 않는다고 안내해요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "캠코 공식 홈페이지",
        "href": "https://www.kamco.or.kr/",
        "detail": "www.kamco.or.kr"
      },
      {
        "label": "새출발기금 공식 홈페이지",
        "href": "https://www.newstartfund.or.kr/",
        "detail": "www.newstartfund.or.kr"
      },
      {
        "label": "새도약기금 공식 홈페이지",
        "href": "https://www.newleap.or.kr/",
        "detail": "www.newleap.or.kr"
      },
      {
        "label": "캠코 고객지원센터 1588-3570",
        "href": "tel:15883570",
        "detail": "문자 속 번호 대신 공식 번호로 직접 확인하기"
      }
    ],
    "sourceUrl": "https://www.kamco.or.kr/portal/bbs/view.do?bIdx=8994&mId=0701010000&ptIdx=380",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "kodit",
    "categoryId": "finance",
    "name": "신용보증기금",
    "aliases": [
      "신보",
      "KODIT"
    ],
    "title": "의심되는 보증·정책자금 안내,\n이렇게 확인하세요",
    "advice": [
      [
        "공식 홈페이지에서 보증 내역 확인하기",
        "기업지원이나 신용보증 승인 안내가 실제인지 직접 확인하세요."
      ],
      [
        "정책자금 연결 수수료 주의하기",
        "보증 승인을 약속하며 수수료를 요구하면 먼저 공식 상담을 받으세요."
      ],
      [
        "개인계좌 송금 요구 거절하기",
        "담당자를 자처해도 공식 절차를 확인하기 전에는 돈을 보내지 마세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "신용보증기금 공식 홈페이지",
        "href": "https://www.kodit.co.kr/",
        "detail": "www.kodit.co.kr"
      },
      {
        "label": "신용보증기금 고객센터 1588-6565",
        "href": "tel:15886565",
        "detail": "문자 속 번호 대신 공식 번호로 직접 확인하기"
      }
    ],
    "sourceUrl": "https://www.kodit.co.kr/kodit/cm/cntnts/cntntsView.do?cntntsId=11042&mi=2444",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "kftc",
    "categoryId": "finance",
    "name": "금융결제원",
    "aliases": [
      "KFTC"
    ],
    "title": "의심되는 인증서·계좌통합 안내,\n이렇게 확인하세요",
    "advice": [
      [
        "공식 서비스에서 인증서 상태 확인하기",
        "금융결제원 홈페이지에서 해당 서비스로 직접 접속하세요."
      ],
      [
        "가짜 인증 페이지 주의하기",
        "인증서 만료를 빌미로 문자 속 페이지에 로그인하지 마세요."
      ],
      [
        "OTP·인증정보 알려주지 않기",
        "계좌통합조회 명목으로 인증정보를 요구하면 중단하세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "금융결제원 공식 홈페이지",
        "href": "https://www.kftc.or.kr/",
        "detail": "www.kftc.or.kr"
      },
      {
        "label": "금융결제원 고객센터 1577-5500",
        "href": "tel:15775500",
        "detail": "문자 속 번호 대신 공식 번호로 직접 확인하기"
      }
    ],
    "sourceUrl": "https://callcenter.kftc.or.kr/pop_ivr.html",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "skt",
    "categoryId": "public",
    "name": "SK텔레콤",
    "aliases": [
      "SKT",
      "T world",
      "티월드"
    ],
    "title": "의심되는 요금·유심 안내,\n이렇게 확인하세요",
    "advice": [
      [
        "T world에서 요금·이용내역 확인하기",
        "미납이나 소액결제가 실제로 있는지 앱에서 확인하세요."
      ],
      [
        "유심 교체 명목의 설치파일 주의하기",
        "문자 링크로 받은 앱을 설치하지 마세요."
      ],
      [
        "공식 고객센터로 직접 문의하기",
        "휴대폰 114 또는 공식 홈페이지에서 연락처를 확인하세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "T world 공식 홈페이지",
        "href": "https://www.tworld.co.kr/",
        "detail": "www.tworld.co.kr"
      },
      {
        "label": "SK텔레콤 고객센터 1599-0011",
        "href": "tel:15990011",
        "detail": "문자 속 번호 대신 공식 번호로 직접 확인하기"
      },
      {
        "label": "휴대폰 고객센터 114",
        "href": "tel:114",
        "detail": "문자 속 번호 대신 공식 번호로 직접 확인하기"
      }
    ],
    "sourceUrl": "https://m.tworld.co.kr/customer/faq/do-like-this?id=B00049",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "kt",
    "categoryId": "public",
    "name": "KT",
    "aliases": [
      "케이티",
      "My KT"
    ],
    "title": "의심되는 환급·요금·유심 안내,\n이렇게 확인하세요",
    "advice": [
      [
        "My KT에서 실제 내역 확인하기",
        "환급·미납·유심 문제는 앱이나 공식 홈페이지에서 확인하세요."
      ],
      [
        "원격 앱 설치 요구 거절하기",
        "문자 안내를 따라 원격제어 앱을 설치하지 마세요."
      ],
      [
        "스미싱 예방 서비스 확인하기",
        "KT 공식 고객지원에서 스미싱 예방 기능과 이용방법을 확인할 수 있어요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "KT 공식 홈페이지",
        "href": "https://www.kt.com/",
        "detail": "My KT에서 요금·환급 내역 직접 확인"
      }
    ],
    "sourceUrl": "https://help.kt.com/servicetip/ServiceTipInfo.do?idx=1022",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "lgu",
    "categoryId": "public",
    "name": "LG유플러스",
    "aliases": [
      "LG U+",
      "U+one"
    ],
    "title": "의심되는 유심 교체·보상 안내,\n이렇게 확인하세요",
    "advice": [
      [
        "U+one에서 안내 직접 확인하기",
        "공식 앱이나 홈페이지에서 유심·요금 내역을 확인하세요."
      ],
      [
        "외부 URL의 개인정보 요구 주의하기",
        "유심 교체나 보상을 이유로 정보 입력을 요구하면 먼저 확인하세요."
      ],
      [
        "유심 캠페인 안내를 구분하기",
        "특정 유심 업데이트의 URL 미포함 안내가 모든 문자에 적용되는 것은 아니에요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "LG유플러스 공식 홈페이지",
        "href": "https://www.lguplus.com/",
        "detail": "www.lguplus.com"
      },
      {
        "label": "휴대폰 고객센터 114",
        "href": "tel:114",
        "detail": "문자 속 번호 대신 공식 번호로 직접 확인하기"
      }
    ],
    "sourceUrl": "https://news.lguplus.com/?p=21584",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "pass",
    "categoryId": "public",
    "name": "PASS",
    "aliases": [
      "패스",
      "통신3사 PASS"
    ],
    "title": "의심되는 인증 만료·재인증 안내,\n이렇게 확인하세요",
    "advice": [
      [
        "설치된 PASS 앱을 직접 열기",
        "본인인증·전자서명 요청이 실제로 있는지 앱에서 확인하세요."
      ],
      [
        "가짜 재인증 페이지 주의하기",
        "인증 만료를 이유로 문자 링크에서 로그인하지 마세요."
      ],
      [
        "인증번호 전달·APK 설치 거절하기",
        "다른 사람에게 인증번호를 알려주거나 설치파일을 열지 마세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "PASS 공식 안내",
        "href": "https://www.passauth.co.kr/",
        "detail": "설치된 PASS 앱에서 인증요청 내역 확인"
      }
    ],
    "sourceUrl": "https://www.passauth.co.kr/question",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "gov24",
    "categoryId": "public",
    "name": "정부24",
    "aliases": [
      "Gov24",
      "민원24",
      "보조금24"
    ],
    "title": "신청하지 않은 민원·지원금 안내,\n이렇게 확인하세요",
    "advice": [
      [
        "MyGOV에서 신청내역 확인하기",
        "정부24 → MyGOV → 나의 서비스 → 서비스 신청내역에서 신청번호와 내용을 대조하세요."
      ],
      [
        "신청하지 않은 안내는 특히 주의하기",
        "내가 신청한 민원인지 먼저 확인하고 낯선 첨부파일은 열지 마세요."
      ],
      [
        "정부24 사칭 앱 설치 거절하기",
        "민원 확인을 빌미로 외부 앱이나 APK 설치를 요구하면 중단하세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "정부24 서비스 신청내역 확인",
        "href": "https://www.gov.kr/",
        "detail": "MyGOV → 나의 서비스 → 서비스 신청내역"
      }
    ],
    "sourceUrl": "https://www.gov.kr/portal/ntcItm/94286",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "bokjiro",
    "categoryId": "public",
    "name": "복지로",
    "aliases": [
      "맞춤형급여안내",
      "Bokjiro"
    ],
    "title": "의심되는 복지·지원금 안내,\n이렇게 확인하세요",
    "advice": [
      [
        "복지로에서 신청내역 확인하기",
        "앱이나 홈페이지에서 실제로 신청한 복지·지원금인지 확인하세요."
      ],
      [
        "신청하지 않은 지원금 링크 주의하기",
        "지원금 수령을 이유로 개인정보나 프로그램 설치를 요구하면 중단하세요."
      ],
      [
        "동의한 문자 알림과 구분하기",
        "맞춤형급여 등 이용자가 선택한 기능에는 정상 SMS가 사용될 수 있어요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "복지로 공식 홈페이지",
        "href": "https://www.bokjiro.go.kr/",
        "detail": "복지 신청·맞춤형급여 내역 직접 확인"
      }
    ],
    "sourceUrl": "https://www.bokjiro.go.kr/ssis-tbu/cms/pc/news/news/5935851.html",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "nhis",
    "categoryId": "public",
    "name": "국민건강보험공단",
    "aliases": [
      "건보공단",
      "NHIS"
    ],
    "title": "의심되는 보험료·환급금 안내,\n이렇게 확인하세요",
    "advice": [
      [
        "The 건강보험에서 내역 직접 확인하기",
        "공식 앱이나 홈페이지에서 미납·환급 여부를 확인하세요."
      ],
      [
        "환급금 신청 링크에 주의하기",
        "공단은 환급금 신청을 URL 포함 SMS나 개인 이메일로 유도하지 않는다고 안내한 바 있어요."
      ],
      [
        "건강검진·보험료 사칭 페이지 주의하기",
        "민감한 정보를 입력하거나 앱을 설치하기 전에 공식 고객센터에 확인하세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "국민건강보험공단 공식 홈페이지",
        "href": "https://www.nhis.or.kr/",
        "detail": "www.nhis.or.kr"
      },
      {
        "label": "국민건강보험공단 고객센터 1577-1000",
        "href": "tel:15771000",
        "detail": "문자 속 번호 대신 공식 번호로 직접 확인하기"
      }
    ],
    "sourceUrl": "https://www.nhis.or.kr/cms/popup/popup.do?popupKey=%2Fnhis%2F_popup%2Fpopup_QQloZBCORLbqRVJ",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "nps",
    "categoryId": "public",
    "name": "국민연금공단",
    "aliases": [
      "국민연금",
      "NPS",
      "1355"
    ],
    "title": "의심되는 연금 추가지급 안내,\n이렇게 확인하세요",
    "advice": [
      [
        "내 곁에 국민연금에서 내역 확인하기",
        "공식 앱이나 홈페이지에서 수급·납부·자격 내역을 확인하세요."
      ],
      [
        "추가지급 명목의 송금 요구 거절하기",
        "공단은 연금수급자에게 돈을 보내달라고 요구하지 않는다고 안내해요."
      ],
      [
        "계좌·인증서 비밀번호 알려주지 않기",
        "연금 확인을 위해 비밀번호를 요구하면 응하지 마세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "국민연금공단 공식 홈페이지",
        "href": "https://www.nps.or.kr/",
        "detail": "www.nps.or.kr"
      },
      {
        "label": "국민연금 상담 1355",
        "href": "tel:1355",
        "detail": "문자 속 번호 대신 공식 번호로 직접 확인하기"
      }
    ],
    "sourceUrl": "https://www.nps.or.kr/pnsgdnc/newgdnc/getOHAE0001M1.do?menuId=MN24000897&pstId=ZZ202600000000001052",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "nts",
    "categoryId": "public",
    "name": "국세청",
    "aliases": [
      "NTS",
      "홈택스",
      "손택스"
    ],
    "title": "의심되는 세금·환급·장려금 안내,\n이렇게 확인하세요",
    "advice": [
      [
        "홈택스에서 문자 발송내역 확인하기",
        "나의 홈택스 → 나의 알림 → 메일·문자 발송내역 조회에서 실제 발송 여부를 확인하세요."
      ],
      [
        "손택스에서도 발송내역 확인하기",
        "앱을 직접 열어 국세청에서 보낸 안내와 대조하세요."
      ],
      [
        "환급 선입금·체납 사칭 링크 주의하기",
        "세무공무원을 자처해도 환급을 위한 선입금 요구에는 응하지 마세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "홈택스 공식 홈페이지",
        "href": "https://www.hometax.go.kr/",
        "detail": "나의 홈택스 → 나의 알림 → 메일·문자 발송내역"
      },
      {
        "label": "국세청 공식 홈페이지",
        "href": "https://www.nts.go.kr/",
        "detail": "www.nts.go.kr"
      },
      {
        "label": "국세상담센터 126",
        "href": "tel:126",
        "detail": "문자 속 번호 대신 공식 번호로 직접 확인하기"
      }
    ],
    "sourceUrl": "https://www.nts.go.kr/nts/na/ntt/selectNttInfo.do?mi=2201&nttSn=1354404",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "comwel",
    "categoryId": "public",
    "name": "근로복지공단",
    "aliases": [
      "KCOMWEL"
    ],
    "title": "의심되는 산재보상·보험료 환급 안내,\n이렇게 확인하세요",
    "advice": [
      [
        "공식 홈페이지에서 신청내역 확인하기",
        "고용·산재보험 서비스나 공단 홈페이지에서 실제 내역을 확인하세요."
      ],
      [
        "환급·지원금 명목의 개인정보 요구 주의하기",
        "신청하지 않은 안내라면 정보를 입력하기 전에 확인하세요."
      ],
      [
        "수수료 선납 요구에 응하지 않기",
        "산재보상이나 환급을 이유로 돈을 먼저 보내지 마세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "근로복지공단 공식 홈페이지",
        "href": "https://www.comwel.or.kr/",
        "detail": "www.comwel.or.kr"
      },
      {
        "label": "근로복지공단 고객센터 1588-0075",
        "href": "tel:15880075",
        "detail": "문자 속 번호 대신 공식 번호로 직접 확인하기"
      }
    ],
    "sourceUrl": "https://webzine.comwel.or.kr/vol157/sub01.html",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "kosaf",
    "categoryId": "public",
    "name": "한국장학재단",
    "aliases": [
      "KOSAF"
    ],
    "title": "의심되는 장학금·학자금대출 안내,\n이렇게 확인하세요",
    "advice": [
      [
        "공식 앱에서 신청현황 확인하기",
        "선발·대출 보장 안내는 실제 신청내역과 대조하세요."
      ],
      [
        "인증서·보안카드·신분증 정보 요구 주의하기",
        "외부 상담자가 장학금이나 대출을 보장한다며 정보를 요구하면 중단하세요."
      ],
      [
        "알림톡·SMS 자체로 단정하지 않기",
        "일부 사업은 알림톡 실패 시 정상 SMS로 대체 안내할 수 있어요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "한국장학재단 공식 홈페이지",
        "href": "https://www.kosaf.go.kr/",
        "detail": "www.kosaf.go.kr"
      },
      {
        "label": "한국장학재단 상담 1599-2000",
        "href": "tel:15992000",
        "detail": "문자 속 번호 대신 공식 번호로 직접 확인하기"
      }
    ],
    "sourceUrl": "https://www.kosaf.go.kr/ko/notice.do?mode=view&seqNo=6035",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "semas",
    "categoryId": "public",
    "name": "소상공인시장진흥공단",
    "aliases": [
      "소진공",
      "SEMAS"
    ],
    "title": "의심되는 정책자금·지원사업 안내,\n이렇게 확인하세요",
    "advice": [
      [
        "공식 정책자금 사이트에서 상태 확인하기",
        "실제 공고와 신청 상태를 직접 조회하세요."
      ],
      [
        "착수금·성공수수료 요구 주의하기",
        "정책자금 확정이나 대행을 약속하며 선입금을 요구하면 중단하세요."
      ],
      [
        "직원 명함·대출 약속만 믿지 않기",
        "공무원·공단 직원을 자처해도 공식 경로로 절차를 확인하세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "소상공인 정책자금 공식 홈페이지",
        "href": "https://ols.semas.or.kr/",
        "detail": "정책자금 공고·신청 상태 직접 확인"
      },
      {
        "label": "소상공인시장진흥공단",
        "href": "https://www.semas.or.kr/",
        "detail": "www.semas.or.kr"
      }
    ],
    "sourceUrl": "https://ols.semas.or.kr/ols/man/SMAN065P/page.do",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "coupang",
    "categoryId": "other",
    "name": "쿠팡",
    "aliases": [
      "Coupang",
      "쿠팡배송"
    ],
    "title": "의심되는 주문·배송·결제 안내,\n이렇게 확인하세요",
    "advice": [
      [
        "쿠팡 앱에서 주문목록 확인하기",
        "앱의 실제 주문·반품·결제 내역과 안내 내용을 비교하세요."
      ],
      [
        "배송과 무관한 이벤트·취업 권유 주의하기",
        "배송기사를 사칭한 주식·후원·리뷰이벤트·취업 안내에 응하지 마세요."
      ],
      [
        "로고·확인된 발신번호만 믿지 않기",
        "공식 RCS 표시가 있더라도 앱 고객센터에서 직접 확인하세요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "쿠팡 공식 홈페이지",
        "href": "https://www.coupang.com/",
        "detail": "쿠팡 앱 → 주문목록·고객센터"
      },
      {
        "label": "쿠팡 고객센터 1577-7011",
        "href": "tel:15777011",
        "detail": "문자 속 번호 대신 공식 번호로 직접 확인하기"
      }
    ],
    "sourceUrl": "https://news.coupang.com/archives/64772/?print=print",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "naver",
    "categoryId": "other",
    "name": "네이버",
    "aliases": [
      "NAVER",
      "네이버페이",
      "Naver ID"
    ],
    "title": "의심되는 로그인·보호조치 안내,\n이렇게 확인하세요",
    "advice": [
      [
        "네이버 앱에서 보안 상태 확인하기",
        "로그인이나 보호조치 안내는 앱을 직접 열어 확인하세요."
      ],
      [
        "가짜 로그인 페이지 주의하기",
        "공식 로그인 주소는 nid.naver.com이에요. 비슷한 글자의 다른 주소에 주의하세요."
      ],
      [
        "메일로 온 ID·암호 요구 거절하기",
        "계정 충돌이나 연락처 변경을 빌미로 ID·암호·로그인을 요구하면 주의하세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "네이버 공식 홈페이지",
        "href": "https://www.naver.com/",
        "detail": "www.naver.com"
      },
      {
        "label": "네이버 공식 로그인",
        "href": "https://nid.naver.com/",
        "detail": "계정·보안 상태 직접 확인"
      }
    ],
    "sourceUrl": "https://help.naver.com/service/5640/contents/18983?lang=ko&osType=COMMONOS",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "daangn",
    "categoryId": "other",
    "name": "당근",
    "aliases": [
      "당근마켓",
      "Daangn",
      "당근페이"
    ],
    "title": "의심되는 중고거래·안전결제 안내,\n이렇게 확인하세요",
    "advice": [
      [
        "당근 앱 안에서 대화·결제 진행하기",
        "앱 채팅과 공식 결제 기능에서 거래내역을 확인하세요."
      ],
      [
        "외부 메신저·안전결제 링크 주의하기",
        "앱 밖으로 이동하거나 낯선 쇼핑몰에서 결제하라는 요구를 중단하세요."
      ],
      [
        "환불수수료·알바 선입금 거절하기",
        "환불이나 리뷰·주문 알바를 이유로 먼저 돈을 보내지 마세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "당근 공식 홈페이지",
        "href": "https://www.daangn.com/",
        "detail": "거래 확인은 당근 앱 → 채팅·고객센터"
      }
    ],
    "sourceUrl": "https://www.daangn.com/wv/faqs/20366",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "bunjang",
    "categoryId": "other",
    "name": "번개장터",
    "aliases": [
      "번장",
      "Bunjang"
    ],
    "title": "의심되는 구매자·안전결제 안내,\n이렇게 확인하세요",
    "advice": [
      [
        "앱 My → 고객센터에서 확인하기",
        "거래나 안내가 낯설다면 앱의 공식 문의하기를 이용하세요."
      ],
      [
        "외부 안전결제·수수료 요구 거절하기",
        "구매자를 사칭해 외부 링크에서 송금이나 정보 입력을 요구하면 중단하세요."
      ],
      [
        "비밀번호·인증번호 알려주지 않기",
        "유출사고 대응을 빌미로 금융정보나 인증정보를 요구하는 연락에 주의하세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "번개장터 공식 홈페이지",
        "href": "https://www.bunjang.co.kr/",
        "detail": "www.bunjang.co.kr"
      },
      {
        "label": "번개장터 공식 고객센터",
        "href": "https://help.bunjang.co.kr/",
        "detail": "앱 My → 고객센터 → 문의하기"
      }
    ],
    "sourceUrl": "https://help.bunjang.co.kr/notice/1099",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "kepco",
    "categoryId": "other",
    "name": "한국전력공사",
    "aliases": [
      "한전",
      "KEPCO",
      "한전ON"
    ],
    "title": "의심되는 전기요금·계약 안내,\n이렇게 확인하세요",
    "advice": [
      [
        "한전ON·공식 홈페이지에서 확인하기",
        "요금이나 계약 안내가 실제인지 공식 경로에서 확인하세요."
      ],
      [
        "물품 대리결제·선결제 요구 거절하기",
        "한전은 물품구매를 위해 거래사에 대리결제·선결제를 요구하지 않는다고 안내해요."
      ],
      [
        "직원 명함·공문만 믿지 않기",
        "긴급 계약을 주장해도 공식 전자조달 절차와 담당기관을 별도로 확인하세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "한국전력공사 공식 홈페이지",
        "href": "https://www.kepco.co.kr/",
        "detail": "www.kepco.co.kr"
      },
      {
        "label": "전기 상담 123",
        "href": "tel:123",
        "detail": "문자 속 번호 대신 공식 번호로 직접 확인하기"
      }
    ],
    "sourceUrl": "https://www.kepco.co.kr/home/media/newsroom/notice/boardView.do?boardMngNo=14&boardNo=2671",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "ex",
    "categoryId": "other",
    "name": "한국도로공사",
    "aliases": [
      "도로공사",
      "하이패스",
      "EX"
    ],
    "title": "의심되는 미납통행료 안내,\n이렇게 확인하세요",
    "advice": [
      [
        "공식 경로에서 미납통행료 조회하기",
        "하이패스 미납이나 부가통행료 안내는 실제 내역과 대조하세요."
      ],
      [
        "가짜 납부페이지 주의하기",
        "문자 링크의 결제창 대신 공식 홈페이지의 납부 안내를 이용하세요."
      ],
      [
        "납부 방법은 공식 안내에서 확인하기",
        "온라인·앱·콜센터·영업소 등 실제 이용 가능한 경로를 직접 확인하세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "한국도로공사 미납통행료 안내",
        "href": "https://www.ex.co.kr/portal/usefee/selectHipass.do",
        "detail": "공식 조회·납부 경로 확인"
      },
      {
        "label": "한국도로공사 콜센터 1588-2504",
        "href": "tel:15882504",
        "detail": "문자 속 번호 대신 공식 번호로 직접 확인하기"
      }
    ],
    "sourceUrl": "https://www.ex.co.kr/portal/usefee/selectHipass.do",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "korail",
    "categoryId": "other",
    "name": "코레일",
    "aliases": [
      "한국철도공사",
      "KORAIL",
      "코레일톡"
    ],
    "title": "의심되는 승차권·물품구매 안내,\n이렇게 확인하세요",
    "advice": [
      [
        "코레일톡에서 예약내역 확인하기",
        "승차권이나 운행 안내는 앱이나 공식 홈페이지에서 확인하세요."
      ],
      [
        "직원·지역본부 사칭 구매 요청 주의하기",
        "공문·명함을 보여주며 물품구매나 대금 송금을 요구하면 별도로 확인하세요."
      ],
      [
        "공문에 적힌 계좌로 바로 송금하지 않기",
        "실제 계약·담당기관인지 공식 경로로 확인한 뒤 진행하세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "코레일 공식 홈페이지",
        "href": "https://www.korail.com/",
        "detail": "코레일톡·공식 홈페이지에서 예약 직접 확인"
      }
    ],
    "sourceUrl": "https://info.korail.com/info/selectBbsNttView.do?bbsNo=199&integrDeptCode=%3Cbr%3E%3Cbr%3E%EB%B3%B4%EB%8F%84%EC%9E%90%EB%A3%8C%EB%8A%94&key=911&nttNo=24971&pageIndex=39&searchCnd=all&searchCtgry=&searchKrwd=",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "work24",
    "categoryId": "other",
    "name": "고용24",
    "aliases": [
      "Work24",
      "고용 24"
    ],
    "title": "의심되는 구인·부업·취업지원 안내,\n이렇게 확인하세요",
    "advice": [
      [
        "고용24에서 신청·알선 내역 확인하기",
        "공식 사이트의 거짓 구인 의심광고와 사칭 피해사례도 확인하세요."
      ],
      [
        "고수익 부업·외부 메신저 이동 주의하기",
        "단순업무를 약속하며 선결제를 요구하면 중단하세요."
      ],
      [
        "다른 사이트에 인증정보 등록하지 않기",
        "고용24 이용을 위해 다른 사이트에 인증정보를 등록할 필요는 없어요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "고용24 공식 홈페이지",
        "href": "https://www.work24.go.kr/",
        "detail": "www.work24.go.kr"
      },
      {
        "label": "고용24 전산 이용 문의 1577-7114",
        "href": "tel:15777114",
        "detail": "문자 속 번호 대신 공식 번호로 직접 확인하기"
      },
      {
        "label": "고용·노동 제도 상담 1350",
        "href": "tel:1350",
        "detail": "문자 속 번호 대신 공식 번호로 직접 확인하기"
      }
    ],
    "sourceUrl": "https://www.work24.go.kr/cm/main.do?cpetGrfcLclfCd=A",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "kakao",
    "categoryId": "other",
    "name": "카카오",
    "aliases": [
      "Kakao",
      "카카오톡",
      "카카오계정"
    ],
    "title": "의심되는 계정·지인 사칭 연락,\n이렇게 확인하세요",
    "advice": [
      [
        "카카오톡 설정·고객센터에서 확인하기",
        "관리자나 고객센터를 자처한 연락은 앱에서 직접 확인하세요."
      ],
      [
        "비밀번호·인증번호 알려주지 않기",
        "계정 문제를 이유로 이메일·비밀번호·SMS 인증번호를 요구하면 중단하세요."
      ],
      [
        "채널 정보와 지인 여부 별도 확인하기",
        "비즈니스 채널 배지를 확인하고, 지인의 송금 요청은 알고 있던 번호로 다시 확인하세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "카카오 공식 홈페이지",
        "href": "https://www.kakao.com/",
        "detail": "www.kakao.com"
      },
      {
        "label": "카카오톡 안전가이드",
        "href": "https://talksafety.kakao.com/",
        "detail": "계정 보호·사칭 대응 안내"
      }
    ],
    "sourceUrl": "https://talksafety.kakao.com/ko/policy/stability/accountintegrity",
    "checkedAt": "2026-11-30"
  },
  {
    "id": "google",
    "categoryId": "other",
    "name": "Google",
    "aliases": [
      "구글",
      "Google Account",
      "Gmail"
    ],
    "title": "의심되는 Google 보안 경고,\n이렇게 확인하세요",
    "advice": [
      [
        "Google 계정 보안 알림 직접 확인하기",
        "메시지와 상호작용하지 말고 계정의 보안 페이지를 직접 여세요."
      ],
      [
        "요청하지 않은 보안팀 연락 주의하기",
        "Google Security를 자처하며 계정이 해킹됐다고 알리는 낯선 연락에 응하지 마세요."
      ],
      [
        "비밀번호·인증코드 알려주지 않기",
        "문제 해결을 이유로 인증정보를 전달하거나 원격접속을 허용하지 마세요."
      ],
      [
        "발신번호만 믿지 않기",
        "표시된 번호만으로 실제 발신자를 확인할 수는 없어요."
      ],
      [
        "문자 속 링크 대신 직접 확인하기",
        "아래 공식 경로나 평소 사용하는 앱을 직접 열어 확인하세요."
      ]
    ],
    "links": [
      {
        "label": "Google 계정 보안 확인",
        "href": "https://myaccount.google.com/security",
        "detail": "계정의 보안 알림·로그인 상태 직접 확인"
      },
      {
        "label": "Google 공식 고객지원",
        "href": "https://support.google.com/",
        "detail": "support.google.com"
      }
    ],
    "sourceUrl": "https://support.google.com/faqs/answer/17170932?hl=en",
    "checkedAt": "2026-11-30"
  }
]
