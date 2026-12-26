// 이력서 내용. 이 파일을 고치고 `node src/build.mjs` 를 돌리면 index.html(한국어)과 en.html(영어), PDF 네 개가 함께 바뀐다.
//
// 항목 쓰는 법
//   y    연도. 2026 = 그해 실적, [2024, 2025] = 기간, [2024, null] = 지금도 하는 일
//   row  맨 위 연도표에서 칠할 줄 (rows 의 id)
//   n    그해 실적 수로 셀 개수. 안 쓰면 한 해짜리는 1, 기간은 0
//        0 은 아래쪽 기록에 이미 들어 있어 세지 않는다는 뜻, { 2019: 2, 2020: 1 } 은 해마다 다른 개수
//   key  대표 실적이면 true (검은 네모가 붙고 '대표 실적' 보기에 나온다)
//   core 네모 없이 '대표 실적' 보기에만 함께 나오는 항목
//   wip  집필 중인 책이면 true (맨 위 연도표 설명에 '집필 중'이 붙는다). 책이 나오면 wip 을 지우고 y 를 나온 해로 바꾼다
//   t 제목 / d 기관·저자·설명 / r 오른쪽 칸(역할·구분) : [한국어, 영어], 두 언어가 같으면 글자 하나만
//   url 제목에 거는 주소, doi 논문 DOI, cite 인용 복사에 쓸 문장 [한국어, 영어]
//
// 강의 하나하나는 lectures.mjs, 심사·자문 하나하나는 service.mjs 에 한 줄씩 적는다.
import { lectures } from './lectures.mjs';
import { services } from './service.mjs';

export const years = { from: 2015, to: 2026 };
export const updated = ['2026년 12월 26일', '26 December 2026'];

export const person = {
  name: ['김도용', 'Doyong Kim'],
  other: ['Doyong Kim', '김도용'],
  posts: [
    ['인천석정초등학교 교사', 'Teacher, Incheon Seokjeong Elementary School'],
    ['가천대학교 교육대학원 AI융합전공 겸임교수', 'Adjunct Professor of AI Convergence Education, Gachon University'],
  ],
  field: [
    '초등 정보·AI 교육, 컴퓨팅 사고력, 정보영재교육, 교원 연수, 교육정책',
    'Computing and AI education in primary schools, computational thinking, gifted education in informatics, teacher development, education policy',
  ],
  links: [
    { t: 'emelmuse@gmail.com', url: 'mailto:emelmuse@gmail.com' },
    { t: 'ORCID', url: 'https://orcid.org/0009-0001-9832-1771' },
    { t: 'Instagram', url: 'https://www.instagram.com/turingisback/' },
  ],
};

export const rows = [
  { id: 'school', to: 'career', t: ['초등학교', 'School teaching'], say: ['2015년부터 교사, 현재 인천석정초등학교', 'Teacher since 2015, now at Incheon Seokjeong Elementary School'] },
  { id: 'univ', to: 'career', t: ['대학 강의', 'University teaching'], say: ['가천대학교 교육대학원 겸임교수, 경인교육대학교 강사', 'Gachon University, Gyeongin National University of Education'] },
  { id: 'papers', to: 'papers', t: ['논문', 'Papers'], say: ['국제학술지 1편, 국내 학술지 6편, 석사학위논문', 'One international and six Korean journal articles, master’s thesis'] },
  { id: 'talks', to: 'talks', t: ['학술대회 발표', 'Conference papers'], say: ['한국인공지능교육학회, 한국컴퓨터교육학회, KCC', 'Korean associations of AI education and computer education, KCC'] },
  { id: 'books', to: 'books', t: ['저서·번역서', 'Books'], say: ['『챗GPT와 썸타기』 2023 세종도서 학술부문 선정', 'Eight books, nine editions of Bebras past papers, two translations'] },
  { id: 'materials', to: 'materials', t: ['교재·자료', 'Teaching materials'], say: ['초등 인공지능 교과서, 교육청 자료, 「행복한 교육」 연재', 'Primary AI textbook, teaching guides, a magazine series'] },
  { id: 'bebras', to: 'bebras', t: ['비버챌린지', 'Bebras Challenge'], say: ['국제 문항 워크숍 출제 문항 13개, 운영위원', 'Thirteen tasks for the international workshops'] },
  { id: 'gifted', to: 'gifted', t: ['영재교육', 'Gifted education'], say: ['한국교육개발원 영재성 검사 개발, SW영재학급 운영', 'KEDI assessment development, software classes for gifted pupils'] },
  { id: 'training', to: 'training', t: ['연수·강연', 'Training and talks'], say: ['2017년부터 강의 500여 회, 콜롬비아·스리랑카 교원 연수', 'Some 500 sessions since 2017, teachers from Colombia and Sri Lanka'] },
  { id: 'projects', to: 'projects', t: ['연구·개발', 'Projects'], say: ['연구 과제, 교사연구회, 원격연수, 수업용 웹 프로그램', 'Research projects, teacher groups, online courses, software'] },
  { id: 'service', to: 'service', t: ['위원·자문', 'Service'], say: ['국가교육위원회 특별위원회, AI디지털교과서 심의', 'National Education Commission, review of AI digital textbooks'] },
  { id: 'awards', to: 'awards', t: ['수상', 'Awards'], say: ['교육부장관 표창, SW교육 우수사례 공모전 최우수', 'Minister of Education commendation, best-practice award'] },
];

export const sections = [
  // ───────────────────────── 경력·학력
  {
    id: 'career', t: ['경력·학력', 'Posts and education'],
    groups: [
      {
        t: ['재직', 'Posts'],
        items: [
          { y: [2026, null], core: true, row: 'univ', t: ['가천대학교 교육대학원 AI융합전공', 'AI Convergence Education, Graduate School of Education, Gachon University'], r: ['겸임교수', 'Adjunct professor'] },
          { y: [2024, null], core: true, row: 'univ', t: ['경인교육대학교 컴퓨터교육과', 'Department of Computer Education, Gyeongin National University of Education'], d: ['AI창의컴퓨팅(2024~2026학년도 1·2학기), 생활과학교육실습(2024학년도 1학기)', 'AI Creative Computing (both semesters, 2024–2026), Practical Life Science Education (first semester, 2024)'], r: ['강사', 'Lecturer'] },
          { y: [2023, null], core: true, t: ['인공지능교육연구소', 'AI Education Research Institute'], d: ['AI·컴퓨팅 교육 연구, 교육 콘텐츠 개발', 'Research on AI and computing education, educational content'], r: ['연구원', 'Researcher'] },
          { y: [2019, null], core: true, row: 'school', t: ['인천석정초등학교', 'Incheon Seokjeong Elementary School'], r: ['교사', 'Teacher'] },
          { y: [2015, 2019], core: true, row: 'school', t: ['인천먼우금초등학교', 'Incheon Meonugeum Elementary School'], r: ['교사', 'Teacher'] },
        ],
      },
      {
        t: ['학력과 자격', 'Education'],
        items: [
          { y: 2026, core: true, t: ['경인교육대학교 교육전문대학원 컴퓨터교육', 'Computer Education, Gyeongin National University of Education'], r: ['박사 수료', 'Doctoral coursework completed'] },
          { y: 2019, core: true, t: ['경인교육대학교 교육전문대학원 융합교육', 'Convergence Education, Gyeongin National University of Education'], r: ['융합교육학 석사', 'Master’s degree'] },
          { y: 2018, core: true, t: ['초등학교 정교사(1급)', 'Grade 1 Primary School Teacher Certificate'], r: ['교원 자격', 'Teaching licence'] },
          { y: 2015, core: true, t: ['경인교육대학교 초등교육(과학)', 'Primary Education (Science), Gyeongin National University of Education'], r: ['초등교육학 학사', 'Bachelor’s degree'] },
        ],
      },
    ],
  },

  // ───────────────────────── 논문
  {
    id: 'papers', t: ['논문', 'Papers'],
    groups: [
      {
        t: ['학술지', 'Journal articles'],
        items: [
          {
            y: 2026, row: 'papers', key: true, doi: '10.1080/10494820.2026.2701430',
            t: 'Exploring the role of automated feedback in programming education: a systematic literature review', tl: 'en',
            d: 'Jung, Y., Lee, Y., Bae, J., **Kim, D.**, Choi, H., Kang, M., & Lee, U. *Interactive Learning Environments, 34*(10), 7989–8015.', dl: 'en',
            r: ['국제학술지', 'International'],
            cite: 'Jung, Y., Lee, Y., Bae, J., Kim, D., Choi, H., Kang, M., & Lee, U. (2026). Exploring the role of automated feedback in programming education: a systematic literature review. Interactive Learning Environments, 34(10), 7989–8015. https://doi.org/10.1080/10494820.2026.2701430',
          },
          {
            y: 2026, row: 'papers', key: true, doi: '10.32431/kace.2026.29.10.007',
            t: ['생성형 AI 활용 교양 컴퓨팅 수업에서 예비 초등교사의 서술형 답안과 수업 활동 기록 간 불일치의 방향 분석', 'An analysis of the direction of discrepancies between pre-service elementary teachers’ written responses and class activity records in a generative AI-integrated liberal arts computing course'],
            d: ['**김도용**, 한선관. 컴퓨터교육학회 논문지, 29(10), 79–88.', '**Kim, D.**, & Han, S. *The Journal of Korean Association of Computer Education, 29*(10), 79–88.'],
            r: ['KCI 등재', 'KCI indexed'],
            cite: ['김도용, 한선관. (2026). 생성형 AI 활용 교양 컴퓨팅 수업에서 예비 초등교사의 서술형 답안과 수업 활동 기록 간 불일치의 방향 분석. 컴퓨터교육학회 논문지, 29(10), 79–88. https://doi.org/10.32431/kace.2026.29.10.007', 'Kim, D., & Han, S. (2026). An analysis of the direction of discrepancies between pre-service elementary teachers’ written responses and class activity records in a generative AI-integrated liberal arts computing course. The Journal of Korean Association of Computer Education, 29(10), 79–88. https://doi.org/10.32431/kace.2026.29.10.007'],
          },
          {
            y: 2026, row: 'papers', key: true, doi: '10.32431/kace.2026.29.10.002',
            t: ['AI 챗봇과 온라인 저지를 활용한 초등 SW영재의 알고리즘 오류 인식: 학습 성찰 기록 분석', 'Error awareness in algorithm learning with AI chatbots and online judges among elementary software-gifted students: an analysis of reflective learning records'],
            d: ['**김도용**, 한선관. 컴퓨터교육학회 논문지, 29(10), 17–27.', '**Kim, D.**, & Han, S. *The Journal of Korean Association of Computer Education, 29*(10), 17–27.'],
            r: ['KCI 등재', 'KCI indexed'],
            cite: ['김도용, 한선관. (2026). AI 챗봇과 온라인 저지를 활용한 초등 SW영재의 알고리즘 오류 인식: 학습 성찰 기록 분석. 컴퓨터교육학회 논문지, 29(10), 17–27. https://doi.org/10.32431/kace.2026.29.10.002', 'Kim, D., & Han, S. (2026). Error awareness in algorithm learning with AI chatbots and online judges among elementary software-gifted students: an analysis of reflective learning records. The Journal of Korean Association of Computer Education, 29(10), 17–27. https://doi.org/10.32431/kace.2026.29.10.002'],
          },
          {
            y: 2026, row: 'papers', doi: '10.52618/aied.2026.7.2.3',
            t: ['인간-AI 협력 연구의 시기별 전환과 함의: 생성형 인공지능 전후 협력 담론의 재구성과 교육적 시사점', 'Timed transition and implications of human-AI collaborative research: reconstructing and educational implications of generative artificial intelligence before and after cooperation discussion'],
            d: ['**김도용**, 한선관. 인공지능연구 논문지, 7(2), 23–32.', '**Kim, D.**, & Han, S. *Journal of the Korean Association of Artificial Intelligence Education, 7*(2), 23–32.'],
            r: ['KCI 등재후보', 'KCI candidate'],
            cite: ['김도용, 한선관. (2026). 인간-AI 협력 연구의 시기별 전환과 함의: 생성형 인공지능 전후 협력 담론의 재구성과 교육적 시사점. 인공지능연구 논문지, 7(2), 23–32. https://doi.org/10.52618/aied.2026.7.2.3', 'Kim, D., & Han, S. (2026). Timed transition and implications of human-AI collaborative research: reconstructing and educational implications of generative artificial intelligence before and after cooperation discussion. Journal of the Korean Association of Artificial Intelligence Education, 7(2), 23–32. https://doi.org/10.52618/aied.2026.7.2.3'],
          },
          {
            y: 2026, row: 'papers', doi: '10.25020/je.2026.46.2.101',
            t: ['학교 단위 디지털 기반 교육활동 전후 초등학생의 디지털 역량 및 디지털 시민성 관련 자기보고 지표 변화', 'Changes in elementary students’ self-reported indicators of digital competence and digital citizenship before and after school-level digital education activities'],
            d: ['**김도용**, 한선관. 교육논총, 46(2), 101–113.', '**Kim, D.**, & Han, S. *Journal of Education, 46*(2), 101–113.'],
            r: ['KCI 등재', 'KCI indexed'],
            cite: ['김도용, 한선관. (2026). 학교 단위 디지털 기반 교육활동 전후 초등학생의 디지털 역량 및 디지털 시민성 관련 자기보고 지표 변화. 교육논총, 46(2), 101–113. https://doi.org/10.25020/je.2026.46.2.101', 'Kim, D., & Han, S. (2026). Changes in elementary students’ self-reported indicators of digital competence and digital citizenship before and after school-level digital education activities. Journal of Education, 46(2), 101–113. https://doi.org/10.25020/je.2026.46.2.101'],
          },
          {
            y: 2026, row: 'papers', doi: '10.52618/aied.2026.7.1.6',
            t: ['초등 정보교육에서 디자인 저널을 활용한 반성적 기록 활동과 컴퓨팅 사고력 변화', 'Reflective recording activities and computing thinking changes using design journal in elementary information education'],
            d: ['**김도용**, 한선관. 인공지능연구 논문지, 7(1), 62–71.', '**Kim, D.**, & Han, S. *Journal of the Korean Association of Artificial Intelligence Education, 7*(1), 62–71.'],
            r: ['KCI 등재후보', 'KCI candidate'],
            cite: ['김도용, 한선관. (2026). 초등 정보교육에서 디자인 저널을 활용한 반성적 기록 활동과 컴퓨팅 사고력 변화. 인공지능연구 논문지, 7(1), 62–71. https://doi.org/10.52618/aied.2026.7.1.6', 'Kim, D., & Han, S. (2026). Reflective recording activities and computing thinking changes using design journal in elementary information education. Journal of the Korean Association of Artificial Intelligence Education, 7(1), 62–71. https://doi.org/10.52618/aied.2026.7.1.6'],
          },
          {
            y: 2018, row: 'papers', doi: '10.14352/jkaie.2018.22.3.345',
            t: ['비버 챌린지 2017을 통한 초등학생들의 컴퓨팅 사고 수준 분석', 'Elementary school students’ level of computational thinking through Bebras Challenge 2017'],
            d: ['전수진, 전용주, 김슬기, **김도용**, 정인기. 정보교육학회논문지, 22(3), 345–356.', 'Jun, S., Jeon, Y., Kim, S., **Kim, D.**, & Jeong, I. *Journal of the Korean Association of Information Education, 22*(3), 345–356.'],
            r: ['KCI 등재', 'KCI indexed'],
            cite: ['전수진, 전용주, 김슬기, 김도용, 정인기. (2018). 비버 챌린지 2017을 통한 초등학생들의 컴퓨팅 사고 수준 분석. 정보교육학회논문지, 22(3), 345–356. https://doi.org/10.14352/jkaie.2018.22.3.345', 'Jun, S., Jeon, Y., Kim, S., Kim, D., & Jeong, I. (2018). Elementary school students’ level of computational thinking through Bebras Challenge 2017. Journal of the Korean Association of Information Education, 22(3), 345–356. https://doi.org/10.14352/jkaie.2018.22.3.345'],
          },
        ],
      },
      {
        t: ['학위논문', 'Thesis'],
        items: [
          { y: 2019, row: 'papers', t: ['디자인 저널을 활용한 소프트웨어 교육이 컴퓨팅 사고력에 미치는 영향', 'The effect of software education using design journals on computational thinking'], d: ['경인교육대학교 교육전문대학원, 지도교수 한선관', 'Gyeongin National University of Education, supervised by Sungwan Han'], r: ['석사학위논문', 'Master’s thesis'] },
        ],
      },
    ],
  },

  // ───────────────────────── 학술대회 발표
  {
    id: 'talks', t: ['학술대회 발표', 'Conference papers'],
    groups: [
      {
        items: [
          { y: 2026, row: 'talks', key: true, t: ['생성형 AI 활용 프로그래밍 교육에서의 인지부채 발생과 상환에 관한 탐색적 연구', 'An exploratory study of the accumulation and repayment of cognitive debt in generative AI-assisted programming education'], d: ['**김도용**, 한선관. 한국인공지능교육학회 추계학술대회 논문집, 39–47.', '**Kim, D.**, & Han, S. *Proceedings of the 2026 Autumn Conference of the Korean Association of Artificial Intelligence Education*, 39–47.'], r: ['2026.11.27', '27 November 2026'] },
          { y: 2026, row: 'talks', t: ['KBO 선수 기록을 활용한 초등 SW 영재 데이터 분석 수업 설계: 가상 트레이드 활동을 중심으로', 'Designing data analysis lessons for gifted primary software students using KBO player statistics: a simulated trading activity'], d: ['임서진, **김도용**. 한국인공지능교육학회 추계학술대회 논문집, 31–38.', 'Lim, S., & **Kim, D.** *Proceedings of the 2026 Autumn Conference of the Korean Association of Artificial Intelligence Education*, 31–38.'], r: ['2026.11.27', '27 November 2026'] },
          { y: 2026, row: 'talks', key: true, t: ['생성형 AI 활용 수학 탐구에서 프롬프트 변화와 인간의 판단: 거듭제곱 자릿수합 반복수열 탐구 사례', 'Prompt changes and human judgement in mathematical inquiry with generative AI: iterated digit sums of powers'], d: ['**김도용**, 한선관. 한국인공지능교육학회 하계학술대회, 호서대학교. 우수논문상 수상', '**Kim, D.**, & Han, S. *Summer Conference of the Korean Association of Artificial Intelligence Education*, Hoseo University. Outstanding paper award'], r: ['2026.08.22', '22 August 2026'] },
          { y: 2026, row: 'talks', key: true, t: ['AI교육 2.0 기반 초등 AI사고력 형성을 위한 블록코딩 AI 이해교육 설계', 'Designing AI literacy education through block-based coding to develop AI thinking in primary education based on AI Education 2.0'], d: ['**김도용**, 한선관. 한국컴퓨터종합학술대회(KCC 2026) 교육위원회 공동세션, 제주.', '**Kim, D.**, & Han, S. *Korea Computer Congress (KCC 2026)*, Joint Session of the Education Committee, Jeju.'], r: ['2026.06.24~26', '24–26 June 2026'] },
          { y: 2025, row: 'talks', t: ['알고리즘 학습 저널 분석을 통한 초등 영재 학생의 컴퓨팅 사고력 발달 과정 및 학습 몰입 요인 탐색', 'Exploring the development of computational thinking and learning engagement in gifted primary pupils through algorithm learning journals'], d: ['**김도용**. 2025 한국AI교육학회 포럼.', '**Kim, D.** *2025 Forum of the Korean Association of Artificial Intelligence Education*.'], r: ['포스터 제출, 2025.12.04', 'Poster submitted, 4 December 2025'] },
          { y: 2024, row: 'talks', t: ['SW영재의 프로그래밍 대회 참여 과정의 알고리즘 설계와 문제 해결 능력 분석', 'Algorithm design and problem-solving skills of software-gifted students participating in programming competitions'], d: ['**김도용**. 한국인공지능교육학회 동계학술대회.', '**Kim, D.** *Winter Conference of the Korean Association of Artificial Intelligence Education*.'], r: ['포스터, 2024.11.30', 'Poster, 30 November 2024'] },
          { y: 2024, row: 'talks', t: ['지역공동 정보영재 학생 선발을 위한 선교육 후선발 과정 교육 프로그램 개발', 'Developing a teach-first, select-later programme for choosing gifted pupils in informatics'], d: ['**김도용**. 한국인공지능교육학회 춘계학술대회.', '**Kim, D.** *Spring Conference of the Korean Association of Artificial Intelligence Education*.'], r: ['포스터, 2024.05.18', 'Poster, 18 May 2024'] },
          { y: 2023, row: 'talks', t: ['블록코딩(Entry) 이미지 인식기능을 이용한 제스처 기반 HCI 체험 수업 설계', 'Designing gesture-based human–computer interaction lessons using image recognition in Entry block coding'], d: ['**김도용**. 한국인공지능교육학회 동계학술대회.', '**Kim, D.** *Winter Conference of the Korean Association of Artificial Intelligence Education*.'], r: ['포스터, 2023.12.09', 'Poster, 9 December 2023'] },
          { y: 2023, row: 'talks', t: ['컴퓨터과학에서의 복잡도 개념을 위한 액션 컴퓨팅 교육 전략 제안', 'An action computing strategy for teaching the concept of complexity in computer science'], d: ['**김도용**. 한국인공지능교육학회 하계학술대회.', '**Kim, D.** *Summer Conference of the Korean Association of Artificial Intelligence Education*.'], r: ['포스터, 2023.08.04', 'Poster, 4 August 2023'] },
          { y: 2023, row: 'talks', t: ['메타버스를 활용한 초등 역사교육의 실재', 'Teaching history in the metaverse: a case from primary school'], d: ['**김도용**. 역사와교육학회 춘계학술대회, 동국대학교.', '**Kim, D.** *Spring Conference of the Society for History and Education*, Dongguk University.'], r: ['2023.05.20', '20 May 2023'] },
          { y: 2023, row: 'talks', t: ['2022 비버챌린지 결과를 중심으로 한 참여 현황 및 문항별 정답률 분석', 'Analysis of participation and item-level accuracy in the 2022 Bebras Challenge'], d: ['김슬기, **김도용**, 전용주, 정상수, 김동윤. 한국컴퓨터교육학회 학술발표논문집, 27(1).', 'Second of five authors. *Conference Proceedings of the Korean Association of Computer Education, 27*(1).'], r: ['2023.01.26~27', '26–27 January 2023'] },
          { y: 2023, row: 'talks', t: ['비버챌린지 2022 도전하기 문항과 2015 개정 및 2022 개정 정보과 교육과정의 연계성 분석', 'Analysis of the alignment between the Bebras Challenge 2022 tasks and the 2015 and 2022 revised informatics curricula'], d: ['전용주, 김슬기, 정상수, **김도용**, 김동윤. 한국컴퓨터교육학회 학술발표논문집, 27(1).', 'Fourth of five authors. *Conference Proceedings of the Korean Association of Computer Education, 27*(1).'], r: ['2023.01.26~27', '26–27 January 2023'] },
          { y: 2021, row: 'talks', t: ['언제나 몇 번이라도 소프트웨어 교육!', 'Software education, again and again!'], d: ['**김도용**. 한국컴퓨터교육학회 학술발표대회논문집.', '**Kim, D.** *Conference Proceedings of the Korean Association of Computer Education*.'] },
          { y: 2021, row: 'talks', t: ['비버챌린지를 활용한 SW교사 연수', 'Software teacher professional development using the Bebras Challenge'], d: ['2인 공동, 교신저자. 한국컴퓨터교육학회 학술발표대회논문집.', 'Two authors, corresponding author. *Conference Proceedings of the Korean Association of Computer Education*.'] },
        ],
      },
    ],
  },

  // ───────────────────────── 저서·번역서
  {
    id: 'books', t: ['저서·번역서', 'Books'],
    shelf: {
      kind: 'covers',
      list: [
        { img: 'book-chatgpt.jpg', alt: ['챗GPT와 썸타기', 'Getting to Know ChatGPT'], url: 'https://www.yes24.com/Product/Goods/119123772' },
        { img: 'book-gather.jpg', alt: ['초보쌤의 게더타운 입문수기', 'A Beginner Teacher’s Adventures in Gather Town'], url: 'https://www.yes24.com/Product/Goods/110039198' },
        { img: 'book-mom.jpg', alt: ['엄마, 학교 다녀오겠습니다', 'Mum, I’m Off to School'], url: 'https://www.yes24.com/Product/Goods/97411587' },
        { img: 'book-coding.jpg', alt: ['코딩 대탐험 1', 'Coding Adventure 1'], url: 'https://www.yes24.com/Product/Goods/60539961' },
        { img: 'book-bebras.jpg', alt: ['비버챌린지 Ⅰ', 'Bebras Challenge I'], url: 'https://www.yes24.com/Product/Goods/63345386' },
      ],
    },
    groups: [
      {
        t: ['저서', 'Books'],
        items: [
          { y: 2023, row: 'books', key: true, url: 'https://www.yes24.com/Product/Goods/119123772', t: ['챗GPT와 썸타기', 'Getting to Know ChatGPT'], d: ['성안당. 2023 세종도서 학술부문 선정, 2024년 개정증보판', 'BM Seongandang. Selected as a 2023 Sejong Book (academic category), revised edition 2024'], r: ['6인 공저', 'Six authors'] },
          { y: 2023, row: 'books', url: 'https://www.yes24.com/Product/Goods/124042999', t: ['틴커리어 내 진로를 찾아줘', 'Teen Career: Find My Future Career'], d: ['연두에디션', 'Yeondoo Edition'], r: ['3인 공저', 'Three authors'] },
          { y: 2022, row: 'books', url: 'https://www.yes24.com/Product/Goods/110039198', t: ['초보쌤의 게더타운 입문수기', 'A Beginner Teacher’s Adventures in Gather Town'], d: ['소프트웨어놀이연구소', 'Software Play Research Institute'], r: ['5인 공저', 'Five authors'] },
          { y: 2021, row: 'books', key: true, url: 'https://www.yes24.com/Product/Goods/97411587', t: ['엄마, 학교 다녀오겠습니다', 'Mum, I’m Off to School'], d: ['생능출판사. 초등학교 1학년 교실 이야기', 'Saengneung Publishing. Essays from a Grade 1 classroom'], r: ['단독', 'Sole author'] },
          { y: 2021, row: 'books', key: true, url: 'https://doi.org/10.979.11974583/16', t: ['인공지능은 처음이라', 'New to Artificial Intelligence'], d: ['알고리마', 'Algorima'], r: ['4인 공저, 제1저자', 'First of four authors'] },
          { y: 2018, row: 'books', key: true, url: 'https://www.yes24.com/Product/Goods/60539961', t: ['코딩 대탐험 1', 'Coding Adventure 1'], d: ['생능출판사. 2018 우수과학도서 선정', 'Saengneung Publishing. 2018 Outstanding Science Book, Korea Foundation for the Advancement of Science and Creativity (KOFAC)'], r: ['2인 공저, 글', 'Text, two authors'] },
        ],
      },
      {
        t: ['집필 중', 'In preparation'],
        items: [
          { y: [2026, null], row: 'books', wip: true, t: ['컴퓨터를 만든 물음들', 'The Questions That Made the Computer'], d: ['『데이터로 학습한다는 착각』 1권', '*The Illusion of Learning from Data*, volume 1'], r: ['4인 공저, 제1저자', 'First of four authors'] },
          { y: [2026, null], row: 'books', wip: true, t: ['거대한 튜링 테스트', 'The Giant Turing Test'], d: ['『데이터로 학습한다는 착각』 2권', '*The Illusion of Learning from Data*, volume 2'], r: ['4인 공저, 제1저자', 'First of four authors'] },
          { y: [2026, null], row: 'books', wip: true, t: ['미트 프록시', 'Meat Proxy'], d: ['『데이터로 학습한다는 착각』 3권', '*The Illusion of Learning from Data*, volume 3'], r: ['4인 공저, 제1저자', 'First of four authors'] },
          { y: [2026, null], row: 'books', wip: true, t: ['제로샷에서 시작한 인류문명', 'Human Civilisation Began with Zero-Shot'], d: ['『데이터로 학습한다는 착각』 4권', '*The Illusion of Learning from Data*, volume 4'], r: ['4인 공저, 제1저자', 'First of four authors'] },
        ],
      },
      {
        t: ['비버챌린지', 'Bebras Challenge series'],
        items: [
          { y: [2018, 2025], row: 'books', n: { 2018: 1, 2019: 2, 2020: 1, 2021: 1, 2022: 1, 2024: 1, 2025: 2 }, t: ['비버챌린지 기출문제집', 'Bebras Challenge Past Papers'], d: ['2017년도판부터 2025년도판까지 해마다 발간. 한국비버챌린지 지음, 생능출판사', 'Yearly editions from 2017 to 2025. By Bebras Korea, Saengneung Publishing'], r: ['출제, 집필', 'Task writer, author'] },
          { y: 2019, row: 'books', t: ['비버챌린지 Ⅱ: 비버챌린지로 배우는 소프트웨어 초등학교 교사용 지도서', 'Bebras Challenge II: Learning Software with Bebras, Teacher’s Guide for Primary Schools'], d: ['한국비버챌린지 지음, 생능출판사', 'By Bebras Korea, Saengneung Publishing'], r: ['공동 집필', 'Co-author'] },
          { y: 2018, row: 'books', url: 'https://www.yes24.com/Product/Goods/63345386', t: ['비버챌린지 Ⅰ: 컴퓨팅 사고로 즐기는 정보과학!', 'Bebras Challenge I: Enjoying Informatics Through Computational Thinking'], d: ['생능출판사', 'Saengneung Publishing'], r: ['공동 집필', 'Co-author'] },
        ],
      },
      {
        t: ['번역서', 'Translations'],
        items: [
          { y: 2019, row: 'books', url: 'http://computing.or.kr/wp-content/uploads/2019/08/00-%EC%84%9C%EC%96%B8-%EC%A0%80%EC%9E%90%EC%9D%98%EA%B8%80-1.pdf', t: ['Mindstorms', 'Mindstorms (Korean translation)'], d: ['Seymour Papert 지음, 미래인재연구소', 'By Seymour Papert, Future Talent Research Institute'], r: ['공역', 'Co-translator'] },
          { y: 2018, row: 'books', url: 'https://inventtolearn.com/paperts-8-big-ideas-korean-translation/', t: ['Papert’s 8 Big Ideas', 'Papert’s 8 Big Ideas (Korean translation)'], d: ['Gary Stager 지음, Invent to Learn', 'By Gary Stager, Invent to Learn'], r: ['공역', 'Co-translator'] },
        ],
      },
    ],
  },

  // ───────────────────────── 교재·자료
  {
    id: 'materials', t: ['교재·자료', 'Teaching materials'],
    groups: [
      {
        t: ['교과서·교재', 'Textbooks and course books'],
        items: [
          { y: [2026, null], row: 'materials', wip: true, t: ['초·중·고 인공지능 교재', 'Course books on artificial intelligence, primary to high school'], d: ['인공지능교육연구소', 'AI Education Research Institute'], r: ['공동 집필 중', 'Co-author, in preparation'] },
          { y: 2026, row: 'materials', t: ['AI 직무역량', 'AI Skills for Work'], d: ['늘봄·방과후 강사 연수 교재, 호서대학교 앵커늘봄총괄센터', 'Course book for after-school instructors, Hoseo University'], r: ['집필', 'Author'] },
          { y: 2026, row: 'materials', t: ['영재교육 담당교원 심화연수 교재', 'Course book for advanced training in gifted education'], d: ['한국교육개발원', 'Korean Educational Development Institute (KEDI)'], r: ['집필', 'Author'] },
          { y: 2025, row: 'materials', url: 'http://www.aied.or.kr/sub_board/view.php?board_name=board01&idx=1487', t: ['AI 교육 2.0 모형 구현: 미래 사회를 향한 새로운 교육 패러다임', 'Implementing the AI Education 2.0 Model: A New Educational Paradigm for the Future'], d: ['한국인공지능교육학회', 'Korean Association of Artificial Intelligence Education'], r: ['집필', 'Author'] },
          { y: 2025, row: 'materials', t: ['신나는 정보 여행', 'An Exciting Journey into Informatics'], d: ['학교 정보교육 교수학습 자료, 충청북도교육청', 'Informatics teaching resources, Chungcheongbuk-do Office of Education'], r: ['12인 공동 집필', 'Twelve authors'] },
          { y: [2022, 2025], row: 'materials', n: { 2022: 1, 2024: 1, 2025: 1 }, t: ['안산형 디지털 리터러시 교육과정과 교재', 'Digital literacy curriculum and course books for Ansan'], d: ['2022년 초등 12차시와 중등 15차시, 2024년 교육과정 개정, 2025년 드론과 로봇 과정', 'Twelve primary and fifteen secondary sessions in 2022, revised curriculum in 2024, drone and robot courses in 2025'], r: ['개발, 집필', 'Developer, author'] },
          { y: 2020, row: 'materials', key: true, t: ['손끝에서 펼쳐지는 인공지능', 'AI at Your Fingertips'], d: ['초등 인공지능 심화 교과서, 천재교과서', 'Advanced AI textbook for primary schools, Chunjae Textbook'], r: ['집필', 'Author'] },
          { y: 2019, row: 'materials', t: ['SW영재학급 초등 교육 콘텐츠: 파이썬, 엔트리', 'Learning content for gifted primary pupils: Python and Entry'], d: ['성균관대학교 소프트웨어교육원', 'Software Education Centre, Sungkyunkwan University'], r: ['개발', 'Developer'] },
          { y: 2017, row: 'materials', t: ['창의컴퓨팅 교재: 중등 스크래치, 파이썬', 'Creative Computing course books: Scratch for secondary pupils, Python'], d: ['교육과정과 강사용·학생용 교재. 에듀에이지, 경인교육대학교', 'Curriculum, instructor’s and pupils’ books. Eduage, Gyeongin National University of Education'], r: ['공동 집필', 'Co-author'] },
        ],
      },
      {
        t: ['교수학습 자료', 'Teaching resources'],
        items: [
          { y: [2025, 2026], row: 'materials', n: { 2026: 1 }, t: ['영재교육 프로그램(초등 정보)', 'Programme for gifted education (primary informatics)'], d: ['17개 시도교육청 공동사업, 한국교육개발원', 'Joint project of 17 offices of education, KEDI'], r: ['개발진', 'Development team'] },
          { y: 2026, row: 'materials', t: ['AI 멘토링 표준 프로그램', 'Standard programme for AI mentoring'], d: ['초등학교급 설계서와 차시 원고. 한국장학재단', 'Primary level plan and session scripts. Korea Student Aid Foundation'], r: ['집필', 'Author'] },
          { y: 2026, row: 'materials', t: ['초등 수학 성취기준 매핑', 'Mapping of primary mathematics standards'], d: ['2015 개정과 2022 개정 교육과정. 한국과학창의재단', 'Between the 2015 and 2022 revised curricula. Korea Foundation for the Advancement of Science and Creativity (KOFAC)'], r: ['작업 참여', 'Contributor'] },
          { y: 2025, row: 'materials', t: ['초등 학년군별 AI 이해교육 예시 자료', 'Sample lessons on how AI works, by grade band'], d: ['인천광역시교육청', 'Incheon Metropolitan City Office of Education'], r: ['개발', 'Developer'] },
          { y: 2024, row: 'materials', url: 'https://www.ice.go.kr/ice/na/ntt/selectNttInfo.do?mi=11633&nttSn=3271424&bbsId=1630', t: ['생각이 깊어지는 글쓰기', 'Writing That Deepens Thinking'], d: ['초등 글쓰기 프로그램 지원 자료, 인천광역시교육청', 'Primary writing programme, Incheon Metropolitan City Office of Education'], r: ['집필', 'Author'] },
          { y: 2024, row: 'materials', t: ['저학년을 위한 놀이중심 코딩교육', 'Playful coding for the early primary years'], d: ['짝 체조 놀이로 배우는 컴퓨터과학. 원고, 애니메이션과 수업 안내 영상 시나리오', 'Computer science through pair gymnastics. Text, animation and lesson video scripts'], r: ['개발위원', 'Development team'] },
          { y: 2024, row: 'materials', n: 2, t: ['인공지능 협력(CoAI) 교육 프로그램', 'Lessons on working together with AI (CoAI)'], d: ['카운터 내러티브, 햄스터봇 제스처 이동. 경인교육대학교 창의교육거점센터', 'Counter-narratives; moving a Hamster robot with gestures. Gyeongin National University of Education'], r: ['개발', 'Developer'] },
          { y: [2023, 2024], row: 'materials', n: { 2023: 1 }, t: ['학생 주도형 영재교육 프로그램(정보과학)', 'Student-Led Programme for Gifted Education (Informatics)'], d: ['교재와 동영상 강의 원고. 한국교육개발원', 'Text and video lecture scripts. KEDI'], r: ['집필', 'Author'] },
          { y: 2023, row: 'materials', key: true, url: 'http://aii.co.kr/hosting/company/e-book/ecatalog5.php?Dir=56', t: ['ChatGPT 이해와 교수학습 가이드', 'Understanding ChatGPT: A Teaching and Learning Guide'], d: ['인천광역시교육청', 'Incheon Metropolitan City Office of Education'], r: ['기획, 집필', 'Planner and author'] },
          { y: 2023, row: 'materials', t: ['인천형 서·논술형 평가자료: 보고하는 글쓰기', 'Constructed-response assessment for Incheon: report writing'], d: ['초등 3~4학년군 과학. 인천광역시교육청', 'Grade 3–4 science. Incheon Metropolitan City Office of Education'], r: ['집필', 'Author'] },
          { y: 2023, row: 'materials', t: ['SW미래채움 표준 수업지도안(데이터)', 'Standard lesson plans for SW Mirae Chaeum (data)'], d: ['인천 SW미래채움', 'Incheon SW Mirae Chaeum'], r: ['개발', 'Developer'] },
          { y: 2023, row: 'materials', url: 'https://www.ice.go.kr/eastasia/na/ntt/selectNttInfo.do?mi=11229&nttSn=3289171', t: ['인천바로알기 리플렛(탐방길 102개)', 'Discovering Incheon Leaflets (102 Walking Routes)'], d: ['인천광역시교육청', 'Incheon Metropolitan City Office of Education'], r: ['집필', 'Author'] },
          { y: 2023, row: 'materials', url: 'https://www.withplus.live/gyeonggi31', t: ['경기도 3.1운동 반응형 웹게임', 'Web Game on the March First Movement in Gyeonggi Province'], d: ['경기문화재단', 'Gyeonggi Cultural Foundation'], r: ['기획, 집필', 'Planner and author'] },
          { y: 2023, row: 'materials', t: ['크롬북 활용 교육과정', 'Lessons with Chromebooks'], d: ['18차시. 구글 설문, 알지오매스, 컴퓨터의 원리, ZEP', 'Eighteen sessions on Google Forms, AlgeoMath, how computers work and ZEP'], r: ['개발', 'Developer'] },
          { y: 2022, row: 'materials', t: ['초등 저학년 AI·SW 특색활동 운영가이드', 'Guide to AI and software activities for Grades 1–2'], d: ['한국과학창의재단', 'KOFAC'], r: ['집필', 'Author'] },
          { y: 2021, row: 'materials', t: ['특수교육 SW·AI 수업지도안과 강의교안', 'Software and AI lesson plans for special education'], d: ['인공지능, 메타버스, 피지컬 컴퓨팅, AR·VR. KDAI', 'AI, metaverse, physical computing, AR and VR. KDAI'], r: ['개발', 'Developer'] },
          { y: 2021, row: 'materials', t: ['기후위기 방탈출 메타버스', 'A climate crisis escape room in Gather Town'], d: ['게더타운. 인천광역시교육청교육과학정보원', 'Incheon Institute of Education, Science and Information'], r: ['개발', 'Developer'] },
          { y: 2019, row: 'materials', t: ['스크래치 디버깅 문제', 'Scratch debugging problems'], d: ['5~6학년 실과 성취기준별 오류 찾기 문제', 'Find-the-error problems matched to the Grade 5–6 curriculum'], r: ['개발', 'Developer'] },
          { y: 2019, row: 'materials', t: ['소프트웨어교육 선도학교 카드뉴스', 'Picture stories on software education pilot schools'], d: ['초·중·고 선도학교의 SW교육 사례', 'Cases from primary and secondary schools'], r: ['제작, 편집', 'Writer, editor'] },
          { y: 2018, row: 'materials', t: ['SW교육 전문연수(초등) 프로그램', 'Specialist course in software education for primary teachers'], d: ['한국과학창의재단', 'KOFAC'], r: ['기획, 원고', 'Planner, author'] },
          { y: 2018, row: 'materials', t: ['오조봇 융합 수업 콘텐츠', 'Cross-curricular lessons with Ozobot'], d: ['국어 이야기 바꾸어 쓰기와 패러디. 교사용 안내서, 학생 워크북, 수업 자료', 'Rewriting and parodying stories. Teacher’s guide, pupil workbook, lesson materials'], r: ['개발', 'Developer'] },
          { y: 2017, row: 'materials', t: ['엔트리 카드 뒤집기 게임', 'A card-flipping game in Entry'], d: ['8차시 프로젝트 수업안', 'Project lessons, eight sessions'], r: ['개발', 'Developer'] },
        ],
      },
      {
        t: ['기고·원고', 'Articles and manuscripts'],
        items: [
          { y: 2026, row: 'materials', n: 2, t: ['영재교육종합데이터베이스(GED) 재구조화, 영재 발굴·선발과 성장 지원 방안', 'Restructuring the Gifted Education Database; identifying and supporting gifted pupils'], d: ['한국교육개발원', 'KEDI'], r: ['원고 2편', 'Two papers'] },
          { y: 2026, row: 'materials', t: ['생성형 AI 활용 수업 사례: 대학 교양 「AI창의컴퓨팅」', 'Teaching with generative AI: a university course on creative computing'], d: ['한국교육개발원', 'KEDI'], r: ['집필', 'Author'] },
          { y: 2025, row: 'materials', t: ['LMS를 활용한 지역공동 SW영재학급 선교육 후선발 운영 사례', 'Teach first, select later: running a regional software class on an LMS'], d: ['한국교육개발원', 'KEDI'], r: ['집필', 'Author'] },
          { y: 2025, row: 'materials', t: ['AI 시대, 창의와 컴퓨팅 사고의 만남', 'Creativity and computational thinking in the age of AI'], d: ['이슈리포트', 'Issue report'], r: ['집필', 'Author'] },
          { y: [2024, 2025], row: 'materials', n: { 2024: 2, 2025: 2 }, t: ['찾아가는 학교 컨설팅 연수 원고', 'Course scripts for on-site school consulting'], d: ['교원의 교실혁명 역량 이해, 학교의 지속가능 리더십 함양, 데이터 기반 AI 교실혁명, 사이버위협 대응. 덕성여자대학교', 'Teacher competence, sustainable school leadership, data-based AI classrooms, responding to cyber threats. Duksung Women’s University'], r: ['원고 4편', 'Four scripts'] },
          { y: 2024, row: 'materials', n: 2, t: ['SW교육을 위한 비버챌린지 활용하기, 디지털리터러시 교육과정 제작', 'Using Bebras in software education; building a digital literacy curriculum'], d: ['2023학년도 SW연수학교 운영단', '2023 software training school team'], r: ['원고 2편', 'Two papers'] },
          { y: 2023, row: 'materials', n: 4, key: true, t: ['초등 교실에서 시작하는 인공지능 수업', 'AI lessons that start in the primary classroom'], d: ['교육부 월간지 「행복한 교육」 2023년 4~7월호 연재', 'Monthly series in the Ministry of Education magazine, April–July 2023'], r: ['기고 4편', 'Four articles'] },
          { y: 2023, row: 'materials', t: ['대회가 SW영재 아이들에게 지니는 의미', 'What competitions mean to pupils gifted in software'], d: ['SW영재 우수사례집 원고', 'For a casebook on gifted education in software'], r: ['집필', 'Author'] },
          { y: 2023, row: 'materials', t: ['생활 속 식물 이야기', 'Plants in everyday life'], d: ['교과서와 지도서 단원 원고. 경인교육대학교 STEAM', 'Textbook unit and teacher’s guide. STEAM project, Gyeongin National University of Education'], r: ['집필', 'Author'] },
          { y: 2022, row: 'materials', n: 2, t: ['운동을 도와주는 프로그램 만들기, 인공지능 일기예보 만들기', 'Building a program that helps people exercise; making an AI weather forecast'], d: ['고등학교 체육과 초등 과학 인공지능 수업사례. 서울특별시교육청', 'AI lesson cases for high school physical education and primary science. Seoul Metropolitan Office of Education'], r: ['원고 2편', 'Two papers'] },
          { y: 2022, row: 'materials', n: 2, t: ['AI로 얼굴 비율 구하기, AI로 실생활 데이터 구하기', 'Finding facial proportions with AI; collecting real-life data with AI'], d: ['수학융합코딩 AI코디니 모듈', 'Modules for a course combining mathematics and coding'], r: ['원고 2편', 'Two modules'] },
          { y: 2022, row: 'materials', t: ['코딩 교재 원고', 'Manuscript for a coding course book'], d: ['10주 분량. 팀모노리스', 'Ten weeks of lessons. Team Monolith'], r: ['집필', 'Author'] },
          { y: 2021, row: 'materials', t: ['비버챌린지 수업 사례', 'Teaching with the Bebras Challenge: a lesson case'], d: ['구성주의 기반 SW·AI교육. 한국비버정보교육연합', 'Constructivist software and AI education. Bebras Korea'], r: ['집필', 'Author'] },
          { y: 2021, row: 'materials', t: ['이지딥 실습 가이드: 특성추출, 모델선택, 인공신경망', 'EasyDeep practice guide: feature extraction, model selection, neural networks'], d: ['알고리마', 'Algorima'], r: ['집필', 'Author'] },
          { y: 2020, row: 'materials', t: ['3D 모델링 워크북(퓨전 360)', '3D modelling workbook (Fusion 360)'], d: ['원교재사', 'Wongyojaesa'], r: ['집필', 'Author'] },
          { y: 2020, row: 'materials', n: 5, t: ['가짜뉴스 특집', 'Special series on fake news'], d: ['가짜뉴스가 뭐예요, 가짜뉴스 3분 완성, 가짜뉴스의 창과 방패, 가짜뉴스와 알고리즘·인공지능, 가짜뉴스 그리고 청소년들. 한국과학창의재단 크레존 연재', 'What fake news is, how to spot it, and what algorithms and AI have to do with it. Series on CREZONE, KOFAC'], r: ['기고 5편', 'Five articles'] },
          { y: 2020, row: 'materials', t: ['인공지능과 알고리즘 수업 사례', 'Lesson cases on AI and algorithms'], d: ['한국과학창의재단 크레존 연재', 'Series on CREZONE, KOFAC'], r: ['기고', 'Contributor'] },
          { y: 2018, row: 'materials', t: ['쉽게 읽고 함께 생각하는 SW교육 이야기', 'Stories of software education to read and discuss'], d: ['미래인재연구소 리포트 2018 「Computational Thinker」', 'Future Talent Research Institute Report 2018, Computational Thinker'], r: ['집필', 'Author'] },
        ],
      },
    ],
  },

  // ───────────────────────── 비버챌린지
  {
    id: 'bebras', t: ['비버챌린지', 'Bebras Challenge'],
    groups: [
      {
        t: ['국제 문항 워크숍 출제 문항', 'Tasks written for the International Bebras Task Workshops'],
        items: [
          { y: 2026, row: 'bebras', n: 2, key: true, url: 'https://www.bebras.org/bebras-task-workshops', t: ['2026년 한국 문항', 'Korean tasks of 2026'], d: '2026-KR-05, 2026-KR-09', r: ['문항 2개', 'Two tasks'] },
          { y: 2025, row: 'bebras', n: 3, key: true, url: 'https://www.bebras.org/bebras-task-workshops', t: 'Bibimbap, Seoul City Tour, Translation System', tl: 'en', d: '2025-KR-03, 2025-KR-06, 2025-KR-07', r: ['문항 3개', 'Three tasks'] },
          { y: 2024, row: 'bebras', n: 4, key: true, url: 'https://www.bebras.org/bebras-task-workshops', t: 'Magic Door, BBQ Party, Rock Paper Scissors, Fake Money', tl: 'en', d: '2024-KR-01, 2024-KR-02, 2024-KR-06, 2024-KR-07', r: ['문항 4개', 'Four tasks'] },
          { y: 2023, row: 'bebras', n: 3, key: true, url: 'https://www.bebras.org/bebras-task-workshops', t: 'Eco-friendly Beaver, Vending Machine, Restore Ancient Music Sheet', tl: 'en', d: '2023-KR-02, 2023-KR-04, 2023-KR-05', r: ['문항 3개', 'Three tasks'] },
          { y: 2021, row: 'bebras', key: true, url: 'https://www.bebras.org/bebras-task-workshops', t: 'Gujeolpan', tl: 'en', d: '2021-KR-01', r: ['문항 1개', 'One task'] },
        ],
      },
      {
        t: ['운영', 'Organisation'],
        items: [
          { y: [2017, null], row: 'bebras', core: true, t: ['한국비버정보교육연합', 'Bebras Korea'], d: ['한국비버챌린지 운영, 문화홍보위원회와 플랫폼관리위원회 활동', 'Running the Bebras Challenge in Korea, publicity and platform committees'], r: ['운영위원', 'Steering committee'] },
          { y: [2017, null], row: 'bebras', t: ['한국 문항 출제와 국제 문항 번역', 'Writing Korean tasks, translating international tasks'], d: ['문항 출제와 선제, 영문 문항 번역·검토, 인터랙티브 문항 개발', 'Task writing and selection, translation and review, interactive tasks'], r: ['출제, 번역', 'Task writer, translator'] },
          { y: [2024, null], row: 'bebras', t: 'BIKO', d: ['프로그래밍 온라인 저지 사이트 기획·운영', 'Online judge for learning programming'], r: ['운영위원', 'Steering committee'] },
          { y: 2026, row: 'bebras', t: ['국제 비버챌린지 문항 워크숍', 'International Bebras Task Workshop'], d: ['영국 케임브리지', 'Cambridge, United Kingdom'], r: ['참가, 2026.05', 'Participant, May 2026'] },
          { y: [2022, 2026], row: 'bebras', t: ['온라인 코딩파티 비버스쿨', 'Online Coding Party: Bebras School'], d: ['한국과학창의재단', 'Korea Foundation for the Advancement of Science and Creativity (KOFAC)'], r: ['운영', 'Organiser'] },
          { y: 2024, row: 'bebras', t: ['국제 비버챌린지 문항 워크숍', 'International Bebras Task Workshop'], d: ['세르비아', 'Serbia'], r: ['참가, 2024.05', 'Participant, May 2024'] },
        ],
      },
    ],
  },

  // ───────────────────────── 영재교육
  {
    id: 'gifted', t: ['영재교육', 'Gifted education'],
    groups: [
      {
        items: [
          { y: [2022, null], row: 'gifted', key: true, t: ['인천 지역공동 SW영재학급', 'Incheon Regional Software Class for Gifted Pupils'], d: ['인천석정초등학교 운영. 알고리즘 설계·검증 교육과정, 학생 프로젝트와 경진대회 지도', 'Hosted at Incheon Seokjeong Elementary School. Algorithm design and verification, student projects, competition coaching'], r: ['담당 교사', 'Lead teacher'] },
          { y: [2020, null], row: 'gifted', t: ['단위학교 영재학급', 'School-based classes for gifted pupils'], d: ['정보(SW) 영역', 'Informatics and software'], r: ['강사', 'Instructor'] },
          { y: [2018, 2025], row: 'gifted', key: true, t: ['영재교육대상자 선발도구 영재성 검사(정보과학)', 'Aptitude test for selecting gifted pupils (informatics)'], d: ['한국교육개발원', 'Korean Educational Development Institute (KEDI)'], r: ['개발진', 'Development team'] },
          { y: [2018, 2025], row: 'gifted', t: ['학생 경진대회 지도', 'Student competition coaching'], d: ['청소년 과학토론대회 전국대회 특상, 넥슨 청소년 프로그래밍 챌린지(NYPC), K-EDU 디지털새싹 키재기 페스티벌, 국제 AI 투닝 공모전, 맑은하늘 맑은웃음 어린이 콘텐츠 공모전', 'Youth Science Debate Competition (special prize, national round), Nexon Youth Programming Challenge, K-EDU Digital Saessak Festival, Tooning International AI Contest, Clear Sky children’s content contest'], r: ['지도 교사', 'Coach'] },
          { y: [2020, 2024], row: 'gifted', t: ['성균관대학교 인문영재교육원', 'Humanities Gifted Education Centre, Sungkyunkwan University'], d: ['정보(SW) 영역', 'Informatics and software'], r: ['강사', 'Instructor'] },
          { y: [2023, 2024], row: 'gifted', n: { 2023: 1, 2024: 2 }, t: ['학교로 찾아가는 모듈형 영재교육 프로그램', 'Modular programmes for gifted pupils, taught in schools'], d: ['게임개발자의 메타버스 실험실, 제스처로 인공지능 로봇 조종하기, 제스처로 인공지능 게임 만들기. 인천광역시교육청', 'A game developer’s metaverse lab; steering an AI robot and making AI games with gestures. Incheon Metropolitan City Office of Education'], r: ['개발, 강사', 'Developer, instructor'] },
          { y: 2023, row: 'gifted', t: ['세종정보올림피아드', 'Sejong Informatics Olympiad'], d: ['세종특별자치시교육청. 예선 문항 출제, 본선 문항 검토', 'Sejong Metropolitan City Office of Education. Item writing and review'], r: ['출제, 검토', 'Item writer'] },
        ],
      },
    ],
  },

  // ───────────────────────── 연수·강연
  {
    id: 'training', t: ['연수·강연', 'Training and talks'],
    groups: [
      {
        t: ['초청 강연', 'Invited talks'],
        items: [
          { y: 2026, row: 'training', n: 0, key: true, t: ['컴퓨터과학: ¿ALGOsabes de ALGOritmos?', 'Computer Science: ¿ALGOsabes de ALGOritmos?'], d: ['콜롬비아 초청 교원 연수. 재귀와 동적 계획법을 중심으로 한 알고리즘 수업', 'Training for visiting teachers from Colombia, on recursion and dynamic programming'] },
          { y: 2025, row: 'training', n: 0, t: ['정보영재교육, 방향을 다시 묻다', 'Rethinking the direction of gifted education in informatics'], d: ['정보영재 지도 역량강화 원격연수, 인천광역시교육청', 'Online course for teachers of gifted pupils, Incheon Metropolitan City Office of Education'], r: ['2025.11.14, 11.16', '14 and 16 November 2025'] },
          { y: 2025, row: 'training', n: 0, t: ['챗GPT와 함께 개념기반 탐구수업하기', 'Concept-based inquiry learning with ChatGPT'], d: ['교원 대상 디지털·AI 교육 특강', 'Teacher development in digital and AI education'], r: ['2025.07.02', '2 July 2025'] },
          { y: 2024, row: 'training', n: 0, key: true, t: ['AI 디지털교과서의 연착륙을 위해', 'Facilitating the adoption of AI digital textbooks'], d: ['한국인공지능교육학회 동계학술대회 특강', 'Winter Conference of the Korean Association of Artificial Intelligence Education'], r: ['2024.11.30', '30 November 2024'] },
          { y: 2024, row: 'training', n: 0, t: ['두 우주 체계에 대한 대화, 두 AI 체계에 대한 대화', 'Dialogue concerning the two chief world systems, dialogue concerning two AI systems'], d: ['지능형 과학실 특강', 'Intelligent Science Classroom lecture'], r: ['2024.11.21', '21 November 2024'] },
          { y: 2023, row: 'training', n: 0, t: ['액션컴퓨팅: 계산량', 'Action computing: computational cost'], d: ['한국인공지능교육학회 하계학술대회 강의', 'Summer Conference of the Korean Association of Artificial Intelligence Education'], r: ['2023.08.04', '4 August 2023'] },
        ],
      },
      {
        t: ['교원·강사 연수', 'Teacher and instructor training'],
        items: [
          { y: [2017, null], row: 'training', key: true, t: ['SW·AI 교사 연수', 'Software and AI training for teachers'], d: ['인천광역시교육청, 인천광역시교육청교육과학정보원', 'Incheon Metropolitan City Office of Education, Incheon Institute of Education, Science and Information'], r: ['강사', 'Instructor'] },
          { y: 2026, row: 'training', n: 0, key: true, t: ['AI 직무역량', 'AI skills for work'], d: ['충남 앵커 늘봄학교 1권역 강사 연수 10차시, 호서대학교 앵커늘봄총괄센터', 'Ten-session course for after-school instructors, Hoseo University'], r: ['주강사', 'Lead instructor'] },
          { y: 2026, row: 'training', n: 0, t: ['생성형 AI와 AI 에이전트로 진화하는 늘봄교육', 'After-school education with generative AI and AI agents'], d: ['늘봄 강사 연수', 'Training for after-school instructors'], r: ['2026.10', 'October 2026'] },
          { y: 2026, row: 'training', n: 0, url: 'https://emelmusekor.github.io/261028gm/', t: ['수업을 만드는 다섯 걸음', 'Five steps to building a lesson'], d: ['한국글로벌중학교, 샘모루초등학교 교사 연수', 'Teacher training at Hanguk Global Middle School and Saemmoru Elementary School'], r: ['2026.10.28', '28 October 2026'] },
          { y: 2026, row: 'training', n: 0, t: ['구글 제미나이로 만드는 나만의 외국어 학습 웹앱', 'Building a language-learning web app with Google Gemini'], d: ['AI 기반 외국어교육 찾아가는 연수, 양촌초등학교와 정각중학교', 'AI in foreign language teaching, Yangchon Elementary School and Jeonggak Middle School'] },
          { y: [2024, 2026], row: 'training', t: ['늘봄·방과후 강사 연수', 'Training for after-school instructors'], d: ['경인교육대학교. 기초·심화·전문과정, 프로그램 설계와 마이크로티칭', 'Gyeongin National University of Education. Programme design and microteaching'], r: ['운영, 강의', 'Organiser, instructor'] },
          { y: 2025, row: 'training', n: 0, t: ['인천 미래채움 SW교육 강사 양성 연수', 'Incheon Mirae Chaeum software instructor course'], r: ['강사, 시험문제 출제', 'Instructor, test items'] },
          { y: [2024, 2025], row: 'training', t: ['디지털 기반 교육혁신 강좌', 'Digital education innovation courses'], d: ['지식샘터. AI 디지털교과서 기능 이해, 학생 참여 수업 설계', 'Knowledge Spring (Jisiksaemteo). AI digital textbooks and lesson design'], r: ['강사', 'Instructor'] },
          { y: [2024, 2025], row: 'training', t: ['찾아가는 학교 컨설팅', 'School-based consultancy'], d: ['디지털 기반 교육혁신', 'Digital education innovation'], r: ['학교 코디네이터, 강사', 'Coordinator, instructor'] },
        ],
      },
      {
        t: ['국제 교류', 'International work'],
        items: [
          { y: 2024, row: 'training', t: ['콜롬비아 교원 방문 학교 공개', 'School visit by teachers from Colombia'], d: ['인천광역시교육청 교류협력국', 'Exchange programme, Incheon Metropolitan City Office of Education'], r: ['공개수업', 'Open lesson'] },
          { y: 2024, row: 'training', t: ['영재교육 담당교원 국외연수', 'Study visit on gifted education'], d: ['싱가포르. 인천광역시교육청', 'Singapore. Incheon Metropolitan City Office of Education'], r: ['분임장, 2024.01.29~02.02', 'Group leader, 29 Jan–2 Feb 2024'] },
          { y: 2024, row: 'training', t: ['국외 선진 SW·AI교육 체험연수', 'Study visit on software and AI education'], d: ['샌프란시스코, 시애틀. 한국과학창의재단', 'San Francisco and Seattle. KOFAC'], r: ['참가, 2024.01.21~28', 'Participant, 21–28 Jan 2024'] },
          { y: 2023, row: 'training', n: 0, t: ['콜롬비아 현지 교원 연수: 피지컬 컴퓨팅 기반 STEM 교육', 'Teacher training in Colombia: STEM with physical computing'], d: ['보고타, 피탈리토. 인천광역시교육청 교육정보화 지원사업', 'Bogotá and Pitalito. Exchange programme, Incheon Metropolitan City Office of Education'], r: ['강사, 2023.09', 'Trainer, Sep 2023'] },
          { y: 2022, row: 'training', n: 0, t: ['콜롬비아 교원 초청연수', 'Training for visiting teachers from Colombia'], d: ['인천광역시교육청 교류협력국', 'Exchange programme, Incheon Metropolitan City Office of Education'], r: ['운영 지원, 토론 사회', 'Organising team, moderator'] },
          { y: 2018, row: 'training', n: 0, key: true, t: ['첨단교실 스리랑카 현지연수', 'Advanced Classroom training in Sri Lanka'], d: ['한국교육학술정보원', 'Korea Education and Research Information Service (KERIS)'], r: ['SW교육 전문가', 'Software education expert'] },
        ],
      },
      { t: ['강의 기록', 'Record of lectures'], row: 'training', log: lectures },
    ],
  },

  // ───────────────────────── 연구·개발
  {
    id: 'projects', t: ['연구·개발', 'Projects'],
    groups: [
      {
        t: ['연구 과제', 'Research projects'],
        items: [
          { y: [2026, null], row: 'projects', key: true, t: ['EBS AI교육 실습도구 수업용 데이터셋 개발 연구', 'Classroom datasets for EBS AI education tools'], r: ['연구 참여', 'Research team'] },
          { y: 2026, row: 'projects', key: true, t: ['AI교육 2.0 기반 교육과정-수업-평가 일체화 모형 개발 연구', 'An integrated model of curriculum, teaching and assessment based on AI Education 2.0'], d: ['경인교육대학교 국립대학육성사업', 'National University Development Project, Gyeongin National University of Education'], r: ['공동연구원', 'Co-researcher'] },
          { y: 2026, row: 'projects', t: ['AI 교육 디지털 콘텐츠 효과성 조사 및 분석 연구', 'A study of the effectiveness of digital content for AI education'], d: ['한국과학창의재단, 건국대학교', 'KOFAC, Konkuk University'], r: ['현장 적용 연구 협조', 'School trial'] },
          { y: 2026, row: 'projects', t: ['읽걷쓰 AI 리터러시 체계와 교수학습 자료 개발 연구', 'Framework and teaching materials for Read–Walk–Write AI literacy'], d: ['인천광역시교육청, 중앙대학교 인공지능인문학연구소', 'Incheon Metropolitan City Office of Education, Institute for AI Humanities at Chung-Ang University'], r: ['연구 참여', 'Research team'] },
          { y: 2026, row: 'projects', t: ['인천 SW미래채움 학생 역량평가 문항과 효과성 검증체계 개발', 'Student assessment and evaluation framework for Incheon Mirae Chaeum'], d: ['인천테크노파크', 'Incheon Technopark'], r: ['연구 참여', 'Research team'] },
          { y: [2023, 2024], row: 'projects', n: { 2024: 1 }, t: ['예비교사 학습 증진을 위한 대화형 인공지능 도구 활용 강의 운영 방안 연구', 'Using conversational AI tools in university courses for pre-service teachers'], d: ['국립대학육성사업 교육과정 개선 연구, 경인교육대학교', 'National University Development Project, Gyeongin National University of Education'], r: ['공동연구원', 'Co-researcher'] },
          { y: 2023, row: 'projects', t: ['초등 미래형 서·논술형 평가모델 개발', 'A model of constructed-response assessment for primary schools'], d: ['5~6학년 수학, 설명하는 글쓰기. 인천광역시교육청', 'Explanatory writing in Grade 5–6 mathematics. Incheon Metropolitan City Office of Education'], r: ['개발 교사', 'Development team'] },
          { y: [2022, 2023], row: 'projects', n: { 2022: 1 }, t: ['메타버스 활용 교수학습 모델 연구', 'A teaching model for lessons in the metaverse'], d: ['한성대학교 창의교육거점센터', 'Hansung University'], r: ['연구 참여', 'Research team'] },
          { y: 2018, row: 'projects', t: ['게임 개발 직업체험 연수 콘텐츠 개발 연구', 'Training content on careers in game development'], d: ['한국잡월드, 스마일게이트 지원', 'Korea Job World, supported by Smilegate'], r: ['개발 연구진', 'Development team'] },
          { y: 2017, row: 'projects', t: ['SW교육 문제해결력 평가 모형 개발', 'An assessment model of problem solving in software education'], d: ['초등 20문항, 중등 20문항. SW교육포럼 운영사업, 한국과학창의재단', 'Twenty primary and twenty secondary items. Software Education Forum, KOFAC'], r: ['문항 개발', 'Item writer'] },
        ],
      },
      {
        t: ['교사연구회', 'Teacher research groups'],
        items: [
          { y: [2017, null], row: 'projects', t: ['AI교육 교사연구회', 'Teacher research groups on AI education'], d: ['인천광역시교육청, 한국과학창의재단', 'Incheon Metropolitan City Office of Education, KOFAC'], r: ['운영', 'Organiser'] },
          { y: 2026, row: 'projects', t: ['정보교원 교사연구회 CORE LAB', 'CORE LAB, a research group of informatics teachers'], d: ['블록코딩으로 배우는 초등 AI 이해교육. 서울녹번초등학교 주관', 'Learning how AI works through block coding. Led by Seoul Nokbeon Elementary School'], r: ['참여 연구진', 'Research team'] },
          { y: [2025, 2026], row: 'projects', t: ['ITPC 인천 교사 프로그래밍 챌린지', 'Incheon Teacher Programming Challenge (ITPC)'], d: ['교간형 전문적학습공동체, 인천광역시교육청', 'Inter-school learning community, Incheon Metropolitan City Office of Education'], r: ['회장', 'Chair'] },
          { y: 2024, row: 'projects', t: ['AIMS(AI-Math Scaffolding)', 'AIMS (AI-Math Scaffolding)'], d: ['AI 맞춤형 스캐폴딩과 6학년 수학 학습 격차. 디지털새싹 AI멘토링 사업, 호서대학교', 'AI-based scaffolding and learning gaps in Grade 6 mathematics. Digital Saessak AI mentoring, Hoseo University'], r: ['대표', 'Lead'] },
          { y: 2023, row: 'projects', t: ['티처스랩 「혼숲」', 'Teachers Lab “Honsup”'], d: ['디지털 리터러시, AI 예술, AI 윤리 15차시 개발. 네이버 커넥트재단', 'Fifteen lessons on digital literacy, AI art and AI ethics. NAVER Connect Foundation'], r: ['대표', 'Lead'] },
          { y: 2022, row: 'projects', t: ['튜링과 아동들', 'Turing and Children'], d: ['수칙 중심의 인공지능 윤리 교육. 한국과학창의재단 AI교육 교사연구회', 'AI ethics education based on codes of conduct. KOFAC teacher research group'], r: ['연구책임자', 'Principal investigator'] },
          { y: 2021, row: 'projects', t: ['컴퓨터과학을 여행하는 보드게이머 모임', 'Board Gamers’ Guide to Computer Science'], d: ['공개연수 6회. 교간형 전문적학습공동체, 인천광역시교육청', 'Six open workshops. Inter-school learning community, Incheon Metropolitan City Office of Education'], r: ['회장', 'Chair'] },
          { y: 2016, row: 'projects', t: ['사이버폭력예방 교사연구회', 'Teacher research group on preventing cyberbullying'], d: ['정보통신윤리교육 수업안 개발과 전달연수. 교육부, 한국교육학술정보원', 'Lesson plans and teacher training on information ethics. Ministry of Education, KERIS'], r: ['팀장', 'Team leader'] },
        ],
      },
      {
        t: ['수업용 웹 프로그램', 'Classroom software'],
        shelf: {
          kind: 'screens',
          list: [
            { img: 'web-english.jpg', alt: ['영어 3D 마을에서 캐릭터가 광장에 서 있는 화면', 'A character standing in the plaza of the English 3D village'], url: 'https://emelmusekor.github.io/english3d-g4/' },
            { img: 'web-safety.jpg', alt: ['지하철 안에서 안전 수칙을 익히는 3D 화면', 'A 3D subway car where pupils learn safety rules'], url: 'https://emelmusekor.github.io/safety3d/' },
            { img: 'web-fruit.jpg', alt: ['칸막이로 열매를 분류하는 화면', 'Fruit being sorted by a movable divider'], url: 'https://emelmusekor.github.io/ged-interactive/' },
            { img: 'web-qr.png', alt: ['네모 칸을 칠해 만든 QR코드', 'A QR code painted square by square'], url: 'https://emelmusekor.github.io/saessak-archive/try/qr-pixel-art.html' },
            { img: 'web-ml.png', alt: ['머신러닝 분류 과정을 보여 주는 산점도', 'A scatter plot showing how a classifier decides'], url: 'https://emelmusekor.github.io/261103gc/web/' },
          ],
        },
        items: [
          { y: 2026, row: 'projects', key: true, url: 'https://emelmusekor.github.io/english3d-g4/', t: 'English 3D: How Are You?', tl: 'en', d: ['초등 4학년 영어 12개 단원을 3D 마을에서 걸으며 듣고 말하는 게임', 'A 3D village where pupils walk, listen and speak through 12 units of Grade 4 English'] },
          { y: 2026, row: 'projects', key: true, url: 'https://emelmusekor.github.io/safety3d/', t: ['현장체험학습 안전 길잡이 3D', 'Field Trip Safety Guide 3D'], d: ['학교에서 지하철을 타고 영화관까지 가는 길을 12단계로 미리 걷는 안전 교육 프로그램', 'Pupils rehearse the route from school to the cinema by subway in 12 safety missions'] },
          { y: 2026, row: 'projects', url: 'https://emelmusekor.github.io/ged-interactive/', t: ['비버의 열매 고르기', 'Beaver’s Fruit Sorting'], d: ['칸막이로 색과 크기의 기준을 정하며 분류 규칙을 찾는 활동', 'Pupils place dividers by colour and size to find a classification rule'] },
          { y: 2026, row: 'projects', url: 'https://emelmusekor.github.io/saessak-archive/try.html', t: ['디지털새싹 웹 활동지', 'Digital Saessak web worksheets'], d: ['QR코드 픽셀아트, 바코드 이진수 해독, 실시간 항공 지도', 'QR code pixel art, binary barcodes, a live flight map'] },
          { y: 2026, row: 'projects', url: 'https://emelmusekor.github.io/261103gc/web/', t: ['탐구 실험실: 머신러닝 알고리즘 시각화', 'Machine Learning Lab: Algorithm Visualisations'], d: ['로지스틱 회귀, 결정트리, 랜덤포레스트, K-NN, SVM의 판단 과정을 단계별로 재생', 'Logistic regression, decision trees, random forests, K-NN and SVM, step by step'] },
          { y: 2026, row: 'projects', url: 'https://emelmusekor.github.io/AI-paradigm-game/', t: ['AI 패러다임: 연구망 전쟁', 'AI Paradigm: Research Network'], d: ['다트머스 회의부터 GPT-3까지 AI 역사의 사건을 카드로 채우는 보드게임', 'A card game about events in AI history, from the Dartmouth workshop to GPT-3'] },
          { y: 2026, row: 'projects', url: 'https://emelmusekor.github.io/neobank-finance/', t: ['경제·금융 기초와 네오뱅크', 'Basics of Finance and Neobank'], d: ['34개 장의 웹 교재와 학급 경제 시뮬레이터', 'A web textbook of 34 chapters with a classroom economy simulator'] },
          { y: 2026, row: 'projects', url: 'https://emelmusekor.github.io/histroyofAI/', t: 'History of AI', tl: 'en', d: ['226개 기술로 정리한 인공지능 계보 연표', 'An interactive genealogy of 226 AI techniques'] },
          { y: 2026, row: 'projects', url: 'https://korean-hani.pages.dev/', t: ['국어하니', 'Gugeo Hani'], d: ['문학 작품 속 인물을 면접하며 읽고 말하는 국어 웹앱', 'A Korean language app in which pupils interview characters from literary works'] },
          { y: 2026, row: 'projects', url: 'https://emelmusekor.github.io/', t: ['수업에서 쓰는 게임과 자료', 'Games and materials for lessons'], d: ['영어, 수학, 사회, 과학, 코딩 게임과 웹앱, 연수 자료를 모은 사이트', 'A site of games, web apps and course materials for English, mathematics, social studies, science and coding'] },
        ],
      },
      {
        t: ['디지털새싹 프로그램', 'Digital Saessak (national software and AI camps)'],
        items: [
          { y: 2026, row: 'projects', t: ['Insight! 데이터 랩', 'Insight! Data Lab'], d: ['고등학교 8차시. 실시간 항공 데이터로 급강하 항공기를 찾는 관제 시스템 만들기', 'High school, 8 sessions. Detecting rapid descents in live flight data'], r: ['개발, 강의', 'Developer, instructor'] },
          { y: 2026, row: 'projects', t: ['Make! 클래스 마켓', 'Make! Class Market'], d: ['초등 5~6학년 8차시. 바코드와 QR코드의 원리, 네오뱅크로 여는 학급 시장', 'Grades 5–6, 8 sessions. Barcodes, QR codes and a classroom market with a neobank'], r: ['강의, 교재 제작', 'Instructor, materials'] },
          { y: 2026, row: 'projects', n: 2, t: ['몸짓과 음성으로 움직이는 AI 로봇 프로젝트, AI로 만드는 나만의 식단 설계', 'Moving AI Robots with Gesture and Voice; Planning My Meals with AI'], d: ['초등 12차시, 중등 12차시. 에프엔제이', 'Primary and secondary, 12 sessions each. FNJ'], r: ['개발', 'Developer'] },
          { y: 2025, row: 'projects', t: ['나도 환경운동가! A.I. 독도 전문가의 강치 프로젝트', 'The Dokdo Sea Lion Project'], d: ['초등학생. 로봇 코딩으로 독도 강치의 길 찾기', 'Primary pupils. Robot coding to guide the sea lions of Dokdo'], r: ['개발', 'Developer'] },
          { y: 2025, row: 'projects', t: ['에코데이터 인사이드', 'Eco Data Inside'], d: ['호서대학교', 'Hoseo University'], r: ['개발', 'Developer'] },
          { y: 2025, row: 'projects', t: ['알파고, 진로별 데이터 융합 프로젝트: 환경생태학', 'Data projects by career path: environmental ecology'], d: ['고등학교. 생물다양성 자료를 파이썬으로 분석. 호서대학교, 강원대학교', 'High school. Analysing biodiversity data in Python. Hoseo University, Kangwon National University'], r: ['개발', 'Developer'] },
          { y: 2023, row: 'projects', t: ['시각장애인을 위한 우리 학교 안내봇', 'A School Guide Bot for Visually Impaired People'], d: ['중학교 8차시. AI 음성합성과 이미지 분류로 교내 길 안내 만들기', 'Middle school, 8 sessions. Speech synthesis and image classification'], r: ['개발, 주강사', 'Developer, lead instructor'] },
          { y: 2023, row: 'projects', n: 2, t: ['손안의 인공지능, 생성형 인공지능으로 유튜브 영화 만들기', 'AI in Your Hand; Making a YouTube Film with Generative AI'], d: ['조은에듀테크', 'Joeun Edutech'], r: ['개발', 'Developer'] },
          { y: 2023, row: 'projects', t: ['ChatGPT로 배우는 파이썬 프로그래밍', 'Learning Python with ChatGPT'], d: ['초등·중학생 8차시. 호서대학교', 'Primary and middle school, 8 sessions. Hoseo University'], r: ['교안 개발', 'Lesson plans'] },
        ],
      },
      {
        t: ['늘봄 프로그램', 'After-school programmes'],
        items: [
          { y: 2026, row: 'projects', t: ['소리와 몸으로 만드는 표현 놀이터', 'Playing with Sound and Movement'], d: ['48차시. 경인교육대학교 RISE 늘봄학교', '48 sessions. Gyeongin National University of Education'], r: ['개발', 'Developer'] },
          { y: 2026, row: 'projects', t: ['기초탄탄 한글과 수학: 1학년 수학 놀이', 'Hangul and Maths Basics: Grade 1 maths play'], d: ['21~40차시. 경인교육대학교 늘봄지원센터', 'Sessions 21–40. Gyeongin National University of Education'], r: ['개발', 'Developer'] },
          { y: 2025, row: 'projects', t: ['내 손으로 만드는 뚝딱뚝딱 종이접기 세상', 'Paper Folding'], d: ['20차시 수업 자료와 강사 연수 자료. 인천광역시 늘봄학교', 'Twenty sessions and course materials for instructors. Incheon after-school programme'], r: ['개발', 'Developer'] },
          { y: 2024, row: 'projects', t: ['움직인대로 생각하는 모션 코딩', 'Motion Coding'], d: ['초등 12차시. 신체 활동으로 배우는 코딩. 경인교육대학교', 'Primary, 12 sessions. Learning to code through movement. Gyeongin National University of Education'], r: ['개발, 강의', 'Developer, instructor'] },
          { y: 2023, row: 'projects', t: ['달달한 간식! 식품 공학', 'Sweet Snacks! Food Engineering'], d: ['초등 3~4학년 5차시. 경인교육대학교', 'Grades 3–4, five sessions. Gyeongin National University of Education'], r: ['개발', 'Developer'] },
        ],
      },
      {
        t: ['원격연수와 해설 영상', 'Online courses and videos'],
        items: [
          { y: 2026, row: 'projects', url: 'https://www.youtube.com/watch?v=5_kcdst2oNA', t: ['비버챌린지 2026 그룹 Ⅲ 문항 해설 영상 4편', 'Four videos explaining Bebras 2026 Group III tasks'], d: ['안전한 터널, 상자분류기, 마법 스파이 시트, 하이킹', 'Bebras Korea channel on YouTube'], r: ['대본, 해설', 'Script and narration'] },
          { y: 2026, row: 'projects', t: ['프로젝트 노바노드 1~3차시 강의 영상', 'Project Novanode, video lectures 1–3'], d: ['초등 디지털새싹 과정. 덕성여자대학교', 'Digital Saessak primary course. Duksung Women’s University'], r: ['강의, 제작', 'Lecturer, producer'] },
          { y: 2025, row: 'projects', t: ['AI디지털교과서 선정 가이드라인', 'Guidelines for selecting AI digital textbooks'], d: ['인천광역시교육청 원격교육연수원', 'Incheon Office of Education Online Training Institute'], r: ['개발', 'Developer'] },
          { y: 2025, row: 'projects', n: 2, t: ['교사를 위한 생성형 AI 훑어보기 2편', 'Generative AI for teachers, two lectures'], d: ['경인교육대학교 계절학기', 'Summer session, Gyeongin National University of Education'], r: ['강의 영상', 'Lecturer'] },
          { y: 2025, row: 'projects', n: 2, t: ['BIKO 수업 영상 2편', 'Two videos on teaching with BIKO'], d: ['한국비버정보교육연합', 'Bebras Korea'], r: ['제작', 'Producer'] },
          { y: 2025, row: 'projects', t: ['BIKO 프로그래밍 문항 해설 자료', 'Worked explanations of BIKO programming tasks'], d: ['반복 구조와 중첩 구조 9문항, 빈칸형과 프로그래밍형. 한국비버정보교육연합', 'Nine tasks on loops and nested structures, gap-fill and programming versions. Bebras Korea'], r: ['제작', 'Producer'] },
          { y: 2023, row: 'projects', t: ['자연어인공지능이 들려주는 미래교실 이야기', 'Natural language AI and the future classroom'], d: ['인천광역시교육청 원격교육연수원', 'Incheon Office of Education Online Training Institute'], r: ['개발', 'Developer'] },
          { y: 2023, row: 'projects', url: 'https://www.youtube.com/watch?v=bHd9LGlr7R0', t: ['비버챌린지 2023 그룹 Ⅰ 문항 해설 영상 8편', 'Eight videos explaining Bebras 2023 Group I tasks'], d: ['한국비버챌린지 유튜브', 'Bebras Korea channel on YouTube'], r: ['대본, 해설', 'Script and narration'] },
          { y: 2022, row: 'projects', t: ['초보 김쌤의 게더타운 입문기(입문, 심화)', 'Teacher Kim’s Guide to Gather Town (two courses)'], d: ['비상 티스쿨 원격교육연수원', 'Visang T-School Online Training Institute'], r: ['개발', 'Developer'] },
          { y: 2022, row: 'projects', t: ['바로 적용하는 디지털문해력 수업', 'Digital literacy lessons for immediate use'], d: ['디지털문해력 교사 직무연수, 인천광역시교육청 교육연수원', 'Teacher course, Incheon Office of Education Training Institute'], r: ['원고, 강의', 'Author, lecturer'] },
          { y: [2020, 2022], row: 'projects', n: { 2020: 1, 2021: 1, 2022: 1 }, t: ['비버챌린지 2020·2021·2022 문항 해설 영상', 'Videos explaining the Bebras tasks of 2020, 2021 and 2022'], d: ['한국비버챌린지 유튜브', 'Bebras Korea channel on YouTube'], r: ['해설', 'Narration'] },
          { y: 2021, row: 'projects', t: ['『엄마, 학교 다녀오겠습니다』 저자 강의', 'Author lecture on “Mum, I’m Off to School”'], d: ['비가자', 'BIGAZA'], r: ['강의 영상', 'Lecturer'] },
          { y: 2020, row: 'projects', t: ['귀여운 비버가 등장하는 정보과학 문제', 'Computer science problems with beavers'], d: ['2020 SW교육페스티벌 학생용 영상', 'Video for pupils, Software Education Festival 2020'], r: ['공동 제작', 'Co-producer'] },
          { y: 2020, row: 'projects', t: ['교실에서 바로 쓰는 인공지능', 'AI for immediate use in the classroom'], d: ['컴퓨터가 말을 이해할 수 있을까?(자연어 처리). 인천광역시교육청 원격교육연수원', 'Session on natural language processing. Incheon Office of Education Online Training Institute'], r: ['개발', 'Developer'] },
          { y: 2019, row: 'projects', t: ['SW교육 담당교원 역량강화', 'Professional development for software teachers'], d: ['한국과학창의재단', 'KOFAC'], r: ['개발', 'Developer'] },
          { y: 2019, row: 'projects', t: ['내 아이디어를 실현하는 SW교육', 'Turning ideas into software'], d: ['한국교원캠퍼스', 'Korea Teacher Campus'], r: ['개발', 'Developer'] },
          { y: 2019, row: 'projects', n: 2, t: ['소프트웨어 왕국에서 살아남기, 내 안의 컴퓨팅 사고력을 깨우는 비버챌린지', 'Surviving in the Software Kingdom; Awakening Computational Thinking with Bebras'], d: ['EBS 이솦', 'EBS ISOF'], r: ['개발', 'Developer'] },
          { y: 2017, row: 'projects', t: ['비브라스챌린지', 'Bebras Challenge'], d: ['정보통신기술센터', 'Information and Communication Technology Centre'], r: ['개발', 'Developer'] },
          { y: 2017, row: 'projects', t: ['스크래치 프로젝트 온라인 강좌', 'Online course: Scratch projects'], d: ['경성대학교. 추가 블록, 피하기 게임, 시뮬레이션, 보드게임(7~10주차)', 'Kyungsung University. Custom blocks, avoidance game, simulation, board game (weeks 7–10)'], r: ['콘텐츠 개발', 'Content developer'] },
        ],
      },
    ],
  },

  // ───────────────────────── 위원·자문
  {
    id: 'service', t: ['위원·자문', 'Service'],
    groups: [
      {
        t: ['위원회와 학회', 'Committees and associations'],
        items: [
          { y: [2025, 2026], row: 'service', key: true, t: ['국가교육위원회 AI 시대 교육 특별위원회', 'Special Committee on Education in the AI Era, National Education Commission'], d: ['인공지능 교육 정책 제안과 보고서 작성 참여', 'Policy proposals and reports on AI in education'], r: ['위원', 'Member'] },
          { y: [2026, null], row: 'service', t: ['한국장학재단 AI자기주도멘토링', 'AI Self-Directed Mentoring, Korea Student Aid Foundation'], r: ['자문위원', 'Advisory committee'] },
          { y: 2026, row: 'service', t: ['정보수업 개선 지원단', 'Support group for improving informatics lessons'], d: ['한국과학창의재단', 'KOFAC'], r: ['위원', 'Member'] },
          { y: 2026, row: 'service', t: ['AI 교육행정혁신 추진단', 'Task force on AI in school administration'], d: ['학교업무분석팀', 'School workload analysis team'], r: ['워킹그룹', 'Working group'] },
          { y: [2023, null], row: 'service', core: true, t: ['한국인공지능교육학회', 'Korean Association of Artificial Intelligence Education'], d: ['학술대회 운영, 논문집 편집', 'Conference organisation, proceedings'], r: ['간사', 'Secretary'] },
          { y: [2024, 2025], row: 'service', key: true, t: ['초등수학 3~4학년 AI디지털교과서 검정·재검정', 'Approval of AI digital textbooks, primary mathematics Grades 3–4'], d: ['한국과학창의재단', 'KOFAC'], r: ['심의위원', 'Review committee'] },
          { y: 2025, row: 'service', t: ['한국컴퓨터교육학회 논문지', 'The Journal of Korean Association of Computer Education'], d: ['투고 논문 심사', 'Peer review'], r: ['심사위원', 'Reviewer'] },
          { y: 2025, row: 'service', t: ['한국과학창의재단 평가위원 후보단', 'KOFAC pool of assessors'], r: ['위촉, 2025.08', 'Appointed August 2025'] },
          { y: [2021, 2025], row: 'service', t: ['인천 정보교육지원단, 디지털교육지원단', 'Incheon support groups for informatics and digital education'], d: ['인천광역시교육청', 'Incheon Metropolitan City Office of Education'], r: ['위원', 'Member'] },
          { y: 2023, row: 'service', t: ['크레존 모니터링단', 'CREZONE monitoring group'], d: ['한국과학창의재단', 'KOFAC'], r: ['위원', 'Member'] },
        ],
      },
      {
        t: ['심사와 자문', 'Review and advice'],
        items: [
          { y: 2026, row: 'service', n: 0, t: ['읽걷쓰 AI 활용 원칙·가이드 초안', 'Draft principles and guide for Read–Walk–Write AI'], d: ['인천광역시교육청', 'Incheon Metropolitan City Office of Education'], r: ['검토위원', 'Reviewer'] },
          { y: 2026, row: 'service', n: 0, t: ['K12 교육 콘텐츠', 'K–12 learning content'], d: ['엘리스', 'Elice'], r: ['자문위원', 'Adviser'] },
          { y: 2026, row: 'service', n: 0, t: ['초등 AI교육 디지털 콘텐츠 품질·기능 검수', 'Quality review of digital content for primary AI education'], d: ['한국과학창의재단', 'KOFAC'], r: ['검수', 'Reviewer'] },
          { y: 2026, row: 'service', n: 0, t: ['대학 교양교육 관점의 AI 교육 프레임워크 개발 델파이 조사', 'Delphi study on an AI education framework for general education in universities'], d: ['한림대학교', 'Hallym University'], r: ['전문가 패널', 'Expert panel'] },
          { y: 2025, row: 'service', t: ['AI기본사회, 교육의 대전환: AI교육 2.0 미래를 설계하다', 'AI as a Foundation of Society: Designing the Future of AI Education 2.0'], d: ['정책연구보고서, 한국인공지능교육학회', 'Policy report, Korean Association of Artificial Intelligence Education'], r: ['검토진', 'Reviewer'] },
          { y: 2025, row: 'service', n: 0, t: ['초1 맞춤형 늘봄 교육프로그램 개발과 개선', 'After-school programmes for Grade 1'], d: ['저학년 늘봄학교 사업, 경인교육대학교', 'Gyeongin National University of Education'], r: ['자문위원', 'Adviser'] },
          { y: [2023, 2025], row: 'service', t: ['인천 SW미래채움 강사협동조합 지원사업과 강사 선발', 'Incheon Mirae Chaeum instructor cooperatives and instructor selection'], d: ['인천테크노파크', 'Incheon Technopark'], r: ['평가위원', 'Assessor'] },
          { y: 2023, row: 'service', n: 0, t: ['AI교육 선도학교 우수 운영사례 공모전', 'Best practice competition for AI education leading schools'], d: ['한국과학창의재단', 'KOFAC'], r: ['심사위원', 'Judge'] },
          { y: 2022, row: 'service', n: 0, t: ['월드프렌즈 ICT봉사단 AI 교육 콘텐츠', 'AI learning content for the World Friends ICT volunteers'], d: ['한국지능정보사회진흥원', 'National Information Society Agency'], r: ['자문위원', 'Adviser'] },
        ],
      },
      { t: ['심사·자문 기록', 'Record of review and advice'], row: 'service', one: true, log: services },
      {
        t: ['학교 사업과 행사', 'School programmes and events'],
        items: [
          { y: [2019, null], row: 'service', t: ['미래채움 SW교육페스티벌', 'Mirae Chaeum Software Education Festival'], d: ['인천광역시', 'Incheon Metropolitan City'], r: ['기획, 운영, 사회', 'Planning, hosting'] },
          { y: 2025, row: 'service', t: ['읽걷쓰 4P 기반 창의융합수업 챌린지', 'Read–Walk–Write 4P integrated lesson challenge'], d: ['헬로메이플로 인천을 만드는 12차시 수업. 인천광역시교육청', 'Twelve lessons on building Incheon in Hello Maple. Incheon Metropolitan City Office of Education'], r: ['참여학급 운영', 'Participating class'] },
          { y: 2024, row: 'service', t: ['디지털교육 선도학교', 'Digital Education Leading School'], d: ['인천석정초등학교, 한국과학창의재단', 'Incheon Seokjeong Elementary School, KOFAC'], r: ['담당 교원', 'Lead teacher'] },
          { y: 2024, row: 'service', t: ['에코스마트팜 구축 사업', 'Eco-Smart Farm Project'], d: ['인천광역시교육청', 'Incheon Metropolitan City Office of Education'], r: ['운영', 'Organiser'] },
          { y: 2023, row: 'service', t: ['대한민국 SW교육 페스티벌 비버챌린지 부스', 'Bebras Challenge booth, Korea Software Education Festival'], r: ['부스 총괄, 2023.11', 'Booth lead, November 2023'] },
          { y: 2023, row: 'service', t: ['AI정보교육실 구축 사업', 'AI and Informatics Classroom Project'], d: ['인천광역시교육청', 'Incheon Metropolitan City Office of Education'], r: ['운영', 'Organiser'] },
          { y: [2018, 2023], row: 'service', t: ['SW교육 선도학교, SW·AI 중점학교', 'Software Education Leading Schools, Software and AI Focus Schools'], r: ['운영', 'Organiser'] },
          { y: [2019, 2021], row: 'service', t: ['한국메이커&코딩경진대회', 'Korea Maker & Coding Competition'], d: ['교육부, (사)에듀테크산업협회', 'Ministry of Education, EdTech Industry Association'], r: ['운영위원', 'Steering committee'] },
        ],
      },
    ],
  },

  // ───────────────────────── 수상
  {
    id: 'awards', t: ['수상', 'Awards'],
    groups: [
      {
        items: [
          { y: 2026, row: 'awards', key: true, t: ['한국인공지능교육학회 하계학술대회 우수논문상', 'Outstanding paper award, Summer Conference of the Korean Association of Artificial Intelligence Education'], d: ['생성형 AI 활용 수학 탐구에서 프롬프트 변화와 인간의 판단', 'Prompt changes and human judgement in mathematical inquiry with generative AI'], r: ['우수논문상', 'Outstanding paper'] },
          { y: 2026, row: 'awards', t: ['2026년 디지털새싹 우수 교원', 'Outstanding Digital Saessak teacher of 2026'], d: ['한국과학창의재단', 'KOFAC'], r: ['선정', 'Selected'] },
          { y: 2024, row: 'awards', key: true, t: ['정보교육 유공 표창', 'Commendation for contributions to informatics education'], d: ['교육부', 'Ministry of Education'], r: ['교육부장관상', 'Minister’s award'] },
          { y: 2022, row: 'awards', t: ['제4회 교육 공공데이터 분석·활용대회', 'Fourth Education Public Data Competition'], d: ['진학 도우미: 나의 학교는?', 'School admissions guide: Which school is mine?'], r: ['장려상', 'Honourable mention'] },
          { y: 2019, row: 'awards', key: true, t: ['제1회 SW교육 우수사례 공모전', 'First Software Education Best Practice Competition'], d: ['생활 속 재난안전 문제를 절차적으로 해결하기', 'Solving everyday disaster safety problems step by step'], r: ['최우수상', 'Top excellence award'] },
          { y: 2019, row: 'awards', t: ['제2회 팩트체킹 공모전', 'Second Fact-Checking Competition'], d: ['두 언론체계에 대한 대화(Dialogo Sopra I due Massimi Sistemi la stampa)', 'Dialogo Sopra I due Massimi Sistemi la stampa (Dialogue on two press systems)'], r: ['에세이 부문 우수상', 'Excellence award, essay'] },
          { y: 2015, row: 'awards', t: ['비만 예방 및 관리 사업 공모전', 'Obesity Prevention and Management Competition'], d: ['국민건강보험공단', 'National Health Insurance Service'], r: ['우수상', 'Excellence award'] },
        ],
      },
    ],
  },
];

// 강의 안내문이나 자료집에 옮겨 쓰는 소개글
export const bio = [
  {
    t: ['짧은 글', 'Short'],
    x: [
      '인천석정초등학교 교사이자 가천대학교 교육대학원 AI융합전공 겸임교수. 경인교육대학교 교육전문대학원에서 컴퓨터교육 박사과정을 수료했다.',
      'Doyong Kim teaches at Incheon Seokjeong Elementary School and is an adjunct professor of AI convergence education at Gachon University, Korea.',
    ],
  },
  {
    t: ['긴 글', 'Long'],
    x: [
      '2015년부터 인천에서 초등학생을 가르치고 있다. 인천석정초등학교에서 지역공동 SW영재학급을 맡고 있으며, 가천대학교 교육대학원 AI융합전공 겸임교수와 경인교육대학교 컴퓨터교육과 강사로 교사와 예비 교사를 가르친다. 한국비버정보교육연합 운영위원으로 활동하면서 비버챌린지 국제 문항 워크숍에 문항 13개를 출제했고, 국가교육위원회 AI 시대 교육 특별위원회 위원을 지냈다. 지은 책으로 『챗GPT와 썸타기』(공저, 2023 세종도서 학술부문), 『엄마, 학교 다녀오겠습니다』, 『인공지능은 처음이라』(공저) 등이 있다.',
      'Doyong Kim has taught primary school pupils in Incheon, Korea, since 2015 and leads the regional software class for gifted pupils at Incheon Seokjeong Elementary School. Kim also teaches teachers and future teachers as an adjunct professor of AI convergence education at Gachon University and a lecturer at Gyeongin National University of Education. Kim has written thirteen tasks for the International Bebras Task Workshops and served on the National Education Commission’s Special Committee on Education in the AI Era. Books include Getting to Know ChatGPT (co-author, 2023 Sejong Book) and Mum, I’m Off to School.',
    ],
  },
];
export const photo = { url: 'Profiles.png', t: ['프로필 사진', 'Portrait photo'], get: ['내려받기', 'Download'] };

// 집필 중인 책 영상: 연도표 바로 아래에 나온다. 책 목록은 위 books 의 wip 항목을 그대로 쓴다
//   src    film 폴더의 파일 이름 앞부분 (.mp4 영상, .webp 첫 화면, -sheet.png 한 장 그림, -map.webp 작은 공책)
//   at     화면 아홉 개가 시작하는 때(초), 마지막 숫자는 공책 전체가 보이기 시작하는 때
//   pages  화면마다 하는 말
export const film = {
  t: ['집필 중인 책', 'Books in preparation'],
  name: ['데이터로 학습한다는 착각', 'The Illusion of Learning from Data'],
  label: ['컴퓨터를 구합니다, 소리 없는 영상 1분 15초', 'A Computer Wanted, silent film, 1 minute 15 seconds'],
  src: ['film/computer-ko', 'film/computer-en'],
  at: [[0, 5.75, 14.43, 21.88, 30.16, 37.58, 47.67, 55.65, 64.67, 71.02], [0, 5.75, 14.37, 21.88, 30.31, 37.69, 47.64, 55.36, 64.48, 70.89]],
  pages: [
    ['1892년 뉴욕타임스 공고. 컴퓨터는 사람의 직업이었습니다.', 'A notice in The New York Times, 1892. Computer was a job held by people.'],
    ['1936년 튜링. 표 네 줄이면 0과 1을 번갈아 계속 씁니다.', 'Turing, 1936. Four lines of a table write 0 and 1 in turn, without end.'],
    ['1936년 튜링. 이제 이 컴퓨터의 일을 할 기계를 만들 수 있다. 여기 적힌 컴퓨터도 사람입니다.', 'Turing, 1936. We may now construct a machine to do the work of this computer. This computer is a person too.'],
    ['1950년 튜링. 사람인 척하는 기계는 덧셈도 일부러 틀리게 합니다.', 'Turing, 1950. A machine posing as a person gets a sum wrong on purpose.'],
    ['2025년. 사람인 척하라고만 시킨 AI에게 사람들은 100번 중 36번 속았습니다.', '2025. Told only to pass as human, an AI fooled people 36 times in 100.'],
    ['2025년. 열아홉 살 말투까지 시킨 AI에게 사람들은 100번 중 73번 속았습니다.', '2025. Told to talk like a nineteen-year-old, it fooled people 73 times in 100.'],
    ['2026년. AI가 해도 되는지 물으면 사람은 100번 중 97번 승인했습니다.', '2026. When an AI asked for permission, people approved 97 times in 100.'],
    ['네 번 읽으면 40%, 한 번 읽고 세 번 떠올리면 61%. 일주일 뒤에 기억한 양입니다.', 'Read four times, 40%. Read once and recalled three times, 61%. What students remembered a week later.'],
    ['무엇을 만들었는가와 무엇을 배웠는가는 다른 질문입니다.', 'What you made and what you learned are different questions.'],
  ],
};

export const quote = [
  '계산은 보통 종이에 기호를 적어서 한다. 이 종이가 어린이의 산수 공책처럼 네모 칸으로 나뉘어 있다고 해 두자.',
  'Computing is normally done by writing certain symbols on paper. We may suppose this paper is divided into squares like a child’s arithmetic book.',
];
export const quoteFrom = ['앨런 튜링, 1936', 'Alan Turing, 1936'];
