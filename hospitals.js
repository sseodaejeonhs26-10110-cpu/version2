// 시간표: 배열은 [시작, 종료], null은 미확인, false는 휴무입니다.
// departments는 공개 자료의 등록 진료과목이며 해당 과 전문의 보유를 뜻하지 않습니다.
const HOSPITALS = [
  {
    "id": "woori",
    "name": "우리이비인후과의원",
    "department": "이비인후과",
    "fields": "이비인후과",
    "address": "대전광역시 중구 동서대로 1218, 3층 301호",
    "phone": "042-528-3300",
    "lat": 36.3255430053404,
    "lng": 127.39528241826409,
    "hours": [
      null,
      [
        "14:00",
        "18:30"
      ],
      [
        "14:00",
        "18:30"
      ],
      [
        "14:00",
        "18:30"
      ],
      [
        "14:00",
        "18:30"
      ],
      [
        "09:00",
        "18:30"
      ],
      [
        "09:00",
        "13:00"
      ]
    ],
    "lunch": null,
    "holiday": null,
    "note": "공개 시간표는 월~목 오후 2시 시작으로 표시돼 있어요. 오전 진료 여부와 점심시간, 일요일·공휴일은 전화 확인이 필요해요.",
    "sources": [
      {
        "label": "미리닥 · 시간·주소·전화·좌표",
        "url": "https://miridoc.com/h/31wr0h"
      },
      {
        "label": "무러무러 · 등록 진료과목",
        "url": "https://muromuro.net/hospitals/h/29138-우리이비인후과의원/"
      }
    ],
    "departments": [
      "이비인후과"
    ],
    "departmentsCheckedAt": "2026. 11. 30."
  },
  {
    "id": "dream",
    "name": "태평드림내과의원",
    "department": "내과",
    "fields": "내과",
    "address": "대전광역시 중구 동서대로 1218, 4층",
    "phone": "042-537-7533",
    "lat": 36.3255430053404,
    "lng": 127.39528241826409,
    "hours": [
      false,
      [
        "09:00",
        "18:30"
      ],
      [
        "09:00",
        "18:30"
      ],
      [
        "09:00",
        "18:30"
      ],
      [
        "09:00",
        "18:30"
      ],
      [
        "09:00",
        "18:30"
      ],
      null
    ],
    "lunch": [
      "12:30",
      "14:00"
    ],
    "holiday": false,
    "note": "토요일 종료 시간이 13:00·15:00 등으로 다르게 안내돼 계산에서 제외했어요. 지도는 우리이비인후과와 같은 건물 주소의 좌표를 사용해요.",
    "sources": [
      {
        "label": "어디병원 · 시간·점심·주소·전화",
        "url": "https://www.eodihospital.com/병원/대전/중구/태평드림내과의원-33472/"
      },
      {
        "label": "메디닉스 · 토요일 시간 대조",
        "url": "https://medinics.kr/hospitals/37110"
      },
      {
        "label": "미리닥 · 등록 진료과목",
        "url": "https://miridoc.com/h/7nzfx4"
      }
    ],
    "departments": [
      "내과"
    ],
    "departmentsCheckedAt": "2026. 11. 30."
  },
  {
    "id": "bird",
    "name": "버드내내과의원",
    "department": "내과",
    "fields": "내과",
    "address": "대전광역시 중구 태평로 15, 버드내상가 307호",
    "phone": "042-536-8276",
    "lat": 36.3179497,
    "lng": 127.3913382,
    "hours": [
      false,
      [
        "09:00",
        "18:30"
      ],
      [
        "09:00",
        "18:30"
      ],
      [
        "09:00",
        "18:30"
      ],
      [
        "09:00",
        "18:30"
      ],
      [
        "09:00",
        "18:30"
      ],
      [
        "09:00",
        "13:00"
      ]
    ],
    "lunch": null,
    "holiday": null,
    "note": "점심시간은 확인되지 않았어요. 공휴일 진료 여부가 자료마다 달라 전화 확인이 필요해요.",
    "sources": [
      {
        "label": "육아크루 · 시간·전화·좌표",
        "url": "https://www.yugacrew.com/daejeon/junggu/hospital/111"
      },
      {
        "label": "일상킷 · 진료과·주소·전화",
        "url": "https://ilsangkit.co.kr/hospital/hospital-ace791f519ff"
      },
      {
        "label": "캐시닥 · 휴일 시간 대조",
        "url": "https://cashdoc.me/hospital/A1600550/버드내내과의원"
      }
    ],
    "departments": [
      "내과"
    ],
    "departmentsCheckedAt": "2026. 11. 30."
  },
  {
    "id": "yeollin",
    "name": "열린정형외과의원",
    "department": "정형외과",
    "fields": "정형외과 · 신경외과 · 마취통증의학과 · 재활의학과",
    "address": "대전광역시 중구 태평로 105",
    "phone": "042-536-6566",
    "lat": 36.3261371,
    "lng": 127.3946389,
    "hours": [
      null,
      [
        "09:00",
        "19:00"
      ],
      [
        "09:00",
        "19:00"
      ],
      [
        "09:00",
        "19:00"
      ],
      [
        "09:00",
        "19:00"
      ],
      [
        "09:00",
        "19:00"
      ],
      null
    ],
    "lunch": null,
    "holiday": null,
    "note": "토요일 마감이 15:00·15:30으로 달라 미확인 처리했어요. 점심시간과 일요일·공휴일도 전화로 확인해 주세요.",
    "sources": [
      {
        "label": "육아크루 · 시간·주소·전화·좌표",
        "url": "https://www.yugacrew.com/daejeon/junggu/hospital/201"
      },
      {
        "label": "병ON · 토요일 시간 대조",
        "url": "https://byengon.kr/area/대전/중구/dong/태평동/정형외과"
      },
      {
        "label": "병원모아 · 등록 진료과목",
        "url": "https://bankinginfo.co.kr/병원/A1600364/"
      }
    ],
    "departments": [
      "정형외과",
      "신경외과",
      "마취통증의학과",
      "재활의학과"
    ],
    "departmentsCheckedAt": "2026. 11. 30."
  },
  {
    "id": "malgum",
    "name": "맑음내과의원",
    "department": "내과",
    "fields": "내과 · 신경과 · 소아청소년과 · 이비인후과 · 피부과 · 비뇨의학과",
    "address": "대전광역시 중구 태평로 83, 삼부스포렉스 4층",
    "phone": "042-331-7575",
    "lat": 36.3241186,
    "lng": 127.39374874,
    "hours": [
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "lunch": null,
    "holiday": null,
    "checkedAt": "2026. 11. 30.",
    "note": "공개 진료시간이 서로 달라 시간 확인 필요로 표시해요. 방문 전 진료·접수 시간을 전화로 확인해 주세요.",
    "sources": [
      {
        "label": "스탯노스 · 주소·전화·진료과",
        "url": "https://statnorth.kr/hospitals/대전/중구/맑음내과의원-02b69be6517c"
      },
      {
        "label": "요양기관 개설 현황 지도 · 좌표",
        "url": "https://amt.purpleo.kr/article/26505"
      },
      {
        "label": "우리동네병원 · 등록 진료과목",
        "url": "https://wooridoc.co.kr/hospitals/0dc812d81f76bbf72fb0/"
      }
    ],
    "departments": [
      "내과",
      "신경과",
      "소아청소년과",
      "이비인후과",
      "피부과",
      "비뇨의학과"
    ],
    "departmentsCheckedAt": "2026. 11. 30."
  },
  {
    "id": "moon",
    "name": "문내과의원",
    "department": "내과",
    "fields": "내과 · 소아청소년과",
    "address": "대전광역시 중구 유천로142번길 6 (태평동)",
    "phone": "042-533-5402",
    "lat": 36.3249562,
    "lng": 127.3955062,
    "hours": [
      false,
      [
        "09:00",
        "18:15"
      ],
      [
        "09:00",
        "18:15"
      ],
      [
        "09:00",
        "18:15"
      ],
      [
        "09:00",
        "18:15"
      ],
      [
        "09:00",
        "18:15"
      ],
      [
        "09:00",
        "12:20"
      ]
    ],
    "lunch": null,
    "holiday": false,
    "checkedAt": "2026. 11. 30.",
    "note": "공개 시간표 기준이에요. 점심시간과 당일 접수 마감은 전화 확인이 필요해요.",
    "sources": [
      {
        "label": "스탯노스 · 진료시간·주소·전화",
        "url": "https://statnorth.kr/hospitals/대전/중구/문내과의원-4b63def4a600"
      },
      {
        "label": "병원정보서비스 지도 · 좌표·진료과",
        "url": "https://bdg.purpleo.kr/article/21850"
      }
    ],
    "departments": [
      "내과",
      "소아청소년과"
    ],
    "departmentsCheckedAt": "2026. 11. 30."
  },
  {
    "id": "yeonhap",
    "name": "연합이비인후과의원",
    "department": "이비인후과",
    "fields": "이비인후과",
    "address": "대전광역시 중구 계백로1565번길 68, 3층 (유천동)",
    "phone": "042-521-2233",
    "lat": 36.3205892,
    "lng": 127.3931492,
    "hours": [
      null,
      [
        "14:00",
        "18:30"
      ],
      [
        "14:00",
        "18:30"
      ],
      [
        "14:00",
        "18:30"
      ],
      [
        "14:00",
        "18:30"
      ],
      [
        "09:00",
        "18:30"
      ],
      [
        "09:00",
        "13:00"
      ]
    ],
    "lunch": null,
    "holiday": null,
    "checkedAt": "2026. 11. 30.",
    "note": "월~목은 공개 시간표에 오후 2시 시작으로 안내돼 있어요. 오전 진료·점심·일요일·공휴일은 전화로 확인해 주세요.",
    "sources": [
      {
        "label": "미리닥 · 진료시간·주소",
        "url": "https://miridoc.com/h/0btbew"
      },
      {
        "label": "병원정보서비스 지도 · 전화·좌표",
        "url": "https://bdg.purpleo.kr/article/49483"
      }
    ],
    "departments": [
      "이비인후과"
    ],
    "departmentsCheckedAt": "2026. 11. 30."
  },
  {
    "id": "eyes",
    "name": "눈사랑성모안과의원",
    "department": "안과",
    "fields": "안과",
    "address": "대전광역시 중구 동서대로 1218, 2층 (태평크리닉)",
    "phone": "042-533-2110",
    "lat": 36.3255430053404,
    "lng": 127.39528241826409,
    "hours": [
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "lunch": null,
    "holiday": null,
    "checkedAt": "2026. 11. 30.",
    "note": "주소·전화·안과 진료를 공개 자료에서 확인했어요. 지도는 같은 건물의 좌표예요. 진료·휴일·접수 여부는 전화 확인이 필요해요.",
    "sources": [
      {
        "label": "우리동네병원 · 주소·전화·진료과",
        "url": "https://wooridoc.co.kr/hospitals/846c7f60d2b8d19d5390/"
      }
    ],
    "departments": [
      "안과"
    ],
    "departmentsCheckedAt": "2026. 11. 30."
  },
  {
    "id": "family",
    "name": "열린가정의학과의원",
    "department": "가정의학과",
    "fields": "가정의학과 · 내과 · 소아청소년과 · 이비인후과 · 피부과",
    "address": "대전광역시 중구 태평로 105, 1층 일부 (태평동)",
    "phone": "042-536-6766",
    "lat": 36.3261371,
    "lng": 127.3946389,
    "hours": [
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "lunch": null,
    "holiday": null,
    "checkedAt": "2026. 11. 30.",
    "note": "지도는 열린정형외과와 같은 건물의 좌표예요. 진료시간·휴일·접수 여부는 전화 확인이 필요해요.",
    "sources": [
      {
        "label": "우리동네병원 · 주소·전화·진료과",
        "url": "https://wooridoc.co.kr/hospitals/e50997449edde1c4779a/"
      },
      {
        "label": "홈즈 · 등록 진료과목",
        "url": "https://www.ayo.pe.kr/hospital/detail/JDQ4MTYyMiM2MSMkMiMkMiMkMDAkMzgxMTkxIzIxIyQxIyQ5IyQwMyQ0NjE0ODEjNzEjJDEjJDgjJDgz"
      }
    ],
    "departments": [
      "가정의학과",
      "내과",
      "소아청소년과",
      "이비인후과",
      "피부과"
    ],
    "departmentsCheckedAt": "2026. 11. 30."
  },
  {
    "id": "sambu",
    "name": "삼부의원",
    "department": "피부과",
    "fields": "피부과",
    "address": "대전광역시 중구 태평로 15, 상가동 3층 306호 (버드내마을아파트)",
    "phone": "042-533-7713",
    "lat": 36.3179497,
    "lng": 127.3913382,
    "hours": [
      false,
      [
        "09:00",
        "18:00"
      ],
      [
        "09:00",
        "18:00"
      ],
      [
        "09:00",
        "18:00"
      ],
      [
        "09:00",
        "18:00"
      ],
      [
        "09:00",
        "18:00"
      ],
      [
        "09:00",
        "13:00"
      ]
    ],
    "lunch": null,
    "holiday": false,
    "checkedAt": "2026. 11. 30.",
    "note": "피부과 진료로 안내해요. 지도는 버드내내과와 같은 상가 건물의 좌표예요. 진료 범위·진료시간·접수 마감은 방문 전 전화로 확인해 주세요.",
    "sources": [
      {
        "label": "스탯노스 · 진료시간·주소·전화",
        "url": "https://statnorth.kr/hospitals/대전/중구/삼부의원-4fa1de280281"
      }
    ],
    "departments": [
      "피부과"
    ],
    "departmentsCheckedAt": "2026. 11. 30.",
    "departmentsLabel": "진료 안내"
  },
  {
    "id": "rehab",
    "name": "서정수재활의학과의원",
    "department": "재활의학과",
    "fields": "재활의학과",
    "address": "대전광역시 중구 동서대로 1218, 6층 (태평동)",
    "phone": "042-522-0017",
    "lat": 36.3255430053404,
    "lng": 127.39528241826409,
    "hours": [
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "lunch": null,
    "holiday": null,
    "checkedAt": "2026. 11. 30.",
    "note": "주소·전화·진료과를 공개 자료에서 확인했어요. 진료시간·점심·휴일·접수 여부는 방문 전 전화로 확인해 주세요.",
    "sources": [
      {
        "label": "하이닥 · 주소·전화·진료과",
        "url": "https://mobile.hidoc.co.kr/find/result/view/H0000167441"
      },
      {
        "label": "의원 인허가 현황 · 진료과",
        "url": "https://hdr.purpleo.co.kr/view/33697"
      },
      {
        "label": "어디병원 · 등록 진료과목",
        "url": "https://www.eodihospital.com/병원/대전/중구/서정수재활의학과의원-18142/"
      }
    ],
    "departments": [
      "재활의학과"
    ],
    "departmentsCheckedAt": "2026. 11. 30."
  },
  {
    "id": "pain",
    "name": "태평백세마취통증의학과의원",
    "department": "마취통증의학과",
    "fields": "마취통증의학과 · 신경과 · 정형외과 · 신경외과 · 재활의학과",
    "address": "대전광역시 중구 태평로 83, 삼부스포렉스 2층 (태평동)",
    "phone": "042-721-5575",
    "lat": 36.3241186,
    "lng": 127.39374874,
    "hours": [
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "lunch": null,
    "holiday": null,
    "checkedAt": "2026. 11. 30.",
    "note": "평일 종료가 17:00·19:00으로 다르게 안내돼 시간 확인 필요로 표시해요. 지도는 맑음내과와 같은 건물 좌표예요. 방문 전 전화해 주세요.",
    "sources": [
      {
        "label": "건강보험심사평가원 · 주소·전화·진료과",
        "url": "https://www.hira.or.kr/ra/hosp/hospInfoAjax.do?ykiho=34354727"
      },
      {
        "label": "어디병원 · 시간표",
        "url": "https://www.eodihospital.com/병원/대전/중구/태평백세마취통증의학과의원-76211/"
      },
      {
        "label": "헤이집 · 시간표 대조",
        "url": "https://heyzip.kr/hospital/JDQ4MTYyMiM2MSMkMiMkMiMkMDAkNDgxOTYxIzIxIyQxIyQ5IyQ5MiQyNjEyMjIjNzEjJDEjJDgjJDgz"
      }
    ],
    "departments": [
      "마취통증의학과",
      "신경과",
      "정형외과",
      "신경외과",
      "재활의학과"
    ],
    "departmentsCheckedAt": "2026. 11. 30."
  },
  {
    "id": "mind",
    "name": "성모정신건강의학과의원",
    "department": "정신건강의학과",
    "fields": "정신건강의학과",
    "address": "대전광역시 중구 동서대로 1218, 3층 (태평동)",
    "phone": "042-536-7533",
    "lat": 36.3255430053404,
    "lng": 127.39528241826409,
    "hours": [
      false,
      false,
      [
        "09:00",
        "18:00"
      ],
      [
        "09:00",
        "18:00"
      ],
      [
        "09:00",
        "18:00"
      ],
      [
        "09:00",
        "18:00"
      ],
      [
        "09:00",
        "13:00"
      ]
    ],
    "lunch": [
      "12:30",
      "13:30"
    ],
    "holiday": null,
    "checkedAt": "2026. 11. 30.",
    "note": "공개 시간표는 월요일·일요일 휴무로 안내돼 있어요. 공휴일·임시휴진·접수 마감은 전화로 확인해 주세요.",
    "sources": [
      {
        "label": "어디병원 · 진료시간·주소·전화",
        "url": "https://www.eodihospital.com/병원/대전/중구/성모정신건강의학과의원-18719/"
      },
      {
        "label": "나우닥 · 시간표 대조",
        "url": "https://nowdoc.co.kr/c/37224/"
      }
    ],
    "departments": [
      "정신건강의학과"
    ],
    "departmentsCheckedAt": "2026. 11. 30."
  },
  {
    "id": "urology",
    "name": "태평비뇨기과의원",
    "department": "비뇨의학과",
    "fields": "비뇨의학과 · 피부과",
    "address": "대전광역시 중구 동서대로 1218, 401호 (태평크리닉)",
    "phone": "042-538-0075",
    "lat": 36.3255430053404,
    "lng": 127.39528241826409,
    "hours": [
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "lunch": null,
    "holiday": null,
    "checkedAt": "2026. 11. 30.",
    "note": "주소·전화·진료과를 공개 자료에서 확인했어요. 진료시간·점심·휴일·접수 여부는 방문 전 전화로 확인해 주세요.",
    "sources": [
      {
        "label": "하이닥 · 주소·전화·진료과",
        "url": "https://mobile.hidoc.co.kr/find/result/view/H0000180880"
      },
      {
        "label": "의원 인허가 현황 · 진료과",
        "url": "https://hdr.purpleo.co.kr/view/33824"
      }
    ],
    "departments": [
      "비뇨의학과",
      "피부과"
    ],
    "departmentsCheckedAt": "2026. 11. 30."
  }
];
