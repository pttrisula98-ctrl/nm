// Auto category guides.
// Each guide: { id, title, summary, category, minutes, updated, sections: [{ heading, paragraphs: [] }], faq: [{ q, a }] }

export const AUTO_GUIDES = [
  {
    id: "auto-diminished-value",
    title: "Diminished value: why a repaired car can still lose money after a crash",
    summary: "Even a perfect repair can lower a car's market value. Learn what diminished value means, when you can claim it, and how to document the loss.",
    category: "auto",
    minutes: 8,
    updated: "2025-02-12",
    sections: [
      {
        heading: "What diminished value means",
        paragraphs: [
          "Diminished value is the drop in a vehicle's market value after it has been damaged and properly repaired. A car with a repaired frame, a replaced door, or a history of structural damage often sells for less than an identical car with a clean record. The repair may look perfect, but buyers and dealers still discount the price because of the accident history.",
          "Consider a car worth 25,000 dollars before a collision. After a professional repair, the car is worth 19,000 dollars on the market, even though the repair cost was paid by the insurer. The 6,000 dollar difference is diminished value. Repair costs and diminished value are separate losses, and many owners only learn about the second one when they try to sell or trade in the car."
        ]
      },
      {
        heading: "When you can claim it",
        paragraphs: [
          "Whether you can recover diminished value depends on who caused the accident and what kind of claim you make. If another driver was at fault, you can usually make a third-party claim against that driver's liability insurer. In many places, that insurer must consider diminished value as part of the damages. Rules vary by state and country, and some places do not allow it for certain vehicles, so check your local consumer office.",
          "If you make a first-party claim under your own collision coverage, your insurer normally pays for the repair but not diminished value. Some policies offer a diminished value endorsement, but it is not common. Read your policy before you assume it is included."
        ]
      },
      {
        heading: "How to document the loss",
        paragraphs: [
          "The strongest claims rely on evidence. Keep the pre-accident photos, the purchase price, and any records that show the car's condition before the crash. Ask the body shop for an itemized repair invoice and a list of every panel replaced or refinished. A detailed invoice helps an appraiser see how much structural work was involved.",
          "Get a written valuation from a qualified appraiser who specializes in post-accident value loss. Ask for a report that compares sales of similar vehicles, adjusts for mileage and options, and explains the method. Some services use recognized valuation tools, and some insurers accept their results. A written report is much stronger than a verbal estimate."
        ]
      },
      {
        heading: "Negotiating the claim",
        paragraphs: [
          "Expect the insurer to dispute the amount. A common response is that the car was 'fully restored' and the loss is zero. Reply calmly with your appraisal and the comparable sales. If the insurer rejects the claim, ask for the reasons in writing, and ask what data they used.",
          "If you cannot agree, you may be able to file a small claims case or use a formal dispute process. Before you do, check the deadline. Many claims must be filed within a set number of years after the accident, and that deadline can be shorter than you expect."
        ]
      },
      {
        heading: "Mistakes that weaken the claim",
        paragraphs: [
          "Selling or trading in the car before the claim is resolved is the most common mistake. Once the car is gone, the amount of value loss is much harder to prove. Another mistake is accepting a quick settlement that says it covers 'all damages' without reading the release. Once you sign, you usually cannot ask for more later.",
          "Finally, do not assume your own insurer will handle diminished value. If the other driver is at fault, the claim may belong with their insurer, and your agent should help you understand the path."
        ]
      }
    ],
    faq: [
      { q: "Does every accident create diminished value?", a: "No. Minor cosmetic damage repaired completely may cause little or no loss. Vehicle age, mileage, and repair history all affect the result." },
      { q: "Can I claim it on a leased car?", a: "Often the leasing company handles the vehicle claim, and the rules are different. Ask the lessor and your insurer how they handle value loss on leased vehicles." },
      { q: "Is diminished value the same as the repair cost?", a: "No. The repair cost is the money to fix the damage. Diminished value is the lower resale price after the repair." },
      { q: "Do I need a lawyer?", a: "Not always. Many people resolve claims with an appraisal and a clear written request. For a large loss or a dispute, a consumer attorney or local consumer office can explain your options." }
    ]
  },
  {
    id: "auto-rideshare-gap",
    title: "Rideshare and delivery driving: the coverage gap between your app and your personal policy",
    summary: "Personal auto policies often exclude paid driving. Learn how app periods work, where coverage gaps appear, and what endorsements can close them.",
    category: "auto",
    minutes: 8,
    updated: "2025-02-19",
    sections: [
      {
        heading: "Why personal auto insurance is not enough",
        paragraphs: [
          "A standard personal auto policy is priced for private use. Many policies exclude vehicles used for hire or for carrying passengers for compensation. Some exclude food or package delivery as well. If you drive for a rideshare or delivery app and have an accident, your personal insurer may deny the claim or cancel the policy at renewal.",
          "The app's insurance is not a replacement for your own policy. It is designed around specific periods of activity, and it often has deductibles and limits that differ from personal coverage. Many drivers only learn this after a crash."
        ]
      },
      {
        heading: "Understanding the app periods",
        paragraphs: [
          "Rideshare companies commonly describe three periods. Period one is when the app is on but you have not accepted a trip. Liability coverage in this period may be lower, and physical damage coverage may not apply. Period two is when you accept a request and are driving to the pickup. Period three is when the passenger is in the car. Each period can have different limits and deductibles.",
          "The exact numbers vary by company, region, and time. Read the current policy summary published by the app, and save a copy. Policies change, and a summary from last year may not be accurate today."
        ]
      },
      {
        heading: "Example of a coverage gap",
        paragraphs: [
          "Imagine you are waiting in period one, with the app on and no trip accepted. A car runs a red light and hits your vehicle, causing 8,000 dollars in damage. Your personal policy may not respond because the car was being used for hire. The app's coverage for period one may have limited physical damage protection or none at all. You may have to pay for repairs yourself and then pursue the other driver's insurer.",
          "This is why a gap can exist even when both policies seem to cover you. The gap is in the time between the two policies, and the cost can be high."
        ]
      },
      {
        heading: "Endorsements and alternatives",
        paragraphs: [
          "Some insurers offer a rideshare or delivery endorsement that adds coverage for app driving to your personal policy. The endorsement usually costs less than a separate commercial policy, but it does not cover every situation. Ask what it covers in each period, whether it includes physical damage, and whether it applies to delivery as well as passengers.",
          "Drivers who work full time may consider a commercial auto policy. It is often more expensive, but it may be the only option that fits a high-mileage schedule. Compare quotes and read the exclusions before you choose."
        ]
      },
      {
        heading: "Records that help after a claim",
        paragraphs: [
          "Keep a log of your work hours, trip screenshots, and the app's status when an incident happens. Save dash camera footage if you have it, and take photos at the scene. Tell the app and your insurer as soon as possible, because many policies require prompt notice. Missing the notice deadline can hurt an otherwise valid claim."
        ]
      }
    ],
    faq: [
      { q: "Do I need to tell my personal insurer I drive for an app?", a: "Yes. Failing to disclose business use can cause a denied claim or cancellation. Tell your insurer before you start, even if you only drive occasionally." },
      { q: "Does delivery driving need different coverage?", a: "It can. Some endorsements cover passengers but not deliveries, or the reverse. Check the wording for both activities." },
      { q: "Is the app's insurance enough by itself?", a: "It depends on the period and the situation. It usually leaves gaps for your own vehicle damage and for some periods. Review the policy summary and compare it with your personal coverage." },
      { q: "What if I drive for several apps at once?", a: "Multiple apps can create overlapping periods and different rules. Ask the insurer how they treat multi-app driving, and keep records of which app was active at the time of a crash." }
    ]
  },
  {
    id: "auto-total-loss-valuation",
    title: "How insurers value a totaled car, and how to challenge a low offer",
    summary: "A total loss offer is based on comparable vehicles and adjustments you can check. Learn the steps the adjuster uses and how to build a stronger counteroffer.",
    category: "auto",
    minutes: 8,
    updated: "2025-02-26",
    sections: [
      {
        heading: "When a car is declared a total loss",
        paragraphs: [
          "A vehicle is usually declared a total loss when the repair cost plus the salvage value is higher than its actual cash value. Some states use a percentage threshold instead, so the same damage may be a total loss in one place and repairable in another. The insurer will then offer a payout based on the car's value just before the accident, minus your deductible.",
          "The offer is not the final word. It is a starting point built from a valuation report, and you have the right to question it. Many owners accept the first number because they need a car quickly. A few hours of checking can change the outcome."
        ]
      },
      {
        heading: "How the valuation is built",
        paragraphs: [
          "Most valuations start with comparable vehicles: cars of the same make, model, year, and trim, sold recently within a set distance. The adjuster then adjusts the base price for mileage, options, condition, and local market data. Taxes and registration fees are sometimes added, depending on your state.",
          "For example, suppose the report starts with comparables at 18,500 dollars. It subtracts 900 dollars for higher mileage and 400 dollars for a worn interior, then adds 350 dollars for a tow package. The resulting value is 17,550 dollars before tax. Each adjustment should be shown clearly. If any line is missing or unexplained, ask for the detail."
        ]
      },
      {
        heading: "Checking the comparables",
        paragraphs: [
          "Ask for the full list of comparable vehicles, including dealer name, price, mileage, trim, and date. Check that each one truly matches your car. A comparable with a different engine, drive system, or trim level is not a fair match. A sold price from a distant city may also be a poor fit if your local market is different.",
          "Look for your own evidence. Keep receipts for upgrades, new tires, a recent battery, or major service. Take clear photos of the interior and exterior before the loss if you have them. Those records can justify higher adjustments for options and condition."
        ]
      },
      {
        heading: "Making a counteroffer",
        paragraphs: [
          "Write a short counteroffer with your own comparables. Include at least three vehicles that are closer to your car's features, and explain each difference in plain language. Ask the insurer to review the adjustments line by line. Send the message by email so you have a written record of the dates and amounts.",
          "If the insurer will not move, you can request an appraisal or a formal dispute process if your policy allows it. Some states also have insurance department complaint channels. Keep the car in storage and do not sign the release until you are satisfied, because signing usually ends the claim."
        ]
      },
      {
        heading: "Payments, loans, and leftover debt",
        paragraphs: [
          "If you owe money on the car, the insurer usually pays the lender first. If the payout is lower than the loan balance, you may still owe the difference. This is where gap coverage matters. Check whether you have it, and ask the lender for a payoff letter so the numbers match the insurer's payment.",
          "Also ask who handles the salvage. In some cases you can keep the car by agreeing to a lower settlement, and the car is then issued a salvage or rebuilt title. That affects its future value and insurance, so think carefully before you choose it."
        ]
      }
    ],
    faq: [
      { q: "Can I keep my totaled car?", a: "In many places you can, but the insurer deducts its salvage value from your payout and the title is branded. Check your state's rules and ask how the title will be marked." },
      { q: "How long should I wait for the offer?", a: "Insurers have time limits set by state rules, but they vary. Ask for the expected timeline in writing, and keep records of every call and email." },
      { q: "Do I need a rental car while the claim is open?", a: "It depends on your rental coverage. Some policies end rental reimbursement when the insurer makes a settlement offer, so ask early." },
      { q: "Will a dispute raise my premium?", a: "A total loss claim can affect future rates in some cases, but disputing an offer is a normal right. Ask your agent how your claim history may be reported." }
    ]
  },
  {
    id: "auto-rental-reimbursement",
    title: "Rental car reimbursement: daily limits, timing, and the gap after a settlement",
    summary: "Rental coverage sounds simple, but daily caps and end dates decide what you actually get. Learn how to use it without paying the difference yourself.",
    category: "auto",
    minutes: 7,
    updated: "2025-03-05",
    sections: [
      {
        heading: "Two different ways insurers pay for a rental",
        paragraphs: [
          "Rental coverage usually comes in two forms. Rental reimbursement is an add-on that pays a set amount per day, up to a maximum number of days or a total dollar cap. Transportation expenses are often included in the liability or collision part of a claim and pay for a reasonable substitute vehicle when your car is damaged by another driver's fault. The rules differ, so do not assume one applies because you have the other.",
          "A common add-on might pay 40 dollars per day for up to 30 days, or up to 1,200 dollars in total. If you rent a car for 50 dollars per day, the 10 dollar daily difference comes out of your pocket. Over 30 days, that gap is 300 dollars."
        ]
      },
      {
        heading: "When the clock starts and stops",
        paragraphs: [
          "Most policies start the rental clock when the car is damaged, and the coverage usually continues until the insurer makes a settlement offer or pays the total loss value. Some policies stop the rental payment a few days after the offer, even if you have not yet received the money. Other policies allow a few extra days to find a replacement vehicle.",
          "This timing is the main source of disputes. If the insurer makes an offer and you disagree, keep the rental and ask the adjuster in writing how many days remain under your policy. Do not assume the rental will be paid until the claim is closed."
        ]
      },
      {
        heading: "Choosing a rental that the insurer will pay for",
        paragraphs: [
          "Pick a car class that is similar to your own vehicle. A full-size SUV rental for a compact sedan may be treated as an upgrade, and the insurer may pay only the comparable rate. Ask the adjuster for the approved vehicle class before you sign the rental agreement, and get the approval in writing or by email.",
          "Keep the rental receipts and daily invoices. Many insurers want to see the rate, the taxes, and any fees. Optional extras such as a prepaid fuel plan, a satellite radio, or a loss damage waiver are often not reimbursed unless the policy says so."
        ]
      },
      {
        heading: "Checking your own policy",
        paragraphs: [
          "Look at the declarations page for a line such as rental reimbursement or transportation expense. Note the daily amount, the maximum days or total cap, and whether it applies to collision, comprehensive, or both. If you do not have this add-on, ask whether the insurer can add it. It is often inexpensive, but it usually must be bought before a loss.",
          "If another driver caused the accident, you may be able to ask that driver's liability insurer to pay for a reasonable rental. This claim can cover your loss of use even if your own policy has a low limit. Keep records of the other insurer's claim number and adjuster name."
        ]
      },
      {
        heading: "A short checklist",
        paragraphs: [
          "Save the claim number and adjuster name. Ask for the daily cap and end date in writing. Keep every receipt. If the rental runs past the coverage, ask whether an extension is possible while you negotiate the settlement. Finally, return the rental only after you have a plan for the car you need next."
        ]
      }
    ],
    faq: [
      { q: "Does rental coverage pay for a rental if I was at fault?", a: "Usually not under your own policy unless you have a specific add-on that applies. Check your coverage for the exact situation." },
      { q: "Can I rent from any company?", a: "Often yes, but the insurer may have a preferred vendor list. Ask before you book, because using a different company may affect payment." },
      { q: "What if the rental costs more than my daily limit?", a: "You may have to pay the difference. Ask the adjuster whether a higher rate can be approved for your situation, such as a specific vehicle need." },
      { q: "Do I still get a rental after the car is repaired?", a: "Some policies pay for the time needed for repairs, plus a short buffer after the car is ready. Ask for the repair completion date and the buffer in writing." }
    ]
  }
];
