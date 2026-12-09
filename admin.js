(() => {
  "use strict";
  const cfg = window.SUPABASE_CONFIG || {};
  const ready = cfg.url && cfg.anonKey && !cfg.url.includes("YOUR_") && !cfg.anonKey.includes("YOUR_") && window.supabase;
  const $ = (s) => document.querySelector(s);
  const labels = {news:"الأخبار والنشاطات",books:"مكتبة المؤسسة",articles:"بحوث ومقالات",lectures:"الدروس والمحاضرات",projects:"المشاريع",activities:"الأنشطة",series:"السلاسل",topics:"الموضوعات",quote:"كلام المعصوم عليه السلام"};
  let client = null, currentSection = "news", records = [], allRecords = [], currentUser = null, navigationItems = [];
  const show = (el, yes) => el.classList.toggle("hidden", !yes);
  const note = (id, message, error = true) => { const el=$(id); if(el){el.textContent=message;el.style.color=error?"#a33b36":"#287346";} };
  const toast = (message) => { const el=$("#toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2600); };
  const escapeHTML = (s) => String(s ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function sanitizeRichHTML(html){
    const doc=new DOMParser().parseFromString(String(html||""),"text/html");
    const allowed=new Set(["P","BR","STRONG","B","EM","I","U","SPAN","DIV"]);
    function clean(node){
      if(node.nodeType===Node.TEXT_NODE)return document.createTextNode(node.nodeValue||"");
      if(node.nodeType!==Node.ELEMENT_NODE)return document.createDocumentFragment();
      const tag=node.tagName;
      const children=Array.from(node.childNodes).map(clean);
      if(tag==="FONT"){const color=node.getAttribute("color")||"";const span=document.createElement("span");if(/^#[0-9a-f]{6}$/i.test(color))span.style.color=color;children.forEach(x=>span.appendChild(x));return span;}
      if(!allowed.has(tag)){const fragment=document.createDocumentFragment();children.forEach(x=>fragment.appendChild(x));return fragment;}
      const el=document.createElement(tag.toLowerCase());
      if(tag==="SPAN"){const color=node.style.color||"";if(/^#[0-9a-f]{6}$/i.test(color))el.style.color=color;}
      children.forEach(x=>el.appendChild(x));return el;
    }
    const out=document.createElement("div");Array.from(doc.body.childNodes).map(clean).forEach(x=>out.appendChild(x));return out.innerHTML;
  }
  function syncRichEditor(){const editor=$("#itemBodyEditor"),field=$("#itemBody");if(editor&&field)field.value=sanitizeRichHTML(editor.innerHTML);}
  function runRichCommand(command,value=null){const editor=$("#itemBodyEditor");if(!editor)return;editor.focus();document.execCommand(command,false,value);syncRichEditor();}
  // Use an ASCII-only object key in storage; retain the Arabic title in content metadata.
  function makeStoragePath(file){
    const rawExt=String(file?.name||"").split(".").pop().toLowerCase();
    const ext=/^[a-z0-9]{1,10}$/.test(rawExt) ? rawExt : "bin";
    const unique=(window.crypto?.randomUUID?.() || Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2)).replace(/[^a-z0-9-]/gi,"");
    return `${Date.now()}-${unique}.${ext}`;
  }
  function setupMessage(){note("#loginNotice","لم يتم إعداد الاتصال بعد. أضف بيانات مشروع Supabase في ملف supabase-config.js ثم أعد تحميل الصفحة.");const submit=$("#loginForm button[type=submit]");if(submit)submit.disabled=true;}
  async function isAdmin(user){
    const {data,error}=await client.from("admin_users").select("user_id,display_name").eq("user_id",user.id).eq("active",true).maybeSingle();
    if(error) throw error;
    return data;
  }

  const pageNames={"page-home":"الرئيسية","page-tafsir":"تفسير القرآن الكريم","page-noor-week":"نور الأسبوع","page-duas":"أدعية وزيارات","page-lectures":"الدروس والمحاضرات","page-news":"أخبار ونشاطات","page-articles":"بحوث ومقالات","page-books":"مكتبة المؤسسة","page-fatwa":"استفتاء","page-visuals":"قسم المرئيات","page-audios":"قسم الصوتيات","page-wasaya":"وصايا","page-cultural-projects":"المشاريع الثقافية","page-charity-projects":"المشاريع الخيرية","page-archive":"الأرشيف","page-about":"عن المؤسسة","page-contact":"تواصل معنا","page-useful":"مواقع مفيدة","page-tafsir-series":"سلسلة تفسير القرآن","page-taqreeb":"تقريب القرآن","page-surahs":"السور","page-lectures-list":"قائمة المحاضرات","page-lessons-main":"الدروس","page-lessons-grid":"مواد الدروس","page-fikra-series":"سلسلة نحو التغيير","page-opportunities":"الفرص","page-school-life":"الحياة المدرسية","page-islamic-virtue":"الفضائل الإسلامية"};
  async function loadNavigation(){
    const {data,error}=await client.from("navigation_items").select("*").order("sort_order",{ascending:true}).order("created_at",{ascending:true});
    if(error)throw error;
    navigationItems=data||[];renderNavigationRows();refreshParentOptions();
  }
  function refreshParentOptions(){
    const current=$("#navItemId").value;
    $("#navParent").innerHTML='<option value="">قسم رئيسي (بدون أب)</option>'+navigationItems.filter(x=>!x.parent_id&&x.id!==current).map(x=>'<option value="'+x.id+'">'+escapeHTML(x.title)+'</option>').join("");
  }
  function renderNavigationRows(){
    const rows=[...navigationItems].sort((a,b)=>Number(a.sort_order)-Number(b.sort_order));
    $("#navigationRows").innerHTML=rows.map(x=>{
      const parent=navigationItems.find(p=>p.id===x.parent_id);
      return '<tr><td><strong>'+(parent?'↳ ':'')+escapeHTML(x.title)+'</strong></td><td>'+(parent?'فرعي':'رئيسي')+'</td><td>'+escapeHTML(pageNames[x.target]||"قائمة منسدلة")+'</td><td>'+Number(x.sort_order||0)+'</td><td><span class="status '+(x.is_visible?'live':'draft')+'">'+(x.is_visible?'ظاهر':'مخفي')+'</span></td><td><div class="actions"><button class="action-btn" data-nav-edit="'+x.id+'" title="تعديل كامل"><i class="fa-solid fa-pen"></i><span>تعديل</span></button><button class="action-btn delete" data-nav-delete="'+x.id+'" title="حذف"><i class="fa-solid fa-trash"></i></button></div></td></tr>';
    }).join("")||'<tr><td colspan="6" class="empty-state">لا توجد أقسام في القائمة بعد.</td></tr>';
  }
  function resetNavigationForm(){
    $("#navigationForm").reset();$("#navItemId").value="";$("#navSort").value="0";$("#navVisible").checked=true;
    refreshParentOptions();note("#navNotice","",false);$("#saveNavBtn").textContent="حفظ القسم";
  }
  function editNavigationItem(id){
    const item=navigationItems.find(x=>x.id===id);if(!item)return;
    $("#navItemId").value=item.id;$("#navTitle").value=item.title;refreshParentOptions();
    $("#navParent").value=item.parent_id||"";$("#navTarget").value=item.target||"";
    $("#navSort").value=item.sort_order||0;$("#navVisible").checked=!!item.is_visible;
    $("#saveNavBtn").textContent="حفظ التعديلات";note("#navNotice","تعديل القسم: "+item.title,false);
  }
  async function saveNavigationItem(e){
    e.preventDefault();
    const id=$("#navItemId").value,parent=$("#navParent").value||null,target=$("#navTarget").value||null,title=$("#navTitle").value.trim();
    if(!title){note("#navNotice","يرجى كتابة اسم القسم.");return;}
    if(parent&&!target){note("#navNotice","اختر صفحة للقسم الفرعي حتى يتمكن الزائر من فتحه.");return;}
    if(id&&parent===id){note("#navNotice","لا يمكن جعل القسم أباً لنفسه.");return;}
    if(id&&parent&&navigationItems.some(x=>x.parent_id===id)){note("#navNotice","لا يمكن تحويل قسم رئيسي يحتوي على أقسام فرعية إلى قسم فرعي.");return;}
    const payload={title,parent_id:parent,target,sort_order:Number($("#navSort").value)||0,is_visible:$("#navVisible").checked};
    const btn=$("#saveNavBtn");btn.disabled=true;
    try{
      const result=id?await client.from("navigation_items").update(payload).eq("id",id):await client.from("navigation_items").insert(payload);
      if(result.error)throw result.error;
      resetNavigationForm();await loadNavigation();toast("تم حفظ قسم القائمة.");
    }catch(err){note("#navNotice",err.message||"تعذر حفظ القسم.");}
    finally{btn.disabled=false;}
  }
  async function deleteNavigationItem(id){
    const item=navigationItems.find(x=>x.id===id);if(!item)return;
    const children=navigationItems.filter(x=>x.parent_id===id);
    if(!confirm(children.length?"سيتم حذف القسم وأقسامه الفرعية. هل تتابع؟":"هل تريد حذف هذا القسم من القائمة؟"))return;
    try{
      if(children.length){const cr=await client.from("navigation_items").delete().eq("parent_id",id);if(cr.error)throw cr.error;}
      const result=await client.from("navigation_items").delete().eq("id",id);if(result.error)throw result.error;
      await loadNavigation();toast("تم حذف القسم.");
    }catch(err){toast("تعذر حذف القسم: "+err.message);}
  }

  async function loadSiteSettings(){
    const {data,error}=await client.from("site_settings").select("settings").eq("id","global").maybeSingle();if(error)throw error;
    const s=data?.settings||{};$("#settingMarquee").value=s.marqueeText||"";$("#settingMarqueeEnabled").checked=s.marqueeEnabled!==false;$("#settingMarqueeSpeed").value=s.marqueeSpeed??30;$("#settingMarqueeDirection").value=s.marqueeDirection||"left";$("#settingMarqueeSize").value=s.marqueeFontSize??15;$("#settingBodySize").value=s.bodyFontSize??14;$("#settingHeadingSize").value=s.headingFontSize??28;$("#settingSectionSize").value=s.sectionFontSize??18;$("#settingArticleSize").value=s.articleFontSize??16;$("#settingNewsSize").value=s.newsFontSize??15;$("#settingAuthorSize").value=s.authorFontSize??13;$("#settingAuthorColor").value=s.authorColor||"#68716b";$("#settingAuthorWeight").value=s.authorWeight??"400";
  }
  async function saveSiteSettings(e){
    e.preventDefault();const settings={marqueeText:$("#settingMarquee").value.trim(),marqueeEnabled:$("#settingMarqueeEnabled").checked,marqueeSpeed:Number($("#settingMarqueeSpeed").value),marqueeDirection:$("#settingMarqueeDirection").value,marqueeFontSize:Number($("#settingMarqueeSize").value),bodyFontSize:Number($("#settingBodySize").value),headingFontSize:Number($("#settingHeadingSize").value),sectionFontSize:Number($("#settingSectionSize").value),articleFontSize:Number($("#settingArticleSize").value),newsFontSize:Number($("#settingNewsSize").value),authorFontSize:Number($("#settingAuthorSize").value),authorColor:$("#settingAuthorColor").value,authorWeight:$("#settingAuthorWeight").value};
    for(const [k,v] of Object.entries(settings)){if(["marqueeText","authorColor","authorWeight","marqueeDirection","marqueeEnabled"].includes(k))continue;const max=k==="marqueeSpeed"?120:48,min=k==="marqueeSpeed"?5:10;if(!Number.isFinite(v)||v<min||v>max){note("#settingsNotice","يرجى إدخال قيم صحيحة ضمن الحدود الموضحة.");return;}}
    const btn=$("#siteSettingsForm button[type=submit]");btn.disabled=true;
    try{const {error}=await client.from("site_settings").upsert({id:"global",settings,updated_by:currentUser.id,updated_at:new Date().toISOString()},{onConflict:"id"});if(error)throw error;note("#settingsNotice","تم حفظ الإعدادات بنجاح.",false);toast("تم حفظ إعدادات الموقع.");}
    catch(err){note("#settingsNotice","تعذر الحفظ: "+err.message);}finally{btn.disabled=false;}
  }

  async function loadAll(){
    const {data,error}=await client.from("site_content").select("*").order("created_at",{ascending:false});
    if(error) throw error;
    allRecords=data||[];
    $("#statAll").textContent=allRecords.length;
    $("#statPublished").textContent=allRecords.filter(x=>x.published).length;
    $("#statDrafts").textContent=allRecords.filter(x=>!x.published).length;
    $("#recentItems").innerHTML=allRecords.slice(0,5).map(x=>`<div class="recent-item"><span class="recent-icon"><i class="fa-solid fa-file-lines"></i></span><div><strong>${escapeHTML(x.title)}</strong><small>${escapeHTML(labels[x.section]||x.section)} · ${x.published?"منشور":"مسودة"}</small></div></div>`).join("")||'<div class="empty-state">لا توجد مواد بعد. ابدأ بإضافة أول مادة.</div>';
    renderRows();
  }
  function renderRows(){
    const q=$("#contentSearch").value.trim().toLowerCase(), status=$("#statusFilter").value;
    records=allRecords.filter(x=>x.section===currentSection&&(!q||x.title.toLowerCase().includes(q))&&(status==="all"||(status==="published"?x.published:!x.published)));
    $("#contentRows").innerHTML=records.map(x=>`<tr><td><strong>${escapeHTML(x.title)}</strong><br><small>${escapeHTML(x.summary||"")}</small></td><td>${escapeHTML(labels[x.section]||x.section)}</td><td><span class="status ${x.published?"live":"draft"}">${x.published?"منشور":"مسودة"}</span></td><td>${escapeHTML(x.item_date||new Date(x.created_at).toLocaleDateString("ar"))}</td><td><div class="actions"><button class="action-btn" data-edit="${x.id}" title="تعديل"><i class="fa-solid fa-pen"></i></button><button class="action-btn delete" data-delete="${x.id}" title="حذف"><i class="fa-solid fa-trash"></i></button></div></td></tr>`).join("")||'<tr><td colspan="5" class="empty-state">لا توجد مواد مطابقة.</td></tr>';
  }
  function updateEditorLabels(){
    const section=$("#itemSection").value,isNews=section==="news",isBook=section==="books",isResearch=section==="articles",isQuote=section==="quote";
    $("#itemTitle").parentElement.querySelector("label").textContent=isQuote?"نص الحديث أو الحكمة *":"العنوان *";
    $("#itemTitle").placeholder=isQuote?"اكتب نص كلام المعصوم عليه السلام":"عنوان المادة";
    if(isQuote) $("#itemTitle").removeAttribute("maxlength"); else $("#itemTitle").setAttribute("maxlength","180");
    $("#summaryLabel").textContent=isNews?"موجز الخبر":isBook?"نبذة عن الكتاب":isResearch?"ملخص البحث أو المقال":isQuote?"المصدر واسم الكتاب ورقم الحديث":"نبذة مختصرة";
    $("#bodyLabel").textContent=isNews?"نص الخبر":isResearch?"نص البحث أو المقال":isQuote?"العنوان الظاهر فوق النص":"التفاصيل";
    $("#mediaLabel").textContent=isNews?"صورة الخبر أو الفيديو":isResearch?"ملف البحث أو صورة المقال":"صورة المادة أو ملفها";
    $("#itemSummary").placeholder=isQuote?"مثال: أمير المؤمنين الإمام علي عليه السلام — نهج البلاغة، الحكمة 81":isNews?"اكتب موجزاً مختصراً عن الخبر":isBook?"نبذة مختصرة عن الكتاب":isResearch?"اكتب ملخص البحث أو المقال":"اكتب وصفاً موجزاً للمادة";
    $("#itemBody").placeholder=isQuote?"مثال: من كلام المعصوم عليه السلام":isNews?"اكتب نص الخبر الكامل هنا":isResearch?"اكتب نص البحث أو المقال كاملاً":"النص الكامل أو التفاصيل الإضافية";
    show($("#bookFields"),isBook);show($("#itemBody").parentElement,!isBook);show($("#itemMediaFile").parentElement,!isBook&&!isQuote);
  }
  function openEditor(item=null){
    $("#contentForm").reset();$("#itemId").value=item?.id||"";$("#editorHeading").textContent=item?"تعديل المادة":"إضافة مادة جديدة";
    $("#itemTitle").value=item?.title||(currentSection==="quote"?"«قِيمَةُ كُلِّ امْرِئٍ مَا يُحْسِنُهُ»":"");$("#itemSection").value=item?.section||currentSection;$("#itemDate").value=item?.item_date||"";$("#itemAuthor").value=item?.author_name||(item?.section==="articles"?item?.summary:"")||"";
    $("#itemSummary").value=item?.summary||(currentSection==="quote"?"أمير المؤمنين الإمام علي عليه السلام — نهج البلاغة، الحكمة 81":"");$("#itemBody").value=item?.body||(currentSection==="quote"?"من كلام المعصوم عليه السلام":"");const rich=$("#itemBodyEditor");if(rich){const raw=String($("#itemBody").value||"");rich.innerHTML=/<[a-z][\s\S]*>/i.test(raw)?sanitizeRichHTML(raw):escapeHTML(raw).replace(/\n/g,"<br>");}$("#itemMedia").value=item?.media_url||"";
    let bookMeta={};if(item?.section==="books"){try{bookMeta=JSON.parse(item.body||"{}")}catch{}}
    $("#bookAuthor").value=bookMeta.author||"";$("#bookCategory").value=bookMeta.category||"";$("#bookDesc").value=item?.summary||"";
    $("#bookCoverFile").value="";$("#bookPdfFile").value="";$("#bookWordFile").value="";
    $("#bookCoverCurrent").innerHTML=item?.media_url?'<a href="'+escapeHTML(item.media_url)+'" target="_blank">الغلاف الحالي</a>':"";
    $("#bookPdfCurrent").innerHTML=bookMeta.pdf?'<a href="'+escapeHTML(bookMeta.pdf)+'" target="_blank">ملف PDF الحالي</a>':"";
    $("#bookWordCurrent").innerHTML=bookMeta.word?'<a href="'+escapeHTML(bookMeta.word)+'" target="_blank">ملف Word الحالي</a>':"";
    $("#itemMediaCurrent").innerHTML=item?.media_url?`<a href="${escapeHTML(item.media_url)}" target="_blank" rel="noopener">عرض الوسائط الحالية</a><small>يمكنك اختيار ملف جديد لاستبدالها.</small>`:"";
    $("#itemSort").value=item?.sort_order??0;$("#itemPublished").checked=item?!!item.published:currentSection==="quote";updateEditorLabels();
    note("#editorNotice","",false);show($("#editorModal"),true);
  }
  function closeEditor(){show($("#editorModal"),false);}
  async function saveItem(e){
    e.preventDefault();const id=$("#itemId").value;
    const selectedMedia=$("#itemMediaFile").files[0];
    const isBook=$("#itemSection").value==="books";
    syncRichEditor();const payload={title:$("#itemTitle").value.trim(),section:$("#itemSection").value,item_date:$("#itemDate").value||null,author_name:$("#itemAuthor").value.trim(),summary:isBook?$("#bookDesc").value.trim():$("#itemSummary").value.trim(),body:isBook?JSON.stringify({author:$("#bookAuthor").value.trim(),category:$("#bookCategory").value.trim()}):$("#itemBody").value.trim(),media_url:$("#itemMedia").value.trim(),sort_order:Number($("#itemSort").value)||0,published:$("#itemPublished").checked};
    if(!payload.title){note("#editorNotice","يرجى كتابة عنوان المادة.");return;}
    const btn=$("#saveItemBtn");btn.disabled=true;btn.textContent="جارٍ الحفظ...";
    try{
      async function uploadToStorage(file){
        if(!file)return "";
        const path=makeStoragePath(file);
        const {data:uploaded,error:uploadError}=await client.storage.from("site-media").upload(path,file,{upsert:false,contentType:file.type});
        if(uploadError)throw uploadError;
        return client.storage.from("site-media").getPublicUrl(uploaded.path).data.publicUrl;
      }
      if(isBook){
        note("#editorNotice","جارٍ رفع ملفات الكتاب...",false);
        let existing={};try{existing=JSON.parse($("#itemBody").value||"{}")}catch{}
        const meta={author:$("#bookAuthor").value.trim(),category:$("#bookCategory").value.trim()};
        meta.pdf=await uploadToStorage($("#bookPdfFile").files[0])||existing.pdf||"";
        meta.word=await uploadToStorage($("#bookWordFile").files[0])||existing.word||"";
        payload.media_url=await uploadToStorage($("#bookCoverFile").files[0])||payload.media_url||"";
        payload.body=JSON.stringify(meta);
      }else if(selectedMedia){
        note("#editorNotice","جارٍ رفع الصورة أو الفيديو...",false);
        const path=makeStoragePath(selectedMedia);
        const {data:uploaded,error:uploadError}=await client.storage.from("site-media").upload(path,selectedMedia,{upsert:false,contentType:selectedMedia.type});
        if(uploadError)throw uploadError;
        const {data:publicData}=client.storage.from("site-media").getPublicUrl(uploaded.path);
        payload.media_url=publicData.publicUrl;
      }
      let result;
      if(id) result=await client.from("site_content").update(payload).eq("id",id);
      else result=await client.from("site_content").insert({...payload,created_by:currentUser.id});
      if(result.error)throw result.error;
      closeEditor();await loadAll();toast("تم حفظ المادة بنجاح.");
    }catch(err){note("#editorNotice",err.message||"تعذر حفظ المادة.");}
    finally{btn.disabled=false;btn.innerHTML='<i class="fa-solid fa-floppy-disk"></i> حفظ المادة';}
  }
  async function deleteItem(id){
    const item=allRecords.find(x=>x.id===id);if(!item||!confirm(`هل تريد حذف «${item.title}» نهائياً؟`))return;
    const {error}=await client.from("site_content").delete().eq("id",id);
    if(error){toast("تعذر الحذف: "+error.message);return;}
    await loadAll();toast("تم حذف المادة.");
  }
  async function uploadFile(file){
    if(!file)return;
    const status=$("#uploadNotice");status.textContent="جارٍ رفع الملف...";
    const path=makeStoragePath(file);
    const {data,error}=await client.storage.from("site-media").upload(path,file,{upsert:false,contentType:file.type});
    if(error){status.textContent="فشل الرفع: "+error.message;return;}
    const {data:publicData}=client.storage.from("site-media").getPublicUrl(data.path);
    status.textContent="تم رفع الملف. انسخ الرابط لاستخدامه في المادة:";
    $("#uploadedFiles").innerHTML=`<div class="recent-item"><div><strong>${escapeHTML(file.name)}</strong><br><input readonly value="${escapeHTML(publicData.publicUrl)}" style="width:min(100%,560px);padding:9px;border:1px solid #ddd;border-radius:8px;direction:ltr"></div><button class="action-btn" id="copyMediaUrl" type="button" title="نسخ الرابط"><i class="fa-solid fa-copy"></i></button></div>`;
    $("#copyMediaUrl").addEventListener("click",async()=>{await navigator.clipboard.writeText(publicData.publicUrl);toast("تم نسخ الرابط.");});
  }
  function setSection(section){
    currentSection=section;$("#pageHeading").textContent=labels[section]||"إدارة المحتوى";$("#contentTitle").textContent=labels[section]||"المحتوى";
    $("#contentDescription").textContent="إضافة المواد وتعديلها ونشرها أو حفظها كمسودات";
    show($("#overviewView"),false);show($("#mediaView"),false);show($("#navigationView"),false);show($("#contentView"),true);
    $$(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.section===section));renderRows();
  }
  const $$=(s)=>Array.from(document.querySelectorAll(s));
  function showOverview(){
    $("#pageHeading").textContent="الرئيسية";show($("#overviewView"),true);show($("#contentView"),false);show($("#mediaView"),false);show($("#navigationView"),false);show($("#settingsView"),false);
    $$(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.section==="overview"));
  }
  async function enter(user){
    const admin=await isAdmin(user);if(!admin)throw new Error("هذا الحساب غير مخوّل لإدارة الموقع. اطلب من مسؤول النظام إضافته إلى قائمة المديرين.");
    currentUser=user;$("#userEmail").textContent=user.email||admin.display_name;
    show($("#loginView"),false);show($("#dashboardView"),true);await loadAll();await loadNavigation().catch(err=>note("#navNotice","تعذر تحميل القائمة: "+err.message));showOverview();
  }
  async function init(){
    if(!ready){setupMessage();return;}
    client=window.supabase.createClient(cfg.url,cfg.anonKey);
    $("#loginForm").addEventListener("submit",async e=>{e.preventDefault();note("#loginNotice","جارٍ التحقق...",false);const {data,error}=await client.auth.signInWithPassword({email:$("#loginEmail").value.trim(),password:$("#loginPassword").value});if(error){note("#loginNotice","تعذر تسجيل الدخول: "+error.message);return;}try{await enter(data.user);}catch(err){await client.auth.signOut();note("#loginNotice",err.message);}});
    $("#logoutBtn").addEventListener("click",async()=>{await client.auth.signOut();location.reload();});
    $("#menuBtn").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
    $$(".nav-item").forEach(b=>b.addEventListener("click",()=>{
      const section=b.dataset.section;
      if(section==="overview")showOverview();
      else if(section==="media"||section==="navigation"||section==="settings"){
        show($("#overviewView"),false);show($("#contentView"),false);show($("#mediaView"),section==="media");show($("#navigationView"),section==="navigation");show($("#settingsView"),section==="settings");
        $("#pageHeading").textContent=section==="media"?"الملفات والصور":section==="settings"?"إعدادات وتصميم الموقع":"إدارة أقسام القائمة";
        $$(".nav-item").forEach(x=>x.classList.toggle("active",x===b));
        if(section==="navigation")loadNavigation().catch(err=>note("#navNotice",err.message));
        if(section==="settings")loadSiteSettings().catch(err=>note("#settingsNotice","تعذر تحميل الإعدادات: "+err.message));
      }else setSection(section);
      $("#sidebar").classList.remove("open");
    }));
    $("#quickAdd").addEventListener("click",()=>openEditor());$("#addItemBtn").addEventListener("click",()=>openEditor());
    $("#closeEditor").addEventListener("click",closeEditor);$("#cancelEditor").addEventListener("click",closeEditor);
    $("#contentForm").addEventListener("submit",saveItem);$("#itemSection").addEventListener("change",updateEditorLabels);$("#contentSearch").addEventListener("input",renderRows);$("#statusFilter").addEventListener("change",renderRows);
    $("#contentRows").addEventListener("click",e=>{const edit=e.target.closest("[data-edit]"),del=e.target.closest("[data-delete]");if(edit)openEditor(allRecords.find(x=>x.id===edit.dataset.edit));if(del)deleteItem(del.dataset.delete);});
    $("#mediaFile").addEventListener("change",e=>uploadFile(e.target.files[0]));
    $("#siteSettingsForm").addEventListener("submit",saveSiteSettings);
    $("#itemBodyEditor").addEventListener("input",syncRichEditor);
    $(".rich-toolbar").addEventListener("mousedown",e=>{if(e.target.closest("button"))e.preventDefault();});
    $(".rich-toolbar").addEventListener("click",e=>{const command=e.target.closest("[data-rich-command]"),color=e.target.closest("[data-rich-color]");if(command)runRichCommand(command.dataset.richCommand);if(color)runRichCommand("foreColor",color.dataset.richColor);});
    $("#navigationForm").addEventListener("submit",saveNavigationItem);
    $("#resetNavBtn").addEventListener("click",resetNavigationForm);
    $("#navigationRows").addEventListener("click",e=>{const edit=e.target.closest("[data-nav-edit]"),del=e.target.closest("[data-nav-delete]");if(edit)editNavigationItem(edit.dataset.navEdit);if(del)deleteNavigationItem(del.dataset.navDelete);});
    const {data:{session}}=await client.auth.getSession();if(session){try{await enter(session.user);}catch(err){await client.auth.signOut();note("#loginNotice",err.message);}}
  }
  document.addEventListener("DOMContentLoaded",init);
})();