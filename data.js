const FM={"app-lughati-saghira.html": "8-app-lughati-saghira.html", "g1-madrasati-sheets.pdf": "9-g1-madrasati-sheets.pdf", "g1-quiz-3pages.pdf": "10-g1-quiz-3pages.pdf", "g2-imla-w15.pdf": "11-g2-imla-w15.pdf", "g2-imla-w16.pdf": "12-g2-imla-w16.pdf", "g2-math-training-p2.pdf": "13-g2-math-training-p2.pdf", "g2-math-tarh-tajmi3.pdf": "22-g2-math-tarh-tajmi3.pdf", "g2-selftrain-p2.pdf": "14-g2-selftrain-p2.pdf", "g2-taqweem4.html": "15-g2-taqweem4.html", "m1-math-sheets-a.pdf": "16-m1-math-sheets-a.pdf", "m1-math-sheets-q.pdf": "17-m1-math-sheets-q.pdf", "m1-sci-sheets-a.pdf": "18-m1-sci-sheets-a.pdf", "m1-sci-sheets-q.pdf": "19-m1-sci-sheets-q.pdf", "g1-video-madrasati.mp4": "1-g1-video-madrasati.mp4", "g2-video-lughati-review-p2.mp4": "2-g2-video-lughati-review-p2.mp4", "g2-video-who-am-i.mp4": "3-g2-video-who-am-i.mp4", "g2-video-taqweem4.mp4": "4-g2-video-taqweem4.mp4", "g2-video-lughati-worksheets-3-6.mp4": "5-g2-video-lughati-worksheets-3-6.mp4", "g2-video-math-review-p2.mp4": "6-g2-video-math-review-p2.mp4", "m1-video-science-explain.mp4": "7-m1-video-science-explain.mp4", "book-1-16-science-grade1-term1-worksheets.html": "8-book-1-16-science-grade1-term1-worksheets.html", "book-1-lughati-grade1-term1-quiz.html": "9-book-1-lughati-grade1-term1-quiz.html", "book-1-lughati-grade2-term2.html": "10-book-1-lughati-grade2-term2.html", "book-1-lughati-grade4-term1.html": "11-book-1-lughati-grade4-term1.html", "book-1-lughati-grade6-term1-full.html": "12-book-1-lughati-grade6-term1-full.html", "book-1-math-grade2-term2.html": "13-book-1-math-grade2-term2.html", "book-1-math-grade7-term1.html": "14-book-1-math-grade7-term1.html", "book-10-lughati-grade1-letters-game.html": "15-book-10-lughati-grade1-letters-game.html", "book-2-5-lughati-grade2-term1-worksheets-3-6.html": "16-book-2-5-lughati-grade2-term1-worksheets-3-6.html", "book-2-math-grade7-term1-worksheets.html": "17-book-2-math-grade7-term1-worksheets.html", "book-3-lughati-grade1-writing-booklet-fatha.html": "18-book-3-lughati-grade1-writing-booklet-fatha.html", "book-4-1-lughati-grade2-term1.html": "19-book-4-1-lughati-grade2-term1.html"};const P=f=>"files/"+(FM[f]||f);
const VID={"1ypAiuEHGtQCoLq0gBBt0wc8CnGYfkYAR": "g1-video-madrasati.mp4", "1b7Igxi6AktrATcjc7YwTCptLt0U9SscM": "g2-video-lughati-review-p2.mp4", "1yv2KqNl6bq3kG-6JpvHle1oKKblMsl6e": "g2-video-who-am-i.mp4", "17F0Y_vOkf6f35rPNo7qSijjGKqubK04V": "g2-video-taqweem4.mp4", "1l3KsHFgz_sCVlMFRD2pwyVWk-AXJ835S": "g2-video-lughati-worksheets-3-6.mp4", "1xO9G5tMvjlFqigQbq3y786hQ_yDLzUqr": "g2-video-math-review-p2.mp4", "1jMU5eWiosJgRudIC2w6yLyHHtJ5GOYAg": "m1-video-science-explain.mp4"};
/* محتوى المنصة: المرحلة > الصف > المادة > القسم. لإضافة ملف أضف سطرا {t:"العنوان",u:"الرابط",ty:"النوع"} في القسم المناسب */
const B=f=>P("book-"+f);
const V=id=>"player.html?f="+encodeURIComponent(P(VID[id]))+"&v=1";
const MUSHAF="https://m3m87a-cmyk.github.io/mushaf/";
const GAME_LS={t:"لغتي الصغيرة - ألعاب القراءة والإملاء",u:P("app-lughati-saghira.html"),ty:"لعبة"};
window.DATA={
sections:[
 {k:"books",n:"الكتب المدرسية",i:"book",c:"#1d5fa8"},
 {k:"sheets",n:"أوراق العمل",i:"sheet",c:"#c2570c"},
 {k:"videos",n:"الفيديوهات",i:"video",c:"#c0272d"},
 {k:"inter",n:"الدروس التفاعلية",i:"spark",c:"#0e7c66"},
 {k:"games",n:"الألعاب",i:"game",c:"#d4881a"}],
stages:[{k:"p",n:"المرحلة الابتدائية"},{k:"m",n:"المرحلة المتوسطة"}],
grades:[
 {id:"g1",st:"p",n:"الصف الأول الابتدائي",c:"#0e7c66",subjects:[
  {n:"لغتي",i:"read",items:{books:[{t:"كتاب لغتي التفاعلي - الفصل الأول",u:"https://m3m87a-cmyk.github.io/books/1-lughati-grade1-term1-full.html",ty:"كتاب تفاعلي"}],
   sheets:[{t:"أوراق عمل لغتي - وحدة مدرستي",u:P("g1-madrasati-sheets.pdf"),ty:"PDF"},{t:"اختبار قصير لغتي - ثلاث صفحات",u:P("g1-quiz-3pages.pdf"),ty:"PDF"}],
   videos:[{t:"فيديو لغتي - وحدة مدرستي (ص ف س ق ت ح)",u:V("1ypAiuEHGtQCoLq0gBBt0wc8CnGYfkYAR"),ty:"فيديو"}],
   explain:[],
   inter:[{t:"ملزمة تفاعلية - التطبيقات الكتابية - حركة الفتح",u:B("3-lughati-grade1-writing-booklet-fatha.html"),ty:"تفاعلي"},{t:"اختبار قصير تفاعلي - الفصل الأول",u:B("1-lughati-grade1-term1-quiz.html"),ty:"تفاعلي"}],
   games:[{t:"رحلة الحروف - وحدة مدرستي",u:B("10-lughati-grade1-letters-game.html"),ty:"لعبة"},GAME_LS]}},
  {n:"الرياضيات",i:"math",items:{books:[{t:"كتاب الرياضيات التفاعلي - الفصل الأول (كامل)",u:"https://m3m87a-cmyk.github.io/books/1-math-grade1-term1-full.html",ty:"كتاب تفاعلي"}],
   sheets:[{t:"تدريبات رياضيات أول ابتدائي - الفترة الثانية",u:"files/21-g1-math-practice-p2.pdf",ty:"PDF",tm:1}],
   videos:[],explain:[],inter:[],games:[]}}]},
 {id:"g2",st:"p",n:"الصف الثاني الابتدائي",c:"#1d6fa5",subjects:[
  {n:"لغتي",i:"read",items:{
   books:[{t:"كتاب لغتي التفاعلي - الفترة الأولى",u:B("4-1-lughati-grade2-term1.html"),ty:"كتاب تفاعلي"},{t:"كتاب لغتي التفاعلي - الفترة الثانية",u:B("1-lughati-grade2-term2.html"),ty:"كتاب تفاعلي"},{t:"كتاب لغتي التفاعلي - الفصل الأول (كامل)",u:"https://m3m87a-cmyk.github.io/books/1-lughati-grade2-term1-full.html",ty:"كتاب تفاعلي"}],
   sheets:[{t:"أوراق التدريب الذاتي - الفترة الثانية",u:P("g2-selftrain-p2.pdf"),ty:"PDF"},{t:"إملاء الأسبوع 16",u:P("g2-imla-w16.pdf"),ty:"PDF"},{t:"إملاء الأسبوع 15",u:P("g2-imla-w15.pdf"),ty:"PDF"}],
   videos:[{t:"مراجعة لغتي - الفترة الثانية",u:V("1b7Igxi6AktrATcjc7YwTCptLt0U9SscM"),ty:"فيديو"},{t:"فيديو درس من أنا",u:V("1yv2KqNl6bq3kG-6JpvHle1oKKblMsl6e"),ty:"فيديو"},{t:"فيديو التقويم التجميعي 4",u:V("17F0Y_vOkf6f35rPNo7qSijjGKqubK04V"),ty:"فيديو"}],
   explain:[{t:"شرح أوراق عمل لغتي (3 إلى 6)",u:V("1l3KsHFgz_sCVlMFRD2pwyVWk-AXJ835S"),ty:"فيديو شرح"}],
   inter:[{t:"درس تفاعلي - التقويم التجميعي 4",u:P("g2-taqweem4.html"),ty:"تفاعلي"},{t:"أوراق عمل تفاعلية (3 إلى 6) - الفترة الأولى",u:B("2-5-lughati-grade2-term1-worksheets-3-6.html"),ty:"تفاعلي"}],
   games:[GAME_LS]}},
  {n:"الرياضيات",i:"math",items:{
   books:[{t:"كتاب الرياضيات التفاعلي - الفترة الثانية",u:B("1-math-grade2-term2.html"),ty:"كتاب تفاعلي"}],
   sheets:[{t:"تدريبات الرياضيات - الفترة الثانية",u:P("g2-math-training-p2.pdf"),ty:"PDF"},{t:"الطرح بإعادة التجميع صـ (142 : 143) صف 2 ف 1 ط 2026",u:P("g2-math-tarh-tajmi3.pdf"),ty:"PDF"}],
   videos:[{t:"فيديو - الطرح بإعادة التجميع رياضيات ثاني",u:"player.html?y=Gt9_xRlApvc&v=1",yt:"https://youtu.be/Gt9_xRlApvc",ty:"فيديو",tm:1},{t:"فيديو مراجعة الرياضيات - الفترة الثانية",u:V("1xO9G5tMvjlFqigQbq3y786hQ_yDLzUqr"),ty:"فيديو"}],
   explain:[],inter:[{t:"درس تفاعلي - الطرح بإعادة التجميع رياضيات ثاني",u:P("20-g2-math-regroup-lesson.html"),ty:"تفاعلي",tm:1}],games:[]}}]},
 {id:"g3",st:"p",n:"الصف الثالث الابتدائي",c:"#2f8f3a",subjects:[{n:"لغتي",i:"read",items:{books:[{t:"كتاب لغتي التفاعلي - الفصل الأول (كامل)",u:"https://m3m87a-cmyk.github.io/books/1-lughati-grade3-term1-full.html",ty:"كتاب تفاعلي"}],sheets:[],videos:[],explain:[],inter:[],games:[]}}]},
 {id:"g4",st:"p",n:"الصف الرابع الابتدائي",c:"#8a5a12",subjects:[
  {n:"لغتي",i:"read",items:{books:[{t:"كتاب لغتي التفاعلي - الفترة الأولى",u:B("1-lughati-grade4-term1.html"),ty:"كتاب تفاعلي"}],sheets:[],videos:[],explain:[],inter:[],games:[]}},
  {n:"الرياضيات",i:"math",items:{books:[],sheets:[{t:"اختبار الرياضيات صف رابع الفصل الأول الفترة الأولى طبعة 2026",u:P("g4-math-exam-t1-questions.pdf"),ty:"PDF"},{t:"إجابات اختبار الرياضيات الفصل الأول الفترة الثانية طبعة 2026",u:P("g4-math-exam-t1-answers.pdf"),ty:"PDF"}],videos:[],explain:[],inter:[],games:[]}}]},
 {id:"g5",st:"p",n:"الصف الخامس الابتدائي",c:"#c2570c",subjects:[]},
 {id:"g6",st:"p",n:"الصف السادس الابتدائي",c:"#7a3f98",subjects:[
  {n:"لغتي",i:"read",items:{books:[{t:"الكتاب كاملا - الفصل الأول",u:B("1-lughati-grade6-term1-full.html"),ty:"كتاب تفاعلي"},{t:"الجزء الأول (ص 12 إلى 64)",u:B("1-lughati-grade6-term1-full.html"),ty:"كتاب تفاعلي"},{t:"الجزء الثاني (ص 65 إلى 121)",u:B("1-lughati-grade6-term1-full.html"),ty:"كتاب تفاعلي"},{t:"الجزء الثالث (ص 122 إلى 164)",u:B("1-lughati-grade6-term1-full.html"),ty:"كتاب تفاعلي"}],sheets:[],videos:[],explain:[],inter:[],games:[]}}]},
 {id:"m1",st:"m",n:"الصف الأول المتوسط",c:"#b23a48",subjects:[
  {n:"الرياضيات",i:"math",items:{
   books:[{t:"كتاب الرياضيات التفاعلي (ص 94 إلى 137)",u:B("1-math-grade7-term1.html"),ty:"كتاب تفاعلي"}],
   sheets:[{t:"عشر أوراق عمل - نسخة الأسئلة",u:P("m1-math-sheets-q.pdf"),ty:"PDF"},{t:"عشر أوراق عمل - نموذج الإجابة",u:P("m1-math-sheets-a.pdf"),ty:"PDF"}],
   videos:[],explain:[],
   inter:[{t:"أوراق العمل التفاعلية - عشر أوراق",u:B("2-math-grade7-term1-worksheets.html"),ty:"تفاعلي"}],games:[]}},
  {n:"العلوم",i:"sci",items:{books:[],
   sheets:[{t:"أوراق عمل علوم - الأسئلة",u:P("m1-sci-sheets-q.pdf"),ty:"PDF"},{t:"أوراق عمل علوم - الإجابات",u:P("m1-sci-sheets-a.pdf"),ty:"PDF"}],
   videos:[],explain:[{t:"شرح علوم (ص 78 إلى 129)",u:V("1jMU5eWiosJgRudIC2w6yLyHHtJ5GOYAg"),ty:"فيديو شرح"}],inter:[],games:[]}}]},
 {id:"m2",st:"m",n:"الصف الثاني المتوسط",c:"#a0306a",subjects:[]},
 {id:"m3",st:"m",n:"الصف الثالث المتوسط",c:"#3a4aa8",subjects:[]}
],
games:[
 {t:"رحلة الحروف",d:"لعبة لغتي - الصف الأول",u:B("10-lughati-grade1-letters-game.html"),i:"game",c:"#d4881a"},
 {t:"لغتي الصغيرة",d:"ألعاب القراءة والإملاء للصغار",u:P("app-lughati-saghira.html"),i:"abc",c:"#0e7c66"},
 {t:"مصحف المدينة التفاعلي",d:"للتلاوة والحفظ",u:MUSHAF,i:"quran",c:"#1d5fa8",r:"app/mushaf"}],
apps:[
 {t:"مصحف المدينة التفاعلي",d:"المصحف بتلاوة وتفسير وفواصل",u:MUSHAF,i:"quran",c:"#1d5fa8",r:"app/mushaf"},
 {t:"حصصي",d:"تطبيق إدارة الدروس الخصوصية",u:"https://hisasi.web.app",i:"cal",c:"#c2570c",r:"app/hisasi"}
],
appPages:{
 mushaf:{t:"مصحف المدينة التفاعلي",btn:"تطبيق مصحف المدينة",c:"#1d5fa8",desc:"المصحف بتلاوة وتفسير وفواصل، مجاني لوجه الله. شاهد الفيديو الذي يشرح التطبيق ثم افتحه.",vid:"WLI0nhypTUE",yt:"https://youtube.com/shorts/WLI0nhypTUE",url:MUSHAF,live:{u:"https://m3m87a-cmyk.github.io/mushaf/sw.js",re:"mushaf-madinah-(v\\d+)"}},
 hisasi:{t:"حصصي",btn:"تطبيق حصصي",c:"#c2570c",desc:"تطبيق لإدارة الدروس الخصوصية: متابعة الطلاب والحصص والمستحقات في مكان واحد. شاهد الفيديو الذي يشرح مميزاته ثم افتح التطبيق.",vid:"KecLJWRhtoM",yt:"https://youtube.com/shorts/KecLJWRhtoM",url:"https://hisasi.web.app"}},
extra:[]
};
/* دمج الشروحات في الفيديوهات (قرار 7 ديسمبر): لا يوجد قسم شروحات */
window.DATA.grades.forEach(g=>g.subjects.forEach(s=>{const ex=s.items.explain||[];if(ex.length){s.items.videos=s.items.videos||[];ex.forEach((it,j)=>{it.old="explain-"+j;s.items.videos.push(it)})}delete s.items.explain}));

/* فيديوهات القناة */
(function(){const D=window.DATA||DATA;
 const rep=(gid,sub,old,id)=>{const s=D.grades.find(x=>x.id==gid).subjects.find(x=>x.n==sub);const it=s.items.videos.find(x=>x.u.includes(old));if(it){it.u="player.html?y="+id+"&v=1";it.yt="https://youtu.be/"+id}};
 rep("g1","لغتي","1-g1-video-madrasati","Xrw4lx3NAyU");rep("m1","العلوم","7-m1-video-science-explain","HZd3AaBxy3A");})();
