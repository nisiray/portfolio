import type { Mark } from './site'

export interface Slide {
  position: number
  label: string
  alt: string
  width: number
  height: number
  media: 'cover' | 'detail' | 'local' | null
}

export interface Project {
  category: string
  title: string
  summary: string
  technologies: string
  action: string
  overlayCategory: string
  logos: Mark[]
  chips: string[]
  description: string[]
  highlights: string[]
  repository: `https://github.com/${string}` | null
  dashboardFolder?: `https://drive.google.com/drive/folders/${string}`
  disclaimer?: string
  references?: { phrase: string; url: `https://${string}` }[]
  gallery: Slide[]
}

export const projects = {
  "cse-dividend-analyzer": {
    "category": "Dashboard project |  Dividend analysis",
    "title": "CSE Dividend Analyzer",
    "summary": "Of the 302 stocks I tracked on the Colombo Stock Exchange, 84 paid cash dividends every year from FY2021 to FY2025. Compare payouts and simulate past investments.",
    "technologies": "Power BI | Python",
    "action": "View project",
    "overlayCategory": "Dashboard project | Dividend analysis",
    "logos": [
      "power-bi",
      "python"
    ],
    "chips": [],
    "description": [
      "If a company declared a dividend of Rs. 4.50 per share, how much would land in my bank account? For Commercial Bank of Ceylon’s voting shares in FY2022, the answer was Rs. 0. The bank paid the entire dividend in new shares. It declared dividends in all five years but paid cash in four, giving it 80% cash consistency.",
      "I used Python to scrape five years of share prices and 1,126 dividend records, then prepared the data in Power Query. I manually checked cases where companies paid several dividends in a year or their shares didn’t trade at year-end.",
      "I adjusted historical prices and dividends per share for splits, consolidations and bonus issues so I could compare payouts across years. I counted voting and non-voting shares separately and grouped dividends by the financial year they covered, even when payment came later.",
      "Across four pages, you can compare sectors, screen for consistent payers, inspect individual dividends, compare yields with industry averages and simulate a past investment in rupees. I used DAX to change the growth calculation and chart title as you switch between one year and several years. AI helped me with Python code, DAX and troubleshooting.",
      "The simulator counts dividends you became entitled to during the selected dates. It adds shares received as scrip dividends when calculating future payouts. I flagged rights issues for individual review because the extra shares cost money. The simulation assumes you decline those offers."
    ],
    "highlights": [
      "Of the 96 stocks that declared dividends every year, 12 skipped cash at least once. The other 84 paid cash in all five years.",
      "Cash dividend payers rose from 145 in FY2024 to 165 in FY2025, the highest count in the five years I studied.",
      "Consumer staples led the list of consistent cash payers, accounting for 26 of the 84 stocks.",
      "Of 1,126 dividend payments, 47 were entirely in shares and another 40 combined cash and shares.",
      "Ceylon Tobacco Company declared 24 cash dividends in five years, more than any other stock I tracked.",
      "John Keells Holdings paid Rs. 150 on 100 shares at Rs. 1.50 each in FY2024. After its 10-for-1 split, 1,000 shares at Rs. 0.15 each still earned Rs. 150 in FY2025.",
      "In the simulator, Rs. 100,000 invested in Commercial Bank on 31 December 2021 grew to Rs. 308,541 by 31 December 2025. Scrip dividends took the holding from 1,261 to 1,425 voting shares. Cash dividends contributed Rs. 22,470, with almost all the remaining value in shares."
    ],
    "repository": "https://github.com/nisiray/CSE-Dividend-Analytics",
    "dashboardFolder": "https://drive.google.com/drive/folders/1tr_d0SWbHl4ra7dZNCUvASn_oQBlm0b8?usp=sharing",
    "disclaimer": "I compiled this historical dataset and manually checked selected records. It hasn’t been independently audited. Missing records, older share prices and provisional adjustments may affect the results. The simulator excludes taxes and trading fees and assumes cash dividends are kept as cash. This is a personal learning project. It doesn’t provide live prices, predict future dividends or offer investment advice.",
    "references": [
      {
        "phrase": "entire dividend in new shares",
        "url": "https://www.combank.lk/financials/annual-report/18/2023#page=318"
      },
      {
        "phrase": "10-for-1 split",
        "url": "https://www.keells.com/resource/reports/annual-reports/John_Keells_Holdings_PLC_AR_2024_25_CSE.pdf#page=348"
      }
    ],
    "gallery": [
      {
        "position": 1,
        "label": "Cover",
        "alt": "CSE Dividend Analyzer cover with a waterfront skyline, rupee coins and a rising chart.",
        "width": 1670,
        "height": 941,
        "media": "cover"
      },
      {
        "position": 2,
        "label": "Overview",
        "alt": "Dividend participation by year and sector, with 84 consistent cash payers among 302 securities.",
        "width": 1222,
        "height": 690,
        "media": "detail"
      },
      {
        "position": 3,
        "label": "Opportunities",
        "alt": "Cash yield and dividend growth rankings above the dividend stock screener.",
        "width": 1212,
        "height": 687,
        "media": "detail"
      },
      {
        "position": 4,
        "label": "Stock Analysis – Commercial Bank",
        "alt": "Commercial Bank’s cash and scrip dividends by event and its yield compared with the banking industry.",
        "width": 1212,
        "height": 691,
        "media": "detail"
      },
      {
        "position": 5,
        "label": "Stock Analysis – ACL Cables",
        "alt": "ACL Cables’ dividends per share and yield compared with the capital goods industry.",
        "width": 1212,
        "height": 690,
        "media": "detail"
      },
      {
        "position": 6,
        "label": "Investment Simulator – Commercial Bank",
        "alt": "A Rs. 100,000 Commercial Bank investment from 2021 to 2025, showing cash and scrip dividends.",
        "width": 1222,
        "height": 695,
        "media": "detail"
      },
      {
        "position": 7,
        "label": "Investment Simulator – Ceylon Tobacco Company",
        "alt": "Simulated investment in Ceylon Tobacco Company with annual cash dividends from 2023 to 2025.",
        "width": 1211,
        "height": 687,
        "media": "detail"
      },
      {
        "position": 8,
        "label": "Investment Simulator – First Capital Treasuries",
        "alt": "First Capital Treasuries investment value and cash dividend breakdown for a 2022 to 2025 simulation.",
        "width": 1216,
        "height": 682,
        "media": "detail"
      }
    ]
  },
  "ticket-master": {
    "category": "Independent project |  Web application",
    "title": "Ticket Master",
    "summary": "An offline-capable ticket sales entry portal and live dashboard for on-site concert sales, built to reduce manual balancing and simplify reporting.",
    "technologies": "HTML | JavaScript | Firebase",
    "action": "View project",
    "overlayCategory": "Independent project | Web application",
    "logos": [
      "html",
      "javascript",
      "firebase"
    ],
    "chips": [
      "vibe-coded"
    ],
    "description": [
      "This application was developed after observing the challenges of manually recording on-site ticket sales at events. It aims to simplify the on-site ticket-selling recording process, reduce manual errors, and provide real-time sales insights.",
      "The application consists of two portals: a Sales Portal, where committee members at the gates record and manage ticket sales, and a Live Dashboard, where event organizers can monitor sales performance remotely in real time.",
      "The application also includes advanced features such as missing ticket management, complimentary and discounted tickets, split payments, and time-based price adjustments.",
      "At the end of an event, organizers can generate a comprehensive report covering total revenue, ticket sales, best-selling categories, peak sales hours, and revenue breakdowns by payment method.",
      "The application is expected to be tested at an upcoming live event to evaluate its performance and practicality under real-world conditions."
    ],
    "highlights": [
      "Sales Portal for recording and managing gate sales",
      "Live Dashboard for remote monitoring of event sales",
      "Missing, complimentary and discounted ticket management",
      "Split payments and time-based price adjustments",
      "Post-event revenue, category and peak-hour reporting",
      "Real-event testing planned"
    ],
    "repository": "https://github.com/nisiray/ticketmaster-1.0",
    "gallery": [
      {
        "position": 1,
        "label": "Opening artwork",
        "alt": "Ticket Master event artwork",
        "width": 324,
        "height": 185,
        "media": "cover"
      },
      {
        "position": 2,
        "label": "Event selection",
        "alt": "Event cards showing gate sales, revenue and controls to create or import an event.",
        "width": 1897,
        "height": 850,
        "media": "detail"
      },
      {
        "position": 3,
        "label": "Sales entry",
        "alt": "Ticket category, price adjustment, payment and recent sales controls for gate staff.",
        "width": 1872,
        "height": 860,
        "media": "detail"
      },
      {
        "position": 4,
        "label": "Live event selection",
        "alt": "Event dropdown for choosing the live sales feed.",
        "width": 1890,
        "height": 852,
        "media": "detail"
      },
      {
        "position": 5,
        "label": "Live dashboard",
        "alt": "Live event revenue, ticket counts, category performance and payment distribution.",
        "width": 1052,
        "height": 797,
        "media": "detail"
      },
      {
        "position": 6,
        "label": "Reporting",
        "alt": "Event totals, hourly ticket sales and payment reconciliation.",
        "width": 1875,
        "height": 852,
        "media": "detail"
      }
    ]
  },
  "career-salary": {
    "category": "Dashboard project |  Career analytics",
    "title": "Business Analytics Career & Salary Trends Dashboard",
    "summary": "Exploring global career opportunities, earning potential, and salary trends in Business Analytics.",
    "technologies": "Tableau | Python",
    "action": "View project",
    "overlayCategory": "Dashboard project | Career analytics",
    "logos": [
      "tableau",
      "python"
    ],
    "chips": [],
    "description": [
      "This interactive Tableau dashboard explores career opportunities and salary trends across seven data and analytics career categories from 2023 to 2025. It provides insights into salary progression, earning potential, geographical differences, and how experience levels and work arrangements relate to compensation.\nThe dashboard also highlights the highest-paying job roles, salary changes over time, and differences between remote and on-site positions. By presenting these insights through visualizations, it helps students and professionals understand the job market and make informed career decisions."
    ],
    "highlights": [
      "10,332 salary records across seven career categories.",
      "$132,000 median salary and an 8.33% decline since 2023.",
      "AI & Machine Learning recorded the highest median salary of $166,000 in 2025.",
      "Remote work accounted for 24.7% of records in the global analysis.",
      "BI & Visualization experienced the largest salary decline of 12%.",
      "Compared salary progression across four experience levels and six geographical regions."
    ],
    "repository": "https://github.com/nisiray/business-analytics-career-salary-trends",
    "gallery": [
      {
        "position": 1,
        "label": "Opening artwork",
        "alt": "Business Analytics Career & Salary Trends Dashboard cover illustration",
        "width": 1648,
        "height": 928,
        "media": "cover"
      },
      {
        "position": 2,
        "label": "Career overview",
        "alt": "Career categories, salary distributions, experience levels and highest-paying roles.",
        "width": 1611,
        "height": 932,
        "media": "detail"
      },
      {
        "position": 3,
        "label": "Global comparison",
        "alt": "Regional salary map, work arrangements and junior versus senior pay.",
        "width": 1582,
        "height": 906,
        "media": "detail"
      },
      {
        "position": 4,
        "label": "Salary trends",
        "alt": "Salary changes since 2023 by job category, experience and work arrangement.",
        "width": 1597,
        "height": 917,
        "media": "detail"
      }
    ]
  },
  "smartphone-ratings": {
    "category": "Dashboard project |  Data visualization",
    "title": "Smartphone Ratings and Price Dashboard",
    "summary": "Analyzing smartphone prices, ratings, customer preferences, and purchasing patterns across brands.",
    "technologies": "Power BI | Python",
    "action": "View project",
    "overlayCategory": "Dashboard project | Data visualization",
    "logos": [
      "power-bi",
      "python"
    ],
    "chips": [],
    "description": [
      "This interactive Power BI dashboard analyses data from 979 smartphones to explore the relationship between technical specifications, pricing, and customer ratings. It provides insights into smartphone market trends, price segments, brand positioning, and the key factors associated with pricing and customer satisfaction.\nThe dashboard also examines whether paying more necessarily results in a better-rated smartphone, identifying value-for-money and overpriced devices. With interactive filters, correlation analysis, and a customizable budget selector, it helps consumers compare smartphones and make informed purchasing decisions based on their requirements."
    ],
    "highlights": [
      "979 smartphones analysed across six price segments.",
      "56.08% supported 5G, with ratings 8.89 points higher on average.",
      "RAM correlates more strongly with ratings (0.84) than price (0.71).",
      "Camera megapixels relate more to ratings than pricing.",
      "100 value-for-money devices versus 78 overpriced devices.",
      "29 of 44 rated iPhones classified as overpriced.",
      "Higher prices do not necessarily translate into better ratings."
    ],
    "repository": "https://github.com/nisiray/smartphone-price-rating-analysis",
    "gallery": [
      {
        "position": 1,
        "label": "Opening artwork",
        "alt": "Smartphone Ratings and Price Dashboard cover illustration",
        "width": 1648,
        "height": 928,
        "media": "cover"
      },
      {
        "position": 2,
        "label": "Market overview",
        "alt": "Phone counts, prices, 5G adoption and brand shares by price segment.",
        "width": 1676,
        "height": 942,
        "media": "detail"
      },
      {
        "position": 3,
        "label": "Price drivers",
        "alt": "Phone prices compared with RAM, network support, display and camera specifications.",
        "width": 1677,
        "height": 946,
        "media": "detail"
      },
      {
        "position": 4,
        "label": "Rating drivers",
        "alt": "Customer ratings compared with cameras, memory, display and connectivity.",
        "width": 1677,
        "height": 942,
        "media": "detail"
      },
      {
        "position": 5,
        "label": "Value comparison",
        "alt": "Price versus rating, overpriced brands and a budget-based device shortlist.",
        "width": 1202,
        "height": 672,
        "media": "detail"
      }
    ]
  },
  "customer-intelligence": {
    "category": "Team project |  Business analytics",
    "title": "Customer Intelligence for Revenue Growth",
    "summary": "Customer segmentation, revenue analysis and repeat-visit insights using 800 customer records and an interactive Quarto dashboard. This was developed for Dataxplore’26",
    "technologies": "R | Quarto | Python",
    "action": "View project",
    "overlayCategory": "Team project | Business analytics",
    "logos": [
      "r",
      "quarto",
      "python"
    ],
    "chips": [],
    "description": [
      "This interactive dashboard explores customer revenue, purchasing behaviour and audience experience at a live entertainment venue. It analyses revenue streams, customer demographics, seating preferences and spending patterns across seven countries and four age groups.\nThe dashboard also examines repeat visits, customer satisfaction and monthly performance trends. By identifying high-value customer segments, revenue opportunities and visitor behaviour, it supports venue management in improving customer retention, optimizing revenue strategies and enhancing the overall customer experience."
    ],
    "highlights": [
      "$291,789 total revenue with an average customer spending of $364.74.",
      "Ticket sales contributed 78.9% of total revenue, followed by merchandise at 15.9%.",
      "Repeat visitors accounted for 30.2% of visits and 31.7% of revenue.",
      "Middle-aged adults generated the highest revenue, approximately $122,000.",
      "USA, Sweden and France emerged as the leading revenue-generating markets.",
      "April recorded the highest revenue, while August recorded the highest ticket sales.",
      "Economy seating attracted the largest customer share (30.8%).",
      "Average customer satisfaction remained around 8/10 throughout the period."
    ],
    "repository": "https://github.com/nisiray/customer-revenue-experience-analytics",
    "gallery": [
      {
        "position": 1,
        "label": "Opening artwork",
        "alt": "Customer Intelligence for Revenue Growth cover illustration",
        "width": 1648,
        "height": 928,
        "media": "cover"
      },
      {
        "position": 2,
        "label": "Revenue overview",
        "alt": "Venue revenue, repeat visits, satisfaction, spending and seating mix.",
        "width": 1916,
        "height": 1076,
        "media": "local"
      },
      {
        "position": 3,
        "label": "Revenue analysis",
        "alt": "Revenue by product, country, repeat visit, seating and age group.",
        "width": 1896,
        "height": 1077,
        "media": "local"
      },
      {
        "position": 4,
        "label": "Customer analysis",
        "alt": "Spending, loyalty, demographics, geography and seating by customer segment.",
        "width": 1915,
        "height": 1072,
        "media": "local"
      },
      {
        "position": 5,
        "label": "Time trends",
        "alt": "Monthly ticket sales, revenue, repeat visits and satisfaction.",
        "width": 1917,
        "height": 1077,
        "media": "local"
      },
      {
        "position": 6,
        "label": "Dashboard context",
        "alt": "Project overview, dashboard sections, dataset notes and team credits.",
        "width": 1912,
        "height": 1076,
        "media": "local"
      }
    ]
  },
  "investment-portfolio": {
    "category": "Team project |  Quantitative finance",
    "title": "Investment Portfolio Dashboard",
    "summary": "Constructed a diversified portfolio across equities, unit trusts and Treasury bills, supported by an interactive monitoring dashboard.",
    "technologies": "Excel Solver | Python | Power BI",
    "action": "View project",
    "overlayCategory": "Team project | Quantitative finance",
    "logos": [
      "excel",
      "python",
      "power-bi"
    ],
    "chips": [],
    "description": [
      "This interactive Power BI dashboard provides a comprehensive analysis of an investment portfolio, covering asset allocation, investment returns, individual portfolio performance, and short-term trading activities. It tracks weekly portfolio movements, realized and unrealized gains, and the performance of individual assets.\nThe dashboard incorporates financial valuation methods and risk assessment metrics, including CAPM, DCF, Beta, Sharpe Ratio, and Standard Deviation. It supports data-driven investment decisions by identifying performance patterns, assessing risk-return relationships, and providing recommendations for portfolio optimization and strategic asset allocation."
    ],
    "highlights": [
      "Rs. 40,136 invested across stocks (60.53%), Treasury bills (24.52%) and unit trusts (14.95%)",
      "Achieved 5.12% ROI, 81.51% annualized return and Rs. 931.52 in realized gains.",
      "BFN.N emerged as the best-performing asset with a 33.44% ROI.",
      "Completed 29 short-term trades, generating Rs. 744.11 in realized gains (18.60%).",
      "Compared stock valuations using five valuation methods.",
      "Evaluated investment risk using Beta, Standard Deviation, CV and Sharpe Ratio"
    ],
    "repository": "https://github.com/nisiray/investment-portfolio-analysis",
    "gallery": [
      {
        "position": 1,
        "label": "Opening artwork",
        "alt": "Investment Portfolio Dashboard cover illustration",
        "width": 1648,
        "height": 928,
        "media": "cover"
      },
      {
        "position": 2,
        "label": "Portfolio overview",
        "alt": "Portfolio allocation, value over time, asset risk versus return and performance indicators.",
        "width": 1277,
        "height": 722,
        "media": "local"
      },
      {
        "position": 3,
        "label": "Individual breakdown",
        "alt": "Selected investor allocation, unrealized gains and asset performance.",
        "width": 1280,
        "height": 722,
        "media": "local"
      },
      {
        "position": 4,
        "label": "Short-term trades",
        "alt": "Trading gains, most traded shares and a trade log.",
        "width": 1282,
        "height": 720,
        "media": "local"
      },
      {
        "position": 5,
        "label": "Asset breakdown",
        "alt": "Selected equity’s price history, valuation methods, risk metrics and ownership split.",
        "width": 1277,
        "height": 720,
        "media": "local"
      },
      {
        "position": 6,
        "label": "Strategic analysis",
        "alt": "Risk rankings, cost of equity, weighted capital costs and portfolio recommendations.",
        "width": 1285,
        "height": 717,
        "media": "local"
      }
    ]
  },
  "credit-risk": {
    "category": "Team project |  Machine learning",
    "title": "Credit Risk Prediction",
    "summary": "Reproduced and extended a published study of 1,000 German Credit records, evaluating nine models and reaching up to 78% test accuracy.",
    "technologies": "Python | scikit-learn | Boruta",
    "action": "View project",
    "overlayCategory": "Team project | Machine learning",
    "logos": [
      "python",
      "scikit-learn"
    ],
    "chips": [],
    "description": [
      "This project focused on using machine learning to assess the credit risk of borrowers and support lending decisions in financial institutions.",
      "The project involved reproducing and extending an existing research study using a dataset of 1,000 borrower records. Nine machine learning models were developed and evaluated using Python to identify the most effective approach to credit risk classification.",
      "The study explored feature selection using Boruta, addressed outliers using TOMI imputation, class balancing using SMOTENC, and hyperparameter tuning to improve model performance. Through these experiments, the best-performing model achieved a test accuracy of 78%.",
      "This project provided practical experience in applying machine learning to financial decision-making, handling imbalanced datasets, and evaluating the effectiveness of different predictive models."
    ],
    "highlights": [
      "1,000 borrower records from the German Credit dataset",
      "Nine machine learning classification models evaluated",
      "Boruta feature selection, TOMI imputation and SMOTENC balancing",
      "Hyperparameter tuning and model comparison",
      "Best model achieved 78% test accuracy",
      "Demonstrated the importance of evaluating F1-score and Cohen’s Kappa alongside accuracy."
    ],
    "repository": "https://github.com/nisiray/credit-risk-prediction-ml",
    "gallery": [
      {
        "position": 1,
        "label": "Opening artwork",
        "alt": "Credit Risk Prediction cover illustration",
        "width": 1648,
        "height": 928,
        "media": "cover"
      },
      {
        "position": 2,
        "label": "Modelling workflow",
        "alt": "German Credit data preparation, feature selection, training and comparison workflow.",
        "width": 1357,
        "height": 775,
        "media": "local"
      },
      {
        "position": 3,
        "label": "Model evaluation",
        "alt": "Classification algorithms, accuracy, F1, Kappa and confusion matrix evaluation.",
        "width": 1126,
        "height": 627,
        "media": "local"
      },
      {
        "position": 4,
        "label": "Results",
        "alt": "Baseline and balanced model results including accuracy and F1 after SMOTENC.",
        "width": 1291,
        "height": 727,
        "media": "local"
      }
    ]
  },
  "digital-development": {
    "category": "Team project |  Econometrics",
    "title": "Digital Development & Youth Unemployment",
    "summary": "Examined digital development and youth unemployment using World Bank indicators across 2014–2023.",
    "technologies": "R | Excel | Econometrics",
    "action": "View project",
    "overlayCategory": "Team project | Econometrics",
    "logos": [
      "r",
      "excel"
    ],
    "chips": [
      "Econometrics"
    ],
    "description": [
      "This research project investigates the relationship between digital development and youth unemployment in high-income and upper-middle-income countries using World Bank data from 2014 to 2023. The analysis was conducted using R, incorporating panel data regression, hypothesis testing and econometric model diagnostics.\nThe study compares Pooled OLS, Fixed Effects, Random Effects, Linear Probability, Logit and Probit models to assess how digital connectivity, education, urbanization and economic development relate to youth unemployment, while addressing potential statistical limitations and model reliability."
    ],
    "highlights": [
      "Analysed 620 panel data observations spanning ten years.",
      "Compared six econometric regression models.",
      "Probit and Logit models achieved 94.68% classification accuracy.",
      "GDP per capita emerged as the most consistently significant predictor.",
      "Investigated heteroscedasticity, multicollinearity, omitted variable bias and functional form misspecification.",
      "Found insufficient evidence that digital development alone reduces youth unemployment."
    ],
    "repository": "https://github.com/nisiray/digital-development-and-youth-unemployment",
    "gallery": [
      {
        "position": 1,
        "label": "Opening artwork",
        "alt": "Digital Development & Youth Unemployment cover illustration",
        "width": 1648,
        "height": 928,
        "media": "cover"
      },
      {
        "position": 2,
        "label": "Research question",
        "alt": "Question linking digital development and youth unemployment across income groups.",
        "width": 1532,
        "height": 865,
        "media": "local"
      },
      {
        "position": 3,
        "label": "Continuous outcome",
        "alt": "Question about digital development and the youth unemployment rate.",
        "width": 1300,
        "height": 732,
        "media": "local"
      },
      {
        "position": 4,
        "label": "Random effects",
        "alt": "Regression output and interpretation for the random effects model.",
        "width": 1162,
        "height": 652,
        "media": "local"
      },
      {
        "position": 5,
        "label": "Binary outcome",
        "alt": "Question about the likelihood of low youth unemployment.",
        "width": 1331,
        "height": 747,
        "media": "local"
      },
      {
        "position": 6,
        "label": "Model calculations",
        "alt": "Side-by-side Logit, linear probability and Probit calculations.",
        "width": 1347,
        "height": 761,
        "media": "local"
      },
      {
        "position": 7,
        "label": "Model comparison",
        "alt": "Classification output and fit statistics comparing binary response models.",
        "width": 1347,
        "height": 757,
        "media": "local"
      }
    ]
  },
  "asiri-financial-analysis": {
    "category": "Team project |  Corporate finance",
    "title": "Asiri Hospital Financial Analysis",
    "summary": "Five-year corporate finance policy audit covering capital structure, dividends, performance and shareholder value.",
    "technologies": "WACC | ROIC | EVA | Financial Ratios",
    "action": "View project",
    "overlayCategory": "Team project | Corporate finance",
    "logos": [],
    "chips": [
      "WACC",
      "ROIC",
      "EVA",
      "Financial Ratios"
    ],
    "description": [
      "This group project involved a five-year corporate finance policy audit of Asiri Hospital Holdings PLC, covering 2021/22 to 2025/26.",
      "We evaluated investment decisions, capital structure, capital raising, dividend policy, cost of capital, and shareholder value creation using annual reports and market data. We also met with the company's Finance Manager to validate our findings and gain practical insights.",
      "The audit identified refinancing risks, related-party financing exposure, and insufficient returns on invested capital. Based on these findings, we developed recommendations to improve financial stability, capital allocation, and long-term shareholder value creation."
    ],
    "highlights": [
      "Five-year review covering 2021/22–2025/26",
      "Capital structure, investment and dividend policy",
      "Cost of capital and shareholder value assessment",
      "Finance Manager consultation to validate findings",
      "Recommendations on refinancing risk and capital allocation"
    ],
    "repository": "https://github.com/nisiray/asiri-corporate-policy-audit",
    "gallery": [
      {
        "position": 1,
        "label": "Opening artwork",
        "alt": "Asiri Hospital Financial Analysis cover illustration",
        "width": 1648,
        "height": 928,
        "media": "cover"
      },
      {
        "position": 2,
        "label": "Consultation",
        "alt": "Finance consultation photographs and supporting evidence for the Asiri policy audit.",
        "width": 1202,
        "height": 672,
        "media": "local"
      },
      {
        "position": 3,
        "label": "Growth strengths",
        "alt": "Operational, financing and resource strengths supporting Asiri’s growth.",
        "width": 1195,
        "height": 672,
        "media": "local"
      },
      {
        "position": 4,
        "label": "Financial weaknesses",
        "alt": "Cash flow, borrowing, related-party exposure and value creation risks.",
        "width": 1202,
        "height": 670,
        "media": "local"
      },
      {
        "position": 5,
        "label": "Recommendations",
        "alt": "Recommendations on refinancing, projects, internal financing and disclosure.",
        "width": 1196,
        "height": 676,
        "media": "local"
      },
      {
        "position": 6,
        "label": "Group photograph",
        "alt": "Team and consultation group photographed together in a meeting room.",
        "width": 1280,
        "height": 720,
        "media": "local"
      }
    ]
  },
  "fitlife-gym": {
    "category": "Team project |  Database design",
    "title": "FitLife Gym Management System",
    "summary": "Relational database and Python prototype for gym attendance, payments and workout plans.",
    "technologies": "MySQL | Python ",
    "action": "View project",
    "overlayCategory": "Team project | Database design",
    "logos": [
      "mysql",
      "python"
    ],
    "chips": [
      "ERD"
    ],
    "description": [
      "FitLife is a gym management system developed using Python, Tkinter, CustomTkinter and MySQL as part of a Database Management Systems project. The system centralizes gym operations, including membership management, staff administration, financial transactions, workout planning and attendance monitoring within a relational database.\nThe application provides separate interfaces for members, trainers, cleaning staff and owners. It integrates SQL-based report generation, membership alerts, automated salary calculations and equipment monitoring, helping gym management reduce manual administrative work and make informed operational and financial decisions."
    ],
    "highlights": [
      "Relational MySQL database consisting of 16 interconnected tables.",
      "Python-based graphical interface using CustomTkinter.",
      "Four role-based interfaces with bcrypt password hashing.",
      "Workout planning, attendance and member progress tracking.",
      "Revenue, expense and profitability reports generated through SQL queries.",
      "Equipment condition and maintenance monitoring."
    ],
    "repository": "https://github.com/nisiray/fitlife-gym-management-system",
    "gallery": [
      {
        "position": 1,
        "label": "Opening artwork",
        "alt": "FitLife Gym Management System cover illustration",
        "width": 1648,
        "height": 928,
        "media": "cover"
      },
      {
        "position": 2,
        "label": "Role selection",
        "alt": "FitLife role selection screen with libraries, typography and colour notes.",
        "width": 1282,
        "height": 717,
        "media": "local"
      },
      {
        "position": 3,
        "label": "Database schema",
        "alt": "Entity relationships and the corresponding MySQL database tables.",
        "width": 1232,
        "height": 696,
        "media": "local"
      },
      {
        "position": 4,
        "label": "Member login",
        "alt": "Database connection and sign-in logic beside the member login screen.",
        "width": 1280,
        "height": 717,
        "media": "local"
      },
      {
        "position": 5,
        "label": "Account creation",
        "alt": "Account creation form, database insertion code and completion confirmation.",
        "width": 1280,
        "height": 720,
        "media": "local"
      },
      {
        "position": 6,
        "label": "Revenue reporting",
        "alt": "Revenue report, monthly totals and SQL reporting logic.",
        "width": 1282,
        "height": 717,
        "media": "local"
      }
    ]
  }
} satisfies Record<string, Project>

export type ProjectId = keyof typeof projects
export const projectOrder: ProjectId[] = [
  "cse-dividend-analyzer",
  "ticket-master",
  "career-salary",
  "smartphone-ratings",
  "customer-intelligence",
  "investment-portfolio",
  "credit-risk",
  "digital-development",
  "asiri-financial-analysis",
  "fitlife-gym"
]
