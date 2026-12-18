import type { Story } from './types'

/** Short sample story for engine tests. Fictional and illustrative amounts. */
export const AINAS_MONTH: Story = {
  id: 'ainas-month',
  title: 'Aina’s Month',
  character: { name: 'Aina', detail: 'Year 2, living in a shared room near campus, RM600 monthly allowance' },
  start: { node: 'payday', cash: 600, savings: 150, commitments: 0 },
  nodes: {
    payday: {
      id: 'payday', day: 1, theme: 'allowance', title: 'Allowance day', art: 'phone-notification',
      text: 'RM600 just landed. Rent and food will take most of it. What’s the first move?',
      choices: [
        { id: 'save-first', label: 'Move RM60 to savings straight away', effects: { savings: 60 }, feedback: 'Paying yourself first makes saving automatic, not leftover.', next: 'mamak' },
        { id: 'see-later', label: 'Keep it all and see what’s left at the end', effects: {}, feedback: 'Without a plan, “what’s left” is often nothing.', next: 'mamak' },
      ],
    },
    mamak: {
      id: 'mamak', day: 9, theme: 'social', title: 'Birthday weekend', art: 'mamak-night',
      text: 'Three invites this weekend: dinner, movie, café. Your group chat is buzzing.',
      choices: [
        { id: 'all-in', label: 'Say yes to everything', effects: { cash: -100, stress: 1 }, feedback: 'Fun weekend, but RM100 is a big slice of a RM600 month.', next: 'concert' },
        { id: 'pick-one', label: 'Go to the dinner, suggest a picnic instead of the café', effects: { cash: -55 }, feedback: 'You still showed up, for about half the cost.', next: 'concert' },
      ],
    },
    concert: {
      id: 'concert', day: 14, theme: 'instalments', title: 'Concert drop', art: 'ticket-queue',
      text: 'Your favourite artist: RM480, or “RM80 × 6 months”.',
      choices: [
        { id: 'bnpl', label: 'Take the instalments', effects: { commitment: 80, flag: 'bought-on-bnpl', stress: 1 }, feedback: 'RM80 now leaves your money every month for six months.', next: 'laptop' },
        { id: 'skip', label: 'Skip this tour and save for the next one', effects: { savings: 40 }, feedback: 'No monthly payments, and your savings keep growing.', next: 'laptop' },
      ],
    },
    laptop: {
      id: 'laptop', day: 20, theme: 'unexpected', title: 'Charger dies', art: 'laptop-dead',
      text: 'Your laptop charger dies three days before a deadline. A replacement is RM90.',
      choices: [
        { id: 'use-savings', label: 'Pay from savings', effects: { savings: -90, cash: -90 }, feedback: 'This is exactly what an emergency fund is for.', next: 'parcel' },
        { id: 'bnpl-charger', label: 'Use BNPL for the charger too', effects: { commitment: 30, stress: 1 }, feedback: 'Another small instalment joins the list.', next: 'parcel', requires: 'bought-on-bnpl' },
        { id: 'borrow', label: 'Borrow from a housemate', effects: { cash: 0, stress: 1, flag: 'owes-friend' }, feedback: 'Solved for now, but you owe a friend RM90.', next: 'parcel' },
      ],
    },
    parcel: {
      id: 'parcel', day: 24, theme: 'scams', title: 'Parcel SMS', art: 'parcel-sms',
      text: '“Your parcel is held. Pay RM4.50 within 2 hours: [link]”. You ARE expecting a parcel…',
      choices: [
        { id: 'check-app', label: 'Ignore the link, check the courier’s official app', effects: {}, feedback: 'Checking through a channel you trust beats any urgent link.', next: 'end' },
        { id: 'pay-link', label: 'It’s only RM4.50, pay through the link', effects: { cash: -4.5, stress: 2, flag: 'phished' }, feedback: 'Fake payment pages can steal card details. If you think you’ve lost money, call 997.', next: 'end' },
      ],
    },
    end: {
      id: 'end', day: 31, theme: 'saving', title: 'End of the month', art: 'calendar',
      text: 'The month is over. Here’s where Aina landed.',
      choices: [],
      ending: { title: 'Month decoded', summary: 'Every choice moved money somewhere: into savings, into commitments, or out for good. Next month starts from here.' },
    },
  },
}
