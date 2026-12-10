/* Question bank for the practice page and the self-tests.
   Questions are in English (the exam language); explanations are in Arabic.
   The questions are written for this guide, they are NOT the professor's questions. */
(function () {
  var B = [];
  function Q(id, topic, q, opts, ans, exp) { B.push({ id: id, topic: topic, q: q, o: opts, a: ans, e: exp }); }

  /* ---------- 1. Basics ---------- */
  Q("b01", "basics", "Which pair are the primary users of financial statements?",
    ["Investors and lenders", "Customers and competitors", "Employees and the community", "Suppliers and tax inspectors"], 0,
    "المستخدمين الأساسيين هم المستثمرين (ومعاهم المحللين) والمقرضين.");
  Q("b02", "basics", "Finance is mainly concerned with:",
    ["Recording transactions according to standards", "How funds for a business are raised and invested", "Calculating the tax due each year", "Checking that the accounts are correct"], 1,
    "التمويل بيقرر نجيب الفلوس منين ونحطها فين. تسجيل العمليات ده شغل المحاسبة.");
  Q("b03", "basics", "Accounting is often called 'the language of business' because:",
    ["It is written only in English", "It communicates financial information that people use to make decisions", "It is required by law in every country", "It predicts the future exactly"], 1,
    "المحاسبة بتوصل المعلومات المالية بشكل مفهوم عشان الناس تاخد قرارات.");
  Q("b04", "basics", "Which phase of management operations does NOT involve third parties?",
    ["Funding", "Procurement", "Production", "Sales"], 2,
    "الإنتاج داخلي: بيحول المدخلات لمنتجات. أما التمويل والشراء والبيع ففيهم أطراف خارجية.");
  Q("b05", "basics", "A company receives a bank loan of 50,000 in cash. Which statement is correct?",
    ["Revenue increases by 50,000", "Cash and liabilities both increase by 50,000", "Equity increases by 50,000", "An expense of 50,000 is recorded"], 1,
    "القرض مصدر تمويل مش إيراد. الكاش بيزيد والالتزام بيزيد بنفس المبلغ.");
  Q("b06", "basics", "Which feature is typical of debt but NOT of equity?",
    ["It must be repaid by the maturity date", "The provider becomes an owner", "Returns depend on approved dividends", "It carries the highest risk for the provider"], 0,
    "الدين لازم يتسدد في ميعاده وبيدي فايدة. حقوق الملكية مفيهاش التزام بالسداد وبتديك ملكية.");
  Q("b07", "basics", "Which statement about a limited company is correct?",
    ["It is not separate from its owners", "Owners' liability is limited to their share capital", "It stops existing when an owner leaves", "It has no reporting obligations"], 1,
    "الشركة المحدودة كيان قانوني منفصل، والمساهم بيخسر اللي حطه بس لو الشركة وقعت.");
  Q("b08", "basics", "The going-concern assumption means that:",
    ["The company will be sold next year", "The company is expected to continue operating for an indefinite period", "All assets are valued at market price", "The company has no debts"], 1,
    "بنفترض إن الشركة هتفضل شغالة لمدة غير محددة.");
  Q("b09", "basics", "Dividends are normally:",
    ["Proposed by the board and approved by the shareholders", "Paid to lenders", "An expense of the company", "Paid only in cash, never in shares"], 0,
    "مجلس الإدارة بيقترح والمساهمين بيوافقوا. والتوزيعات مش مصروف، هي توزيع من الأرباح. وممكن تبقى أسهم أو أصول تانية.");
  Q("b10", "basics", "Accountability in accounting means:",
    ["Making a profit every year", "The duty to give an account of the actions for which one is responsible", "Following only tax rules", "Keeping information secret"], 1,
    "المسؤولية عن تقديم حساب عن الأفعال.");
  Q("b11", "basics", "Compared with financial accounting, management accounting:",
    ["Has external users and compulsory standards", "Is tailored to managers' needs and has no compulsory rules", "Produces the annual report", "Is the focus of this course"], 1,
    "المحاسبة الإدارية داخلية للمديرين ومن غير قواعد إلزامية. تركيز المادة على المحاسبة المالية.");
  Q("b12", "basics", "The ultimate objective of a company is usually described as:",
    ["Maximising its number of employees", "Creating value, that is increasing the owners' wealth", "Avoiding all risks", "Paying as little tax as possible"], 1,
    "الهدف النهائي هو خلق قيمة وزيادة ثروة المالك.");
  Q("b13", "basics", "In this course, 'long-term' means:",
    ["More than one year", "More than five years", "Less than one year", "Exactly ten years"], 0,
    "طويل الأجل = أكتر من سنة. قصير الأجل = سنة أو أقل.");
  Q("b14", "basics", "Interest paid to a lender compensates the lender mainly for:",
    ["Owning part of the company", "Giving up other uses of the money and for the risk taken", "The company's profit", "Tax paid by the company"], 1,
    "الفايدة بتعوض عن التنازل عن استثمارات تانية، وعن المخاطرة (وعن التضخم).");
  Q("b15", "basics", "Equity-oriented users (investors and analysts) mainly want to know:",
    ["The value of the company and the return and risk of owning it", "Whether the company will pay them back by a fixed date", "How much tax is due", "The bonus of managers"], 0,
    "المهتمين بحقوق الملكية بيسألوا: أشتري ولا أبيع ولا أحتفظ؟ أما المقرض فبيسأل: هيسدد ولا لأ؟");
  Q("b16", "basics", "Lenders are called debt-oriented users because they mainly care about:",
    ["Share price", "Creditworthiness: whether the loan will be repaid", "The company's brand", "Dividends"], 1,
    "المقرض يهمه القدرة على السداد وتجنب القروض المتعثرة.");
  Q("b17", "basics", "A sole proprietorship differs from a limited company because:",
    ["It is a legal entity separate from the owner", "The owner has unlimited liability", "It must publish an audited annual report", "Its life continues when the owner changes"], 1,
    "صاحب المشروع الفردي مسؤوليته غير محدودة وهو مش كيان منفصل.");
  Q("b18", "basics", "Which of the following is a typical question of a supplier reading the accounts?",
    ["Will the company pay me on time?", "How much dividend will I receive?", "What is the tax rate?", "Is the share price rising?"], 0,
    "المورد يهمه هل هيتدفعله. ده بيعتمد على السيولة.");

  /* ---------- 2. Financial statements ---------- */
  Q("s01", "statements", "A company sells goods on credit for 8,000. At the sale:",
    ["Revenue and cash both increase", "Revenue and trade receivables both increase", "Only cash increases", "Nothing is recorded until the customer pays"], 1,
    "الإيراد بيتسجل لما البيع يتم، مش لما الكاش يدخل. الكاش ما اتغيرش.");
  Q("s02", "statements", "The customer pays the 8,000 one month later. What is the effect?",
    ["New revenue of 8,000", "Cash +8,000 and receivables -8,000", "An expense of 8,000", "Equity increases by 8,000"], 1,
    "التحصيل بيحول المدينين لكاش. الإيراد اتسجل قبل كده.");
  Q("s03", "statements", "A company pays 5,000 in cash for inventory that has not been used yet. What happens?",
    ["Expense +5,000", "Cash -5,000 and inventory +5,000; no expense yet", "Revenue -5,000", "Liability +5,000"], 1,
    "المخزون أصل. بيبقى مصروف لما يتستهلك أو يتباع.");
  Q("s04", "statements", "An expense is best defined as:",
    ["Any payment of cash", "A resource that has been consumed in the period", "Any purchase of an asset", "A loan repayment"], 1,
    "المصروف = اللي اتستهلك، مش اللي اتدفع.");
  Q("s05", "statements", "Materials worth 100 are bought. 30 are used in the year and 60 are paid for. The expense for materials is:",
    ["100", "60", "30", "70"], 2,
    "المصروف هو المستهلك: 30. التكلفة 100، والمدفوع 60، والباقي 40 payable.");
  Q("s06", "statements", "The accounting equation is:",
    ["Assets = Liabilities + Owners' equity", "Assets = Liabilities - Owners' equity", "Assets + Liabilities = Equity", "Revenue = Assets + Expenses"], 0,
    "الأصول = الخصوم + حقوق الملكية.");
  Q("s07", "statements", "The balance sheet is prepared 'as at' a date, while the income statement is prepared 'for the year', because:",
    ["The balance sheet shows a position at one moment; the income statement shows flows over a period", "They use different currencies", "The balance sheet is optional", "The income statement is audited and the balance sheet is not"], 0,
    "الميزانية صورة ثابتة في لحظة. قائمة الدخل بتقيس تدفقات على فترة كاملة.");
  Q("s08", "statements", "Net income is equal to:",
    ["Revenues - Expenses", "Revenues - Cash paid", "Assets - Liabilities", "Cash received - Cash paid"], 0,
    "صافي الربح = الإيرادات - المصروفات. مش فرق الكاش.");
  Q("s09", "statements", "A machine costs 90,000 and has a useful life of 6 years. Annual depreciation is:",
    ["90,000", "15,000", "6,000", "540,000"], 1,
    "90,000 / 6 = 15,000 في السنة.");
  Q("s10", "statements", "An asset cost 200,000. Accumulated depreciation is 30,000. Its net book value is:",
    ["230,000", "30,000", "170,000", "200,000"], 2,
    "NBV = التكلفة - مجمع الإهلاك = 170,000.");
  Q("s11", "statements", "Depreciation reduces profit but not cash in the period because:",
    ["It is a non-cash expense: the cash left when the asset was bought", "It is paid next year", "It is not a real cost", "It increases revenue"], 0,
    "الإهلاك توزيع لتكلفة أصل اتدفع قبل كده. مفيش كاش بيخرج وقت تسجيله.");
  Q("s12", "statements", "Which of the following is normally NOT depreciated?",
    ["Machinery", "Vehicles", "Land", "Laptops"], 2,
    "الأرض ما بتتهلكش. سلايد الإهلاك بيستثنيها.");
  Q("s13", "statements", "Amortisation is the term used for spreading the cost of:",
    ["Tangible assets", "Intangible assets such as software or patents", "Inventory", "Loans"], 1,
    "الإهلاك للملموس، والاستنفاد (amortisation) لغير الملموس.");
  Q("s14", "statements", "On 1 November a company pays 12,000 for insurance covering 12 months. At 31 December the prepaid insurance (asset) is:",
    ["12,000", "2,000", "10,000", "0"], 2,
    "عدى شهرين: المصروف 2,000، والمتبقي 10,000 أصل (prepaid).");
  Q("s15", "statements", "Profit before tax is 80,000 and the tax rate is 30%. Net income is:",
    ["24,000", "56,000", "50,000", "80,000"], 1,
    "الضريبة 24,000، وصافي الربح 80,000 - 24,000 = 56,000.");
  Q("s16", "statements", "Income tax of the year has not been paid at the year end. It appears:",
    ["Only in the income statement", "As an expense in the income statement and a liability in the balance sheet", "Only in the balance sheet as an asset", "Nowhere"], 1,
    "بتظهر مرتين: مصروف، والتزام (tax payable).");
  Q("s17", "statements", "EBITDA is obtained by deducting from revenues:",
    ["Materials, services and labour", "Depreciation and interest", "Tax only", "Dividends"], 0,
    "EBITDA = الإيرادات - المواد - الخدمات - العمالة، قبل الإهلاك والفوايد والضرايب.");
  Q("s18", "statements", "EBIT equals:",
    ["EBITDA - depreciation and amortisation", "EBITDA - tax", "Net income + tax", "Revenues - interest"], 0,
    "EBIT = EBITDA - الإهلاك. وده نفسه operating profit.");
  Q("s19", "statements", "Which item is a current liability?",
    ["Bank loan repayable in 5 years", "Trade payables due in 60 days", "Share capital", "Land"], 1,
    "الالتزام المتداول يستحق خلال سنة.");
  Q("s20", "statements", "Trade payables are considered a source of finance because:",
    ["The supplier allows the company to pay later, so the cash stays in the business", "They are an asset", "They increase revenue", "They are paid immediately"], 0,
    "المورد سابلك تأجل الدفع، فالسيولة فضلت جوه الشركة لحد ميعاد السداد.");
  Q("s21", "statements", "In the cash flow statement, buying a machine for cash is a(n):",
    ["Operating activity", "Investing activity", "Financing activity", "Non-cash item"], 1,
    "شراء أصول طويلة الأجل = investing.");
  Q("s22", "statements", "Receiving a new bank loan is classified in the cash flow statement as:",
    ["Operating", "Investing", "Financing", "Revenue"], 2,
    "القروض ورأس المال والتوزيعات والسداد = financing.");
  Q("s23", "statements", "Retained earnings are:",
    ["Profits of past years not distributed to shareholders", "Cash in the bank", "Loans from the owners", "Unpaid wages"], 0,
    "أرباح سنين فاتت ما اتوزعتش، وهي جزء من حقوق الملكية.");
  Q("s24", "statements", "Goodwill is recorded when:",
    ["A company buys another company for more than the value of its net identifiable assets", "A company has loyal customers but has not bought anything", "A loan is repaid", "A machine is sold"], 0,
    "الشهرة بتظهر في الشراء بسعر أعلى من قيمة الأصول المحددة ناقص الالتزامات.");
  Q("s25", "statements", "IFRS are issued by:",
    ["IASB", "FASB", "The tax authority", "The Italian government"], 0,
    "IASB (لندن). أما FASB فمعايير أمريكا.");
  Q("s26", "statements", "Profit can be higher than cash flow in a year mainly because of:",
    ["Credit sales not yet collected and non-cash expenses such as depreciation", "Cash sales", "Paying wages immediately", "Receiving a loan"], 0,
    "المبيعات الآجلة بتزود الربح من غير كاش، والإهلاك بينقص الربح من غير خروج كاش.");
  Q("s27", "statements", "In a sources and uses statement, which item is a SOURCE of funds?",
    ["Inventories", "Receivables", "Bank loans", "Cash"], 2,
    "المصادر: الإيرادات، حقوق الملكية، الالتزامات. الاستخدامات: الأصول والمصروفات.");
  Q("s28", "statements", "Wages for the year are 28,000, of which 25,000 are paid. In the financial statements:",
    ["Expense 25,000", "Expense 28,000 and wages payable 3,000", "Expense 3,000", "No expense because not all was paid"], 1,
    "المصروف = المستهلك = 28,000. والـ3,000 التزام.");
  Q("s29", "statements", "Which is an intangible asset?",
    ["Software licence", "Delivery van", "Inventory", "Cash at bank"], 0,
    "برامج، براءات اختراع، تراخيص، علامات تجارية، شهرة.");
  Q("s30", "statements", "The net income of the year appears in the balance sheet as:",
    ["An asset", "An increase in equity", "A liability", "Revenue"], 1,
    "الربح بيزود حقوق الملكية.");
  Q("s31", "statements", "Which pair is correct?",
    ["Cost = acquisition; expense = consumption", "Cost = consumption; expense = acquisition", "Cost = cash paid; expense = cash received", "Cost = expense = payment"], 0,
    "Cost اقتناء، Expense استهلاك، Payment خروج كاش.");

  /* ---------- 3. Practice: effects of transactions and short calculations ---------- */
  Q("p01", "practice", "Sales are 100,000, 60% collected in cash and the rest on credit. Receivables created by the sales are:",
    ["60,000", "40,000", "100,000", "0"], 1,
    "40% آجل = 40,000.");
  Q("p02", "practice", "Opening cash 50,000. Cash sales 30,000; paid to suppliers 12,000; machine bought for cash 20,000; bank loan received 10,000. Closing cash is:",
    ["58,000", "48,000", "78,000", "68,000"], 0,
    "50 + 30 - 12 - 20 + 10 = 58 (ألف).");
  Q("p03", "practice", "Purchases are 80,000, 60% on credit. Later 20,000 is paid to suppliers. Trade payables at year end are:",
    ["48,000", "28,000", "32,000", "60,000"], 1,
    "الآجل 48,000 - المدفوع 20,000 = 28,000.");
  Q("p04", "practice", "Opening inventory 6,000; purchases 40,000; closing inventory 8,000. Cost of goods sold is:",
    ["38,000", "42,000", "40,000", "46,000"], 0,
    "COGS = 6,000 + 40,000 - 8,000 = 38,000.");
  Q("p05", "practice", "Equipment costs 40,000: 25% is paid in cash and the rest is due within a year. The liability recorded is:",
    ["10,000", "30,000", "40,000", "0"], 1,
    "الكاش 10,000 والباقي 30,000 التزام قصير الأجل.");
  Q("p06", "practice", "Revenue 200,000; materials used 80,000; labour 40,000; depreciation 20,000; interest 10,000; tax rate 25%. Net income is:",
    ["50,000", "37,500", "60,000", "45,000"], 1,
    "EBITDA 80,000 → EBIT 60,000 → EBT 50,000 → الضريبة 12,500 → صافي 37,500.");
  Q("p07", "practice", "Using the figures of the previous question, EBIT (operating profit) is:",
    ["80,000", "60,000", "50,000", "37,500"], 1,
    "EBIT = 80,000 - 20,000 = 60,000.");
  Q("p08", "practice", "Liabilities are 120,000 and owners' equity is 80,000. Total assets are:",
    ["40,000", "200,000", "120,000", "80,000"], 1,
    "الأصول = 120,000 + 80,000.");
  Q("p09", "practice", "Depreciation of 10,000 is recorded for the year. The effect on cash is:",
    ["Cash falls by 10,000", "Cash rises by 10,000", "No effect on cash", "Cash falls by 20,000"], 2,
    "الإهلاك مصروف بلا كاش.");
  Q("p10", "practice", "Interest of 3,000 has accrued on a loan but is unpaid at year end. The company records:",
    ["Nothing", "An expense of 3,000 and an interest payable liability of 3,000", "Revenue of 3,000", "A reduction of cash of 3,000"], 1,
    "المصروف اتستهلك فيتسجل، وما اتدفعش فيبقى التزام.");
  Q("p11", "practice", "A customer pays 5,000 owed from last year. Total assets:",
    ["Increase by 5,000", "Decrease by 5,000", "Do not change", "Double"], 2,
    "الكاش +5,000 والمدينين -5,000. تغيّر تركيبة الأصول بس.");
  Q("p12", "practice", "The owner puts 30,000 of his own cash into the company. The effect is:",
    ["Assets +30,000 and equity +30,000", "Assets +30,000 and liabilities +30,000", "Revenue +30,000", "Expense +30,000"], 0,
    "رأس مال جديد: كاش بيزيد وحقوق الملكية بتزيد.");
  Q("p13", "practice", "A company buys materials on credit for 9,000 and has not used them. Which is correct?",
    ["Expense +9,000 and cash -9,000", "Inventory +9,000 and trade payables +9,000", "Revenue +9,000", "Cash -9,000 and payables +9,000"], 1,
    "مخزون (أصل) والتزام للمورد. مفيش مصروف ولا كاش.");
  Q("p14", "practice", "A 20,000 software is bought for cash and has a 5-year life. The amortisation for a full year is:",
    ["20,000", "5,000", "4,000", "100,000"], 2,
    "20,000 / 5 = 4,000.");
  Q("p15", "practice", "The balance sheet of a company does not balance. Which should you check FIRST?",
    ["That net income was added to equity and every transaction has both sides", "Whether the tax rate is realistic", "The font used", "Whether revenue is cash"], 0,
    "أكتر أسباب عدم التوازن: نسيت تضيف صافي الربح لحقوق الملكية، أو سجلت جانب واحد من العملية.");

  /* ---------- 4. Financial statement analysis ---------- */
  Q("a01", "analysis", "In this course, ROIC is calculated as:",
    ["Operating profit / (Equity + Non-current liabilities)", "Net income / Equity", "Operating profit / Sales", "Net income / Total assets"], 0,
    "ROIC = ربح التشغيل / (حقوق الملكية + الخصوم طويلة الأجل).");
  Q("a02", "analysis", "ROE is calculated as:",
    ["Operating profit / Sales", "Profit for the year / Equity", "Gross profit / Sales", "Operating profit / Equity"], 1,
    "ROE = صافي الربح / حقوق الملكية.");
  Q("a03", "analysis", "Profit for the year 66,500; equity 470,000. ROE is about:",
    ["14.15%", "7.1%", "20.8%", "1.4%"], 0,
    "66.5 / 470 = 14.15%.");
  Q("a04", "analysis", "Operating profit 147,000; equity 470,000; non-current liabilities 290,000. ROIC is about:",
    ["31.3%", "19.3%", "50.7%", "13.5%"], 1,
    "147 / (470 + 290) = 19.34%.");
  Q("a05", "analysis", "Sales 2,681 and operating profit 47. The operating profit margin is about:",
    ["1.75%", "5.7%", "17.5%", "0.17%"], 0,
    "47 / 2,681 = 1.75%.");
  Q("a06", "analysis", "Sales 2,681 and gross profit 409. The gross profit margin is about:",
    ["15.3%", "6.6%", "22.1%", "1.5%"], 0,
    "409 / 2,681 = 15.26%.");
  Q("a07", "analysis", "Current assets 544; current liabilities 291. The current ratio is about:",
    ["0.5", "1.9", "2.4", "0.8"], 1,
    "544 / 291 = 1.87.");
  Q("a08", "analysis", "The acid test (quick) ratio differs from the current ratio because it:",
    ["Excludes inventories from current assets", "Excludes cash", "Uses non-current liabilities", "Uses profit"], 0,
    "(الأصول المتداولة - المخزون) / الخصوم المتداولة.");
  Q("a09", "analysis", "Inventories turnover period (days) is calculated using:",
    ["Average inventory / Cost of sales x 365", "Average inventory / Sales x 365", "Cost of sales / Inventory x 365", "Receivables / Sales x 365"], 0,
    "أيام المخزون = متوسط المخزون / تكلفة المبيعات × 365.");
  Q("a10", "analysis", "Receivables settlement period uses ______ and payables settlement period uses ______.",
    ["Sales; cost of sales (purchases)", "Cost of sales; sales", "Sales; sales", "Profit; profit"], 0,
    "التحصيل على المبيعات، والسداد على تكلفة المبيعات أو المشتريات.");
  Q("a11", "analysis", "Gearing ratio = Non-current liabilities / ______ x 100",
    ["Equity + Non-current liabilities", "Current liabilities", "Sales", "Total assets"], 0,
    "الرافعة = الخصوم طويلة الأجل / (حقوق الملكية + الخصوم طويلة الأجل).");
  Q("a12", "analysis", "Operating profit 243 and interest 18. Interest cover is:",
    ["13.5 times", "0.07 times", "225 times", "12.5 times"], 0,
    "243 / 18 = 13.5 مرة.");
  Q("a13", "analysis", "ROE falls much more than ROIC. The most likely explanation is:",
    ["Interest expense has risen sharply", "Revenue doubled", "The company stopped paying tax", "Depreciation fell"], 0,
    "الفايدة بتتخصم بعد ربح التشغيل، فبتأثر على ROE وما بتأثرش على بسط ROIC.");
  Q("a14", "analysis", "Ratio analysis can show strengths and weaknesses, but it does NOT show:",
    ["Their causes", "Their size", "Their direction over time", "Comparisons with competitors"], 0,
    "النسب بتبين المشكلة مش سببها. محتاج تحليل أعمق.");
  Q("a15", "analysis", "Sales rise from 400 to 500. The horizontal analysis percentage change is:",
    ["+25%", "+20%", "+100%", "+125%"], 0,
    "(500 - 400) / 400 = 25%. القسمة على سنة الأساس.");
  Q("a16", "analysis", "In vertical analysis each item is expressed as a percentage of:",
    ["A total in the same statement (total assets, or revenue)", "The same item in the previous year", "The industry average", "Net income"], 0,
    "الميزانية كنسبة من إجمالي الأصول، وقائمة الدخل كنسبة من الإيراد.");
  Q("a17", "analysis", "In trend analysis the base year is set to:",
    ["100", "0", "1,000", "The average"], 0,
    "سنة الأساس = 100 وباقي السنين نسبة منها.");
  Q("a18", "analysis", "A ratio is most informative when compared with:",
    ["Previous years and similar firms in the same industry", "Nothing", "The ratio of a firm in another industry", "Last year's tax"], 0,
    "مقارنة زمنية ومقارنة مع شركات نفس القطاع.");
  Q("a19", "analysis", "A company's current ratio falls from 2.1 to 0.7 in one year. This suggests that:",
    ["Liquidity has deteriorated", "Profit has increased", "Debt has been repaid", "Inventories have fallen to zero"], 0,
    "الأصول المتداولة بقت أقل من الخصوم المتداولة، فالسيولة اتدهورت.");
  Q("a20", "analysis", "ROIC can be written as:",
    ["Operating margin x Invested capital turnover", "Gross margin x Gearing", "Current ratio x Acid test", "Net margin x Interest cover"], 0,
    "ROIC = (ربح التشغيل / المبيعات) × (المبيعات / رأس المال المستثمر). قالت 10/12 إن الـturnover مش إلزامي.");
  Q("a21", "analysis", "Which profile best fits a discount retail chain?",
    ["Low margin, very high capital turnover, fast inventory turnover", "High margin, low turnover, slow inventory", "High margin and high receivables days", "Very high gearing and no sales"], 0,
    "التجزئة المخفضة: هامش قليل ودوران عالي ومخزون سريع وتحصيل فوري.");
  Q("a22", "analysis", "Two retailers have the same operating margin (9%). Firm A has a gross margin of 35% and firm B has 10%. Which is true?",
    ["Firm A has much higher operating costs as a % of sales", "Firm B has much higher operating costs", "Both have the same operating costs", "Firm A has no costs"], 0,
    "35 - 9 = 26% تكاليف تشغيل لـA مقابل 10 - 9 = 1% لـB.");
  Q("a23", "analysis", "A very low interest cover means that:",
    ["Profit barely covers interest, so risk for lenders and shareholders is high", "The company has no debt", "Liquidity is excellent", "Revenue is growing"], 0,
    "كل ما يقل، الخطر يزيد.");
  Q("a24", "analysis", "A higher gearing ratio means that:",
    ["The company relies more on long-term borrowing, so it is riskier", "The company has more cash", "Profit is higher", "Equity is higher"], 0,
    "اعتماد أكبر على الديون = مخاطرة أكبر.");
  Q("a25", "analysis", "Comparing the ratios of a company over several years is called:",
    ["Time-series analysis", "Cross-sectional analysis", "Vertical analysis", "Break-even analysis"], 0,
    "مقارنة نفس الشركة عبر الزمن. أما مقارنتها بشركات تانية في نفس الفترة فهي cross-sectional.");
  Q("a26", "analysis", "Receivables days fall from 45 to 30. This means:",
    ["The company collects from customers faster", "The company pays suppliers faster", "Sales have fallen", "Inventory is higher"], 0,
    "أيام التحصيل أقل = العملاء بيدفعوا أسرع.");
  Q("a27", "analysis", "Sales growth is +13.7%, but net profit falls by 38.7%. A reasonable comment is:",
    ["Costs and financing costs grew faster than revenue", "The company is more efficient", "Interest has fallen", "Tax has disappeared"], 0,
    "الربح نزل رغم زيادة المبيعات يعني المصروفات (والفوايد) زادت أسرع.");
  Q("a28", "analysis", "A question defines invested capital as equity + long-term bank loans + short-term bank loans - cash. What should you do?",
    ["Use the definition given in the question", "Always use equity + non-current liabilities anyway", "Use total assets", "Ignore the cash"], 0,
    "لو السؤال محدد التعريف، استخدمه (محاضرة 10/12).");
  Q("a29", "analysis", "Equity 500, long-term bank loans 200, short-term bank loans 100, cash 50, EBIT 150. Using invested capital = equity + bank loans - cash, pre-tax ROIC is:",
    ["20%", "18.8%", "30%", "21.4%"], 0,
    "رأس المال المستثمر = 500 + 200 + 100 - 50 = 750. و150 / 750 = 20%.");
  Q("a30", "analysis", "Why might an analyst calculate an adjusted ROIC that excludes restructuring costs?",
    ["These costs are not expected to recur, so the adjusted figure helps to forecast future performance", "To pay less tax", "Because restructuring costs are not real costs", "To reduce the invested capital"], 0,
    "تكاليف استثنائية مش هتتكرر، فالرقم المعدل أنفع للتوقع.");
  Q("a31", "analysis", "In vertical analysis an asset falls from 72% to 60% of total assets. This means:",
    ["Its weight fell; you must check the absolute amount to know whether it decreased", "Its amount certainly fell by 12%", "Total assets certainly fell", "The company sold it"], 0,
    "النسبة ممكن تقل والرقم المطلق يزيد. قارن الاتنين.");

  /* ---------- 5. Capital budgeting ---------- */
  Q("c01", "capital", "The present value of 1,100 received in one year, with a discount rate of 10%, is:",
    ["1,000", "1,210", "1,100", "990"], 0,
    "1,100 / 1.10 = 1,000.");
  Q("c02", "capital", "According to the NPV rule, a project should be accepted when:",
    ["NPV > 0", "NPV < 0", "NPV is as negative as possible", "Payback is the longest"], 0,
    "NPV موجبة يعني القيمة الحالية للكاش الراجع أكبر من الاستثمار.");
  Q("c03", "capital", "NPV = 0 means that the project:",
    ["Earns exactly the discount rate (cost of capital)", "Has no initial investment", "Makes a loss", "Must be rejected always"], 0,
    "المشروع بيغطي العائد المطلوب بالظبط. والمعدل ده هو IRR.");
  Q("c04", "capital", "The IRR of a project is:",
    ["The discount rate that makes NPV equal to zero", "The time needed to recover the investment", "Net profit divided by sales", "The average of the cash flows"], 0,
    "IRR = معدل الخصم اللي يخلي NPV = 0.");
  Q("c05", "capital", "A project has an IRR of 9% and the cost of capital is 7%. The project is:",
    ["Profitable (accept)", "Unprofitable (reject)", "Neutral", "Cannot be evaluated"], 0,
    "IRR > cost of capital = استثمار مربح.");
  Q("c06", "capital", "A project costs 1,000 and returns 400 at the end of each of years 1, 2 and 3. The payback period is:",
    ["3 years", "2 years", "1 year", "Never"], 0,
    "الرصيد التراكمي: -600 ثم -200 ثم +200، يتحول للموجب في السنة 3.");
  Q("c07", "capital", "A weakness of the simple payback period is that it:",
    ["Ignores the time value of money and the cash flows after the payback", "Uses discount rates", "Cannot be calculated", "Considers all cash flows"], 0,
    "ما بيخصمش الكاش، وبيتجاهل اللي بعد الاسترداد.");
  Q("c08", "capital", "NPV, IRR and payback are all based on:",
    ["Cash flows", "Accounting profits", "Book values", "Sales only"], 0,
    "بيعتمدوا على الكاش الداخل والخارج، مش الربح المحاسبي.");
  Q("c09", "capital", "Incremental cash flows are:",
    ["The difference between the cash flows if the project is accepted and if it is rejected", "All cash flows of the company", "Only the first year's cash flow", "Profits"], 0,
    "بنعتبر الفرق اللي بيسببه المشروع بس.");
  Q("c10", "capital", "The discount rate in an NPV calculation represents:",
    ["The minimum return the project must earn, for example the opportunity cost", "The tax rate", "The inflation of last year", "The company's profit margin"], 0,
    "أقل عائد لازم المشروع يديه عشان تختاره بدل البديل.");
  Q("c11", "capital", "You pay 1,000 today and receive 1,350 in two years. The discount rate is 8%. The NPV is about:",
    ["+157", "+350", "-157", "+1,157"], 0,
    "1,350 / 1.08² = 1,157.4 ثم نطرح 1,000 = +157.");
  Q("c12", "capital", "If the discount rate increases, the present value of a future cash flow:",
    ["Decreases", "Increases", "Does not change", "Becomes zero"], 0,
    "معدل خصم أعلى يعني قيمة حالية أقل.");
  Q("c13", "capital", "Why is IRR alone not enough to evaluate a project?",
    ["It must be compared with the cost of capital, and a percentage does not show the size of the project", "It cannot be positive", "It is always equal to NPV", "It ignores cash flows"], 0,
    "لازم نقارنه بـcost of capital، والنسبة لوحدها ما بتوضحش حجم المشروع.");
  Q("c14", "capital", "WACC is:",
    ["The weighted average cost of capital, combining the cost of equity and the after-tax cost of debt", "The working capital", "The annual cash cost", "The weighted average cash flow"], 0,
    "متوسط تكلفة رأس المال المرجح، وبيستخدم كمعدل خصم. (ملحق اختياري.)");
  Q("c15", "capital", "Capital budgeting is the process of:",
    ["Evaluating and prioritising long-term investment opportunities", "Preparing the annual report", "Calculating tax", "Paying dividends"], 0,
    "تقييم وترتيب فرص الاستثمار الكبيرة.");
  Q("c16", "capital", "Which statement about the time value of money is correct?",
    ["Money available today can be invested and earn a return, so it is worth more than the same amount later", "Money loses value only because of inflation", "Future cash flows are always risk-free", "A euro today equals a euro in ten years"], 0,
    "فلوس النهارده تقدر تستثمرها، فقيمتها أكبر من نفس المبلغ بعد سنة.");

  /* ---------- Theory prompts (written answers, self-checked) ---------- */
  var T = [
    { id: "t01", topic: "basics", q: "Identify two users of accounting information and explain how each uses it for decision-making.",
      pts: ["Names two users (e.g. management, lenders, investors, suppliers, tax authorities)", "Says what each one decides (lend or not, buy/hold/sell, give credit, tax due...)", "Links the decision to a piece of information (liquidity, profit, gearing, taxable profit...)"],
      m: "<p><b>Lenders</b> (e.g. a bank) use the statements to judge whether the company can pay interest and repay the loan, looking at liquidity, gearing and interest cover before deciding to lend and on what terms.</p><p><b>Management</b> uses the information to plan and control the business: pricing, new investments, cost control, and to compare plans with actual results.</p>" },
    { id: "t02", topic: "statements", q: "What are intangible assets? Give two examples commonly recognised in financial statements.",
      pts: ["Non-physical resources controlled by the company", "Expected to give benefits over more than one period", "Two valid examples (software, patents, licences, trademarks, goodwill) and mention of amortisation"],
      m: "<p>Intangible assets are non-physical resources controlled by the company that are expected to bring economic benefits for more than one period. They are recorded at cost and spread over their useful life (amortisation). Examples: software, patents, licences, trademarks and goodwill arising from an acquisition.</p>" },
    { id: "t03", topic: "statements", q: "Explain why profit and cash flow can differ. Give two examples.",
      pts: ["Income statement = revenues earned and resources consumed; cash flow = money in and out", "Example: credit sale increases profit before cash arrives", "Example: depreciation reduces profit without cash outflow (or a machine bought in cash)"],
      m: "<p>The income statement records revenues earned and resources consumed, while cash flow records money received and paid. A credit sale raises profit before any cash arrives; depreciation lowers profit without a cash outflow; buying a machine for cash reduces cash but only its depreciation is an expense.</p>" },
    { id: "t04", topic: "statements", q: "Why are trade payables among the sources of finance?",
      pts: ["The supplier lets the company pay later", "The inputs are obtained now and the cash stays in the business", "It is also a liability: an obligation to pay"],
      m: "<p>The supplier lets the company pay later. The company obtains the inputs now while the cash stays in the business until the due date, so the supplier is in effect financing it. At the same time it is an obligation to pay in the future, so it is a liability.</p>" },
    { id: "t05", topic: "statements", q: "Why is the balance sheet prepared 'as at' a date and the income statement 'for the year'?",
      pts: ["Balance sheet = static picture at one moment", "Shows assets, liabilities, equity", "Income statement = flows (revenues and expenses) over a whole period"],
      m: "<p>The balance sheet is a static picture of assets, liabilities and equity at a specific moment. The income statement measures flows: the revenues earned and the expenses incurred over the whole period.</p>" },
    { id: "t06", topic: "basics", q: "Which phases of management operations involve third parties?",
      pts: ["Funding (owners, lenders)", "Procurement/investment (suppliers, employees) and sales (customers)", "Production is internal"],
      m: "<p>Funding (owners, lenders), procurement or investment (suppliers, employees) and sales (customers) involve third parties, and accounting records these transactions. Production is internal; it matters because we must separate resources consumed from those still available.</p>" },
    { id: "t07", topic: "basics", q: "Explain the difference between debt and equity as sources of finance.",
      pts: ["Debt must be repaid by maturity and pays interest", "Equity has no repayment obligation; return through dividends and value growth", "Equity providers are owners and bear more risk"],
      m: "<p>Debt (a liability) is provided by lenders, must be repaid at maturity and earns interest; the lender is not an owner and has lower risk. Equity is provided by owners, need not be repaid, earns dividends (only if approved) and value growth, and carries higher risk because the money can be lost.</p>" },
    { id: "t08", topic: "statements", q: "Why does depreciation reduce profit but not cash?",
      pts: ["It records consumption of a long-term asset in the period", "It is an expense", "The cash left when the asset was bought"],
      m: "<p>Depreciation records the consumption of a long-term asset during the period. It is an expense, but no cash leaves the business at that moment; the cash outflow happened when the asset was paid for.</p>" },
    { id: "t09", topic: "analysis", q: "What are the advantages and limits of ratio analysis?",
      pts: ["Easy to calculate; removes the problem of size", "A few ratios describe position and performance", "They show areas to investigate but NOT causes", "Useful only when compared over time or with similar firms"],
      m: "<p>Ratios are easy to calculate, they remove the problem of scale in comparisons, and a few of them picture the position and performance of a business. However, they show strengths and weaknesses but not their causes, they only indicate areas that need further analysis, and they are useful only if compared over time or with other firms in the same industry.</p>" },
    { id: "t10", topic: "analysis", q: "Explain the difference between ROE and ROIC. Why can ROE fall much more than ROIC?",
      pts: ["ROIC = operating profit / (equity + non-current liabilities)", "ROE = profit for the year / equity", "Interest and tax come after operating profit", "A rise in interest cuts ROE but not the ROIC numerator"],
      m: "<p>ROIC compares operating profit with long-term capital (equity plus non-current liabilities). ROE compares profit for the year with equity. Interest and taxes come after operating profit, so a sharp rise in interest expense lowers net profit and ROE without changing operating profit.</p>" },
    { id: "t11", topic: "capital", q: "What does NPV = 0 mean, and what rule do we use to decide on a project?",
      pts: ["PV of inflows equals the investment", "The project earns exactly the discount rate (IRR)", "Accept if NPV > 0"],
      m: "<p>NPV = 0 means that the present value of the inflows equals the investment: the project earns exactly the discount rate, which is the IRR. We accept a project when NPV is positive.</p>" },
    { id: "t12", topic: "capital", q: "Name one advantage and one weakness of the payback period.",
      pts: ["Advantage: simple, shows how fast the money returns", "Weakness: ignores the time value of money", "Weakness: ignores cash flows after the payback"],
      m: "<p>Payback is simple and shows how quickly the money returns. But in its simple form it ignores the time value of money and ignores the cash flows after the investment is recovered, so it can prefer a project with a lower NPV.</p>" },
    { id: "t13", topic: "basics", q: "What does the going-concern assumption mean and why does it matter?",
      pts: ["The business is expected to continue for an indefinite period", "Assets are used over their life rather than sold at once", "It justifies spreading costs (depreciation)"],
      m: "<p>We assume the company will continue operating for the foreseeable future. This is why long-term assets are used over several years and their cost is spread through depreciation instead of being valued as if the company were closing.</p>" },
    { id: "t14", topic: "capital", q: "Why is IRR alone not enough to accept a project?",
      pts: ["It must be compared with the cost of capital", "A percentage does not show the size of the project"],
      m: "<p>IRR must be compared with the cost of capital: only if it is higher does the project create value. Also, a percentage does not show how large the project is.</p>" }
  ];

  /* ---------- Flashcards ---------- */
  var C = [
    ["Accounting", "جمع المعلومات المالية وتحليلها وتوصيلها لمساعدة متخذي القرار. اللغة بتاعة البيزنس.", "basics"],
    ["Finance", "بيقرر نجيب الفلوس منين ونحطها فين.", "basics"],
    ["Going concern", "افتراض إن الشركة هتفضل شغالة لمدة غير محددة.", "basics"],
    ["Accountability", "واجب تقديم حساب عن الأفعال اللي الشركة مسؤولة عنها.", "basics"],
    ["Debt vs Equity", "الدين: لازم يتسدد وله فايدة، والمقرض مش مالك. حقوق الملكية: من غير التزام بالسداد، وتوزيعات لو اتوافق عليها، والمستثمر مالك.", "basics"],
    ["Limited company", "كيان قانوني منفصل. مسؤولية المساهم محدودة برأس ماله. الشركة بتكمل لو الملاك اتغيروا.", "basics"],
    ["Which stages involve third parties?", "Funding وProcurement/investment وSales. الـProduction داخلي.", "basics"],
    ["Cost / Expense / Payment", "Cost اقتناء. Expense استهلاك. Payment خروج كاش.", "statements"],
    ["Revenue", "قيمة بيع تم (السيطرة انتقلت للعميل). مش معناها كاش.", "statements"],
    ["Sources = Uses", "كل يورو له مصدر (إيرادات، حقوق ملكية، خصوم) واستخدام (مصروف أو أصل). المجموعين متساويين دايماً.", "statements"],
    ["Accounting equation", "ASSETS = LIABILITIES + OWNERS' EQUITY", "statements"],
    ["Net income", "Revenues - Expenses. بيزود حقوق الملكية.", "statements"],
    ["Balance sheet 'as at'", "صورة ثابتة للأصول والخصوم وحقوق الملكية في لحظة معينة.", "statements"],
    ["Income statement 'for the year'", "تدفقات: إيرادات ومصروفات على فترة كاملة.", "statements"],
    ["EBITDA", "Revenues - materials - services - labour. قبل الإهلاك والفوايد والضرايب.", "statements"],
    ["EBIT", "EBITDA - depreciation and amortisation. هو operating profit.", "statements"],
    ["Depreciation", "توزيع تكلفة أصل ملموس على عمره الإنتاجي: Cost / Useful life. مصروف من غير كاش.", "statements"],
    ["Amortisation", "نفس فكرة الإهلاك للأصول غير الملموسة (software, patents, licences).", "statements"],
    ["Net book value (NBV)", "Acquisition cost - Accumulated depreciation.", "statements"],
    ["Prepaid expense", "مصروف مدفوع مقدم. الجزء اللي لسه ما اتستهلكش أصل.", "statements"],
    ["Tax payable", "ضريبة ما اتدفعتش: مصروف في قائمة الدخل والتزام في الميزانية.", "statements"],
    ["Goodwill", "شراء شركة بسعر أعلى من قيمة أصولها المحددة ناقص التزاماتها.", "statements"],
    ["Retained earnings", "أرباح سنين فاتت ما اتوزعتش.", "statements"],
    ["Operating / Investing / Financing cash flows", "Operating: النشاط اليومي. Investing: شراء وبيع أصول طويلة. Financing: قروض ورأس مال وتوزيعات وسداد.", "statements"],
    ["Why profit is not cash", "المبيعات الآجلة بتزود الربح من غير كاش، والإهلاك بينقصه من غير خروج كاش.", "statements"],
    ["Trade payables as a source", "المورد سابلك تأجل الدفع، فالسيولة فضلت جوه الشركة.", "statements"],
    ["IFRS / IASB", "المعايير الدولية للتقارير المالية. بيطلعها IASB (لندن). إلزامية للمدرجة في بورصات الاتحاد الأوروبي من 2005.", "statements"],
    ["COGS (cost of goods sold)", "Opening inventory + purchases - closing inventory.", "practice"],
    ["Horizontal analysis", "% change = (Comparison year - Base year) / Base year x 100", "analysis"],
    ["Vertical analysis", "كل بند كنسبة من إجمالي نفس القائمة (إجمالي الأصول أو الإيراد).", "analysis"],
    ["ROIC", "Operating profit / (Equity + Non-current liabilities) x 100", "analysis"],
    ["ROE", "Profit for the year / Equity x 100", "analysis"],
    ["Operating profit margin", "Operating profit / Sales x 100", "analysis"],
    ["Gross profit margin", "Gross profit / Sales x 100", "analysis"],
    ["Current ratio", "Current assets / Current liabilities", "analysis"],
    ["Acid test ratio", "(Current assets - Inventories) / Current liabilities", "analysis"],
    ["Inventory days", "Average inventory / Cost of sales x 365", "analysis"],
    ["Receivables days", "Average receivables / Sales x 365", "analysis"],
    ["Payables days", "Average payables / Cost of sales (or purchases) x 365", "analysis"],
    ["Gearing ratio", "Non-current liabilities / (Equity + Non-current liabilities) x 100", "analysis"],
    ["Interest cover", "Operating profit / Interest payable (مرة)", "analysis"],
    ["ROIC = ?", "Operating margin x Invested capital turnover (Sales / invested capital)", "analysis"],
    ["Adjusted ROIC", "ROIC بعد استبعاد التكاليف غير المتكررة (زي إعادة الهيكلة) من EBIT، عشان تتوقع الأداء الجاي.", "analysis"],
    ["Limits of ratios", "بتبين المشكلة مش سببها. لازم تقارن بالسنين اللي فاتت وبشركات نفس القطاع.", "analysis"],
    ["Present value", "PV = CF / (1 + r)^t", "capital"],
    ["NPV", "CF0 (سالب) + مجموع CFt / (1 + r)^t. نقبل لو NPV > 0.", "capital"],
    ["IRR", "معدل الخصم اللي يخلي NPV = 0. نقارنه بـcost of capital.", "capital"],
    ["Payback period", "أول فترة الكاش التراكمي فيها يتحول للموجب. بيتجاهل القيمة الزمنية وما بعد الاسترداد.", "capital"],
    ["Cost of capital", "أقل عائد مقبول: opportunity cost أو WACC.", "capital"],
    ["Incremental cash flows", "الفرق بين الكاش لو قبلنا المشروع ولو رفضناه.", "capital"],
    ["WACC (اختياري)", "Ce x E/(E+D) + Cd x (1 - T) x D/(D+E)", "capital"]
  ];

  window.BANK = B;
  window.THEORY = T;
  window.CARDS = C;
  window.TOPICS = {
    basics: ["الأساسيات", "01_basics.html"],
    statements: ["القوائم المالية", "02_financial-statements.html"],
    practice: ["عمليات وحسابات", "03_practice.html"],
    analysis: ["التحليل المالي", "04_analysis.html"],
    capital: ["الاستثمار (Capital budgeting)", "05_capital-budgeting.html"]
  };
})();
