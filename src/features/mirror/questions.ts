/**
 * Money Mirror questions. Edit the words and points here.
 * Every answer gives exactly 3 points: all to one personality, or 2 to one and 1 to another.
 * `note` is shown back to the visitor on their own result page. It never goes on the share card.
 * Prices are illustrative. Run `npm test` after editing: it checks the points and that every result is reachable.
 */
export type PersonalityId = 'planner' | 'treat' | 'saver' | 'social'
export type Points = Partial<Record<PersonalityId, number>>
export interface Option { label: string; points: Points; note: string }
export interface Question { id: string; tag: string; text: string; options: Option[] }

export const QUESTIONS: Question[] = [
  {
    id: 'rm500', tag: 'Money in', text: 'You just received RM500. What’s your first move?',
    options: [
      { label: 'Save a portion immediately.', points: { planner: 3 }, note: 'You moved part of the RM500 to savings before anything else.' },
      { label: 'Pay outstanding commitments first.', points: { saver: 2, planner: 1 }, note: 'You used new money to catch up on what was waiting.' },
      { label: 'Treat yourself because you’ve earned it.', points: { treat: 3 }, note: 'You celebrated the RM500 first. Fair, you earned it.' },
      { label: 'I’ll decide later.', points: { saver: 3 }, note: 'You left the RM500 for Future You to sort out.' },
    ],
  },
  {
    id: 'dinner', tag: 'Dinner plans', text: 'Your friends invite you to a RM90 dinner, but your budget is tight.',
    options: [
      { label: 'Suggest a more affordable place.', points: { social: 2, planner: 1 }, note: 'You kept the dinner and changed the price. Mamak diplomacy.' },
      { label: 'Go anyway because everyone is going.', points: { social: 3 }, note: 'You weren’t missing that dinner, tight budget or not.' },
      { label: 'Skip this one.', points: { saver: 2, planner: 1 }, note: 'You sat one dinner out when money was already tight.' },
      { label: 'Check my budget before deciding.', points: { planner: 2, social: 1 }, note: 'You checked your numbers before replying to the group chat.' },
    ],
  },
  {
    id: 'sale', tag: 'Flash sale', text: 'Your favourite shopping app announces an 80% discount.',
    options: [
      { label: 'Ignore it unless I need something.', points: { planner: 3 }, note: 'An 80% discount walked past and you barely looked up.' },
      { label: 'Browse and probably buy something.', points: { treat: 2, saver: 1 }, note: 'You were “just browsing”. The parcel says otherwise.' },
      { label: 'Add items to my wishlist first.', points: { treat: 2, planner: 1 }, note: 'You gave the sale a waiting room: the wishlist.' },
      { label: 'Buy now before the offer ends.', points: { treat: 3 }, note: 'You saw a countdown timer and answered the call.' },
    ],
  },
  {
    id: 'rm200', tag: 'Surprise money', text: 'You unexpectedly receive RM200.',
    options: [
      { label: 'Add it to savings.', points: { planner: 3 }, note: 'Surprise RM200, and straight to savings it went.' },
      { label: 'Split it between savings and spending.', points: { planner: 2, treat: 1 }, note: 'You split the surprise RM200 so both sides of you were happy.' },
      { label: 'Use it for something I’ve wanted.', points: { treat: 3 }, note: 'You knew exactly what that surprise RM200 was for.' },
      { label: 'Pay off an existing commitment.', points: { saver: 2, planner: 1 }, note: 'You used the surprise RM200 to clear something off your list.' },
    ],
  },
  {
    id: 'subscription', tag: 'Subscriptions', text: 'A free trial you forgot about just charged you RM17.',
    options: [
      { label: 'Keep it. I’ll definitely use it this month.', points: { treat: 2, saver: 1 }, note: 'You kept the forgotten trial, with big plans to use it.' },
      { label: 'Offer to share the plan and split the cost.', points: { social: 3 }, note: 'You turned a forgotten trial into a group plan.' },
      { label: 'Cancel it, then check every other subscription.', points: { planner: 3 }, note: 'One RM17 charge and you audited the whole list.' },
      { label: 'I’ll cancel before the next one. I said that last month too.', points: { saver: 3 }, note: 'You have a date with the cancel button. Next month.' },
    ],
  },
  {
    id: 'laptop', tag: 'Plot twist', text: 'Your laptop dies two days before a deadline. The repair is RM280.',
    options: [
      { label: 'Message the group chat. Someone has a spare, or knows a guy.', points: { social: 3 }, note: 'Laptop down? Your first call was your people.' },
      { label: 'Pay now, then eat very creatively until month-end.', points: { saver: 3 }, note: 'You fixed the laptop first and worked out the food later.' },
      { label: 'Honestly, it might be a sign to upgrade.', points: { treat: 3 }, note: 'Where others saw a repair bill, you saw a new laptop.' },
      { label: 'Use the money I set aside for moments like this.', points: { planner: 3 }, note: 'The laptop died and your emergency money was ready.' },
    ],
  },
  {
    id: 'tracking', tag: 'Budgeting', text: 'How do you usually keep track of your money?',
    options: [
      { label: 'I made a budget on day 1. We lost contact around day 9.', points: { saver: 3 }, note: 'You and your budget had a lovely first week.' },
      { label: 'An app or a spreadsheet. There may be colour coding.', points: { planner: 3 }, note: 'You track your money, possibly in colour.' },
      { label: 'My e-wallet history. It’s mostly split bills.', points: { social: 3 }, note: 'Your e-wallet history doubles as a friendship diary.' },
      { label: 'I check my balance at the counter. If it’s enough, it’s enough.', points: { treat: 2, saver: 1 }, note: 'Your budgeting system is a quick look at the balance.' },
    ],
  },
  {
    id: 'concert', tag: 'Concert drop', text: 'Your favourite artist announces a KL show. The ticket you want is RM399.',
    options: [
      { label: 'Best seats. I’ll work out the rest later.', points: { treat: 3 }, note: 'You picked the best seats first and the maths second.' },
      { label: 'I started saving when the rumours started.', points: { planner: 2, treat: 1 }, note: 'You were saving for the show before it was announced.' },
      { label: 'Group chat first. Who’s going? We’re going.', points: { social: 3 }, note: 'The concert was a group project within minutes.' },
      { label: 'Buy it now, then promise to save extra for three months.', points: { saver: 3 }, note: 'You bought the ticket and made Future You a promise.' },
    ],
  },
  {
    id: 'the-24th', tag: 'Month-end', text: 'It’s the 24th. Your next allowance comes on the 1st. How are things?',
    options: [
      { label: 'Fine, until I remember there were three birthdays.', points: { social: 3 }, note: 'Your month went well, and so did three birthdays.' },
      { label: 'A bit tight, but week one was excellent.', points: { treat: 2, saver: 1 }, note: 'You had a great week one, and week four noticed.' },
      { label: 'On track. I set a weekly amount.', points: { planner: 3 }, note: 'It was the 24th and you were calmly on track.' },
      { label: 'In serious saving mode. It started this morning.', points: { saver: 3 }, note: 'You switched on saving mode on the 24th. It still counts.' },
    ],
  },
  {
    id: 'proud', tag: 'Highlight reel', text: 'Which money moment would make you smile the most?',
    options: [
      { label: 'Reaching a savings target I set myself.', points: { planner: 3 }, note: 'Hitting your own savings target is your kind of thrill.' },
      { label: 'Reaching month-end with money left. A personal record.', points: { saver: 3 }, note: 'Month-end with money left would make your day.' },
      { label: 'Finally holding the thing I’d wanted for months.', points: { treat: 3 }, note: 'You love the moment a long-wanted thing is finally yours.' },
      { label: 'A road trip where all of us squeezed into one car.', points: { social: 3 }, note: 'Your best money memories have other people in them.' },
    ],
  },
]
