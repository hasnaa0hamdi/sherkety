/* بيانات الخطة: من فبراير 2027 لحد يونيو 2028 */
window.PLAN = {
  start: '2027-02', launch: '2028-02-01', end: '2028-06',
  items: [
    // 2027-02
    {id:'c1', m:'2027-02', k:'course', t:'أساسيات التعامل مع الموديلات برمجيًا', en:'Building with the Claude API', h:15, url:'https://anthropic.skilljar.com/claude-with-the-anthropic-api', d:'إعداد أدوات التطوير، وإعدادات الموديل، والتعامل مع الصور والنصوص، والرد أول بأول، واستخدام الأدوات، وأنماط تصميم الأنظمة. حوالي 9 ساعات فيها 67 درس، ومجاني بشهادة.'},
    {id:'c2', m:'2027-02', k:'course', t:'واجهة دردشة سريعة ببايثون', en:'Chainlit', h:3, d:'مكتبة بتعمل شاشة دردشة لمشاريعك من غير ما تحتاجي رياكت.'},
    {id:'p1', m:'2027-02', k:'project', t:'مشروع ١: محلل استفسارات العملاء', h:10, d:'نظام بياخد إيميلات العملاء ويرجعها بيانات منظمة تدخل على زوهو. انشريه على سيرفر في الآخر.'},
    {id:'f1', m:'2027-02', k:'finance', t:'افتحي هدفين ادخار في «مصروفي»: 25 ألف للمذاكرة، و150 ألف للشركة قبل أكتوبر'},
    {id:'f2', m:'2027-02', k:'finance', t:'اشترَكي في كورسيرا (شهري، أو سنوي لو لقيتي عرض)', url:'https://www.coursera.org/courseraplus'},
    {id:'mk1', m:'2027-02', k:'marketing', t:'ابدئي تكتبي على لينكدإن عن شغلك في زوهو والذكاء الاصطناعي، مرة أو اتنين في الأسبوع'},
    // 2027-03
    {id:'e1', m:'2027-03', k:'exam', t:'امتحان زوهو للمسؤول (الأدمن)', en:'Zoho CRM Certified Administrator', h:15, url:'https://www.zoho.com/spark/training-certification.html', d:'أونلاين بمراقبة بالفيديو. بخبرتك راجعي المنهج وادخلي الامتحان على طول.'},
    {id:'c3', m:'2027-03', k:'course', t:'مقدمة بروتوكول ربط الأدوات', en:'Introduction to MCP', h:3, url:'https://www.anthropic.com/learn', d:'ده البروتوكول اللي زوهو بنت عليه خادم الربط بتاعها، وهو أساس شغل أغسطس ونوفمبر. مجاني.'},
    {id:'pt1', m:'2027-03', k:'partner', t:'ابعتي لفريق شهادات زوهو: فيه شهادة ذكاء اصطناعي؟ ورسوم الامتحانات في مصر كام؟', d:'الإيميل: certifications@zohocorp.com'},
    // 2027-04
    {id:'c4', m:'2027-04', k:'course', t:'استرجاع المعلومات من المستندات وتقييم الإجابات', en:'AI Engineering: Building and Deploying AI Applications Series', h:20, url:'https://www.coursera.org/series/ai-engineering-building-deploying-ai-applications', d:'سلسلة كبيرة. خدي منها كورسات الاسترجاع والتقييم بس، مش السلسلة كلها.'},
    // 2027-05
    {id:'p2', m:'2027-05', k:'project', t:'مشروع ٢: مساعد المعرفة للشركات', h:15, d:'بيجاوب من ملفات الشركة وسياساتها. انشريه على سيرفر.'},
    {id:'c5', m:'2027-05', k:'course', t:'تأسيس الشركات الناشئة', en:'Entrepreneurship 2: Launching your Start-Up', h:10, url:'https://www.coursera.org/learn/wharton-launching-startup', d:'التفكير الرشيق والمنتج الأولي، واختيار الاسم والعلامة التجارية، والأشكال القانونية للشركات.'},
    {id:'co1', m:'2027-05', k:'company', t:'اسم الشركة، وقائمة الخدمات، وطريقة التسعير', d:'ماتحطيش كلمة «زوهو» في اسم الشركة أو الدومين.'},
    // 2027-06
    {id:'e2', m:'2027-06', k:'exam', t:'امتحان زوهو للاستشاري', en:'Zoho CRM Certified Consultant', h:20, url:'https://www.zoho.com/spark/training-certification.html'},
    // 2027-07
    {id:'c6', m:'2027-07', k:'course', t:'الوكلاء الذكية وفرق الوكلاء', en:'Agentic AI with LangGraph, CrewAI, AutoGen and BeeAI', h:12, url:'https://www.coursera.org/learn/agentic-ai-with-langgraph-crewai-autogen-and-beeai', d:'سير عمل للوكلاء بمبادئ التصميم الصحيحة، وفرق وكلاء ليها مهام وأدوات خاصة.'},
    {id:'c7', m:'2027-07', k:'course', t:'إدارة المشاريع: التخطيط والنطاق والتكلفة (الكورس الأول بس)', en:'Engineering Project Management', h:10, url:'https://www.coursera.org/specializations/engineering-project-management', d:'اللي هتحتاجيه في عروض الأسعار ونطاق العمل مع العملاء.'},
    // 2027-08
    {id:'c8', m:'2027-08', k:'course', t:'وكلاء زيا وخادم الربط بتاع زوهو (تطبيق عملي)', en:'Zia Agent Studio + Zoho MCP', h:15, url:'https://help.zoho.com/portal/en/kb/mcp/getting-started/articles/zoho-mcp-help-documentation', d:'أداة بناء الوكلاء فيها أكتر من 700 إجراء جاهز، وخادم الربط بيفتح تطبيقات زوهو للوكلاء. أهم شهر في الخطة، لأنه المكان اللي خبرتك في زوهو والذكاء الاصطناعي بيتقابلوا فيه.'},
    {id:'c9', m:'2027-08', k:'course', t:'أساسيات جافاسكريبت (لو مش بتعرفيها)', h:6, opt:1, d:'مطلوبة لجزء الإضافات في امتحان المطوّر. اختياري.'},
    {id:'co2', m:'2027-08', k:'company', t:'جهزي أوراق التأسيس، واختاري برنامج المحاسبة (زوهو بوكس أحسن ليكي)'},
    // 2027-09
    {id:'e3', m:'2027-09', k:'exam', t:'امتحان زوهو للمطوّر', en:'Zoho CRM Certified Developer', h:25, url:'https://www.zoho.com/spark/training-certification.html'},
    // 2027-10
    {id:'c10', m:'2027-10', k:'course', t:'التوظيف والتعيين', en:'Recruiting, Hiring, and Onboarding Employees', h:12, url:'https://www.coursera.org/learn/recruiting-hiring-onboarding-employees'},
    {id:'co3', m:'2027-10', k:'company', t:'تسجيل شركة الشخص الواحد', d:'رسوم حوالي 3 آلاف جنيه. الحد الأدنى لرأس المال ألف جنيه، والباقي يفضل فلوس تشغيل.'},
    {id:'co4', m:'2027-10', k:'company', t:'السجل التجاري والبطاقة الضريبية والتسجيل في الفاتورة الإلكترونية', d:'الفاتورة الإلكترونية شرط عشان تستفيدي من النظام الضريبي المبسط.'},
    {id:'co5', m:'2027-10', k:'company', t:'امسكي حسابات الشركة بنفسك على برنامج المحاسبة', d:'ولما ييجي ميعاد إقرار، اطلبي مساعدة من محاسب فريلانسر.'},
    // 2027-11
    {id:'p3', m:'2027-11', k:'project', t:'مشروع ٣: وكيل ذكي شغال على زوهو من خلال خادم الربط', h:20, d:'أقوى حاجة في البورتفوليو. اعملي منه فيديو عرض قصير.'},
    {id:'mk2', m:'2027-11', k:'marketing', t:'موقع الشركة + 3 دراسات حالة من المشاريع', d:'الميزانية: 10 آلاف للموقع وإعلانات البداية.'},
    {id:'h1', m:'2027-11', k:'hiring', t:'اكتبي وصف وظيفة المبيعات وانشريه', d:'مرتب أساسي 6 آلاف + عمولة 10% على اللي يبيعه.'},
    // 2027-12
    {id:'h2', m:'2027-12', k:'hiring', t:'تعيين موظف المبيعات وتسجيله في التأمينات'},
    {id:'pt2', m:'2027-12', k:'partner', t:'التقديم لبرنامج شركاء زوهو (على منتج واحد: إدارة العملاء)', url:'https://www.zoho.com/partner-signup.html', d:'الشرط: شركة مسجلة فيها مبيعات وخبراء تقنيين، وخبرة في تطبيق أنظمة إدارة العملاء.'},
    {id:'f3', m:'2027-12', k:'finance', t:'مكتب محاسبة شهري، من أول ما يبقى فيه مرتبات وتأمينات'},
    {id:'s1', m:'2027-12', k:'sales', t:'ابدئي مع ٢ أو ٣ عملاء تجريبيين بسعر مخفض، مقابل رأيهم المكتوب ودراسة حالة'},
    // 2028-01
    {id:'h3', m:'2028-01', k:'hiring', t:'تسويق فريلانسر (4 آلاف في الشهر)'},
    {id:'mk3', m:'2028-01', k:'marketing', t:'بروفايل على منصات العمل الحر عشان توصلي لعملاء الخليج'},
    {id:'pt3', m:'2028-01', k:'partner', t:'كورس الانضمام لشركاء زوهو', en:'Zoho Partner Program Onboarding Course', h:3, url:'https://partner-training.trainercentralsite.com/course/zoho-partner-program-onboarding-course', d:'ماتستخدميش علامة الشريك قبل ما يدّوكي الإذن.'},
    {id:'s2', m:'2028-01', k:'sales', t:'خلّصي مشاريع العملاء التجريبيين واطلبي آراءهم المكتوبة'},
    // 2028-02
    {id:'co6', m:'2028-02', k:'company', t:'الإطلاق الرسمي واستقبال العملاء'},
    {id:'mk4', m:'2028-02', k:'marketing', t:'ورشة أونلاين مجانية: «وكلاء ذكية جوه زوهو»'},
    {id:'f4', m:'2028-02', k:'finance', t:'أول مرتب ليكي', d:'15 ألف، أو نصه لو الفلوس اللي في الشركة أقل من 3 شهور مصاريف.'},
    {id:'f5', m:'2028-02', k:'finance', t:'سجّلي أرقام فبراير في صفحة الفلوس'},
    // 2028-03
    {id:'mk5', m:'2028-03', k:'marketing', t:'شراكات مع مكاتب محاسبة، وعمولة ليهم على أي عميل يجيبوه'},
    {id:'s3', m:'2028-03', k:'sales', t:'موظف المبيعات يركز على عملاء الخليج', d:'عميل الخليج بيجيب ضعف عميل مصر تقريبًا في نفس المجهود.'},
    {id:'f6', m:'2028-03', k:'finance', t:'سجّلي أرقام مارس في صفحة الفلوس'},
    // 2028-04
    {id:'mk6', m:'2028-04', k:'marketing', t:'فعاليات زوهو في مصر'},
    {id:'f7', m:'2028-04', k:'finance', t:'قرار التوسع: لو الفلوس فوق 6 شهور مصاريف، عيّني مطوّر مبتدئ أو زوّدي التسويق'},
    {id:'f8', m:'2028-04', k:'finance', t:'سجّلي أرقام أبريل في صفحة الفلوس'},
    // 2028-05
    {id:'pt4', m:'2028-05', k:'partner', t:'راجعي مبيعات التراخيص: وصلتي 5000 دولار؟', d:'ده شرط الشريك المعتمد. اتأكدي من زوهو بيحسبوها إزاي.'},
    {id:'f9', m:'2028-05', k:'finance', t:'سجّلي أرقام مايو في صفحة الفلوس'},
    // 2028-06
    {id:'pt5', m:'2028-06', k:'partner', t:'تقييم الشراكة المعتمدة (خلال 6 شهور من الانضمام)'},
    {id:'co7', m:'2028-06', k:'company', t:'مراجعة أول 5 شهور، وخطة النص التاني من السنة'},
    {id:'f10', m:'2028-06', k:'finance', t:'سجّلي أرقام يونيو في صفحة الفلوس'}
  ],
  optional: [
    {id:'o1', k:'course', t:'نظرية تدريب الموديلات', en:'Generative AI with Large Language Models', url:'https://www.coursera.org/learn/generative-ai-with-llms', d:'مش هتحتاجيها مع العملاء. حوالي 20 ساعة.'},
    {id:'o2', k:'course', t:'بناء أنظمة بسلسلة أوامر', en:'Building Systems with the ChatGPT API', url:'https://www.deeplearning.ai/short-courses/building-systems-with-chatgpt/', d:'مكرر مع كورس فبراير. ساعتين تقريبًا ومجاني.'},
    {id:'o3', k:'course', t:'فرق الوكلاء', en:'Multi AI Agent Systems with crewAI', url:'https://www.deeplearning.ai/short-courses/multi-ai-agent-systems-with-crewai', d:'مكرر مع كورس يوليو. حوالي 3 ساعات.'},
    {id:'o4', k:'exam', t:'شهادة مطوّر زوهو كرييتور', en:'Zoho Creator Certified Developer Associate', d:'مفيدة لو هتشتغلي على أنظمة تخطيط موارد. رسومها 99 دولار مرة واحدة.'},
    {id:'o5', k:'course', t:'تدريب وكلاء زيا الرسمي (يومين)', en:'Zia Agents Training (Zoho Spark)', url:'https://www.zoho.com/spark/custom-training/agents.html', d:'تقدري تتعلمي نفس الكلام من التوثيق.'},
    {id:'o6', k:'course', t:'أساسيات السحابة', en:'AWS Cloud Technical Essentials', url:'https://www.coursera.org/learn/aws-cloud-technical-essentials', d:'غالبًا مش محتاجاه كمهندسة برمجيات.'}
  ]
};
