import type { Article } from './types'
import { apa } from './sources'

export default {
  intro: [
    'It is 2am. Your housemate is grey, sweating and insisting it was “just the sambal”. You call for help. Somewhere between the ambulance and the plastic chairs, a small, guilty thought arrives: how much is this going to cost? Let’s answer that now, while nobody is in pain.',
  ],
  why: [
    'In an emergency, go first and think about money later. Knowing the basics makes that easier. Fear of the bill makes people wait too long, and waiting is sometimes the most expensive choice.',
  ],
  sections: [
    {
      h: 'Two very different systems',
      table: {
        head: ['', 'Government hospital', 'Private hospital'],
        rows: [
          ['Citizen’s visit', 'RM1 outpatient or emergency, RM5 specialist [@hospital]', 'RM30 to RM125 to see a GP, RM80 to RM235 for a specialist, plus medicine and tests [@clinic]'],
          ['Waiting', 'Often long if it is not urgent', 'Usually short'],
          ['Specialists', 'You need a referral', 'You can often book directly'],
          ['Before admission', 'A deposit, with many exemptions', 'A larger deposit or an insurer’s letter'],
        ],
      },
      after: ['In a real emergency, go to the nearest emergency department or call 999. Sort out the system later.'],
    },
    {
      h: 'The government hospital bill',
      p: ['This is from one government hospital’s published list, for citizens. It is for a normal medical admission [@hospital].'],
      table: {
        head: ['Ward', 'Each day', 'Deposit'],
        rows: [['Third class', 'RM3', 'RM20'], ['Second class', 'RM40', 'RM350'], ['First class', 'RM120', 'RM1,050']],
        note: 'Surgery has different deposits. Some scans, implants and special items cost extra.',
      },
      after: ['Students at public schools and public universities are exempt from the deposit on that list, so bring your student card [@hospital]. **International students** pay very different rates: RM100 for an emergency visit, and RM160 a day in a third-class ward. Check what your student insurance covers.'],
    },
    {
      h: 'How a private bill works',
      list: [
        '**1. Registration:** they ask for your MyKad and your medical card, if you have one.',
        '**2. Guarantee letter:** the hospital asks your insurer to promise payment. It is also called a GL.',
        '**3. Treatment:** new tests can push the bill past the first approval.',
        '**4. Final bill:** room, doctors, medicine, equipment and tests.',
        '**5. You pay the rest:** whatever your policy excludes, or your agreed share.',
      ],
      after: ['A guarantee letter is a promise to pay **up to what the policy covers**. It is not a free pass.'],
    },
    {
      h: 'Read the bill. Really.',
      p: ['In June 2026, Parliament’s Public Accounts Committee reported that some private hospitals charged patients with guarantee letters more than patients who paid cash. Some also billed separately for basics such as pillowcases and alcohol swabs [@letter].',
        'You can ask for an **itemised bill**, which lists every charge. The Ministry of Health says patients have a right to one, and private clinics must give it on request at no extra cost [@itemised].'],
    },
    {
      h: 'If you cannot pay',
      list: [
        'Say so early, before you are discharged. Ask for the medical social worker.',
        'Ask about paying in instalments.',
        'Once you are stable, ask if you can move to a government hospital.',
        'Tell your university’s student affairs office. Many have an emergency fund or group insurance.',
        'Never use a loan app in the hospital lobby.',
      ],
    },
  ],
  examples: [
    {
      title: 'Hafiz’s appendix, two endings',
      lines: [
        'Government: emergency visit, RM1',
        'Three days in a third-class ward, 3 × RM3: RM9',
        'Extra tests, for example: RM50',
        'Total: RM60',
        'Private: an imagined bill of RM18,000',
        'Hafiz’s policy covers all but 10%, so Hafiz pays: RM1,800',
      ],
      note: 'Not a real person. The government rates come from the list above. The extra tests and the private bill are invented, because real ones vary a lot.',
    },
  ],
  mistakes: [
    ['“I have a medical card, so it’s all free.”', 'There are waiting periods, exclusions, limits and sometimes a share that you pay.'],
    ['“Government hospitals turn you away if you have no money.”', 'An emergency is treated first. Talk about payment afterwards, and ask for help.'],
    ['“If I ask for the details, they’ll think I’m rude.”', 'It is your bill and your right.'],
  ],
  tips: [
    'Keep a photo of your medical card, your allergies and one emergency contact on your phone.',
    'Find out today if your university gives you group insurance. Many students have it without knowing.',
    'For planned treatment, ask for a written estimate first.',
    'Keep every receipt, for claims and for tax.',
  ],
  takeaways: [
    'Emergency first, money second. Always.',
    'Government care costs citizens very little. Private care can cost thousands.',
    'Ask for an itemised bill, and read it.',
  ],
  faqs: [
    { q: 'What is the difference between “cashless” and “pay and claim”?', a: 'With cashless, the insurer pays the hospital directly. With pay and claim, you pay first and get the covered part back later. You need the money for a while.' },
    { q: 'Do I need medical insurance as a student?', a: 'Check what you already have through your university or parents. Medical insurance mainly helps to pay for private hospital treatment of covered conditions [@medical].' },
    { q: 'Can a private hospital ask for a deposit first?', a: 'For planned admission, yes, it is common. Ask for the amount when you book.' },
  ],
  limits: ['The ward prices come from one government hospital’s page and may be rounded or changed elsewhere. Ask your own hospital.', 'This guide is about money. It is not medical advice.'],
  refs: apa('hospital', 'clinic', 'medical', 'letter', 'itemised'),
} satisfies Article
