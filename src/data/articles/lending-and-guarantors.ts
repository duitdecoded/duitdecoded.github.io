import type { Article } from './types'
import { R } from './refs'

export default {
  intro: [
    '“Bro, can lend me RM200? I’ll pay you back Friday.” You have heard this before. Three years later it may become: “Just sign here as guarantor. It’s only a formality.” Both are favours. One of them can follow you for nine years.',
  ],
  why: [
    'Money between people you love is hard, because saying no feels like saying “I don’t care”. But unclear money often damages the friendship more than a kind no. And a signature on a bank form is never only a formality.',
  ],
  sections: [
    {
      h: 'Before you lend, ask yourself',
      list: [
        '**Would I be okay if it never came back?** If not, the amount is too big.',
        '**Do I need it before then?** Your rent does not accept promises.',
        '**Is this a one-time thing?** A third request usually needs a talk, not a transfer.',
        '**Is it really my friend?** Call before you send. Hacked accounts ask for money too.',
      ],
    },
    {
      h: 'How to lend well',
      list: [
        '**Agree on a date and an amount:** “RM200, back on 28 February, or RM50 a week.”',
        '**Write it down:** a friendly message is enough to remind you both.',
        '**Use a transfer, not cash:** then there is a record.',
        '**Never lend your account or card:** letting others move money through your account is a different and serious problem.',
        '**Do not charge interest:** lending money as a business needs a licence.',
      ],
    },
    {
      h: 'How to say no and stay friends',
      p: ['You do not need an excuse. Short and warm works best.'],
      list: [
        '**The honest no:** “I can’t lend money right now, but I want to help. Shall we look at your budget together?”',
        '**The smaller yes:** “I can’t do RM500. I can give you RM50, and you don’t have to pay it back.”',
        '**The rule:** “I don’t lend money to friends, because I want to keep them.”',
      ],
      after: ['If someone stops being your friend because of a no, it was an expensive friendship.'],
    },
    {
      h: 'What a guarantor promises',
      p: ['When you sign as a **guarantor**, you tell the lender: “If they don’t pay, I will.” You do not get the car, the house or the degree. You only get the risk.',
        'The Star has reported on people who fell into debt because the friend or relative they guaranteed stopped paying [1].'],
    },
    {
      h: 'Your rights as a social guarantor',
      p: ['Bank Negara has rules for **social guarantors**: people who guarantee, without profit, a loan for study, a car for personal use, or a home to live in. Banks must follow these [2].'],
      list: [
        '**Before signing:** the borrower must tell you in writing about their other loans. The bank must explain your rights and duties in writing.',
        '**Five working days to think:** you get this time after you confirm that you are willing, and before you sign the contract.',
        '**During the loan:** you should receive a statement at least once a year, plus late reminders.',
        '**If they stop paying:** the bank must first try everything to recover the money from the borrower. If that is still unsuccessful a year after it began legal action, it can take you to court.',
        '**Leaving:** you can apply to be replaced, if a new guarantor agrees to take over.',
      ],
      after: ['These rules do not cover loans for business use, or cases where the guarantor is the borrower’s spouse [2].'],
    },
    {
      h: 'Can a guarantor go bankrupt?',
      p: ['Social guarantors are protected from bankruptcy action, as iMoney explains. The lender can still use other ways to recover the debt through the courts [3]. If you guarantee a business loan, you do not have the same protection. So find out which type it is before anything else.'],
    },
  ],
  examples: [
    {
      title: 'The favour that lasts nine years',
      lines: [
        'Irfan signs as guarantor for a cousin’s RM40,000 car loan.',
        'After three years, the cousin loses a job and stops paying. About RM25,000 is still owed.',
        'The bank repossesses and sells the car for RM17,000.',
        'The remaining debt is about RM8,000, plus costs.',
        'If the cousin cannot pay, the bank may come to Irfan, who never drove the car.',
      ],
      note: 'Not real people. Amounts are rounded, and the steps are simplified.',
    },
  ],
  mistakes: [
    ['“A guarantor is just a reference.”', 'A reference says you are a nice person. A guarantor pays.'],
    ['“I can remove my name whenever I want.”', 'Under Bank Negara’s rules, a new guarantor has to agree to take over first [2].'],
    ['“Family will never let me down.”', 'Most people plan to pay. Illness, a lost job or a divorce can happen to good people.'],
    ['“Asking for it in writing is rude.”', 'It protects both of you from remembering it differently.'],
  ],
  tips: [
    'Choose a yearly amount you can give away. When it is used up, the answer is no.',
    'Help with something other than cash: a meal, a job lead, a lift.',
    'Ask the borrower to show you the loan offer before you agree to anything.',
    'If you are a guarantor, ask for the yearly statement and read it.',
    'Already in trouble because of a guarantee? Contact the bank early, and ask AKPK for advice.',
  ],
  takeaways: [
    'Lend only what you could afford to lose.',
    'A date, an amount and a transfer protect the friendship.',
    'A guarantor pays when the borrower does not.',
    'You have five working days to think before you sign as a social guarantor.',
  ],
  faqs: [
    { q: 'My friend has not paid me back. What do I do?', a: 'Ask once, kindly, with a date: “Can you do RM50 by Friday?” Offer instalments. If it still does not come, decide whether to let it go, and do not lend again.' },
    { q: 'My parents want me to guarantee their loan. Can I refuse?', a: 'Yes. You can also ask to see everything first, and talk it through with the bank without them in the room.' },
    { q: 'Does being a guarantor affect my own loans?', a: 'It can. A bank may ask about your guarantees when you apply for credit, so mention them.' },
  ],
  limits: ['iMoney’s article on bankruptcy is several years old, and we did not find a newer plain-language official page. This is general information. If you are asked to sign, or to pay, get advice about your own case.'],
  refs: [R.guarStar, R.bnmGuar, R.guarImoney],
} satisfies Article
