import type { Apa, Ref } from './types'

/** The author-date sources used by the guides added in January 2027, in APA 7 style. Each one was opened and read before it was cited. */
type Entry = Omit<Apa, 'id' | 'kind'> & { title: string; url: string; kind?: Apa['kind'] }
const org = (by: string, year: string, title: string, url: string, more: Partial<Entry> = {}): Entry => ({ by, cite: by, year, title, url, ...more })
const law = (name: string, year: string, title: string, url: string): Entry => ({ by: '', cite: name, year, title, url, kind: 'law' })
const news = (by: string, cite: string, year: string, day: string, title: string, site: string, url: string): Entry => ({ by, cite, year, day, title, site, url, kind: 'article' })

const BNM = 'Bank Negara Malaysia', SC = 'Securities Commission Malaysia', IS = { site: 'InvestSmart' }, PAYNET = 'Payments Network Malaysia', PIDM = 'Perbadanan Insurans Deposit Malaysia', LHDN = 'Inland Revenue Board of Malaysia', KPDN = 'Ministry of Domestic Trade and Cost of Living', SSM = 'Companies Commission of Malaysia', SEC = 'U.S. Securities and Exchange Commission'

const LIST = {
  // Paying and banking
  cimb: org('CIMB Bank', 'n.d.', 'Debit cards fees and charges', 'https://www.cimb.com.my/en/personal/help-support/rates-charges/interest-rates-charges/fees-charges/debit-cards.html'),
  cnp: org('RHB Bank', 'n.d.', 'Card-not-present (CNP) and overseas transaction for debit card/-i', 'https://www.rhbgroup.com/-/media/Microsites/card_not_present/files/CNP_and_Overseas_Page.pdf'),
  cards: org('RinggitPlus', 'n.d.', 'Credit card limits, rules, and fees explained', 'https://ringgitplus.com/en/guides/credit-card-limits-rules-and-fees-explained/'),
  ccris: org(BNM, 'n.d.', 'CCRIS report', 'https://www.bnm.gov.my/financial-consumers/ccris-report/'),
  fraud: org(BNM, '2026', 'Fraud resolution: Building trust through shared accountability', 'https://www.bnm.gov.my/publications/annual-report/annual-report-2025/feature-articles/fraud-resolution-building-trust-through-shared-accountability/', { site: 'Annual Report 2025' }),
  transfer: org(PAYNET, 'n.d.', 'Frequently asked questions (FAQs)', 'https://knowledgebase.paynet.my/hc/en-us/articles/49508364442009-Frequently-Asked-Questions-FAQs', { site: 'PayNet Support' }),
  request: org(PAYNET, 'n.d.', 'How DuitNow Request works', 'https://knowledgebase.paynet.my/hc/en-us/articles/49694748499097-How-DuitNow-Request-Works', { site: 'PayNet Support' }),
  duitnow: org('RHB Bank', '2022', 'DuitNow terms and conditions', 'https://www.rhbgroup.com/-/media/Microsites/JomDerma/files/DuitNow_TnC.pdf'),
  hotline: org('MyGOV', 'n.d.', 'NSRC 997 hotline', 'https://www.malaysia.gov.my/en/topics/hotline-nsrc-997'),
  atm: org('Bernama', '2026', 'Bank customers urged to report RM1 ATM fee to BNM – Fahmi', 'https://www.bernama.com/en/news.php?id=2575717', { day: 'July 2' }),
  basic: org(BNM, '2005', 'Banking institutions to offer basic savings account and basic current account', 'https://www.bnm.gov.my/-/banking-institutions-to-offer-basic-savings-account-and-basic-current-account', { day: 'January 20' }),

  // Borrowing
  flat: org(BNM, '2025', 'Policy document on personal financing', 'https://www.bnm.gov.my/-/pd-pf-925', { day: 'September 30' }),
  hundred: org('Chua, S.', '2025', 'Why Bank Negara set a RM100,000 limit for personal loans', 'https://ringgitplus.com/en/blog/personal-finance-news/why-bank-negara-set-a-rm100000-limit-for-personal-loans.html', { cite: 'Chua', day: 'November 11', site: 'RinggitPlus' }),
  lender: org('Chua, S.', '2025', 'New digital portal to monitor licensed moneylenders in real time', 'https://ringgitplus.com/en/blog/personal-finance-news/new-digital-portal-to-monitor-licensed-moneylenders-in-real-time.html', { cite: 'Chua', day: 'November 6', site: 'RinggitPlus' }),
  ahlong: org('Bernama', '2025', 'KPKT warns public against illegal moneylenders', 'https://bernama.com/en/news.php?id=2439180', { day: 'June 28' }),

  // Everyday decisions
  even: { by: 'Gneezy, U., Haruvy, E., & Yafe, H.', cite: 'Gneezy et al.', year: '2004', title: 'The inefficiency of splitting the bill', site: 'The Economic Journal, 114', pages: '(495), 265–280', url: 'https://doi.org/10.1111/j.1468-0297.2004.00209.x', kind: 'article' },
  petty: { by: 'Kim, T., Zhang, T., & Norton, M. I.', cite: 'Kim et al.', year: '2019', title: 'Pettiness in social exchange', site: 'Journal of Experimental Psychology: General, 148', pages: '(2), 361–373', url: 'https://doi.org/10.1037/xge0000463', kind: 'article' },
  wear: { by: 'Eckmann, L., & Reisch, L. A.', cite: 'Eckmann & Reisch', year: '2026', title: 'Shifting toward quality: How communicating “cost per wear” influences consumer preference for clothing', site: 'Psychology & Marketing, 43', pages: '(2), 330–342', url: 'https://doi.org/10.1002/mar.70061', kind: 'article' },
  bath: org('University of Bath', '2025', 'Labelling clothes with cost per wear could curb fast fashion, shows research', 'https://www.bath.ac.uk/announcements/labelling-clothes-with-cost-per-wear-could-curb-fast-fashion-shows-research/', { day: 'October 29' }),
  act: law('Consumer Protection Act', '1999', 'Consumer Protection Act 1999 (Act 599) (Malaysia)', 'https://www.kpdn.gov.my/images/2024/awam/akta/ttpm/Act%20599.pdf'),
  chair: org('Tribunal for Consumer Claims Malaysia', '2023', 'Chang Mei Sing v. OSIM (M) Sdn. Bhd. (TTPM-Q-(B)-16-2023)', 'https://repositori.kpdn.gov.my/bitstream/123456789/4430/1/TTPM-Q-%28B%29-16-2023.pdf', { day: 'March 28' }),
  scope: org('Tribunal for Consumer Claims Malaysia', 'n.d.', 'Bidang kuasa tribunal [Jurisdiction of the tribunal]', 'https://ttpm.kpdn.gov.my/Bidang_Kuasa_Tribunal.html'),
  file: org('Tribunal for Consumer Claims Malaysia', 'n.d.', 'Prosedur pemfailan [Filing procedure]', 'https://ttpm.kpdn.gov.my/Prosedur_Pemfailan.html'),
  aduan: org(KPDN, 'n.d.', 'e-Aduan', 'https://eaduan.kpdn.gov.my/'),
  flight: org('FlySmart', '2024', 'Flight delay? There could be a good reason for it!', 'https://flysmart.my/en/flight-delay-there-could-be-a-good-reason-for-it/', { day: 'September 1' }),
  airline: org('Liew, T., Dindol, A., & Tay, Z. J.', '2024', 'Impact of the Malaysian Aviation Consumer Protection (Amendment) Code 2024 on airlines operating in Malaysia', 'https://www.clydeco.com/en/insights/2024/11/impact-of-the-malaysian-aviation-consumer-protecti', { cite: 'Liew et al.', day: 'December 11', site: 'Clyde & Co' }),
  war: news('Ramendran, C.', 'Ramendran', '2026', 'April 16', 'Insurance stops where conflict starts', 'The Star', 'https://www.thestar.com.my/news/nation/2026/04/16/insurance-stops-where-conflict-starts'),
  dcc: org('Visa', 'n.d.', 'Dynamic currency conversion explained', 'https://www.visa.com/en-gb/personal/travel/dynamic-currency-conversion'),

  // Investing
  reit: org(SC, '2022', 'Introduction on REITs', 'https://investsmartsc.my/investment-products/introduction-on-reits/', IS),
  reasons: org(SC, '2022', '5 reasons why we should consider REIT as a long-term investment', 'https://investsmartsc.my/learning-zone/learn-capital-market-products-and-services/5-reasons-why-we-should-consider-reit-as-a-long-term-investment/', IS),
  reittax: org('Ernst & Young Tax Consultants', '2026', 'HASiL issues practice note on tax treatment for unit holders of REITs (Tax Alert No. 3/2026)', 'https://www.ey.com/content/dam/ey-unified-site/ey-com/en-my/technical/tax-alerts/documents/ey-tax-alert-no3-2026-special-edition-hasil-issues-practice-note-on-tax-treatment-for-unit-holders-of-reits.pdf', { day: 'March 30' }),
  fimm: org('Federation of Investment Managers Malaysia', '2021', 'FIMM 2021 research on unit trust schemes’ fees and charges', 'https://www.fimm.com.my/wp-content/uploads/2022/06/FIMM-2021-Research-on-Unit-Trust-Schemes-Fees-and-Charges.pdf'),
  secfees: org(SEC, '2025', 'How fees and expenses affect your investment portfolio – Investor bulletin', 'https://investor.gov/additional-resources/news-alerts/alerts-bulletins/updated-investor-bulletin-how-fees-expenses-affect', { day: 'July 23', site: 'Investor.gov' }),
  stash: org('StashAway Malaysia', 'n.d.', 'StashAway pricing: Transparent fee structure and investment costs', 'https://www.stashaway.my/pricing'),
  secbond: org(SEC, 'n.d.', 'Bonds', 'https://www.investor.gov/introduction-investing/investing-basics/investment-products/bonds-or-fixed-income-products/bonds', { site: 'Investor.gov' }),
  otc: org(SC, 'n.d.', 'Comparison between bonds and sukuk traded on the exchange and OTC', 'https://www.sc.com.my/investor-empowerment/useful-links/retail-bonds-and-sukuk-market-in-malaysia/comparison-between-bonds-and-sukuk-traded-on-the-exchange-and-otc'),
  retail: org(SC, 'n.d.', 'Frequently asked questions on retail bonds and sukuk', 'https://www.sc.com.my/regulation/regulatory-faqs/frequently-asked-questions-on-retail-bonds-and-sukuk'),
  adb: org('Asian Development Bank', '2016', 'ASEAN+3 bond market guide 2016 Malaysia: Chapter 8', 'https://asianbondsonline.adb.org/documents/abmg/abmf_mal_bmg2016-chp8.pdf', { site: 'AsianBondsOnline' }),
  funds: org(SC, '2022', 'The risks of investing in unit trust funds', 'https://investsmartsc.my/learning-zone/learn-capital-market-products-and-services/the-risks-of-investing-in-unit-trust-funds/', IS),
  dim: org(SC, '2022', 'Digital investment management (DIM)', 'https://investsmartsc.my/investment-products/digital-investment-management-dim/', IS),
  licensed: org(SC, 'n.d.', 'Digital initiatives', 'https://www.sc.com.my/development/digital/digital-initiatives'),
  framework: org(SC, '2017', 'SC introduces regulatory framework to facilitate digital investment management services', 'https://www.sc.com.my/resources/media/media-release/sc-introduces-regulatory-framework-to-facilitate-digital-investment-management-services', { day: 'May 9' }),
  tools: org('Financial Industry Regulatory Authority', '2015', 'Investor alert: Automated investment tools', 'https://www.finra.org/investors/insights/automated-investment-tools', { day: 'May 8' }),

  // Work
  part: law('Employment (Part-Time Employees) Regulations', '2010', 'Employment (Part-Time Employees) Regulations 2010, P.U. (A) 303/2010 (Malaysia)', 'https://jtksm.mohr.gov.my/sites/default/files/2023-03/10.%20Employment%20-%20Part-time%20Employees%20-%20Regulations%202010%20%20%281%29.pdf'),
  work: law('Employment Act', '1955', 'Employment Act 1955 (Act 265) (Malaysia)', 'https://jtksm.gov.my/sites/default/files/2023-11/Akta%20Kerja%201955%20(Akta%20265).pdf'),
  payslip: law('Employment Regulations', '1957', 'Employment Regulations 1957 (Malaysia)', 'https://jtksm.gov.my/sites/default/files/2023-03/1.%20EMPLOYMENT%20REGULATIONS%201957_0.pdf'),
  minimum: law('Minimum Wages Order', '2024', 'Minimum Wages Order 2024, P.U. (A) 376/2024 (Malaysia)', 'https://gajiminimum.mohr.gov.my/wp-content/uploads/PUA%20376.pdf'),
  gig: org('International Labour Organization', 'n.d.', 'Gig Workers Act 2025', 'https://digitallabour.ilo.org/legislation/gig-workers-act-2025', { site: 'Digital Labour Platform Tracker' }),
  force: news('Sallehuddin, Q.', 'Sallehuddin', '2026', 'March 31', 'Gig Workers Act 2025 comes into force today', 'The Star', 'https://www.thestar.com.my/news/nation/2026/03/31/gig-workers-act-2025-comes-into-force-today'),
  claims: org('Fung, K. M., & Khor, J.', '2026', 'Small claims procedure for disputes below RM5,000', 'https://mahwengkwai.com/small-claims-procedure-disputes-below-rm5000/', { cite: 'Fung & Khor', day: 'September 28', site: 'MahWengKwai & Associates' }),
  einvoice: org('Bernama', '2026', 'MSMEs with annual revenue below RM3 mln exempt from e-invoicing - LHDN', 'https://bernama.com/en/news.php?id=2601057', { day: 'August 30' }),
  records: org(LHDN, 'n.d.', 'Soalan lazim (individu) [Frequently asked questions (individuals)]', 'https://www.hasil.gov.my/en/individu/soalan-lazim-individu/'),
  graduates: org('Department of Statistics Malaysia', '2026', 'Graduates statistics 2025', 'https://www.dosm.gov.my/portal-main/release-content/graduates-statistics-2025', { day: 'December 18' }),
  asking: { by: 'Marks, M., & Harold, C.', cite: 'Marks & Harold', year: '2011', title: 'Who asks and who receives in salary negotiation', site: 'Journal of Organizational Behavior, 32', pages: '(3), 371–394', url: 'https://doi.org/10.1002/job.671', kind: 'article' },
  harvard: org('Shonk, K.', '2026', 'How to negotiate salary: 3 winning strategies', 'https://www.pon.harvard.edu/daily/salary-negotiations/negotiate-salary-3-winning-strategies/', { cite: 'Shonk', day: 'November 18', site: 'Program on Negotiation at Harvard Law School' }),
  register: org(SSM, '2018', 'Guidelines for registration of new business', 'https://www.ssm.com.my/Pages/Register_Business_Company_LLP/Business/Business-Document/guidelines_for_registration_of_new_business_05062018.pdf'),
  breakeven: org('U.S. Small Business Administration', 'n.d.', 'Calculate your startup costs', 'https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs'),

  // Protection
  deposits: org(PIDM, 'n.d.', 'FAQs: Deposit insurance system', 'https://www.pidm.gov.my/general/faqs/deposit-insurance-system'),
  benefits: org(PIDM, 'n.d.', 'FAQs: Takaful & insurance benefits protection system', 'https://www.pidm.gov.my/general/faqs/takaful-insurance-benefits-protection-system'),
  wallet: org(PIDM, '2026', 'Adakah wang dalam e-dompet dan simpanan di bank sama? [Is money in an e-wallet the same as savings in a bank?]', 'https://www.pidm.gov.my/my/general/info-corner/editorials/article/adakah-wang-dalam-e-dompet-dan-simpanan-di-bank-sama', { day: 'December 11' }),
  scamloss: news('Ramendran, C.', 'Ramendran', '2026', 'December 22', 'Scam losses not covered, says PIDM', 'The Star', 'https://www.thestar.com.my/news/nation/2026/12/22/scam-losses-not-covered-says-pidm'),
  hospital: org('Hospital Miri', 'n.d.', 'Charges & payment', 'https://jknsarawak.moh.gov.my/hmiri/en/charges-payment/'),
  clinic: org('iMoney', '2026', 'Panel clinic or government hospital: What each visit actually costs you', 'https://www.imoney.my/articles/panel-clinic-vs-government-hospital-cost-malaysia', { day: 'September 25' }),
  letter: news('Sallehuddin, Q., & Yunus, A.', 'Sallehuddin & Yunus', '2026', 'June 25', 'PAC uncovers inflated fees at private hospitals: GL holders charged more than cash-paying patients', 'The Star', 'https://www.thestar.com.my/news/nation/2026/06/25/pac-uncovers-inflated-fees-at-private-hospitals-gl-holders-charged-more-than-cash-paying-patients'),
  itemised: org('The Vibes', '2025', 'Health Ministry affirms no policy change on itemised billing at private clinics', 'https://www.thevibes.com/articles/news/108346/health-ministry-affirms-no-policy-change-on-itemised-billing-at-private-clinics', { day: 'May 17' }),
  medical: org('Life Insurance Association of Malaysia', 'n.d.', 'Understanding medical and health insurance/takaful: Part 1', 'https://www.liam.org.my/pdf/consumer/MHITedu.articles.Part%201.pdf'),
  theft: org('CTOS', '2026', 'Signs of identity theft in Malaysia and how credit monitoring can protect you', 'https://ctoscredit.com.my/learn/signs-of-identity-theft-in-malaysia-and-how-credit-monitoring-can-protect-you/', { day: 'September 7' }),
  mykad: org('Lau, E.', '2026', 'Lost your MyKad? A police report now deactivates it', 'https://ringgitplus.com/en/blog/personal-finance-news/lost-your-mykad-a-police-report-now-deactivates-it.html', { cite: 'Lau', day: 'December 23', site: 'RinggitPlus' }),
  jpn: org('National Registration Department', '2026', 'Replacement application for lost identity card (MyKad, MyTentera, MyPR or MyKAS)', 'https://www.jpn.gov.my/en/core-business/identity-card/replacement-application-for-lost-identity-card-mykad-mytentera-mypr-or-mykas', { day: 'December 31' }),
  privacy: news('Zikri, A.', 'Zikri', '2025', 'August 28', 'Understanding the Personal Data Protection Act and what you can do in case of personal data breach', 'Malay Mail', 'https://malaymail.com/news/malaysia/2025/08/28/understanding-the-personal-data-protection-act-and-what-you-can-do-in-case-of-personal-data-breach/188868'),
  nominee: org('Lau, E.', '2025', 'Have you filled out your EPF nomination form?', 'https://ringgitplus.com/en/blog/the-experts-corner/have-you-filled-out-your-epf-nomination-form.html', { cite: 'Lau', day: 'December 26', site: 'RinggitPlus' }),
  nominate: org('Lim, J.', '2026', 'Skip the EPF counter: Set your nominee on your phone in minutes', 'https://www.therakyatpost.com/news/2026/11/20/skip-the-epf-counter-set-your-nominee-on-your-phone-in-minutes/', { cite: 'Lim', day: 'November 20', site: 'The Rakyat Post' }),
} satisfies Record<string, Entry>

export type SourceId = keyof typeof LIST
export const SOURCE_IDS = Object.keys(LIST) as SourceId[]

/** One guide's reference list: alphabetical, and with a and b when an author has two works in the same year. */
export function apa(...ids: SourceId[]): Ref[] {
  const rows = ids.map(id => ({ id, ...(LIST[id] as Entry) }))
  const key = (x: Entry) => (x.by || x.title).replace(/^The /, '').toLowerCase()
  const year = (x: Entry) => (x.year === 'n.d.' ? 0 : Number(x.year))
  rows.sort((a, b) => key(a).localeCompare(key(b)) || year(a) - year(b) || a.title.localeCompare(b.title))
  return rows.map(({ title, url, ...x }) => {
    const same = rows.filter(y => y.cite === x.cite && y.year === x.year), at = 'abcdef'[same.findIndex(y => y.id === x.id)]
    return { org: x.cite, title, url, apa: { kind: 'page', ...x, year: same.length < 2 ? x.year : x.year === 'n.d.' ? `n.d.-${at}` : `${x.year}${at}` } }
  })
}
