import type { Article } from './types'
import { R } from './refs'

export default {
  intro: [
    'Someone from school messages you after three years: “Hey! Free for coffee?” Ten minutes later you are looking at a medical card brochure. Should you sign? Before you decide, it helps to know what insurance and takaful actually do.',
  ],
  why: [
    'You may already have some cover through your university, employer or parents. Knowing the basics helps you avoid paying twice, buying something you do not understand, or finding out too late that a claim is not covered.',
  ],
  sections: [
    {
      h: 'What is insurance?',
      p: ['Many people each pay a small amount, called a **premium**, to an insurance company. When one of them has a loss the policy covers, the company pays. You swap a small, certain cost for protection from a big, uncertain one.'],
    },
    {
      h: 'What is takaful?',
      p: ['Takaful is the Shariah-compliant version. Participants agree to help and guarantee one another. Part of what you pay, called a **contribution**, goes into a shared fund as a donation, known as tabarru’. A takaful operator manages it for a fee or a share of profits [1].'],
      table: {
        head: ['', 'Insurance', 'Takaful'],
        rows: [
          ['You pay', 'A premium', 'A contribution'],
          ['Basic idea', 'You transfer risk to a company', 'Participants share risk together [1]'],
          ['Run by', 'An insurance company', 'A takaful operator'],
        ],
      },
    },
    {
      h: 'Three types you will hear about',
      list: [
        '**Medical and health:** a hospital plan pays covered treatment costs up to a yearly or lifetime limit. Critical illness cover works differently and pays a lump sum for listed illnesses [2].',
        '**Life or family takaful:** pays people you choose if you die, and sometimes if you become disabled. It matters most when someone depends on your income.',
        '**Personal accident:** pays for injury, disability or death caused by an accident. It does not cover ordinary illness.',
      ],
    },
    {
      h: 'Words that decide whether you get paid',
      list: [
        '**Deductible:** a fixed amount you pay first, before the plan pays.',
        '**Co-payment:** a share of the bill you pay yourself. New-style medical plans with this feature have a co-payment of at least 5%, or a deductible of at least RM500 [3].',
        '**Exclusions:** things the plan will not pay for. Common ones are pregnancy, cosmetic surgery and injuries from high-risk activities such as racing [2].',
        '**Waiting period:** time after you join when you cannot claim yet. For medical plans, the general period cannot be longer than 30 days and does not apply to accident emergencies. For specified illnesses it can be up to 120 days [3].',
        '**Pre-existing condition:** a health problem you had before the cover started.',
      ],
    },
    {
      h: 'Why the document matters more than the brochure',
      p: [
        'A brochure sells. The policy or takaful certificate decides. Read the benefits table, the exclusions and the renewal terms. Medical plans come with a 15-day free-look period. If you cancel in that time you get your money back, minus any medical check-up costs [3].',
        'Prices can also rise later. Bank Negara Malaysia said medical costs here rose 12.6% in 2023 [4]. It is also working on a simpler, voluntary base medical plan with a RM100,000 yearly limit [5]. The government says its MediAsas plan will launch from January 2027 [6].',
        'And if the company itself fails? PIDM automatically protects eligible benefits from member insurers and takaful operators, up to RM500,000 for most types [7]. That is not a promise that every claim will be approved.',
      ],
    },
  ],
  examples: [
    {
      title: 'An RM8,000 hospital bill',
      lines: [
        '**Plan A, RM500 deductible:** you pay RM500, the plan pays RM7,500.',
        '**Plan B, 5% co-payment:** you pay RM400, the plan pays RM7,600.',
        '**The treatment is excluded:** you pay all RM8,000.',
        'Lesson: a cheaper plan can be fine if you have savings to cover your share.',
      ],
      note: 'These plans are made up. Real plans have limits, caps and conditions that change the result.',
    },
  ],
  mistakes: [
    ['“I’m young, so I don’t need to know this.”', 'You may not need every product, but accidents do not check your age. Understanding your options costs nothing.'],
    ['“A medical card covers everything.”', 'It covers what the document lists, up to the limits. Exclusions and waiting periods still apply.'],
    ['“It’s a good investment.”', 'Protection and investing are different jobs. Some products mix both, so ask how much of your money goes to each.'],
    ['“I’ll leave out that old health problem.”', 'Answer every question truthfully. Hiding something can put a future claim at risk.'],
  ],
  tips: [
    'List the cover you already have: university, employer, parents, PERKESO.',
    'Build a small emergency fund alongside any cover. It pays your deductible.',
    'Ask an agent: “What is not covered?” Then ask them to show you the page.',
    'Compare at least two plans on limit, exclusions, waiting period and yearly cost.',
    'Never sign because you feel bad for a friend.',
    'Complaint not solved? The Financial Markets Ombudsman Service is free for consumers. Refer your case within six months of the final decision [8].',
  ],
  takeaways: [
    'Insurance transfers risk to a company. Takaful shares risk between participants.',
    'Deductibles, exclusions and waiting periods decide what you really get.',
    'Read the document, and use the free-look period if you change your mind.',
  ],
  faqs: [
    { q: 'Do students need life insurance?', a: 'It depends on whether anyone relies on your income or would have to pay your debts. If nobody does, it may not be your first priority.' },
    { q: 'Does government healthcare still matter if I have a plan?', a: 'Yes. Bank Negara Malaysia describes its base plan as an addition to public healthcare, not a replacement [5].' },
    { q: 'What happens if I stop paying?', a: 'Your cover can end, and rejoining may mean new waiting periods. Pick an amount you can keep paying.' },
  ],
  limits: ['Bank Negara’s takaful article is an older explainer, so we used it only for the concept. We have not compared or recommended any product, and prices for the new base plan were not confirmed in the pages we read.'],
  refs: [R.bnmTakaful, R.liam, R.bnmMhit, R.bnmCopay, R.bnmBase, R.budget27, R.pidmTips, R.fmosFaq],
} satisfies Article
