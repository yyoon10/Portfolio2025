/* ============================================================
   Projects — the list and every detail page are drawn from this array.

   One entry per project, in display order:
     slug        URL id → #project/<slug>, and the image folder name
     hidden      optional; true hides the project from the list and its detail page
     shortTitle  image alt text and the placeholder card label
     title       full title (list item and detail-page heading)
     category    professional | competitions | personal   (drives the filter)
     org, date, team   org on one line, date (and team, on the detail page) on the next
     thumb       list thumbnail (1.45 : 1), or null for a text placeholder
     gallery     detail-page images; leave [] until they exist.
                 e.g. ["images/projects/sanjae-mate/01.jpg", ".../02.jpg"]
     summary     optional paragraph shown above the bullet points (HTML allowed)
     features    bullet points (HTML allowed)
     note        optional small print under the main image
     links       [{ label, href }]
     tags        tool / stack chips
   ============================================================ */
window.PROJECTS = [
    {
        "slug": "fund-ops",
        "shortTitle": "Fund Ops Platform",
        "title": "Unified Fund Operations Platform",
        "category": "professional",
        "org": "Dawon Asset Management",
        "date": "2026.08 &ndash; 11",
        "team": "Solo",
        "thumb": "images/projects/fund-ops/01.jpg",
        "gallery": [
            "images/projects/fund-ops/02.jpg",
            "images/projects/fund-ops/03.jpg",
            "images/projects/fund-ops/06.jpg",
            "images/projects/fund-ops/04.jpg",
            "images/projects/fund-ops/07.jpg",
            "images/projects/fund-ops/05.jpg"
        ],
        "summary": "Designed and developed a unified platform automating fund operations across 33 funds.",
        "features": [
            "<strong>Context</strong> Critical fund operations ran on fragmented, formula-heavy spreadsheets, creating operational inefficiencies and exposing funding calculations to errors",
            "<strong>Action</strong> Defined transformation priorities with fund managers, redesigned fragmented operational workflows, and led the end-to-end implementation of a unified platform across 33 funds",
            "<strong>Impact</strong> Reduced daily manual workload by 50% for 8 fund managers overseeing $450M AUM and $900M in daily repo funding; standardized 50K+ legacy formulas and fixed existing calculation errors"
        ],
        "links": [],
        "tags": [
            "Python",
            "FastAPI",
            "pandas",
            "PostgreSQL",
            "React",
            "TypeScript",
            "AWS (EC2, RDS, S3, ALB)"
        ],
        "note": "&#8251; All data shown is fictitious and unrelated to any actual company or fund."
    },
    {
        "slug": "article-agent",
        "shortTitle": "Newsroom Agent",
        "title": "Newsroom Agent: Multi-Agent Article Production",
        "category": "professional",
        "org": "Wrtn Technologies",
        "date": "2025.06 &ndash; 08",
        "team": "Solo",
        "thumb": "images/projects/article-agent/02.jpg",
        "gallery": [
            "images/projects/article-agent/03.jpg",
            "images/projects/article-agent/05.jpg"
        ],
        "summary": "Planned and built six AI agents that automate article production, reducing quality variance across reporters.",
        "features": [
            "<strong>Context</strong> Article quality varied by reporter, and every article repeated the same manual steps from research to copy review",
            "<strong>Action</strong> Decomposed the newsroom workflow into six LangGraph agents (topic recommendation, research, drafting, headlines, copy review, and reader-targeted recommendation), using few-shot prompting to keep article quality consistent while preserving each reporter&rsquo;s voice",
            "<strong>Impact</strong> Drafting agent adopted as the core of a government press-release agent, helping secure the contract"
        ],
        "links": [
            {
                "label": "Article",
                "href": "https://platum.kr/archives/271686"
            }
        ],
        "tags": [
            "Python",
            "LangGraph",
            "Gradio",
            "Figma",
            "LLM (GPT, Claude, Gemini, Qwen)"
        ]
    },
    {
        "slug": "quant-research",
        "shortTitle": "Quant Research",
        "title": "Equity Factor Research &amp; Backtesting",
        "category": "professional",
        "org": "Dawon Asset Management",
        "date": "2026.03 &ndash; 05",
        "team": "Team of 2",
        "thumb": "images/projects/quant-research/overview.jpg",
        "gallery": [],
        "summary": "Rebuilt 25 years of KOSPI and KOSDAQ data (300M rows) into a database and pipeline for backtesting an equity private fund&rsquo;s factor strategies.",
        "features": [
            "<strong>Context</strong> An equity private fund needed a systematic approach to evaluating factor hypotheses and identifying investment opportunities across 25 years of KOSPI and KOSDAQ data",
            "<strong>Action</strong> Established a scalable research framework integrating 300M rows of market and financial data, validating factor hypotheses through quintile backtests, beta-neutral long&ndash;short returns, and information coefficients",
            "<strong>Impact</strong> Reduced backtesting runtime by 80%, accelerating investment research and portfolio rebalancing analysis; identified a top-performing factor group with a 22.1% annualized backtested return"
        ],
        "links": [],
        "tags": [
            "Python",
            "pandas",
            "NumPy",
            "Matplotlib",
            "Seaborn",
            "MySQL",
            "GCP",
            "SQLAlchemy"
        ],
        "note": "&#8251; All data shown is fictitious and unrelated to any actual company or fund."
    },
    {
        "slug": "rider-safety",
        "shortTitle": "Rider Safety AI",
        "title": "Injury Claim Guidance for Delivery Riders",
        "category": "competitions",
        "org": "2024 Outstanding Undergraduate Research Award, CAU AI Humanities",
        "date": "2024.08",
        "team": "Team of 2",
        "thumb": "images/projects/rider-safety/poster.jpg",
        "gallery": [],
        "summary": "Planned an AI service that predicts injury severity and guides delivery riders through injury claims; only about 10% of injured riders are compensated.",
        "features": [
            "<strong>Context</strong> Despite rising workplace accidents among delivery riders, only around 10% of injured workers received compensation",
            "<strong>Action</strong> Developed an AI-assisted claims guidance solution combining injury severity prediction from 14,944 accident records with personalized compensation guidance generated by an LLM",
            "<strong>Impact</strong> Achieved 96.5% injury severity prediction accuracy (F1: 0.96), demonstrating the feasibility of AI-assisted claims guidance"
        ],
        "links": [
            {
                "label": "Poster",
                "href": "projects/rider_poster.pdf"
            },
            {
                "label": "Report",
                "href": "projects/rider_report.pdf"
            },
            {
                "label": "Article",
                "href": "https://news.cau.ac.kr/cms/FR_CON/BoardView.do?MENU_ID=10&CONTENTS_NO=&SITE_NO=5&BOARD_SEQ=1&BOARD_CATEGORY_NO=&P_TAB_NO=&TAB_NO=&BBS_SEQ=8175"
            }
        ],
        "tags": [
            "Python",
            "pandas",
            "NumPy",
            "Matplotlib",
            "Seaborn",
            "scikit-learn",
            "XGBoost",
            "ChatGPT API",
            "Tableau"
        ]
    },
    {
        "slug": "used-car-price",
        "hidden": true,
        "shortTitle": "Used Car Pricing",
        "title": "US Used Car Price Prediction",
        "category": "competitions",
        "org": "Grand Prize, CUAI &amp; DArt-B Kaggle Datathon",
        "date": "2024.11",
        "team": "Team of 4",
        "thumb": "images/projects/used-car-price/01.jpg",
        "gallery": [
            "images/projects/used-car-price/02.jpg",
            "images/projects/used-car-price/03.jpg"
        ],
        "summary": "Engineered unstandardized cars.com listing fields into model-ready features and analyzed US used-car price drivers for a Kaggle datathon.",
        "features": [
            "<strong>Context</strong> Inconsistent listing data and multiple pricing variables complicated accurate vehicle valuation in the US used car market",
            "<strong>Action</strong> Identified key pricing drivers through exploratory analysis and statistical testing, transformed unstructured listing attributes into predictive features, and developed an ensemble pricing model",
            "<strong>Impact</strong> Improved prediction performance by 20% and identified key factors influencing vehicle valuation"
        ],
        "links": [
            {
                "label": "Presentation",
                "href": "projects/datathon_presentation.pdf"
            }
        ],
        "tags": [
            "Python",
            "pandas",
            "NumPy",
            "scikit-learn",
            "Tableau",
            "AutoGluon"
        ]
    },
    {
        "slug": "sanjae-mate",
        "shortTitle": "Sanjae Mate",
        "title": "Sanjae Mate: All-in-One Injury Claim Assistant",
        "category": "competitions",
        "org": "Honorable Mention, CAU Patent Competition",
        "date": "2024.12",
        "team": "Team of 3",
        "thumb": "images/projects/sanjae-mate/01.jpg",
        "gallery": [
            "images/projects/sanjae-mate/02.jpg",
            "images/projects/sanjae-mate/03.jpg"
        ],
        "summary": "Planned an all-in-one app covering prevention, filing, approval, and rehabilitation to increase uptake of industrial injury insurance.",
        "features": [
            "<strong>Context</strong> Complex claims procedures and fragmented information across healthcare and rehabilitation services created barriers to industrial injury compensation",
            "<strong>Action</strong> Mapped the injured worker&rsquo;s journey, identified service gaps from prevention to rehabilitation, and designed an integrated solution combining hospital navigation, AI-powered review summaries, and accident prediction based on 107K+ records",
            "<strong>Impact</strong> Delivered a functional prototype consolidating injury prevention, claims navigation, and rehabilitation support into a single user journey"
        ],
        "links": [
            {
                "label": "GitHub",
                "href": "https://github.com/sy00nn/San_Jae_Mate"
            },
            {
                "label": "Report",
                "href": "projects/sanjae_report.pdf"
            },
            {
                "label": "Presentation",
                "href": "projects/sanjae_presentation.pdf"
            }
        ],
        "tags": [
            "Python",
            "pandas",
            "NumPy",
            "Matplotlib",
            "Seaborn",
            "scikit-learn",
            "Selenium",
            "ChatGPT API",
            "Figma"
        ]
    },
    {
        "slug": "onchain-tracing",
        "hidden": true,
        "shortTitle": "On-Chain Tracing",
        "title": "On-Chain Tracing of WannaCry Ransom Funds",
        "category": "competitions",
        "org": "3rd Place, CAU Virtual Asset Tracing Competition",
        "date": "2024.12",
        "team": "Team of 3",
        "thumb": "images/projects/onchain-tracing/01.jpg",
        "gallery": [
            "images/projects/onchain-tracing/02.jpg"
        ],
        "summary": "Traced how the bitcoin ransom from the 2017 WannaCry attack (200,000+ computers, 150 countries) was laundered and cashed out, using on-chain transaction records.",
        "features": [
            "<strong>Context</strong> Cross-platform transactions and privacy-enhancing cryptocurrencies complicated the investigation of illicit financial flows linked to the WannaCry ransomware incident",
            "<strong>Action</strong> Conducted blockchain transaction analysis using wallet clustering and cross-platform tracing to reconstruct fragmented financial flows",
            "<strong>Impact</strong> Traced 52 BTC and broke the laundering process into four stages"
        ],
        "links": [
            {
                "label": "Presentation",
                "href": "projects/blockchain_presentation.pdf"
            }
        ],
        "tags": [
            "Chainalysis Reactor",
            "Blockchain Explorers"
        ]
    },
    {
        "slug": "dpfl-fusion",
        "hidden": true,
        "shortTitle": "DPFL-FUSION",
        "title": "DPFL-FUSION: SHAP-Optimized Noise Generation",
        "category": "competitions",
        "org": "Grand Prize, CUAI 7th Winter Conference",
        "date": "2024.12",
        "team": "Team of 4",
        "thumb": "images/projects/dpfl-fusion/thumb.jpg",
        "gallery": [],
        "summary": "Proposed a federated learning framework that scales differential privacy (DP) noise per feature by SHAP importance, replacing uniform noise that degrades accuracy.",
        "features": [
            "<strong>Context</strong> Conventional differential privacy methods applied uniform noise across features, creating a trade-off between data privacy and model performance",
            "<strong>Action</strong> Initiated the team&rsquo;s research direction and formulated a feature-aware privacy mechanism, leveraging SHAP importance scores to optimize noise allocation in federated learning",
            "<strong>Impact</strong> Outperformed an existing adaptive method under equivalent privacy guarantees"
        ],
        "links": [
            {
                "label": "Poster",
                "href": "projects/cuai_poster.pdf"
            },
            {
                "label": "Website",
                "href": "https://cuai.kr/projects"
            }
        ],
        "tags": [
            "Python",
            "PyTorch",
            "NumPy",
            "Matplotlib",
            "SHAP"
        ]
    },
    {
        "slug": "hai-anomaly",
        "hidden": true,
        "shortTitle": "HAI Anomaly Detection",
        "title": "Anomaly Detection on the HAI Security Dataset",
        "category": "personal",
        "org": "CUAI, Chung-Ang University AI Society",
        "date": "2024.11",
        "team": "Solo",
        "thumb": "images/projects/hai-anomaly/02.jpg",
        "gallery": [
            "images/projects/hai-anomaly/01.jpg"
        ],
        "summary": "Built an autoencoder that learns normal patterns and flags rare attack periods in HAI, a time-series dataset from a power-plant industrial control system (ICS) testbed.",
        "features": [
            "<strong>Role</strong> Data preprocessing, deep learning modeling, hyperparameter optimization",
            "<strong>Action</strong> Built skewness features from the mean, standard deviation, and median across approx. 550,000 rows, dropped columns with missing values, and normalized with RobustScaler",
            "<strong>Action</strong> Addressed the class imbalance from rare attack periods with SMOTE",
            "<strong>Action</strong> Tuned a reconstruction-error autoencoder with Optuna and compared 95%, 98%, and dynamic thresholds to set the anomaly cut-off",
            "<strong>Impact</strong> Achieved a TaPR (a time-series anomaly detection metric) of 0.53"
        ],
        "links": [
            {
                "label": "GitHub",
                "href": "https://github.com/sy00nn/HAI_AnomalyDetection"
            }
        ],
        "tags": [
            "Python",
            "pandas",
            "NumPy",
            "scikit-learn",
            "PyTorch",
            "Optuna"
        ]
    },
    {
        "slug": "kcontent-nlp",
        "hidden": true,
        "shortTitle": "K-Content NLP",
        "title": "K-Content Review NLP &amp; Topic Modeling",
        "category": "personal",
        "org": "CUAI, Chung-Ang University AI Society",
        "date": "2024.10",
        "team": "Solo",
        "thumb": "images/projects/kcontent-nlp/overview.jpg",
        "gallery": [
            "images/projects/kcontent-nlp/topics.jpg"
        ],
        "summary": "Analyzed reviews of hit K-content with topic modeling and translated the results into marketing insights that star ratings alone do not show.",
        "features": [
            "<strong>Role</strong> Review crawling and preprocessing, keyword extraction, LDA topic modeling, visualization",
            "<strong>Action</strong> Crawled approx. 2,000 audience reviews of <em>Lovely Runner</em> and <em>Exhuma</em> with Selenium",
            "<strong>Action</strong> Cleaned the reviews, extracted key nouns with TF-IDF, and summarized them in word clouds",
            "<strong>Action</strong> Selected 26 topics by coherence score, ran LDA, and visualized topic relationships in pyLDAvis"
        ],
        "links": [
            {
                "label": "GitHub",
                "href": "https://github.com/sy00nn/NLP_Review"
            }
        ],
        "tags": [
            "Python",
            "pandas",
            "KoNLPy",
            "gensim",
            "pyLDAvis",
            "Selenium",
            "WordCloud"
        ]
    }
];

/* Korean copy for the KO toggle, keyed by slug. Only title, org, summary, features, and note
   change; dates, tags, links, and images are shared with the English entry. */
window.PROJECTS_KO = {
    "fund-ops": {
        "title": "펀드 통합 운용 플랫폼 기획·개발",
        "org": "다원자산운용(주) 자산운용본부",
        "summary": "33개 펀드의 운용 업무를 통합·자동화한 웹 시스템을 구축하여, 펀드 운용팀의 반복적인 업무 흐름을 개선하고 채권 조달 및 펀드 운용 의사 결정을 고도화할 수 있도록 했습니다.",
        "features": [
            "<strong>Context</strong> AUM 약 6,000억 원, 일평균 REPO 조달 1조 원 규모의 운용 환경에서 매일 아침 여러 파일에 분산된 수식 5만여 개로 조달 금액을 산출. 반복 계산과 검증에 시간과 에너지가 소모되고, 담당자별로 흩어진 계산 로직 탓에 인수인계도 어려운 구조",
            "<strong>Action</strong> 백오피스 업무 흐름을 구조화하고, 정형화할 수 있는 반복 업무를 자동화 대상으로 선정. 데이터 수집, REPO·담보 계산, 매매 전 규제 점검, 운용지시서 생성까지 하나의 실시간 통합관리 시스템으로 기획 및 구현",
            "<strong>Impact</strong> 운용역 8명의 일일 반복 업무 시간을 50% 줄여, 자금 조달 전략과 투자 판단 등 핵심 운용 업무에 집중할 수 있는 환경 마련",
            "<strong>Impact</strong> 개별 파일에 흩어진 수식 5만여 개를 시스템으로 옮기며 기존 계산 오류를 바로잡고, 계산 기준 표준화와 담당자 의존도 완화로 운용 업무의 연속성 확보"
        ],
        "note": "&#8251; 이미지 속 데이터는 모두 가상 데이터이며, 실제 회사·펀드와 무관합니다."
    },
    "article-agent": {
        "title": "Newsroom Agent: 기사 생산 자동화 멀티 에이전트",
        "org": "(주)뤼튼테크놀로지스 AX팀",
        "summary": "기자별 품질 편차를 줄이고 기사 작성을 효율화하기 위해, 기사 생산 전 과정을 자동화하는 AI 에이전트 6개를 기획·개발했습니다.",
        "features": [
            "<strong>Context</strong> 기자마다 기사 품질이 다르고, 주제 선정부터 윤문까지 같은 수작업이 기사마다 반복되는 구조",
            "<strong>Action</strong> 기사 작성 과정을 주제 추천, 리서치, 초안 작성, 제목·부제, 윤문, 독자 맞춤 추천의 6개 에이전트로 나눠 LangGraph로 연결하고, Few-shot 프롬프트로 기자 고유의 문체는 살리면서 기사 품질을 균일하게 유지",
            "<strong>Impact</strong> 초안 작성 에이전트 구조가 정부기관 보도자료 에이전트의 핵심 구조로 채택되어 계약 수주에 기여"
        ]
    },
    "quant-research": {
        "title": "주식형 사모펀드 팩터 리서치 및 백테스트 환경 구축",
        "org": "다원자산운용(주) 자산운용본부",
        "summary": "KOSPI·KOSDAQ 25년치 시장·재무 데이터(약 3억 건)를 DB와 데이터 파이프라인으로 재구성해, 주식형 사모펀드의 팩터 전략을 검증하는 백테스트 환경을 구축했습니다.",
        "features": [
            "<strong>Context</strong> 주식형 사모펀드의 전략 수립을 위해, 25년치 KOSPI·KOSDAQ 데이터로 팩터 가설을 반복 검증할 수 있는 환경이 필요한 상황",
            "<strong>Action</strong> 시장·재무 데이터 약 3억 건을 재사용 가능한 리서치 파이프라인(Python ETL, MySQL)으로 재구성하고, 5분위 백테스트와 베타 중립 롱숏 수익률·IC로 팩터 검증",
            "<strong>Impact</strong> 백테스트 시간을 80% 줄여 팩터 가설 검증과 펀드 리밸런싱을 더 빠르게 반복할 수 있게 하고, 상위 팩터 그룹의 백테스트 연 수익률 22.1% 확인"
        ],
        "note": "&#8251; 이미지 속 데이터는 모두 가상 데이터이며, 실제 회사·펀드와 무관합니다."
    },
    "rider-safety": {
        "title": "배달 라이더 사고 부상 예측 및 산재 신청 안내 서비스",
        "org": "제33회 중앙대학교 인공지능인문학 국내학술대회 연구우수상",
        "summary": "배달 라이더 사고는 늘고 있지만, 사고를 당한 라이더 10명 중 1명만 산재 보상을 받고 있습니다. 이 문제를 풀기 위해 상해 정도를 예측하고 산재 신청 절차를 안내하는 AI 서비스를 기획했습니다.",
        "features": [
            "<strong>Context</strong> 배달 라이더 사고가 늘고 있지만, 산재 보상을 받는 라이더는 10명 중 1명에 불과",
            "<strong>Action</strong> 서울시 이륜차 사고 14,944건으로 상해 정도를 예측하는 XGBoost 모델을 개발하고, 예측 결과에 맞는 산재 신청 절차를 ChatGPT가 문자로 안내하도록 구현",
            "<strong>Impact</strong> 상해 정도 예측 정확도 96.5%(F1 0.96) 달성"
        ]
    },
    "used-car-price": {
        "title": "미국 중고차 가격 예측",
        "org": "CUAI X DArt-B Kaggle 데이터톤, 대상",
        "summary": "cars.com 미국 중고차 매물 데이터로 가격을 예측하는 Kaggle 데이터톤에서, 비정형 속성을 모델이 학습하기 용이한 피처로 정제하고 가격 결정 요인을 분석했습니다.",
        "features": [
            "<strong>Role</strong> 문제 정의, EDA, 데이터 전처리 및 Feature Engineering, 인사이트 도출",
            "<strong>Action</strong> 엔진·변속기·색상 데이터 정형화 및 마력·배기량·변속기 유형·색상 조합 피처로 재구성",
            "<strong>Action</strong> AutoGluon으로 여러 ML 모델(RF·LightGBM·XGBoost·CatBoost 등)을 Stacking Ensemble해 가격 예측",
            "<strong>Action</strong> EDA와 통계 검정으로 주행거리·모델·출시 연도를 핵심 가격 요인으로 도출하고, 1990년대 레트로 차량의 가격 프리미엄 현상 발견",
            "<strong>Impact</strong> 예측 성능 20% 개선 및 대상 수상"
        ]
    },
    "sanjae-mate": {
        "title": "산재메이트: 산재 신청 올인원 AI 서비스",
        "org": "안전한 데이터 활용 분야 특허 공모전, 장려상",
        "summary": "복잡한 신청 절차와 흩어진 병원·재활 정보 때문에 산재보험 이용률이 낮은 문제를 해결하기 위해, 예방부터 신청·승인·재활까지 한 곳에서 돕는 올인원 앱 서비스를 기획했습니다.",
        "features": [
            "<strong>Context</strong> 복잡한 신청 절차와 흩어진 병원·재활 정보로 산재보험 이용률이 낮은 상황",
            "<strong>Action</strong> 산재 노동자의 여정을 예방부터 재활까지 정리하고, 단계별로 지정 병원 지도, ChatGPT 리뷰 요약, 사고재해 107,180건 기반 재해 유형 예측 모델을 구현",
            "<strong>Impact</strong> 예방·신청·재활 지원을 하나의 앱에 담은 프로토타입 완성"
        ]
    },
    "onchain-tracing": {
        "title": "WannaCry 랜섬웨어 자금 온체인 추적",
        "org": "가상자산 추적 실전대회, 장려상",
        "summary": "2017년 150개국 20만 대 이상의 컴퓨터를 감염시킨 WannaCry 랜섬웨어 공격에서, 피해자들이 지불한 비트코인 몸값이 어떻게 세탁·현금화되었는지 블록체인 거래 기록으로 추적했습니다.",
        "features": [
            "<strong>Role</strong> 추적 범위 정의, 온체인 자금 흐름 분석, 자금 세탁 수법 분석",
            "<strong>Action</strong> Chainalysis Reactor로 1.0·2.0 버전 몸값 주소를 클러스터링하고 지출 거래를 따라 자금 흐름 추적",
            "<strong>Action</strong> ShapeShift·Changelly를 거쳐 Monero로 전환된 자금과, 소액으로 분할되어 여러 거래소·P2P로 송금된 자금 경로 추적",
            "<strong>Action</strong> 자금 세탁 과정을 체인호핑 → Monero 전환 → 소액 분할 → KYC 미비 거래소 현금화의 4단계로 구조화",
            "<strong>Impact</strong> 약 4.7 BTC(1.0)·52 BTC(2.0)의 Monero 전환 경로 규명, 장려상 수상"
        ]
    },
    "dpfl-fusion": {
        "title": "DPFL-FUSION: SHAP 기반 최적 노이즈 생성",
        "org": "2024 중앙대학교 인공지능학회 CUAI 동계컨퍼런스, 대상",
        "summary": "연합학습에 차등 프라이버시(DP)를 적용하면 모든 피처에 같은 노이즈가 더해져 모델 성능이 떨어지는 문제를 해결하기 위해, SHAP 피처 중요도에 따라 노이즈를 차등 부여하는 프레임워크를 제안했습니다.",
        "features": [
            "<strong>Role</strong> 연구 방향 설정 및 가설 수립, 노이즈 분배 방법 설계, MNIST 실험 및 결과 분석",
            "<strong>Action</strong> SHAP으로 피처 중요도를 산출해 중요한 피처에는 적은 노이즈, 덜 중요한 피처에는 많은 노이즈 부여",
            "<strong>Action</strong> 지수·역수·시그모이드 등 연속 매핑 함수로 노이즈를 세밀하게 분배하고, 전체 노이즈 에너지를 유지해 DP 조건 보장",
            "<strong>Action</strong> 값이 0인 가짜 피처를 추가해 노이즈를 대신 흡수하도록 설계하고, MNIST에서 프라이버시–성능 트레이드오프 분석",
            "<strong>Impact</strong> 동일 DP 조건에서 기존 Adaptive DP 방법(Talaei, 2024) 대비 성능 개선, 동계 컨퍼런스 대상 수상"
        ]
    },
    "hai-anomaly": {
        "title": "HAI 보안 데이터셋 이상 탐지",
        "org": "CUAI 중앙대학교 인공지능 학회",
        "summary": "발전소 산업제어시스템(ICS)을 모사한 HAI 시계열 데이터에서 드물게 발생하는 공격 구간을 찾아내기 위해, 정상 패턴을 학습한 AutoEncoder로 이상을 탐지하는 모델을 개발했습니다.",
        "features": [
            "<strong>Role</strong> 데이터 전처리, 딥러닝 모델링 및 하이퍼파라미터 최적화",
            "<strong>Action</strong> 약 55만 건 시계열에서 평균·표준편차·중앙값 기반 비대칭도 피처 생성, 결측 칼럼 제거 및 RobustScaler 정규화",
            "<strong>Action</strong> SMOTE로 희소한 공격 구간의 클래스 불균형 보정",
            "<strong>Action</strong> 재구성 오차 기반 AutoEncoder를 Optuna로 최적화하고, 95%·98%·동적 임계값을 비교해 이상 판정 기준 설정",
            "<strong>Impact</strong> 시계열 이상 탐지 지표 TaPR 0.53 달성"
        ]
    },
    "kcontent-nlp": {
        "title": "K-콘텐츠 리뷰 NLP·토픽 모델링",
        "org": "CUAI 중앙대학교 인공지능 학회",
        "summary": "평점보다 고도화된 흥행 K-콘텐츠의 시청자 반응을 파악하기 위해, 리뷰 텍스트를 토픽 모델링으로 분석해 마케팅 인사이트를 도출했습니다.",
        "features": [
            "<strong>Role</strong> 리뷰 데이터 크롤링 및 전처리, 핵심 키워드 추출, LDA 토픽 모델링 및 시각화",
            "<strong>Action</strong> Selenium으로 〈선재 업고 튀어〉·〈파묘〉 관객 리뷰 약 2,000건 수집",
            "<strong>Action</strong> TF-IDF로 리뷰 데이터를 정제하고 핵심 명사를 추출해 워드클라우드로 요약",
            "<strong>Action</strong> Coherence 점수로 토픽 수(26개)를 선정해 LDA 토픽 모델링, pyLDAvis로 토픽 간 관계 시각화"
        ]
    }
};
