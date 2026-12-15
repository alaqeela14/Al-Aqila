/* =========================================================
   بيانات الموقع (عربي فقط)
   ========================================================= */
const DATA = {
  latest:[
    {title:"إضافة محتوى جديد إلى المنصة الثقافية",date:"تحديث قابل للتعديل"},
    {title:"إعداد قسم الدروس والمحاضرات للربط بالمحتوى الحقيقي",date:"تحديث المنصة"},
    {title:"إعداد قسم المؤلفات والمكتبة الرقمية",date:"تحديث المنصة"},
    {title:"تطوير البحث والتنقل وتجربة الهاتف",date:"الإصدار المحسن"}
  ],
  news:[
    {title:"خبر أو بيان المؤسسة الأول",date:"يمكن تعديل التاريخ",desc:"استبدل هذا النص بالخبر الحقيقي مع إضافة صفحة أو رابط للتفاصيل."},
    {title:"خبر أو نشاط للمؤسسة",date:"يمكن تعديل التاريخ",desc:"بطاقة جاهزة لإضافة الأخبار الجديدة بصورة منظمة."},
    {title:"إعلان ثقافي أو علمي",date:"يمكن تعديل التاريخ",desc:"يمكن ربط البطاقة بصفحة كاملة أو ملف PDF أو فيديو."},
    {title:"تقرير عن نشاط ميداني",date:"يمكن تعديل التاريخ",desc:"إضافة مختصر ثم صفحة التفاصيل لاحقاً."},
    {title:"إصدار أو نشر كتاب جديد",date:"يمكن تعديل التاريخ",desc:"يمكن ربط الخبر بصفحة الكتاب مباشرة."},
    {title:"برنامج ثقافي أو تعليمي",date:"يمكن تعديل التاريخ",desc:"مكان مناسب للتعريف بالبرنامج وآلية المشاركة."}
  ],
  activities:[
    {icon:"fa-users",title:"نشاط ثقافي دوري",desc:"وصف مختصر للزمان والمكان."},
    {icon:"fa-book-open",title:"حلقة علمية أو قرائية",desc:"وصف مختصر للبرنامج."},
    {icon:"fa-hand-holding-heart",title:"مبادرة مجتمعية",desc:"وصف مختصر للنشاط والخدمة المقدمة."},
    {icon:"fa-graduation-cap",title:"برنامج تعليمي",desc:"الفئة المستهدفة وطريقة المشاركة."}
  ],
  projects:[
    {icon:"fa-book",title:"المكتبة الرقمية",desc:"جمع وترتيب الكتب والمواد العلمية."},
    {icon:"fa-video",title:"منصة المحاضرات",desc:"تنظيم المواد المرئية والصوتية."},
    {icon:"fa-seedling",title:"المبادرات الثقافية",desc:"دعم المشاريع التي تخدم المجتمع."},
    {icon:"fa-archive",title:"الأرشيف الرقمي",desc:"فهرسة المحتوى والمحاضرات والإصدارات."}
  ],
  articles:[
    {title:"كيف نبني محتوى ثقافياً نافعاً؟",author:"مقالة قابلة للتحديث"},
    {title:"أهمية تنظيم المعرفة الإسلامية رقمياً",author:"مقالة قابلة للتحديث"},
    {title:"دور المؤسسات الثقافية في خدمة المجتمع",author:"مقالة قابلة للتحديث"},
    {title:"منهجية نشر الكتاب الإسلامي إلكترونياً",author:"مقالة قابلة للتحديث"}
  ],
  lessons:[
    "تفسير سورة هود — مادة قابلة للربط",
    "سلسلة الفضيلة الإسلامية — مادة قابلة للربط",
    "قيمة الإنسان — مادة قابلة للربط",
    "اغتنام الفرص — مادة قابلة للربط",
    "سألني أحدهم — مادة قابلة للربط"
  ],
  series:[
    {title:"تفسير سورة هود",icon:"fa-video"},
    {title:"تفسير سورة طه",icon:"fa-video"},
    {title:"تفسير القرآن الكريم",icon:"fa-book-quran"}
  ],
  topics:[
    "الفضيلة الإسلامية","فكرة وعبرة","مدرسة الحياة","قيمة الإنسان",
    "التربية وأدواتها","اغتنام الفرص","سألني أحدهم"
  ],
  books:[
    {title:"العودة إلى الله",desc:"مثال لعرض كتاب مع الوصف والرابط."},
    {title:"هندسة السعادة الزوجية",desc:"واجهة جاهزة لإضافة الكتاب ومحتواه."},
    {title:"مدارج السالكين",desc:"واجهة جاهزة للمؤلفات العلمية."},
    {title:"استراتيجية البناء الحضاري",desc:"واجهة جاهزة لكتب المشاريع الفكرية."}
  ],
  library:[
    {title:"مؤلفات آل الشيرازي",icon:"fa-books"},
    {title:"كتب وموسوعات",icon:"fa-book-open"},
    {title:"دروس ومحاضرات",icon:"fa-headphones"}
  ],
  archive:[
    {title:"أرشيف المحاضرات",icon:"fa-microphone-lines"},
    {title:"أرشيف الكتب",icon:"fa-book"},
    {title:"أرشيف الأخبار",icon:"fa-newspaper"},
    {title:"أرشيف الصور",icon:"fa-images"},
    {title:"أرشيف الفيديو",icon:"fa-video"},
    {title:"أرشيف الملفات",icon:"fa-file-lines"}
  ]
};



const FIKRA_EPISODES = [
  {
    "title": "الزهد والرقابة ضمان الحكم",
    "id": "txaEtDZ9p98",
    "number": 1
  },
  {
    "title": "العمل أولاً قبل الشعار",
    "id": "TGqjj43FjO4",
    "number": 2
  },
  {
    "title": "مكافحة البطالة",
    "id": "gWnOm2xV4EA",
    "number": 3
  },
  {
    "title": "الشباب وطلب العلم",
    "id": "elYGlVYvTFM",
    "number": 4
  },
  {
    "title": "لماذا تأخر العالم الإسلامي؟",
    "id": "RF1NF-_Hsnw",
    "number": 5
  },
  {
    "title": "أسباب النزاع وطرق العلاج",
    "id": "bD_Z23rF9bU",
    "number": 6
  },
  {
    "title": "الشورى",
    "id": "nU0QOweVVFs",
    "number": 7
  },
  {
    "title": "الوعي السياسي",
    "id": "C5DAqitZHy0",
    "number": 8
  },
  {
    "title": "اللاهدفية",
    "id": "nlpxhVuBThc",
    "number": 9
  },
  {
    "title": "الكلام اللغو",
    "id": "nXO3oKrdswk",
    "number": 10
  },
  {
    "title": "هدر الفرص",
    "id": "axuBp8DDwpE",
    "number": 11
  },
  {
    "title": "الكسل",
    "id": "Zt9tsG8gz0g",
    "number": 12
  },
  {
    "title": "اليقظة الكاملة",
    "id": "x4Lh-rDxNcM",
    "number": 13
  },
  {
    "title": "تجنب التوافه",
    "id": "8icdZp8Pm4E",
    "number": 14
  },
  {
    "title": "ممارسة التفكير بحرية",
    "id": "UOkuncgPGKE",
    "number": 15
  },
  {
    "title": "ثالوث التأخر",
    "id": "PwPHQwOveLA",
    "number": 16
  },
  {
    "title": "تربية القيادات",
    "id": "6cbMqmuIbzk",
    "number": 17
  },
  {
    "title": "العامل الكامل",
    "id": "wwLVsAYk79E",
    "number": 18
  },
  {
    "title": "الكتابة والتأليف",
    "id": "oYolEzhsewE",
    "number": 19
  },
  {
    "title": "ترويض النفس",
    "id": "1yrS4RFUS7c",
    "number": 20
  },
  {
    "title": "المجتمع والطغيان",
    "id": "mdeUrd6ZvP8",
    "number": 21
  }
];

const OPPORTUNITIES_EPISODES = [
  {
    "title": "فرصة العمر",
    "id": "H2CF2lcTWW0",
    "number": 1
  },
  {
    "title": "قيمة الوقت",
    "id": "rRHbrZOOzEw",
    "number": 2
  },
  {
    "title": "استثمار العمر",
    "id": "n-vJyaDIVXs",
    "number": 3
  },
  {
    "title": "آثار أعمال الخير",
    "id": "U-b1wGo93e8",
    "number": 4
  },
  {
    "title": "التسويف وطول الأمل (1)",
    "id": "0KezdBFlQ58",
    "number": 5
  },
  {
    "title": "التسويف وطول الأمل (2)",
    "id": "b41mmp6kq2M",
    "number": 6
  },
  {
    "title": "أسباب طول الأمل",
    "id": "WXeKLu_LNhA",
    "number": 7
  },
  {
    "title": "اغتنم خمساً قبل خمس",
    "id": "3b3kjGtJ7rs",
    "number": 8
  },
  {
    "title": "منهج أهل البيت (عليهم السلام) في اغتنام الفرص",
    "id": "zlj_edh3zIk",
    "number": 9
  },
  {
    "title": "اللحظات الأخيرة",
    "id": "H38ph6dbSd0",
    "number": 10
  },
  {
    "title": "قصص من اغتنام الفرص (1)",
    "id": "JAUkj6ZSLmg",
    "number": 11
  },
  {
    "title": "قصص من اغتنام الفرص (2)",
    "id": "onF9ptuUugY",
    "number": 12
  },
  {
    "title": "قصص من اغتنام الفرص (3)",
    "id": "15C192KJUpA",
    "number": 13
  },
  {
    "title": "قصص من اغتنام الفرص (4)",
    "id": "RToXbH8BIyo",
    "number": 14
  },
  {
    "title": "اغتنام الفرص في العمل",
    "id": "E4v38SlVkZE",
    "number": 15
  },
  {
    "title": "قصة الشهيد الأول واغتنام الفرص",
    "id": "HxPikWp1mXI",
    "number": 16
  },
  {
    "title": "العلامة الحلّي واغتنام الفرص",
    "id": "EUxs0Axicuw",
    "number": 17
  },
  {
    "title": "المجدد الشيرازي وبناء مدرسة الإمام الرضا عليه السلام",
    "id": "L2NCJFc18ho",
    "number": 18
  },
  {
    "title": "ساعات العمر يوم القيامة",
    "id": "KARoZDS3VuI",
    "number": 19
  },
  {
    "title": "تطبيقات عملية لاغتنام الفرص",
    "id": "v0fOMjD2_TA",
    "number": 20
  }
];

const SCHOOL_LIFE_EPISODES = [
  {
    "title": "كنوز التجارب",
    "id": "Gqf85OP_m7A",
    "number": 1
  },
  {
    "title": "المغبون والمحروم",
    "id": "5siwhao0scw",
    "number": 2
  },
  {
    "title": "هل تريد النجاح الحقيقي؟",
    "id": "b7SqQbIZ6kc",
    "number": 3
  },
  {
    "title": "كيف يبدأ العد التنازلي في الإنسان؟",
    "id": "X3UxLNQZtLw",
    "number": 4
  },
  {
    "title": "التكامل والاستفادة من الحياة",
    "id": "z4FqZGjwY-c",
    "number": 5
  },
  {
    "title": "سر النجاح في التجارة",
    "id": "m-J0BFWntkA",
    "number": 6
  },
  {
    "title": "التجربة وصناعة العقل الإنساني",
    "id": "PuLDt6ZnjOk",
    "number": 7
  },
  {
    "title": "كيف نتعامل مع فتن الشهوة والجمال؟",
    "id": "rVUMvygSKVc",
    "number": 8
  },
  {
    "title": "المقدمات والنتائج",
    "id": "vzrNjKHpabU",
    "number": 9
  },
  {
    "title": "بين التجربة والمجازفة",
    "id": "2aMQOzT60Kc",
    "number": 10
  },
  {
    "title": "الاستفادة من تجارب الآخرين",
    "id": "UAm43RKkRSE",
    "number": 11
  }
];

const ISLAMIC_VIRTUE_EPISODES = [
  {
    "title": "الدوائر الثلاثة للأخلاق",
    "id": "3niaz9E6u88",
    "number": 1
  },
  {
    "title": "الروح والبدن",
    "id": "9vOpv_E_23c",
    "number": 2
  },
  {
    "title": "الفضيلة والرذيلة",
    "id": "spXwGwK-aPg",
    "number": 3
  },
  {
    "title": "الرذيلة تحجب (1)",
    "id": "vsOjptS9Of0",
    "number": 4
  },
  {
    "title": "الرذيلة تحجب (2)",
    "id": "uyKhuX2-VAI",
    "number": 5
  },
  {
    "title": "دنيا وآخرة",
    "id": "357uWPQNt5Y",
    "number": 6
  },
  {
    "title": "العلم والجهل (1)",
    "id": "510S0EaDNQw",
    "number": 7
  },
  {
    "title": "العلم والجهل (2)",
    "id": "3af6q-iBZfA",
    "number": 8
  },
  {
    "title": "العلم والجهل (3)",
    "id": "qHMq59CtM5k",
    "number": 9
  },
  {
    "title": "العلم والجهل (4)",
    "id": "0nGTfbq-LoM",
    "number": 10
  },
  {
    "title": "بين الفضيلة والرذيلة",
    "id": "yyTAkZpQRPk",
    "number": 11
  },
  {
    "title": "العلم بين الفضيلة والرذيلة",
    "id": "hKXi5xx76LI",
    "number": 12
  },
  {
    "title": "العلم يهتف بالعمل",
    "id": "RV_uRQk4Fy8",
    "number": 13
  },
  {
    "title": "صفات العلم والعلماء",
    "id": "w2Y236b-nwo",
    "number": 14
  },
  {
    "title": "المكر والخديعة",
    "id": "lxBaAz4H4tQ",
    "number": 15
  },
  {
    "title": "الشك واليقين",
    "id": "GdZgG45gtNU",
    "number": 16
  },
  {
    "title": "الخواطر والأفكار",
    "id": "60u4QHLQYy4",
    "number": 17
  },
  {
    "title": "الوسوسة وعلاجها",
    "id": "-lhmQEC7fXE",
    "number": 18
  }
];

const SURAH_NAMES_AR = [
  "الفاتحة","البقرة","آل عمران","النساء","المائدة","الأنعام","الأعراف","الأنفال","التوبة","يونس",
  "هود","يوسف","الرعد","إبراهيم","الحجر","النحل","الإسراء","الكهف","مريم","طه",
  "الأنبياء","الحج","المؤمنون","النور","الفرقان","الشعراء","النمل","القصص","العنكبوت","الروم",
  "لقمان","السجدة","الأحزاب","سبأ","فاطر","يس","الصافات","ص","الزمر","غافر",
  "فصلت","الشورى","الزخرف","الدخان","الجاثية","الأحقاف","محمد","الفتح","الحجرات","ق",
  "الذاريات","الطور","النجم","القمر","الرحمن","الواقعة","الحديد","المجادلة","الحشر","الممتحنة",
  "الصف","الجمعة","المنافقون","التغابن","الطلاق","التحريم","الملك","القلم","الحاقة","المعارج",
  "نوح","الجن","المزمل","المدثر","القيامة","الإنسان","المرسلات","النبأ","النازعات","عبس",
  "التكوير","الانفطار","المطففين","الانشقاق","البروج","الطارق","الأعلى","الغاشية","الفجر","البلد",
  "الشمس","الليل","الضحى","الشرح","التين","العلق","القدر","البينة","الزلزلة","العاديات",
  "القارعة","التكاثر","العصر","الهمزة","الفيل","قريش","الماعون","الكوثر","الكافرون","النصر",
  "المسد","الإخلاص","الفلق","الناس"
];

/* ===== الحالة ===== */
let currentPage = "page-home";
let currentSurah = {index:1, name:"الفاتحة"};
let currentMode = "audio";
let latestIndex = 0;
let carouselTimer = null;
let searchTrap = null;
let detailsTrap = null;
let searchDebounceTimer = null;
let isProgrammaticHash = false;
let detailsHistoryEntry = false;

/* ===== أدوات ===== */
const $ = (s,root=document)=>root.querySelector(s);
const $$ = (s,root=document)=>Array.from(root.querySelectorAll(s));

function esc(value){
  return String(value ?? "").replace(/[&<>"']/g, m => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"
  }[m]));
}

/* ===== Toast (إشعار مرئي) ===== */
function showToast(msg){
  let toast = document.getElementById("toast");
  if(!toast){
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    toast.setAttribute("role","status");
    toast.setAttribute("aria-live","polite");
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 3200);
}

/* ===== Focus trap للنوافذ ===== */
function trapFocus(container){
  const focusables = container.querySelectorAll(
    'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
  );
  if(!focusables.length) return () => {};
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  const handler = (e) => {
    if(e.key !== "Tab") return;
    if(e.shiftKey && document.activeElement === first){
      e.preventDefault(); last.focus();
    } else if(!e.shiftKey && document.activeElement === last){
      e.preventDefault(); first.focus();
    }
  };
  container.addEventListener("keydown", handler);
  return () => container.removeEventListener("keydown", handler);
}

/* ===== التنقل ===== */
const navFamily = {
  "page-ayahs": "page-tafsir",
  "page-surahs": "page-tafsir",
  "page-tafsir-series": "page-tafsir",
  "page-taqreeb": "page-tafsir",
  "page-lecture-items": "page-lectures",
  "page-lectures-list": "page-lectures",
  "page-lessons-grid": "page-lectures",
  "page-lessons-main": "page-lectures",
  "page-mishkat": "page-mishkat",
  "page-fatwa": "page-fatwa",
  "page-visuals": "page-visuals",
  "page-fikra-series": "page-visuals",
  "page-opportunities": "page-visuals",
  "page-school-life": "page-visuals",
  "page-islamic-virtue": "page-visuals",
  "page-wasaya": "page-wasaya",
  "page-cultural-projects": "page-cultural-projects",
  "page-charity-projects": "page-charity-projects",
  "page-orphan-sponsorship": "page-charity-projects",
  "page-food-basket": "page-charity-projects",
  "page-meat-project": "page-charity-projects",
  "page-winter-clothing": "page-charity-projects",
  "page-audio-library": "page-audio-library",
  "page-audio-tafsir": "page-audio-library",
  "page-about": "page-about"
};

function toggleMenu(force){
  const nav = $("#mainNav"), btn = $("#menuToggle");
  if(!nav || !btn) return;
  const open = typeof force === "boolean" ? force : !nav.classList.contains("open");
  nav.classList.toggle("open", open);
  document.body.classList.toggle("nav-drawer-open", open);
  document.body.style.overflow = open ? "hidden" : "";
  btn.setAttribute("aria-expanded", String(open));
  btn.setAttribute("aria-label", open ? "إغلاق القائمة" : "فتح القائمة");
  const icon = btn.querySelector("i");
  if(icon) icon.className = open ? "fa-solid fa-xmark" : "fa-solid fa-bars";
}

let activeDetail = {title:"", body:"", key:""};

function detailToolbarMarkup(){
  return `<div class="detail-tools" role="group" aria-label="أدوات المادة">
    <button type="button" data-detail-action="share"><i class="fa-solid fa-share-nodes"></i><span>مشاركة</span></button>
    <button type="button" data-detail-action="copy"><i class="fa-regular fa-copy"></i><span>نسخ الخبر</span></button>
    <button type="button" data-detail-action="link"><i class="fa-solid fa-link"></i><span>نسخ الرابط</span></button>
    <button type="button" data-detail-action="print"><i class="fa-solid fa-print"></i><span>طباعة الخبر</span></button>
    <button type="button" data-detail-action="favorite"><i class="fa-regular fa-star"></i><span>إضافة للمفضلة</span></button>
  </div>`;
}

function setActiveDetail(title, body){
  activeDetail = {title:String(title || "المادة"), body:String(body || ""), key:location.pathname + "|" + String(title || "")};
}

function getFavoriteItems(){
  try { return JSON.parse(localStorage.getItem("aqeelaFavorites") || "[]"); }
  catch (_) { return []; }
}

function handleDetailAction(action){
  const title = activeDetail.title || $("#detailsTitle")?.textContent || "المادة";
  const body = activeDetail.body || $("#detailsBody")?.innerText || "";
  const text = [title, body].filter(Boolean).join("\n\n");
  const url = location.href;
  if(action === "share"){
    if(navigator.share){
      navigator.share({title, text, url}).catch(()=>{});
    }else{
      copyText(url, "تم نسخ الرابط؛ يمكنك مشاركته");
    }
  }else if(action === "copy"){
    copyText(text, "تم نسخ نص المادة");
  }else if(action === "link"){
    copyText(url, "تم نسخ رابط الصفحة");
  }else if(action === "favorite"){
    const items = getFavoriteItems();
    const index = items.findIndex(item=>item.key===activeDetail.key);
    if(index >= 0){
      items.splice(index,1);
      localStorage.setItem("aqeelaFavorites",JSON.stringify(items));
      showToast("أزيلت المادة من المفضلة");
    }else{
      items.unshift({key:activeDetail.key,title,url,body,savedAt:Date.now()});
      localStorage.setItem("aqeelaFavorites",JSON.stringify(items));
      showToast("أضيفت المادة إلى المفضلة");
    }
    updateFavoriteButtons();
  }else if(action === "print"){
    document.body.classList.add("printing-detail");
    window.print();
    setTimeout(()=>document.body.classList.remove("printing-detail"),500);
  }
}

function copyText(value, message){
  if(navigator.clipboard && window.isSecureContext){
    navigator.clipboard.writeText(value).then(()=>showToast(message)).catch(()=>fallbackCopy(value,message));
  }else fallbackCopy(value,message);
}
function fallbackCopy(value,message){
  const field=document.createElement("textarea");
  field.value=value; field.setAttribute("readonly","");
  field.style.position="fixed"; field.style.opacity="0";
  document.body.appendChild(field); field.select();
  try { document.execCommand("copy"); showToast(message); }
  catch(_){ showToast("تعذر النسخ في هذا المتصفح"); }
  field.remove();
}
function updateFavoriteButtons(){
  const saved=getFavoriteItems().some(item=>item.key===activeDetail.key);
  $('[data-detail-action="favorite"]').forEach(button=>{
    button.classList.toggle("is-favorite",saved);
    const icon=button.querySelector("i"), label=button.querySelector("span");
    if(icon) icon.className=saved?"fa-solid fa-star":"fa-regular fa-star";
    if(label) label.textContent=saved?"إزالة من المفضلة":"إضافة للمفضلة";
  });
}

function openDetails(kicker, title, body){
  if(!detailsHistoryEntry){ history.pushState({newsDetailsModal:true},"",location.href); detailsHistoryEntry=true; }
  $("#detailsKicker").textContent = kicker;
  $("#detailsTitle").textContent = title;
  setActiveDetail(title,body);
  $("#detailsBody").innerHTML = detailToolbarMarkup() + `<div class="detail-action-content">${esc(body)}</div>`;
  $("#detailsPanel").classList.add("open");
  $("#detailsPanel").setAttribute("aria-hidden","false");
  document.body.classList.add("no-scroll");
  syncHeaderMode();
  detailsTrap = trapFocus($("#detailsPanel"));
  updateFavoriteButtons();
  $("#detailsOk").focus();
}


// عرض تفاصيل البحث أو المقال مع رابط المرفق إن وجد
function openArticleDetails(item){
  if(!item) return;
  if(!detailsHistoryEntry){ history.pushState({newsDetailsModal:true},"",location.href); detailsHistoryEntry=true; }
  const body = item.body || item.author || "لا توجد تفاصيل إضافية لهذا المقال حالياً.";
  $("#detailsKicker").textContent = "بحوث ومقالات";
  $("#detailsTitle").textContent = item.title || "بحث ومقال";
  setActiveDetail(item.title,body);
  const attachment = item.url ? `<p class="news-detail-file"><a href="${esc(item.url)}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-paperclip"></i> فتح المرفق</a></p>` : "";
  $("#detailsBody").innerHTML = detailToolbarMarkup() + `<div class="detail-action-content">${esc(body)}</div>` + attachment;
  $("#detailsPanel").classList.add("open");
  $("#detailsPanel").setAttribute("aria-hidden","false");
  document.body.classList.add("no-scroll");
  syncHeaderMode();
  detailsTrap = trapFocus($("#detailsPanel"));
  updateFavoriteButtons();
  $("#detailsOk").focus();
}

let selectedNewsIndex = 0;

function renderNewsDetail(){
  const item = DATA.news[selectedNewsIndex] || {};
  const title = item.title || "تفاصيل الخبر";
  const date = item.date || "";
  const author = item.author || "مؤسسة العقيلة";
  const category = item.category || "أخبار المؤسسة";
  const content = item.body || item.desc || "لا توجد تفاصيل إضافية لهذا الخبر حالياً.";
  setActiveDetail(title, content);
  let media = "";
  if(item.url){
    const url = esc(item.url);
    if(/\.(mp4|webm)(?:[?#]|$)/i.test(item.url)){
      media = `<figure class="news-detail-media"><video controls playsinline preload="metadata" src="${url}"></video><figcaption>${esc(item.caption || title)}</figcaption></figure>`;
    }else if(/\.(jpe?g|png|webp|gif|avif)(?:[?#]|$)/i.test(item.url)){
      media = `<figure class="news-detail-media"><img src="${url}" alt="${esc(title)}"><figcaption>${esc(item.caption || title)}</figcaption></figure>`;
    }else{
      media = `<p class="news-detail-file"><a href="${url}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-paperclip"></i> عرض المرفق</a></p>`;
    }
  }
  const related = DATA.news.map((news,index)=>({news,index})).filter(x=>x.index!==selectedNewsIndex).slice(0,5);
  const relatedHtml = related.length ? related.map(({news,index})=>`
    <button class="news-related-item" type="button" data-news-index="${index}">
      <span class="news-related-date">${esc(news.date || "أخبار المؤسسة")}</span>
      <strong>${esc(news.title || "خبر للمؤسسة")}</strong>
      <span class="news-related-summary">${esc(news.desc || "")}</span>
    </button>`).join("") : `<p class="news-related-empty">لا توجد أخبار أخرى حالياً.</p>`;
  const root = document.getElementById("newsDetailContent");
  if(!root) return;
  root.innerHTML = `
    <article class="news-detail-main">
      <div class="news-detail-meta">
        <span><i class="fa-regular fa-calendar"></i> ${esc(date)}</span>
        <span><i class="fa-regular fa-user"></i> ${esc(author)}</span>
        <span><i class="fa-solid fa-folder-open"></i> ${esc(category)}</span>
      </div>
      <h1 class="news-detail-title">${esc(title)}</h1>
      ${detailToolbarMarkup()}
      ${media}
      <div class="news-detail-copy">${esc(content).replace(/\n/g,"<br>")}</div>
    </article>
    <aside class="news-detail-sidebar" aria-label="أخبار ذات صلة">
      <h2><i class="fa-regular fa-newspaper"></i> أخبار ذات صلة</h2>
      <div class="news-related-list">${relatedHtml}</div>
    </aside>`;
}

function openNewsDetails(item){
  if(!detailsHistoryEntry){ history.pushState({newsDetailsModal:true},"",location.href); detailsHistoryEntry=true; }
  $("#detailsKicker").textContent = item.date || "أخبار المؤسسة";
  $("#detailsTitle").textContent = item.title || "تفاصيل الخبر";
  setActiveDetail(item.title || "تفاصيل الخبر", item.body || item.desc || "");
  const summary = "";
  const body = item.body ? `<div class="news-detail-body"><strong>نص الخبر</strong><p>${esc(item.body).replace(/\n/g,"<br>")}</p></div>` : "";
  let media = "";
  if(item.url){
    const url = esc(item.url);
    if(/\.(mp4|webm)(?:[?#]|$)/i.test(item.url)){
      media = `<div class="news-detail-media"><video controls playsinline preload="metadata" src="${url}"></video></div>`;
    }else if(/\.(jpe?g|png|webp|gif|avif)(?:[?#]|$)/i.test(item.url)){
      media = `<div class="news-detail-media"><img src="${url}" alt="${esc(item.title)}"></div>`;
    }else{
      media = `<p class="news-detail-link"><a href="${url}" target="_blank" rel="noopener">عرض الصورة أو الفيديو أو الملف</a></p>`;
    }
  }
  $("#detailsBody").innerHTML = detailToolbarMarkup() + (summary + media + body || "لا توجد تفاصيل إضافية لهذا الخبر.");
  updateFavoriteButtons();
  $("#detailsPanel").classList.add("open");
  $("#detailsPanel").setAttribute("aria-hidden","false");
  document.body.classList.add("no-scroll");
  detailsTrap = trapFocus($("#detailsPanel"));
  $("#detailsOk").focus();
}

function syncHeaderMode(){
  const detailsOpen = $("#detailsPanel")?.classList.contains("open");
  document.body.classList.toggle("content-view", currentPage !== "page-home" || Boolean(detailsOpen));
}

function closeDetails(fromPopState=false){
  $("#detailsPanel").classList.remove("open");
  $("#detailsPanel").setAttribute("aria-hidden","true");
  document.body.classList.remove("no-scroll");
  if(detailsTrap){ detailsTrap(); detailsTrap = null; }
  syncHeaderMode();
  if(detailsHistoryEntry){ detailsHistoryEntry=false; if(!fromPopState && history.state?.newsDetailsModal) history.back(); }
}

function updatePageBreadcrumb(pageId){
  const page=document.getElementById(pageId);
  if(!page || pageId==="page-home") return;
  const container=page.querySelector(".container");
  if(!container) return;
  let crumb=container.querySelector(":scope > .page-breadcrumb");
  if(!crumb){
    crumb=document.createElement("nav");
    crumb.className="page-breadcrumb";
    crumb.setAttribute("aria-label","مسار التنقل");
    container.insertBefore(crumb,container.firstChild);
  }
  const chain=[];
  let current=page;
  const seen=new Set();
  while(current && !seen.has(current.id)){
    seen.add(current.id);
    const title=current.querySelector(".section-title span, .section-title, h2");
    const label=current.id==="page-home"?"الرئيسية":(title?.textContent?.trim() || current.querySelector("h1")?.textContent?.trim() || "القسم");
    chain.unshift({id:current.id,label});
    const back=current.querySelector(".back-btn[data-back]");
    current=back?document.getElementById(back.dataset.back):null;
  }
  if(chain[0]?.id!=="page-home") chain.unshift({id:"page-home",label:"الرئيسية"});
  crumb.innerHTML=chain.map((item,index)=>{
    const isLast=index===chain.length-1;
    return (index?'<span class="breadcrumb-separator">/</span>':"")+
      (isLast?'<span aria-current="page">'+esc(item.label)+'</span>':'<button type="button" data-target="'+esc(item.id)+'">'+esc(item.label)+'</button>');
  }).join("");
}

function navigateTo(pageId, opts = {}){
  const target = document.getElementById(pageId);
  if(!target) return;

  if(!opts.fromHash && location.hash !== `#${pageId}`){
    isProgrammaticHash = true;
    history.pushState(null, "", `#${pageId}`);
    setTimeout(() => { isProgrammaticHash = false; }, 0);
  }

  $$(".page").forEach(p => p.classList.remove("active"));
  target.classList.add("active");
  currentPage = pageId;
  updatePageBreadcrumb(pageId);
  syncHeaderMode();

  const activeFamily = navFamily[pageId] || pageId;
  $$(".nav-link").forEach(btn => {
    const isActive = btn.dataset.target === activeFamily;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-current", isActive ? "page" : "false");
  });
  toggleMenu(false);

  if(pageId === "page-surahs") renderSurahs(opts.type || "audio");
  if(pageId === "page-ayahs") renderAyahs(opts.name || currentSurah.name, opts.index || currentSurah.index);
  if(pageId === "page-lecture-items") renderLectureItems(opts.topic || "");
  if(pageId === "page-lessons-grid") renderLessonsGrid();
  if(pageId === "page-news-detail") renderNewsDetail();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ===== تحديث آخر المستجدات فقط ===== */
function updateLatest(){
  const latest = DATA.latest;
  if(!latest.length) return;
  const item = latest[latestIndex % latest.length];
  const lt = $("#latestText");
  const ld = $("#latestDate");
  const dots = $("#latestDots");
  if(lt) lt.textContent = item.title;
  if(ld) ld.textContent = item.date;
  if(dots) dots.innerHTML = latest.map((_, i) =>
    `<button class="dot ${i === latestIndex ? "active" : ""}" type="button" aria-label="slide ${i + 1}" data-latest="${i}"></button>`
  ).join("");
}

/* ===== رندر الصفحة الرئيسية ===== */
function renderHome(){
  $("#newsHome").innerHTML = DATA.news.slice(0,3).map((item, index) => `
    <article class="card news-card card-hover" data-news-index="${index}" tabindex="0" role="button" aria-label="عرض تفاصيل الخبر: ${esc(item.title)}">
      <div class="meta"><i class="fa-regular fa-calendar"></i><span>${esc(item.date)}</span></div>
      <h3>${esc(item.title)}</h3>
      <p>${esc(item.desc)}</p>
    </article>
  `).join("");

  $("#newsPage").innerHTML = DATA.news.map((item, index) => `
    <article class="card news-card card-hover" data-news-index="${index}" tabindex="0" role="button" aria-label="عرض تفاصيل الخبر: ${esc(item.title)}">
      <div class="meta"><i class="fa-regular fa-calendar"></i><span>${esc(item.date)}</span></div>
      <h3>${esc(item.title)}</h3>
      <p>${esc(item.desc)}</p>
    </article>
  `).join("") || `<div class="card empty">لا توجد نتائج.</div>`;

  $("#activitiesHome").innerHTML = DATA.activities.map(item => `
    <div class="activity">
      <div class="activity-icon"><i class="fa-solid ${esc(item.icon)}"></i></div>
      <div><h4>${esc(item.title)}</h4><p>${esc(item.desc)}</p></div>
    </div>
  `).join("");

  $("#projectsHome").innerHTML = DATA.projects.map(item => `
    <article class="card project card-hover">
      <div class="project-icon"><i class="fa-solid ${esc(item.icon)}"></i></div>
      <div><h4>${esc(item.title)}</h4><p>${esc(item.desc)}</p></div>
    </article>
  `).join("");

  $("#articlesHome").innerHTML = DATA.articles.slice(0,4).map((item,index) => `
    <article class="article card-hover" role="button" tabindex="0" data-article-index="${index}">
      <div class="article-thumb"><i class="fa-solid fa-book-open"></i></div>
      <div><h4>${esc(item.title)}</h4><small>${esc(item.author||"مؤسسة العقيلة")}</small></div>
    </article>
  `).join("");
  renderArticles();

  $("#lessonsPreview").innerHTML = DATA.lessons.map(item => `
    <button class="item-btn" type="button" data-target="page-lectures-list">
      <i class="fa-solid fa-play-circle"></i><span>${esc(item)}</span>
    </button>
  `).join("");

  updateLatest();
}

/* ===== الرندرات الفرعية ===== */
function renderTafsirSeries(){
  $("#tafsirSeriesList").innerHTML = DATA.series.map(item => `
    <button class="item-btn" type="button" data-target="page-surahs" data-type="video">
      <i class="fa-solid ${esc(item.icon)}"></i><span>${esc(item.title)}</span>
    </button>
  `).join("");
}


function renderFikraSeries(){
  const list = document.getElementById("fikraEpisodes");
  if(!list) return;
  list.innerHTML = FIKRA_EPISODES.map(item => `
    <button class="fikra-episode${item.number === 1 ? " active" : ""}" type="button" data-fikra-index="${item.number - 1}" aria-pressed="${item.number === 1 ? "true" : "false"}">
      <span class="fikra-number">${item.number}</span><span class="fikra-title">${esc(item.title)}</span><i class="fa-solid fa-play"></i>
    </button>
  `).join("");
}
function playFikraEpisode(index){
  const item = FIKRA_EPISODES[index];
  if(!item) return;
  const frame = document.getElementById("fikraVideo");
  const title = document.getElementById("fikraNowTitle");
  if(frame){ frame.src = "https://www.youtube-nocookie.com/embed/" + item.id + "?autoplay=1&rel=0"; frame.title = "فكرة وعبرة - " + item.title; }
  if(title) title.textContent = item.number + ". " + item.title;
  document.querySelectorAll("[data-fikra-index]").forEach(button => {
    const active = Number(button.dataset.fikraIndex) === index;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function renderOpportunities(){
  const list = document.getElementById("opportunitiesEpisodes");
  if(!list) return;
  list.innerHTML = OPPORTUNITIES_EPISODES.map(item => `
    <button class="fikra-episode${item.number === 1 ? " active" : ""}" type="button" data-playlist="opportunities" data-playlist-index="${item.number - 1}" aria-pressed="${item.number === 1 ? "true" : "false"}">
      <span class="fikra-number">${item.number}</span><span class="fikra-title">${esc(item.title)}</span><i class="fa-solid fa-play"></i>
    </button>
  `).join("");
}

function renderSchoolLife(){
  const list = document.getElementById("school-lifeEpisodes");
  if(!list) return;
  list.innerHTML = SCHOOL_LIFE_EPISODES.map(item => `
    <button class="fikra-episode${item.number === 1 ? " active" : ""}" type="button" data-playlist="school-life" data-playlist-index="${item.number - 1}" aria-pressed="${item.number === 1 ? "true" : "false"}">
      <span class="fikra-number">${item.number}</span><span class="fikra-title">${esc(item.title)}</span><i class="fa-solid fa-play"></i>
    </button>
  `).join("");
}

function renderIslamicVirtue(){
  const list = document.getElementById("islamic-virtueEpisodes");
  if(!list) return;
  list.innerHTML = ISLAMIC_VIRTUE_EPISODES.map(item => `
    <button class="fikra-episode${item.number === 1 ? " active" : ""}" type="button" data-playlist="islamic-virtue" data-playlist-index="${item.number - 1}" aria-pressed="${item.number === 1 ? "true" : "false"}">
      <span class="fikra-number">${item.number}</span><span class="fikra-title">${esc(item.title)}</span><i class="fa-solid fa-play"></i>
    </button>
  `).join("");
}


function playPlaylistEpisode(key,index){
  const playlists = {
    "opportunities": OPPORTUNITIES_EPISODES,
    "school-life": SCHOOL_LIFE_EPISODES,
    "islamic-virtue": ISLAMIC_VIRTUE_EPISODES
  };
  const item = playlists[key]?.[index];
  if(!item) return;
  const frame = document.getElementById(key + "Video");
  const title = document.getElementById(key + "NowTitle");
  if(frame){ frame.src = "https://www.youtube-nocookie.com/embed/" + item.id + "?autoplay=1&rel=0"; frame.title = key + " - " + item.title; }
  if(title) title.textContent = item.number + ". " + item.title;
  document.querySelectorAll('[data-playlist="' + key + '"]').forEach(button => {
    const active = Number(button.dataset.playlistIndex) === index;
    button.classList.toggle("active",active);
    button.setAttribute("aria-pressed",String(active));
  });
}

function renderTopics(){
  $("#lectureTopics").innerHTML = DATA.topics.map(topic => `
    <button class="item-btn" type="button" data-topic="${esc(topic)}">
      <i class="fa-solid fa-circle-chevron-left"></i><span>${esc(topic)}</span>
    </button>
  `).join("");
}

function renderLectureItems(topic){
  const container = $("#lectureItems");
  $("#lectureTopicTitle").textContent = topic ? `محاضرات — ${topic}` : "المحاضرات";
  container.innerHTML = Array.from({length:14}, (_, i) => `
    <button class="item-btn" type="button" data-demo="lecture" data-number="${i+1}" data-topic="${esc(topic)}">
      <i class="fa-solid fa-circle-play"></i>
      <span>محاضرات ${i+1} — ${esc(topic || "—")}</span>
    </button>
  `).join("");
}

function renderLessonsGrid(){
  $("#allLessons").innerHTML = Array.from({length:200}, (_, i) => `
    <button class="lesson-btn" type="button" data-demo="lesson" data-number="${i+1}">${i+1}</button>
  `).join("");
}

function renderArticles(){
  const grid = document.getElementById("researchGrid");
  if(!grid) return;
  grid.innerHTML = DATA.articles.map((item,index) => `
    <article class="card news-card card-hover" data-article-index="${index}" tabindex="0" role="button" aria-label="قراءة: ${esc(item.title)}">
      <div class="meta"><i class="fa-solid fa-file-lines"></i><span>بحث ومقال</span></div>
      <h3>${esc(item.title)}</h3>
      <p>${esc(item.author || "مؤسسة العقيلة")}</p>
      <span class="read-more">قراءة المقال <i class="fa-solid fa-arrow-left"></i></span>
    </article>
  `).join("") || '<div class="card empty">لا توجد بحوث أو مقالات منشورة حالياً.</div>';
}

function renderBooks(){
  $("#booksGrid").innerHTML = DATA.books.map(item => `
    <article class="card news-card card-hover book-card">
      ${item.cover?'<img class="book-cover" src="'+esc(item.cover)+'" alt="غلاف '+esc(item.title)+'">':""}
      <div class="meta"><i class="fa-solid fa-book"></i><span>${esc(item.category||"المؤلفات")}</span></div>
      <h3>${esc(item.title)}</h3>
      ${item.author?'<p class="book-author">تأليف: '+esc(item.author)+'</p>':""}
      <p>${esc(item.desc)}</p>
      <div class="book-actions">${item.pdf?'<a class="primary-btn" href="'+esc(item.pdf)+'" target="_blank" rel="noopener">قراءة / تحميل PDF</a>':""}${item.word?'<a class="secondary-btn" href="'+esc(item.word)+'" target="_blank" rel="noopener">تحميل Word</a>':""}</div>
    </article>
  `).join("");
}

function renderLibrary(){
  $("#libraryGrid").innerHTML = DATA.library.map(item => `
    <article class="card project card-hover">
      <div class="project-icon"><i class="fa-solid ${esc(item.icon)}"></i></div>
      <div><h4>${esc(item.title)}</h4><p>مكتبة رقمية</p></div>
    </article>
  `).join("");
}

function renderArchive(){
  $("#archiveGrid").innerHTML = DATA.archive.map(item => `
    <article class="card project card-hover">
      <div class="project-icon"><i class="fa-solid ${esc(item.icon)}"></i></div>
      <div><h4>${esc(item.title)}</h4><p>بنية مقترحة للأرشيف الرقمي</p></div>
    </article>
  `).join("");
}

function renderSurahs(mode = "audio"){
  currentMode = mode;
  $("#surahModeLabel").textContent = mode === "video" ? "النمط المرئي" : "النمط الصوتي";
  $("#surahGrid").innerHTML = SURAH_NAMES_AR.map((name, index) => {
    const n = index + 1;
    return `
      <button class="surah-btn" type="button" data-surah-index="${n}" data-surah-name="${esc(name)}">
        <span>${n}</span>${esc(name)}
      </button>
    `;
  }).join("");
}

function renderAyahs(surahName, surahIndex){
  currentSurah = {name: surahName, index: surahIndex};
  $("#ayahPageTitle").textContent = `الآيات — ${surahName}`;
  const sampleCount = surahIndex === 1 ? 7 : 10;
  $("#ayahsContainer").innerHTML = Array.from({length:sampleCount}, (_, i) => {
    const ayah = i + 1;
    const fakeText = `﴿ نص الآية ${ayah} من سورة ${surahName} — ضع النص القرآني الحقيقي هنا ﴾`;
    const audio = `audio/surah_${surahIndex}_ayah_${ayah}.mp3`;
    return `
      <article class="ayah">
        <div class="ayah-top">
          <div class="ayah-text">${esc(fakeText)}</div>
          <div class="ayah-number">${ayah}</div>
        </div>
        <div class="ayah-actions">
          <audio preload="none" id="a-${surahIndex}-${ayah}" src="${esc(audio)}"></audio>
          <button class="play" type="button" data-audio="${surahIndex}-${ayah}" aria-label="تشغيل"><i class="fa-solid fa-play"></i></button>
        </div>
      </article>
    `;
  }).join("");
}

/* ===== التاريخ والوقت ===== */
function updateDates(){
  const now = new Date();
  const locale = "ar-SA";
  const hijriLocale = "ar-SA-u-ca-islamic";

  try {
    const hijri = new Intl.DateTimeFormat(hijriLocale, {weekday:"long", day:"numeric", month:"long", year:"numeric"}).format(now);
    const greg = new Intl.DateTimeFormat(locale, {weekday:"long", day:"numeric", month:"long", year:"numeric"}).format(now);
    const time = new Intl.DateTimeFormat("en-GB", {hour:"2-digit", minute:"2-digit", second:"2-digit", hour12:false}).format(now);

    const clockEl = $("#clockTime");
    const gregEl = $("#gregorianDate");
    const hijriEl = $("#hijriDate");
    const miniEl = $("#miniDate");

    if(clockEl) clockEl.textContent = time;
    if(gregEl) gregEl.textContent = greg;
    if(hijriEl) hijriEl.textContent = `${hijri} هـ`;
    if(miniEl) miniEl.textContent = `${greg} — ${time}`;
  } catch(err){
    console.error("Date error:", err);
  }
}

/* ===== الشريط الدوّار (يحدّث المستجدات فقط) ===== */
function startCarousel(){
  clearInterval(carouselTimer);
  carouselTimer = setInterval(() => {
    if(DATA.latest.length > 1){
      latestIndex = (latestIndex + 1) % DATA.latest.length;
      updateLatest();
    }
  }, 7000);
}

/* ===== البحث ===== */
function openSearch(){
  $("#searchPanel").classList.add("open");
  document.body.classList.add("no-scroll");
  $("#searchInput").value = "";
  $("#searchResults").innerHTML = "";
  searchTrap = trapFocus($("#searchPanel"));
  setTimeout(() => $("#searchInput").focus(), 30);
}

function closeSearch(){
  $("#searchPanel").classList.remove("open");
  document.body.classList.remove("no-scroll");
  if(searchTrap){ searchTrap(); searchTrap = null; }
}

function searchSite(query){
  const q = query.trim().toLowerCase();
  if(!q){
    $("#searchResults").innerHTML = `<div class="empty">ابحث في الموقع...</div>`;
    return;
  }
  const pool = [
    ...DATA.news.map(x => ({title:x.title, desc:x.desc || "", target:"page-news"})),
    ...DATA.articles.map(x => ({title:x.title, desc:x.author || "", target:"page-articles"})),
    ...DATA.lessons.map(x => ({title:x, desc:"", target:"page-lectures"})),
    ...DATA.series.map(x => ({title:x.title, desc:"", target:"page-tafsir-series"})),
    ...DATA.topics.map(x => ({title:x, desc:"", target:"page-lectures-list"})),
    ...DATA.books.map(x => ({title:x.title, desc:x.desc || "", target:"page-books"})),
    {title:"منصة مشكاة", desc:"منصة معرفية للمواد والدورات والسلاسل", target:"page-mishkat"},
    {title:"استفتاء", desc:"قسم مخصص للاستفتاءات والأسئلة الشرعية", target:"page-fatwa"},
    {title:"مرئيات", desc:"المحاضرات والدروس في قسم مرئي موحّد", target:"page-visuals"},
    {title:"وصايا", desc:"مختارات نافعة في تزكية النفس وبناء الإنسان", target:"page-wasaya"},
    {title:"المشاريع الثقافية", desc:"مشاريع تخدم المعرفة والوعي وبناء المحتوى", target:"page-cultural-projects"},
    {title:"المشاريع الخيرية", desc:"برامج المؤسسة في رعاية المحتاجين", target:"page-charity-projects"},
    {title:"كفالة يتيم", desc:"رعاية الأيتام ومتابعة احتياجاتهم", target:"page-orphan-sponsorship"},
    {title:"مشروع السلة الغذائية", desc:"توفير المواد الغذائية للأسر المستحقة", target:"page-food-basket"},
    {title:"مشروع اللحوم", desc:"توزيع اللحوم على الأسر المحتاجة", target:"page-meat-project"},
    {title:"مشروع الكسوة الشتوية", desc:"تأمين الملابس الشتوية للمحتاجين", target:"page-winter-clothing"},
    {title:"المكتبة الصوتية", desc:"مكتبة للاستماع إلى المواد والدروس الصوتية", target:"page-audio-library"},
    {title:"تفسير القرآن", desc:"التسجيلات الصوتية لتفسير القرآن الكريم", target:"page-audio-tafsir"},
    {title:"عن المؤسسة", desc:"تعريف بالمؤسسة ورسالتها ومجالات عملها", target:"page-about"}
  ];
  const results = pool.filter(x => (x.title + " " + x.desc).toLowerCase().includes(q)).slice(0, 30);
  $("#searchResults").innerHTML = results.length
    ? results.map(x => `<button class="search-result" type="button" data-target="${esc(x.target)}"><strong>${esc(x.title)}</strong><span>${esc(x.desc)}</span></button>`).join("")
    : `<div class="empty">لا توجد نتائج مطابقة.</div>`;
}

/* ===== معالجة النقرات ===== */
document.addEventListener("click", e => {
  if(e.target.closest("[data-menu-close]")){ toggleMenu(false); return; }
  const detailAction = e.target.closest("[data-detail-action]");
  if(detailAction){ handleDetailAction(detailAction.dataset.detailAction); return; }

  if(!e.target.closest("#mainNav") && !e.target.closest("#menuToggle")){
    const nav = $("#mainNav");
    if(nav && nav.classList.contains("open")) toggleMenu(false);
  }

  const articleCard = e.target.closest("[data-article-index]");
  if(articleCard){
    const item = DATA.articles[Number(articleCard.dataset.articleIndex)];
    if(item){
      openArticleDetails(item);
    }
    return;
  }

  const newsCard = e.target.closest("[data-news-index]");
  if(newsCard){ selectedNewsIndex = Number(newsCard.dataset.newsIndex) || 0; navigateTo("page-news-detail"); return; }

  const menuToggle=e.target.closest("[data-menu-toggle]");
  if(menuToggle){
    const group=menuToggle.closest(".nav-group");
    const wasOpen=group?.classList.contains("open");
    document.querySelectorAll(".nav-group.open").forEach(x=>{x.classList.remove("open");x.querySelector("[data-menu-toggle]")?.setAttribute("aria-expanded","false");});
    if(group&&!wasOpen){group.classList.add("open");menuToggle.setAttribute("aria-expanded","true");}
    return;
  }

  const targetBtn = e.target.closest("[data-target]");
  if(targetBtn && !targetBtn.closest(".search-panel")){
    e.preventDefault();
    navigateTo(targetBtn.dataset.target, {type: targetBtn.dataset.type});
    closeSearch();
    if(targetBtn.closest("#mainNav")) toggleMenu(false);
    return;
  }

  const back = e.target.closest("[data-back]");
  if(back){ navigateTo(back.dataset.back); return; }

  const playlistButton = e.target.closest("[data-playlist-index]");
  if(playlistButton){ playPlaylistEpisode(playlistButton.dataset.playlist,Number(playlistButton.dataset.playlistIndex)); return; }

  const fikraButton = e.target.closest("[data-fikra-index]");
  if(fikraButton){ playFikraEpisode(Number(fikraButton.dataset.fikraIndex)); return; }

  const latestDot = e.target.closest("[data-latest]");
  if(latestDot){
    latestIndex = Number(latestDot.dataset.latest);
    updateLatest();
    return;
  }

  const surahBtn = e.target.closest("[data-surah-index]");
  if(surahBtn){
    renderAyahs(surahBtn.dataset.surahName, Number(surahBtn.dataset.surahIndex));
    navigateTo("page-ayahs");
    return;
  }

  const topicBtn = e.target.closest("[data-topic]");
  if(topicBtn){
    renderLectureItems(topicBtn.dataset.topic);
    navigateTo("page-lecture-items");
    return;
  }

  const playBtn = e.target.closest("[data-audio]");
  if(playBtn){
    const [s, a] = playBtn.dataset.audio.split("-");
    const audio = document.getElementById(`a-${s}-${a}`);
    if(!audio) return;

    document.querySelectorAll("audio").forEach(aud => {
      if(aud !== audio){ aud.pause(); aud.currentTime = 0; }
    });
    document.querySelectorAll(".play i").forEach(ic => ic.className = "fa-solid fa-play");

    if(audio.paused){
      audio.play().then(() => {
        playBtn.querySelector("i").className = "fa-solid fa-pause";
        audio.onended = () => { playBtn.querySelector("i").className = "fa-solid fa-play"; };
      }).catch(err => {
        console.warn("Audio play failed:", err);
        showToast("تعذر تشغيل الملف الصوتي. تحقق من الرابط.");
      });
    } else {
      audio.pause();
      playBtn.querySelector("i").className = "fa-solid fa-play";
    }
    return;
  }

  const demoBtn = e.target.closest("[data-demo]");
  if(demoBtn){
    const n = demoBtn.dataset.number || "1";
    if(demoBtn.dataset.demo === "lesson"){
      openDetails("درس", `الدرس رقم ${n}`, "هذه واجهة تجريبية. اربطها برابط المحتوى الحقيقي (فيديو، صوت، أو PDF).");
    } else if(demoBtn.dataset.demo === "lecture"){
      const topic = demoBtn.dataset.topic || "";
      openDetails("محاضرة", `محاضرة رقم ${n}`, `الموضوع: ${topic || "—"}. اربطها برابط المحتوى الحقيقي.`);
    }
    return;
  }

  if(e.target.closest("#menuToggle")){ toggleMenu(); return; }
  if(e.target.closest("#homeBtn")){ navigateTo("page-home"); return; }
  if(e.target.closest("#searchOpen")){ openSearch(); return; }
  if(e.target.closest("#discoverySearch")){ openSearch(); return; }
  if(e.target.closest("#searchClose")){ closeSearch(); return; }
  if(e.target.closest("#detailsClose")){ closeDetails(); return; }
  if(e.target.closest("#detailsOk")){ closeDetails(); return; }

  if(e.target.id === "searchPanel"){ closeSearch(); return; }
});

/* ===== البحث الحي (debounced) ===== */
document.addEventListener("input", e => {
  if(e.target.id === "searchInput"){
    clearTimeout(searchDebounceTimer);
    searchDebounceTimer = setTimeout(() => searchSite(e.target.value), 200);
  }
});

/* ===== اختصارات لوحة المفاتيح ===== */
document.addEventListener("keydown", e => {
  if((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k"){
    e.preventDefault();
    openSearch();
  }
  if(e.key === "Escape"){
    if($("#searchPanel")?.classList.contains("open")) closeSearch();
    else if($("#detailsPanel")?.classList.contains("open")) closeDetails();
    else { toggleMenu(false); }
  }
});

/* ===== الوضع الليلي (يحترم تفضيل النظام) ===== */
function initTheme(){
  const saved = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const isDarkInitial = saved === "dark" || (saved === null && prefersDark);

  const btn = $("#themeToggle");
  if(isDarkInitial){
    document.documentElement.classList.add("dark-mode");
    if(btn){
      btn.setAttribute("aria-pressed","true");
      const ic = btn.querySelector("i");
      if(ic) ic.className = "fa-solid fa-sun";
    }
  }
  btn?.addEventListener("click", () => {
    const isDark = document.documentElement.classList.toggle("dark-mode");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    btn.setAttribute("aria-pressed", String(isDark));
    const ic = btn.querySelector("i");
    if(ic) ic.className = isDark ? "fa-solid fa-sun" : "fa-solid fa-moon";
  });
}

/* ===== نموذج التواصل ===== */
function initContactForm(){
  const form = $("#contactForm");
  if(!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    const status = $("#formStatus");
    const name = $("#name").value.trim();
    const email = $("#email").value.trim();
    const message = $("#message").value.trim();

    if(!name || !email || !message){
      if(status) status.textContent = "يرجى تعبئة جميع الحقول.";
      return;
    }

    const subject = encodeURIComponent(`رسالة من ${name} — موقع المؤسسة`);
    const body = encodeURIComponent(`الاسم: ${name}\nالبريد: ${email}\n\nالرسالة:\n${message}`);
    window.location.href = `mailto:alaqeelafoundation@gmail.com?subject=${subject}&body=${body}`;

    if(status) status.textContent = "تم تجهيز الرسالة.";
    form.reset();
  });
}

/* ===== زر الصعود ===== */
function initToTop(){
  const btn = $("#toTop");
  if(!btn) return;
  window.addEventListener("scroll", () => {
    btn.classList.toggle("show", window.scrollY > 400);
  });
  btn.addEventListener("click", () => {
    window.scrollTo({top:0, behavior:"smooth"});
  });
}

/* ===== التهيئة ===== */
function init(){
  renderHome();
  renderTafsirSeries();
  renderFikraSeries();
  renderOpportunities();
  renderSchoolLife();
  renderIslamicVirtue();
  renderTopics();
  renderBooks();
  renderArticles();
  renderLibrary();
  renderArchive();
  startCarousel();
  updateDates();
  setInterval(updateDates, 1000);
  initTheme();
  initContactForm();
  initToTop();

  const initialHash = location.hash.substring(1);
  if(initialHash && document.getElementById(initialHash) && initialHash !== "page-home"){
    navigateTo(initialHash, { fromHash: true });
  }
}

/* ===== دعم الرجوع/التقدم في المتصفح ===== */
window.addEventListener("hashchange", () => {
  if(isProgrammaticHash) return;
  const hash = location.hash.substring(1);
  if(hash && document.getElementById(hash) && hash !== currentPage){
    navigateTo(hash, { fromHash: true });
  }
});

/* زر الرجوع في الهاتف: إغلاق نافذة التفاصيل أولاً ثم الرجوع بين أقسام الموقع */
window.addEventListener("popstate", (event) => {
  if(detailsHistoryEntry){ closeDetails(true); return; }
  const hash = location.hash.substring(1);
  if(hash && document.getElementById(hash) && hash !== currentPage){ navigateTo(hash,{fromHash:true}); }
  else if(!hash && currentPage !== "page-home"){ navigateTo("page-home",{fromHash:true}); }
});


function renderManagedNavigation(items){
  const nav=document.getElementById("mainNav");
  if(!nav||!Array.isArray(items))return;
  const visible=items.filter(x=>x.is_visible).sort((a,b)=>Number(a.sort_order)-Number(b.sort_order));
  const roots=visible.filter(x=>!x.parent_id);
  const escNav=value=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  nav.innerHTML=roots.map(root=>{
    const children=visible.filter(x=>x.parent_id===root.id);
    if(children.length||!root.target){
      const submenu=children.length?children.map(child=>'<button class="nav-link nav-child" type="button" data-target="'+escNav(child.target||"page-home")+'">'+escNav(child.title)+'</button>').join(""):'<span class="nav-empty">يمكن إضافة أقسام فرعية من لوحة التحكم</span>';
      return '<div class="nav-group"><button class="nav-link nav-parent" type="button" data-menu-toggle="'+root.id+'" aria-expanded="false">'+escNav(root.title)+' <i class="fa-solid fa-chevron-down"></i></button><div class="nav-dropdown">'+submenu+'</div></div>';
    }
    return '<button class="nav-link" type="button" data-target="'+escNav(root.target)+'">'+escNav(root.title)+'</button>';
  }).join("");
}

async function loadManagedSiteContent(){
  const cfg = window.SUPABASE_CONFIG || {};
  if(!window.supabase || !cfg.url || !cfg.anonKey || cfg.url.includes("YOUR_") || cfg.anonKey.includes("YOUR_")) return;
  try{
    const client = window.supabase.createClient(cfg.url,cfg.anonKey);
    const {data,error} = await client.from("site_content")
      .select("section,title,summary,body,media_url,item_date,sort_order,created_at")
      .eq("published",true)
      .order("sort_order",{ascending:true})
      .order("created_at",{ascending:false});
    if(error) throw error;
    const {data:menuItems,error:menuError}=await client.from("navigation_items").select("id,title,target,parent_id,sort_order,is_visible").eq("is_visible",true).order("sort_order",{ascending:true});
    if(!menuError && Array.isArray(menuItems) && menuItems.length)renderManagedNavigation(menuItems);
    const grouped = {};
    (data||[]).forEach(item => (grouped[item.section] ||= []).push(item));
    if(grouped.quote?.length){
      const quote=grouped.quote[0];
      const kicker=document.querySelector(".quote-kicker");
      const text=document.querySelector(".quote-card blockquote");
      const source=document.querySelector(".quote-source");
      const styleMatch=String(quote.summary||"").match(/\[\[quote-style:font=(\d+);width=(\d+)(?:;padding=(\d+))?\]\]/);
      const cleanSource=String(quote.summary||"").replace(/\s*\[\[quote-style:[^\]]+\]\]/,"").trim();
      if(kicker) kicker.textContent=quote.body||"من كلام المعصوم عليه السلام";
      if(text) text.textContent=quote.title||"";
      if(source) source.textContent=cleanSource;
      if(styleMatch){
        const card=document.querySelector(".quote-card");
        if(card){
          card.style.setProperty("--quote-font-size",styleMatch[1]+"px");
          card.style.setProperty("--quote-card-width",styleMatch[2]+"%");
          card.style.setProperty("--quote-card-padding",(styleMatch[3]||12)+"px");
          card.style.width=styleMatch[2]+"%";
          card.style.marginInline="auto";
        }
      }
    }
    const managedLists = [
      ["charity_orphan","orphanSponsorshipItems"],["charity_food","foodBasketItems"],
      ["charity_meat","meatProjectItems"],["charity_winter","winterClothingItems"],
      ["audio_tafsir","audioTafsirItems"],["audios","audioLibraryItems"],
      ["audio_general","audiosItems"],["noor_week","noorWeekItems"],["duas","duasItems"]
    ];
    const escManaged = value => String(value ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
    managedLists.forEach(([section,id])=>{
      const host=document.getElementById(id);
      if(host && grouped[section]?.length){
        host.innerHTML=grouped[section].map(item=>'<article class="item-row"><strong>'+escManaged(item.title)+'</strong>'+(item.summary?'<p>'+escManaged(item.summary)+'</p>':'')+(item.media_url?'<a href="'+escManaged(item.media_url)+'" target="_blank" rel="noopener">فتح المادة أو الاستماع إليها</a>':'')+'</article>').join("");
      }
    });
    if(grouped.news?.length) DATA.news = grouped.news.map(x=>({title:x.title,date:x.item_date||"",desc:x.summary||"",body:x.body||"",url:x.media_url||""}));
    if(grouped.books?.length) DATA.books = grouped.books.map(x=>{let meta={};try{meta=JSON.parse(x.body||"{}")}catch{}return {title:x.title,desc:x.summary||"",author:meta.author||"",category:meta.category||"",cover:x.media_url||"",pdf:meta.pdf||"",word:meta.word||""};});
    if(grouped.articles?.length) DATA.articles = grouped.articles.map(x=>({title:x.title,author:x.summary||"مؤسسة العقيلة",body:x.body||"",url:x.media_url||""}));
    if(grouped.lectures?.length) DATA.lessons = grouped.lectures.map(x=>x.title);
    if(grouped.projects?.length) DATA.projects = grouped.projects.map(x=>({icon:"fa-seedling",title:x.title,desc:x.summary||x.body||""}));
    if(grouped.activities?.length) DATA.activities = grouped.activities.map(x=>({icon:"fa-calendar-check",title:x.title,desc:x.summary||x.body||""}));
    if(grouped.series?.length) DATA.series = grouped.series.map(x=>({title:x.title,icon:"fa-video"}));
    if(grouped.topics?.length) DATA.topics = grouped.topics.map(x=>x.title);
    if(grouped.news?.length) DATA.latest = grouped.news.slice(0,5).map(x=>({title:x.title,date:x.item_date||"أخبار المؤسسة"}));
    renderHome();renderTafsirSeries();renderTopics();renderBooks();renderArticles();
  }catch(error){
    console.warn("تعذر تحميل المحتوى المُدار؛ سيستمر الموقع بالبيانات الحالية:",error);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  init();
  loadManagedSiteContent();
});
