export const portfolioData = {
  personal: {
    name: "변지욱",
    role: "프론트엔드 개발자",
    email: "nba2005kings@gmail.com",
    github: "https://github.com/biglol10",
    blog: "https://biglol.tistory.com/",
    intro: `화면 뒤의 흐름까지 책임지는 프론트엔드 개발자입니다.
React와 TypeScript를 중심으로 2018년부터 LG CNS에서 금융·커머스·제조·AI 품질 평가 프로젝트를 개발해 왔고,
화면에서 멈추지 않고 API, 집계 배치, 빌드·배포 설정까지 직접 확인하며 문제의 원인을 찾아 해결합니다.`,
  },

  about: `[화면 뒤의 흐름까지 책임지는 프론트엔드 개발자]

React와 TypeScript를 중심으로 2018년부터 LG CNS에서 금융·커머스·제조·AI 품질 평가 프로젝트를 개발해 왔습니다. 화면에서 멈추지 않고 API, 집계 배치, 빌드·배포 설정까지 직접 확인하며 문제의 원인을 찾아 해결합니다.

LG전자 AI 챗봇에서는 프론트엔드 SA로서 전체적인 구조를 재정립하고 완성도를 끌어올렸습니다. 라이브러리 빌드 중 폰트가 CSS에 인라인돼 약 2.7MB까지 커진 CSS 산출물을 원인부터 찾아 약 50KB로 줄였고, BFF 응답 정규화와 웹 접근성을 맡았습니다. AIDQ에서는 LLM 기반 보안 평가 파이프라인과 토큰 사용량·비용 조회 기능을 화면부터 API·집계 배치까지 개발했습니다.

신한은행에서는 공통 컴포넌트와 Storybook으로 화면 개발자들이 같은 UI를 쉽게 쓰도록 지원했고, 신세계백화점에서는 백오피스 화면과 앱 API를 함께 개발했습니다.

생산성 개선과 고객 경험 최적화, 이 두 가지가 제 커리어의 핵심입니다. 어려운 기술적 과제 앞에서도 끝까지 책임지고 해결하며, 논리적 설득과 협업으로 팀과 함께 성장하는 개발자입니다.`,

  skills: [
    // Frontend
    { name: "JavaScript", icon: "JavaScriptIcon", category: "Frontend" },
    { name: "TypeScript", icon: "TypeScriptIcon", category: "Frontend" },
    { name: "React", icon: "ReactIcon", category: "Frontend" },
    { name: "Next.js", icon: "NextJsIcon", category: "Frontend" },
    { name: "Tailwind CSS", icon: "TailwindIcon", category: "Frontend" },
    { name: "MUI", icon: "MUIIcon", category: "Frontend" },

    // State Management & Data Fetching
    {
      name: "TanStack Query",
      icon: "ReactQueryIcon",
      category: "State Management",
    },
    { name: "Zustand", icon: "ZustandIcon", category: "State Management" },

    // Build Tools & Dev Tools
    { name: "Vite", icon: "ViteIcon", category: "Build Tools" },
    { name: "Turborepo", icon: "TurborepoIcon", category: "Build Tools" },
    { name: "Git", icon: "GitIcon", category: "Build Tools" },

    // Backend & Database
    { name: "Node.js", icon: "NodeJsIcon", category: "Backend" },
    { name: "Express", icon: "ExpressIcon", category: "Backend" },
    { name: "Spring Boot", icon: "SpringBootIcon", category: "Backend" },
    { name: "PostgreSQL", icon: "PostgreSQLIcon", category: "Backend" },
    { name: "MySQL", icon: "MySQLIcon", category: "Backend" },
    { name: "MongoDB", icon: "MongoDBIcon", category: "Backend" },

    // Tools & Others
    { name: "Storybook", icon: "StorybookIcon", category: "Tools" },
    { name: "Figma", icon: "FigmaIcon", category: "Tools" },
    { name: "AWS", icon: "AWSIcon", category: "Tools" },
    { name: "Docker", icon: "DockerIcon", category: "Tools" },
  ],

  experience: [
    {
      company: "LG CNS",
      position: "선임 | 빌드센터",
      period: "2018. 08. ~ 재직 중",
      summary:
        "금융·커머스·제조·AI 품질 평가 프로젝트에서 프론트엔드와 공통 UI를 개발하고, 필요한 API·배치·빌드·배포 구성까지 함께 담당",
      timeline: [
        {
          period: "2026.02 ~ 2026.10",
          role: "Frontend·Backend",
          task: "AIDQ - LLM 보안 평가, 토큰 사용량·비용 조회 화면·API·집계 배치",
        },
        {
          period: "2025.05 ~ 2025.09",
          role: "Frontend SA",
          task: "LG전자 AI 챗봇 - 빌드·BFF·구조 재편, 웹 접근성",
        },
        {
          period: "2024.03 ~ 2024.04",
          role: "CLI 도구 개발",
          task: "Frontier CLI - React 스캐폴딩 도구 개발",
        },
        {
          period: "2023.05 ~ 2023.12",
          role: "Fullstack Developer",
          task: "신세계백화점 - 백오피스 화면 + 앱 서비스 API",
        },
        {
          period: "2022.02 ~ 2022.10",
          role: "선도개발 (공통 담당)",
          task: "신한은행 - 공통 컴포넌트·Storybook",
        },
        {
          period: "2019.08 ~ 2021.08",
          role: "Fullstack Developer",
          task: "LG화학 MES - 생산관리 시스템 운영",
        },
      ],
      roleChanges: [
        {
          stage: "초기 (2019-2021)",
          text: "풀스택 개발자 - 현업 소통, 기능 개발, 운영",
        },
        {
          stage: "중기 (2022-2023)",
          text: "프론트엔드·풀스택 - 공통 컴포넌트, 백오피스 화면과 앱 API",
        },
        {
          stage: "2024",
          text: "CLI 도구 개발 - 개발자 생산성 향상 도구",
        },
        {
          stage: "2025",
          text: "Frontend SA - 구조 재편, 빌드·BFF·웹 접근성",
        },
        {
          stage: "현재 (2026)",
          text: "화면부터 API·집계 배치까지 - LLM 기반 품질 평가 도구",
        },
      ],
      projects: [
        {
          title: "AIDQ - AI 기반 개발 품질 평가 도구",
          period: "2026. 02. ~ 2026. 10.",
          role: "Frontend·Backend Developer",
          description:
            "개발 산출물과 코드 품질을 LLM으로 평가하는 도구에서 보안 평가와 LLM 사용량·비용 조회 기능을 화면부터 API·배치까지 개발",
          tags: [
            "React",
            "TypeScript",
            "TanStack Query",
            "Spring Boot",
            "PostgreSQL",
          ],
          details: {
            overview:
              "개발 산출물과 코드 품질을 LLM으로 평가하는 AI 기반 개발 품질 평가 도구",
            techStack: [
              "React",
              "TypeScript",
              "TanStack Query",
              "TanStack Virtual",
              "MUI",
              "Spring Boot",
              "MyBatis",
              "PostgreSQL",
            ],
            achievements: [
              {
                category: "LLM 보안 평가",
                items: [
                  "LLM이 웹 취약성·API 보안 체크리스트를 항목별로 점검한 뒤 응답을 구조화·번역하는 3단계 평가 흐름을 기존 평가 파이프라인에 추가",
                  "보안 평가 요청, 회차별 진행·완료·실패 상태와 결과, 두 회차를 나란히 비교하는 이력 화면 개발",
                  "점검 결과를 항목별로 저장하는 테이블과 결과·이력·회차별 상세 조회, 엑셀 다운로드 API 개발 및 스프린트 전체 이슈 일괄 평가 지원",
                  "저장소 전체 코드 대상 보안 평가를 AI Agent 점검 API와 연동해 항목별 판정과 점수로 저장",
                  "선택한 업무와 회차를 URL에 담아 새로고침·링크 공유 시에도 같은 화면 유지, 진행 중인 회차가 있으면 재요청을 막고 중복 실행·빈 결과·실패를 구분해 안내",
                ],
              },
              {
                category: "LLM 사용량·비용 조회",
                items: [
                  "LLM 토큰 사용량과 추정 비용을 프로젝트·기간·모델·평가 유형별로 조회하는 화면과 API 개발 (일자별 모델 차트, 관리자용 전체 프로젝트 순위, 엑셀 다운로드)",
                  "데코레이터 패턴으로 LLM Provider를 감싸 기존 평가 호출 코드 변경 없이 동기·스트리밍 호출의 사용량을 비동기 기록 (같은 호출 ID 재시도로 중복 방지, 기록 실패와 평가 호출 분리)",
                  "매일 새벽 일별 정산 배치 구현 - 실패·누락 날짜는 최근 7일 범위에서 자동 재정산, 한 프로젝트의 실패가 다른 프로젝트 정산에 영향 없도록 격리",
                  "단가 이력과 정산 시 적용 단가를 함께 저장해 단가 변경·재정산 후에도 이미 정산된 금액 유지",
                  "아직 집계되지 않은 날짜는 0으로 채우지 않아 '사용 없음'과 구분",
                ],
              },
              {
                category: "성능·안정성",
                items: [
                  "초기 로딩 개선안(라우트 lazy loading, 의존성 분리, 프리페치, 사전 압축)을 별도 브랜치에서 시험해 번들 크기를 측정하고, 변경 범위·일정을 고려해 Nginx Gzip 압축부터 반영 - 첫 화면 JavaScript 전송량 약 8,300KB → 약 2,300KB (약 70% 감소)",
                  "라우트 분할 등을 함께 적용하면 약 460KB까지 줄어드는 것을 확인해 후속 개선안으로 공유",
                  "TanStack Virtual로 이슈·결함·테스트케이스 목록에 스프린트 카드 단위 가상화 적용 (펼칠 때 높이 재측정, 선택한 스프린트로 스크롤)",
                  "같은 저장소의 worktree를 쓰는 평가가 동시에 실행되지 않도록 대기열 처리",
                ],
              },
            ],
          },
        },
        {
          title: "LG전자 AI Commerce 챗봇",
          period: "2025. 05. ~ 2025. 09.",
          role: "Frontend Software Architect",
          description:
            "LG전자 온라인 쇼핑몰에서 고객 문의와 쇼핑을 돕는 AI 챗봇의 프론트엔드(페이지에 삽입되는 UMD 번들)와 Next.js BFF 개발 (www.lge.co.kr 내 AI챗봇)",
          tags: [
            "React",
            "TypeScript",
            "Zustand",
            "TanStack Query",
            "Next.js(BFF)",
            "Turborepo",
          ],
          details: {
            overview:
              "LG전자 온라인 쇼핑몰에서 고객 문의처리와 쇼핑도움을 받을 수 있는 AI챗봇 서비스",
            techStack: [
              "React",
              "TypeScript",
              "Zustand",
              "TanStack Query",
              "React Hook Form",
              "Zod",
              "Next.js(BFF)",
              "Vite",
              "Turborepo",
            ],
            achievements: [
              {
                category: "성능·빌드",
                items: [
                  "Vite 라이브러리(UMD) 빌드에서 폰트(약 2MB woff2)가 CSS에 base64로 인라인돼 CSS 산출물이 약 2.7MB까지 커진 원인을 찾아, 폰트를 CDN 참조로 바꿔 첫 화면 전에 받아야 하는 CSS를 약 50KB로 감소",
                  "FE 번들을 BFF(Next.js)의 정적 경로에서 내려주도록 빌드·배포 흐름을 바꾸고, 환경별(dev·stg·alpha·prod) 빌드 스크립트 분리",
                  "Vite 라이브러리 빌드를 UMD 단일 번들로 재구성하고, Terser와 비교한 뒤 esbuild로 minify하도록 정리",
                ],
              },
              {
                category: "구조·데이터 흐름",
                items: [
                  "기존 Turborepo 모노레포를 apps(FE·BFF)와 packages(api·lib·ui·설정) 구조로 재편하고 API 레이어를 별도 패키지로 분리",
                  "Next.js BFF의 공통 ResponseNormalizer를 개발해 60여 개 라우트에 적용, HTTP 200 응답 안에 담긴 실패 상태도 프론트엔드에서 같은 오류 흐름으로 처리",
                  "채팅·에러·토스트 등 전역 Context 상태를 Zustand 스토어로 옮기고, TanStack Query를 처음 도입해 세션·회원정보 등 서버 데이터 조회에 적용 (초기 대화 생성 중복 호출·전송 버튼 연타 방지)",
                  "LG전자 페이지에 챗봇 번들을 붙여 실행하는 진입 구조와 실패 시 안내 화면, 요청 취소를 지원하는 공통 HTTP 클라이언트 개발",
                  "@microsoft/fetch-event-source 도입으로 AI 답변 스트리밍 연결 안정성 향상",
                ],
              },
              {
                category: "사용성·웹 접근성",
                items: [
                  "모달·포털·다이얼로그가 열리고 닫힐 때 초점을 이동·복원하는 공통 훅과 FocusPortal을 만들어 10여 개 화면에 적용",
                  "챗봇 팝업이 닫힐 때 대화와 로그인 상태를 부모 창에 넘겨 두고, 다시 열면 로그인 상태가 같을 때만 이전 대화 복원",
                  "iOS WebView에서 창을 닫을 때 beforeunload가 동작하지 않는 문제를 pagehide·visibilitychange 이벤트로 나눠 대응",
                  "쿠키로 로그인 여부를 바로 판별해 팝업을 열자마자 챗봇의 첫 메시지가 나오도록 개선",
                ],
              },
              {
                category: "개발 환경·협업",
                items: [
                  "Husky·Commitlint를 도입하고 공통 ESLint 설정(packages/eslint-config)을 전 워크스페이스에 적용해 커밋·코드 규칙 통일",
                  "인프라팀과 응답 헤더·캐싱·정적 자원 호스팅·배포 방식을, 기획팀과 초기 로딩 시간·설문 진입·외부 페이지 열기 방식을 협의",
                  "CORS, Kong Gateway 쿠키 크기 제한(8KB)처럼 프론트엔드만으로 풀 수 없는 문제를 근거와 함께 정리해 인프라팀과 해결",
                  "Fosslight_dependency 및 license-checker를 활용한 오픈소스 라이선스 점검 및 문서화",
                ],
              },
            ],
          },
        },
        {
          title: "Frontier CLI - React 프로젝트 스캐폴딩 도구",
          period: "2024. 03. ~ 2024. 04.",
          role: "CLI 도구 개발",
          description: "회사 내부 과제용 React 프로젝트 스캐폴딩 도구",
          tags: ["JavaScript", "Node.js", "Commander.js", "Express.js", "React"],
          details: {
            overview: "회사 내부 과제용 React 프로젝트 스캐폴딩 CLI 도구 개발",
            techStack: [
              "JavaScript",
              "Node.js",
              "Commander.js",
              "Express.js",
              "React",
              "Lerna",
              "prompts",
              "cross-spawn",
              "fs-extra",
            ],
            achievements: [
              {
                category: "Create React App(CRA) 소스 분석 및 자체 CLI 도구 구현",
                items: [
                  "CRA 동작 원리 분석을 통해 프로젝트 스캐폴딩 CLI 설계 및 개발",
                  "Commander.js 기반 CLI 인터페이스 구현 (옵션 파싱, arguments 처리, 도움말 출력)",
                  "--template, --templateFolder 옵션으로 JavaScript/TypeScript 템플릿 선택 기능",
                ],
              },
              {
                category: "대화형 프롬프트 기반 프로젝트 설정",
                items: [
                  "prompts 라이브러리로 Default/Manual 모드 분기 처리 구현",
                  "Manual 모드: 사용자가 모듈 및 UI 라이브러리 직접 선택",
                  "Default 모드: GitHub 저장소에서 템플릿 다운로드 등 의존성 자동 설치",
                ],
              },
              {
                category: "크로스 플랫폼 호환성 및 자동화",
                items: [
                  "cross-spawn 적용으로 Windows/Mac/Linux 환경 호환성 확보",
                  "yarn/npm 자동 감지 후 의존성 설치 분기 처리",
                  "Node.js 버전 검증 로직 구현 (v14 미만 차단)",
                ],
              },
              {
                category: "CRA 템플릿 제작 및 프로젝트 초기화 자동화",
                items: [
                  "JavaScript/TypeScript 두 가지 버전의 CRA 커스텀 템플릿 제작",
                  "fs-extra로 템플릿 복사 및 프로젝트 구조 자동 생성",
                ],
              },
              {
                category: "웹 UI 대시보드 개발 (CLI-UI)",
                items: [
                  "Express.js 기반 로컬 서버로 웹 UI (React + Semantic UI 풀) 제공",
                  "CLI 없이도 브라우저에서 프로젝트 생성 가능하도록 개선",
                ],
              },
              {
                category: "모노레포 구조 설계",
                items: [
                  "Lerna 기반 모노레포로 @frontier/cli, @frontier/cli-shared-utils 패키지 분리",
                  "공통 유틸리티(브라우저 실행, 패키지 매니저 감지) 모듈화",
                ],
              },
            ],
          },
        },
        {
          title: "신세계백화점 디지털스토어 구축",
          period: "2023. 05. ~ 2023. 12.",
          role: "Fullstack Developer",
          description:
            "신세계백화점 앱 리뉴얼과 백오피스 구축에서 브랜드·콘텐츠 운영 화면과 앱 서비스 API 개발",
          tags: ["React", "TypeScript", "React Admin", "Zustand", "Spring Boot"],
          details: {
            overview: "신세계백화점 앱 리뉴얼 및 백오피스 관리 시스템 구축",
            techStack: [
              "React",
              "TypeScript",
              "React Admin",
              "Emotion",
              "Zustand",
              "Spring Boot",
              "MyBatis",
              "MySQL",
            ],
            achievements: [
              {
                category: "백오피스 업무 화면 개발",
                items: [
                  "React Admin 기반 백오피스에서 브랜드 관리와 앱 메인 콘텐츠 운영 화면 개발",
                  "이미지 위 좌표에 상품을 연결하는 공통 편집 컴포넌트 구현 (브랜드 변경 시 기존 매핑 초기화, 중복 좌표 문제 보완)",
                  "브랜드 관리 화면의 읽기 권한과 생성·수정·삭제 권한을 화면과 API에 나눠 적용해 역할별 작업 범위 구분",
                  "이미지/동영상 첨부 및 대체텍스트 입력 개발",
                ],
              },
              {
                category: "앱 서비스 API 개발",
                items: [
                  "브랜드 Pick과 고객별 추천 브랜드, 브랜드 팔로우 목록 조회 API 개발",
                  "라이브 방송 알림 예약·취소와 카카오 알림톡 발송 로직 구현",
                  "인기 브랜드 순위와 브랜드·배너 활동 통계 조회 API 개발",
                ],
              },
              {
                category: "앱 화면 개발 및 사용자 경험 개선",
                items: [
                  "전시상품 상세·브랜드 찾기 화면 개발 참여, 팔로우 변경이 상태와 카운트에 즉시 반영되도록 처리",
                  "뒤로가기 후 탐색(스크롤) 위치 복원",
                  "React Query + Context Provider 조합으로 리렌더링 문제 해결",
                ],
              },
            ],
          },
        },
        {
          title: "신한은행 NewApp(Sol) 디지털 체질개선",
          period: "2022. 02. ~ 2022. 10.",
          role: "선도개발 (공통 컴포넌트)",
          description:
            "선도개발 인원으로 참여해 여러 화면에서 재사용할 공통 컴포넌트와 사용 예제를 만들고, 화면 개발자들이 같은 UI를 일관되게 구현하도록 지원",
          tags: ["React", "JavaScript", "Redux", "Storybook"],
          details: {
            overview: "신한은행 디지털 체질개선 NewApp(Sol) 프로젝트 선도개발",
            techStack: [
              "JavaScript",
              "React",
              "Redux",
              "Storybook",
              "Webpack",
              "SCSS",
            ],
            achievements: [
              {
                category: "공통 컴포넌트 개발",
                items: [
                  "공통 파트 담당자로서 화면설계서 분석 및 공통 컴포넌트 추출 및 개발",
                  "Atomic Design 패턴 적용하여 bottom-up 방식으로 재사용 가능한 컴포넌트 설계",
                  "Drawer, Calendar, Slider 등 npm 라이브러리 분석 후 신한은행 스타일 맞춤 개발",
                  "다양한 use case 대응을 위한 props 설계 및 prop-types로 타입 가이드 제공",
                ],
              },
              {
                category: "개발자 협업 효율성 향상",
                items: [
                  "컴포넌트별 Storybook과 Example Page 작성으로 페이지 개발자 지원",
                  "회원가입, 이체 관련 웹뷰 화면 template 및 커스텀 훅 개발",
                ],
              },
              {
                category: "성능 최적화",
                items: [
                  "webpack-bundle-analyzer로 청크 구성을 분석해 라우트 단위 동적 로딩과 청크 분리 적용",
                  "Modal, Drawer를 app.jsx에 전역 선언 후 redux + custom hooks로 호출하여 코드 간결화",
                  "AOS, IOS 각각 Input 클릭 이벤트에 따른 커스텀 보안키패드 show/hide 동작 로직 구현",
                ],
              },
            ],
          },
        },
        {
          title: "LG화학 석유화학 생산/품질 정보화",
          period: "2019. 08. ~ 2021. 08.",
          role: "Fullstack Developer",
          description: "LG화학 전사적 MES 생산시스템 구축 및 운영",
          tags: ["#협업", "#생산성개선", "#고객경험"],
          details: {
            overview: "LG화학 여수공장 MES 생산시스템 구축 및 운영",
            techStack: [
              "C#",
              "ASP.NET",
              "JavaScript",
              "jQuery",
              "MS-SQL",
              "Chart.js",
              "RealGrid",
            ],
            achievements: [
              {
                category: "현업 중심 UX 개선",
                items: [
                  "현업과 직접 소통하며 생산관리 업무 프로세스 개선",
                  "엑셀 복사/붙여넣기로 grid입력 가능하게 개발",
                  "Undo, 수정, 에러, 등 여러 케이스에 대한 로직 구현하여 현업 업무 효율성 증가",
                ],
              },
              {
                category: "생산성 도구 개발 - 배포 자동화",
                items: [
                  "C# 배포 관리 프로그램 개발 (10개 서버 자동 배포 + 롤백)",
                  "배포 시간 1시간 -> 10분으로 단축 및 롤백 상황 대응",
                ],
              },
              {
                category: "모니터링 시스템 구축",
                items: [
                  "C# 으로 이벤트 로그 수집 및 DB에 적재하는 프로그램 개발",
                  "Chart.js + RealGrid 기반 관리자 대시보드 개발 및 에러 케이스 해결 내용을 기록할 수 있도록 기능 개발",
                  "장애 인지: 30분 -> 5분, 에러 처리: 30분 -> 10분",
                  "장애 90%, 대응시간 감소에 기여하여 팀 내 올해의 프로젝트로 선정되고 타 운영팀에서도 4년 이상 해당 기능 적극 활용",
                ],
              },
              {
                category: "성능 개선",
                items: [
                  "SQL 재귀로 자재 관계도 계산 로직 개선",
                  "DB 부하가 큰 프로시저 분리 및 C# LINQ 활용",
                ],
              },
            ],
          },
        },
      ],
    },
  ],

  projects: [
    {
      title: "Loado v2 Renew - 로스트아크 아이템 시세 정보 플랫폼",
      description:
        "체계적인 아키텍처와 성능 모니터링 시스템을 갖춘 로스트아크 게임 정보 제공 플랫폼",
      tags: [
        "React",
        "TypeScript",
        "Vite",
        "React Query",
        "Zustand",
        "Material UI",
        "MongoDB",
      ],
      link: "https://github.com/biglol10/loado-v2-frontend-renew",
      period: "2024. 11. ~ 2025. 05.",
      details: {
        overview:
          "기존 로스트아크 정보 사이트를 전면 리팩토링하여 고급 아키텍처와 성능 최적화를 적용한 프로젝트",
        techStack: [
          "React 18",
          "TypeScript",
          "Vite",
          "React Query",
          "Zustand",
          "Material UI",
          "Axios",
          "i18next",
        ],
        achievements: [
          {
            category: "체계적인 캐싱 전략 설계 및 구현",
            items: [
              "React Query 기반 계층적 캐싱 시스템 구축 (정적/중간/동적/사용자 데이터별 차별화)",
              "리소스별 최적화된 staleTime 및 gcTime 설정으로 불필요한 API 호출 최소화",
              "Cache Key 관리 시스템 구축으로 일관된 캐시 무효화 전략 구현",
              "캐싱 설정 유틸리티(getCachingConfig) 개발로 개발자 편의성 향상",
            ],
          },
          // {
          //   category: "실시간 성능 모니터링 시스템 구축",
          //   items: [
          //     "페이지 로드 성능 자동 측정 (FCP, LCP, CLS, FID 등 Core Web Vitals)",
          //     "API 호출 성능 추적 시스템 구현 (응답 시간, 상태 코드, 엔드포인트별 분석)",
          //     "컴포넌트 렌더링 성능 측정 훅(useRenderPerformance) 개발",
          //     "메모리 사용량 모니터링 및 실시간 성능 대시보드 제공",
          //     "useMonitoredQuery 훅으로 React Query 성능 자동 추적",
          //   ],
          // },
          {
            category: "확장 가능한 프로젝트 아키텍처",
            items: [
              "기능별 모듈화된 디렉토리 구조 설계 (apis, components, pages, store, utils 분리)",
              "Zustand 기반 전역 상태 관리로 prop drilling 제거",
              "TypeScript 타입 시스템을 통한 런타임 에러 사전 방지",
              "i18next를 활용한 다국어 지원 시스템 구축",
            ],
          },
          {
            category: "개발 생산성 향상",
            items: [
              "Vite 빌드 시스템 도입으로 HMR 및 빌드 속도 최적화",
              "Husky를 활용한 pre-commit 훅 설정으로 코드 품질 관리",
              "ESLint 및 Prettier 설정으로 일관된 코드 스타일 유지",
              "MSW(Mock Service Worker)를 활용한 API 모킹으로 독립적인 프론트엔드 개발 환경 구축",
            ],
          },
          {
            category: "성능 최적화 및 사용자 경험",
            items: [
              "React Query의 Prefetching 전략으로 사용자 경험 개선",
              "번들 사이즈 분석 및 최적화 (bundleReport 디렉토리 활용)",
              "Code Splitting 및 Lazy Loading 적용으로 초기 로딩 속도 개선",
              "Material UI 테마 커스터마이징으로 일관된 디자인 시스템 구축",
            ],
          },
          {
            category: "품질 관리 및 베스트 프랙티스",
            items: [
              "환경별 설정 분리 (local, dev, prod) 및 환경 변수 관리",
              "절대 경로 import 설정으로 코드 가독성 향상",
              "API 에러 핸들링 및 재시도 로직 구현",
              "성능 모니터링 데이터 기반 지속적인 최적화 수행",
            ],
          },
        ],
      },
    },
    {
      title: "DTech - 팀 협업 도구",
      description:
        "Slack 클론 기반의 팀 스킬셋 대시보드와 실시간 채팅을 제공하는 협업 플랫폼 (현재 Next.js + Spring Boot 구조로 다시 만드는 중)",
      tags: [
        "Next.js",
        "TypeScript",
        "Redux Toolkit",
        "Socket.io",
        "Express",
        "MySQL",
        "AWS EC2",
        "AWS RDS",
      ],
      link: "https://github.com/biglol10/DTech_FE",
      demoLink: "https://dtech-app.vercel.app",
      period: "2022. 05. ~ 2022. 10.",
      details: {
        overview: "팀원 스킬셋 현황 파악과 실시간 채팅을 통한 팀 내 협업 도구",
        techStack: [
          "JavaScript",
          "React",
          "Next.js",
          "TypeScript",
          "Redux Toolkit",
          "Socket.io",
          "SCSS",
          "Express",
          "MySQL",
          "AWS",
        ],
        achievements: [
          {
            category: "아키텍처 설계 및 프로젝트 설정",
            items: [
              "Slack UI를 기반으로 한 디자인 시스템 설계 및 Figma로 팀원과 디자인 공유",
              "Webpack, TypeScript 설정 및 개발/운영 환경 분리 (basePath, 절대경로)",
              "Next.js Image 최적화를 위한 domains 등록 및 ESLint/Prettier 설정",
            ],
          },
          {
            category: "재사용 가능한 컴포넌트 시스템",
            items: [
              "Atomic Design 패턴 적용으로 UI 라이브러리 구축 (bottom-up 방식)",
              "Storybook 작성 및 절대경로 설정으로 컴포넌트 공유 및 테스트 용이성 확보",
              "SASS-loader 적용 시 디버깅을 위해 hash 클래스명 앞에 컴포넌트명 자동 추가",
            ],
          },
          {
            category: "성능 최적화",
            items: [
              "Next.js Image 컴포넌트 및 data pre-fetching, SSR 기법으로 Lighthouse 성능 90점 이상 달성",
              "채팅 페이지 초기 로딩 시 일주일 치 대화내역만 표시 후 필요시 이전 내용 로드하여 성능 50% 개선",
              "IntersectionObserver를 이용한 이미지 lazy loading으로 렌더링 성능 개선",
            ],
          },
          {
            category: "Next.js 고급 기능 활용",
            items: [
              "middleware.ts를 이용한 미인증 사용자 접근 제한",
              "Quill 기반 Slack 스타일의 커스텀 에디터 개발",
              "Dynamic Layout 적용 및 _app.tsx, _document.tsx 커스터마이징",
              "SEO 최적화를 위한 semantic tag 및 meta 태그 설정",
            ],
          },
          {
            category: "실시간 채팅 및 주요 기능",
            items: [
              "Socket.io를 이용한 실시간 개인/그룹 채팅 구현",
              "팀 스킬셋 현황 대시보드 및 데이터 시각화",
              "대화방 생성, 멤버 초대, 알림 시스템 구현",
            ],
          },
          {
            category: "배포 및 인프라",
            items: [
              "Vercel을 통한 프론트엔드 배포",
              "Docker + AWS EC2로 백엔드 서비스 구축",
              "Route53 + CloudFront를 이용한 HTTPS 적용",
            ],
          },
        ],
      },
    },
  ],

  education: [
    {
      school: "고려대학교",
      major: "통계학과",
      period: "2010. 03. ~ 2018. 08.",
    },
  ],

  certifications: [
    {
      name: "SQL 개발자",
      issuer: "한국데이터베이스진흥원",
      date: "2023. 04.",
    },
    {
      name: "TensorFlow Developer Certificate",
      issuer: "TensorFlow",
      date: "2022. 04.",
    },
  ],

  languages: [
    { name: "영어", level: "원어민 수준" },
    { name: "러시아어", level: "일상 회화 가능" },
  ],
};
