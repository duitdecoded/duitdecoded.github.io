import type { Story } from './types'

/** Aina is fictional and every amount is illustrative. Edit with README.md open, then run `npm test`. */
export const AINAS_MONTH: Story = {
  id: 'ainas-month-2',
  title: 'Aina’s Month',
  character: { name: 'Aina', detail: 'Year 2, renting a room near campus' },
  monthly: { allowance: 800, rent: 280 },
  start: { node: 'payday', cash: 800, savings: 150, commitments: 0 },
  nodes: {
    payday: {
      id: 'payday', day: 1, theme: 'allowance', title: 'Allowance day',
      text: 'RM800 just landed. Rent is RM280 and it’s due today. That leaves RM520 for the whole month. What’s your first move?',
      choices: [
        { id: 'save-first', label: 'Pay rent, then move RM80 to savings', effects: { cash: -280, savings: 80, flag: 'saved-first' }, feedback: 'Saving first means it happens before the month gets busy. You have RM80 less to play with, and a bigger cushion.', next: 'food' },
        { id: 'see-later', label: 'Pay rent and see what’s left at the end', effects: { cash: -280 }, feedback: 'You keep more room to move now. The catch: whatever is left at the end depends on every decision in between.', next: 'food' },
        { id: 'treat', label: 'Pay rent and get the RM70 skincare set', effects: { cash: -350, stress: -1 }, feedback: 'It feels good, and treating yourself is allowed. It also means RM450 has to cover the next 30 days.', next: 'food' },
      ],
    },
    food: {
      id: 'food', day: 4, theme: 'everyday', title: 'The food question',
      text: 'Your fridge shelf is empty. How do you want to eat for the next few weeks?',
      choices: [
        { id: 'cook', label: 'Groceries and cooking with housemates: RM120', effects: { cash: -120, flag: 'cooks' }, feedback: 'The cheapest route, but it costs time and planning. Nasi goreng becomes your signature dish.', next: 'invite' },
        { id: 'mix', label: 'Mix of cooking and campus café: RM170', effects: { cash: -170 }, feedback: 'A middle path. You pay RM50 more for some easier evenings.', next: 'invite' },
        { id: 'delivery', label: 'Mostly delivery, it’s a busy month: RM230', effects: { cash: -230, stress: -1 }, feedback: 'You buy back time in assignment season. Delivery fees are part of that price.', next: 'invite' },
      ],
    },
    invite: {
      id: 'invite', day: 8, theme: 'social', title: '“Come lah, everyone’s going”',
      text: 'It’s Mei’s birthday weekend: dinner on Friday, a movie on Saturday, a café on Sunday. The group chat is buzzing.',
      choices: [
        { id: 'all-in', label: 'Say yes to all three: RM100', effects: { cash: -100, stress: -1, flag: 'all-in' }, feedback: 'Great photos, better memories. RM100 is also about a fifth of what you had after rent.', next: 'shift' },
        { id: 'dinner', label: 'Just the birthday dinner: RM45', effects: { cash: -45 }, feedback: 'You were there for the part that mattered to Mei. Nobody asked about Saturday.', next: 'shift' },
        { id: 'potluck', label: 'Suggest a potluck at your place: RM20', effects: { cash: -20 }, feedback: 'Half the group was quietly relieved. You did have to clean the kitchen.', next: 'shift' },
      ],
    },
    shift: {
      id: 'shift', day: 11, theme: 'allowance', title: 'A paid shift',
      text: 'A campus event needs crew this Saturday: RM120 for the day. You also have a quiz on Monday.',
      choices: [
        { id: 'work', label: 'Take the shift: +RM120', effects: { cash: 120, stress: 1, flag: 'worked' }, feedback: 'RM120 in, one tired Sunday of revision. Extra income has a cost too: your time and energy.', next: 'concert' },
        { id: 'study', label: 'Rest and revise', effects: { stress: -1 }, feedback: 'No extra money, but a calmer Monday. Your studies are an investment as well.', next: 'concert' },
      ],
    },
    concert: {
      id: 'concert', day: 14, theme: 'instalments', title: 'Concert drop',
      text: 'Your favourite artist is coming to KL. Good seats are RM480, or “only RM80 × 6 months”. The countdown says 07:59.',
      choices: [
        { id: 'bnpl', label: 'Take RM80 × 6 instalments', effects: { commitment: 80, stress: -1, flag: 'bnpl' }, feedback: 'You’re going! Nothing leaves your account today. From next month, RM80 does, for six months.', next: 'concert-extras' },
        { id: 'cheap-seat', label: 'Get a RM180 upper-tier seat', effects: { cash: -180, stress: -1, flag: 'cheap-seat' }, feedback: 'You’re going, just further from the stage. It’s fully paid, with nothing to remember next month.', next: 'concert-extras' },
        { id: 'skip', label: 'Skip this tour, start a concert fund with RM30', effects: { savings: 30, flag: 'skipped' }, feedback: 'It stings a little today. The fund means the next tour could be a yes without instalments.', next: 'fomo' },
        { id: 'pass', label: 'Close the tab', effects: { flag: 'skipped' }, feedback: 'The countdown hits zero. Life goes on. So does your balance.', next: 'fomo' },
      ],
    },
    'concert-extras': {
      id: 'concert-extras', day: 15, theme: 'social', title: 'The ticket was just the start',
      text: 'The group is planning matching shirts, a lightstick and a shared ride. Your share would be RM90.',
      choices: [
        { id: 'all-extras', label: 'In for everything: RM90', effects: { cash: -90, stress: -1 }, feedback: 'The full experience. The real cost of the concert is now the ticket plus RM90.', next: 'charger' },
        { id: 'ride-only', label: 'Share the ride only: RM25', effects: { cash: -25 }, feedback: 'You split what you need and skip what you don’t. Your old black T-shirt works perfectly.', next: 'charger' },
        { id: 'sort-later', label: 'Say you’ll sort yourself out', effects: {}, feedback: 'No cost today. You’ll take the train, so check the last departure time.', next: 'charger' },
      ],
    },
    fomo: {
      id: 'fomo', day: 15, theme: 'social', title: 'Everyone’s stories',
      text: 'Your whole feed is people posting their tickets. You feel a bit left out.',
      choices: [
        { id: 'watch-party', label: 'Plan a RM15 watch party with the others who skipped', effects: { cash: -15, stress: -1 }, feedback: 'Six people turn up. It turns out you weren’t the only one.', next: 'charger' },
        { id: 'mute', label: 'Mute the stories for a few days', effects: {}, feedback: 'Quiet helps. Stories show the ticket, never the instalment plan.', next: 'charger' },
        { id: 'comfort', label: 'Comfort shopping: RM60', effects: { cash: -60 }, feedback: 'It lifts your mood for an evening. Worth noticing: the spending came from a feeling, not a need.', next: 'charger' },
      ],
    },
    charger: {
      id: 'charger', day: 18, theme: 'unexpected', title: 'Your laptop charger dies',
      text: 'It happens three days before a deadline, of course. A safe replacement is RM90.',
      choices: [
        { id: 'use-savings', label: 'Pay from savings', effects: { savings: -90, cash: -90, flag: 'used-buffer' }, feedback: 'This is what a buffer is for. Your savings drop, and your week carries on.', next: 'sale' },
        { id: 'use-cash', label: 'Pay from this month’s money', effects: { cash: -90 }, feedback: 'Solved, and savings stay whole. The last two weeks just got tighter.', next: 'sale' },
        { id: 'bnpl-charger', label: 'Split it: RM30 × 3', effects: { commitment: 30, stress: 1 }, requires: 'bnpl', feedback: 'It’s easy because the app is already set up. Now two plans start next month: RM110 in total.', next: 'sale' },
        { id: 'borrow', label: 'Borrow RM90 from a housemate', effects: { owes: 90, stress: 1, flag: 'borrowed' }, feedback: 'A kind housemate and a working laptop. Agreeing when you’ll pay it back keeps it friendly.', next: 'sale' },
      ],
    },
    sale: {
      id: 'sale', day: 20, theme: 'social', title: 'Flash sale: ends tonight',
      text: 'The shoes you’ve been eyeing are “60% off” at RM139. The banner says 3 pairs left.',
      choices: [
        { id: 'buy', label: 'Buy them: RM139', effects: { cash: -139, stress: -1, flag: 'shoes' }, feedback: 'You wanted them and they fit. RM139 is still RM139, whatever the original price said.', next: 'parcel' },
        { id: 'wait', label: 'Leave them in the cart for 24 hours', effects: { flag: 'waited' }, feedback: 'The next day the sale has been “extended”. You feel surprisingly fine either way.', next: 'parcel' },
        { id: 'close', label: 'Unsubscribe from the sale emails', effects: { flag: 'waited' }, feedback: 'Fewer countdowns in your inbox means fewer decisions made in a hurry.', next: 'parcel' },
      ],
    },
    parcel: {
      id: 'parcel', day: 23, theme: 'scams', title: 'A parcel SMS',
      text: '“Your parcel is on hold. Pay RM4.50 within 2 hours: [link]”. You might be expecting something…',
      choices: [
        { id: 'check-app', label: 'Ignore the link and check the courier’s own app', effects: { flag: 'checked' }, feedback: 'No parcel on hold. Opening the official app yourself beats any urgent link.', next: 'last-week' },
        { id: 'pay-link', label: 'It’s only RM4.50. Open the link and pay', effects: { loss: 60, stress: 2, flag: 'phished' }, feedback: 'The page was fake and it kept your card details. An hour later there’s a charge you never made.', next: 'after-scam' },
      ],
    },
    'after-scam': {
      id: 'after-scam', day: 23, theme: 'scams', title: 'A charge you didn’t make',
      text: 'Your stomach drops. Someone is using your card details. What do you do first?',
      choices: [
        { id: 'call', label: 'Call the bank and the 997 scam line right now', effects: { stress: -1, flag: 'reported' }, feedback: 'The card is blocked, so it stops there. Getting money back is never certain, but acting quickly gives you the best chance.', next: 'last-week' },
        { id: 'embarrassed', label: 'Feel embarrassed and deal with it tomorrow', effects: { loss: 60, stress: 1 }, feedback: 'Another charge goes through overnight. Scams catch all kinds of people. There’s no shame in reporting one fast.', next: 'last-week' },
      ],
    },
    'last-week': {
      id: 'last-week', day: 26, theme: 'everyday', title: 'The longest week',
      text: 'Allowance is five days away and you still need to eat and get to class. How do you get through it?',
      choices: [
        { id: 'usual', label: 'Carry on as usual: RM70', effects: { cash: -70 }, feedback: 'You had enough to keep things normal. That’s what leaving room earlier in the month buys you.', next: 'last-day' },
        { id: 'cook-together', label: 'Cook together with housemates: RM30', effects: { cash: -30 }, feedback: 'Shared groceries go a long way. Tuesday’s curry was genuinely good.', next: 'last-day' },
        { id: 'dip', label: 'Take RM40 from savings for food', effects: { savings: -40, cash: -40, flag: 'dipped' }, feedback: 'Eating well matters more than a savings number. You can rebuild it next month.', next: 'last-day' },
        { id: 'advance', label: 'Ask family for RM100 early', effects: { cash: 60, owes: 100, flag: 'advance' }, feedback: 'Asking for help is okay. You spend RM40 on food and keep RM60. Next month’s allowance will arrive RM100 lighter.', next: 'last-day' },
      ],
    },
    'last-day': {
      id: 'last-day', day: 30, theme: 'saving', title: 'The last day',
      text: 'You made it. Before the next allowance lands, there’s one more decision about what’s left.',
      choices: [
        { id: 'save-50', label: 'Move RM50 to savings', effects: { savings: 50 }, feedback: 'Leftover money tends to disappear. Giving it a job keeps it.', next: 'end' },
        { id: 'repay', label: 'Pay your housemate back RM90', effects: { cash: -90, owes: -90 }, requires: 'borrowed', feedback: 'Debt cleared, friendship intact. Next month starts lighter.', next: 'end' },
        { id: 'roll-over', label: 'Leave it as it is and start fresh tomorrow', effects: {}, feedback: 'Whatever is there rolls into next month as a small head start.', next: 'end' },
      ],
    },
    end: { id: 'end', day: 31, theme: 'saving', title: 'Month decoded', text: 'The month is over.', choices: [], ending: true },
  },
  endings: [
    { id: 'builder', title: 'The Cushion Universe', summary: 'Aina ends the month with more savings than she started with, and no monthly payments waiting.', reflect: 'Some things were given up to get here. Were they worth it to you?' },
    { id: 'long-tail', title: 'The Long-Tail Universe', summary: 'This month looked fine because the biggest cost hasn’t arrived yet. The instalments start next month and stay for a while.', reflect: 'Would the ticket feel the same if you pictured all six payments today?' },
    { id: 'tight', title: 'The Tight Finish Universe', summary: 'Aina got through it, with very little left or some money to pay back. Next month starts with less room.', reflect: 'It’s often a few medium choices, not one big one. Which would you replay?' },
    { id: 'full-life', title: 'The Full Calendar Universe', summary: 'A busy, social month. Aina used some of her cushion to have it, and nothing is owed.', reflect: 'Spending on people you love can be a good choice. Is it one you could repeat every month?' },
    { id: 'steady', title: 'The Steady Universe', summary: 'No drama, no big debt. The savings are about where they started and next month looks normal.', reflect: 'Steady is underrated. What small change would move it towards a goal?' },
  ],
  endingFor: s => {
    if (s.commitments > 0) return 'long-tail'
    if (s.owes > 0 || s.cash + s.savings < 100) return 'tight'
    if (s.savings >= 230) return 'builder'
    if (s.savings < 150) return 'full-life'
    return 'steady'
  },
}
