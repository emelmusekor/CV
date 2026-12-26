// 심사·자문 기록. 한 줄이 한 건이다.
//   y 연도 / d 날짜('MM-DD' 또는 달만 아는 것은 'MM'), 여러 날이면 첫날과 마지막 날 / t 내용 / p 기관·학교 / r 역할 : [한국어, 영어]
// 새로 생기면 맨 위에 한 줄 보태고 node src/build.mjs --pdf 를 실행한다.

const kofac = ['한국과학창의재단', 'KOFAC'];
const itp = ['인천테크노파크', 'Incheon Technopark'];
const ice = ['인천광역시교육청', 'Incheon Metropolitan City Office of Education'];
const duk = ['덕성여자대학교', 'Duksung Women’s University'];

const judge = ['심사위원', 'Judge'];
const assess = ['평가위원', 'Assessor'];
const advise = ['자문', 'Adviser'];
const review = ['검토', 'Reviewer'];
const consult = ['컨설팅', 'Consultant'];
const coord = ['코디네이터', 'Coordinator'];
const mentor = ['멘토', 'Mentor'];
const panel = ['전문가 패널', 'Expert panel'];
const interview = ['면접위원', 'Interviewer'];
const support = ['지원단', 'Support group'];

export const services = [
  // ───────── 2026
  { y: 2026, d: '12', t: ['인천 SW미래채움 AI·SW 교육 교안 35개', 'Thirty-five lesson plans for Incheon Mirae Chaeum'], p: itp, r: ['검수', 'Reviewer'] },
  { y: 2026, d: '12', t: ['초등 AI교육 디지털 콘텐츠 품질·기능 검수', 'Quality review of digital content for primary AI education'], p: kofac, r: ['검수', 'Reviewer'] },
  { y: 2026, d: '12', t: ['청람2050 교육', 'Cheongram 2050 education plan'], p: ['인천청람초등학교', 'Incheon Cheongram Elementary School'], r: advise },
  { y: 2026, d: '12-02', t: ['석사학위논문 2편', 'Two master’s theses'], p: ['가천대학교 교육대학원', 'Graduate School of Education, Gachon University'], r: ['심사위원', 'Examiner'] },
  { y: 2026, d: '11-14 12-01', t: ['대학 교양교육 관점의 AI 교육 프레임워크 개발 델파이 조사', 'Delphi study on an AI education framework for general education in universities'], p: ['한림대학교', 'Hallym University'], r: panel },
  { y: 2026, d: '11-18', t: ['읽걷쓰 AI 게임 「2050 청람 AI 전문학교」', '“2050 Cheongram AI School”, a Read–Walk–Write AI game'], p: ['인천청람초등학교 교사 공동체', 'Teacher community, Incheon Cheongram Elementary School'], r: advise },
  { y: 2026, d: '11-04 11-17', t: ['이슈페이퍼 원고', 'Issue paper manuscripts'], p: kofac, r: ['감수', 'Reviewer'] },
  { y: 2026, d: '11 12', t: ['AI·STEAM 통합 플랫폼 콘텐츠 메타데이터', 'Content metadata for the integrated AI and STEAM platform'], p: kofac, r: ['검수', 'Reviewer'] },
  { y: 2026, d: '10-21', t: ['AI 선도학교 컨설팅', 'Consultancy for an AI leading school'], p: ['동명초등학교', 'Dongmyeong Elementary School'], r: consult },
  { y: 2026, d: '10-20', t: ['디지털새싹 초등 과정', 'Digital Saessak primary course'], p: duk, r: advise },
  { y: 2026, d: '10-13', t: ['인천 ICT이노베이션스퀘어 교육 우수사례 선정평가', 'Best practice selection, Incheon ICT Innovation Square'], p: itp, r: assess },
  { y: 2026, d: '08-03 08-06', t: ['초등 정보교육 학습보완자료 개발 연구', 'Research on supplementary learning materials for primary informatics'], p: kofac, r: advise },
  { y: 2026, d: '07-22 10-17', t: ['AI 디지털 리터러시 문항 개발과 수준 설정', 'Item development and standard setting for an AI and digital literacy test'], p: ['고려사이버대학교', 'The Cyber University of Korea'], r: advise },
  { y: 2026, d: '07-22 07-26', t: ['파이썬 교육용 코드 데이터셋', 'A Python code dataset for education'], p: ['한림대학교', 'Hallym University'], r: ['전문가 평가', 'Expert rater'] },
  { y: 2026, d: '07-16 07-22', t: ['초·중등 AI 교육안', 'AI lesson plans for primary and secondary schools'], p: ['교육부, 한국과학창의재단', 'Ministry of Education, KOFAC'], r: advise },
  { y: 2026, d: '07-09 07-10', t: ['늘봄 강사 면접', 'Interviews of after-school instructors'], p: ['온라인', 'Online'], r: interview },
  { y: 2026, d: '06-26 12-16', t: ['찾아가는 학교 컨설팅', 'School-based consultancy'], p: ['안양여자고등학교, 안양 샘모루초등학교', 'Anyang Girls’ High School, Saemmoru Elementary School'], r: coord },
  { y: 2026, d: '06-23 06-25', t: ['늘봄 과학 프로그램 컨설팅', 'Consultancy on after-school science programmes'], r: consult },
  { y: 2026, d: '05 07-06', t: ['디지털새싹 교안과 강사역량강화 과정', 'Digital Saessak lesson plans and instructor course'], p: duk, r: advise },
  { y: 2026, d: '03-12 06-28', t: ['대학생 AI 멘토링 표준 프로그램', 'Standard programme for AI mentoring by university students'], p: ['한국장학재단', 'Korea Student Aid Foundation'], r: ['초등 전문가 검토', 'Primary-level reviewer'] },
  { y: 2026, d: '02-13 03-05', t: ['K12 교육 콘텐츠', 'K–12 learning content'], p: ['엘리스', 'Elice'], r: ['자문위원', 'Adviser'] },
  { y: 2026, d: '02-12', t: ['「읽걷쓰 AI」 활용 원칙·가이드 초안', 'Draft principles and guide for Read–Walk–Write AI'], p: ice, r: ['검토위원', 'Reviewer'] },
  { y: 2026, d: '02-04 02-06', t: ['RISE 늘봄학교 강사 2차 면접', 'Second-round interviews of after-school instructors'], p: ['경인교육대학교', 'Gyeongin National University of Education'], r: interview },

  // ───────── 2025
  { y: 2025, d: '12-03', t: ['생성형 AI를 활용한 디지털새싹 발전 방향', 'Future directions of Digital Saessak with generative AI'], p: duk, r: advise },
  { y: 2025, d: '11-10 11-30', t: ['인공지능 맞춤형 교수학습 플랫폼(AIEP) 시범운영', 'Pilot of AIEP, an AI-based adaptive learning platform'], p: ice, r: ['시범운영단', 'Pilot group'] },
  { y: 2025, d: '10-26', t: ['디지털 연구학교 데이터 분석', 'Data analysis for a digital research school'], p: ['인천소양초등학교', 'Incheon Soyang Elementary School'], r: consult },
  { y: 2025, d: '10-15', t: ['유아 문화다양성 교육 교사 실행서', 'A teacher handbook on cultural diversity in early childhood'], p: ['서울대학교 산학협력단', 'Seoul National University R&DB Foundation'], r: ['현장 적합성 검토', 'Field reviewer'] },
  { y: 2025, d: '09-23 10-02', t: ['디지털 기반 학생 맞춤 선도학교 컨설팅', 'Consultancy for digital leading schools'], p: ['해송초, 상아초, 소래초, 예송중 외. 인천광역시교육청', 'Haesong, Sanga and Sorae Elementary Schools, Yesong Middle School and others, Incheon'], r: consult },
  { y: 2025, d: '09', t: ['늘봄 프로그램 기획안과 내용 전문성', 'After-school programme proposals'], r: ['자문', 'Adviser'] },
  { y: 2025, d: '08-23', t: ['초·중등 교원 AI교육 수업역량 강화 연수 운영계획', 'Plan for a national teacher course on AI in lessons'], r: review },
  { y: 2025, d: '07-16 11-18', t: ['찾아가는 학교 컨설팅', 'School-based consultancy'], p: ['신석초, 신월초, 효성동초, 광명동초', 'Sinseok, Sinwol, Hyoseongdong and Gwangmyeongdong Elementary Schools'], r: coord },
  { y: 2025, d: '07-15', t: ['늘봄 지원 강사 2차 면접', 'Second-round interviews of after-school instructors'], r: interview },
  { y: 2025, d: '07-03', t: ['시도 맞춤형 디지털튜터 운영학교 컨설팅', 'Consultancy for schools with digital tutors'], p: ['한국과학창의재단, 인천', 'KOFAC, Incheon'], r: consult },
  { y: 2025, d: '05-24', t: ['디지털새싹 「뚝딱뚝딱 스마트 체육교실 메이커」', 'Digital Saessak programme “Smart PE Class Makers”'], p: ['에프엔제이', 'FNJ'], r: advise },
  { y: 2025, d: '04-28 07-14', t: ['항공교육 교안과 학생 교재', 'Lesson plans and pupil books on aviation'], p: ['국립항공박물관, 에프엔제이', 'National Aviation Museum, FNJ'], r: review },
  { y: 2025, d: '04-25', t: ['글로컬 문제해결 교수학습자료', 'Teaching materials on glocal problem solving'], p: ice, r: ['검토위원', 'Reviewer'] },
  { y: 2025, d: '02-26 05-29', t: ['인천 늘봄학교 강사 컨설팅', 'Consultancy for after-school instructors in Incheon'], p: ['인천광역시 늘봄학교', 'Incheon after-school programme'], r: consult },
  { y: 2025, d: '02-11 02-12', t: ['인천 SW미래채움 강사 선발 서류평가', 'Selection of instructors for Incheon Mirae Chaeum'], p: itp, r: assess },

  // ───────── 2024
  { y: 2024, d: '11-30', t: ['AI융합교육연구지원센터 전문가 자문', 'AI Convergence Education Research Support Centre'], p: ['대구교육대학교 산학협력단', 'Daegu National University of Education'], r: advise },
  { y: 2024, d: '11-15 11-22', t: ['찾아가는 학교 컨설팅', 'School-based consultancy'], p: ['진산초, 샘모루초, 부마초', 'Jinsan, Saemmoru and Buma Elementary Schools'], r: coord },
  { y: 2024, d: '10-20 11-03', t: ['디지털튜터양성센터 운영 점검', 'Monitoring of the Digital Tutor Training Centre'], p: ['인천', 'Incheon'], r: ['모니터링단', 'Monitoring group'] },
  { y: 2024, d: '10-17', t: ['디지털새싹 교육 프로그램 효과성 분석 도구', 'Instrument for evaluating Digital Saessak programmes'], p: ['안동대학교', 'Andong National University'], r: review },
  { y: 2024, d: '10 12', t: ['AI 기반 학습 멘토링 효과성 검증 연구', 'Study of the effectiveness of AI-based mentoring'], p: ['호서대학교 산학협력단', 'Hoseo University'], r: advise },
  { y: 2024, d: '09-26 10-02', t: ['교실혁명 선도교사 연수 개선 초점집단면접', 'Focus group on improving the national lead teacher course'], p: ['한국교육학술정보원', 'KERIS'], r: ['강사 패널', 'Instructor panel'] },
  { y: 2024, d: '07-29', t: ['인문사회 영재교육 활성화 방안 연구', 'Research on gifted education in the humanities and social sciences'], r: advise },
  { y: 2024, d: '07-08 12-10', t: ['인천 SW미래채움 강사협동조합 지원사업 중간·최종평가', 'Interim and final assessment of Incheon Mirae Chaeum instructor cooperatives'], p: itp, r: assess },
  { y: 2024, d: '05-31 11-14', t: ['늘봄 수업 컨설팅', 'Consultancy on after-school lessons'], p: ['늘봄지원센터', 'After-School Support Centre'], r: consult },
  { y: 2024, d: '05-08', t: ['디지털새싹 교강사 연수 교재', 'Training materials for Digital Saessak instructors'], p: ['안동대학교, 대구한의대학교', 'Andong National University, Daegu Haany University'], r: advise },
  { y: 2024, d: '04 07', t: ['온라인 코딩파티 시즌 1 운영과 개선', 'Running and improving the Online Coding Party, season 1'], p: ['한국비버정보교육연합, 한국과학창의재단', 'Bebras Korea, KOFAC'], r: advise },

  // ───────── 2023
  { y: 2023, d: '12-28', t: ['STEM 분야 인적자원개발 정책 연구', 'Policy research on human resources in STEM'], p: ['한국여성정책연구원', 'Korean Women’s Development Institute'], r: advise },
  { y: 2023, d: '12-08', t: ['SW영재교육 자문회의', 'Gifted education in software'], p: kofac, r: advise },
  { y: 2023, d: '11-15 12-21', t: ['AI교육 선도학교 우수 운영사례 공모전', 'Best practice competition for AI education leading schools'], p: kofac, r: judge },
  { y: 2023, d: '10-19', t: ['AR 사이언스 학교 수업용 지도안', 'Lesson plans for AR Science'], p: ['웅진씽크빅', 'Woongjin ThinkBig'], r: review },
  { y: 2023, d: '08-23', t: ['하반기 디지털새싹 캠프', 'Digital Saessak camps, second half of 2023'], p: ['조은에듀테크', 'Joeun Edutech'], r: advise },
  { y: 2023, d: '08-17 12-20', t: ['인천 SW미래채움 강사협동조합 지원사업 선정·최종평가', 'Selection and final assessment of Incheon Mirae Chaeum instructor cooperatives'], p: itp, r: assess },
  { y: 2023, d: '07-14 08-29', t: ['시도교육청 디지털 문제해결센터 컨설팅', 'Consultancy for digital support centres at offices of education'], p: ['한국과학창의재단, 인천광역시교육청교육과학정보원', 'KOFAC, Incheon Institute of Education, Science and Information'], r: consult },
  { y: 2023, d: '04-13 12-20', t: ['서·논술형 평가', 'Constructed-response assessment'], p: ice, r: support },
  { y: 2023, d: '03-29 04-05', t: ['Code.org 「CS Fundamentals」 한국어 번역', 'Korean translation of Code.org CS Fundamentals'], r: ['번역 검수', 'Proofreader'] },

  // ───────── 2022
  { y: 2022, d: '12-19', t: ['비버 코딩 플랫폼 BIKO 시범 적용', 'Trial of the BIKO online judge'], p: ['한국비버챌린지', 'Bebras Korea'], r: advise },
  { y: 2022, d: '11-24 11-30', t: ['초등 문화다양성 교재·지도서', 'Textbook and teacher’s guide on cultural diversity'], p: ['서울대학교 산학협력단', 'Seoul National University R&DB Foundation'], r: review },
  { y: 2022, d: '11-20 12-07', t: ['AI·디지털 교사연수 모형 개발 델파이 조사', 'Delphi study on a model for AI and digital teacher training'], r: panel },
  { y: 2022, d: '11-09 11-19', t: ['코딩교육 전면화 TF', 'Task force on coding education for all pupils'], p: ice, r: ['참여', 'Member'] },
  { y: 2022, d: '11-09 11-18', t: ['AI교육 선도학교 컨설팅', 'Consultancy for AI education leading schools'], p: ['마전초, 작전초, 선학초', 'Majeon, Jakjeon and Seonhak Elementary Schools, Incheon'], r: consult },
  { y: 2022, d: '11-04 12-03', t: ['학교 문화예술교육 「예술로 탐구생활」 1권역', 'School arts education project, region 1'], p: ['상명대학교 산학협력단', 'Sangmyung University'], r: ['전문가 멘토', 'Expert mentor'] },
  { y: 2022, d: '10-28 11-02', t: ['인천 학생 SW해커톤 챌린지', 'Incheon Student Software Hackathon'], p: ['인천재능고, 인천가좌중', 'Incheon Jaeneung High School, Incheon Gajwa Middle School'], r: mentor },
  { y: 2022, d: '10-27', t: ['에듀테크 서비스 「코드트리」', 'Educational technology service “Codetree”'], p: ['에듀테크배움터', 'EdTech learning centre'], r: review },
  { y: 2022, d: '10-14', t: ['콜롬비아 교원 초청연수 토론', 'Discussion with visiting teachers from Colombia'], p: ice, r: ['사회', 'Moderator'] },
  { y: 2022, d: '10', t: ['ISTE AI 교재 컴퓨터과학 부분 번역본', 'Korean translation of ISTE AI materials, computer science part'], p: ['한국교원대학교 연구팀', 'Korea National University of Education'], r: review },
  { y: 2022, d: '08-24 08-26', t: ['코로나19 공동체 회복 교육 지도서', 'Teacher’s guide on community recovery after COVID-19'], p: ['인용 표기, 저작권, 어법', 'Citations, copyright and language'], r: review },
  { y: 2022, d: '05-23 08-10', t: ['월드프렌즈 ICT봉사단 AI 교육 콘텐츠', 'AI learning content for the World Friends ICT volunteers'], p: ['한국지능정보사회진흥원', 'National Information Society Agency'], r: ['자문위원', 'Adviser'] },
  { y: 2022, d: '05-16 06-15', t: ['학교 맞춤형 디지털문해력 교육 컨설팅', 'Consultancy on digital literacy'], p: ['인천은봉초, 경인교대부설초', 'Incheon Eunbong Elementary School, GINUE Elementary School'], r: consult },
  { y: 2022, d: '05-16 05-20', t: ['정보교사 멘토링', 'Mentoring for informatics teachers'], r: mentor },
  { y: 2022, d: '05-11 09-23', t: ['미디어교육 현장지원', 'Media education in schools'], p: ice, r: support },

  // ───────── 2021
  { y: 2021, d: '12-14', t: ['안산형 디지털 리터러시 교육과정 구성', 'Digital literacy curriculum for Ansan'], p: ['에프엔제이', 'FNJ'], r: advise },
  { y: 2021, d: '09-12', t: ['AI교육 콘텐츠 커리큘럼', 'Curriculum for AI education content'], p: ['한국과학창의재단, 알고리마', 'KOFAC, Algorima'], r: review },
  { y: 2021, d: '08-06 08-07', t: ['비버챌린지 선도교원 연수 문항', 'Tasks for the Bebras lead teacher course'], p: ['한국비버챌린지', 'Bebras Korea'], r: advise },
  { y: 2021, d: '06-10', t: ['영재교육 컨설팅', 'Consultancy on gifted education'], p: ['인천광역시동부교육지원청', 'Incheon Dongbu District Office of Education'], r: consult },
  { y: 2021, d: '06', t: ['『이제 시작이야! 컴퓨팅 사고력으로 인공지능까지 파이썬』', 'A Python course book on computational thinking and AI'], p: ['연두에디션', 'Yeondoo Edition'], r: ['원고 검수', 'Manuscript reviewer'] },
  { y: 2021, d: '06-01 07-26', t: ['경기도 디지털 역량강화 교육 사업', 'Gyeonggi digital skills programme'], p: ['컴퓨팅 사고력 기초 10차시와 교재', 'Ten sessions on computational thinking'], r: advise },

  // ───────── 2020
  { y: 2020, d: '12-16', t: ['구글 기반 인공지능 적용을 위한 전문가 협의회', 'Expert meeting on applying Google-based AI'], p: ice, r: ['협의위원', 'Panel member'] },
  { y: 2020, d: '12-12', t: ['SW영재 심사', 'Assessment of gifted software pupils'], p: ['인천진산과학고등학교', 'Incheon Jinsan Science High School'], r: judge },
  { y: 2020, d: '11-23 11-25', t: ['인천 SW 해커톤', 'Incheon Software Hackathon'], p: ['신정초, 옥련중', 'Sinjeong Elementary School, Ongnyeon Middle School'], r: mentor },
  { y: 2020, d: '10-05', t: ['인천 SW미래채움 강사 개발 교안', 'Lesson plans by Incheon Mirae Chaeum instructors'], p: itp, r: consult },
  { y: 2020, d: '05-21', t: ['전국민 SW·AI교육 활성화 초·중등 정책 간담회', 'Policy meeting on software and AI education for all'], p: kofac, r: ['서면 의견', 'Written opinion'] },
  { y: 2020, d: '03-24 04-07', t: ['코로나19 대응 원격교육 교사 상담 15일', 'Fifteen days of remote teaching support for teachers during COVID-19'], p: ['인천', 'Incheon'], r: support },

  // ───────── 2019
  { y: 2019, d: '12-17 12-20', t: ['비버챌린지 2019 지도교사 멘토링', 'Mentoring for Bebras 2019 teachers'], p: ['한국비버챌린지', 'Bebras Korea'], r: mentor },
  { y: 2019, d: '11-11 11-18', t: ['학교 컨설팅', 'School consultancy'], p: ['인천청람초, 경원초', 'Incheon Cheongram and Gyeongwon Elementary Schools'], r: consult },
  { y: 2019, d: '11-07 12-17', t: ['글로벌 SW교육 컨퍼런스 이슈페이퍼 번역', 'Translated issue papers, Global Software Education Conference'], p: kofac, r: ['감수', 'Reviewer'] },
  { y: 2019, d: '10-29 12-27', t: ['청소년 해커톤 대회', 'Youth hackathon'], r: mentor },
  { y: 2019, d: '08-21', t: ['학교 컨설팅', 'School consultancy'], p: ['신월초등학교', 'Sinwol Elementary School'], r: consult },
  { y: 2019, d: '07-31 08-04', t: ['『코딩·메이커』 교과서(인정도서)', '“Coding and Making”, an approved textbook'], p: ['금성출판사', 'Kumsung Publishing'], r: advise },
  { y: 2019, d: '07-24 12-19', t: ['EBS2 「무한상상! 생활 속 소프트웨어」 방송 5회', 'EBS2 television series on everyday software, five episodes'], p: ['EBS, 뉴데이픽처스', 'EBS, New Day Pictures'], r: advise },
  { y: 2019, d: '07-11', t: ['교원 연수 심사', 'Assessment of teacher courses'], p: kofac, r: judge },
  { y: 2019, d: '06-05', t: ['SW 심사위원회', 'Software education judging committee'], p: ['교육부, 한국에듀테크산업협회', 'Ministry of Education, Korea EdTech Industry Association'], r: judge },

  // ───────── 2018
  { y: 2018, d: '12-12', t: ['강사진 평가', 'Assessment of instructors'], p: kofac, r: assess },
  { y: 2018, d: '12-10', t: ['학교 컨설팅', 'School consultancy'], p: ['신송초등학교', 'Sinsong Elementary School'], r: consult },
  { y: 2018, d: '08-27 11-09', t: ['SW교육 선도학교 발전방향 연구 중간평가', 'Interim assessment of a study on software education leading schools'], p: kofac, r: assess },
  { y: 2018, d: '01-27', t: ['퍼스트 레고 리그(FLL)', 'FIRST LEGO League'], r: judge },
];
