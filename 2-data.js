const V=id=>"https://drive.google.com/file/d/"+id+"/view";
const D=id=>"https://drive.google.com/uc?export=download&id="+id;
const F=id=>"https://drive.google.com/drive/folders/"+id;
window.DATA={
sections:[
 {k:"books",n:"الكتب المدرسية",i:"book"},
 {k:"sheets",n:"أوراق العمل",i:"sheet"},
 {k:"videos",n:"الفيديوهات",i:"video"},
 {k:"explain",n:"الشروحات",i:"cap"},
 {k:"inter",n:"الدروس التفاعلية",i:"spark"}],
grades:[
 {id:"g1",st:"p",n:"الصف الأول الابتدائي",c:"#0e7c66",subjects:[
  {n:"لغتي",i:"read",items:{
   books:[],
   sheets:[{t:"أوراق عمل لغتي - وحدة مدرستي",u:V("1vIa-5PjbLwh0_GgePgwAzn5G_5HDi9XH"),ty:"PDF"},{t:"اختبار قصير لغتي - ثلاث صفحات",u:V("1vu0OtTcMsFb9ks5l-Xe8TRjKI6VYhQUV"),ty:"PDF"}],
   videos:[{t:"فيديو لغتي - وحدة مدرستي (ص ف س ق ت ح)",u:V("1ypAiuEHGtQCoLq0gBBt0wc8CnGYfkYAR"),ty:"فيديو"}],
   explain:[],
   inter:[{t:"لعبة تفاعلية - رحلة الحروف - وحدة مدرستي",u:D("1BY9n5uTOZ_zhv9mf2tEk5BHklyChY2Px"),ty:"تفاعلي"},{t:"ملزمة تفاعلية - التطبيقات الكتابية - حركة الفتح",u:D("1L2sk_pJrTBVF6x57ed73OJEVva-UG-uJ"),ty:"تفاعلي"},{t:"اختبار قصير تفاعلي - الفصل الأول",u:D("1-rlnWPe8WjI9LbnS2tq6FYJ__NBsm7fa"),ty:"تفاعلي"}]}}]},
 {id:"g2",st:"p",n:"الصف الثاني الابتدائي",c:"#1d6fa5",subjects:[
  {n:"لغتي",i:"read",items:{
   books:[{t:"كتاب لغتي التفاعلي - الفترة الأولى",u:D("1yxIl_5JAKT3c6btxRZ-fTHWE1x82QAum"),ty:"كتاب تفاعلي"},{t:"كتاب لغتي التفاعلي - الفترة الثانية",u:D("1RGvtcsJ5zCgxWZ-FLXB6RVVcvukEAx48"),ty:"كتاب تفاعلي"}],
   sheets:[{t:"أوراق التدريب الذاتي - الفترة الثانية",u:V("1xdT8t4WSu1OSX-RXsy7gY3lZPgANEXL7"),ty:"PDF"},{t:"تدريبات لغتي - الفترة الثانية",u:V("1ekhaYTyqZh8KVm-z7_L_zYw4K0Fgz-5M"),ty:"PDF"},{t:"إملاء الأسبوع 16",u:V("1nMXVieTFs5ANmH47FwiJcTp7zn5A2mPZ"),ty:"PDF"},{t:"إملاء الأسبوع 15",u:V("1v9qPWqEqqC8KK00BIx0hzaHPPDt2p-tl"),ty:"PDF"},{t:"كل أوراق الإملاء (مجلد)",u:F("1_WDYs1GEzczXXYT3ai3ZMB0YJC1KJWad"),ty:"مجلد"}],
   videos:[{t:"مراجعة لغتي - الفترة الثانية",u:V("1b7Igxi6AktrATcjc7YwTCptLt0U9SscM"),ty:"فيديو"},{t:"فيديو درس من أنا",u:V("1yv2KqNl6bq3kG-6JpvHle1oKKblMsl6e"),ty:"فيديو"},{t:"فيديو التقويم التجميعي 4",u:V("17F0Y_vOkf6f35rPNo7qSijjGKqubK04V"),ty:"فيديو"}],
   explain:[{t:"شرح أوراق عمل لغتي (3 إلى 6)",u:V("1l3KsHFgz_sCVlMFRD2pwyVWk-AXJ835S"),ty:"فيديو شرح"}],
   inter:[{t:"درس تفاعلي - التقويم التجميعي 4",u:D("1RP_MJ9_k0buzG9mS9ntLn3BW7e_6EeRS"),ty:"تفاعلي"}]}},
  {n:"الرياضيات",i:"math",items:{
   books:[{t:"كتاب الرياضيات التفاعلي - الفترة الثانية",u:D("1AHlMUYTckWJfLAXxNH8svBJ_bKGiBdMu"),ty:"كتاب تفاعلي"}],
   sheets:[{t:"تدريبات الرياضيات - الفترة الثانية",u:V("1Nlx5IwZTH_MVQM0wmV_JmDIyWw0Z-TvP"),ty:"PDF"}],
   videos:[{t:"فيديو مراجعة الرياضيات - الفترة الثانية",u:V("1xO9G5tMvjlFqigQbq3y786hQ_yDLzUqr"),ty:"فيديو"}],
   explain:[],inter:[]}}]},
 {id:"g3",st:"p",n:"الصف الثالث الابتدائي",c:"#2f8f3a",subjects:[]},
 {id:"g4",st:"p",n:"الصف الرابع الابتدائي",c:"#8a5a12",subjects:[
  {n:"لغتي",i:"read",items:{books:[{t:"كتاب لغتي التفاعلي - الفترة الأولى",u:D("1NrRP_8HaI19RjmGD4r3MAju2X4VVlQ_Q"),ty:"كتاب تفاعلي"}],sheets:[],videos:[],explain:[],inter:[]}}]},
 {id:"g5",st:"p",n:"الصف الخامس الابتدائي",c:"#c2570c",subjects:[]},
 {id:"g6",st:"p",n:"الصف السادس الابتدائي",c:"#7a3f98",subjects:[
  {n:"لغتي",i:"read",items:{books:[{t:"الكتاب كاملا - روابط الأجزاء",u:D("15Ugyoyb-oBHRQAaSRC6VZj-cdV1oPruj"),ty:"كتاب تفاعلي"},{t:"الجزء الأول (ص 12 إلى 64)",u:D("1oJhtBkgpmrQJoiNeproKeam5aKMxWfmn"),ty:"كتاب تفاعلي"},{t:"الجزء الثاني (ص 65 إلى 121)",u:D("1ZWvnmYMxS_K1g9dKnj8CUY-sIqTnbzwl"),ty:"كتاب تفاعلي"},{t:"الجزء الثالث (ص 122 إلى 164)",u:D("1R1xcVHFC1O1JfOPTXEkxdYsI17R4OSS-"),ty:"كتاب تفاعلي"}],sheets:[],videos:[],explain:[],inter:[]}}]},
 {id:"m1",st:"m",n:"الصف الأول المتوسط",c:"#b23a48",subjects:[
  {n:"الرياضيات",i:"math",items:{
   books:[{t:"كتاب الرياضيات التفاعلي (ص 94 إلى 137)",u:D("1zzXrwiv1ReF0eAvrFbNDKCDpVQ-hBHit"),ty:"كتاب تفاعلي"}],
   sheets:[{t:"عشر أوراق عمل - نسخة الأسئلة",u:V("1uY09NyhB_PubVmZ5Z5fXh_2Yi-ahWaDl"),ty:"PDF"},{t:"عشر أوراق عمل - نموذج الإجابة",u:V("1PRJekPeoTGkhUCac9gVActg1vw4JOgPm"),ty:"PDF"}],
   videos:[],explain:[],
   inter:[{t:"أوراق العمل التفاعلية - عشر أوراق",u:D("1YXIQ3P3EjXNwmpVcoLcbiftLIRtc8VqT"),ty:"تفاعلي"}]}},
  {n:"العلوم",i:"sci",items:{books:[],
   sheets:[{t:"أوراق عمل علوم - الأسئلة",u:V("1Q_5OHBowUojtvDRDyVhGExzz4MxU3TLE"),ty:"PDF"},{t:"أوراق عمل علوم - الإجابات",u:V("1XEXezhF6C9Vdw4rFomxrfip5Xk8-pjs4"),ty:"PDF"}],
   videos:[],explain:[{t:"شرح علوم (ص 78 إلى 129)",u:V("1jMU5eWiosJgRudIC2w6yLyHHtJ5GOYAg"),ty:"فيديو شرح"}],inter:[]}}]}
 ,{id:"m2",st:"m",n:"الصف الثاني المتوسط",c:"#a0306a",subjects:[]},
 {id:"m3",st:"m",n:"الصف الثالث المتوسط",c:"#3a4aa8",subjects:[]}
],
stages:[{k:"p",n:"المرحلة الابتدائية"},{k:"m",n:"المرحلة المتوسطة"}],
games:[
 {t:"لغتي الصغيرة",d:"تطبيق تعليمي للصغار",u:D("1oQVTaFPLplpFeVkRpfLqIzfS87Mlo7B9"),i:"abc"},
 {t:"رحلة الحروف",d:"لعبة تفاعلية - لغتي أول - وحدة مدرستي",u:D("1BY9n5uTOZ_zhv9mf2tEk5BHklyChY2Px"),i:"game"},
 {t:"مصحف المدينة التفاعلي",d:"للتلاوة والحفظ",u:"https://m3m87a-cmyk.github.io/mushaf/",i:"quran"}],
apps:[
 {t:"مصحف المدينة التفاعلي",d:"المصحف بتلاوة وتفسير وفواصل",u:"https://m3m87a-cmyk.github.io/mushaf/",i:"quran"},
 {t:"حصصي",d:"تطبيق إدارة الدروس الخصوصية",u:"https://hisasi.web.app",i:"cal"},
 {t:"لغتي الصغيرة",d:"تطبيق تعليمي للصغار",u:D("1oQVTaFPLplpFeVkRpfLqIzfS87Mlo7B9"),i:"abc"},
 {t:"ملفات الفصل",d:"مجلد العرض في الفصل",u:F("1E10RGPV3LXDBP8cTC2Kkk_Gnz1GRxqo0"),i:"folder"}]
};
