/* ---------- Shared job-duty bullets (used by Inspector + Technician) ---------- */
const QA_EN=[
"Inspect wire preparation processes, including cutting, stripping, crimping, sealing, and twisting, in accordance with approved work instructions and quality standards.",
"Perform first-piece, in-process, and final inspections to ensure compliance with customer specifications and established quality requirements.",
"Verify critical process and product parameters, including wire dimensions, strip length, crimp height, terminal position, and seal insertion, using calibrated measuring and inspection tools.",
"Identify and report quality defects, including incorrect wire length, damaged insulation, improper crimping, terminal deformation, missing components, and other process abnormalities.",
"Verify and approve machine setup and process readiness before production starts to ensure compliance with approved specifications.",
"Ensure adherence to Quality Control Plans (QCP), Standard Operating Procedures (SOPs), customer requirements, and applicable quality standards.",
"Record inspection results and maintain accurate quality documentation and product traceability records.",
"Identify, segregate, and control non-conforming products, ensuring appropriate containment and follow-up of corrective and preventive actions (CAPA).",
"Support root cause analysis using quality problem-solving tools, including 5 Whys and Fishbone Diagrams.",
"Collaborate with Production, Maintenance, Engineering, and Quality teams to investigate and resolve process and product quality issues.",
"Participate in internal audits and support compliance with ISO 9001, IATF 16949, and company quality management systems.",
"Promote continuous improvement initiatives through Kaizen, 5S, and Lean Manufacturing principles.",
"Ensure compliance with applicable Health, Safety, and Environmental (HSE) requirements within the workplace.",
"Monitor process performance, identify potential quality risks, and contribute to defect reduction and productivity improvement.",
"Monitor and follow up on the performance of Quality Checkers throughout the production shift, ensuring proper execution of inspection activities and compliance with established inspection standards.",
"Provide technical guidance and support to Quality Checkers to maintain inspection effectiveness, ensure accurate defect identification, and prevent non-conforming terminals from proceeding to subsequent processes."];
const QA_AR=[
"فحص عمليات تجهيز الأسلاك، بما في ذلك القطع والتقشير والكريمب والعزل والتجديل، وفقًا لتعليمات العمل المعتمدة ومعايير الجودة.",
"إجراء فحوصات القطعة الأولى وأثناء التشغيل والفحص النهائي لضمان المطابقة لمواصفات العملاء ومتطلبات الجودة المعتمدة.",
"التحقق من المعاملات الحرجة للعملية والمنتج، ومنها أبعاد الأسلاك وطول التقشير وارتفاع الكريمب وموضع الطرف وإدخال العازل، باستخدام أدوات قياس وفحص معايَرة.",
"رصد عيوب الجودة والإبلاغ عنها، مثل خطأ طول السلك وتلف العزل وسوء الكريمب وتشوّه الأطراف ونقص المكونات وغيرها من الانحرافات في العملية.",
"التحقق من إعداد الماكينة وجاهزية العملية واعتمادها قبل بدء الإنتاج بما يضمن المطابقة للمواصفات المعتمدة.",
"ضمان الالتزام بخطط مراقبة الجودة (QCP) وإجراءات التشغيل القياسية (SOPs) ومتطلبات العملاء ومعايير الجودة المطبّقة.",
"تسجيل نتائج الفحص والحفاظ على دقة وثائق الجودة وسجلات تتبّع المنتج.",
"تحديد المنتجات غير المطابقة وعزلها والتحكم فيها، مع ضمان الاحتواء المناسب ومتابعة الإجراءات التصحيحية والوقائية (CAPA).",
"دعم تحليل الأسباب الجذرية باستخدام أدوات حل المشكلات مثل 5 Whys ومخطط عظم السمكة (Fishbone).",
"التعاون مع فرق الإنتاج والصيانة والهندسة والجودة للتحقيق في مشكلات جودة العملية والمنتج وحلها.",
"المشاركة في التدقيق الداخلي ودعم الامتثال لمعايير ISO 9001 وIATF 16949 ونظم إدارة الجودة بالشركة.",
"تعزيز مبادرات التحسين المستمر عبر Kaizen و5S ومبادئ Lean Manufacturing.",
"ضمان الالتزام بمتطلبات الصحة والسلامة والبيئة (HSE) في مكان العمل.",
"متابعة أداء العمليات ورصد مخاطر الجودة المحتملة والإسهام في خفض العيوب وتحسين الإنتاجية.",
"متابعة أداء مفتشي الجودة (Quality Checkers) طوال وردية الإنتاج، والتأكد من تنفيذ أنشطة الفحص بالشكل الصحيح ووفق معايير الفحص المعتمدة.",
"تقديم الدعم والتوجيه الفني لمفتشي الجودة للحفاظ على فاعلية الفحص وتحديد العيوب بدقة ومنع وصول الأطراف غير المطابقة إلى العمليات اللاحقة."];

const TECH_EN=[
{
"h": "Weekly & Monthly Quality Performance Analysis",
"p": [
"Prepare and conduct weekly and monthly quality performance analyses to monitor process performance, identify quality trends, evaluate recurring defects, and highlight improvement opportunities.",
"Consolidate and communicate quality performance reports through professional email presentations to relevant departments and management."
]
},
{
"h": "Daily Patrol Audits",
"p": [
"Conduct daily patrol audits throughout the Lead Prep area to verify process compliance, identify potential quality risks, and ensure adherence to established quality standards and work instructions.",
"Follow up on identified abnormalities and ensure appropriate corrective actions are implemented."
]
},
{
"h": "Past Concern Confirmation",
"p": [
"Perform Past Concern Confirmation activities to verify the effective implementation of corrective actions related to previously reported quality concerns.",
"Ensure that previous concerns have been properly addressed and that preventive measures are effectively maintained.",
"Prepare and distribute confirmation reports via email to ensure proper communication and follow-up."
]
},
{
"h": "Daily Quality Device Confirmation",
"p": [
"Conduct daily quality device confirmations to verify the functionality, condition, and effectiveness of inspection tools, measuring instruments, and quality-related equipment used in production processes.",
"Ensure that quality devices remain suitable for their intended purpose and support reliable inspection results."
]
},
{
"h": "Daily Asakai & QRQC Activities",
"p": [
"Lead and participate in daily Asakai meetings to review, discuss, and monitor quality defects and abnormalities within the Lead prep area.",
"Manage defect discussions and follow-up activities at QRQC Level 1.",
"Escalate critical or recurring quality issues to QRQC Level 2 to ensure further investigation, effective problem-solving, and timely resolution."
]
},
{
"h": "Weekly Pareto Analysis",
"p": [
"Prepare and update weekly Pareto analyses to identify the most significant quality problems and prioritize improvement activities based on defect frequency and impact.",
"Monitor defect trends and support data-driven decision-making to reduce recurring quality issues."
]
},
{
"h": "Process Reviews",
"p": [
"Conduct process reviews whenever a quality concern is identified to evaluate process conditions, verify compliance with established standards, and identify potential gaps or weaknesses.",
"Ensure that appropriate actions are defined to prevent defect recurrence and improve process stability."
]
},
{
"h": "Quality Problem Investigation",
"p": [
"Conduct detailed investigations into reported quality problems and process abnormalities to identify root causes and determine the necessary corrective actions.",
"Document investigation findings and communicate results, conclusions, and recommended actions through professional email reports."
]
},
{
"h": "Daily Gemba Activities",
"p": [
"Perform daily Gemba walks throughout the Lead prep area to observe actual process conditions, identify abnormalities, detect potential quality risks, and support immediate problem-solving at the workplace.",
"Follow up on identified issues and coordinate with relevant personnel to ensure effective corrective actions."
]
},
{
"h": "Work Instructions & Visual Aids Development",
"p": [
"Develop, update, and improve Work Instructions (WIs) and Visual Aids (VAs) to support production operators in understanding and correctly performing their assigned operations.",
"Ensure that instructions are clear, accurate, visually effective, and aligned with approved process and quality requirements."
]
},
{
"h": "Inspection Team Monitoring & Supervision",
"p": [
"Monitor and follow up on the performance of Quality Inspectors and Checkers throughout the production shift.",
"Ensure proper execution of inspection activities, adherence to inspection standards, and compliance with established quality procedures.",
"Provide technical guidance and support to the inspection team to maintain effective quality control and ensure timely detection and reporting of defects."
]
}
];
const TECH_AR=[
{
"h": "التحليل الأسبوعي والشهري لأداء الجودة",
"p": [
"إعداد وإجراء تحليلات أسبوعية وشهرية لأداء الجودة لمراقبة أداء العمليات ورصد اتجاهات الجودة وتقييم العيوب المتكررة وإبراز فرص التحسين.",
"تجميع تقارير أداء الجودة وإرسالها عبر رسائل بريد إلكتروني احترافية إلى الإدارات المعنية والإدارة."
]
},
{
"h": "جولات التدقيق اليومية (Patrol Audits)",
"p": [
"إجراء جولات تدقيق يومية في منطقة Lead Prep للتحقق من الالتزام بالعمليات ورصد مخاطر الجودة المحتملة وضمان الالتزام بمعايير الجودة وتعليمات العمل.",
"متابعة الانحرافات المرصودة وضمان تنفيذ الإجراءات التصحيحية المناسبة."
]
},
{
"h": "تأكيد المشكلات السابقة (Past Concern Confirmation)",
"p": [
"تنفيذ أنشطة تأكيد المشكلات السابقة للتحقق من فاعلية تطبيق الإجراءات التصحيحية المتعلقة بمشكلات الجودة المبلغ عنها سابقًا.",
"التأكد من معالجة المشكلات السابقة بشكل سليم ومن استمرار فاعلية الإجراءات الوقائية.",
"إعداد وتوزيع تقارير التأكيد عبر البريد الإلكتروني لضمان التواصل والمتابعة الجيدة."
]
},
{
"h": "التأكد اليومي من أجهزة الجودة",
"p": [
"إجراء تأكيد يومي لأجهزة الجودة للتحقق من وظائفها وحالتها وفاعليتها، وتشمل أدوات الفحص وأجهزة القياس والمعدات المتعلقة بالجودة المستخدمة في عمليات الإنتاج.",
"ضمان بقاء أجهزة الجودة مناسبة للغرض المخصصة له ودعمها لنتائج فحص موثوقة."
]
},
{
"h": "اجتماعات Asakai وأنشطة QRQC اليومية",
"p": [
"قيادة اجتماعات Asakai اليومية والمشاركة فيها لمراجعة عيوب الجودة والانحرافات في منطقة Lead prep ومناقشتها ومتابعتها.",
"إدارة مناقشات العيوب وأنشطة المتابعة على مستوى QRQC Level 1.",
"تصعيد مشكلات الجودة الحرجة أو المتكررة إلى QRQC Level 2 لضمان مزيد من التحقيق وحل المشكلة بفاعلية وفي الوقت المناسب."
]
},
{
"h": "تحليل باريتو الأسبوعي",
"p": [
"إعداد وتحديث تحليلات باريتو أسبوعيًا لتحديد أهم مشكلات الجودة وترتيب أولويات أنشطة التحسين وفقًا لتكرار العيوب وتأثيرها.",
"متابعة اتجاهات العيوب ودعم اتخاذ القرار المبني على البيانات للحد من مشكلات الجودة المتكررة."
]
},
{
"h": "مراجعات العمليات",
"p": [
"إجراء مراجعات للعمليات عند رصد أي مشكلة جودة لتقييم ظروف العملية والتحقق من الالتزام بالمعايير المعتمدة وتحديد الفجوات أو نقاط الضعف المحتملة.",
"ضمان تحديد الإجراءات المناسبة لمنع تكرار العيوب وتحسين استقرار العملية."
]
},
{
"h": "التحقيق في مشكلات الجودة",
"p": [
"إجراء تحقيقات تفصيلية في مشكلات الجودة والانحرافات المبلغ عنها لتحديد الأسباب الجذرية والإجراءات التصحيحية اللازمة.",
"توثيق نتائج التحقيق وإبلاغ النتائج والاستنتاجات والإجراءات الموصى بها عبر تقارير بريد إلكتروني احترافية."
]
},
{
"h": "أنشطة Gemba اليومية",
"p": [
"تنفيذ جولات Gemba يومية في منطقة Lead prep لملاحظة ظروف العملية الفعلية ورصد الانحرافات والمخاطر المحتملة على الجودة ودعم حل المشكلات فورًا في موقع العمل.",
"متابعة المشكلات المرصودة والتنسيق مع الأطراف المعنية لضمان فاعلية الإجراءات التصحيحية."
]
},
{
"h": "تطوير تعليمات العمل والوسائل البصرية",
"p": [
"تطوير وتحديث وتحسين تعليمات العمل (WIs) والوسائل البصرية (VAs) لمساعدة مشغّلي الإنتاج على فهم عملياتهم وتنفيذها بشكل صحيح.",
"ضمان وضوح التعليمات ودقتها وفاعليتها البصرية ومواءمتها مع متطلبات العملية والجودة المعتمدة."
]
},
{
"h": "متابعة والإشراف على فريق الفحص",
"p": [
"متابعة أداء مفتشي ومراقبي الجودة طوال وردية الإنتاج.",
"ضمان التنفيذ السليم لأنشطة الفحص والالتزام بمعايير الفحص وإجراءات الجودة المقررة.",
"تقديم التوجيه والدعم الفني لفريق الفحص للحفاظ على فاعلية مراقبة الجودة وضمان اكتشاف العيوب والإبلاغ عنها في الوقت المناسب."
]
}
];

const D={
ar:{m0:"الرئيسية",n5:"المهارات",n6:"المشاريع",vcV:"الزوار",vcP:"المشاهدات",cgT:"معرض الشهادات",cgAll:"الكل",cgF1:"المعايير و Six Sigma",cgF2:"الجودة والتحسين",cgF3:"التطوير المهني",cPrev:"معاينة",lbOrig:"فتح الأصل ↗",cCopy:"نسخ",copied:"تم النسخ ✓",qrSh:"مشاركة",shareText:"السيرة الذاتية لمعتز شبارة — فني ضمان جودة",cfT:"أرسل لي رسالة",cfP:"عندك فرصة عمل أو استفسار؟ اكتب لي وسأرد عليك في أقرب وقت.",cfN:"الاسم",cfE:"البريد الإلكتروني",cfM:"رسالتك",cfS:"إرسال الرسالة",cfSending:"جاري الإرسال…",cfOk:"تم إرسال رسالتك بنجاح، شكرًا لك!",cfErr:"حدث خطأ أثناء الإرسال. حاول مرة أخرى أو راسلني مباشرة على البريد الإلكتروني.",pjB:"مشروع التخرج",gT:"معرض صور المشروع",gS:"اسحب أو اضغط للتكبير",gPrev:"السابق",gNext:"التالي",gClose:"إغلاق",gOpen:"تكبير الصورة",
pj:{t:"تصنيع وتقييم بذّارة متعددة الأغراض (آلة زراعة محمولة على الجرار)",y:"2018",
i:"تصميم وتصنيع بذّارة (آلة زراعة) متعددة الأغراض محمولة على الجرار للزراعة الدقيقة لمحاصيل زراعية مختلفة. طُوّرت الآلة لتحسين كفاءة الزراعة، وضمان توزيع منتظم للبذور، وتقليل العمالة اليدوية مع زيادة إنتاجية المحاصيل.",
fT:"أبرز المميزات",f:["مصممة للتشغيل محمولة على الجرار.","مزوّدة بقادوس لتخزين البذور.","تتضمن آلية قياس للبذور للتحكم في تدفقها وضبطه بدقة.","تفتح خطوط الزراعة (الأخاديد) في التربة.","تضع البذور على العمق المطلوب وبمسافات متسقة.","تغطي البذور بالتربة في نفس العملية.","مناسبة للزراعة الدقيقة في صفوف لمحاصيل مثل الذرة والقطن وعباد الشمس والمحاصيل الصفية المشابهة."],
rT:"مسؤوليات المشروع",r:["المشاركة في تصميم الآلة وتصنيعها وتجميعها واختبارها.","المساعدة في اختيار المكونات الميكانيكية وتقييم أداء الآلة.","إجراء تقييم الأداء الميداني وتحليل كفاءة الزراعة.","التعاون مع فريق المشروع لتحسين دقة وضع البذور والأداء العام للآلة.","الإسهام في التوثيق الفني وإعداد تقارير المشروع."],
s:["العمل الجماعي","ورش ميكانيكية"],a:"مرتبط بجامعة دمياط"},
menu:"القائمة",cv:"تحميل السيرة الذاتية",top:"للأعلى",vf:"تحقق",skT1:"الكفاءة",skT2:"البرامج والأدوات",qrT:"امسح الكود لفتح صفحتي",qrD:"تحميل الكود PNG",qrC:"نسخ الرابط",qrOk:"تم النسخ ✓",
sk:{lv:[{n:"Microsoft Office",l:"محترف",v:5},{n:"اللغة الإنجليزية",l:"جيد جدًا",v:4}],tools:[["XL","Microsoft Excel"],["BI","Power BI"],["Ps","Adobe Photoshop"],["Id","Adobe InDesign"],["Ai","Adobe Illustrator"],["CAD","AutoCAD"]]},
n1:"نبذة",n2:"الخبرات",n3:"الشهادات والتعليم",n4:"تواصل",eyebrow:"جودة · تحسين مستمر · تميّز تشغيلي",name:"معتز شبارة",role:"فني ضمان جودة - ليدبريب",loc:"دمياط، مصر · يعمل في بورسعيد",
li:"صفحتي على لينكدإن",em:"البريد الإلكتروني",ph:"الهاتف",more:"عرض المزيد",less:"عرض أقل",now:"الحالي",
about:"فني ضمان جودة (ليدبريب) في سوميتومو لأنظمة الأسلاك الكهربائية (SEWS-E)، متخصص في فحص تجهيز الأسلاك من القطع والتقشير والكريمب والعزل والتجديل بما يطابق مواصفات العملاء وأعلى معايير الجودة. أقود التحليل الأسبوعي والشهري لأداء الجودة وجولات التدقيق اليومية واجتماعات Asakai وQRQC وأنشطة Gemba، وأشرف على فريق الفحص وأوجّهه فنيًا، وأوظّف Lean Manufacturing وأدوات الجودة السبع ومنهجية DMAIC لدعم مبادرات التحسين المستمر. حاصل على بكالوريوس الهندسة الزراعية من جامعة دمياط، ومعتمد في المهارات الإدارية الأساسية وتخطيط الأعمال والإنجليزية المهنية. هدفي تعميق خبرتي في نظم إدارة الجودة والقيادة وترسيخ ثقافة التميّز والدقة.",
s1:"سنوات خبرة",s2:"شهادات معتمدة",
skills:["Lean Manufacturing","أدوات الجودة السبع","منهجية DMAIC","5 Why & Fishbone","CAPA","Kaizen و 5S","التدقيق الداخلي","حل المشكلات A3","FMEA","SPC","MSA","Control Plan","Poka-Yoke"],
t1:"المعايير الدولية و Six Sigma",t1s:"ISO · Six Sigma · IATF 16949 · GMP",t2:"الجودة والتحسين المستمر",t2s:"نظم الجودة · تحليل الأسباب الجذرية · Lean و Kaizen",t3:"التطوير المهني والمهارات",t3s:"القيادة وإدارة المشروعات والمهارات التقنية",
eduT:"التعليم",uni:"جامعة دمياط",deg:"بكالوريوس الهندسة الزراعية",stdT:"المعايير",
exp:[
{cur:1,t:"فني ضمان جودة - ليدبريب",c:"SEWS-E · Sumitomo Electric Wiring Systems",d:"أبريل 2026 — الآن · بورسعيد، مصر",g:TECH_AR},
{t:"مفتّش مراقبة الجودة — Leadprep",c:"SEWS-E · Sumitomo Electric Wiring Systems",d:"أكتوبر 2020 — أبريل 2026 · بورسعيد، مصر",b:QA_AR},
{t:"مراقب جودة (Quality Control Checker)",c:"SEWS-E · Sumitomo Electric Wiring Systems",d:"فبراير 2020 — أكتوبر 2020 · بورسعيد، مصر",
o:"سوميتومو إلكتريك ويرينج سيستمز (SEWS) مصر جزء من مجموعة سوميتومو إلكتريك، وهي مُصنّع عالمي رائد متخصص في ضفائر الأسلاك للسيارات وأنظمة التوزيع الكهربائي لكبرى شركات السيارات حول العالم.",
b:["إجراء فحص بصري بنسبة 100% لأطراف التوصيل في السيارات لضمان المطابقة لمعايير الجودة المعتمدة ومواصفات العملاء.",
"اكتشاف العيوب البصرية، ومنها تشوّه الأطراف والخدوش والانحناء والتلوث وتلف الطلاء وغيرها من الانحرافات في المظهر.",
"مطابقة حالة ومظهر الأطراف مع معايير الفحص البصري المعتمدة والمواصفات والعينات المرجعية.",
"تحديد الأطراف غير المطابقة وعزلها والتعامل معها بالشكل الصحيح لمنع وصول المواد المعيبة إلى عمليات الإنتاج اللاحقة.",
"الإبلاغ الفوري عن العيوب وحالات الانحراف في الجودة لفرق الجودة والإنتاج المسؤولة للتحقيق واتخاذ الإجراء المناسب.",
"الحفاظ على دقة الفحص باستمرار وضمان الالتزام الكامل بتغطية الفحص بنسبة 100%.",
"اتباع إجراءات الفحص المعتمدة وتعليمات العمل ومتطلبات الجودة المقررة.",
"الحفاظ على منطقة فحص نظيفة ومنظمة ومحكومة وفق مبادئ 5S.",
"دعم أنشطة تحسين الجودة بالإبلاغ عن العيوب المتكررة والمساهمة في منع العيوب وتحسين العمليات."]},
{t:"متدرب ميكانيكا الماكينات",c:"المقاولون العرب",d:"يوليو 2017 — سبتمبر 2017 · دمياط الجديدة",b:["تدريب صيفي بورش المعدات الثقيلة: الصيانة الوقائية والتصحيحية، والأنظمة الهيدروليكية، ومحركات الديزل ونقل القدرة.","اكتساب خبرة في سلامة الورش وتخطيط الصيانة والتوثيق الفني."]}]},
en:{m0:"Home",n5:"Skills",n6:"Projects",vcV:"Visitors",vcP:"Page views",cgT:"Certificates Gallery",cgAll:"All",cgF1:"Standards & Six Sigma",cgF2:"Quality & Improvement",cgF3:"Professional",cPrev:"Preview",lbOrig:"Open original ↗",cCopy:"Copy",copied:"Copied ✓",qrSh:"Share",shareText:"Moataz Shabara — Leadprep QA Technician",cfT:"Send me a message",cfP:"Have an opportunity or a question? Write to me and I will reply as soon as possible.",cfN:"Your name",cfE:"Email address",cfM:"Your message",cfS:"Send message",cfSending:"Sending…",cfOk:"Thank you! Your message has been sent.",cfErr:"Something went wrong. Please try again or email me directly.",pjB:"Graduation Project",gT:"Project Gallery",gS:"Swipe or tap to enlarge",gPrev:"Previous",gNext:"Next",gClose:"Close",gOpen:"Enlarge photo",
pj:{t:"Manufacturing and Evaluating a Multi-Purpose Seed Drill (Tractor-Mounted Planter)",y:"2018",
i:"Designed and manufactured a tractor-mounted multi-purpose seed drill (planter) for precision planting of different agricultural crops. The machine was developed to improve planting efficiency, ensure uniform seed distribution, and reduce manual labor while increasing crop productivity.",
fT:"Key Features",f:["Designed for tractor-mounted operation.","Equipped with a seed hopper for storing seeds.","Integrated a seed metering mechanism to control and regulate seed flow accurately.","Opens planting furrows in the soil.","Places seeds at the required depth with consistent spacing.","Covers the seeds with soil in the same operation.","Suitable for precision row planting of crops such as corn, cotton, sunflower, and similar row crops."],
rT:"Project Responsibilities",r:["Participated in the design, manufacturing, assembly, and testing of the machine.","Assisted in selecting mechanical components and evaluating machine performance.","Conducted field performance evaluation and analyzed planting efficiency.","Collaborated with the project team to improve seed placement accuracy and overall machine performance.","Contributed to technical documentation and project reporting."],
s:["Teamwork","Mechanical Workshops"],a:"Associated with Damietta University"},
menu:"Menu",cv:"Download CV",top:"Back to top",vf:"Verify",skT1:"Proficiency",skT2:"Software & Tools",qrT:"Scan to open my profile",qrD:"Download QR (PNG)",qrC:"Copy link",qrOk:"Copied ✓",
sk:{lv:[{n:"Microsoft Office",l:"Professional",v:5},{n:"English",l:"Very Good",v:4}],tools:[["XL","Microsoft Excel"],["BI","Power BI"],["Ps","Adobe Photoshop"],["Id","Adobe InDesign"],["Ai","Adobe Illustrator"],["CAD","AutoCAD"]]},
n1:"About",n2:"Experience",n3:"Credentials & Education",n4:"Contact",eyebrow:"Quality · Continuous Improvement · Operational Excellence",name:"Moataz Shabara",role:"Leadprep QA Technician",loc:"Damietta, Egypt · Based at Port Said plant",
li:"LinkedIn Profile",em:"Email",ph:"Phone",more:"Show more",less:"Show less",now:"Current",
about:"Leadprep QA Technician at SEWS-E, Sumitomo Electric Wiring Systems, specializing in wire preparation inspection — cutting, stripping, crimping, sealing and twisting — to ensure compliance with customer specifications and high-quality standards. I lead weekly and monthly quality performance analyses, daily patrol audits, Asakai and QRQC activities and Gemba walks, supervise and guide the inspection team, and leverage Lean Manufacturing, the 7 QC Tools and the DMAIC methodology to support continuous improvement. I hold a Bachelor's degree in Agricultural Engineering from Damietta University and am certified in core management skills, business planning and workplace English. My goal is to deepen my expertise in Quality Management Systems and leadership, fostering a culture of operational excellence and precision.",
s1:"Years in Quality",s2:"Certifications",
skills:["Lean Manufacturing","7 QC Tools","DMAIC Methodology","5 Why & Fishbone","CAPA","Kaizen & 5S","Internal Audits","A3 Problem Solving","FMEA","SPC","MSA","Control Plan","Poka-Yoke"],
t1:"International Standards & Six Sigma",t1s:"ISO · Six Sigma · IATF 16949 · GMP",t2:"Quality & Continuous Improvement",t2s:"Quality systems · Root cause analysis · Lean & Kaizen",t3:"Professional Development",t3s:"Leadership · Project management · Technical skills",
eduT:"Education",uni:"Damietta University",deg:"Bachelor's Degree, Agricultural Engineering",stdT:"Standards",
exp:[
{cur:1,t:"Leadprep QA Technician",c:"SEWS-E · Sumitomo Electric Wiring Systems",d:"Apr 2026 — Present · Port Said, Egypt",g:TECH_EN},
{t:"Quality Control Leadprep Inspector",c:"SEWS-E · Sumitomo Electric Wiring Systems",d:"Oct 2020 — Apr 2026 · Port Said, Egypt",b:QA_EN},
{t:"Quality Control Checker",c:"SEWS-E · Sumitomo Electric Wiring Systems",d:"Feb 2020 — Oct 2020 · Port Said, Egypt",
o:"Sumitomo Electric Wiring Systems (SEWS) Egypt is part of Sumitomo Electric Group, a leading global manufacturer specializing in automotive wiring harnesses and electrical distribution systems for major automotive manufacturers worldwide.",
b:["Perform 100% visual inspection of automotive terminals to ensure compliance with established quality standards and customer specifications.",
"Identify and detect visual defects, including terminal deformation, scratches, bending, contamination, plating damage, and other appearance abnormalities.",
"Verify terminal condition and appearance against approved visual inspection standards, specifications, and reference samples.",
"Identify, segregate, and properly handle non-conforming terminals to prevent defective materials from proceeding to subsequent production processes.",
"Immediately report detected defects and quality abnormalities to the responsible Quality and Production teams for investigation and appropriate action.",
"Maintain consistent inspection accuracy and ensure full compliance with the required 100% inspection coverage.",
"Follow approved inspection procedures, work instructions, and established quality requirements.",
"Maintain a clean, organized, and controlled inspection area in accordance with 5S principles.",
"Support quality improvement activities by reporting recurring defects and contributing to defect prevention and process improvement initiatives."]},
{t:"Machine Mechanics Trainee",c:"The Arab Contractors",d:"Jul 2017 — Sep 2017 · New Damietta, Egypt",b:["Summer training in Heavy Equipment Workshops: preventive and corrective maintenance, hydraulic systems, diesel engines and power transmission.","Gained experience in workshop safety, maintenance planning and technical documentation."]}]}
};
const CC=[[
["ISO 9001:2015 Internal Auditor","Summer Training & Jobs","Jul 2026","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/Iso 9001_2015 Internal Auditor Training _ Iso Quality Management Course.jpeg"],
["Food Safety System & ISO 22000 Standard","Mansoura University","Sep 2017","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/Food Safety System & ISO 22000 Standard.jpeg"],
["Six Sigma: Black Belt","PMI","Nov 2026","https://www.linkedin.com/learning/certificates/ba12c17418f2645a16a40a5a76bed464d32265aaec4a756e44f74338cf72dbe6","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/6 sigma Black Belt 1.webp","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/6 sigma Black Belt 2.webp"],
["Organization Planning and Development for the 6σ Black Belt","Kennesaw State University","Aug 2026","https://www.coursera.org/account/accomplishments/records/0FPVFPBJL1YN","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/Organization%20Planning%20and%20Development%20for%20the%206%20%CF%83%20Black%20Belt.webp"],
["Six Sigma: Green Belt","PMI","Oct 2026","https://www.linkedin.com/learning/certificates/01547eee97e79c044ea7ac7ee5b44b9d82efd682262837b9eea77f1e024b73d7","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/Six-Sigma-Green-Belt-1.webp","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/Six-Sigma-Green-Belt-2.webp","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/Six-Sigma-Green-Belt-3.webp"],
["Basics of Lean Six Sigma: Green Belt","Alison","Jul 2026","https://alison.com/verify/6af8e46098","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/Basics%20of%20Lean%20Six%20Sigma%20Green%20Belt.webp"],
["Lean Six Sigma: Green Belt Fundamentals","Alison","Jul 2026","https://alison.com/verify/79e163e07f","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/Lean%20Six%20Sigma%20Green%20Belt%20Fundamentals%201.webp","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/Lean%20Six%20Sigma%20Green%20Belt%20Fundamentals%202.webp"],
["Lean Six Sigma: Analyze, Improve, and Control Tools","PMI","Oct 2026","https://www.linkedin.com/learning/certificates/16d52e97f09a213a5a0867897cabbc536abc30ff34ae3c2e1488fdcd45289009","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/Lean%20Six%20Sigma%20Analyze,%20Improve,%20and%20Control%20Tools%201.webp","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/Lean%20Six%20Sigma%20Analyze,%20Improve,%20and%20Control%20Tools%202.webp"],
["Six Sigma Yellow Belt","NASBA","Oct 2026","https://www.linkedin.com/learning/certificates/9c4838f3ecac114b9510e564f2f60a26ace7e11b3536f76af91e7f16718502cf?trk=share_certificate","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/Yellow-belt.webp"],
["IATF 16949:2016 – Quality Management System Specifics for Automotive Industry","Alison","Aug 2026","https://alison.com/verify/8adf26f59c","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/IATF%2016949.webp"],
["Good Manufacturing Practices (GMP)","Alison","Aug 2026","https://alison.com/verify/86ccee4adf","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/GMP.webp"]],[
["Quality Management for Operational Excellence","PMI","Oct 2026","https://www.linkedin.com/learning/certificates/76dd0a4b115cd556d187fb53e46940fd13556f25423eeaaa03f76d2c0a01938f","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/Quality-Management-for-Operational-Excellence-1.webp","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/Quality-Management-for-Operational-Excellence-2.webp","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/Quality-Management-for-Operational-Excellence-3.webp"],
["Project Management Foundations: Quality","PMI","Oct 2026","https://www.linkedin.com/learning/certificates/cef38ae4677a5f611bfd3bc4517b0e340160779f833820361ff7ee89c150c73e","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/Project%20Management%20Foundations%20Quality%201.webp","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/Project%20Management%20Foundations%20Quality%202.webp","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/Project-Management-Foundations-Quality-3.webp"],
["Root Cause Analysis: Getting to the Root of Business Problems","PMI","Oct 2026","https://www.linkedin.com/learning/certificates/537b471dd70435273e263f994d69cae32f4c6c58f9fe18e45ad4d1185e4a0f0b?trk=share_certificate","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/Root-Cause-Analysis-Getting-to-the-Root-of-Business-Problems-1.webp","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/Root-Cause-Analysis-Getting-to-the-Root-of-Business-Problems-2.webp"],
["A3 Problem Solving for Continuous Improvement","PMI","Oct 2026","https://www.linkedin.com/learning/certificates/34a2a1b6d81cad6c30a01ad6b4b77e95d5b36ab44b529ee95923bac5b35149c5?trk=share_certificate","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/A3%20problem%20solving%201.webp","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/A3%20problem%20solving%202.webp","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/A3%20problem%20solving%203.webp"],
["Process Improvement Foundations","PMI","Oct 2026","https://www.linkedin.com/learning/certificates/9b17e94cdb1f22acc2244912734aaba00b99ad96542cc16af2e76a882af93c5d","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/Process%20improvement%20foundation%201.webp","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/Process%20improvement%20foundation%202.webp","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/Process%20improvement%20foundation%203.webp"],
["Gemba Kaizen: A Commonsense Approach to Continuous Improvement","LinkedIn","Oct 2026","https://www.linkedin.com/learning/certificates/8bb7d5c5c0594389bd5c77bd869d1051845c216c5b39b951cb8b4787891a7717","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/Gemba%20Kaizen.webp"],
["Stay Lean with Kanban","PMI","Nov 2026","https://www.linkedin.com/learning/certificates/039241e249d186553e42abb49efa0df89d0d1554a45cc1c9194a8b613b5e506e","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/Kanban%201.webp","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/Kanban%202.webp"]],[
["Project Management Foundations","PMI","Oct 2026","https://www.linkedin.com/learning/certificates/a82c1c5e5cd6001f501070bfefe4b0bca956ffb8626ce6af651f6a4b7e30f174","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/Project%20Management%20Foundations%20Certificate%201.webp","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/Project%20Management%20Foundations%20Certificate%202.webp"],
["Leadership: Practical Skills","PMI","Nov 2026","https://www.linkedin.com/learning/certificates/681b03a10edd5701a723f9a9a8ef3eb81ac2131701126890ac01c27f565a16c2","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/Leadership%20Practical%20Skills%201.webp","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/Leadership%20Practical%20Skills%202.webp"],
["Leadership Mindsets","PMI","Oct 2026","https://www.linkedin.com/learning/certificates/55c5ad8ebae63acfedafeb5668f4743943b0cc5bd0e7f3e73113fba982258889","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/Leadership%20Mindsets%201.webp","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/Leadership%20Mindsets%202.webp"],
["Outlook: Tips and Tricks","LinkedIn","Nov 2026","https://www.linkedin.com/learning/certificates/61d12e2c2a8f06f31b3bd81edc905c4d8e5fffbf48f917156ea0fe8b695e4382","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/Outlook%20Tips%20and%20Tricks.webp"],
["Core Management Skills & Business Planning","Amideast Egypt","","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/Core management skills and business planning training.jpeg"],
["English for the Workplace","Amideast Egypt","","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/Certificate of English for the workplace.jpeg"],
["Workforce Passport Program","Professional Development Foundation","","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/workforce passport program.jpeg"],
["Diploma of the Special Life","Egyptian Engineers Syndicate","","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/Diploma of the special life.jpeg"],
["Autodesk AutoCAD Certified","Autodesk","","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/AutoCad.jpeg"],
["Using AutoCAD in Landscape","Mansoura University","","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/Using AutoCad Program in Landscape.jpeg"],
["Graphics","YAT Learning Centers","","https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/Graphics.jpeg"]]];
const isImg=u=>/\.(jpe?g|png|webp|gif|avif)(\?|#|$)/i.test(u||'');
const isUrl=u=>/^https?:\/\//.test((u||'').trim());
const encU=u=>String(u||'').trim().replace(/ /g,'%20');
/* كل شهادة ممكن يكون ليها صورة أو أكثر: العنصر الرابع لو كان صورة، وكل العناصر من الخامس فصاعدًا لو كانت روابط صور */
const certImgs=c=>{const out=[];const add=u=>{u=String(u||'').trim();if(isImg(u)&&!out.includes(u))out.push(u)};if(isUrl(c[3]))add(c[3]);c.slice(4).forEach(add);return out};
/* رابط التحقق: العنصر الرابع لو كان صفحة (مش صورة) */
const certLink=c=>isUrl(c[3])&&!isImg(c[3])?c[3]:'';
const CERT_IMG=[];
CC.forEach((tr,ti)=>tr.forEach(c=>{const ims=certImgs(c);if(ims.length){const lk=certLink(c);c._k=CERT_IMG.length;CERT_IMG.push({t:ti,imgs:ims.map(encU),cap:c[0],sub:c[1]+(c[2]?' \u00b7 '+c[2]:''),link:encU(lk||ims[0]),lk:lk?'vf':'orig'})}}));
const EYE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>';
const certHTML=d=>CC.map((tr,i)=>`<div class="tier"><h3 class="gt">${d['t'+(i+1)]}</h3><p class="ts">${d['t'+(i+1)+'s']}</p><div class="cg c${i+1}">${tr.map(c=>{const pv=c._k!==undefined,lk=certLink(c);
const nImg=pv?CERT_IMG[c._k].imgs.length:0;
const acts=(pv?`<em class="pvl">${EYE}${d.cPrev}${nImg>1?`<i class="cnt">${nImg}</i>`:''}</em>`:'')+(lk?`<a class="vf" href="${encU(lk)}" target="_blank" rel="noopener">${d.vf} \u2197</a>`:'');
return `<div class="cc${pv?' pv':''}"${pv?` data-ck="${c._k}" tabindex="0" role="button" aria-label="${d.cPrev}: ${c[0].replace(/"/g,'')}"`:''}><b>${c[0]}</b><span>${c[1]}${c[2]?' \u00b7 '+c[2]:''}</span>${acts?`<div class="cact">${acts}</div>`:''}</div>`}).join('')}</div></div>`).join('');

const R=document.documentElement;let L='en';
const SEC=[['home','m0'],['about','n1'],['exp','n2'],['projects','n6'],['skills','n5'],['cred','n3'],['contact','n4']];
function draw(){const d=D[L];R.lang=L;R.dir=L==='ar'?'rtl':'ltr';
document.querySelectorAll('[data-i]').forEach(e=>e.textContent=d[e.dataset.i]);
lang.textContent=L==='ar'?'EN':'عربي';
const _ll=L==='ar'?'Switch to English':'التبديل إلى العربية';lang.setAttribute('aria-label',_ll);lang.title=_ll;lang.setAttribute('lang',L==='ar'?'en':'ar');
skillsBox.innerHTML=`<p class="sub">${d.skT1}</p><div class="sk-grid">${d.sk.lv.map(s=>`<div class="lv"><div class="row"><b>${s.n}</b><span class="lbl">${s.l}</span></div><div class="segs">${[1,2,3,4,5].map(k=>`<i class="${k<=s.v?'f':''}" style="--k:${k}"></i>`).join('')}</div></div>`).join('')}</div><p class="sub">${d.skT2}</p><div class="tools">${d.sk.tools.map(t=>`<div class="tool"><span class="mono">${t[0]}</span><b>${t[1]}</b></div>`).join('')}</div>`;
menuPanel.innerHTML=SEC.map((s,i)=>`<a href="#${s[0]}"><small>0${i+1}</small>${d[s[1]]}</a>`).join('');
document.querySelectorAll('.cpy').forEach(b=>b.setAttribute('aria-label',d.cCopy+' — '+b.dataset.copy));toTop.setAttribute('aria-label',d.top);toTop.title=d.top;cvBtn.setAttribute('aria-label',d.cv);menuBtn.setAttribute('aria-label',d.menu);
renderProject();
tags.innerHTML=d.skills.map(s=>`<span class="tag">${s}</span>`).join('');
certs.innerHTML=certHTML(d);
renderCertGallery();
tl.innerHTML=d.exp.map((x,i)=>`<article class="it${x.cur?' cur':''}"><h3>${x.t}${x.cur?`<span class="now">${d.now}</span>`:''}</h3><div class="co">${x.c}</div><span class="dt">${x.d}</span><div class="bd" id="bd${i}">${x.o?`<p class="ov">${x.o}</p>`:''}${x.g?x.g.map((g,j)=>`<h4>${j+1}. ${g.h}</h4><ul>${g.p.map(b=>`<li>${b}</li>`).join('')}</ul>`).join(''):`<ul>${x.b.map(b=>`<li>${b}</li>`).join('')}</ul>`}</div><button class="more" type="button" aria-expanded="false" aria-controls="bd${i}">${d.more}</button></article>`).join('');
document.title=d.name+' — '+d.role;stagger();spy()}
tl.addEventListener('click',e=>{const b=e.target.closest('.more');if(!b)return;
const it=b.closest('.it'),o=it.classList.toggle('open');
b.setAttribute('aria-expanded',o);b.textContent=o?D[L].less:D[L].more});
lang.onclick=()=>{L=L==='ar'?'en':'ar';draw()};
theme.onclick=()=>{const dk=R.dataset.theme==='dark';R.dataset.theme=dk?'light':'dark';
const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=dk?'#f8f5ec':'#080d19'};


/* ---------- Project gallery ----------
   ضع رابط كل صورة مكان "اكتب اللينك" (رابط كامل https أو مسار ملف مثل images/team.jpg) */
const GAL=[
{src:'https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/1785344353747.jpeg',en:'Team With Prof: Moheb Elshrabasy',ar:'الفريق مع الأستاذ الدكتور: محب الشرباصي'},
{src:'https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/1785344344999.jpeg',en:'The Team with the college dean and some professors',ar:'الفريق مع عميد الكلية وعدد من الأساتذة'},
{src:'https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/1785344345018.jpeg',en:'The Egyptian newspaper (Al-Rai) publishes the graduation project',ar:'جريدة «الرأي» المصرية تنشر مشروع التخرج'},
{src:'https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/1785344353815.jpeg',en:'The graduation project',ar:'مشروع التخرج'},
{src:'https://raw.githubusercontent.com/moatazshabara/Moatazshabara/main/1785345129939.jpeg',en:'Machine tank with a board displaying the team names',ar:'خزان الماكينة مع لوحة تعرض أسماء الفريق'}];
const imgOK=s=>/^(https?:\/\/\S+|[\w\-./%]+\.(jpe?g|png|webp|avif|gif))(\?\S*)?$/i.test((s||'').trim());
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const capOf=g=>L==='ar'?g.ar:g.en;
const rtl=()=>R.dir==='rtl';
const CAM='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 011 1v9a1 1 0 01-1 1H4a1 1 0 01-1-1V9a1 1 0 011-1z"/><circle cx="12" cy="13" r="3.5"/></svg>';
const CHEV='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
const EXPD='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
let gi=0,gT=null,gPause=false,gSeen=false,gIO=null;
const GAP=6500,REDUCE=matchMedia('(prefers-reduced-motion: reduce)').matches;

function renderProject(){const d=D[L],p=d.pj;
const slides=GAL.map((g,i)=>imgOK(g.src)?`<figure class="sl${i===gi?' on':''}" data-i="${i}"><img class="bg" src="${esc(g.src)}" alt="" aria-hidden="true" loading="lazy"><img class="fg" src="${esc(g.src)}" alt="${esc(capOf(g))}" loading="lazy" draggable="false"></figure>`:`<figure class="sl tile${i===gi?' on':''}" data-i="${i}"><div class="pt">${CAM}<b>${pad(i+1)}</b></div></figure>`).join('');
const thumbs=GAL.map((g,i)=>`<button class="th${i===gi?' on':''}" type="button" data-g="go" data-i="${i}" aria-label="${esc(capOf(g))}">${imgOK(g.src)?`<img src="${esc(g.src)}" alt="" loading="lazy" draggable="false">`:`<span>${pad(i+1)}</span>`}</button>`).join('');
projBox.innerHTML=`<article class="pj card"><div class="pj-top"><span class="pj-badge">${d.pjB}</span><span class="pj-date">${p.y}</span></div>
<h3>${p.t}</h3><p class="pj-intro">${p.i}</p>
<div class="pj-grid"><div><h4>${p.fT}</h4><ul>${p.f.map(x=>`<li>${x}</li>`).join('')}</ul></div><div><h4>${p.rT}</h4><ul>${p.r.map(x=>`<li>${x}</li>`).join('')}</ul></div></div>
<div class="pj-foot"><div class="tags">${p.s.map(s=>`<span class="tag">${s}</span>`).join('')}</div><span class="pj-assoc">◆ ${p.a}</span></div></article>
<div class="gal"><h3 class="gal-h gt">${d.gT}</h3><p class="gal-s">${d.gS}</p>
<div class="stage" id="gStage" tabindex="0" role="group" aria-roledescription="carousel" aria-label="${d.gT}">${slides}
<div class="gcap"><span class="gnum" id="gNum"></span><p id="gCap"></p></div>
<button class="gbtn prev" type="button" data-g="prev" aria-label="${d.gPrev}">${CHEV}</button><button class="gbtn next" type="button" data-g="next" aria-label="${d.gNext}">${CHEV}</button>
<button class="gbtn open" type="button" data-g="open" aria-label="${d.gOpen}">${EXPD}</button>
<div class="gbar"><i id="gBar"></i></div></div>
<div class="thumbs" id="gThumbs">${thumbs}</div></div>`;
const g=projBox.querySelector('.gal');
g.addEventListener('mouseenter',()=>gSetPause(true));g.addEventListener('mouseleave',()=>gSetPause(false));
g.addEventListener('focusin',()=>gSetPause(true));g.addEventListener('focusout',()=>gSetPause(false));
if(gIO)gIO.disconnect();gIO=new IntersectionObserver(es=>{gSeen=es[0].isIntersecting;gSchedule()},{threshold:.35});gIO.observe(g);
lbPrev.setAttribute('aria-label',d.gPrev);lbNext.setAttribute('aria-label',d.gNext);lbX.setAttribute('aria-label',d.gClose);
gShow()}

function gShow(){document.querySelectorAll('#gStage .sl').forEach(s=>s.classList.toggle('on',+s.dataset.i===gi));
const th=[...document.querySelectorAll('#gThumbs .th')];th.forEach(t=>t.classList.toggle('on',+t.dataset.i===gi));
const cur=th[gi];if(cur){const b=gThumbs.getBoundingClientRect(),r=cur.getBoundingClientRect();gThumbs.scrollBy({left:(r.left+r.width/2)-(b.left+b.width/2),behavior:'smooth'})}
gNum.textContent=pad(gi+1)+' / '+pad(GAL.length);gCap.textContent=capOf(GAL[gi]);gCap.classList.remove('in');void gCap.offsetWidth;gCap.classList.add('in');
if(lb.classList.contains('open')&&lbMode==='gal'){lbIdx=gi;lbRender()}gSchedule()}
function gGo(n){gi=(n+GAL.length)%GAL.length;gShow()}
function gSetPause(v){gPause=v;gSchedule(v)}
function gSchedule(keepBar){clearTimeout(gT);const g=document.querySelector('.gal');if(!g)return;
const off=REDUCE||GAL.length<2;g.classList.toggle('noauto',off);
const stop=off||gPause||!gSeen||document.hidden||lb.classList.contains('open');g.classList.toggle('paused',stop);
const bar=document.getElementById('gBar');if(bar&&keepBar!==true){bar.style.animation='none';void bar.offsetWidth;bar.style.animation=''}
if(!stop)gT=setTimeout(()=>gGo(gi+1),GAP)}
document.addEventListener('visibilitychange',()=>gSchedule());

/* click + swipe on the stage */
let sx=null,sy=0;
projBox.addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b)return;const a=b.dataset.g;
if(a==='prev')gGo(gi-1);else if(a==='next')gGo(gi+1);else if(a==='go')gGo(+b.dataset.i);else if(a==='open')lbOpen('gal')});
projBox.addEventListener('pointerdown',e=>{if(e.target.closest('.gbtn'))return;if(e.target.closest('#gStage')){sx=e.clientX;sy=e.clientY}});
projBox.addEventListener('pointerup',e=>{if(sx===null)return;const dx=e.clientX-sx,dy=e.clientY-sy;sx=null;
if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))gGo(gi+(((dx<0)!==rtl())?1:-1));else if(Math.abs(dx)<8&&Math.abs(dy)<8)lbOpen('gal')});
projBox.addEventListener('pointercancel',()=>{sx=null});

/* lightbox (shared by project gallery + certificate previews) */
let lbItems=[],lbIdx=0,lbMode='gal';
function lbRender(){const it=lbItems[lbIdx];if(!it)return;
lbStage.innerHTML=imgOK(it.src)?`<img src="${esc(it.src)}" alt="${esc(it.cap)}" draggable="false">`:`<div class="lbtile">${CAM}<b>${pad(lbIdx+1)}</b></div>`;
lbCap.innerHTML=esc(it.cap)+(it.sub?`<small>${esc(it.sub)}</small>`:'');lbNum.textContent=pad(lbIdx+1)+' / '+pad(lbItems.length);
const nx=lbItems[(lbIdx+1)%lbItems.length];if(nx&&nx!==it&&imgOK(nx.src)){const pr=new Image();pr.src=nx.src}
if(it.link){lbLink.href=it.link;lbLink.textContent=it.lk==='vf'?D[L].vf+' \u2197':D[L].lbOrig;lbLink.hidden=false}else{lbLink.hidden=true}}
function lbOpen(mode,idx){lbMode=mode||'gal';if(lbMode==='gal'){lbItems=GAL.map(g=>({src:g.src,cap:capOf(g)}));lbIdx=gi}else if(lbMode==='cgal'){lbItems=cgItems.map(x=>({src:x.src,cap:x.cap,sub:x.sub,link:x.link,lk:x.lk}));lbIdx=cgI}else{const ce=CERT_IMG[idx||0];lbItems=ce.imgs.map(src=>({src,cap:ce.cap,sub:ce.sub,link:ce.link,lk:ce.lk}));lbIdx=0}
lb.classList.toggle('single',lbItems.length<2);
lb.classList.add('open');lb.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';lbRender();gSchedule();lbX.focus();
if(!lbPushed){try{history.pushState({lb:1},'');lbPushed=true}catch(err){}}}
let lbPushed=false;
/* زرار الرجوع في المتصفح/الموبايل يقفل المعاينة بدل ما يطلعك من الصفحة */
function lbClose(fromPop){if(!lb.classList.contains('open'))return;
lb.classList.remove('open');lb.setAttribute('aria-hidden','true');document.body.style.overflow='';gSchedule();
if(lbPushed){lbPushed=false;if(fromPop!==true){try{history.back()}catch(err){}}}}
window.addEventListener('popstate',()=>{if(lb.classList.contains('open')){lbPushed=false;lbClose(true)}});
function lbStep(n){if(!lbItems.length)return;lbIdx=(lbIdx+n+lbItems.length)%lbItems.length;if(lbMode==='gal')gGo(lbIdx);else if(lbMode==='cgal')cgGo(lbIdx);else lbRender()}
lbX.onclick=()=>lbClose();lbPrev.onclick=()=>lbStep(-1);lbNext.onclick=()=>lbStep(1);
lb.addEventListener('click',e=>{if(e.target===lb||e.target===lbStage)lbClose()});
let lx=null,ly=0;
lbStage.addEventListener('pointerdown',e=>{lx=e.clientX;ly=e.clientY});
lbStage.addEventListener('pointerup',e=>{if(lx===null)return;const dx=e.clientX-lx,dy=e.clientY-ly;lx=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))lbStep(((dx<0)!==rtl())?1:-1)});
document.addEventListener('keydown',e=>{const o=lb.classList.contains('open'),id=document.activeElement&&document.activeElement.id,f=id==='gStage',cf=id==='cgStage';
if(e.key==='Escape'&&o){lbClose();return}
if((e.key==='ArrowRight'||e.key==='ArrowLeft')&&(o||f||cf)){e.preventDefault();const s=((e.key==='ArrowRight')!==rtl())?1:-1;if(o)lbStep(s);else if(f)gGo(gi+s);else cgGo(cgI+s)}
if(e.key==='Enter'&&(f||cf)){e.preventDefault();lbOpen(f?'gal':'cgal')}});
/* certificate previews */
certs.addEventListener('click',e=>{if(e.target.closest('a'))return;const c=e.target.closest('.cc.pv');if(c)lbOpen('cert',+c.dataset.ck)});
certs.addEventListener('keydown',e=>{if(e.target.closest('a'))return;const c=e.target.closest('.cc.pv');if(c&&(e.key==='Enter'||e.key===' ')){e.preventDefault();lbOpen('cert',+c.dataset.ck)}});



/* ---------- Calm staggered reveal ---------- */
function stagger(){['#tl>.it','.cg>.cc','.tools>.tool','.sk-grid>.lv','.ct>*','.pj-grid li','.tags>.tag'].forEach(sel=>document.querySelectorAll(sel).forEach((el,i)=>{el.classList.add('stg');el.style.setProperty('--i',i%8)}))}


/* ---------- Analytics (cookie-free، اختر واحد أو أكتر) ----------
   ضع القيمة مكان "اكتب اللينك". لو سيبتها زي ما هي مش بيتحمّل أي تتبّع.
   goatcounter : اسم حسابك فقط، مثال: moataz  (يعني moataz.goatcounter.com)
   cloudflare  : الـ token اللي بيديهولك Cloudflare Web Analytics
   plausible   : دومين موقعك، مثال: eng-moatazshabara.runasp.net            */
const ANALYTICS={goatcounter:'moatazshabara',cloudflare:'اكتب اللينك',plausible:'اكتب اللينك'};
const anOK=s=>/^[A-Za-z0-9][A-Za-z0-9._-]{2,}$/.test((s||'').trim());
(function loadAnalytics(){
if(/^(localhost|127\.|0\.0\.0\.0)/.test(location.hostname)||location.protocol==='file:')return;
const add=(src,attrs)=>{const s=document.createElement('script');s.src=src;s.async=true;Object.keys(attrs||{}).forEach(k=>s.setAttribute(k,attrs[k]));document.head.appendChild(s)};
if(anOK(ANALYTICS.goatcounter))add('https://gc.zgo.at/count.js',{'data-goatcounter':'https://'+ANALYTICS.goatcounter.trim()+'.goatcounter.com/count'});
if(anOK(ANALYTICS.cloudflare))add('https://static.cloudflareinsights.com/beacon.min.js',{'data-cf-beacon':JSON.stringify({token:ANALYTICS.cloudflare.trim()}),defer:''});
if(anOK(ANALYTICS.plausible)){window.plausible=window.plausible||function(){(window.plausible.q=window.plausible.q||[]).push(arguments)};add('https://plausible.io/js/script.js',{'data-domain':ANALYTICS.plausible.trim(),defer:''})}
})();

/* ---------- عدّاد الزيارات من GoatCounter (يظهر في آخر الصفحة) ----------
   لازم تفعّل في GoatCounter: Settings ← Site ← "Allow adding visitor counts on your website" */
(function visitorCounter(){
if(!anOK(ANALYTICS.goatcounter))return;
if(/^(localhost|127\.|0\.0\.0\.0)/.test(location.hostname)||location.protocol==='file:')return;
fetch('https://'+ANALYTICS.goatcounter.trim()+'.goatcounter.com/counter/TOTAL.json',{headers:{Accept:'application/json'}})
.then(r=>r.ok?r.json():Promise.reject(r.status))
.then(o=>{if(!o||o.count===undefined)return;vcN.textContent=o.count;vcU.textContent=o.count_unique||o.count;vc.hidden=false})
.catch(()=>{/* لو الإعداد مقفول أو الخدمة مش متاحة، العدّاد بيفضل مخفي */});
})();

/* تتبّع أحداث مهمة: تحميل الـ CV، التواصل، المشاركة (بدون أي بيانات شخصية) */
function track(name){try{if(window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:'event/'+name,title:name,event:true})}catch(e){}
try{if(window.plausible)window.plausible(name)}catch(e){}}
document.addEventListener('click',e=>{const a=e.target.closest('a,button');if(!a)return;
if(a.id==='cvBtn')track('cv-download');
else if(a.id==='qrDl')track('qr-download');
else if(a.id==='qrSh')track('share');
else if(a.classList.contains('cpy'))track('copy-contact');
else if(a.classList.contains('vf'))track('verify-certificate');
else if(a.tagName==='A'){const h=a.getAttribute('href')||'';if(/wa\.me|whatsapp/i.test(h))track('whatsapp');else if(/linkedin\.com/i.test(h))track('linkedin');else if(/^mailto:/i.test(h))track('email');else if(/^tel:/i.test(h))track('phone')}});


/* ---------- Contact form (Web3Forms) ---------- */
cf.addEventListener('submit',async e=>{e.preventDefault();const d=D[L];
if(cf.elements.botcheck&&cf.elements.botcheck.checked)return;
cfBtn.disabled=true;cfLbl.textContent=d.cfSending;cfSt.className='cf-st';cfSt.textContent='';
try{const r=await fetch(cf.action,{method:'POST',headers:{Accept:'application/json'},body:new FormData(cf)});
const out=await r.json();
if(r.ok&&out.success){track('contact-form');cfSt.textContent=d.cfOk;cfSt.className='cf-st ok';cf.reset()}else{throw new Error(out.message||'send failed')}}
catch(err){console.error(err);cfSt.textContent=d.cfErr;cfSt.className='cf-st err'}
finally{cfBtn.disabled=false;cfLbl.textContent=d.cfS}});

/* ---------- Toast, copy buttons, share ---------- */
const toastEl=document.getElementById('toast');let toastT=null;
function toast(msg){toastEl.textContent=msg;toastEl.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>toastEl.classList.remove('show'),1900)}
async function copyText(t){try{await navigator.clipboard.writeText(t);return true}catch(err){try{const a=document.createElement('textarea');a.value=t;a.setAttribute('readonly','');a.style.cssText='position:fixed;left:-9999px;top:0';document.body.appendChild(a);a.select();const ok=document.execCommand('copy');a.remove();return ok}catch(e2){return false}}}
document.addEventListener('click',async e=>{const b=e.target.closest('.cpy');if(!b)return;e.preventDefault();if(await copyText(b.dataset.copy))toast(D[L].copied)});
qrSh.onclick=async()=>{const d=D[L];if(navigator.share){try{await navigator.share({title:document.title,text:d.shareText,url:pageUrl()})}catch(err){}}else if(await copyText(pageUrl())){toast(d.copied)}};


/* ---------- Certificates gallery (all certificate images) ---------- */
let cgF=0,cgI=0,cgItems=[];
function cgBuild(){const out=[];CERT_IMG.forEach(e=>e.imgs.forEach((src,p)=>{if(cgF===0||e.t===cgF-1)out.push({src,cap:e.cap,sub:e.sub+(e.imgs.length>1?' \u00b7 '+(p+1)+'/'+e.imgs.length:''),link:e.link,lk:e.lk,t:e.t})}));cgItems=out;if(cgI>=out.length)cgI=0}
function cgSlide(it){return `<figure class="sl"><img class="bg" src="${esc(it.src)}" alt="" aria-hidden="true" decoding="async"><img class="fg" src="${esc(it.src)}" alt="${esc(it.cap)}" decoding="async" draggable="false"></figure>`}
function cgThumbs(){return cgItems.map((it,i)=>`<button class="th${i===cgI?' on':''}" type="button" data-cg="go" data-i="${i}" aria-label="${esc(it.cap)}"><img src="${esc(it.src)}" alt="" loading="lazy" decoding="async" draggable="false"></button>`).join('')}
function renderCertGallery(){const d=D[L];if(!CERT_IMG.length){certGal.innerHTML='';return}
cgBuild();
const labels=[d.cgAll,d.cgF1,d.cgF2,d.cgF3];
certGal.innerHTML=`<div class="gal cgal"><h3 class="gal-h gt">${d.cgT}</h3><p class="gal-s">${d.gS}</p>
<div class="chips" role="group">${labels.map((l,i)=>`<button class="chip${i===cgF?' on':''}" type="button" data-cg="f" data-i="${i}">${l}</button>`).join('')}</div>
<div class="stage" id="cgStage" tabindex="0" role="group" aria-roledescription="carousel" aria-label="${d.cgT}"><div class="cgslides" id="cgSlides"></div>
<div class="gcap"><span class="gnum" id="cgNum"></span><p id="cgCap"></p><small class="gsub" id="cgSub"></small></div>
<button class="gbtn prev" type="button" data-cg="prev" aria-label="${d.gPrev}">${CHEV}</button><button class="gbtn next" type="button" data-cg="next" aria-label="${d.gNext}">${CHEV}</button>
<button class="gbtn open" type="button" data-cg="open" aria-label="${d.gOpen}">${EXPD}</button></div>
<div class="thumbs" id="cgThumbs">${cgThumbs()}</div></div>`;
cgGo(cgI,true)}
function cgGo(n,init){if(!cgItems.length)return;cgI=(n+cgItems.length)%cgItems.length;const it=cgItems[cgI];
[...cgSlides.children].forEach(s=>{s.classList.remove('on');setTimeout(()=>s.remove(),1000)});
const wrap=document.createElement('div');wrap.innerHTML=cgSlide(it);const f=wrap.firstElementChild;cgSlides.appendChild(f);void f.offsetWidth;f.classList.add('on');
const th=[...cgThumbs_().children];th.forEach((t,i)=>t.classList.toggle('on',i===cgI));
const cur=th[cgI];if(cur&&!init){const b=cgThumbs_().getBoundingClientRect(),r=cur.getBoundingClientRect();cgThumbs_().scrollBy({left:(r.left+r.width/2)-(b.left+b.width/2),behavior:'smooth'})}
cgNum.textContent=pad(cgI+1)+' / '+pad(cgItems.length);cgCap.textContent=it.cap;cgSub.textContent=it.sub;cgCap.classList.remove('in');void cgCap.offsetWidth;cgCap.classList.add('in');
const nx=cgItems[(cgI+1)%cgItems.length];if(nx&&nx!==it){const pr=new Image();pr.src=nx.src}
if(lb.classList.contains('open')&&lbMode==='cgal'){lbIdx=cgI;lbRender()}}
function cgThumbs_(){return document.getElementById('cgThumbs')}
let csx=null,csy=0;
certGal.addEventListener('click',e=>{const b=e.target.closest('[data-cg]');if(!b)return;const a=b.dataset.cg;
if(a==='prev')cgGo(cgI-1);else if(a==='next')cgGo(cgI+1);else if(a==='go')cgGo(+b.dataset.i);else if(a==='open')lbOpen('cgal');
else if(a==='f'){cgF=+b.dataset.i;cgI=0;cgBuild();certGal.querySelectorAll('.chip').forEach((c,i)=>c.classList.toggle('on',i===cgF));cgThumbs_().innerHTML=cgThumbs();cgThumbs_().scrollTo({left:0});cgGo(0,true)}});
certGal.addEventListener('pointerdown',e=>{if(e.target.closest('.gbtn'))return;if(e.target.closest('#cgStage')){csx=e.clientX;csy=e.clientY}});
certGal.addEventListener('pointerup',e=>{if(csx===null)return;const dx=e.clientX-csx,dy=e.clientY-csy;csx=null;
if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))cgGo(cgI+(((dx<0)!==rtl())?1:-1));else if(Math.abs(dx)<8&&Math.abs(dy)<8)lbOpen('cgal')});
certGal.addEventListener('pointercancel',()=>{csx=null});

/* ---------- Dropdown menu (top-left) ---------- */
function setMenu(o){menuWrap.classList.toggle('open',o);menuBtn.setAttribute('aria-expanded',o)}
menuBtn.onclick=e=>{e.stopPropagation();setMenu(!menuWrap.classList.contains('open'))};
document.addEventListener('click',e=>{if(!menuWrap.contains(e.target))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){setMenu(false)}});
menuPanel.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});

/* ---------- Scroll spy + progress bar + back-to-top ---------- */
function spy(){const de=document.documentElement,y=window.scrollY,max=de.scrollHeight-innerHeight;
prog.style.width=(max>0?Math.min(100,y/max*100):0)+'%';
let cur='home';SEC.forEach(([id])=>{const el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<=150)cur=id});
if(max>0&&y>=max-4)cur='contact';
document.querySelectorAll('.nl a,.menu-panel a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+cur));
toTop.classList.toggle('show',y>600)}
let tick=false;addEventListener('scroll',()=>{if(tick)return;tick=true;requestAnimationFrame(()=>{spy();tick=false})},{passive:true});
addEventListener('resize',spy);
toTop.onclick=()=>window.scrollTo({top:0,behavior:'smooth'});

/* ---------- QR code of the page ---------- */
const SITE_URL='https://eng-moatazshabara.runasp.net/'; /* رابط صفحتك بعد الرفع، مثال: https://yourname.github.io/ */
const pageUrl=()=>/^https?:\/\//.test(SITE_URL)?SITE_URL:location.href.split('#')[0];
function mkQR(el,size){return new QRCode(el,{text:pageUrl(),width:size,height:size,colorDark:'#0a1226',colorLight:'#ffffff',correctLevel:QRCode.CorrectLevel.H})}
if(typeof QRCode==='undefined'){qrCard.hidden=true}else{mkQR(qrBox,200)}
qrDl.onclick=()=>{try{const tmp=document.createElement('div');tmp.style.cssText='position:fixed;left:-9999px;top:0';document.body.appendChild(tmp);mkQR(tmp,600);
const src=tmp.querySelector('canvas'),c=document.createElement('canvas');c.width=720;c.height=860;const x=c.getContext('2d');
x.fillStyle='#fff';x.fillRect(0,0,720,860);x.drawImage(src,60,60,600,600);x.textAlign='center';
x.fillStyle='#0a1226';x.font='700 46px "Cormorant Garamond",Georgia,serif';x.fillText('Moataz Shabara',360,735);
x.fillStyle='#8c6a1c';x.fillRect(300,758,120,3);
x.font='600 20px Montserrat,Arial,sans-serif';x.fillText('LEADPREP QA TECHNICIAN',360,805);
const a=document.createElement('a');a.href=c.toDataURL('image/png');a.download='Moataz-Shabara-QR.png';document.body.appendChild(a);a.click();a.remove();tmp.remove()}catch(err){console.error(err)}};
qrCp.onclick=async()=>{if(await copyText(pageUrl())){qrCp.textContent=D[L].qrOk;toast(D[L].copied);setTimeout(()=>{qrCp.textContent=D[L].qrC},1800)}};
draw();yr.textContent=new Date().getFullYear();
/* Auto years of experience: counts full years since Feb 2020 (month index 1). Updates itself every year. */
const CAREER_START=new Date(2020,1,1);
function calcYears(){const n=new Date();let y=n.getFullYear()-CAREER_START.getFullYear();
if(n.getMonth()<CAREER_START.getMonth())y--;return Math.max(1,y)}
yrs.dataset.c=calcYears();
/* Auto certificates count from the list above */
certn.dataset.c=CC.reduce((a,t)=>a+t.length,0);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');
e.target.querySelectorAll('[data-c]').forEach(c=>{const to=+c.dataset.c,s=c.dataset.s,t0=performance.now();
(function k(t){const p=Math.min((t-t0)/1900,1),e=p===1?1:1-Math.pow(2,-10*p);c.textContent=Math.round(to*e).toLocaleString('en')+(s||'');if(p<1)requestAnimationFrame(k)})(t0)});
io.unobserve(e.target)}),{threshold:.12});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));

/* ---------- Print: أظهر كل شيء قبل الطباعة (الأنيميشن والعدّادات) ---------- */
addEventListener('beforeprint',()=>{
document.querySelectorAll('.rv').forEach(e=>e.classList.add('in'));
document.querySelectorAll('[data-c]').forEach(c=>{c.textContent=(+c.dataset.c).toLocaleString('en')+(c.dataset.s||'')})});
