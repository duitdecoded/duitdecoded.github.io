import type { PersonalityId } from './questions'

export interface Personality {
  id: PersonalityId
  name: string
  /** One sentence for the share card. Keep it under 80 characters so it fits two lines. */
  short: string
  intro: string
  strengths: string[]
  habits: string[]
  suggestions: string[]
  goal: { title: string; text: string }
  next: { text: string; label: string; to: string }
}

/** Order used for the score bars. All sums in the goals are plain 12-month arithmetic: no interest or returns assumed. */
export const ORDER: PersonalityId[] = ['planner', 'treat', 'saver', 'social']

export const PERSONALITIES: Record<PersonalityId, Personality> = {
  planner: {
    id: 'planner', name: 'The Planner',
    short: 'Organised, intentional, and happiest when every ringgit has a job.',
    intro: 'You like knowing where every ringgit is going, ideally before it goes. There is probably a spreadsheet. There may be a second one called “final final”.',
    strengths: [
      'You decide before the money moves, so fewer things catch you off guard.',
      'You handle the unexciting stuff early: savings, bills, due dates.',
      'You can say “not this month” and still enjoy your week.',
    ],
    habits: [
      'Forgetting to plan for fun, which makes a good plan harder to keep.',
      'Re-checking numbers that were already fine yesterday.',
      'Seeing one unplanned spend as a ruined month. It’s one line in the month.',
    ],
    suggestions: [
      'Give fun its own line in your budget, then spend it without guilt.',
      'Pick one check-in day a week and leave the numbers alone in between.',
      'Keep a small “life happens” amount so surprises don’t break the plan.',
    ],
    goal: { title: 'Build a starter emergency fund', text: 'Choose an amount that would cover one surprise, like a repair or a last-minute trip home. For example, RM40 a month is RM480 by the end of December 2027.' },
    next: { text: 'Turn that number into a monthly amount with a finish date.', label: 'Open Goal Getter', to: '/goals' },
  },
  treat: {
    id: 'treat', name: 'The Treat Yourself',
    short: 'Here for the good things. A short pause before checkout keeps them coming.',
    intro: 'You know how to enjoy what you earn, and life is more fun because of it. Your cart, however, has never met a countdown timer it didn’t believe.',
    strengths: [
      'You know what makes you happy, and that is useful information for a budget.',
      'You enjoy what you buy instead of feeling bad about all of it.',
      'You’re quick to decide, which is great once you have a limit in mind.',
    ],
    habits: [
      'Buying in the moment, then working out the month afterwards.',
      'Letting a discount choose for you. 80% off still costs the other 20%.',
      'Small treats that are easy to miss until you add them up.',
    ],
    suggestions: [
      'Set a monthly treat amount and make it fully yours to enjoy.',
      'Wait 24 hours on anything that isn’t essential. If you still want it, decide then.',
      'Take shopping apps off your home screen, or mute their sale alerts.',
    ],
    goal: { title: 'Save up for one big treat and pay for it in full', text: 'Pick one thing you’d really love in 2027 and save for it first. For example, RM50 a month for 10 months is RM500, with no instalments following you around.' },
    next: { text: 'Got something in your cart now? See what it does to your month first.', label: 'Run a Money Reality Check', to: '/reality-check' },
  },
  saver: {
    id: 'saver', name: 'The Last-Minute Saver',
    short: 'Great intentions, legendary comebacks. Small and regular is your next level.',
    intro: 'You really do mean to save. It just tends to start on the 24th, with a lot of energy and very few ringgit. The intention is there, and that is the hard part to teach.',
    strengths: [
      'You care about getting it right, and you keep coming back to try again.',
      'You’re resourceful. You can stretch the last RM30 like a professional.',
      'You face what’s waiting, even if it takes until the end of the month.',
    ],
    habits: [
      'Saving whatever is left, when there isn’t always anything left.',
      'Making a big plan on day 1 that is hard to keep up by day 9.',
      'Leaving decisions to Future You, who is also quite busy.',
    ],
    suggestions: [
      'Save on the day money arrives, even if it’s RM10. Then spend the rest.',
      'Go smaller. An amount you barely notice is easier to repeat.',
      'Set one phone reminder for due dates and free trials, a few days early.',
    ],
    goal: { title: 'Save something every single month of 2027', text: 'Aim for twelve small wins in a row. For example, RM20 on every allowance day is RM240 by the end of December 2027. Missed a month? Carry on with the next one.' },
    next: { text: 'Start with five small deposits. That’s the whole challenge.', label: 'Try the Emergency Fund Starter', to: '/challenges#emergency-starter' },
  },
  social: {
    id: 'social', name: 'The Social Spender',
    short: 'Your best memories have people in them. Save a seat for your own goals too.',
    intro: 'For you, money is mostly a way to spend time with people. You’re the reason the plan made it out of the group chat. Your e-wallet knows everyone’s birthday.',
    strengths: [
      'You spend on people and memories, and you know why that matters to you.',
      'You have a support system, and you’re part of everyone else’s.',
      'You’re good at organising people, which includes organising cheaper plans.',
    ],
    habits: [
      'Saying yes before checking what it costs.',
      'Putting your own goals last because someone else’s birthday came first.',
      'Covering the bill and forgetting to ask for it back.',
    ],
    suggestions: [
      'Set a monthly amount for plans with friends and decide your yeses from there.',
      'Be the one who suggests the place. Potlucks and mamak nights count.',
      'Send the split-bill request the same night, while everyone remembers the satay.',
    ],
    goal: { title: 'Run a “people fund” and a “me fund”', text: 'Give friends and your own goal separate amounts in 2027. For example, RM60 a month for plans and RM30 a month for you, which is RM360 for your own goal by the end of December 2027.' },
    next: { text: 'Try one week of outings, snacks and fun with a set limit.', label: 'Take the RM50 Challenge', to: '/challenges#rm50' },
  },
}
