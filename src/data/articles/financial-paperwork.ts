import type { Article } from './types'
import { apa } from './sources'

export default {
  intro: [
    'Somewhere in your room there is a plastic folder. In it: a birth certificate, a warranty for a blender you no longer own, and a letter you were “definitely going to read”. Congratulations. You have a filing system. Let’s make it slightly better.',
  ],
  why: [
    'Adult life runs on documents. You need them at the worst moments: when you are ill, underpaid, moving out or being taxed. Finding one in two minutes instead of two days is a real superpower.',
  ],
  sections: [
    {
      h: 'The starter kit',
      table: {
        head: ['Folder', 'What goes in', 'Why you will want it'],
        rows: [
          ['**Me**', 'MyKad copy, birth certificate, passport, exam results', 'Jobs, banks, scholarships'],
          ['**Work**', 'Offer letter, contract, payslips, EA form', 'Loans, tax, pay disputes'],
          ['**Money**', 'Bank statements, PTPTN or loan agreements', 'Proof of what you owe and paid'],
          ['**Tax**', 'Tax number, receipts, filed returns', 'Claiming reliefs, answering LHDN'],
          ['**Home**', 'Tenancy agreement, deposit receipt, room photos', 'Getting your deposit back'],
          ['**Protection**', 'Insurance policy, medical card, nominations', 'When something goes wrong'],
        ],
      },
    },
    {
      h: 'How to read a payslip',
      p: ['A payslip should show more than one number. Employers must record the details of your wages for each pay period: rates, overtime, allowances, deductions and the balance paid to you [@payslip].',
        'Check three things: your hours or basic pay, each deduction, and whether the final figure matches your bank. Then save the file. Banks may ask for recent payslips when you apply for a loan, and it is always on the day your old company’s system is down.'],
    },
    {
      h: 'How long should you keep things?',
      table: {
        head: ['Document', 'Keep for'],
        rows: [
          ['Tax records and receipts', '7 years [@records]'],
          ['Birth certificate, degree, citizenship papers', 'Forever'],
          ['Contracts and tenancy agreements', 'While they run, plus several years'],
          ['Insurance policy', 'While it is active, and until claims are finished'],
          ['Loan settlement letter', 'Forever. It proves that you finished'],
          ['ATM slips', 'Until you have checked the statement'],
        ],
        note: 'The 7 years is LHDN’s rule. The others are our practical suggestions.',
      },
    },
    {
      h: 'The form almost nobody fills in',
      p: ['If you have EPF savings, you can name who receives them if you die. This is called a **nomination**. Without one, your family may need court documents before they can get the money, which can take months [@nominee].',
        'You can do it in the KWSP i-Akaun app from age 18, using a face scan. It takes effect after two days. For non-Muslims, the person you name receives the money. For Muslims, that person is a **wasi**, who must share it out under faraid. Marriage does not update it for you [@nominate].',
        'It is a strange thing to do at 21. It is also five minutes of real kindness.'],
    },
    {
      h: 'Before you sign anything',
      list: [
        '**1. Find the three big things:** how much, how long, and how to get out.',
        '**2. Look for blanks:** never sign empty spaces.',
        '**3. Circle words you don’t know:** and ask. “Jointly liable” is a big one.',
        '**4. Compare with what you were told:** the paper wins, not the salesperson.',
        '**5. Get your own copy:** signed by both sides.',
      ],
    },
    {
      h: 'Set it up in 30 minutes',
      list: [
        '**Scan** everything with your phone, in good light.',
        '**Name** files so that you can search for them: “2027-01 payslip CafeABC”.',
        '**Store** them in one cloud folder with a strong password and two-step login.',
        '**Keep originals** in one waterproof folder at home.',
        '**Shred or cut up** anything with your MyKad number before you throw it away.',
      ],
    },
  ],
  examples: [
    {
      title: 'Two housemates, one missing deposit',
      lines: [
        'The landlord says the room was damaged and keeps RM900.',
        'Azlan remembers that it was fine. Azlan has no photos, and the receipt is “somewhere”.',
        'Hui Min has the agreement, the transfer receipt and 14 dated photos from day one.',
        'Hui Min sends them in one email.',
        'One of these conversations is much shorter.',
      ],
      note: 'Not real people. Documents do not guarantee that you win. They make it much harder to ignore you.',
    },
  ],
  mistakes: [
    ['“It’s all in my email somewhere.”', 'Until you lose the student account after graduation. Move important files now.'],
    ['“I clicked ‘I agree’, but I didn’t sign.”', 'Clicking can count as agreeing. Save a copy of the terms.'],
    ['“My parents keep all my documents.”', 'Lovely. Ask them where, and take your own scans.'],
  ],
  tips: [
    'Put one date in your calendar each year: “paperwork day”.',
    'Before you leave a job, download every payslip.',
    'Lost your MyKad? Apply for a new one immediately. The fee is RM110 the first time and RM310 the second [@jpn].',
    'Never send document photos to someone who contacted you first.',
  ],
  takeaways: [
    'Six folders: me, work, money, tax, home and protection.',
    'Keep tax records for 7 years.',
    'If you have EPF, make a nomination. It takes a few minutes.',
  ],
  faqs: [
    { q: 'Are digital copies enough?', a: 'Often, but not always. Some offices want the original or a certified copy. Keep originals of anything that is hard to replace.' },
    { q: 'Do I need a will as a student?', a: 'If you own very little, it is not urgent. An EPF nomination and an insurance nominee are a good start.' },
    { q: 'What is an EA form?', a: 'A yearly summary of your pay and deductions from your employer. You use it to fill in your tax return.' },
  ],
  limits: ['EPF’s own nomination page did not open when we checked, so those steps come from two news guides that explain it. Confirm them in the KWSP app.'],
  refs: apa('payslip', 'records', 'nominee', 'nominate', 'jpn'),
} satisfies Article
