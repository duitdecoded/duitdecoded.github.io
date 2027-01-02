import type { Article } from './types'
import { apa } from './sources'

export default {
  intro: [
    'Answer ten questions. How old are you? How would you feel if your money dropped 20%? (Terrible. Next.) Then an app builds you a portfolio called something like “Balanced Growth 14”. No suit, no office, no free coffee. So who is actually looking after your money?',
  ],
  why: [
    'Robo-advisors are often the first investment app that students download, because they let you start small. That is useful. It also means many people click “I agree” before they know what they agreed to.',
  ],
  sections: [
    {
      h: 'What it is',
      p: ['A **robo-advisor** is an online service that invests for you, using software to choose and manage a mix of investments. The official Malaysian name is **digital investment management**, or DIM. It is a regulated activity, so a company needs a licence from the Securities Commission [@dim].',
        'There is no robot with a tiny tie. There are rules written by people, a computer following them, and a company that is responsible for both.'],
    },
    {
      h: 'How it works',
      list: [
        '**1. You answer questions:** goal, time, income and how you feel about losing money.',
        '**2. It gives you a risk level:** and suggests a portfolio to match.',
        '**3. You agree and add money:** once, or every month.',
        '**4. It buys a mix:** usually exchange-traded funds or unit trusts.',
        '**5. It rebalances:** if shares grow too big a part, it trims them back.',
      ],
      after: ['The Securities Commission describes the same path: questions, a recommendation, your money, then ongoing monitoring [@dim].'],
    },
    {
      h: 'Who is responsible?',
      p: ['Malaysia set its rules in 2017. The company must understand the logic and risks behind its algorithm, test it, and have people with the right skills. Its board stays accountable [@framework]. “The computer did it” is not an excuse.',
        'That protects you from a badly run company. It does not protect you from a falling market.'],
    },
    {
      h: 'What it costs',
      p: ['There are usually two layers: the platform’s fee, and the fees inside the funds it buys. StashAway, for example, lists 0.8% a year on the first RM150,000, and about 0.2% a year charged by the fund managers. It also has a minimum of RM5 a month, which new customers in their first 6 months and people who add money that month do not pay [@stash].'],
      table: {
        head: ['You have', '0.8% in a year', 'RM5 a month in a year'],
        rows: [['RM500', 'RM4', 'RM60'], ['RM2,000', 'RM16', 'RM60'], ['RM7,500', 'RM60', 'RM60'], ['RM20,000', 'RM160', 'Does not apply']],
        note: 'One company’s published fees, checked on 2 January 2027. Others differ. This is an example, not a recommendation.',
      },
      after: ['See the trap? With a small balance that you forget about, a minimum fee can hurt much more than the percentage.'],
    },
    {
      h: 'Robot or human?',
      table: {
        head: ['', 'Robo-advisor', 'Human adviser', 'Do it yourself'],
        rows: [
          ['Good at', 'Discipline, low starting amount', 'Complicated lives', 'Control'],
          ['Weak at', 'Knowing your whole story', 'Cost, and possible sales pressure', 'Time and emotions'],
          ['You still need', 'Honest answers', 'Good questions', 'A lot of reading'],
        ],
      },
    },
    {
      h: 'What the app does not know',
      p: ['Regulators in the United States warn that automated tools depend on the questions they ask and the assumptions inside them [@tools]. If the app never asks about your credit card debt, it cannot tell you to clear that first. If it never asks about next semester’s fees, it may happily invest them.',
        'So be the human in the process. You know things that it did not ask.'],
    },
  ],
  examples: [
    {
      title: 'Same app, two answers',
      lines: [
        'Nurul says: “I need this money in 8 months for a laptop.”',
        'The app suggests a low-risk mix. It probably should be savings instead.',
        'Nurul goes back and picks “10 years”, because the chart looks more exciting.',
        'The app suggests mostly shares. Three months later, they fall 15%.',
        'Nurul’s RM1,500 is now RM1,275, and the laptop cannot wait.',
      ],
      note: 'Not a real person. The software did its job. It was given the wrong facts.',
    },
  ],
  mistakes: [
    ['“A robot doesn’t make mistakes, so I can’t lose.”', 'It invests in real markets. They fall, and so will your balance.'],
    ['“It’s licensed, so my money is guaranteed.”', 'A licence means supervision. It is not PIDM protection, and not a promise of profit.'],
    ['“AI” means it predicts the market.', 'Most are rules for spreading money and keeping to a plan. Be careful with anyone who promises prediction.'],
  ],
  tips: [
    'Check the company on the Securities Commission’s list. We counted 12 licensed names [@licensed].',
    'Read the fee page before the welcome bonus.',
    'Answer as the real you, on a bad day.',
    'Try withdrawing a small amount early, to see how long it takes.',
  ],
  takeaways: [
    'A robo-advisor is software following rules, run by a licensed company.',
    'Licensed does not mean guaranteed. You can lose money.',
    'With small amounts, check the minimum fee first.',
  ],
  faqs: [
    { q: 'What happens if the company closes?', a: 'Ask where your investments are held. Many use a separate trustee or custodian. Find the answer in the terms before you deposit.' },
    { q: 'How much do I need to start?', a: 'The Securities Commission does not set a limit, but companies may [@dim]. Some start very low. Having an emergency cushion first matters more.' },
    { q: 'Can someone fake a robo-advisor?', a: 'Yes. Scammers copy names and logos. Download the app from the link on the company’s own licensed website, never from a chat.' },
  ],
  limits: ['We read one company’s full fee page. We did not test any app or compare results.', 'The list of licensed companies changes. Check it on the day you sign up.'],
  refs: apa('tools', 'dim', 'framework', 'licensed', 'stash'),
} satisfies Article
