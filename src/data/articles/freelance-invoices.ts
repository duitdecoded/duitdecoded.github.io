import type { Article } from './types'
import { apa } from './sources'

export default {
  intro: [
    'The client loved your design. “Amazing!! 🔥” That was five weeks ago. You have now sent three messages, each one more cheerful than you feel. Here is the sad truth of freelancing: fire emojis do not pay for dinner. Invoices do.',
  ],
  why: [
    'Most late payments are not evil. The client forgot, or the accounts person never got a proper invoice. A simple system fixes most of it, and protects you when it really is the other kind.',
  ],
  sections: [
    {
      h: 'From “hi” to paid',
      list: [
        '**1. Quote:** what you will do, for how much, by when.',
        '**2. Agreement:** the client says yes in writing. A message counts as a record.',
        '**3. Deposit:** money before work. Many freelancers ask for 30% to 50%.',
        '**4. Work and approval:** send a preview, and count the revisions.',
        '**5. Invoice:** the same day you finish.',
        '**6. Payment, then final files:** in that order.',
      ],
    },
    {
      h: 'What to put in a quote',
      list: [
        '**Scope:** “3 posters, A3, JPG and PDF”. Not “some posters”.',
        '**Revisions:** “2 rounds included, RM40 each after that”.',
        '**Dates:** when you need their content, and when they get yours.',
        '**Payment terms:** deposit, final payment date and method.',
        '**Cancelling:** what happens to the deposit.',
      ],
      after: ['Nobody enjoys writing this part. Everybody enjoys having written it.'],
    },
    {
      h: 'A proper invoice',
      table: {
        head: ['Part', 'Example'],
        rows: [
          ['Invoice number and date', 'INV-007, 4 March 2027'],
          ['You and the client', 'Names, and business number if you have one'],
          ['What it is for', '3 posters for Faculty Night'],
          ['Amounts', 'RM450, less RM180 deposit'],
          ['Balance and due date', 'RM270 by 11 March 2027'],
          ['How to pay', 'DuitNow ID or bank account, and the reference INV-007'],
        ],
      },
      after: ['Write a real date. “ASAP” and “soon” are not dates. They are hopes.'],
    },
    {
      h: 'Do you need an e-Invoice?',
      p: ['Probably not, if you are small. Since 1 September 2026, businesses with yearly sales below RM3 million do not have to issue e-Invoices through the tax office’s system [@einvoice]. A normal PDF is fine.',
        'You do need to keep records. LHDN says to keep them for seven years [@records].'],
    },
    {
      h: 'A new law on your side',
      p: ['The Gig Workers Act 2025 came into force on 31 March 2026 [@force]. If you are covered and your agreement says nothing about when you get paid, the client must pay within seven days of the work being finished. Unfair deductions are not allowed either [@gig].',
        'Whether **your** kind of work is covered depends on the Act’s definitions and its list of jobs. Check with the Ministry of Human Resources. And still write your own terms.'],
    },
    {
      h: 'They still have not paid',
      list: [
        '**1. One day late:** “Hi! A reminder that INV-007 was due yesterday. Here is the PDF again 🙂”',
        '**2. One week late:** call. Ask, “Is there a problem with the invoice?” Agree on a date.',
        '**3. Two weeks late:** a formal message. State the amount, the history and a final date. Stop any other work.',
        '**4. After the final date:** consider a small claim.',
      ],
      after: ['The **small claims procedure** in the Magistrates’ Court is for claims below RM5,000. You fill in Form 198 and pay a RM20 fee, and nobody needs a lawyer. It is for individuals, including sole proprietors. A company cannot start one, but it can be sued in one [@claims]. Your quote, messages and invoice are your evidence.'],
    },
  ],
  examples: [
    {
      title: 'Lina’s RM450 poster job',
      lines: [
        'Price: RM450',
        'Deposit, 40%: RM180',
        'Printing and fonts that Lina paid for: RM60',
        'If the client vanishes after the work, Lina still has: RM120',
        'Without a deposit, Lina would have: −RM60',
      ],
      note: 'Not a real person. A deposit does not stop bad clients. It decides who carries the risk. And a client who refuses any deposit has told you something useful.',
    },
  ],
  mistakes: [
    ['“Asking for a deposit looks unprofessional.”', 'Wedding photographers do it. Contractors do it. You can too.'],
    ['“I’ll send the files first, to be nice.”', 'You have just given away your only reason for them to reply.'],
    ['“No contract, no case.”', 'Messages can show an agreement. A clear quote is simply much easier to prove.'],
  ],
  tips: [
    'Send previews with a watermark, and final files after payment.',
    'Use a separate account for freelance money.',
    'For big jobs, split the payment: start, middle, end.',
    'Check that the money is in your **own** app. A screenshot of a transfer is not money.',
  ],
  takeaways: [
    'Quote in writing, take a deposit, and invoice the same day.',
    'Put a real due date on every invoice.',
    'Below RM5,000, you can use the small claims procedure without a lawyer.',
  ],
  faqs: [
    { q: 'Can I invoice without registering a business?', a: 'An invoice is just a request for payment. But if you are doing business regularly, you usually need to register. Our freelancing guide covers SSM and tax.' },
    { q: 'Can I charge a late fee?', a: 'Put it in the quote before the work starts. Adding one later invites an argument.' },
    { q: 'The client is overseas. What changes?', a: 'Agree on the currency and who pays the transfer fee. Ask for a bigger deposit, because a small claims case will not help much.' },
  ],
  limits: ['We read summaries of the Gig Workers Act, not every regulation made under it. Coverage for some freelance jobs was not clear to us.', 'Court fees and forms can change. Ask the court registry first.'],
  refs: apa('einvoice', 'claims', 'records', 'gig', 'force'),
} satisfies Article
