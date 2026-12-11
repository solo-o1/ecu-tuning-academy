const STORE_KEY = "ecuAcademyV2";
const weeks = [
{n:"01–02",title:"أساسيات المحرك والكهرباء",level:"مبتدئ",desc:"افهم ما يحدث داخل المحرك وكيف تتحول إشارات الحساسات إلى قرارات من كمبيوتر السيارة.",tasks:["شاهد شرح دورة الأربع أشواط وحدد شوط السحب والضغط والقدرة والعادم","اشرح الفرق بين محرك بنزين ومحرك ديزل بشكل مبسط","ميّز بين Sensor وActuator مع ثلاثة أمثلة لكل نوع","افهم وظيفة ECU وInjector وIgnition Coil","تعرّف على الفولت والأرضي والمقاومة والإشارة الكهربائية","ارسم مخططاً بسيطاً: حساس → ECU → مشغّل"]},
{n:"03–04",title:"قراءات المحرك ومبادئ المعايرة",level:"مبتدئ",desc:"تعلّم لغة التونينغ قبل التعامل مع أي جداول أو ملفات.",tasks:["اشرح AFR وLambda والفرق بينهما","تعرّف على RPM وLoad وMAP وTPS وIAT وECT","اشرح الفرق بين MAP وMAF","افهم Fuel Table ومحور RPM ومحور Load","افهم Ignition Timing وKnock كفكرتين أساسيتين","اقرأ شرحاً عن محركات NA وTurbo وميّز بينهما"]},
{n:"05–06",title:"Standalone ECU: Link وHaltech وECUMaster",level:"تأسيسي",desc:"استكشف برامج الشركات وأدلتها. من دون وحدة حقيقية ستتعلّم الواجهة والمفاهيم فقط، وليس الاتصال الفعلي.",tasks:["نزّل وافتح PCLink من الموقع الرسمي واقرأ صفحة Getting Started","ابحث في دليل Link عن إعدادات الحساسات ولا تغيّر إعداداً حقيقياً","شاهد جولة تعريفية ببرنامج Haltech NSP","افتح صفحة ECUMaster Downloads وحدد دليل EMU Black","اكتب مقارنة من صفحة واحدة بين Link وHaltech وECUMaster","اشرح الفرق بين إعداد Trigger Configuration وضبط الوقود"]},
{n:"07–08",title:"Data Logging والتحليل",level:"متوسط تأسيسي",desc:"المعاير الجيد يقرأ البيانات ويبحث عن سبب المشكلة، لا يغير الأرقام عشوائياً.",tasks:["أنشئ جدولاً تعليمياً فيه Time وRPM وTPS وMAP وLambda","ارسم RPM مقابل الزمن في Excel أو Sheets","اشرح ماذا يعني أن قراءة حساس غير منطقية أو ثابتة","تعرّف على Fuel Trims وClosed Loop وOpen Loop","اقرأ عن Wideband Oxygen Sensor وسبب أهمية معايرته","اكتب تقريراً يصف ملاحظة من بيانات افتراضية دون اقتراح تعديل خطر"]},
{n:"09–10",title:"Factory ECU: BIN وWinOLS وTunerPro",level:"تأسيسي",desc:"انتقل إلى عالم خرائط كمبيوتر الوكالة، حيث تختلف الملفات والتعريفات من ECU لآخر.",tasks:["افهم الفرق بين Binary وHexadecimal وملف BIN","تعرّف على ECU ID وHardware Number وSoftware Version","شاهد مقدمة WinOLS Demo وتعلّم معنى Project وMap وAxis","افهم وظيفة تعريف XDF في TunerPro","افهم Scaling وUnits وChecksum على مستوى المفهوم","اشرح لماذا لا يجوز استخدام ملف أو تعريف من ECU غير مطابق"]},
{n:"11–12",title:"مشروع التخرج وخطة التدريب الواقعي",level:"تأسيسي",desc:"اجمع معرفتك في مشروع نظري وقرر ما الذي تحتاجه للتدريب العملي المراقَب.",tasks:["ارسم مخطط إدارة محرك يتضمن 6 حساسات و3 مشغلات","قارن Standalone ECU مع Factory ECU Remapping","أنشئ قاموساً من 30 مصطلحاً إنجليزياً وعربياً","حلّ الاختبار الموجود في الموقع وأعد دراسة الأسئلة الخاطئة","اكتب تقريراً عن محاكي ECU Bench أو ECU Dojo","اكتب قائمة أسئلة تأخذها إلى مدرب أو ورشة متخصصة"]}];
const lessons = [
["⚙️","كيف يعمل محرك الاحتراق","المحرك يحوّل الطاقة الكيميائية للوقود إلى حركة. في محرك الأربع أشواط: سحب، ضغط، قدرة، عادم. افهم حركة المكبس والصمامات والعمود المرفقي قبل دراسة التونينغ.","ارسم دورة الأربع أشواط بترتيبها، واكتب ما يحدث للصمامات والمكبس في كل شوط."],
["🧠","ما هو ECU؟","وحدة التحكم الإلكترونية تستقبل إشارات من الحساسات، وتعالجها وفق معايرة وبرمجيات، ثم تتحكم بالمشغلات مثل البخاخات والكويلات وصمام الخانق الإلكتروني. ليست كل وحدات ECU متشابهة.","ارسم: Sensor → Input → ECU logic → Output → Actuator."],
["📡","الحساسات Sensors","أمثلة: CKP لسرعة وموضع عمود المرفق، CMP لموضع عمود الكامات، MAP لضغط مجمع السحب، MAF لكتلة الهواء، TPS لزاوية الخانق، IAT لحرارة هواء السحب، ECT لحرارة سائل التبريد.","اختر خمسة حساسات واكتب ماذا تقيس ولماذا يحتاجها الكمبيوتر."],
["🔌","المشغلات Actuators","المشغلات تنفذ أوامر الكمبيوتر، مثل Fuel Injectors وIgnition Coils وIdle Valve وElectronic Throttle وBoost Solenoid. يختلف نوع القيادة الكهربائية بحسب الجهاز.","اكتب ثلاثة أمثلة لمشغلات مع الوظيفة التي تؤديها."],
["⛽","AFR وLambda","AFR هي نسبة كتلة الهواء إلى كتلة الوقود. Lambda تقارن الخليط بنسبة التكافؤ الكيميائي للوقود المستخدم. Lambda=1 تعني خليطاً متكافئاً كيميائياً، لكنها ليست هدفاً مناسباً لكل ظروف التشغيل.","حوّل فهمك إلى شرح من جملتين: ما الفرق بين AFR وLambda؟"],
["🗺️","Fuel Table وVE","الجداول تربط متغيرات مثل سرعة المحرك والحمل بقيمة معايرة. VE تعني الكفاءة الحجمية، وهي نموذج يستخدمه كثير من أنظمة إدارة المحرك لتقدير الهواء/الوقود. تختلف طريقة الحساب بين الأنظمة.","افتح جدولاً افتراضياً فارغاً وحدد المحاور والوحدات؛ لا تستخدم قيماً كمعايرة حقيقية."],
["⚡","Ignition Timing","توقيت الإشعال يحدد توقيت الشرارة نسبة إلى موضع المكبس ودوران المحرك. التوقيت يتأثر بالحمل والسرعة والحرارة والوقود وتصميم المحرك. التغيير الخاطئ قد يسبب Knock أو تلفاً.","اشرح لماذا لا توجد قيمة توقيت واحدة آمنة لكل المحركات."],
["💥","Knock والاحتراق","Knock هو احتراق غير طبيعي قد يرفع الضغط والحرارة ويسبب تلفاً. يعتمد اكتشافه على الحساسات واستراتيجية الكمبيوتر، لكنه لا يجعل المحرك محمياً في جميع الظروف.","اكتب ثلاثة عوامل قد تؤثر في قابلية حدوث Knock، دون اقتراح تعديل."],
["🌪️","Turbo وBoost","التيربو يستخدم طاقة غازات العادم لتدوير ضاغط يزيد كتلة الهواء الداخلة. Boost هو ضغط الشحن فوق الضغط الجوي عادةً. يرتبط الأمر بحرارة هواء الشحن والوقود وحدود القطع والتبريد.","ارسم مسار الهواء من فلتر الهواء إلى التيربو والإنتركولر ثم المحرك."],
["📈","Data Logging","التسجيل يجمع قيماً زمنية من الحساسات والقنوات. التحليل يبحث عن الترابط بين RPM والحمل والخانق والضغط والحرارة والخلط، ويجب التحقق من صحة القياس قبل الاستنتاج.","أنشئ ملف CSV بخمسة أعمدة و10 صفوف افتراضية، وسمّه بوضوح Demo Data."],
["🧩","Standalone مقابل Factory ECU","Standalone ECU جهاز إدارة محرك مستقل يركب ويهيأ لمشروع معين. Factory ECU هو كمبيوتر المصنع المدمج مع أنظمة السيارة وقد يحتوي وظائف أخرى كثيرة. Remapping يغيّر بيانات المعايرة الموجودة ضمن ملفه.","اكتب مزايا وتحديات عامة لكل مسار."],
["💾","BIN وHex وMaps","ملف BIN يحتوي بيانات ثنائية. WinOLS يساعد على تحليل ملفات ECU وتحديد الخرائط، بينما TunerPro يستخدم تعريفات مثل XDF لعرض بيانات في جداول مفهومة. معرفة نوع ECU والنسخة والتعريف شرط أساسي.","تعرّف على Hex Editor بصرياً فقط. لا تعدل ولا تكتب ملفاً إلى ECU."]
];
const simulators = [
["ECU Bench","محاكي تونينغ داخل المتصفح","ابدأ به أولاً: تجارب Fuel وIgnition، VE، Dyno، Datalogging وKnock على محرك افتراضي. النماذج مبسطة وليست خرائط لمحرك حقيقي.","https://ecubench.com/tuning-simulator","المفضل كبداية"],
["ECU Dojo","محاكي محرك ودينو ثلاثي الأبعاد","يبني محركاً افتراضياً بأربع أو ست أسطوانات، ويتيح تحديات على خرائط متعددة وسجلات قنوات. مجاني للبدء وفق وصف الموقع.","https://ecudojo.com/","تعلّم تفاعلي"],
["Engine Simulator","محاكاة دورة المحرك والصوت","جرّب بنية المحرك وسلوكه وصوته بصورة تعليمية. ليس بديلاً لمحاكي معايرة ECU.","https://realenginesimulator.com/","لفهم المحرك"],
["HPA Academy – Free EFI Lesson","درس مجاني في EFI Tuning","درس تمهيدي يشرح نظام إدارة المحرك ومبادئ خرائط الوقود والإشعال والدينو.","https://www.hpacademy.com/free-live-lesson/","شرح من مدربين"],
["Tuning Simulator","لعبة/محاكي تدريب على الكمبيوتر","موجود على Windows وAndroid بحسب متجر Google Play، ويتضمن دروساً عن VE وKnock وBoost. تحقق من متطلبات جهازك والتكلفة داخل المتجر.","https://play.google.com/store/apps/details?id=com.scottbusby.tunelab","اختياري"]
];
const software = {
standalone:[
["Link PCLink","برنامج Link ECU","اقرأ الأدلة وتعرّف على واجهة PCLink وملفات المشاريع وDatalog. بدون ECU لن تتمكن من اختبار الاتصال أو معايرة محرك فعلي.","https://linkecu.com/software/","الموقع والتحميل"],
["Haltech NSP","برنامج Haltech","تعرّف على برنامج NSP وأجهزة Haltech ودليل المستخدم. راجع توافق البرنامج مع عائلة ECU وإصدارها.","https://www.haltech.com/","الموقع الرسمي"],
["ECUMaster EMU","برنامج EMU Black / EMU PRO","صفحة تنزيل رسمية فيها البرامج والأدلة وHow-to Guides وPinouts ومعايرات الحساسات.","https://www.ecumaster.com/downloads/","البرامج والأدلة"]
],
remap:[
["WinOLS","تحليل ملفات ECU","أداة احترافية لتحليل خرائط ملفات ECU. ابدأ بالـ Demo والدروس، وتذكر أنه لا توجد خريطة صحيحة من دون تعريف وتحقق مناسبين.","https://www.evc.de/en/download/down_winols.asp","Demo والدليل"],
["TunerPro","محرر خرائط وملفات","برنامج لتصفح وتحرير ملفات المعايرة باستخدام تعريفات XDF المناسبة. مناسب للتعلم على ملفات تعليمية مطابقة.","https://www.tunerpro.net/","تحميل ومعلومات"],
["EVC Video Tutorials","فيديوهات WinOLS","مكتبة فيديوهات تعليمية من مطور WinOLS. ابدأ بمبادئ المشروع والخرائط قبل أي تعديل.","https://www.evc.de/en/service/video.asp","الفيديوهات"]
],
support:[
["LibreOffice Calc","جداول ورسوم بيانية","استخدمه لتحليل CSV ورسم RPM وMAP وLambda مع الزمن. مجاني ومفتوح المصدر.","https://www.libreoffice.org/discover/calc/","تحميل"],
["Google Sheets","دفتر الجداول","يعمل عبر المتصفح لرسم جداول تدريبية ومحاور RPM وLoad ومتابعة القياسات الافتراضية.","https://sheets.google.com/","افتح Sheets"],
["GitHub","حفظ مشاريعك وملاحظاتك","اختياري لتعلم حفظ نسخ من ملفات الدروس والملاحظات البرمجية، وليس مكاناً لتنزيل ملفات ECU مجهولة.","https://github.com/","افتح GitHub"]
]};
const library = [
["ابدأ من الصفر",[
["Four-stroke engine explained","شرح دورة الأربع أشواط للمبتدئين","https://www.youtube.com/results?search_query=four+stroke+engine+explained+beginner"],
["Engine management system explained","كيف يعمل نظام إدارة المحرك والحساسات","https://www.youtube.com/results?search_query=engine+management+system+ECU+sensors+explained"],
["EFI tuning introduction","مقدمة EFI Tuning من HPA","https://www.hpacademy.com/free-live-lesson/"],
["Automotive electrical basics","كهرباء السيارات: الفولت والأرضي والإشارات","https://www.youtube.com/results?search_query=automotive+electrical+basics+voltage+ground+signals"]]],
["أساسيات التونينغ",[
["AFR vs Lambda","شرح AFR وLambda","https://www.youtube.com/results?search_query=AFR+lambda+explained+engine+tuning+beginner"],
["VE fuel table explained","فهم VE وFuel Tables","https://www.youtube.com/results?search_query=volumetric+efficiency+fuel+table+explained"],
["Ignition timing basics","أساسيات توقيت الإشعال","https://www.youtube.com/results?search_query=ignition+timing+basics+engine+tuning"],
["Datalogging basics","قراءة تسجيلات المحرك","https://www.youtube.com/results?search_query=ECU+datalogging+explained+beginner"]]],
["مصادر الشركات",[
["Link ECU manuals","أدلة Link ECU","https://linkecu.com/documentation/"],
["Haltech support","الدعم والأدلة من Haltech","https://www.haltech.com/support/"],
["ECUMaster downloads","برامج وأدلة ECUMaster","https://www.ecumaster.com/downloads/"],
["EVC WinOLS tutorial","دروس WinOLS من EVC","https://www.evc.de/en/service/video.asp"]]],
["Factory ECU وملفات",[
["WinOLS beginner search","مقدمة WinOLS للمبتدئين","https://www.youtube.com/results?search_query=WinOLS+beginner+tutorial+maps"],
["TunerPro XDF BIN","شرح BIN وXDF وTunerPro","https://www.youtube.com/results?search_query=TunerPro+XDF+BIN+beginner+tutorial"],
["Hexadecimal explained","شرح النظام الست عشري","https://www.youtube.com/results?search_query=hexadecimal+binary+explained+beginners"],
["ECU checksum explained","مفهوم checksum في ملفات ECU","https://www.youtube.com/results?search_query=ECU+checksum+explained"]]]
];
const glossary = [
["ECU","كمبيوتر إدارة المحرك؛ يستقبل إشارات ويقود المشغلات."],["EMS","نظام إدارة المحرك بالكامل، وقد يشمل ECU والحساسات والأسلاك والبرمجيات."],
["RPM","عدد دورات عمود المرفق في الدقيقة."],["AFR","نسبة كتلة الهواء إلى كتلة الوقود."],["Lambda","نسبة الخليط الفعلية إلى خليط التكافؤ الكيميائي."],
["MAP","حساس ضغط مجمع السحب."],["MAF","حساس كتلة الهواء الداخلة."],["TPS","حساس موضع/زاوية الخانق."],["IAT","حساس حرارة هواء السحب."],
["ECT","حساس حرارة سائل تبريد المحرك."],["CKP","حساس موضع وسرعة عمود المرفق."],["CMP","حساس موضع عمود الكامات."],
["Injector","بخاخ الوقود الذي يرش الوقود وفق أمر التحكم."],["Ignition Coil","ملف الإشعال الذي يولد جهداً عالياً لشمعة الإشعال."],
["VE","الكفاءة الحجمية؛ مقياس لامتلاء الأسطوانة بالهواء مقارنة بسعتها النظرية."],["Fuel Map","جدول معايرة مرتبط بطلب الوقود."],
["Ignition Timing","توقيت الشرارة نسبة إلى موضع عمود المرفق."],["Knock","احتراق غير طبيعي قد يضر المحرك."],
["Boost","ضغط شحن الهواء الناتج من نظام التيربو/السوبرتشارجر فوق الضغط الجوي عادةً."],["Wastegate","صمام يتحكم بتدفق العادم إلى التيربو ويحد من سرعة/ضغط الشحن."],
["Wideband","حساس/متحكم أكسجين واسع النطاق لقياس Lambda عبر نطاق واسع."],["Datalog","تسجيل قنوات وقراءات مع الزمن."],
["Standalone","كمبيوتر إدارة محرك مستقل قابل للتهيئة لمشروع محدد."],["Remapping","تعديل بيانات معايرة ECU المصنع."],
["BIN","ملف بيانات ثنائي يحتوي محتوى ذاكرة أو معايرة."],["Hex","تمثيل للأرقام بالنظام الست عشري."],
["XDF","ملف تعريف يشرح لـ TunerPro كيفية عرض بيانات ملف ECU."],["Checksum","قيمة تحقق تستخدم لاكتشاف أخطاء أو ضمان سلامة بيانات."],
["Load","تقدير حمل المحرك وفق استراتيجية النظام."],["Closed Loop","تحكم يستخدم تغذية راجعة من حساس/حساسات لتصحيح الخرج."],
["Open Loop","وضع تحكم لا يستخدم تصحيح التغذية الراجعة نفسه في الحلقة المغلقة."]
];
const quiz = [
{q:"ما الوظيفة الأساسية للـ ECU؟",o:["زيادة حجم المحرك","قراءة المدخلات والتحكم بالمشغلات","تخزين البنزين","تدوير العجلات"],a:1,e:"الـ ECU يستقبل إشارات الحساسات ويحسب أوامر التحكم للمشغلات."},
{q:"أي حساس يقيس ضغط مجمع السحب؟",o:["MAP","ECT","CKP","TPS"],a:0,e:"MAP اختصار Manifold Absolute Pressure."},
{q:"ماذا تعني Lambda = 1 للبنزين التقليدي؟",o:["لا يوجد وقود","خليط متكافئ كيميائياً","ضغط التيربو واحد بار","المحرك متوقف"],a:1,e:"Lambda 1 تعني خليطاً عند نسبة التكافؤ الكيميائي، لا أنها هدف مناسب لكل ظرف."},
{q:"ما وظيفة Datalogging؟",o:["رفع ضغط التيربو تلقائياً","تسجيل القنوات والقراءات مع الزمن","تغيير حجم البخاخ","إلغاء الحساسات"],a:1,e:"التسجيل يسمح بتحليل سلوك المحرك والقراءات بمرور الوقت."},
{q:"ما الفرق العام بين Standalone وRemapping؟",o:["لا فرق","Standalone جهاز إدارة مستقل، وRemapping تعديل معايرة ECU المصنع","كلاهما نوع حساس","Remapping خاص بناقل الحركة فقط"],a:1,e:"هما مساران مختلفان في نوع وحدة التحكم وطريقة العمل."},
{q:"هل تصلح خريطة من محاكي لتُكتب على محرك حقيقي؟",o:["نعم دائماً","فقط على التيربو","لا، المحاكي تعليمي ولا يثبت سلامة معايرة حقيقية","نعم إذا كانت الأرقام مرتبة"],a:2,e:"المحاكيات تستخدم نماذج مبسطة ولا تعطي معايرة مؤكدة لمحرك حقيقي."},
{q:"ما الذي تحتاجه لعرض خرائط TunerPro بشكل مفهوم؟",o:["تعريف XDF مناسب","ملف صورة JPG","كابل HDMI","متصفح فقط"],a:0,e:"يحدد XDF عناوين البيانات وطريقة عرضها ووحداتها."},
{q:"ما الخطر من استخدام ملف ECU غير مطابق؟",o:["لا شيء","قد يعرض وحدة التحكم أو المحرك للتلف ويعطي بيانات خاطئة","يُحسن الاقتصاد دائماً","يغير لون الشاشة"],a:1,e:"اختلاف العتاد والنسخة والتعريف قد يجعل الملف غير صالح وخطراً."}
];
function getState(){try{return JSON.parse(localStorage.getItem(STORE_KEY)||"{}")}catch(e){return {}}}
let state=getState();
function save(){localStorage.setItem(STORE_KEY,JSON.stringify(state));renderProgress()}
function renderRoadmap(){const host=document.getElementById("roadmapList");host.innerHTML=weeks.map((w,wi)=>`<article class="week-card"><div class="week-title"><span class="week-num">${wi+1}</span><div><h3>${w.title}</h3><small>الأسبوع ${w.n} • ${w.level}</small></div></div><p>${w.desc}</p><div class="check-list">${w.tasks.map((t,ti)=>{const id=`${wi}-${ti}`;return `<label class="check-row ${state.tasks?.[id]?"done":""}"><input type="checkbox" data-task="${id}" ${state.tasks?.[id]?"checked":""}><span>${t}</span></label>`}).join("")}</div></article>`).join("");host.querySelectorAll("[data-task]").forEach(el=>el.addEventListener("change",()=>{state.tasks=state.tasks||{};state.tasks[el.dataset.task]=el.checked;save();el.closest(".check-row").classList.toggle("done",el.checked)}))}
function renderProgress(){let count=Object.values(state.tasks||{}).filter(Boolean).length,total=weeks.reduce((a,w)=>a+w.tasks.length,0),pct=Math.round(count/total*100);document.getElementById("progressPercent").textContent=pct+"%";document.getElementById("progressCount").textContent=`${count} / ${total} مهمة`;document.getElementById("progressBar").style.width=pct+"%";const next=document.querySelector('[data-task]:not(:checked)');document.getElementById("nextTask").textContent=next?"المهمة التالية: "+next.parentElement.innerText:"اكتملت كل المهام! أحسنت."}
function renderLessons(){document.getElementById("lessonGrid").innerHTML=lessons.map((l,i)=>`<article class="lesson-card"><div class="lesson-icon">${l[0]}</div><h3>${i+1}. ${l[1]}</h3><p>${l[2]}</p><details><summary>افتح المهمة التعليمية</summary><p><b>تطبيق:</b> ${l[3]}</p></details></article>`).join("")}
function resourceCard(item){return `<article class="resource-card"><span class="category">${item[4]||"مصدر تعليمي"}</span><h3>${item[0]}</h3><p>${item[2]}</p><div class="links"><a href="${item[3]}" target="_blank" rel="noopener">${item[1]} ↗</a></div></article>`}
function renderSimulators(){document.getElementById("simulatorGrid").innerHTML=simulators.map(s=>resourceCard([s[0],s[4],s[2],s[3],s[1]])).join("")}
function renderSoftware(tab="standalone"){document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===tab));document.getElementById("softwareGrid").innerHTML=software[tab].map(s=>resourceCard([s[0],s[4],s[2],s[3],s[1]])).join("")}
function renderLibrary(){document.getElementById("libraryGrid").innerHTML=library.map(g=>`<article class="library-group"><h3>${g[0]}</h3>${g[1].map(l=>`<a class="library-link" href="${l[2]}" target="_blank" rel="noopener">${l[0]} ↗<span>${l[1]}</span></a>`).join("")}</article>`).join("")}
function renderGlossary(filter=""){document.getElementById("glossaryGrid").innerHTML=glossary.filter(x=>(x[0]+" "+x[1]).toLowerCase().includes(filter.toLowerCase())).map(x=>`<div class="term"><b>${x[0]}</b><span>${x[1]}</span></div>`).join("")||"<p>لم يتم العثور على مصطلح.</p>"}
function renderQuiz(){let i=0,answers=[];const host=document.getElementById("quizBox");function draw(){let q=quiz[i];host.innerHTML=`<div class="progress-foot"><span>السؤال ${i+1} من ${quiz.length}</span><span>${Math.round(i/quiz.length*100)}% من الاختبار</span></div><p class="quiz-question">${q.q}</p>${q.o.map((o,n)=>`<label class="quiz-option"><input type="radio" name="q" value="${n}" ${answers[i]===n?"checked":""}>${o}</label>`).join("")}<div class="quiz-actions"><button class="btn primary" id="quizNext">${i===quiz.length-1?"اعرض النتيجة":"التالي"}</button><button class="btn ghost" id="quizReset">إعادة الاختبار</button></div><div class="quiz-result" id="quizResult"></div>`;host.querySelector("#quizNext").onclick=()=>{const v=host.querySelector('input[name="q"]:checked');if(!v){host.querySelector("#quizResult").textContent="اختر إجابة أولاً.";return}answers[i]=Number(v.value);if(i<quiz.length-1){i++;draw()}else showResult()};host.querySelector("#quizReset").onclick=()=>{i=0;answers=[];draw()}}
function showResult(){let score=quiz.filter((q,j)=>answers[j]===q.a).length;host.innerHTML=`<h3>نتيجتك: ${score} من ${quiz.length}</h3><p>${score===quiz.length?"ممتاز! إجاباتك كلها صحيحة.":score>=5?"جيد جداً. راجع التفسيرات وحاول مرة ثانية.":"لا بأس، ارجع للدروس الأساسية ثم أعد المحاولة."}</p>${quiz.map((q,j)=>`<div class="term"><b>${j+1}. ${answers[j]===q.a?"صحيح ✓":"راجع الإجابة ✕"}</b><span>${q.e}</span></div>`).join("")}<button class="btn primary" id="quizAgain">أعد الاختبار</button>`;host.querySelector("#quizAgain").onclick=()=>{i=0;answers=[];draw()}}
draw()}
renderRoadmap();renderProgress();renderLessons();renderSimulators();renderSoftware();renderLibrary();renderGlossary();renderQuiz();
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>renderSoftware(b.dataset.tab)));
document.getElementById("glossarySearch").addEventListener("input",e=>renderGlossary(e.target.value));
document.getElementById("resetProgress").addEventListener("click",()=>{if(confirm("هل تريد حذف تقدمك المحفوظ؟")){state.tasks={};save();renderRoadmap()}});
const journal=document.getElementById("journalText");journal.value=state.journal||"";journal.addEventListener("input",()=>{state.journal=journal.value;save();document.getElementById("savedNotice").textContent="تم حفظ الملاحظات محلياً."});
document.getElementById("downloadNotes").addEventListener("click",()=>{const blob=new Blob([journal.value],{type:"text/plain;charset=utf-8"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="ecu-learning-notes.txt";a.click();URL.revokeObjectURL(a.href)});
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
