import type { Article } from './types'
import { R } from './refs'

export default {
  intro: [
    'Your classmate shows you an app. The line goes up, the number is green. “I made RM200 doing nothing.” Nice. But ask one more question: what did the line look like in the bad months? That answer tells you much more about investing.',
  ],
  why: [
    'Investing can help your money grow faster than prices over many years. It can also shrink, sometimes quickly. People who understand the second part before they start are far less likely to panic, or to believe someone who says there is no second part.',
  ],
  sections: [
    {
      h: 'Saving and investing are different jobs',
      table: {
        head: ['', 'Saving', 'Investing'],
        rows: [
          ['Good for', 'Money you need soon', 'Money you will not need for years'],
          ['Value', 'Stays steady', 'Goes up and down'],
          ['Main danger', 'Prices rise faster than it grows', 'You get back less than you put in'],
          ['Example', 'Savings account', 'Unit trust, ETF, shares'],
        ],
      },
      after: ['You need both, in that order. InvestSmart, run by the Securities Commission, tells new investors to think about risk before anything else [1].'],
    },
    {
      h: 'A ladder of risk',
      p: ['InvestSmart describes investments as steps, from lower risk to higher risk [1]. Higher steps may pay more over time. They can also fall further.'],
      list: [
        '**Lower:** fixed deposits and money market funds.',
        '**Middle:** bonds and sukuk funds, then balanced funds that mix shares and bonds.',
        '**Higher:** share funds and individual company shares.',
        '**Highest:** futures, options and other products where small moves become big wins or losses.',
      ],
      after: ['The Securities Commission reminds investors that no investment is completely free of risk [2]. So “high return, no risk” does not exist on any step.'],
    },
    {
      h: 'What can go wrong',
      list: [
        '**Market risk:** everything falls together, even good companies.',
        '**Company risk:** one business does badly.',
        '**Currency risk:** your foreign investment rises, but the ringgit moves against you.',
        '**Borrowing risk:** you invest with a loan. If the value drops, you still owe the full loan.',
        '**You risk:** you get scared and sell at the worst moment.',
      ],
      after: ['The first four appear in InvestSmart’s guide to unit trust risks [3]. The last one is ours, and it may be the most common.'],
    },
    {
      h: 'The sum nobody shows you',
      p: ['If RM1,000 falls 50%, you have RM500. To get back to RM1,000 you now need a gain of 100%, not 50%. Big losses are hard to climb out of. That is why “how much could I lose?” comes first.'],
      table: {
        head: ['If it falls', 'RM1,000 becomes', 'Gain needed to recover'],
        rows: [['10%', 'RM900', '11%'], ['20%', 'RM800', '25%'], ['30%', 'RM700', '43%'], ['50%', 'RM500', '100%']],
        note: 'Our own sums.',
      },
    },
    {
      h: 'Are you ready? Five honest questions',
      list: [
        '**Cushion:** do you have some emergency money you can reach today?',
        '**Debt:** have you cleared anything that charges high interest?',
        '**Time:** can this money stay put for at least five years?',
        '**Sleep:** if it fell 20% next month, could you leave it alone?',
        '**Understanding:** can you explain what you are buying in two sentences?',
      ],
      after: ['Five times yes? You can start learning with a small amount. Any no is useful too. It tells you what to work on first.'],
    },
    {
      h: 'Words you will meet',
      list: [
        '**Unit trust:** many people’s money, pooled together and invested by a fund manager for a fee.',
        '**ETF:** a fund that usually follows an index and is bought and sold on the stock exchange like a share [4].',
        '**Share:** a small piece of one company.',
        '**Cooling-off:** first-time unit trust investors can change their mind within six business days and get a refund, under conditions [5].',
      ],
    },
  ],
  examples: [
    {
      title: 'Same fund, two reactions',
      lines: [
        'Sara and Wei Ming each invest RM1,000.',
        'The market drops 30%. Both now see RM700.',
        'Sara sells. The RM300 loss is now real.',
        'Wei Ming does not need the money for years and waits. It might recover. It might not, or it might take a long time.',
        'The real difference was made before they invested: only one of them could afford to wait.',
      ],
      note: 'Not real people or a real fund. Waiting does not guarantee recovery.',
    },
  ],
  mistakes: [
    ['“Young people should take maximum risk.”', 'You have more time, which helps. But if you need the money for next semester, time is exactly what you do not have.'],
    ['“It went up last year, so it will go up again.”', 'Past results show what happened. They do not promise what will.'],
    ['“I’ll borrow to invest. The return covers the interest.”', 'The interest is certain. The return is not.'],
    ['“A famous person bought it.”', 'They may be paid, or their name may be used without permission. Check the product and the licence, not the face.'],
  ],
  tips: [
    'Learn with an amount that would annoy you to lose, not one that would hurt.',
    'Read the product highlights sheet. Look for fees, risks and how to take money out.',
    'Check that the company is licensed on the Securities Commission’s website before you transfer anything.',
    'Write down why you bought something. Read it again when the price drops.',
    'Look less often. Daily checking makes normal movement feel like an emergency.',
  ],
  takeaways: [
    'Ask what you can lose before you ask what you can earn.',
    'Cushion first, expensive debt second, investing third.',
    'Money you need within a few years should not depend on the market.',
    'Nobody can offer a high return with no risk.',
  ],
  faqs: [
    { q: 'How much do I need to start?', a: 'Some products accept small amounts. The better question is whether you already have a cushion and can leave the money alone.' },
    { q: 'Is crypto investing?', a: 'It can fall very fast, and some people lose everything. If you are curious, check first whether the platform is registered with the Securities Commission, and never use money you need.' },
    { q: 'What if I picked the wrong unit trust?', a: 'A first-time investor may have a cooling-off right. FMOS says it lasts six business days [5], so act quickly and ask for the conditions.' },
  ],
  limits: ['There is no official test that says you are ready to invest. The five questions are our own checklist, and so is the five-year guide. InvestSmart’s risk ladder article is from 2020.'],
  refs: [R.isMatch, R.scMeter, R.isRisks, R.bursaEtf, R.fmosInv],
} satisfies Article
