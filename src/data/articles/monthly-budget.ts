import type { Article } from './types'
import { R } from './refs'

export default {
  intro: [
    'You have paid the deposit, carried the mattress up three floors and posted the room tour. Week one is fun. Then you discover that dishwashing liquid costs money. So does rice. Who knew? Here is what an ordinary month looks like once you are on your own.',
  ],
  why: [
    'Most first budgets fail for the same reason. They include rent and food, and forget everything else. If you know the forgotten bits in advance, week four does not have to be instant noodles.',
  ],
  sections: [
    {
      h: 'What a month costs, by city',
      p: ['Belanjawanku is a guide from Universiti Malaya’s Social Wellbeing Research Centre, made with EPF. It estimates a reasonable monthly budget for different people and cities [1].'],
      table: {
        head: ['Single person, no car', 'Estimate a month'],
        rows: [
          ['Klang Valley', 'RM1,970'], ['George Town', 'RM1,860'], ['Johor Bahru', 'RM1,790'], ['Ipoh', 'RM1,740'],
          ['Kuching and Kota Kinabalu', 'RM1,730'], ['Kota Bharu', 'RM1,610'], ['Alor Setar', 'RM1,600'],
        ],
        note: 'From the 2024/2025 guide [1]. It describes working adults who live alone, not students.',
      },
      after: ['Students often spend less: shared rooms, hostel rates and campus food all help. Use these numbers as a warning light, not a target.'],
    },
    {
      h: 'Where it goes',
      p: ['For the Klang Valley, the same guide splits the RM1,970 like this [1].'],
      table: {
        head: ['Part of the month', 'Estimate'],
        rows: [
          ['Food', 'RM660'], ['Room', 'RM400'], ['Social life', 'RM180'], ['Savings', 'RM150'], ['Public transport', 'RM140'],
          ['Extras you choose', 'RM130'], ['Utilities', 'RM100'], ['Personal care', 'RM90'], ['Small surprises and yearly costs', 'RM90'], ['Healthcare', 'RM30'],
        ],
      },
      after: ['Notice what comes first. Food, not rent, is the biggest line. It is also the one you can change most quickly.'],
    },
    {
      h: 'The list people forget',
      list: [
        '**Laundry:** two loads a week at a self-service shop adds up.',
        '**Household things:** detergent, toilet paper, light bulbs, bin bags.',
        '**Drinking water:** a filter, bottles or a refill machine.',
        '**Going home:** bus, train or flight tickets, especially before festive seasons.',
        '**Health:** a clinic visit, medicine, new glasses.',
        '**Once a year:** course fees, renewals, birthdays, Raya, Chinese New Year or Deepavali.',
      ],
    },
    {
      h: 'Build your budget in four steps',
      list: [
        '**Start from money in:** only count what you are sure of. A part-time shift that may be cancelled is a bonus.',
        '**Take out fixed costs:** rent, phone, transport pass, loan payments.',
        '**Divide the rest by weeks:** a weekly food and fun amount is easier to follow than a monthly one.',
        '**Leave a gap:** keep about 5% to 10% unplanned. Something always happens.',
      ],
    },
    {
      h: 'Cheaper without being miserable',
      list: [
        '**Cook the boring meals:** breakfast and one other meal a day. Keep eating out for friends.',
        '**Share the big packs:** rice, oil and detergent cost less per person between housemates.',
        '**Live near one thing you need daily:** campus, work or a station. Cheap rent far away can be eaten up by transport.',
        '**Ask for student prices:** transport, software, cinemas and gyms.',
        '**Agree on house rules early:** who pays which bill, by what date, and what happens with the air conditioner.',
      ],
    },
    {
      h: 'When it does not add up',
      p: ['If money in is less than money out, tricks will not fix it. You need to change something big: a cheaper room, a housemate, fewer trips, or more income. Your university’s student affairs or financial aid office may offer food aid, fee plans or an emergency fund. Ask before you skip meals.'],
    },
  ],
  examples: [
    {
      title: 'Hana’s month in a shared house near campus',
      lines: [
        'Room, including Wi-Fi: RM420',
        'Food, mostly cooking: RM480',
        'Transport: RM80',
        'Phone and water or electricity share: RM85',
        'Laundry, toiletries and household: RM75',
        'Fun: RM100',
        'Going home and yearly costs, set aside: RM60',
        'Savings: RM50',
        'Total: RM1,350',
      ],
      note: 'Hana is not a real person, and the amounts are our own illustration. Prices differ a lot between areas.',
    },
  ],
  mistakes: [
    ['“Cheap rent means cheap living.”', 'Saving RM100 on rent but spending RM150 more on transport is a loss, plus two hours a day.'],
    ['“I’ll save whatever is left.”', 'There is rarely anything left. Move a small amount on day one.'],
    ['“My budget failed, so budgets don’t work.”', 'The first one is a guess. The second one is better, because now you have real numbers.'],
    ['“Hostel students don’t need a budget.”', 'The rent may be fixed, but food, transport and fun are still yours to manage.'],
  ],
  tips: [
    'Track one normal month before you decide anything.',
    'Do one big grocery trip with a list, and eat first.',
    'Keep RM50 as a “week four” envelope.',
    'Look at your last three trips home. Save for the next one now.',
    'Talk about money with housemates before it becomes an argument.',
  ],
  takeaways: [
    'Food, not rent, can be your biggest cost.',
    'Plan for the forgotten things: laundry, travel home, yearly costs.',
    'Weekly limits are easier than monthly ones.',
    'If the numbers do not fit, change something big and ask for help early.',
  ],
  faqs: [
    { q: 'How much should a student spend on food?', a: 'There is no official student figure that we could find. Belanjawanku uses RM660 for a working adult in the Klang Valley [1]. Cooking often brings it well below that.' },
    { q: 'Should I follow 50/30/20?', a: 'It is a rough guide for incomes that cover the basics. If rent and food take 75%, you have not failed. Save what you can, even RM20.' },
    { q: 'What about the deposit and furniture?', a: 'Those are one-off costs. Our guide on renting a first room adds them up.' },
  ],
  limits: ['Belanjawanku’s prices were collected up to October 2024. Overall prices were 1.9% higher in November 2026 than a year earlier [2], so expect to pay a bit more now. Students with low incomes may also qualify for help listed on the government’s MyGOV pages [3].'],
  refs: [R.belan, R.cpi, R.mygovSch],
} satisfies Article
