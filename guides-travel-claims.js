// Travel and claims category guides.
// Each guide: { id, title, summary, category, minutes, updated, sections: [{ heading, paragraphs: [] }], faq: [{ q, a }] }

export const TRAVEL_CLAIMS_GUIDES = [
  {
    id: 'how-to-file-an-insurance-claim',
    title: 'How to file an insurance claim without losing money',
    summary: 'A calm, step-by-step guide from RiseClaim on what to do after a loss, what to document, and how to work with your insurer.',
    category: 'claims',
    minutes: 9,
    updated: '2026-12-08',
    sections: [
      {
        heading: 'Start with what your policy actually says',
        paragraphs: [
          'Before you call anyone, find your policy and read the declarations page. It lists your insurer, policy number, coverage limits, and deductibles. Then look for the section that covers the type of loss you have, because a claim is judged against that wording, not against what you assume is covered.',
          'Two numbers matter most. The first is the limit, the most the insurer will pay for that type of loss. The second is the deductible, the amount you pay first. For example, if your home policy has a 1,000 dollar deductible and your roof repair costs 6,000 dollars, the insurer usually pays about 5,000 dollars, subject to the policy terms and any depreciation.',
        ],
      },
      {
        heading: 'The first 48 hours',
        paragraphs: [
          'Your first job is to protect people and prevent more damage. Get to a safe place, call emergency services if needed, and take reasonable steps to stop further harm, such as covering a broken window or shutting off water to a burst pipe. Most policies expect you to do this. Keep the receipts for any emergency repairs, because insurers often reimburse them.',
          'Next, report the claim. Most insurers accept reports by phone, app, or online portal, and many set a deadline for prompt notice. Report the loss as soon as you reasonably can, even if you do not yet know the full cost. A short, factual report is enough at this stage: what happened, when, where, and whether anyone was hurt.',
          'Write down a claim number, the name of the person you spoke with, and the time of the call. If you are told something important, such as a deadline or a list of documents needed, send a short email afterward to confirm it. That email becomes your record if there is a disagreement later.',
        ],
      },
      {
        heading: 'Document everything before you clean up',
        paragraphs: [
          'Insurers pay based on evidence. Photograph or film the damage from several angles, including wide shots that show where the damage sits in the room or property. Keep the damaged items until the adjuster has seen them, or until the insurer says you can dispose of them. If you must throw something away for health or safety reasons, photograph it first.',
          'Build a simple inventory. For a home or apartment claim, list each item, its age, where you bought it, what you paid, and what it would cost to replace today. Receipts, bank or card statements, warranty papers, and online order history all help. A list made in a spreadsheet with dates and photos is usually easier to verify than a long list written from memory.',
          'For vehicle claims, photograph the car at the scene if it is safe, get the other driver’s details, note any witnesses, and keep the repair estimate and final invoice. For injury claims, keep medical bills, a log of symptoms, and records of missed work.',
        ],
      },
      {
        heading: 'Working with the adjuster',
        paragraphs: [
          'An adjuster is the person the insurer assigns to inspect the loss and estimate the cost. The adjuster works for the insurer, but you are entitled to be present during the inspection, to point out damage you think was missed, and to ask how the estimate was calculated. Ask for a copy of the estimate in writing.',
          'Be factual and specific. Instead of saying the kitchen was “destroyed,” say the dishwasher, two base cabinets, and the countertop were damaged by water, and show where. Give dates for when you noticed each problem. If you disagree with a number, ask for the line-item breakdown and explain your reason in writing with supporting evidence.',
          'Keep a single running file with every call, email, estimate, and payment. Note the date, the amount offered, and what was agreed. If the offer is a partial payment, ask whether it is final or whether the claim remains open for more damage.',
        ],
      },
      {
        heading: 'Common mistakes that delay or reduce a claim',
        paragraphs: [
          'The most common mistake is waiting too long to report. Some policies require notice within a set number of days, and a late report can give the insurer grounds to dispute the claim. Another frequent problem is making repairs before the insurer inspects the damage, which can remove the evidence needed to prove the cause and size of the loss.',
          'Be careful with statements. Do not guess about dates, amounts, or causes. If you do not know something yet, say that you are still checking. Do not sign a release or a final settlement until you understand what it covers, because signing usually closes the claim for good.',
          'Watch for depreciation. Many property policies pay the actual cash value first, which subtracts wear and age, and pay the rest, called recoverable depreciation, only after you complete the repair or replacement and submit proof. If you plan to replace something, keep the invoice and the new item’s details.',
        ],
      },
      {
        heading: 'When a claim is denied or underpaid',
        paragraphs: [
          'Start by asking for the denial or reduction in writing, including the specific policy section the insurer relies on. Read that section and compare it with your facts. Many disputes come from a misunderstanding about the cause of the damage, a missing document, or an item that falls under a sublimit rather than the main limit.',
          'If you still disagree, use the insurer’s internal complaint process and ask for a supervisor or a claims review. Many policies also include an appraisal clause for disputes about the amount of loss, where each side hires an appraiser. For disputes about coverage, you can contact your state insurance department, which handles consumer complaints and can require the insurer to respond. Keep copies of everything you send.',
          'For larger or complicated disputes, a licensed public adjuster or an attorney who handles insurance claims may help. Ask about fees before you sign anything, and check that the person holds a valid license in your state.',
        ],
      },
      {
        heading: 'A simple checklist',
        paragraphs: [
          'Find your policy and note the limit and deductible. Report the loss promptly and write down the claim number. Protect the property from more damage and keep emergency receipts. Photograph and list everything before cleaning up. Ask for the estimate in writing, keep a claim file, and do not sign a final release until you understand it. If something is denied, ask why in writing and follow the complaint steps.',
          'RiseClaim is an educational resource. The steps above are general, and your policy wording and your state rules decide the details. When the stakes are high, speak with a licensed professional who can review your specific documents.',
        ],
      },
    ],
    faq: [
      {
        q: 'How long do I have to file a claim?',
        a: 'It depends on your policy and your state. Many policies ask for prompt notice, and some set a specific number of days for certain losses. Report as soon as you can, and check your policy for the exact deadline.',
      },
      {
        q: 'Should I pay for repairs myself and then ask for reimbursement?',
        a: 'Only pay for emergency steps that prevent more damage, such as temporary repairs, and keep every receipt. For permanent repairs, ask the insurer first, because it may want to inspect the damage or approve the vendor.',
      },
      {
        q: 'Can I choose my own contractor?',
        a: 'In many cases you can, but some policies have preferred vendor programs. Ask the insurer which options apply to you, and get written estimates from any contractor you hire.',
      },
      {
        q: 'What if the adjuster offers less than I expected?',
        a: 'Ask for the line-item estimate, compare it with your own evidence, and send a written response with specific reasons. If the difference remains, use the complaint process or an appraisal clause if your policy has one.',
      },
    ],
  },
  {
    id: 'travel-trip-cancellation-reasons',
    title: 'Trip cancellation insurance: the covered reasons that decide your refund',
    summary: 'Trip cancellation pays only for listed reasons. Learn how covered reasons, pre-existing condition rules, and timing decide whether your refund is approved.',
    category: 'travel',
    minutes: 8,
    updated: '2026-12-08',
    sections: [
      {
        heading: 'Cancellation is not the same as changing your mind',
        paragraphs: [
          'Trip cancellation insurance reimburses prepaid, non-refundable trip costs when you must cancel for a reason the policy covers. It does not usually cover a change of plans for personal preference. The list of covered reasons is the heart of the policy, and it differs between insurers and products.',
          'Typical covered reasons include a serious illness or injury to you or a close family member, a death in the family, a natural disaster that makes the destination inaccessible, or a court order such as jury duty. Many policies also cover job loss, but often with conditions such as a minimum period of employment or a requirement that the job loss was involuntary.',
        ],
      },
      {
        heading: 'A worked example',
        paragraphs: [
          'Suppose you prepaid 4,800 dollars for a family trip, including flights and hotels that cannot be refunded. Two weeks before departure, one traveler is admitted to hospital and cannot fly. If the policy covers sickness of an insured traveler and the claim is approved, the insurer may reimburse the non-refundable amounts for that traveler, minus the deductible, and sometimes only the cost that is documented.',
          'If instead the family decides not to go because of a weather forecast that has not closed the airport, the policy may not pay. Named weather events usually have specific definitions, such as a hurricane warning or an official travel advisory. Read those definitions before you buy.',
          'These numbers are examples only. Your payout depends on the covered amount, the deductible, and the proof you provide.',
        ],
      },
      {
        heading: 'Pre-existing conditions and timing',
        paragraphs: [
          'Many policies exclude cancellations caused by a pre-existing condition unless certain conditions are met. A common rule is that the policy must be bought within a short period after your first trip deposit, and the traveler must be medically fit when the policy is purchased. Some insurers also use a look-back period, which checks whether you received treatment in the months before purchase.',
          'Buy coverage close to your first payment if you want the protection for a known health issue. Waiting until after a diagnosis often removes the option. Keep the purchase confirmation and the date you paid your first deposit.',
        ],
      },
      {
        heading: 'Proof that gets claims approved',
        paragraphs: [
          'Insurers expect records that match the covered reason. For illness, that means a doctor statement that explains the condition and the date you could not travel. For a family death, a death certificate or funeral notice. For a natural disaster, an official notice from a government body or news report. For job loss, a letter from the employer stating the separation date and reason.',
          'Keep every booking confirmation, invoice, and refund policy from the travel provider. Ask each provider for the cancellation terms in writing, because the insurer may only pay the amount you could not recover.',
        ],
      },
      {
        heading: 'Act fast after a cancellation',
        paragraphs: [
          'Notify the insurer as soon as you know you must cancel, and before you stop using the booking if the policy requires it. Ask the travel provider for any partial refund or credit. Insurers often reduce the claim by amounts that could have been recovered, so ask for the refund first and then report the difference.',
          'Read the claim form carefully and answer each question accurately. A small inconsistency can lead to a longer review, so do not guess. If something is unclear, ask the insurer to explain in writing.',
        ],
      },
    ],
    faq: [
      {
        q: 'Does trip cancellation cover a flight I simply did not take?',
        a: 'Usually not. Most policies require a covered reason. A voluntary no-show or a change of mind is typically excluded.',
      },
      {
        q: 'Do I need insurance if my credit card offers trip protection?',
        a: 'Maybe. Card benefits can be useful, but the covered reasons, limits, and deadlines often differ. Compare the written terms before relying on them.',
      },
      {
        q: 'Can I cancel for a relative I am not related to by law?',
        a: 'Many policies define family members narrowly. Check the definition in your policy, because close friends or partners may be excluded.',
      },
      {
        q: 'What if I am sick at the destination?',
        a: 'That is a different benefit. Trip interruption or medical coverage handles illness during a trip, and it may need separate coverage.',
      },
    ],
  },
  {
    id: 'travel-medical-coverage-abroad',
    title: 'Medical care abroad: why domestic health insurance may not pay for your trip',
    summary: 'Many domestic health plans pay little or nothing overseas. Learn how emergency medical coverage works, what it costs to get home, and how to choose a plan.',
    category: 'travel',
    minutes: 8,
    updated: '2026-12-08',
    sections: [
      {
        heading: 'Why your home plan may stop at the border',
        paragraphs: [
          'Your domestic health insurance is designed for care in your home area. Some plans pay for emergency care abroad, but many limit payment to a fraction of the cost, require pre-approval, or exclude routine and urgent care. Public health programs in many countries also pay little or nothing overseas, although rules differ.',
          'Read the summary of benefits for the words “foreign travel,” “emergency,” and “out of country.” If the answer is unclear, ask the plan in writing what it pays for a hospital stay in the country you plan to visit.',
        ],
      },
      {
        heading: 'What a travel medical policy usually covers',
        paragraphs: [
          'A travel medical policy typically pays for emergency treatment, hospital stays, doctor visits, prescription drugs needed during the trip, and sometimes dental pain relief. Many also include emergency evacuation, which can move you to a suitable hospital or back home. Evacuation can cost tens of thousands of dollars, so the limit matters more than many buyers expect.',
          'Check the medical limit, the evacuation limit, the deductible, and whether pre-existing conditions are covered. Some policies cover a stable chronic condition only if you were stable for a set period before the trip.',
        ],
      },
      {
        heading: 'A simple cost example',
        paragraphs: [
          'Imagine you break a leg while hiking abroad. The local hospital treats you for 9,000 dollars, and a medical flight home costs 35,000 dollars. A policy with a 250,000 dollar medical limit and a 100,000 dollar evacuation limit would cover both within its limits, subject to the deductible. Without it, you may need to pay upfront and file for reimbursement later.',
          'These figures are illustrations, not quotes. Prices vary widely by country and by the type of care needed.',
        ],
      },
      {
        heading: 'Paying at the hospital',
        paragraphs: [
          'Many hospitals abroad ask for payment or a deposit before treatment. Ask the insurer whether it can guarantee payment directly to the provider, and keep the assistance phone number saved on your phone. Carry your policy number and a copy of the policy summary.',
          'If you pay yourself, keep itemized bills, receipts, a doctor report in the local language if possible, and proof of payment. Submit the claim as soon as you can, because many policies require filing within a set number of days after treatment.',
        ],
      },
      {
        heading: 'How to choose a plan',
        paragraphs: [
          'Start with the trip length, the destination, your age, and any health conditions you have. Compare the medical limit and evacuation limit first, then the deductible and exclusions. A low premium is not useful if the limit is too small for a serious injury.',
          'If you travel often, an annual multi-trip plan may cost less than buying a new policy each time. Check the maximum trip length per journey, because many annual plans cap each trip at a set number of days.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is travel medical insurance the same as trip cancellation insurance?',
        a: 'No. Medical insurance pays for care during the trip. Trip cancellation pays for prepaid costs if you cancel before the trip for a covered reason. Many people buy both, but they are separate contracts.',
      },
      {
        q: 'Do I need coverage for a short domestic trip within my own country?',
        a: 'Your domestic plan may be enough, but check the deductible and whether it covers care far from home. Some travelers add a short policy for peace of mind.',
      },
      {
        q: 'Are sports and adventure activities covered?',
        a: 'Often not by default. Many policies exclude or limit activities such as diving, skiing, or motorcycle riding. Buy an add-on if you plan these activities.',
      },
      {
        q: 'What should I do if the insurer will not approve treatment?',
        a: 'Ask for the reason in writing and request an urgent review if the delay could harm your health. Keep notes of every call and reference number, and follow the appeal steps in the policy.',
      },
    ],
  },
  {
    id: 'claims-appraisal-clause',
    title: 'The appraisal clause: how to settle a disagreement about the amount of your claim',
    summary: 'When you and the insurer disagree on the value of a loss, many policies offer appraisal. Learn how it works, what it costs, and when it makes sense.',
    category: 'claims',
    minutes: 8,
    updated: '2026-12-08',
    sections: [
      {
        heading: 'Coverage versus amount',
        paragraphs: [
          'Many claim disputes are not about whether the policy covers a loss. They are about how much the loss is worth. The insurer may agree that a storm damaged your roof, but disagree that a full replacement is needed. Coverage questions usually need a review of the policy wording or, in some cases, a court. Disputes about the amount may be resolved through an appraisal clause, if your policy includes one.',
          'Look for the words “appraisal,” “appraisers,” or “umpire” in the conditions section of your property policy. If the clause is there, it describes a process you can start in writing.',
        ],
      },
      {
        heading: 'How appraisal works',
        paragraphs: [
          'Typically, each side selects a competent appraiser within a set number of days. The two appraisers try to agree on the amount of loss for each item, such as the cost to repair the roof or the value of a damaged item. If they cannot agree, they select an umpire. An agreement by any two of the three, in most policies, sets the amount.',
          'Appraisal usually decides only the amount of loss. It does not normally decide whether the loss is covered at all. Some states define the process in law, and some courts have ruled on what questions appraisers may answer. Check the rules where you live.',
        ],
      },
      {
        heading: 'A worked example',
        paragraphs: [
          'Suppose the insurer estimates your storm damage at 7,500 dollars, and your contractor estimates 14,200 dollars. The difference is 6,700 dollars. Your appraiser and the insurer’s appraiser inspect the property, compare methods, and agree on a total of 12,400 dollars for the covered repairs. The umpire is not needed. The insurer then pays the agreed amount, minus the deductible and any depreciation holdback.',
          'If the appraisers had disagreed on a 2,000 dollar item, the umpire would review the evidence and choose one of the positions for that item. The umpire’s decision is usually binding on the amount, though the policy wording controls.',
          'These numbers are examples only. Real disputes depend on the evidence and local repair costs.',
        ],
      },
      {
        heading: 'Costs and risks',
        paragraphs: [
          'Each side usually pays its own appraiser, and both share the umpire’s fee. Costs can range from a few hundred to several thousand dollars, depending on the size of the claim and the complexity of the work. Ask your appraiser for a fee estimate in writing before you start, and consider whether the potential increase in payment justifies the cost.',
          'Appraisal is binding on the amount, so it can be difficult to reopen later. Make sure you have the evidence you want considered before you begin, and read the award carefully before you accept it.',
        ],
      },
      {
        heading: 'Choosing an appraiser',
        paragraphs: [
          'Look for an appraiser with experience in your type of loss, such as property, vehicle, or business interruption. Ask about licenses, insurance, and whether they work on contingency fees. Some states limit contingency fees for appraisers, and some insurers object to them. Avoid any appraiser who cannot explain how they calculated their figures.',
          'Your appraiser should not have a conflict with the insurer or the contractor. Ask them to disclose any relationship before they accept the assignment.',
        ],
      },
      {
        heading: 'Before you invoke the clause',
        paragraphs: [
          'Get a written, itemized estimate from a qualified contractor, and ask the insurer for its line-item estimate. Compare the two line by line and identify the real disagreements. Many disputes end after a joint re-inspection, when the adjuster sees evidence that changes the estimate. Ask for that re-inspection in writing first.',
          'If you still disagree, send a written demand for appraisal that names the items in dispute and the appraiser you select. Keep copies and proof of delivery. Some policies require notice within a set number of days.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can the insurer refuse to use appraisal?',
        a: 'If your policy includes the clause and you follow the steps, the insurer normally must participate. If it refuses, ask your state insurance department or a lawyer for advice.',
      },
      {
        q: 'Does appraisal decide whether my claim is covered?',
        a: 'Usually not. It normally decides the amount of loss. Coverage questions are often handled separately under the policy wording.',
      },
      {
        q: 'Do I need a lawyer to use appraisal?',
        a: 'Not always. Many people use appraisal with an experienced appraiser. A lawyer can help if the dispute involves coverage, a large amount, or unclear state rules.',
      },
      {
        q: 'Can I still complain to the regulator after an appraisal award?',
        a: 'Often yes, if the insurer handled the claim unfairly in some other way. The award settles the amount, but other conduct issues can still be reported.',
      },
    ],
  },
  {
    id: 'claims-proof-of-loss',
    title: 'Proof of loss: the form that can make or break your claim',
    summary: 'Many policies require a sworn proof of loss within a set number of days. Learn what the form asks, how to complete it accurately, and how to avoid a denial.',
    category: 'claims',
    minutes: 7,
    updated: '2026-12-08',
    sections: [
      {
        heading: 'What a proof of loss is',
        paragraphs: [
          'A proof of loss is a formal, usually signed statement that describes what happened, when it happened, what was damaged or lost, and how much you are claiming. Some insurers call it a sworn statement in proof of loss. It is separate from the claim form you complete when you first report the loss, and it often has a firm deadline.',
          'The insurer uses this document to confirm the facts and calculate the payment. A missing or late proof of loss is a common reason a claim is delayed or challenged, even when the loss itself is valid.',
        ],
      },
      {
        heading: 'Find the deadline early',
        paragraphs: [
          'Look for the proof of loss requirement in the conditions section of your policy. Many property policies give a set number of days after the insurer’s written request, and some require the document within a fixed period after the loss. The insurer may send a form, but the deadline can run whether or not you receive it.',
          'Write the deadline on your calendar, and ask the insurer to confirm it in writing. If you need more time because the investigation is still open, ask for an extension in writing before the deadline passes. Many insurers grant reasonable extensions when asked.',
        ],
      },
      {
        heading: 'Completing the form accurately',
        paragraphs: [
          'Use the insurer’s form if it provides one, and keep a copy of what you submit. Describe the cause of loss in plain, factual terms. For example, write “water entered the kitchen from a burst supply line under the sink on March 3,” rather than a general statement. Dates, times, and locations matter.',
          'List each item or repair with a short description, age, quantity, and the amount you claim. Use the same figures that appear in your inventory and invoices. If you are not sure of a number, write an estimate and label it as an estimate. Do not round in a way that suggests more certainty than you have.',
        ],
      },
      {
        heading: 'A simple example',
        paragraphs: [
          'Imagine a laptop, a television, and a bicycle were stolen from a garage. Your proof of loss lists each item with its purchase date, price, serial number if known, and the replacement cost today. The laptop was bought for 1,400 dollars two years ago and would cost 1,100 dollars to replace now. Your insurer may pay the depreciated amount first and the rest after replacement, depending on your policy.',
          'Attach the police report number, receipts or bank statements, and photos if you have them. A complete package makes the adjuster’s job easier and speeds up the review.',
        ],
      },
      {
        heading: 'Signing and submitting',
        paragraphs: [
          'Most proofs of loss must be signed in front of a notary or witnessed, so check the requirement before you make an appointment. Read every line before you sign, because the statement is usually made under oath. Keep the original signed copy, and send it using a method that gives you proof of delivery.',
          'After you submit, keep a copy of the cover letter, the form, and every attachment. Ask the insurer to confirm receipt. If the insurer later says the form is missing, you can show the evidence of delivery.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is a proof of loss the same as a claim?',
        a: 'No. The claim is the request for payment. The proof of loss is the formal statement that supports the amount. Many claims need both.',
      },
      {
        q: 'What if I miss the deadline?',
        a: 'Contact the insurer immediately and ask for an extension in writing. Explain the reason. Some policies allow late submissions if the delay was reasonable, but this depends on the policy and your state.',
      },
      {
        q: 'Can I change the amount after I submit the form?',
        a: 'You can often submit a supplement if you find more damage or new evidence. Tell the insurer in writing and explain why the figure changed.',
      },
      {
        q: 'Do I need a lawyer to complete the form?',
        a: 'Usually not. Ask the insurer to explain any question you do not understand, and consider professional help for large or disputed claims.',
      },
    ],
  },
];
