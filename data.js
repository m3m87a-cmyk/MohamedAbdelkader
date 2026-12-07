/* محتوى المنصة: المرحلة > الصف > المادة > القسم. لإضافة ملف أضف سطرا {t:"العنوان",u:"الرابط",ty:"النوع"} في القسم المناسب */
const B=f=>"https://m3m87a-cmyk.github.io/books/"+f;
const FM={"app-lughati-saghira.html": "8-app-lughati-saghira.html", "g1-madrasati-sheets.pdf": "9-g1-madrasati-sheets.pdf", "g1-quiz-3pages.pdf": "10-g1-quiz-3pages.pdf", "g2-imla-w15.pdf": "11-g2-imla-w15.pdf", "g2-imla-w16.pdf": "12-g2-imla-w16.pdf", "g2-math-training-p2.pdf": "13-g2-math-training-p2.pdf", "g2-selftrain-p2.pdf": "14-g2-selftrain-p2.pdf", "g2-taqweem4.html": "15-g2-taqweem4.html", "m1-math-sheets-a.pdf": "16-m1-math-sheets-a.pdf", "m1-math-sheets-q.pdf": "17-m1-math-sheets-q.pdf", "m1-sci-sheets-a.pdf": "18-m1-sci-sheets-a.pdf", "m1-sci-sheets-q.pdf": "19-m1-sci-sheets-q.pdf"};const P=f=>"files/"+(FM[f]||f);
const V=id=>"https://drive.google.com/file/d/"+id+"/view";
const F=id=>"https://drive.google.com/drive/folders/"+id;
const MUSHAF="https://m3m87a-cmyk.github.io/mushaf/";
const GAME_LS={t:"لغتي الصغيرة - ألعاب القراءة والإملاء",u:P("app-lughati-saghira.html"),ty:"لعبة"};
window.DATA={
sections:[
 {k:"books",n:"الكتب المدرسية",i:"book",c:"#1d5fa8"},
 {k:"sheets",n:"أوراق العمل",i:"sheet",c:"#c2570c"},
 {k:"videos",n:"الفيديوهات",i:"video",c:"#c0272d"},
 {k:"explain",n:"الشروحات",i:"cap",c:"#7a3f98"},
 {k:"inter",n:"الدروس التفاعلية",i:"spark",c:"#0e7c66"},
 {k:"games",n:"الألعاب",i:"game",c:"#d4881a"}],
stages:[{k:"p",n:"المرحلة الابتدائية"},{k:"m",n:"المرحلة المتوسطة"}],
grades:[
 {id:"g1",st:"p",n:"الصف الأول الابتدائي",c:"#0e7c66",subjects:[
  {n:"لغتي",i:"read",items:{books:[],
   sheets:[{t:"أوراق عمل لغتي - وحدة مدرستي",u:P("g1-madrasati-sheets.pdf"),ty:"PDF"},{t:"اختبار قصير لغتي - ثلاث صفحات",u:P("g1-quiz-3pages.pdf"),ty:"PDF"}],
   videos:[{t:"فيديو لغتي - وحدة مدرستي (ص ف س ق ت ح)",u:V("1ypAiuEHGtQCoLq0gBBt0wc8CnGYfkYAR"),ty:"فيديو"}],
   explain:[],
   inter:[{t:"ملزمة تفاعلية - التطبيقات الكتابية - حركة الفتح",u:B("3-lughati-grade1-writing-booklet-fatha.html"),ty:"تفاعلي"},{t:"اختبار قصير تفاعلي - الفصل الأول",u:B("1-lughati-grade1-term1-quiz.html"),ty:"تفاعلي"}],
   games:[{t:"رحلة الحروف - وحدة مدرستي",u:B("10-lughati-grade1-letters-game.html"),ty:"لعبة"},GAME_LS]}},
  {n:"العلوم",i:"sci",items:{books:[],sheets:[],videos:[],explain:[],inter:[{t:"أوراق عمل علوم - الفصل الأول",u:B("1-16-science-grade1-term1-worksheets.html"),ty:"تفاعلي"}],games:[]}}]},
 {id:"g2",st:"p",n:"الصف الثاني الابتدائي",c:"#1d6fa5",subjects:[
  {n:"لغتي",i:"read",items:{
   books:[{t:"كتاب لغتي التفاعلي - الفترة الأولى",u:B("4-1-lughati-grade2-term1.html"),ty:"كتاب تفاعلي"},{t:"كتاب لغتي التفاعلي - الفترة الثانية",u:B("1-lughati-grade2-term2.html"),ty:"كتاب تفاعلي"}],
   sheets:[{t:"أوراق التدريب الذاتي - الفترة الثانية",u:P("g2-selftrain-p2.pdf"),ty:"PDF"},{t:"إملاء الأسبوع 16",u:P("g2-imla-w16.pdf"),ty:"PDF"},{t:"إملاء الأسبوع 15",u:P("g2-imla-w15.pdf"),ty:"PDF"},{t:"كل أوراق الإملاء (مجلد)",u:F("1_WDYs1GEzczXXYT3ai3ZMB0YJC1KJWad"),ty:"مجلد"}],
   videos:[{t:"مراجعة لغتي - الفترة الثانية",u:V("1b7Igxi6AktrATcjc7YwTCptLt0U9SscM"),ty:"فيديو"},{t:"فيديو درس من أنا",u:V("1yv2KqNl6bq3kG-6JpvHle1oKKblMsl6e"),ty:"فيديو"},{t:"فيديو التقويم التجميعي 4",u:V("17F0Y_vOkf6f35rPNo7qSijjGKqubK04V"),ty:"فيديو"}],
   explain:[{t:"شرح أوراق عمل لغتي (3 إلى 6)",u:V("1l3KsHFgz_sCVlMFRD2pwyVWk-AXJ835S"),ty:"فيديو شرح"}],
   inter:[{t:"درس تفاعلي - التقويم التجميعي 4",u:P("g2-taqweem4.html"),ty:"تفاعلي"},{t:"أوراق عمل تفاعلية (3 إلى 6) - الفترة الأولى",u:B("2-5-lughati-grade2-term1-worksheets-3-6.html"),ty:"تفاعلي"}],
   games:[GAME_LS]}},
  {n:"الرياضيات",i:"math",items:{
   books:[{t:"كتاب الرياضيات التفاعلي - الفترة الثانية",u:B("1-math-grade2-term2.html"),ty:"كتاب تفاعلي"}],
   sheets:[{t:"تدريبات الرياضيات - الفترة الثانية",u:P("g2-math-training-p2.pdf"),ty:"PDF"}],
   videos:[{t:"فيديو مراجعة الرياضيات - الفترة الثانية",u:V("1xO9G5tMvjlFqigQbq3y786hQ_yDLzUqr"),ty:"فيديو"}],
   explain:[],inter:[],games:[]}}]},
 {id:"g3",st:"p",n:"الصف الثالث الابتدائي",c:"#2f8f3a",subjects:[]},
 {id:"g4",st:"p",n:"الصف الرابع الابتدائي",c:"#8a5a12",subjects:[
  {n:"لغتي",i:"read",items:{books:[{t:"كتاب لغتي التفاعلي - الفترة الأولى",u:B("1-lughati-grade4-term1.html"),ty:"كتاب تفاعلي"}],sheets:[],videos:[],explain:[],inter:[],games:[]}}]},
 {id:"g5",st:"p",n:"الصف الخامس الابتدائي",c:"#c2570c",subjects:[]},
 {id:"g6",st:"p",n:"الصف السادس الابتدائي",c:"#7a3f98",subjects:[
  {n:"لغتي",i:"read",items:{books:[{t:"الكتاب كاملا - الفصل الأول",u:B("1-lughati-grade6-term1-full.html"),ty:"كتاب تفاعلي"},{t:"الجزء الأول (ص 12 إلى 64)",u:B("12-lughati-grade6-term1-part1.html"),ty:"كتاب تفاعلي"},{t:"الجزء الثاني (ص 65 إلى 121)",u:B("14-lughati-grade6-term1-part2.html"),ty:"كتاب تفاعلي"},{t:"الجزء الثالث (ص 122 إلى 164)",u:B("11-lughati-grade6-term1-part3.html"),ty:"كتاب تفاعلي"}],sheets:[],videos:[],explain:[],inter:[],games:[]}}]},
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
 {t:"مصحف المدينة التفاعلي",d:"للتلاوة والحفظ",u:MUSHAF,i:"quran",c:"#1d5fa8"}],
apps:[
 {t:"مصحف المدينة التفاعلي",d:"المصحف بتلاوة وتفسير وفواصل",u:MUSHAF,i:"quran",c:"#1d5fa8"},
 {t:"حصصي",d:"تطبيق إدارة الدروس الخصوصية",u:"https://hisasi.web.app",i:"cal",c:"#c2570c"},
 {t:"ملفات الفصل",d:"مجلد العرض في الفصل",u:F("1E10RGPV3LXDBP8cTC2Kkk_Gnz1GRxqo0"),i:"folder",c:"#7a3f98"}],
extra:[]
};
