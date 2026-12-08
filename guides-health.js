// Health category guides.
// Each guide: { id, title, summary, category, minutes, updated, sections: [{ heading, paragraphs: [] }], faq: [{ q, a }] }

export const HEALTH_GUIDES = [
  {
    id: "health-prior-authorization",
    title: "Prior authorization step by step: how to keep a treatment from being denied",
    summary: "Some treatments need approval before the plan pays. Learn how prior authorization works, what to submit, and how to appeal a denial without losing time.",
    category: "health",
    minutes: 8,
    updated: "2025-02-11",
    sections: [
      {
        heading: "What prior authorization is",
        paragraphs: [
          "Prior authorization, sometimes called pre-authorization, is a review your health plan performs before it agrees to pay for certain services. Plans use it for expensive tests, some imaging, specialty medicines, surgery, and treatments that they consider high cost or sometimes unnecessary. The review does not mean your doctor is wrong. It means the plan wants documentation that the treatment matches its coverage rules.",
          "The process can add days or weeks. A treatment can be delayed even when everyone agrees it is needed, so it helps to understand the steps before you need care."
        ]
      },
      {
        heading: "Find out what needs approval",
        paragraphs: [
          "Start with your plan's formulary or coverage list for medicines, and the plan's prior authorization list for services. These lists change, so check them each year and after a plan renewal. Your plan website or member portal usually has a search tool. You can also call the member services number on your card and ask: 'Does this test or medicine require prior authorization, and what documents do you need?'",
          "Ask for the reference number of the call, the name of the representative, and the date. Write these down. If you are told something that conflicts with the written rules, ask for it in writing."
        ]
      },
      {
        heading: "What your doctor's office should send",
        paragraphs: [
          "The request usually needs a diagnosis code, the treatment or medicine requested, the reason it is medically necessary, and relevant history. For example, a physical therapy request may need the dates of previous treatment, the results of a trial of exercises, and a note on pain or function. A medicine request may need a record of earlier medicines that were tried and why they did not work.",
          "Ask the office to send a complete request the first time. Incomplete requests are a common cause of delay. Ask when they expect a decision and who to contact if the request is pending."
        ]
      },
      {
        heading: "Timelines and urgent cases",
        paragraphs: [
          "Many plans must decide standard requests within a set number of days, and urgent requests within a shorter period. The exact time limits depend on the plan type, the law that applies, and the service. If your condition could be seriously harmed by waiting, say so clearly and ask for an expedited review. Your doctor can also make that request.",
          "If the plan has not responded by the expected date, call and ask for the status and the reason for the delay. Keep a log of every call, including the reference number."
        ]
      },
      {
        heading: "If the request is denied",
        paragraphs: [
          "A denial is not final. The denial letter should explain the reason and describe how to appeal. Read the reason carefully. Some denials are about missing paperwork, which can be fixed quickly. Others say the treatment is not covered or not medically necessary, which requires a stronger argument with clinical evidence.",
          "File the appeal within the deadline on the letter, usually within a set number of days. Ask your doctor for a letter of medical necessity that addresses the reason for denial point by point. You can also ask for a peer-to-peer review, in which your doctor speaks directly with the plan's reviewing physician. If the internal appeal fails, many plans offer an external review by an independent reviewer."
        ]
      }
    ],
    faq: [
      { q: "Does prior authorization mean the plan will not pay?", a: "No. It means the plan must approve the request first. Many requests are approved, especially when the documents are complete." },
      { q: "Can my doctor request a faster review?", a: "Yes. If waiting could seriously harm your health, your doctor can ask for an expedited review and explain why." },
      { q: "What if I already started treatment?", a: "Ask the plan whether a retroactive review is possible, and ask your provider how they handle billing while the request is pending. Do not assume the plan will pay." },
      { q: "Where can I get help with an appeal?", a: "Your state insurance department, a patient advocate, or your employer's benefits office can often explain your options. Keep copies of every letter and call notes." }
    ]
  },
  {
    id: "health-surprise-bills",
    title: "Surprise bills from out-of-network providers: how to check before care and what to do after",
    summary: "You can use an in-network hospital and still get an out-of-network bill. Learn where these bills come from, which protections may apply, and how to respond.",
    category: "health",
    minutes: 9,
    updated: "2025-02-20",
    sections: [
      {
        heading: "How a surprise bill happens",
        paragraphs: [
          "A surprise bill usually comes from an out-of-network doctor who treated you at an in-network facility. For example, you schedule surgery at an in-network hospital, but the anesthesiologist, radiologist, or assistant surgeon does not contract with your plan. You may have had little choice about who treated you, especially in an emergency. The bill can be much larger than the in-network amount you expected.",
          "The problem is not limited to hospitals. Lab work, pathology, and some imaging services can be billed separately from the facility fee, and the provider may not tell you in advance that it is out of network."
        ]
      },
      {
        heading: "Protections that may apply",
        paragraphs: [
          "In the United States, federal rules introduced in recent years generally limit how much patients pay for some emergency care and for certain out-of-network services at in-network facilities. These rules often require providers to give notice and to avoid billing you above your in-network cost-sharing for covered services. Not every situation is covered, and state laws may add more protection. The rules are complex, so check your plan's summary and ask the plan directly.",
          "Outside the United States, rules differ widely. Some countries have price caps for private clinics or require insurers to pay within a set period. Use your local health authority or consumer office as the starting point."
        ]
      },
      {
        heading: "Example: how the numbers can change",
        paragraphs: [
          "Imagine an in-network surgery with a planned cost share of 800 dollars after insurance. An out-of-network anesthesiologist bills 3,200 dollars, and the plan pays only a small amount because the provider is not in network. If protections apply, the provider may be limited to the in-network cost share. If they do not, you may owe much of the difference. The only way to know is to check the claim against the plan's explanation of benefits.",
          "These figures are an example, not a typical price. The point is that the same service can produce very different bills depending on who provides it."
        ]
      },
      {
        heading: "What to do before and after care",
        paragraphs: [
          "Before a planned procedure, ask the facility and each provider whether they are in network for your plan. Get the answer in writing, with the plan name and the date. Ask whether any services are likely to be billed separately. If a provider is out of network, ask for a good-faith estimate and whether you can choose an in-network alternative.",
          "After you receive a bill, compare it with the explanation of benefits from your plan. Look for the provider's network status, the allowed amount, and the patient responsibility. If a bill does not match, call the provider's billing office and the plan. Ask for an itemized bill and dispute any charge that appears to fall under a federal or state protection."
        ]
      },
      {
        heading: "Disputes and complaints",
        paragraphs: [
          "You can dispute a bill with the provider and the plan at the same time. Put the dispute in writing and keep copies. If you cannot resolve it, file a complaint with your state insurance department or the agency responsible for health plan rules. Many agencies accept online complaints and follow up with the insurer. Some providers pay late fees while a dispute is open, so ask about the status before you pay in full."
        ]
      }
    ],
    faq: [
      { q: "Can I refuse to be treated by an out-of-network doctor in an emergency?", a: "In an emergency you should get care first. Protections often focus on the bill rather than the choice of provider. Ask your plan and the provider about billing afterward." },
      { q: "Do I have to pay a surprise bill while I dispute it?", a: "Ask the provider for a pause or a payment plan. Some billing offices will hold collections while a dispute is open, but this depends on the provider and the state." },
      { q: "Is a good-faith estimate the same as a price guarantee?", a: "No. It is an estimate of expected charges, and the final bill can differ. Keep the estimate, because it can help when you dispute a higher charge." },
      { q: "Does this apply to cosmetic or elective care?", a: "Protections vary by service. Elective and cosmetic care is often excluded, so check the rules for your situation before you schedule it." }
    ]
  },
  {
    id: "health-hsa-vs-fsa",
    title: "HSA or FSA: which health spending account fits your year",
    summary: "Both accounts pay medical costs with pre-tax money, but their rules are very different. Learn how each works and how to choose during open enrollment.",
    category: "health",
    minutes: 8,
    updated: "2025-02-27",
    sections: [
      {
        heading: "The basic difference",
        paragraphs: [
          "A health savings account, or HSA, is paired with a high-deductible health plan and belongs to you. The money rolls over each year, stays with you if you change jobs, and can be invested in some plans. A health flexible spending account, or FSA, is usually offered by an employer. It is typically tied to the plan year, and in most cases the money must be used or it is partly or fully lost, although some employers allow a small carryover or a grace period.",
          "Both accounts let you pay eligible medical expenses with money that was not taxed as income. Tax rules and contribution limits change every year, so check the current figures from the tax authority in your country before you choose an amount."
        ]
      },
      {
        heading: "Who qualifies for an HSA",
        paragraphs: [
          "In the United States, you generally need to be enrolled in a qualifying high-deductible plan and not be covered by certain other health coverage. Some people, such as those on certain government programs, cannot contribute. Read the plan's rules and confirm your eligibility before you open or fund an HSA, because mistakes can create tax penalties.",
          "An FSA does not require a high-deductible plan. It is usually available only through an employer, and the employer sets the rules for carryovers, run-out periods, and which expenses are eligible."
        ]
      },
      {
        heading: "A simple planning example",
        paragraphs: [
          "Imagine you expect 1,200 dollars in medical costs next year, including glasses, a dental cleaning, and a few prescriptions. If you set aside 1,200 dollars in an FSA and spend only 900 dollars, the remaining 300 dollars may be forfeited unless your employer allows a carryover. With an HSA, the unused 300 dollars stays in the account and can cover next year's costs.",
          "The HSA is more flexible but comes with a high-deductible plan. Compare the total yearly cost: premiums, the deductible you may pay before coverage starts, and your expected spending. A lower premium does not always mean lower total cost."
        ]
      },
      {
        heading: "Common ways people lose money",
        paragraphs: [
          "The most common mistake with an FSA is over-contributing. Estimate conservatively, and check which costs are eligible. Over-the-counter medicine rules have changed in some countries, so keep receipts and check the current list. Another mistake with an HSA is treating it as a checking account and missing the chance to invest, if the account offers that option and the fees are reasonable.",
          "People who change jobs sometimes forget an FSA balance. Check the deadline for claims after the plan year, and submit receipts early."
        ]
      },
      {
        heading: "How to decide",
        paragraphs: [
          "Choose an HSA if you have a high-deductible plan, expect moderate or unpredictable costs, and want savings that stay with you. Choose an FSA if your plan is not high deductible, you have predictable expenses, and your employer offers a reliable plan. Some employers offer a limited-purpose FSA that works alongside an HSA. Ask the benefits team how the two interact, because they can affect eligibility."
        ]
      }
    ],
    faq: [
      { q: "Can I have an HSA and a general FSA at the same time?", a: "Generally not. A general-purpose FSA can make you ineligible for an HSA. Some limited-purpose FSAs are allowed. Check the rules with your benefits team or a tax adviser." },
      { q: "What happens to my HSA if I leave my job?", a: "The account usually stays with you. You can keep using it for qualified expenses and continue to make withdrawals according to the rules." },
      { q: "Can I use an HSA for everyday items?", a: "Only for qualified medical expenses under the tax rules. Keep receipts, because you may need to show that a withdrawal was for an eligible cost." },
      { q: "Do I need a tax professional?", a: "For simple cases, the plan's instructions may be enough. If you have multiple accounts, self-employment income, or a complicated situation, a qualified tax adviser can help." }
    ]
  },
  {
    id: "health-explanation-of-benefits",
    title: "Reading an explanation of benefits: the statement that is not a bill",
    summary: "An explanation of benefits looks like a bill but is not one. Learn each line, spot common errors, and know when to call your plan before you pay.",
    category: "health",
    minutes: 7,
    updated: "2025-03-06",
    sections: [
      {
        heading: "Why the statement confuses people",
        paragraphs: [
          "An explanation of benefits, often called an EOB, is a summary your health plan sends after it processes a claim. It shows what was billed, what the plan allowed, what it paid, and what you may owe. Many people see the total charge first and assume they must pay it. In most cases, the bill from the provider is the document that requests payment, and the EOB is only the plan's explanation.",
          "Keep both documents together. When they match, you can pay with confidence. When they do not, that is the time to ask questions."
        ]
      },
      {
        heading: "The lines to check",
        paragraphs: [
          "Start with the service date, the provider name, and the description of the service. Make sure the dates and names are correct. Then look at four amounts. The billed amount is what the provider charged. The allowed amount is what the plan has agreed to pay for that service in its network. The plan paid amount is the insurer's share. The patient responsibility is the part you may owe, which may include a deductible, coinsurance, or a copayment.",
          "For example, a provider bills 500 dollars for a lab panel. The plan allows 220 dollars, pays 180 dollars, and assigns 40 dollars to your deductible. The remaining 280 dollars is an adjustment under the network agreement and should not be billed to you. If the provider bills you 500 dollars, something is wrong."
        ]
      },
      {
        heading: "Common errors to look for",
        paragraphs: [
          "Look for duplicate charges for the same service, services you did not receive, and charges for a provider who is not part of your visit. Check whether the claim was processed as in network or out of network, because that can change your share. Watch for codes that do not match the service described, and for procedures that were split into several charges when they should have been billed together.",
          "Errors are common and often simple to fix. Many are caused by data entry, a wrong provider number, or a bundled service billed separately."
        ]
      },
      {
        heading: "When and how to challenge a statement",
        paragraphs: [
          "Call the provider's billing office first and ask for an itemized statement that lists every code. Then call the plan's member services number with the claim number. Ask them to explain each line in plain language and to confirm whether the allowed amount is correct. Write down the name, the date, and any reference number.",
          "If the problem is not fixed, file a formal appeal with the plan. Keep copies of the EOB, the bill, and any notes. Most plans have a deadline for appeals, so do not wait months to respond."
        ]
      },
      {
        heading: "Make it a habit",
        paragraphs: [
          "Set a reminder to check every EOB for at least the first few months of the year, when deductibles reset. Keep a simple folder or digital file with the date, provider, amount, and status of each visit. This takes a few minutes and can save a lot of money if a mistake appears later. It also helps when you plan for a large procedure, because you can see which costs have counted toward your deductible."
        ]
      }
    ],
    faq: [
      { q: "Do I pay what is shown on the EOB?", a: "Not directly. The EOB shows your possible share. Pay the provider's bill once you confirm it matches the EOB and the plan's rules." },
      { q: "What if I do not receive an EOB?", a: "Ask your plan to send one or check the member portal. Some plans only send statements after a threshold, so do not assume there is no claim." },
      { q: "Can I ask for an EOB for a past year?", a: "Usually yes. Plans keep records for a set period, and you can request older statements through the portal or customer service." },
      { q: "Is an EOB the same as a receipt?", a: "No. A receipt from the provider confirms payment. An EOB explains how the plan processed the claim. Keep both for your records." }
    ]
  },
  {
    id: "health-out-of-pocket-maximum",
    title: "Out-of-pocket maximum: how it works and how to plan a costly year",
    summary: "The out-of-pocket maximum caps what you pay for covered care in a year. Learn what counts toward it, what does not, and how to plan around it.",
    category: "health",
    minutes: 8,
    updated: "2025-03-10",
    sections: [
      {
        heading: "What the limit does and does not cover",
        paragraphs: [
          "The out-of-pocket maximum is the most you will pay for covered in-network care during a plan year. After you reach it, the plan pays 100 percent of covered services for the rest of the year. It usually includes deductibles, coinsurance, and copayments. It does not include your premium, and it usually does not include charges for non-covered services or out-of-network care, depending on the plan.",
          "Many plans set separate limits for individual and family coverage. Some use an embedded limit for each person in a family, which means one person can reach their own limit without the family reaching the total. Check the plan summary for the exact structure."
        ]
      },
      {
        heading: "A worked example",
        paragraphs: [
          "Suppose your plan has a 6,000 dollar out-of-pocket maximum, a 1,500 dollar deductible, and 20 percent coinsurance after the deductible. You have a planned surgery that costs 20,000 dollars in allowed charges. You pay the first 1,500 dollars as your deductible. For the next 18,500 dollars, you pay 20 percent, which would be 3,700 dollars. Your total would be 5,200 dollars, below the 6,000 dollar limit.",
          "If the allowed charges reached 30,000 dollars, your share would be 1,500 plus 20 percent of the remaining 28,500 dollars, which is 5,700 dollars, totaling 7,200 dollars. The plan caps you at 6,000 dollars, so the extra 1,200 dollars is covered. These figures are simplified examples, not typical prices."
        ]
      },
      {
        heading: "What counts toward the limit",
        paragraphs: [
          "Services that the plan allows and that you pay for, such as deductibles and coinsurance, usually count. Copayments for office visits and prescriptions often count as well, depending on the plan. Charges the plan does not allow, balance billing above the allowed amount, and premiums do not count. Keep track of these items, because a bill you paid for a non-covered service can still matter for your planning.",
          "Ask the plan for a year-to-date statement to see how much has counted. Many members do not check it until the bills arrive."
        ]
      },
      {
        heading: "Planning a costly year",
        paragraphs: [
          "If you expect a major procedure, ask the provider for a cost estimate in writing and compare it with your remaining limit. A planned procedure late in the year may cost less out of pocket than the same procedure early in the year, because your deductible may already be met. A procedure early in the year may be expensive, but the limit can reset next year.",
          "If you have a health savings account or flexible spending account, check whether the balance can cover part of the expected costs. Also ask whether a lower-cost facility or in-network provider can perform the same service."
        ]
      },
      {
        heading: "Check the rules for family and prescription costs",
        paragraphs: [
          "Prescription drug costs may have a separate deductible or a separate limit, especially in plans with specialty tiers. Some plans apply prescription spending to the main limit and others do not. Read the drug section of your summary, because a plan can have two different caps that work together in unexpected ways."
        ]
      }
    ],
    faq: [
      { q: "Does the limit apply to out-of-network care?", a: "It depends on the plan. Some plans have a separate out-of-network limit, and some do not count those charges. Check the summary of benefits and coverage." },
      { q: "Will the limit reset each year?", a: "Most plans reset on the plan year start date, which may not be January. Check your plan's start date." },
      { q: "Is the limit the same as my deductible?", a: "No. The deductible is the amount you pay before the plan starts sharing costs. The out-of-pocket maximum is the most you pay in total for covered care in the year." },
      { q: "Does paying a premium count toward the limit?", a: "Usually not. Premiums are a separate cost, and they do not reduce your out-of-pocket total." }
    ]
  }
];
