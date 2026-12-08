// Home category guides.
// Each guide: { id, title, summary, category, minutes, updated, sections: [{ heading, paragraphs: [] }], faq: [{ q, a }] }

export const HOME_GUIDES = [
  {
    id: "home-roof-acv",
    title: "Roof age and actual cash value: why your home insurance payout may be smaller than expected",
    summary: "An older roof can cut a storm payout under actual cash value. Learn how depreciation works and what to check in your policy before a claim.",
    category: "home",
    minutes: 8,
    updated: "2025-02-10",
    sections: [
      {
        heading: "What actual cash value means for a roof",
        paragraphs: [
          "Many home policies pay for roof damage in one of two ways. Replacement cost pays what it costs to install a new roof of similar kind and quality today, usually after the work is done. Actual cash value, often shortened to ACV, pays the replacement cost minus depreciation. Depreciation is a deduction for age and wear. The older the roof, the bigger the deduction.",
          "Here is a simple example. Suppose a roof costs 12,000 dollars to replace and it is 18 years old. If the roof is expected to last 25 years, it has used 72 percent of its life (18 divided by 25). Depreciation would be 8,640 dollars (12,000 times 0.72). Under an ACV settlement, the insurer would start from 3,360 dollars (12,000 minus 8,640), then subtract your deductible. Under a replacement cost policy, the same claim could pay the full 12,000 dollars minus the deductible once the work is finished.",
          "The numbers in this example are illustrations only. Real depreciation depends on your insurer's method, the material, local climate, and how the roof was maintained. Some insurers use a straight-line schedule, and others use a different table. Read your policy to see which method applies."
        ]
      },
      {
        heading: "Check your policy before you need it",
        paragraphs: [
          "Start with your declarations page. It shows your dwelling limit and sometimes states whether the policy uses replacement cost or ACV for the roof. Then read the loss settlement section of the policy form. Look for words such as 'actual cash value,' 'replacement cost,' and 'holdback.'",
          "Next, look for endorsements. Some insurers attach a roof payment schedule, which sets the payout percentage by roof age and material. A roof that is 10 years old might be paid at 60 percent of the replacement cost, while a roof that is 20 years old might be paid at 30 percent. Endorsements can also limit wind or hail coverage on older roofs, or set a separate percentage deductible for wind and hail. A small line on the declarations page can change your payout a lot.",
          "If you cannot find these details, call your agent and ask in writing: 'Is my roof covered at replacement cost or actual cash value, and is there a roof payment schedule or separate wind and hail deductible?' A written answer helps you if the claim is later disputed."
        ]
      },
      {
        heading: "Holdback: when the rest of the money arrives",
        paragraphs: [
          "Some policies pay the ACV first and hold back the depreciation until the repair is finished. This is often called a holdback. You receive the actual cash value check, then you can claim the remaining amount after you provide proof of the completed repair, such as an invoice or a final inspection. Many policies set a deadline for finishing the work, and the deadline can be short, so ask about it early.",
          "The holdback approach can create a cash gap. If the roofer requires a deposit and the insurer pays only the ACV amount, you may need to cover the difference until the final payment arrives. Plan for this before you sign a contract. Get two or three written estimates so you know the full cost, and ask the insurer to explain in writing what happens when repairs cost more than the ACV amount."
        ]
      },
      {
        heading: "Documents that protect your payout",
        paragraphs: [
          "Insurers need evidence of the roof's age and condition. Keep the original purchase or installation invoice, any permit records from the city or county, and photos taken during routine maintenance. If you have no records, a roofing inspection report can estimate remaining life, although the estimate is not a guarantee.",
          "After a storm, take photos before any temporary repairs, and keep receipts for tarps or emergency work. Most policies require reasonable steps to prevent more damage. Keeping the damaged shingles or a sample can also help an adjuster or a contractor identify the material and its age."
        ]
      },
      {
        heading: "Common mistakes",
        paragraphs: [
          "The most common mistake is assuming the policy pays full replacement cost because the home is insured for a high amount. The dwelling limit is the most the insurer can pay for the whole house, not a promise to pay full price for each part. Another mistake is ignoring a small roof repair. A repair that is not made can later become a bigger claim that the insurer denies as wear and tear or neglect.",
          "A third mistake is signing a contract with a contractor who offers to 'cover your deductible.' In many places this is illegal and can void your coverage. Ask your insurer and your local consumer office about the rules where you live."
        ]
      }
    ],
    faq: [
      { q: "Is actual cash value always worse than replacement cost?", a: "Usually it pays less at first, because depreciation is deducted. The difference matters most for older roofs. Check your policy and ask your insurer to show the calculation in writing." },
      { q: "Can I switch to replacement cost before a storm?", a: "Sometimes. Some insurers offer a roof replacement cost endorsement, but they may require an inspection and may not accept older roofs. Ask before the season starts, because changes often take effect later." },
      { q: "What if the adjuster's estimate is lower than my contractor's?", a: "You can ask the insurer for a re-inspection, submit your contractor's itemized estimate, and request a written explanation of each difference. Many policies also include an appraisal or dispute process." },
      { q: "Do I have to use the insurer's preferred roofer?", a: "In most cases you can choose your own contractor, but some policies have a preferred vendor program with different terms. Read the policy and ask before you sign anything." }
    ]
  },
  {
    id: "home-ordinance-law",
    title: "Ordinance or law coverage: paying to rebuild to today's building code",
    summary: "Rebuilding an older house can require upgrades that standard coverage does not pay for. Here is how ordinance or law coverage works and how to size it.",
    category: "home",
    minutes: 8,
    updated: "2025-02-17",
    sections: [
      {
        heading: "The gap between old and new construction",
        paragraphs: [
          "A standard dwelling policy pays to repair or rebuild your home with materials of similar kind and quality. It does not automatically pay for the extra work a city or county requires when it approves a rebuild. Building codes change over time. If your house was built in 1965 and was partly damaged by fire, the local code may now require upgraded wiring, a different foundation detail, fire-rated walls, or updated insulation. Those requirements are called code upgrades.",
          "Ordinance or law coverage is an add-on that helps pay for these extra costs. Some policies include a small amount by default, and others offer a larger limit as an endorsement. The name varies by insurer, but the idea is the same: it covers the cost of meeting current laws when rebuilding after a covered loss."
        ]
      },
      {
        heading: "A simple sizing example",
        paragraphs: [
          "Suppose your dwelling limit is 300,000 dollars. Your policy includes ordinance or law coverage equal to 10 percent of the dwelling limit, which is 30,000 dollars. After a fire, your rebuild estimate is 280,000 dollars, and the city requires code upgrades that add 45,000 dollars. Your standard coverage pays the 280,000 dollars for like-kind work, and the ordinance coverage can pay up to 30,000 dollars of the extra. That leaves about 15,000 dollars that you may have to pay yourself.",
          "This example is simplified. Real policies may use a fixed amount, a percentage with a cap, or separate limits for demolition, increased cost of construction, and loss of the undamaged part of a building. Some policies also pay the code upgrade cost only when the work is actually done. Read the endorsement for the exact wording."
        ]
      },
      {
        heading: "Three separate coverages to understand",
        paragraphs: [
          "Insurers often split this protection into three parts. Coverage A is the standard dwelling payment for the damaged structure. Coverage B pays for the increased cost to meet codes when rebuilding. Coverage C pays for demolition, which means tearing down the undamaged portion of a building that the code requires you to remove. Some older homes need Coverage C because a partial rebuild must bring the whole structure into compliance.",
          "When you compare policies, check each part separately. A policy with a high dwelling limit may still have a small limit for demolition or code upgrades. A quote that looks cheaper may simply have less protection in these areas."
        ]
      },
      {
        heading: "How to check your home's exposure",
        paragraphs: [
          "Ask a local contractor or architect what a full rebuild would require today. Focus on items that are often expensive to change: electrical panels, plumbing layout, roof framing, energy code requirements, and accessibility rules for entrances. Ask for a written estimate of the code upgrade portion, not just the total rebuild cost.",
          "Also check your local building department's website. Some cities publish a list of common upgrades, and some require a permit for major repairs that triggers a code review. Knowing this in advance helps you decide whether to raise your ordinance limit before a loss happens."
        ]
      },
      {
        heading: "What to do after a loss",
        paragraphs: [
          "Tell the adjuster early that the building department may require code upgrades. Ask the insurer to include code requirements in the estimate, and request a copy of any written notice from the city. Keep copies of the permit application and the approved plans. If the insurer disputes whether a requirement is a code rule or a preference, ask for the specific code section in writing.",
          "Do not start permanent work until you understand how the insurer will pay for code upgrades. Some insurers pay these costs only after the work is completed and inspected, so keep every invoice and inspection report."
        ]
      }
    ],
    faq: [
      { q: "Is ordinance or law coverage required?", a: "Usually it is optional, but a lender may have requirements of its own. Check your mortgage agreement and your policy declarations." },
      { q: "Does it cover upgrades that were never required when my house was built?", a: "It covers requirements that apply when you rebuild after a covered loss. Upgrades you choose for other reasons, such as a kitchen renovation, are normally not included." },
      { q: "How much should I buy?", a: "There is no universal number. Start with a contractor's estimate for code upgrades in your area, then compare it to the limit offered. Older homes often need more." },
      { q: "Does it help if the rebuild is only partial?", a: "It can. Some policies pay for demolition and code work on the undamaged portion when the code requires it. Look for Coverage C or a demolition limit in your policy." }
    ]
  },
  {
    id: "home-vacancy-clause",
    title: "Vacant or unoccupied home: when leaving your house empty changes your coverage",
    summary: "Many policies reduce coverage when a home sits empty for weeks. Learn the common vacancy rules, the risks they target, and how to stay covered during a move or renovation.",
    category: "home",
    minutes: 7,
    updated: "2025-02-24",
    sections: [
      {
        heading: "Vacant is not the same as unoccupied",
        paragraphs: [
          "Insurers use two related terms. A vacant home usually has no personal belongings or furniture, and no one lives there. An unoccupied home may still contain furniture, but the owners are away for a long time. Policy wording differs, so the definitions in your own policy decide what applies. Many forms say a home is vacant when it contains no furnishings, or when the owner's personal property is not regularly kept there.",
          "The concern is risk. An empty house cannot be noticed by a neighbor who sees the lights on, and small problems like a slow leak or a failed heater can grow for weeks before anyone finds them. Insurers therefore may limit coverage for certain losses after a set number of days."
        ]
      },
      {
        heading: "What typically changes",
        paragraphs: [
          "Some policies reduce or exclude specific perils after a vacancy period, which is often set at 30 or 60 days. Common examples include vandalism, glass breakage, theft, and water damage from freezing or plumbing leaks. Fire and some other perils may still be covered, but read the exclusion carefully because the list varies.",
          "For example, imagine a home is empty for 45 days during a job relocation. A pipe bursts in the second month and causes 18,000 dollars of water damage. If the policy has a 30-day vacancy limit and excludes water damage after that point, the insurer may deny the claim even though the damage was sudden. That is why the timing matters as much as the cause."
        ]
      },
      {
        heading: "Planned absences and renovations",
        paragraphs: [
          "If you plan to be away, tell your insurer before you leave. Many insurers can add a vacancy permit or a temporary endorsement that keeps the coverage in place for a set time. The cost is usually small compared with a denied claim. Ask what they need from you, such as a utility schedule, a property check frequency, or a neighbor contact.",
          "Renovations create a similar issue. When walls are open, the house may be treated as unoccupied even though a crew is working there. Some policies require a builder's risk policy for major construction. Ask whether your homeowners policy applies during the work and whether the contractor's insurance covers damage the contractor causes."
        ]
      },
      {
        heading: "Simple habits that reduce the risk",
        paragraphs: [
          "Shut off the main water supply if the home will be empty for more than a few days, or keep the heat on at a safe level in cold weather. Install leak sensors near water heaters, washing machines, and under sinks. Ask a trusted person to walk through the home weekly. Keep a written log with dates, photos, and any repairs.",
          "These steps do not change the policy, but they help you prove the home was monitored and reduce the chance of a loss that the insurer may challenge."
        ]
      },
      {
        heading: "Renting the home out",
        paragraphs: [
          "Renting out a house you own changes the insurance picture. A homeowners policy usually does not cover a tenant's liability or the landlord's rental income. Many owners need a landlord or dwelling fire policy, which is designed for rented properties. Ask about rental income coverage, which can pay the rent you lose if the home becomes unlivable after a covered loss."
        ]
      }
    ],
    faq: [
      { q: "How many days before vacancy rules apply?", a: "It depends on your policy. Some use 30 days, some 60, and some use different rules for different perils. Find the vacancy or unoccupancy section in your policy form." },
      { q: "Does a furnished empty house count as occupied?", a: "Not always. Insurers look at whether someone lives there and whether it is regularly used. A furnished house with no one living in it can still be treated as unoccupied." },
      { q: "Will my premium go up if I tell the insurer I am leaving?", a: "It might. A temporary endorsement can carry an extra charge. Ask for the price and compare it with the cost of a possible denied claim." },
      { q: "Do I need to tell my lender?", a: "Your mortgage agreement may require notice or insurance that matches the property's use. Check your loan documents or ask your lender." }
    ]
  },
  {
    id: "home-business-exposure",
    title: "Working from home or running a side business: what your homeowners policy may not cover",
    summary: "Client visits, home equipment, and side income can fall outside a standard homeowners policy. Learn the common gaps and the practical options for filling them.",
    category: "home",
    minutes: 8,
    updated: "2025-03-03",
    sections: [
      {
        heading: "Why home business activity can be a coverage gap",
        paragraphs: [
          "A standard homeowners policy is designed for a household. It usually includes limited coverage for business property, such as a laptop or a few tools, and it often excludes liability that comes from a business. Insurers worry that business traffic, inventory, and equipment create risks that a household policy was not priced for.",
          "Consider a home bakery that sells cakes to neighbors. A client slips on ice at the front step and needs a hospital visit. The homeowners liability section may respond, but many insurers deny claims tied to business activity. The same is true if a customer is injured by a product made in the kitchen."
        ]
      },
      {
        heading: "Common gaps to check",
        paragraphs: [
          "Look at four areas. First, business property. Many policies cap coverage for business equipment at a few thousand dollars, and they may exclude equipment used for paid work away from home. Second, business liability. Client injuries, product claims, and advice errors may be excluded. Third, business income. If a fire stops your work, a homeowners policy generally does not replace lost income from the business. Fourth, employee injuries. If you hire a helper, workers' compensation rules may apply in your state.",
          "Write down the equipment, inventory, and client activity you have. A list of values makes it easier to see what is covered and what is not."
        ]
      },
      {
        heading: "Options that usually fill the gap",
        paragraphs: [
          "The most common options are a home business endorsement, a separate business owner's policy, or a professional liability policy for service providers. A business endorsement can raise limits for equipment and add some liability protection, but it may not cover every activity. A business owner's policy often combines property, liability, and business income in one contract. Professional liability is useful for consultants, tutors, designers, and similar work where mistakes in advice can cause financial harm.",
          "Compare the exclusions, not only the price. Ask whether the policy covers client visits, deliveries, product claims, and equipment used off-site. Ask whether it has a deductible for each claim and whether the limits apply per occurrence or per year."
        ]
      },
      {
        heading: "Planning your business in the policy",
        paragraphs: [
          "Tell your insurer what you do, how many clients visit, and whether you sell products or services. An accurate description prevents denial later. Keep contracts that limit your liability, such as service agreements that define scope and payment terms. Use a separate bank account for business income to make records easier to review after a claim.",
          "If you rent out a room or run an Airbnb-style stay, check the rules separately. Short-term rental activity is often excluded from homeowners policies and may require its own coverage."
        ]
      }
    ],
    faq: [
      { q: "Is a home office covered by my homeowners policy?", a: "Usually the equipment is covered up to a limit, but liability and business income are often excluded. Ask your insurer how they treat your specific activity." },
      { q: "Do I need a business license to get coverage?", a: "Not always, but insurers may ask for licenses or registrations because they confirm the business is real. Have your documents ready when you apply." },
      { q: "What is the cheapest way to close the gap?", a: "A small endorsement can be inexpensive, but it may not cover all risks. Compare the coverage details and ask which claims would still be denied." },
      { q: "Should I tell my insurer when my business grows?", a: "Yes. Growth in clients, employees, or equipment can change what is covered. Update the policy before the change, if possible." }
    ]
  }
];
