// IB Quest: course content. Unit 1 (Accounting) is fully built; later units are placeholders.
window.COURSE = {
units: [
{
 id: 'acct', n: 1, title: 'Accounting', sub: 'Concepts and 3-statement walkthroughs',
 lessons: [
 {
  id: 'a1', title: 'The three statements', icon: 'IS',
  learn: [
   {h: 'Income Statement: profit over a period', b: 'Shows Revenue, Expenses and Taxes for a period (a quarter or a year) and ends at <b>Net Income</b>, the after-tax profit. An item belongs here only if it (1) relates fully to this period and (2) affects what is left for common shareholders. A factory bought this year is useful for decades, so it is spread out as Depreciation instead of hitting the IS all at once. Preferred Dividends do appear, because they cut what common shareholders get.'},
   {h: 'Balance Sheet: a snapshot', b: 'Shows what the company owns (<b>Assets</b>) and how it paid for them (<b>Liabilities</b> and <b>Equity</b>) at one point in time. It must always balance: Assets = Liabilities + Equity.'},
   {h: 'Cash Flow Statement: where the cash went', b: 'Starts at Net Income, adds back non-cash items (like Depreciation), adjusts for working capital, then adds Investing (CapEx, acquisitions) and Financing (debt, equity, dividends). The bottom line is the change in Cash. <b>It is the most important single statement</b>: valuation is built on cash flow, and the IS includes non-cash items while leaving out big cash costs like CapEx.'},
   {h: 'Outside the U.S. (IFRS)', b: 'IS and BS look similar, but the IFRS cash flow statement may start from Operating Income, Pre-Tax Income, or cash received and paid (the Direct Method), and items can sit in odd places. Under IFRS, operating lease expense is split into Interest and Depreciation; under U.S. GAAP it is one Rent line.'}
  ],
  items: [
   {t:'mcq', id:'a1q1', q:'Why do you need all three financial statements instead of just the Income Statement?', opts:['Net Income almost never equals the cash a company generates, and the other statements let you bridge the two','Regulators require three statements for public companies','The Balance Sheet is needed to calculate revenue','The Income Statement excludes taxes'], a:0, why:'Profit and cash differ because of non-cash items, working capital and investing or financing flows. The BS and CFS let you see and forecast actual cash.'},
   {t:'mcq', id:'a1q2', q:'If you could only see one statement to judge a company, which would you pick?', opts:['Cash Flow Statement','Income Statement','Balance Sheet','Statement of Shareholders’ Equity'], a:0, why:'Valuation is based on cash flow. The CFS shows actual cash generated, including CapEx, which the IS leaves out.'},
   {t:'mcq', id:'a1q3', q:'A company buys a $500 factory. Why does the purchase NOT show up on the Income Statement?', opts:['The factory benefits many future periods, so it is expensed gradually through Depreciation','Purchases paid with cash never touch any statement','Factories are recorded as Liabilities','Only service companies record CapEx on the IS'], a:0, why:'IS items must correspond only to the current period. Long-lived assets are capitalized on the BS and depreciated over their useful lives.'},
   {t:'mcq', id:'a1q4', q:'Why do Preferred Dividends appear on the Income Statement while Common Dividends do not?', opts:['Preferred Dividends reduce the profit available to common shareholders','Preferred Dividends are tax-deductible','Common Dividends are too small to matter','Preferred Stock is a form of Debt under GAAP'], a:0, why:'The IS ends at income available to common shareholders. Preferred Dividends take money away from them first; Common Dividends are a distribution of that income, so they go on the CFS.'},
   {t:'mcq', id:'a1q5', q:'How does a typical IFRS cash flow statement differ from a U.S. GAAP one?', opts:['It may start with Operating Income, Pre-Tax Income, or cash received and paid instead of Net Income','It excludes Cash Flow from Financing','It is not required under IFRS','It always uses the Indirect Method starting from Revenue'], a:0, why:'IFRS companies often begin the CFS from a line other than Net Income and place items less consistently.'},
   {t:'order', id:'a1o1', q:'Put the steps for answering any "walk me through the statements" question in order.', steps:['Income Statement: what changes, then the tax effect on Net Income','Cash Flow Statement: start with Net Income, adjust for non-cash and working capital items','Cash Flow Statement: Investing and Financing items, then the change in Cash','Balance Sheet: update Assets, then Liabilities and Equity, and confirm they balance'], why:'IS first, then CFS, then BS. Always finish by showing why Assets = Liabilities + Equity.'},
   {t:'dir', id:'a1d1', q:'A company records $100 of Revenue it was paid for in cash today. What happens?', rows:[['Net Income','up'],['Cash','up'],['Total Liabilities','same'],['Shareholders’ Equity','up']], why:'Revenue raises Net Income (after tax), Cash rises by the after-tax amount, and Equity rises through Retained Earnings. No liability is created.'}
  ]
 },
 {
  id: 'a2', title: 'Linking the statements', icon: '⇄',
  learn: [
   {h: 'The five links to know', b: '<b>1.</b> Net Income from the IS is the first line of the CFS. <b>2.</b> Adjust for non-cash items (D&A, SBC, gains and losses). <b>3.</b> Adjust for changes in operating BS items (AR, Inventory, AP, Deferred Revenue) to reach Cash Flow from Operations. <b>4.</b> Add Investing and Financing to get the net change in Cash. <b>5.</b> Ending Cash flows to the BS; Net Income, stock issued or repurchased, SBC and Dividends flow into Equity; CapEx and Depreciation flow into PP&E.'},
   {h: 'The sign rule', b: 'When a CFS line links to the BS: on the <b>Assets</b> side you <b>subtract</b> it (CapEx of -$50 on the CFS means PP&E goes <i>up</i> $50). On the <b>Liabilities & Equity</b> side you <b>add</b> it (Debt raised of +$50 means Debt goes up $50).'},
   {h: 'Free Cash Flow', b: 'A simple definition: <b>FCF = Cash Flow from Operations - CapEx</b>. It is the cash the core business throws off after paying for its funding (like interest) and its required reinvestment. Most of CFO is required; most of CFI and CFF is optional, except CapEx. Positive, growing FCF means no outside funding needed. Negative FCF may mean raising money, cutting costs, or restructuring.'},
   {h: 'EBITDA is not cash', b: 'EBITDA = Operating Income + D&A. It is a rough proxy for operating cash flow but it ignores CapEx, acquisitions, interest, taxes, working capital swings and one-off costs. A company can grow EBITDA 20% a year and still run out of cash if any of those are large.'}
  ],
  items: [
   {t:'order', id:'a2o1', q:'Order the steps to link the three statements.', steps:['Net Income from the IS becomes the top line of the CFS','Add back non-cash items such as Depreciation','Adjust for changes in operating Balance Sheet items to reach CFO','Add Cash Flow from Investing and Financing to get the net change in Cash','Ending Cash flows to the BS; check that Assets = Liabilities + Equity'], why:'This is the standard linking sequence. Bankers expect you to describe it in this order.'},
   {t:'mcq', id:'a2q1', q:'CapEx is -$80 on the Cash Flow Statement. How does it hit the Balance Sheet?', opts:['Net PP&E goes up by $80','Net PP&E goes down by $80','Cash goes up by $80','Debt goes up by $80'], a:0, why:'On the Assets side you subtract the CFS figure: -(-$80) = +$80 to PP&E. Cash falls by $80 separately.'},
   {t:'mcq', id:'a2q2', q:'A company’s EBITDA grew 20% a year for three years, yet it went bankrupt. Which is NOT a plausible explanation?', opts:['Its Depreciation was too high','Large CapEx or acquisitions drained cash','A big interest burden on its Debt','Working capital consumed cash as it grew'], a:0, why:'Depreciation is non-cash, so high Depreciation cannot drain cash (it actually saves taxes). EBITDA excludes CapEx, acquisitions, interest and working capital, any of which can sink a company.'},
   {t:'mcq', id:'a2q3', q:'Why is FCF usually defined as CFO minus CapEx, and not CFO minus everything in CFI and CFF?', opts:['CapEx is a required, recurring cost; most other investing and financing items are optional or one-off','CapEx is the only non-cash item','CFF is already inside CFO','Regulators define it that way'], a:0, why:'FCF tries to capture recurring, discretionary cash. Debt raises, buybacks and acquisitions are choices; CapEx is needed to keep the business running.'},
   {t:'dir', id:'a2d1', q:'The company pays $20 of Dividends to common shareholders. What changes?', rows:[['Net Income','same'],['Cash','down'],['Shareholders’ Equity','down'],['Total Liabilities','same']], why:'Common Dividends skip the IS. They reduce Cash in CFF and reduce Equity (Retained Earnings) on the BS.'},
   {t:'error', id:'a2e1', q:'Tap the step that is wrong in this explanation of linking the statements.', lines:['Net Income is the first line of the Cash Flow Statement','You add back non-cash expenses like Depreciation','An increase in Accounts Receivable increases cash flow','Ending Cash from the CFS becomes Cash on the Balance Sheet'], bad:2, why:'An increase in AR means the company booked revenue it has not collected, so it REDUCES cash flow.'}
  ],
  gens: ['num:fcf','num:ebitda','num:fcf','num:ebitda']
 },
 {
  id: 'a3', title: 'Working capital', icon: 'WC',
  learn: [
   {h: 'AR vs Deferred Revenue', b: '<b>Accounts Receivable</b> is an Asset: the product was delivered, the cash is still coming. <b>Deferred Revenue</b> is a Liability: the cash was collected, but the company still owes the product or service. They are mirror images.'},
   {h: 'Working Capital, the useful version', b: 'The textbook definition is Current Assets - Current Liabilities. The useful one is <b>Operating Working Capital = Operating Current Assets - Operating Current Liabilities</b>. Leave out Cash, Investments and Debt, which relate to capital structure, not the core business. Long-term operating items such as long-term Deferred Revenue can be included.'},
   {h: 'Positive or negative?', b: 'The sign alone means nothing; ask <i>why</i>. Negative WC from large Deferred Revenue with little Inventory or AR is a sign of efficiency. Positive WC from a bloated AR balance because customers pay slowly is a bad sign.'},
   {h: 'Change in Working Capital', b: 'Tells you whether the company must spend cash <b>before</b> it grows (retailers buying inventory: negative change, cash outflow) or gets cash <b>because</b> it grows (subscriptions collected in advance: positive change, cash inflow). Rule: an operating Asset going up uses cash; an operating Liability going up provides cash.'},
   {h: 'Collecting cash early', b: 'Companies with pricing power bill a year upfront because cash today beats cash later. Collecting upfront raises Deferred Revenue, a positive on the CFS. As revenue is later recognized, Deferred Revenue falls, a negative on the CFS.'}
  ],
  items: [
   {t:'mcq', id:'a3q1', q:'Why is Accounts Receivable an Asset but Deferred Revenue a Liability?', opts:['AR is cash the company will receive; DR is a product or service the company still owes after being paid','AR is long-term and DR is short-term','Both are Assets under GAAP','AR has been collected and DR has not'], a:0, why:'AR = delivered, not yet collected (future benefit). DR = collected, not yet delivered (future obligation).'},
   {t:'mcq', id:'a3q2', q:'Which items should you EXCLUDE from Operating Working Capital?', opts:['Cash and Debt','Inventory and AP','AR and Deferred Revenue','Prepaid Expenses and Accrued Expenses'], a:0, why:'Cash, investments and debt relate to capital structure, not day-to-day operations.'},
   {t:'mcq', id:'a3q3', q:'A subscription software company usually has what kind of Change in Working Capital as it grows?', opts:['Positive (a cash inflow), because Deferred Revenue keeps rising','Negative, because it must buy inventory first','Always zero','Negative, because AR always grows faster than revenue'], a:0, why:'Customers prepay, so a growing Deferred Revenue balance provides cash as the company grows.'},
   {t:'mcq', id:'a3q4', q:'A company has strongly positive Working Capital driven by a huge AR balance. What is the most likely read?', opts:['It may be struggling to collect cash from customers','It is extremely efficient','It has pricing power over customers','It is about to issue Debt'], a:0, why:'Large, rising AR often means slow-paying customers. The sign of WC only means something once you know which items drive it.'},
   {t:'dir', id:'a3d1', q:'For each change, which way does Cash Flow from Operations move?', rows:[['Accounts Receivable rises','down'],['Inventory falls','up'],['Accounts Payable rises','up'],['Deferred Revenue falls','down']], why:'Operating Asset up = cash used; Asset down = cash freed. Operating Liability up = cash provided; Liability down = cash used.'},
   {t:'error', id:'a3e1', q:'Tap the incorrect statement.', lines:['Deferred Revenue represents cash collected for products not yet delivered','An increase in Deferred Revenue is a positive on the CFS','Retailers usually have a positive Change in Working Capital as they grow','Operating Working Capital excludes Cash and Debt'], bad:2, why:'Retailers buy Inventory before selling it, so growth usually means a NEGATIVE Change in Working Capital.'}
  ],
  gens: ['num:owc','num:dwc','num:owc','num:dwc']
 },
 {
  id: 'a4', title: 'Taxes, DTAs and NOLs', icon: 'TX',
  learn: [
   {h: 'Book taxes vs cash taxes', b: '<b>Deferred Taxes</b> appear when taxes on the IS ("book taxes") differ from taxes actually paid. Usually this is because some IS expenses are not deductible yet. Stock-Based Compensation and Asset Impairments are typically deductible only later (when options are exercised or the asset is sold), so at first the company pays <i>more</i> cash tax than the IS shows; later it reverses.'},
   {h: 'DTA vs DTL', b: 'Both come from temporary book-vs-tax differences. A <b>Deferred Tax Asset</b> = future cash tax <i>savings</i>. A <b>Deferred Tax Liability</b> = future <i>extra</i> cash taxes.'},
   {h: 'Where they come from', b: '<b>DTLs</b>: accelerated depreciation for tax purposes (lower taxes now, higher later), and acquisitions. <b>DTAs</b>: Net Operating Losses from past losses, and expenses deducted on the books but not yet for cash taxes (like SBC).'},
   {h: 'NOLs', b: 'An NOL lets a company offset future taxable income with past losses. The NOL piece of the DTA is roughly <b>Tax Rate x NOL balance</b>.'}
  ],
  items: [
   {t:'mcq', id:'a4q1', q:'A company depreciates assets faster for tax purposes than for book purposes. What does this create?', opts:['A Deferred Tax Liability','A Deferred Tax Asset','A Net Operating Loss','Goodwill'], a:0, why:'Faster tax depreciation lowers cash taxes now but raises them later: a future obligation, so a DTL.'},
   {t:'mcq', id:'a4q2', q:'A company lost money last year. What appears on its Balance Sheet as a result?', opts:['A Deferred Tax Asset from the Net Operating Loss','A Deferred Tax Liability','Higher Deferred Revenue','Lower Goodwill'], a:0, why:'Past losses become an NOL that can reduce future taxes: a future benefit, so it sits within the DTA.'},
   {t:'mcq', id:'a4q3', q:'Stock-Based Compensation is recorded on the IS but not deductible for cash taxes until employees exercise. What happens initially?', opts:['Cash taxes exceed book taxes, creating a negative deferred tax adjustment on the CFS','Book taxes exceed cash taxes','Nothing until exercise','Goodwill increases'], a:0, why:'The company pays more cash tax than the IS shows at first. When the deduction finally arrives, it reverses.'},
   {t:'dir', id:'a4d1', q:'A company with an NOL starts earning profits and uses the NOL. What happens?', rows:[['Cash taxes paid','down'],['Deferred Tax Asset','down'],['Cash','up']], why:'Using the NOL shields income from cash tax, so the DTA is drawn down and the company keeps more cash.'}
  ],
  gens: ['num:nol','num:nol','num:aftertax']
 },
 {
  id: 'a5', title: 'Funding, Goodwill, Leases', icon: 'GW',
  learn: [
   {h: 'Debt vs Equity', b: 'The two main outside funding sources. Debt is usually cheaper at first, so companies use it up to the level they can service (interest plus principal). Both show up first on the CFS (Financing) and raise Cash. Equity dilutes existing owners immediately. Debt adds interest expense to the IS and must be repaid.'},
   {h: 'Goodwill is a plug', b: 'In an acquisition, the target’s Equity is written off and its Assets and Liabilities are combined with the buyer’s. Buyers usually pay more than the target’s book Equity, so the BS would not balance. First you record <b>Other Intangible Assets</b> (patents, brands, customer relationships). <b>Goodwill</b> fills whatever gap remains: Goodwill = Purchase Price - Target Book Equity - New Intangibles (simplified).'},
   {h: 'Leases (IFRS 16 / ASC 842)', b: 'Leases over 12 months now sit on the BS: a Lease Asset (Right-of-Use Asset) and a matching Lease Liability. Under <b>IFRS</b> (and for Finance Leases under U.S. GAAP) the IS shows Depreciation plus Interest; Depreciation is added back on the CFS and principal repayments go in Financing. Under <b>U.S. GAAP Operating Leases</b> the IS shows a single Rent expense, while the BS asset and liability still decline each year.'}
  ],
  items: [
   {t:'mcq', id:'a5q1', q:'Why does an acquisition create Goodwill?', opts:['The buyer usually pays more than the target’s book Equity, and Goodwill keeps the Balance Sheet in balance','Goodwill measures customer loyalty and is required by law','It is the tax savings from the deal','It records the cash paid'], a:0, why:'Goodwill is the plug left after writing up identifiable intangibles. It ensures Assets = Liabilities + Equity.'},
   {t:'mcq', id:'a5q2', q:'Under U.S. GAAP, how does an Operating Lease show up on the Income Statement?', opts:['As a single Rent or Lease expense','As Depreciation plus Interest','It does not appear at all','Only as Interest expense'], a:0, why:'U.S. GAAP Operating Leases keep a simple rental expense. IFRS and Finance Leases split it into Depreciation and Interest.'},
   {t:'mcq', id:'a5q3', q:'A U.S. GAAP company signs a 10-year Operating Lease: $160 rent per year, PV of payments $1,200, 5% discount rate, 25% tax. How much does Cash change in Year 1?', opts:['Down $120','Down $115','Down $160','Down $1,200'], a:0, why:'It is a $160 cash expense with a 25% tax saving: -160 x 0.75 = -$120. The $1,200 asset and liability offset each other.'},
   {t:'mcq', id:'a5q4', q:'Same lease, but under IFRS: Depreciation $120 ($1,200/10), Interest $60, principal repayment $100. Year 1 Cash change?', opts:['Down $115','Down $120','Down $135','Down $160'], a:0, why:'Cash out is still $160, but the IS shows $180 of Depreciation + Interest, giving a $45 tax saving: -160 + 45 = -$115.'},
   {t:'mcq', id:'a5q5', q:'Which statement about issuing Equity vs Debt is correct?', opts:['Equity dilutes existing shareholders right away; Debt adds interest expense to the IS','Debt issuance appears on the Income Statement','Equity issuance reduces Net Income','Both reduce Cash initially'], a:0, why:'Both raise Cash via CFF. Equity increases the share count; Debt brings interest and repayment obligations.'}
  ],
  gens: ['num:goodwill','num:goodwill']
 },
 {
  id: 'a6', title: 'Returns: ROE, ROA, ROIC', icon: '%',
  learn: [
   {h: 'ROIC', b: '<b>ROIC = NOPAT / Average Invested Capital</b>. NOPAT = Operating Income x (1 - Tax Rate). Invested Capital = Equity + Debt + Preferred - Cash (basic version). It shows how well the company turns capital from <i>all</i> investors into after-tax operating profit. Between two similar companies, the one with higher ROIC deserves the higher value.'},
   {h: 'ROE and ROA', b: '<b>ROE = Net Income / Average Equity</b>. <b>ROA = Net Income / Average Assets</b>. Both use Net Income, so they move with capital structure (debt, cash, interest), but Net Income is real and hits Cash. ROA suits asset-heavy businesses like banks and insurers; ROE is the general-purpose one.'},
   {h: 'Trade-off', b: 'ROIC is capital-structure neutral, which makes it good for comparing companies, but NOPAT is hypothetical and does not appear on the statements. ROE and ROA are closer to reality but distorted by leverage.'}
  ],
  items: [
   {t:'mcq', id:'a6q1', q:'Which return metric is NOT affected by how much Debt a company uses?', opts:['ROIC','ROE','ROA','All three are affected equally'], a:0, why:'ROIC uses NOPAT (pre-interest) and capital from all sources, so financing choices do not distort it.'},
   {t:'mcq', id:'a6q2', q:'For a bank or insurance company, which metric is often most useful?', opts:['ROA','ROIC','EBITDA margin','Asset turnover'], a:0, why:'These firms earn their income from their asset base, so ROA (and ROE) are standard.'},
   {t:'mcq', id:'a6q3', q:'What is a drawback of ROIC versus ROE?', opts:['NOPAT is a hypothetical figure that does not appear on the statements','It depends heavily on leverage','It ignores taxes','It can only be used for banks'], a:0, why:'ROIC strips out financing effects, but that makes it further from the company’s actual cash and reported profit.'},
   {t:'dir', id:'a6d1', q:'A company borrows heavily and uses the cash to buy back shares. Operating Income is unchanged. What happens?', rows:[['ROIC','same'],['ROE','up'],['Shareholders’ Equity','down']], why:'Invested Capital is unchanged (Debt up, Equity down), so ROIC holds. Equity shrinks, so ROE usually rises as long as after-tax interest costs less than the return on the business.'}
  ],
  gens: ['num:roic','num:roic','num:roe']
 },
 {
  id: 'a7', title: 'Walkthroughs I: single events', icon: '1',
  learn: [
   {h: 'The method', b: 'Every walkthrough follows <b>IS, then CFS, then BS</b>. On the IS, find the pre-tax change and multiply by (1 - tax rate). On the CFS, start from that Net Income change, reverse non-cash items, then add working capital, investing and financing. On the BS, update Cash and the other items and show Assets = Liabilities + Equity. Default to a 25% tax rate unless told otherwise, and ask whether they want one step or combined steps.'},
   {h: 'The tax-shield intuition', b: 'Any tax-deductible <b>non-cash</b> expense (Depreciation, an inventory write-down) <i>raises</i> Cash by Expense x Tax Rate, because taxes fall while no cash leaves. A <b>cash</b> expense lowers Cash by Expense x (1 - Tax Rate).'},
   {h: 'Gains and losses on sales', b: 'A gain is non-cash on the IS, so you reverse it in CFO and record the <b>full sale proceeds</b> in Investing. Cash rises by the proceeds minus the tax on the gain.'}
  ],
  items: [
   {t:'mcq', id:'a7q1', q:'Depreciation DECREASES by $10 at a 25% tax rate. What happens to Cash?', opts:['Down $2.50','Up $2.50','Up $7.50','No change'], a:0, why:'Net Income rises $7.50, but you add back $10 less Depreciation: 7.5 - 10 = -2.50. The company loses part of its tax shield.'}
  ],
  gens: ['walk:opex','walk:depUp','walk:depDown','walk:sale','walk:capexDebt','walk:capexCash','dir:mix1','err:mix1','dir:mix1','err:mix1','walk:sale']
 },
 {
  id: 'a8', title: 'Walkthroughs II: working capital', icon: '2',
  learn: [
   {h: 'One step or combined?', b: 'Working capital questions often come in steps: a sale on credit, then the collection. Each step on its own can look strange (Cash falls on a sale!) but combined they make sense. Always confirm which one the interviewer wants.'},
   {h: 'Sale on credit', b: 'Revenue raises Net Income by Revenue x (1 - t), but AR rises by the full Revenue, so Cash falls by the tax owed on revenue not yet collected. When the AR is collected, Cash rises by the full amount.'},
   {h: 'Inventory', b: 'Buying Inventory is not an expense: no IS change, Cash down, Inventory up. When it is sold, COGS hits the IS and the Inventory decrease is a cash <i>inflow</i> on the CFS. Bought on credit, AP and Inventory rise together and Cash does not move.'},
   {h: 'Bills and prepayments', b: 'An invoiced expense not yet paid raises AP: the IS shows the expense, the AP increase offsets it, and Cash actually rises by the tax saving. Customer prepayments raise Deferred Revenue and Cash with no IS effect until delivery.'}
  ],
  items: [
   {t:'mcq', id:'a8q1', q:'A customer receives a $100 product but has not paid. Tax rate 25%, ignore COGS. What happens to Cash in this step?', opts:['Down $25','Up $75','Up $100','No change'], a:0, why:'Net Income +$75, AR +$100 reduces cash flow: 75 - 100 = -$25. The company owes tax on revenue it has not collected yet.'}
  ],
  gens: ['walk:creditSale','walk:collectAR','walk:apExpense','walk:payAP','walk:invBuy','walk:invSell','walk:invCredit','walk:drCollect','walk:drRecognize','walk:writeDown','dir:mix2','err:mix2','dir:mix2','err:mix2']
 },
 {
  id: 'a9', title: 'Walkthroughs III: debt and equity', icon: '3',
  learn: [
   {h: 'Raising money', b: 'Issuing Debt or Equity skips the IS. Cash goes up in Financing; Debt or Equity goes up on the BS by the same amount.'},
   {h: 'Interest and principal', b: 'Interest is a tax-deductible IS expense: Cash falls by Interest x (1 - t). Principal repayment is not on the IS and not deductible: it reduces Cash and Debt one for one in Financing.'},
   {h: 'Returning money', b: 'Common Dividends and Stock Buybacks skip the IS. Cash and Equity both fall by the full amount. Dividends go to <i>all</i> shareholders, including any just issued.'},
   {h: 'Stock-Based Compensation', b: 'SBC is a non-cash expense: Net Income falls by SBC x (1 - t), you add back the full SBC on the CFS, and Equity rises by SBC on the BS (offset by the lower Net Income). Net effect: Cash up by SBC x t, assuming it is deductible.'}
  ],
  items: [
   {t:'mcq', id:'a9q1', q:'A company with 1,000 shares issues 500 new shares, then pays $0.10 per share in Dividends. How much is paid out?', opts:['$150','$100','$50','$10'], a:0, why:'Dividends go to all 1,500 shares: 1,500 x $0.10 = $150.'},
   {t:'mcq', id:'a9q2', q:'Why does a principal repayment not affect Net Income?', opts:['It returns borrowed money rather than paying for a period cost, so it is a Financing cash flow only','It is offset by interest income','It is capitalized as an Asset','It is recorded in Other Comprehensive Income'], a:0, why:'Repaying principal just shrinks a Liability. Only interest is a cost of using the money.'}
  ],
  gens: ['walk:debtYear','walk:debtYear','walk:equity','walk:dividend','walk:buyback','walk:sbc','dir:mix3','err:mix3','dir:mix3','err:mix3']
 }
 ],
 boss: {
  id: 'aB', title: 'Boss: the accounting interview',
  chains: [
   {id:'bc1', title:'Depreciation, then the twist', steps:[
     {q:'Walk me through a $10 increase in Depreciation, 25% tax rate.', pts:['IS: Pre-Tax Income down $10, Net Income down $7.50','CFS: Net Income -$7.50, add back $10 Depreciation, Cash up $2.50','BS: Cash +$2.50, PP&E -$10, Assets -$7.50; Equity -$7.50, balances','Intuition: a non-cash expense creates a $2.50 tax shield']},
     {q:'Okay. Now what if that Depreciation is not deductible for cash taxes until a later year?', pts:['Cash taxes do not fall, so cash taxes exceed book taxes','A Deferred Tax adjustment appears on the CFS','Cash ends unchanged instead of up $2.50','Net Income still falls $7.50, since book taxes still reflect it']},
     {q:'Why do companies care so much about that $2.50?', pts:['Valuation is based on cash flow, not Net Income','Tax shields from non-cash expenses raise Free Cash Flow','Higher FCF means a higher DCF value']}
   ]},
   {id:'bc2', title:'Inventory, step by step', steps:[
     {q:'A company buys $200 of Inventory with cash. Walk me through it.', pts:['IS: no change, nothing sold yet','CFS: Inventory increase is -$200, Cash down $200','BS: Cash -$200, Inventory +$200, Assets unchanged, balances']},
     {q:'A month later it sells that inventory for $500, 25% tax. Just this step.', pts:['IS: Revenue +$500, COGS +$200, Pre-Tax +$300, Net Income +$225','CFS: Net Income +$225, Inventory decrease +$200, Cash up $425','BS: Cash +$425, Inventory -$200, Assets +$225; Equity +$225']},
     {q:'Combine both steps. What is the story?', pts:['Inventory goes up then down, net zero','Cash is up $225 overall','$300 pre-tax profit less $75 of taxes']}
   ]},
   {id:'bc3', title:'Cash vs profit', steps:[
     {q:'What is the most important financial statement, and why?', pts:['The Cash Flow Statement','Valuation is based on cash flow','The IS has non-cash items and excludes CapEx']},
     {q:'A company says EBITDA is a proxy for its cash flow. EBITDA grew 20% a year but it went bankrupt. How?', pts:['EBITDA excludes CapEx and acquisitions','It excludes interest and taxes','It excludes working capital changes and one-off costs','Any of these can make real cash flow negative']},
     {q:'So how would you measure what the business really generates?', pts:['Free Cash Flow = CFO - CapEx','It is after interest and required reinvestment','Positive, growing FCF means no outside funding needed']}
   ]},
   {id:'bc4', title:'Deal accounting', steps:[
     {q:'Your firm buys a company for $1,000. The target had $400 of book Equity, and you write up $200 of intangibles. How much Goodwill?', pts:['Goodwill = $1,000 - $400 - $200 = $400','Goodwill is the plug that keeps the BS balanced','Intangibles are recorded first, Goodwill covers the rest']},
     {q:'Why not just record the whole premium as Goodwill?', pts:['Identifiable intangibles (patents, brands, customer relationships) have separate values','Intangibles are amortized; Goodwill is not, only tested for impairment','Accounting rules require separating them']},
     {q:'How would funding that deal with Debt vs Equity show up?', pts:['Both raise Cash in Financing, no IS effect at issuance','Debt adds interest expense, lowering Net Income','Equity dilutes existing shareholders']}
   ]}
  ],
  gens: ['walk:debtYear','walk:invSell','walk:sale','walk:apExpense','err:mix2','dir:mix3']
 }
},
{id:'ev', n:2, title:'Equity Value and Enterprise Value', sub:'Concepts and calculations', soon:true},
{id:'vm', n:3, title:'Valuation methodologies', sub:'Comps, precedents, DCF and more', soon:true},
{id:'mx', n:4, title:'Metrics and multiples', sub:'EV/EBITDA, P/E, UFCF vs LFCF', soon:true},
{id:'dcf', n:5, title:'DCF: assumptions and analysis', sub:'FCF build, terminal value, conventions', soon:true},
{id:'wacc', n:6, title:'DCF: the discount rate', sub:'Cost of Equity, Beta, WACC', soon:true}
]
};
