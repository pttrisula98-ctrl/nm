// Life category guides.
// Each guide: { id, title, summary, category, minutes, updated, sections: [{ heading, paragraphs: [] }], faq: [{ q, a }] }

export const LIFE_GUIDES = [
  {
    id: "life-term-conversion",
    title: "Term life conversion: turning temporary coverage into permanent protection without a new medical exam",
    summary: "A conversion option can keep life insurance after your term ends, even if your health has changed. Learn the deadlines, the cost trade-offs, and how to compare options.",
    category: "life",
    minutes: 8,
    updated: "2025-02-14",
    sections: [
      {
        heading: "What conversion means",
        paragraphs: [
          "Many term life policies include a conversion privilege. It lets you change the policy into a permanent policy, such as whole life or universal life, without passing a new medical exam. This matters most when your health has declined since you bought the term policy. A new application might be expensive or declined, but conversion keeps your place.",
          "Conversion is not free and it is not automatic. The new permanent policy usually has a higher premium than the term policy, because it is designed to last for life and often builds cash value. You are paying for flexibility and guaranteed access."
        ]
      },
      {
        heading: "Deadlines decide everything",
        paragraphs: [
          "Each policy sets its own conversion window. Some allow conversion until a specific age, such as 65 or 70. Others allow it only during the first several years, or until a set number of days before the term ends. Missing the window usually means you lose the option. Check the policy document and write the last conversion date on your calendar.",
          "For example, imagine a 20-year term policy bought at age 35. It ends at 55, but the conversion window closes at age 70. If you are diagnosed with a condition at 52, conversion at 52 may still be possible, while a new policy might be unavailable. Waiting until the term ends can be the costliest mistake."
        ]
      },
      {
        heading: "Compare cost and coverage",
        paragraphs: [
          "The premium for the converted policy is usually based on your current age and the insurer's rates for the new product. It may be many times the term premium. Ask for an illustration that shows premiums, cash value, and the death benefit over time. Ask whether the premium is guaranteed or can change, and how much you would need to pay each year to keep the policy in force.",
          "Consider whether you still need permanent coverage. Some people need lifelong protection, such as for a dependent with lasting needs. Others only need coverage until the mortgage is paid or the children are independent. If you do not need lifetime protection, another term policy or a lower death benefit may fit better."
        ]
      },
      {
        heading: "Partial conversion",
        paragraphs: [
          "Some insurers allow partial conversion, which converts only part of the death benefit. This can reduce the premium while keeping some permanent protection. Ask whether there is a minimum amount and whether the remaining term portion keeps its own schedule. A partial conversion can be a middle path if you want lifetime coverage for a smaller amount."
        ]
      },
      {
        heading: "How to start the process",
        paragraphs: [
          "Contact your agent or the insurer's service center and request a conversion quote in writing. Confirm the deadline, the form, and whether the conversion requires a signed statement of health. Keep copies of every form. If the insurer requires a medical question or limited underwriting, ask what information is needed before you submit anything."
        ]
      }
    ],
    faq: [
      { q: "Is conversion the same as buying a new policy?", a: "No. Conversion creates a new permanent policy under the terms of your original term contract. It usually does not require a full medical exam, but the premium is based on current rates." },
      { q: "Can I convert after the term ends?", a: "Usually not. Most conversion options must be exercised before the term expires, and sometimes earlier. Check your policy's deadline." },
      { q: "Does converting cancel my term policy?", a: "Typically yes, because the policy is changed into the permanent product. Confirm this with the insurer and make sure there is no gap in coverage." },
      { q: "Should I ask my agent to compare other insurers?", a: "Yes. A new application may cost more or less, depending on your health and age. Compare the conversion quote with independent options before you decide." }
    ]
  },
  {
    id: "life-accelerated-death-benefit",
    title: "Accelerated death benefits: using part of your life insurance while you are alive",
    summary: "Some life policies let you draw part of the death benefit during a serious illness. Learn how it works, what it costs your beneficiaries, and what to check before you sign.",
    category: "life",
    minutes: 8,
    updated: "2025-02-21",
    sections: [
      {
        heading: "What an accelerated benefit is",
        paragraphs: [
          "An accelerated death benefit is a rider or feature that lets the insured person receive part of the life insurance payout before death. It is usually triggered by a terminal illness, a chronic condition that prevents basic daily activities, or in some cases a long-term care need. The money is paid to the policyholder, and it reduces the amount left for beneficiaries.",
          "This feature can help pay for care, medical bills, or other urgent costs. It is not a loan in most policies, but it can work like one because the death benefit is reduced. The exact effects depend on the contract, so read the rider carefully."
        ]
      },
      {
        heading: "A simple example",
        paragraphs: [
          "Suppose a policy has a 300,000 dollar death benefit and an accelerated benefit option up to 50 percent for a terminal diagnosis. The policyholder receives 150,000 dollars for home care. The remaining death benefit is 150,000 dollars. If the insurer also charges an administrative fee or a discount for early payment, the net amount received may be lower than 150,000 dollars.",
          "Those figures are examples, not a guide to a particular product. The key point is that every dollar paid early reduces the amount for beneficiaries, and some policies also add a lien or interest."
        ]
      },
      {
        heading: "Costs and rules to check",
        paragraphs: [
          "Ask whether the benefit comes with a fee, a discount, or interest. Some insurers reduce the payout to reflect the time until death. Ask how the benefit affects premiums, and whether premiums must keep being paid while the benefit is in use. Find out whether the insurer requires a physician statement and how long the review takes.",
          "Public benefits can be affected. Some means-tested programs count cash received as income or assets. If you or a family member relies on such programs, ask a benefits counselor before you take a payment, because the timing can change eligibility."
        ]
      },
      {
        heading: "Protecting beneficiaries",
        paragraphs: [
          "Talk with beneficiaries before you use the benefit. They may be surprised by a smaller payout. If the purpose is a specific debt, ask whether the policy can pay that debt directly. Keep a written record of the amount paid, the date, and any fees. This record helps when the estate is settled.",
          "If the policy has a separate long-term care rider, compare the terms before choosing one. The triggers, the monthly limits, and the length of payments can differ."
        ]
      }
    ],
    faq: [
      { q: "Do I have to pay tax on the accelerated benefit?", a: "In many countries, benefits paid to a terminally or chronically ill person may be excluded from income under certain conditions. Confirm the rules for your situation with a tax adviser." },
      { q: "Can I get the benefit if I am not terminally ill?", a: "Only if the policy covers chronic illness or long-term care needs. Check the triggers in the rider." },
      { q: "Is the benefit automatic?", a: "No. You must request it, provide medical evidence, and sign the paperwork. Some insurers require the request to come from the policy owner." },
      { q: "Can I still change my beneficiary after I take the benefit?", a: "Usually yes, unless the policy has an irrevocable designation. Ask the insurer how the change affects any remaining benefit." }
    ]
  },
  {
    id: "life-beneficiary-designations",
    title: "Beneficiary designations: the form that can override your will",
    summary: "Your beneficiary form decides who gets a life insurance payout, often regardless of your will. Learn the common mistakes and how to update the designation correctly.",
    category: "life",
    minutes: 7,
    updated: "2025-02-28",
    sections: [
      {
        heading: "Why the form matters more than the will",
        paragraphs: [
          "A life insurance death benefit usually passes directly to the person named on the beneficiary form. It does not normally go through the probate process or follow the instructions in your will. If the form names your former spouse, a sibling you no longer speak to, or nobody at all, the payout may go to the wrong person or into the estate, where it can be delayed and taxed differently.",
          "Retirement accounts and some bank accounts work the same way. Review every designation in one sitting, rather than assuming your will covers them."
        ]
      },
      {
        heading: "Common mistakes",
        paragraphs: [
          "The most common mistake is forgetting to update the form after marriage, divorce, or the birth of a child. Divorce rules differ by state and country. In some places, a divorce automatically revokes an ex-spouse as beneficiary, but in others it does not, and insurers may pay the named person regardless. Do not rely on automatic changes. Update the form yourself.",
          "Another mistake is naming a minor directly. A child under the age of legal adulthood usually cannot receive money directly from an insurer, so a court may need to appoint a guardian or manage the funds. A better approach is a custodian account under your state's rules, or a trust with clear instructions."
        ]
      },
      {
        heading: "Primary, contingent, and per stirpes",
        paragraphs: [
          "A primary beneficiary receives the payout first. A contingent beneficiary receives it only if the primary does not survive you. You can also name a percentage split, such as 50 percent to each of two children. The phrase per stirpes means that if a named beneficiary dies first, that person's share passes to their children. Without this instruction, the share may go to the other beneficiaries or into the estate, depending on the contract.",
          "Example: you name your two children equally as primary beneficiaries, and one dies before you. Without a per stirpes instruction, the surviving child may receive 100 percent. With per stirpes, the deceased child's share may pass to that child's own children. Choose the structure that matches your family wishes."
        ]
      },
      {
        heading: "How to update the form",
        paragraphs: [
          "Ask your insurer or employer for the beneficiary change form, complete it in full, and sign it. Include full legal names, dates of birth, and relationship. Ask for written confirmation that the change was received and recorded. Keep a copy in a safe place and tell a trusted person where it is.",
          "Check the designation every year and after any major life event. If the form is lost or the insurer cannot find it, ask for the policy's beneficiary history, because a missing form can lead to disputes."
        ]
      }
    ],
    faq: [
      { q: "Does my will override the beneficiary form?", a: "Usually not for life insurance. The beneficiary form controls the payout, so your will cannot redirect it unless the designation is missing or the form allows the estate to receive it." },
      { q: "What if I name no beneficiary?", a: "The payout often goes to your estate, which can delay payment and may add legal costs. Name at least one primary and one contingent beneficiary." },
      { q: "Can my employer's group policy have different rules?", a: "Yes. Group policies have their own forms and processes. Update the employer's form as well as any personal policy." },
      { q: "Should I name a trust as beneficiary?", a: "It can be useful for minors, people with special needs, or complex family situations. A trust needs careful drafting, so consult a qualified estate attorney." }
    ]
  },
  {
    id: "life-group-coverage-gap",
    title: "Employer group life insurance: what happens to your coverage when you change jobs",
    summary: "Group life coverage from work often ends when you leave. Learn how to check the amount, the conversion window, and the steps to replace it without a gap.",
    category: "life",
    minutes: 7,
    updated: "2025-03-08",
    sections: [
      {
        heading: "Why group coverage is not permanent",
        paragraphs: [
          "Many employers offer basic life insurance as a benefit, often set at a multiple of salary, such as one or two times annual pay. The employer pays the premium or shares it with you. This coverage is usually tied to your employment. When you leave the job, retire, or are laid off, the policy typically ends on a set date, which may be the last day of work or the end of the month.",
          "People often assume the benefit will continue. It usually does not, unless the policy includes a portability or conversion option."
        ]
      },
      {
        heading: "A simple coverage gap example",
        paragraphs: [
          "Imagine you earn 80,000 dollars and your employer provides life insurance equal to one times salary. You have a family and no other coverage. You change jobs, and the group policy ends on your last day. If you had a health condition developed during this period, a new individual policy might be more expensive or harder to obtain. Without a replacement, your family has no death benefit at all.",
          "The gap is most risky when you are between jobs, when your income is reduced, or when a new employer's coverage has a waiting period."
        ]
      },
      {
        heading: "Portability and conversion",
        paragraphs: [
          "Some group plans allow you to keep coverage by paying the full premium directly. This is called portability. The rates are often based on group pricing, but the insurer may still use age bands and set a deadline. Conversion, where available, changes group coverage to an individual policy. Conversion options are often limited, and the premium can be higher than you expect.",
          "Ask your benefits team for the deadline in writing. Many windows are around 30 or 60 days after the coverage ends, and missing them can end your options."
        ]
      },
      {
        heading: "How to replace the coverage",
        paragraphs: [
          "Compare three options: portability from the old employer, a new group plan if the new job offers it, and an individual term policy. Individual term is often the most flexible and cost effective for a set period, such as until children finish school or the mortgage is repaid. Apply for individual coverage before you leave if you can, because your health may change.",
          "Check the amount you need. A common rule of thumb is several times your annual income, but the right figure depends on debts, savings, and the number of dependents. Use the difference between your current coverage and your target as the amount to replace."
        ]
      },
      {
        heading: "Things to do this week",
        paragraphs: [
          "Find your current beneficiary and coverage amount in the benefits portal. Ask for the end date of coverage in writing. Note the portability and conversion deadlines. Get at least two quotes for individual term before you leave. If you cannot find these details, ask your benefits team for a written benefits summary."
        ]
      }
    ],
    faq: [
      { q: "Is group life insurance taxable?", a: "Rules differ by country and by the amount of coverage. Some employer-paid coverage above a set amount may create taxable income. Check your benefits statement or ask a tax adviser." },
      { q: "Does my group policy continue while I am on unpaid leave?", a: "It depends on the employer and the policy. Some plans continue coverage for a period, and others end it. Ask HR in writing before the leave starts." },
      { q: "Will a new employer's group coverage replace the old one?", a: "Usually it starts after your eligibility date, which may include a waiting period. Ask about the start date and any health questions before you rely on it." },
      { q: "Can I buy more group coverage at my new job?", a: "Often yes, but the amount may require health questions above a certain level. Compare the employer's offer with an individual policy before deciding." }
    ]
  }
];
