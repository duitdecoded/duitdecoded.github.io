import type { Article } from './types'
import { R } from './refs'

export default {
  intro: [
    'Two friends both say, “My studies are sponsored.” One never has to pay it back. The other owes money, or years of work, after graduation. Same sentence, very different future. Before you accept any funding, find out which one you are.',
  ],
  why: [
    'Funding decisions are often made in a rush, right after results come out. The terms can follow you for ten years or more. Reading them now is easier than being surprised by a repayment notice at 24.',
  ],
  sections: [
    {
      h: 'The four main types',
      table: {
        head: ['Type', 'Usually based on', 'Pay it back?'],
        rows: [
          ['Scholarship', 'Results, talent or leadership', 'Usually no, but it may have a bond'],
          ['Bursary', 'Financial need', 'Usually no'],
          ['Grant', 'Need, or a specific purpose', 'Usually no'],
          ['Education loan', 'Eligibility rules', 'Yes'],
        ],
        note: 'This is a general guide. Sponsors use these words differently, so the agreement matters more than the name.',
      },
      after: ['Some funding sits in between. JPA’s local degree programme, for example, is officially a “convertible loan” based on academic merit, not a simple scholarship [1].'],
    },
    {
      h: 'Merit-based or need-based?',
      p: [
        'Merit-based funding looks at what you have achieved. JPA’s programme asks for a CGPA of at least 3.30 for most courses, and no failed or repeated subjects [1].',
        'Need-based funding looks at your family’s situation. PTPTN’s Biasiswa Anak eKasih is for students registered in eKasih, taking a full-time diploma or degree at a public institution, with a PTPTN loan approved from 1 January 2026 [2]. Many sponsors look at both.',
      ],
    },
    {
      h: 'What you will usually need',
      list: [
        'IC, exam results and transcripts',
        'Offer letter from your university',
        'Proof of household income. Yayasan Khazanah, for example, asks for parents’ salary slips or EA forms [3].',
        'Certificates for activities and leadership',
        'A short essay, and sometimes an interview',
      ],
    },
    {
      h: 'Keeping the money once you have it',
      p: ['Winning is only step one. Funding can come with conditions for every semester, such as:'],
      list: [
        'A minimum CGPA or no failed subjects',
        'Permission before you change course, defer or transfer',
        'No second sponsor. JPA does not allow other funding at the same level of study [1].',
        'Progress reports every semester',
      ],
    },
    {
      h: 'Bonds and repayment',
      p: [
        'A **bond** means you agree to work for the sponsor, or an approved organisation, for a set time. Yayasan Khazanah scholars serve for as long as they studied, and a job is not automatic [3]. Ask what happens if you break the bond. You may have to repay the full cost.',
        'A **loan** must be repaid. With PTPTN, repayment starts 12 months after your studies or loan period ends, and you should not wait for a letter. A 1% yearly charge, called ujrah, starts from month 13 [4]. People who do not pay can be listed in CCRIS, the record banks check when you apply for credit [4].',
        'Struggling after graduation? For 2027, PTPTN borrowers earning up to RM2,500 a month can apply to pause repayments. Those earning RM2,501 to RM3,000 can apply to pay RM50 a month. Applications run from 23 December 2026 to 31 March 2027 [2].',
      ],
    },
    {
      h: 'Is this opportunity real?',
      list: [
        'Find it on the sponsor’s own website, not only in a forwarded message.',
        'Start from trusted lists, such as MyGOV’s scholarship page [5], or your university’s financial aid office.',
        'Be very careful if you must pay a “processing fee” to receive money.',
        'Never share your banking password or a one-time code. No sponsor needs them.',
        'Be suspicious if you “won” something you never applied for.',
      ],
    },
  ],
  examples: [
    {
      title: 'Same RM24,000, different futures',
      lines: [
        '**Bursary:** Kavitha receives RM24,000 over her degree. She keeps her results up and owes nothing.',
        '**Loan:** Danial borrows RM24,000 with a flat 1% yearly charge. Over 10 years that adds RM240 a year, or RM2,400. Total RM26,400, about RM220 a month.',
        '**Scholarship with bond:** Sofea receives RM24,000 for a three-year course and must work for the sponsor for three years. She saves the money but gives up some choice.',
      ],
      note: 'These are not real people or real offers. Danial’s sum is simplified and is not a PTPTN quotation.',
    },
  ],
  mistakes: [
    ['“Only straight-A students get help.”', 'Need-based aid exists for a reason. For some programmes, household income matters more than perfect grades.'],
    ['“I should borrow the maximum, just in case.”', 'Every extra ringgit borrowed must be repaid. Borrow for the gap, not for the lifestyle.'],
    ['“First-class graduates never repay PTPTN.”', 'The exemption has conditions. For recent applications it is limited to graduates of public institutions from lower and middle-income families, and the application window is now three months from convocation [4].'],
  ],
  tips: [
    'Make one sheet with every sponsor, deadline, document and condition.',
    'Scan your documents once and reuse them.',
    'Before signing, find four things: the total amount, the conditions, the bond, and what happens if you withdraw.',
    'Ask your university about small bursaries. Fewer people apply for them.',
    'Read our internship scams guide too. Fake offers use many of the same tricks.',
  ],
  takeaways: [
    'The agreement matters more than the name of the funding.',
    '“Free” money can still cost you time, grades or freedom to choose a job.',
    'A real sponsor gives you money. It does not ask you for some first.',
  ],
  faqs: [
    { q: 'Can I hold two scholarships?', a: 'Sometimes, but some sponsors forbid it [1]. Check both agreements and ask in writing.' },
    { q: 'Do I pay tax on a scholarship?', a: 'LHDN treats scholarships and similar grants as exempt from income tax [6].' },
    { q: 'What if my results drop?', a: 'Tell your sponsor early. Some allow a warning semester or an appeal, but only if you speak up.' },
  ],
  limits: ['Requirements, amounts and application dates change every intake. Yayasan Khazanah’s page showed applications as closed and carried an old 2021 notice when we read it, so confirm details with the sponsor directly.'],
  refs: [R.jpa, R.ptptnFaq, R.yk, R.ptptnRepay, R.mygovSch, R.pr5],
} satisfies Article
