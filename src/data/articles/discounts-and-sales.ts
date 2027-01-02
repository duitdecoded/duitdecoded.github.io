import type { Article } from './types'
import { R } from './refs'

export default {
  intro: [
    'It is 11.58pm on a double-date sale. Two minutes left. You came for a RM25 phone case. There are now four things in the cart, because free shipping starts at RM60. You saved RM8 on shipping and spent RM47 more. Who won?',
  ],
  why: [
    'Sales are not bad. Buying something you need for less is smart. But a sale is designed by people whose job is to make you buy now, and buy more. Once you can see the design, you can enjoy the discount without paying for the drama.',
  ],
  sections: [
    {
      h: 'Six ways an offer pushes you',
      list: [
        '**The crossed-out price:** “RM199, now RM79”. The first number makes the second look tiny, even if nobody ever paid RM199.',
        '**The countdown:** less time to think means fewer questions.',
        '**“Only 2 left”:** it might be true. It also makes you afraid to miss out.',
        '**Free shipping over RM60:** you add things you did not want, to avoid a small fee you did not like.',
        '**Buy 2, get 1 free:** good for toothpaste. Less good for a third hoodie.',
        '**Coins, spins and vouchers:** opening the app becomes a habit, and a voucher that expires tonight feels like money you will lose.',
      ],
    },
    {
      h: 'The only sums you need',
      list: [
        '**What will I really pay?** Price, shipping, fees and add-ons together.',
        '**What is the price per unit?** Divide by grams, millilitres or pieces.',
        '**What is the cost per use?** RM120 shoes worn 200 times cost 60 sen a wear. A RM40 shirt worn twice costs RM20 a wear.',
        '**Would I buy it at this price without a sale?** If not, the discount is the product.',
      ],
    },
    {
      h: 'What Malaysian rules say',
      p: ['Physical shops and online sellers cannot say just anything about a price. The ministry in charge, KPDN, has explained the rules for cheap sales after changes in 2019 [1].'],
      list: [
        '**Both prices must be shown:** the normal price and the sale price.',
        '**The normal price should be real:** it is based on the latest normal price before the sale.',
        '**Adverts must give the dates** of the sale, and there should be enough stock.',
        '**No fixed minimum discount:** a “sale” can be quite small. So check the amount.',
      ],
      after: ['The Consumer Protection Act also makes it an offence to mislead people about a price, and covers **bait advertising**: promoting a price without intending to supply a reasonable amount at that price [2]. False price indications are covered in the Trade Descriptions Act 2011 too [3].'],
    },
    {
      h: 'Before you press “Place order”',
      list: [
        '**Empty the extras:** remove everything you added for shipping or vouchers. Look at the total again.',
        '**Compare it:** check one other shop, and last month’s price if the app or a tracker shows it.',
        '**Wait one night:** if it is for tonight only, ask why you did not want it yesterday.',
        '**Check the seller:** reviews with photos, return rules, and official payment inside the platform.',
        '**Pay with money you have:** a discount that turns into late fees is not a discount.',
      ],
    },
    {
      h: 'Use the sale before it uses you',
      p: ['Keep a list on your phone all year: things you really need, with their normal prices. When a sale arrives, open your list before you open the app. If the thing is on it and the price is lower, buy it happily. If you have nothing on the list, you have saved 100%.'],
    },
    {
      h: 'Something looks wrong?',
      p: ['Take screenshots of the price, the date and the advert. Ask the seller first. If that goes nowhere, you can complain to KPDN through e-Aduan [4].'],
    },
  ],
  examples: [
    {
      title: 'The free shipping trap',
      lines: [
        'The phone case you wanted: RM25',
        'Shipping: RM8',
        'You would have paid: RM33',
        'You add socks, a cable and a keychain to reach RM72.',
        'Shipping: free. You “saved” RM8 and paid RM39 more.',
      ],
      note: 'An illustration. If you needed the socks and the cable anyway, it is a fair deal.',
    },
  ],
  mistakes: [
    ['“I saved RM120!”', 'You spent RM79. You only save if you were going to buy it anyway.'],
    ['“The bigger pack is always cheaper.”', 'Often, not always. Check the price per 100g, and whether you will finish it.'],
    ['“The voucher will be wasted.”', 'It was never money. Not using it costs you nothing.'],
    ['“If it’s on sale, I can’t return it.”', 'It depends on the shop’s policy for a change of mind. For faulty goods, a sale does not remove your rights under consumer law.'],
  ],
  tips: [
    'Turn off shopping notifications. Keep the delivery ones.',
    'Remove saved cards, so that buying takes an extra minute.',
    'Unfollow three accounts that always make you want things.',
    'Set a sale budget before the sale starts, and move that amount to your wallet.',
    'Shop with a friend who will ask, “Do you need that?”',
  ],
  takeaways: [
    'A discount is only a saving on something you needed.',
    'Countdowns and minimum spends are there to hurry you and grow your cart.',
    'Compare the price per unit and per use.',
    'In Malaysia, misleading prices are against the law, and you can complain.',
  ],
  faqs: [
    { q: 'Are double-date sales worth it?', a: 'They can be. Check prices two or three weeks before, so that you know a real drop when you see one.' },
    { q: 'Is the crossed-out price always fake?', a: 'No. Many are real. You just cannot tell from the number alone, so compare it with another shop.' },
    { q: 'I bought something silly. Now what?', a: 'Check the return window today. If it is too late, sell it, and keep the lesson. Everyone owns at least one.' },
  ],
  limits: ['KPDN’s guide compares the older rules with the 2019 changes. We could not open the full regulations themselves. How they apply to each online voucher or flash deal can be unclear, so ask KPDN about a specific case.'],
  refs: [R.saleGuide, R.cpa, R.tda, R.eaduan],
} satisfies Article
