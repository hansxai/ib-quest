// IB Quest engine: 3-statement event generator and exercise generators.
(function(){
const R = (a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick = a=>a[Math.floor(Math.random()*a.length)];
const r2 = x=>Math.round(x*100)/100;
const $ = x=>{x=r2(Math.abs(x));const d=Number.isInteger(x)?0:2;return '$'+x.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:2})};
const sd = (x,up='up',dn='down')=>Math.abs(x)<0.005?'unchanged':(x>0?up+' '+$(x):dn+' '+$(x));
const amt = (lo,hi,step=10)=>R(lo/step,hi/step)*step;
const taxR = ()=>pick([25,25,25,25,20,30,40]);

// Each event returns {key,prompt,t,NI,cash,A,L,E,is,cfs,bs,why}
function base(t){return {t,NI:0,cash:0,A:0,L:0,E:0};}
function bsLine(o,assetsTxt,leTxt){
  return assetsTxt+' Total Assets '+sd(o.A)+'. '+leTxt+' L&E '+sd(o.A)+', so the Balance Sheet balances.';
}
const EV = {
 opex(){const t=taxR(),X=amt(20,400),o=base(t);o.NI=-X*(1-t/100);o.cash=o.NI;o.A=o.cash;o.E=o.NI;
  o.prompt=`The company pays ${$(X)} in cash for an advertising campaign (an Operating Expense). Tax rate ${t}%.`;
  o.is=`Operating Expenses up ${$(X)}, so Pre-Tax Income falls ${$(X)}. Net Income falls ${$(o.NI)} after ${t}% tax.`;
  o.cfs=`Net Income is down ${$(o.NI)}. No non-cash or working capital items, so Cash is down ${$(o.cash)}.`;
  o.bs=bsLine(o,`Cash down ${$(o.cash)}.`,`Equity down ${$(o.NI)} from lower Net Income.`);
  o.why=`You spend ${$(X)} but save ${$(X*t/100)} in taxes.`;return o;},
 depUp(){const t=taxR(),D=amt(10,200),o=base(t);o.NI=-D*(1-t/100);o.cash=D*t/100;o.A=o.cash-D;o.E=o.NI;
  o.prompt=`Depreciation increases by ${$(D)}. Tax rate ${t}%.`;
  o.is=`Pre-Tax Income falls ${$(D)}; Net Income falls ${$(o.NI)}.`;
  o.cfs=`Net Income down ${$(o.NI)}, add back ${$(D)} of non-cash Depreciation: Cash up ${$(o.cash)}.`;
  o.bs=bsLine(o,`Cash up ${$(o.cash)}, Net PP&E down ${$(D)}.`,`Equity down ${$(o.NI)}.`);
  o.why=`Depreciation is non-cash but tax-deductible, so it creates a ${$(o.cash)} tax shield.`;return o;},
 depDown(){const t=taxR(),D=amt(10,200),o=base(t);o.NI=D*(1-t/100);o.cash=-D*t/100;o.A=D+o.cash;o.E=o.NI;
  o.prompt=`Depreciation DECREASES by ${$(D)}. Tax rate ${t}%.`;
  o.is=`Pre-Tax Income rises ${$(D)}; Net Income rises ${$(o.NI)}.`;
  o.cfs=`Net Income up ${$(o.NI)}, but you add back ${$(D)} less Depreciation: Cash down ${$(o.cash)}.`;
  o.bs=bsLine(o,`Cash down ${$(o.cash)}, Net PP&E up ${$(D)}.`,`Equity up ${$(o.NI)}.`);
  o.why=`The company loses a ${$(o.cash)} tax shield, so Cash falls even though profit rises.`;return o;},
 sale(){const t=taxR(),BV=amt(50,300),P=Math.max(10,BV+pick([-1,1,1])*amt(10,80)),o=base(t),G=P-BV;
  o.NI=G*(1-t/100);o.cash=o.NI-G+P;o.A=o.cash-BV;o.E=o.NI;const g=G>=0?'Gain':'Loss';
  o.prompt=`The company sells a factory with a book value of ${$(BV)} for ${$(P)} in cash. Tax rate ${t}%.`;
  o.is=`A ${$(G)} ${g} on Sale: Pre-Tax Income ${sd(G)}, Net Income ${sd(o.NI)}.`;
  o.cfs=`Net Income ${sd(o.NI)}. Reverse the non-cash ${$(G)} ${g} in CFO (${G>=0?'-':'+'}${$(G)}), then record the full ${$(P)} proceeds in Investing: Cash ${sd(o.cash)}.`;
  o.bs=bsLine(o,`Cash ${sd(o.cash)}, Net PP&E down ${$(BV)}.`,`Equity ${sd(o.NI)}.`);
  o.why=G>=0?`You receive ${$(P)} but pay tax only on the ${$(G)} gain (${$(G*t/100)}).`:`You receive ${$(P)} and get a ${$(-G*t/100)} tax benefit from the loss.`;return o;},
 capexCash(){const t=taxR(),X=amt(50,500),o=base(t);o.cash=-X;o.A=0;
  o.prompt=`The company buys ${$(X)} of new equipment with cash.`;
  o.is=`No change: CapEx is not an expense; it is depreciated over time.`;
  o.cfs=`CapEx of -${$(X)} in Investing: Cash down ${$(X)}.`;
  o.bs=`Cash down ${$(X)}, PP&E up ${$(X)}: Total Assets unchanged. Nothing changes on the L&E side, so it balances.`;
  o.why=`One Asset (Cash) becomes another (PP&E).`;return o;},
 capexDebt(){const t=taxR(),X=amt(50,500),o=base(t);o.A=X;o.L=X;
  o.prompt=`The company buys a ${$(X)} factory, funded entirely with new Debt. Initial step only.`;
  o.is=`No change.`;
  o.cfs=`CapEx -${$(X)} in Investing, Debt issuance +${$(X)} in Financing: Cash unchanged.`;
  o.bs=`PP&E up ${$(X)}, so Assets up ${$(X)}. Debt up ${$(X)}, so L&E up ${$(X)}. Balanced.`;
  o.why=`An Asset and a Liability rise together; no tax effects yet.`;return o;},
 creditSale(){const t=taxR(),Rv=amt(50,500),o=base(t);o.NI=Rv*(1-t/100);o.cash=o.NI-Rv;o.A=o.NI;o.E=o.NI;
  o.prompt=`A customer receives a ${$(Rv)} product but has not paid yet. Ignore COGS. Tax rate ${t}%.`;
  o.is=`Revenue up ${$(Rv)}, Net Income up ${$(o.NI)}.`;
  o.cfs=`Net Income +${$(o.NI)}, but the AR increase is -${$(Rv)}: Cash down ${$(o.cash)}.`;
  o.bs=bsLine(o,`Cash down ${$(o.cash)}, AR up ${$(Rv)}.`,`Equity up ${$(o.NI)}.`);
  o.why=`The company owes tax on revenue it has not collected yet.`;return o;},
 collectAR(){const t=taxR(),Rv=amt(50,500),o=base(t);o.cash=Rv;
  o.prompt=`The company collects ${$(Rv)} of Accounts Receivable from an earlier sale. This step only.`;
  o.is=`No change: the revenue was recorded earlier.`;
  o.cfs=`AR falls ${$(Rv)}, a +${$(Rv)} cash inflow: Cash up ${$(Rv)}.`;
  o.bs=`Cash up ${$(Rv)}, AR down ${$(Rv)}: Total Assets unchanged. No L&E change. Balanced.`;
  o.why=`A receivable turns into cash.`;return o;},
 apExpense(){const t=taxR(),X=amt(20,300),o=base(t);o.NI=-X*(1-t/100);o.cash=X*t/100;o.A=o.cash;o.L=X;o.E=o.NI;
  o.prompt=`An agency delivers a ${$(X)} marketing campaign and invoices the company, which will pay in 60 days. Tax rate ${t}%.`;
  o.is=`OpEx up ${$(X)}, Net Income down ${$(o.NI)}.`;
  o.cfs=`Net Income -${$(o.NI)}, AP increase +${$(X)}: Cash up ${$(o.cash)}.`;
  o.bs=bsLine(o,`Cash up ${$(o.cash)}.`,`AP up ${$(X)}, Equity down ${$(o.NI)}.`);
  o.why=`The company gets the tax deduction now but has not paid the bill.`;return o;},
 payAP(){const t=taxR(),X=amt(20,300),o=base(t);o.cash=-X;o.A=-X;o.L=-X;
  o.prompt=`The company pays a ${$(X)} supplier invoice it recorded in Accounts Payable last quarter. This step only.`;
  o.is=`No change: the expense was recorded earlier.`;
  o.cfs=`AP falls ${$(X)}, a -${$(X)} cash outflow: Cash down ${$(X)}.`;
  o.bs=`Cash down ${$(X)}, so Assets down ${$(X)}. AP down ${$(X)}, so L&E down ${$(X)}. Balanced.`;
  o.why=`The bill is finally paid; the tax benefit came in the earlier period.`;return o;},
 invBuy(){const t=taxR(),I=amt(50,400),o=base(t);o.cash=-I;
  o.prompt=`The company buys ${$(I)} of Inventory with cash.`;
  o.is=`No change: nothing sold yet.`;
  o.cfs=`Inventory increase is -${$(I)}: Cash down ${$(I)}.`;
  o.bs=`Cash down ${$(I)}, Inventory up ${$(I)}: Assets unchanged, L&E unchanged. Balanced.`;
  o.why=`Cash becomes Inventory.`;return o;},
 invSell(){const t=taxR(),I=amt(50,300),S=I+amt(50,300),o=base(t);o.NI=(S-I)*(1-t/100);o.cash=o.NI+I;o.A=o.NI;o.E=o.NI;
  o.prompt=`The company sells Inventory that cost ${$(I)} for ${$(S)} in cash. Tax rate ${t}%. This step only.`;
  o.is=`Revenue +${$(S)}, COGS +${$(I)}, Pre-Tax +${$(S-I)}, Net Income up ${$(o.NI)}.`;
  o.cfs=`Net Income +${$(o.NI)}, Inventory decrease +${$(I)}: Cash up ${$(o.cash)}.`;
  o.bs=bsLine(o,`Cash up ${$(o.cash)}, Inventory down ${$(I)}.`,`Equity up ${$(o.NI)}.`);
  o.why=`You recover the ${$(I)} spent on Inventory plus the after-tax profit.`;return o;},
 invCredit(){const t=taxR(),I=amt(50,400),o=base(t);o.A=I;o.L=I;
  o.prompt=`The company buys ${$(I)} of Inventory on credit from a supplier.`;
  o.is=`No change.`;
  o.cfs=`Inventory increase -${$(I)}, AP increase +${$(I)}: they offset, Cash unchanged.`;
  o.bs=`Inventory up ${$(I)}, so Assets up ${$(I)}. AP up ${$(I)}, so L&E up ${$(I)}. Balanced.`;
  o.why=`Goods arrive, cash has not left yet.`;return o;},
 drCollect(){const t=taxR(),Rv=amt(50,600),o=base(t);o.cash=Rv;o.A=Rv;o.L=Rv;
  o.prompt=`A SaaS company collects ${$(Rv)} upfront for a service it will deliver over the next year. Collection step only.`;
  o.is=`No change: nothing delivered yet.`;
  o.cfs=`Deferred Revenue increase +${$(Rv)}: Cash up ${$(Rv)}.`;
  o.bs=`Cash up ${$(Rv)}, Assets up ${$(Rv)}. Deferred Revenue up ${$(Rv)}, L&E up ${$(Rv)}. Balanced.`;
  o.why=`Cash in, obligation created.`;return o;},
 drRecognize(){const t=taxR(),Rv=amt(100,600),C=amt(10,Math.min(200,Rv-20)),o=base(t);o.NI=(Rv-C)*(1-t/100);o.cash=o.NI;o.A=o.NI;o.E=o.NI;
  o.prompt=`A SaaS company bills and collects ${$(Rv)} upfront for a 1-year contract, then delivers it with ${$(C)} of cash delivery costs. Combine the full year. Tax rate ${t}%.`;
  o.is=`Revenue +${$(Rv)}, Cost of Sales +${$(C)}, Net Income up ${$(o.NI)}.`;
  o.cfs=`Net Income +${$(o.NI)}. Deferred Revenue rises ${$(Rv)} then falls ${$(Rv)}: net zero. Cash up ${$(o.cash)}.`;
  o.bs=bsLine(o,`Cash up ${$(o.cash)}.`,`Deferred Revenue back to zero, Equity up ${$(o.NI)}.`);
  o.why=`Over the full year it is a simple ${$(Rv-C)} pre-tax profit, taxed.`;return o;},
 writeDown(){const t=taxR(),W=amt(20,300),o=base(t);o.NI=-W*(1-t/100);o.cash=W*t/100;o.A=o.cash-W;o.E=o.NI;
  o.prompt=`The company writes down ${$(W)} of obsolete Inventory. Assume it is tax-deductible. Tax rate ${t}%.`;
  o.is=`COGS (or a write-down line) up ${$(W)}, Net Income down ${$(o.NI)}.`;
  o.cfs=`Net Income -${$(o.NI)}, add back the non-cash ${$(W)} write-down: Cash up ${$(o.cash)}.`;
  o.bs=bsLine(o,`Cash up ${$(o.cash)}, Inventory down ${$(W)}.`,`Equity down ${$(o.NI)}.`);
  o.why=`A non-cash, deductible expense: a ${$(o.cash)} tax shield.`;return o;},
 debtYear(){const t=taxR(),P=amt(100,500,50),r=pick([5,8,10]),k=pick([0,0,10,20]),o=base(t),I=P*r/100;
  o.NI=-I*(1-t/100);o.cash=P+o.NI-P*k/100;o.A=o.cash;o.L=P*(1-k/100);o.E=o.NI;
  o.prompt=`The company issues ${$(P)} of Debt at ${r}% interest${k?` with ${k}% principal repaid at year-end`:''}. Walk through the full first year, combined. Tax rate ${t}%.`;
  o.is=`Interest ${$(I)}: Net Income down ${$(o.NI)}.`;
  o.cfs=`Net Income -${$(o.NI)}, Debt issued +${$(P)}${k?`, principal repaid -${$(P*k/100)}`:''}: Cash up ${$(o.cash)}.`;
  o.bs=bsLine(o,`Cash up ${$(o.cash)}.`,`Debt up ${$(o.L)}, Equity down ${$(o.NI)}.`);
  o.why=`New funding of ${$(P)}, minus after-tax interest${k?' and the principal repaid':''}.`;return o;},
 equity(){const t=taxR(),N=amt(100,1000,100),p=pick([1,2,5,10]),o=base(t),X=N*p;o.cash=X;o.A=X;o.E=X;
  o.prompt=`The company issues ${N.toLocaleString()} new shares at ${$(p)} each.`;
  o.is=`No change: issuing stock is not income.`;
  o.cfs=`Stock issuance +${$(X)} in Financing: Cash up ${$(X)}.`;
  o.bs=`Cash up ${$(X)}, Assets up ${$(X)}. Common Stock (Equity) up ${$(X)}. Balanced.`;
  o.why=`New owners contribute ${$(X)} of capital.`;return o;},
 dividend(){const t=taxR(),sh=amt(500,3000,500),d=pick([0.1,0.2,0.5]),o=base(t),X=sh*d;o.cash=-X;o.A=-X;o.E=-X;
  o.prompt=`The company has ${sh.toLocaleString()} shares and pays a Dividend of ${$(d)} per share.`;
  o.is=`No change: Common Dividends do not hit the IS.`;
  o.cfs=`Dividends -${$(X)} in Financing: Cash down ${$(X)}.`;
  o.bs=`Cash down ${$(X)}. Equity (Retained Earnings) down ${$(X)}. Balanced.`;
  o.why=`Cash returned to all shareholders.`;return o;},
 buyback(){const t=taxR(),X=amt(50,500),o=base(t);o.cash=-X;o.A=-X;o.E=-X;
  o.prompt=`The company repurchases ${$(X)} of its own stock.`;
  o.is=`No change.`;
  o.cfs=`Repurchase -${$(X)} in Financing: Cash down ${$(X)}.`;
  o.bs=`Cash down ${$(X)}. Equity (Treasury Stock) down ${$(X)}. Balanced.`;
  o.why=`Cash returned to shareholders; share count falls.`;return o;},
 sbc(){const t=taxR(),X=amt(20,300),o=base(t);o.NI=-X*(1-t/100);o.cash=X*t/100;o.A=o.cash;o.E=o.cash;
  o.prompt=`The company records ${$(X)} of Stock-Based Compensation. Assume it is tax-deductible now. Tax rate ${t}%.`;
  o.is=`OpEx up ${$(X)}, Net Income down ${$(o.NI)}.`;
  o.cfs=`Net Income -${$(o.NI)}, add back ${$(X)} of non-cash SBC: Cash up ${$(o.cash)}.`;
  o.bs=bsLine(o,`Cash up ${$(o.cash)}.`,`Equity up ${$(X)} for the shares granted and down ${$(o.NI)} from Net Income, net up ${$(o.cash)}.`);
  o.why=`Paid in stock instead of cash, with a ${$(o.cash)} tax saving.`;return o;}
};
const MIX = {mix1:['opex','depUp','depDown','sale','capexCash','capexDebt'],
  mix2:['creditSale','collectAR','apExpense','payAP','invBuy','invSell','invCredit','drCollect','drRecognize','writeDown'],
  mix3:['debtYear','equity','dividend','buyback','sbc']};
const ALLEV = Object.keys(EV);
function event(k){if(MIX[k])k=pick(MIX[k]);const o=EV[k]();o.key=k;
  ['NI','cash','A','L','E'].forEach(f=>o[f]=r2(o[f]));
  if(Math.abs(o.A-o.L-o.E)>0.01)console.warn('unbalanced',k,o);return o;}

const dirOf = x=>Math.abs(x)<0.005?'same':(x>0?'up':'down');

// ---- generators: return exercise objects ----
const G = {};
G.walk = k=>{const e=event(k);return {t:'walk',id:'g:walk:'+e.key,e,
  q:e.prompt, fields:[['Net Income','NI'],['Cash','cash'],['Total Assets','A']]};};
G.dir = k=>{const e=event(k);const rows=[['Net Income',dirOf(e.NI)],['Cash',dirOf(e.cash)],['Total Assets',dirOf(e.A)],['Total Liabilities',dirOf(e.L)]];
  return {t:'dir',id:'g:dir:'+k,q:e.prompt+' Which way does each move?',rows,why:e.is+' '+e.cfs};};
G.err = k=>{
  for(let tries=0;tries<20;tries++){const e=event(k);const t=e.t;
   const lines=[`Income Statement: Net Income ${sd(e.NI)}`,`Cash Flow Statement: Cash ${sd(e.cash)}`,`Balance Sheet: Assets ${sd(e.A)}, Liabilities ${sd(e.L)}, Equity ${sd(e.E)}`];
   const muts=[];
   const pre = e.NI/(1-t/100);
   if(Math.abs(e.NI)>0.005) muts.push([0,`Income Statement: Net Income ${sd(pre)}`,'Net Income must be after tax: multiply the pre-tax change by (1 - '+t+'%).']);
   if(Math.abs(e.NI)>0.005) muts.push([0,`Income Statement: Net Income ${sd(-e.NI)}`,'The sign is wrong on Net Income.']);
   if(Math.abs(e.cash-e.NI)>0.005) muts.push([1,`Cash Flow Statement: Cash ${sd(e.NI)}`,'Cash does not equal Net Income here: you must adjust for non-cash, working capital, investing or financing items.']);
   if(Math.abs(e.cash)>0.005) muts.push([1,`Cash Flow Statement: Cash ${sd(-e.cash)}`,'The direction of the cash change is wrong.']);
   if(Math.abs(e.E-e.NI)<0.005 && Math.abs(e.NI)>0.005) muts.push([2,`Balance Sheet: Assets ${sd(e.A)}, Liabilities ${sd(e.L)}, Equity ${sd(e.NI/(1-t/100))}`,'Equity changes by the after-tax Net Income, and the BS would not balance.']);
   if(!muts.length)continue;
   const [i,txt,why]=pick(muts);const L=[...lines];L[i]=txt;
   return {t:'error',id:'g:err:'+k,q:e.prompt+' Tap the line that is wrong.',lines:L,bad:i,why:why+' Correct: '+lines[i]+'.'};
  }
  return G.dir(k);
};
// numeric drills
const N = {
 fcf(){const cfo=amt(100,900),cx=amt(20,cfo-20);return {q:`CFO is ${$(cfo)} and CapEx is ${$(cx)}. What is Free Cash Flow?`,a:cfo-cx,why:`FCF = CFO - CapEx = ${$(cfo)} - ${$(cx)} = ${$(cfo-cx)}.`};},
 ebitda(){const oi=amt(50,600),da=amt(10,200);return {q:`Operating Income is ${$(oi)} and D&A on the Cash Flow Statement is ${$(da)}. EBITDA?`,a:oi+da,why:`EBITDA = Operating Income + D&A = ${$(oi+da)}.`};},
 owc(){const ar=amt(50,300),inv=amt(0,300),pre=amt(0,60),ap=amt(30,250),acc=amt(10,120),dr=amt(0,200),cash=amt(100,800),debt=amt(100,900);
  const w=ar+inv+pre-ap-acc-dr;return {q:`AR ${$(ar)}, Inventory ${$(inv)}, Prepaid ${$(pre)}, Cash ${$(cash)}; AP ${$(ap)}, Accrued Expenses ${$(acc)}, Deferred Revenue ${$(dr)}, Debt ${$(debt)}. What is Operating Working Capital? (Use a minus sign if negative.)`,a:w,why:`Exclude Cash and Debt. (${$(ar)} + ${$(inv)} + ${$(pre)}) - (${$(ap)} + ${$(acc)} + ${$(dr)}) = ${w<0?'-':''}${$(w)}.`};},
 dwc(){const items=[['Accounts Receivable',-1],['Inventory',-1],['Accounts Payable',1],['Deferred Revenue',1],['Accrued Expenses',1],['Prepaid Expenses',-1]];
  const a=pick(items),b=pick(items.filter(x=>x!==a)),x=amt(10,150)*pick([1,-1]),y=amt(10,150)*pick([1,-1]);
  const v=a[1]*x+b[1]*y;const w=n=>n>0?`rises ${$(n)}`:`falls ${$(n)}`;
  return {q:`${a[0]} ${w(x)} and ${b[0]} ${w(y)}. What is the combined cash flow impact on the CFS? (Use a minus sign if it is an outflow.)`,a:v,why:`Asset up = cash outflow; Liability up = cash inflow. ${a[0]}: ${a[1]*x>=0?'+':'-'}${$(x)}. ${b[0]}: ${b[1]*y>=0?'+':'-'}${$(y)}. Total ${v<0?'-':'+'}${$(v)}.`};},
 nol(){const n=amt(100,2000,100),t=taxR();return {q:`A company has a ${$(n)} Net Operating Loss balance and a ${t}% tax rate. Roughly how big is the NOL part of its Deferred Tax Asset?`,a:n*t/100,why:`DTA from NOLs is about NOL x Tax Rate = ${$(n)} x ${t}% = ${$(n*t/100)}.`};},
 aftertax(){const x=amt(10,500),t=taxR(),s=pick([1,-1]);return {q:`Pre-Tax Income ${s>0?'rises':'falls'} by ${$(x)} at a ${t}% tax rate. By how much does Net Income change? (Minus sign if it falls.)`,a:s*x*(1-t/100),why:`${$(x)} x (1 - ${t}%) = ${$(x*(1-t/100))}.`};},
 goodwill(){const pp=amt(500,3000,100),bv=amt(100,pp-200,50),it=amt(0,Math.max(0,pp-bv-50),50);return {q:`You acquire a company for ${$(pp)}. Its book Equity is ${$(bv)} and you write up ${$(it)} of Other Intangible Assets. How much Goodwill is created?`,a:pp-bv-it,why:`Goodwill = Price - Book Equity - New Intangibles = ${$(pp)} - ${$(bv)} - ${$(it)} = ${$(pp-bv-it)}.`};},
 roic(){const oi=amt(100,800),t=taxR(),ic=amt(Math.ceil(oi*2/100)*100,oi*10,100);const v=oi*(1-t/100)/ic*100;
  return {q:`Operating Income ${$(oi)}, tax rate ${t}%, average Invested Capital ${$(ic)}. What is ROIC in %? (Round to 1 decimal.)`,a:Math.round(v*10)/10,tol:0.11,unit:'%',why:`NOPAT = ${$(oi)} x (1 - ${t}%) = ${$(oi*(1-t/100))}. ROIC = NOPAT / IC = ${(Math.round(v*10)/10)}%.`};},
 roe(){const ni=amt(20,400),e0=amt(400,2000,100),e1=e0+amt(0,200,20);const v=ni/((e0+e1)/2)*100;
  return {q:`Net Income ${$(ni)}. Equity was ${$(e0)} at the start of the year and ${$(e1)} at the end. ROE in %? (1 decimal.)`,a:Math.round(v*10)/10,tol:0.11,unit:'%',why:`Average Equity = ${$((e0+e1)/2)}. ROE = ${$(ni)} / ${$((e0+e1)/2)} = ${Math.round(v*10)/10}%.`};}
};
G.num = k=>{const n=N[k]();return Object.assign({t:'num',id:'g:num:'+k},n,{a:r2(n.a)});};
function gen(spec){const [t,k]=spec.split(':');return G[t](k);}

// mental math sprint question (4 options)
function sprint(){
 const kinds=[
  ()=>{const x=amt(10,400),t=taxR();return [`${$(x)} pre-tax at ${t}% tax: after-tax?`,x*(1-t/100)];},
  ()=>{const x=amt(10,400),t=taxR();return [`Tax shield on ${$(x)} of Depreciation at ${t}%?`,x*t/100];},
  ()=>{const a=amt(100,900),b=amt(10,a-10);return [`CFO ${$(a)} - CapEx ${$(b)} = FCF?`,a-b];},
  ()=>{const n=amt(100,1000,100),t=taxR();return [`NOL ${$(n)} at ${t}%: DTA?`,n*t/100];},
  ()=>{const x=amt(20,400),t=taxR();return [`Sale of ${$(x)} on credit at ${t}% tax: change in Cash?`,-x*t/100];},
  ()=>{const p=pick([5,8,10,12,15]),x=amt(100,800,50);return [`${p}% of ${$(x)}?`,x*p/100];},
  ()=>{const a=pick([8,10,12,15,20]),b=amt(20,200,10);return [`EBITDA ${$(b)} x ${a} = EV?`,a*b];}
 ];
 const [q,a]=pick(kinds)();const ans=r2(a);const s=new Set([ans]);
 const alt=[ans*2,ans/2,ans+pick([5,10,25]),ans-pick([5,10,25]),-ans,ans*1.25,ans*0.75];
 while(s.size<4){s.add(r2(pick(alt)));}
 const opts=[...s].sort(()=>Math.random()-0.5);
 const f=x=>(x<0?'-':'')+$(x);
 return {q,opts:opts.map(f),a:opts.indexOf(ans)};
}
window.ENGINE={gen,sprint,event,$:$};
})();
