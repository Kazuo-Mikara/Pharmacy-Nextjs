-- =============================================================================
-- POSTGRESQL DATA MIGRATION SCRIPT FOR PHARMACY SYSTEM
-- =============================================================================
BEGIN;

-- -----------------------------------------------------------------------------
-- STEP 1: CREATE COMPLIANT SEED USER ACCOUNTS FOR RELATIONAL INTEGRITY
-- -----------------------------------------------------------------------------
-- The legacy cart table references unauthenticated users ('') and a user named 'sana'.
-- We provision valid User records with explicit string IDs to satisfy foreign keys.

INSERT INTO "user" ("id", "name", "email", "emailVerified", "role", "createdAt", "updatedAt", "deliveryStatus")
VALUES 
  ('usr_guest_fallback', 'Guest User', 'guest@pharmacy-system.local', true, 'USER', NOW(), NOW(), 'pending'),
  ('usr_sana', 'Sana', 'sana@pharmacy-system.local', true, 'USER', NOW(), NOW(), 'pending')
ON CONFLICT ("email") DO NOTHING;


-- -----------------------------------------------------------------------------
-- STEP 2: MIGRATE CATEGORIES
-- -----------------------------------------------------------------------------
-- Translates integer-based rows into the target "tbl_category" structure.

INSERT INTO "tbl_category" ("id", "categoryName")
VALUES
  ('cat_1', 'Analgesics And Anti-Inflammatory'),
  ('cat_2', 'Anti-infective'),
  ('cat_3', 'Cardiovascular System'),
  ('cat_4', 'Nervous System'),
  ('cat_5', 'Antidiabetics'),
  ('cat_6', 'Gastrointestinal System'),
  ('cat_7', 'Nutraceuticals And Supplements'),
  ('cat_8', 'Cream And Lotions'),
  ('cat_9', 'Other Ranges')
ON CONFLICT ("categoryName") DO NOTHING;


-- -----------------------------------------------------------------------------
-- STEP 3: MIGRATE MEDICINE SPECIFICATIONS
-- -----------------------------------------------------------------------------
-- Maps fields from legacy schemas into the single structural "medicine" table.

INSERT INTO "medicine" (
  "id", "brandName", "packingSize", "price", "bonus", 
  "expiryDate", "indication", "manufacturer", "country", "imageName", "quantity", "category"
) VALUES
  ('med_saniomez', 'Saniomez', '10’s x 10 Capsules', 7500, '10+2/30+4/50+14', 'Aug-24', 'Saniomez ကို အောက်ဖော်ပြပါ ကုသမှုများတွင် အသုံးပြုပါတယ်။', 'V. S. International Pvt. Ltd.', 'India', 'Medicine Category455.jpg', 9, 'Gastrointestinal System'),
  ('med_topiclav625', 'Topiclav-625', '2’s x 10 tablets', 13000, '10+2', '', 'TOPICLAV သည် ခံနိုင်ရည်ရှိသော သက်ရှိကြောင့် အောက်ပါဘက်တီးရီးယားပိုးမွှားများကို ကုသရန်အတွက် ညွှန်ပြထားသည်။ ', 'SPARSH BIO-TECH PVT.LTD', 'India', 'Medicine Category1.jpg', 88, 'Anti-infective'),
  ('med_caredropblister', 'Care Drop Blister', '2’s x 12 ', 5000, '10+1', 'Jan-25', 'ချောင်းဆိုးခြင်းနှင့် လည်ချောင်းနာခြင်းများအတွက်ကောင်းမွန်ပါတယ်။', 'Prince Supplico', 'India', 'Medicine Category213.jpg', 7, 'Other Ranges'),
  ('med_metvis500', 'Metvis-500', '10’s x 10 tablets', 7690, '10+2', 'Feb-25', 'အထူးသဖြင့် အဝလွန်လူနာများတွင် အမျိုးအစား 2 ဆီးချိုရောဂါကို ကုသခြင်း ၊ အစားအသောက် စီမံခြင်းနှင့် လေ့ကျင့်ခန်း တစ်ခုတည်း လုံလောက်သော glycemic ထိန်းချုပ်မှု မဖြစ်ပေါ်စေခြင်းတို့ကြောင့် ဖြစ်သည်။ အစားအသောက်ပျက်ကွက်ပြီးနောက် ပထမတန်းကုထုံးအဖြစ် metformin ဖြင့် ကုသသော အဝလွန်သောအမျိုးအစား 2 ဆီးချိုဝေဒနာရှင်များတွင် ဆီးချိုရောဂါနောက်ဆက်တွဲပြဿနာများ လျော့နည်းသွားကြောင်း ပြသခဲ့သည်။', 'V. S. International Pvt. Ltd.', 'India', 'Medicine Category805.jpg', 12, 'Antidiabetics'),
  ('med_topiclav375', 'Topiclav-375', '2’s x 10 tablets', 7500, '10+2', '', 'TOPICLAV သည် ခံနိုင်ရည်ရှိသော သက်ရှိကြောင့် အောက်ပါဘက်တီးရီးယားပိုးမွှားများကို ကုသရန်အတွက် ညွှန်ပြထားသည်။', 'SPARSH BIO-TECH PVT.LTD', 'India', 'Medicine Category82.jpg', 19, 'Anti-infective'),
  ('med_avistor20', 'Avistor-20', '3’s x 10 tablets', 5300, '10+1', '', 'Atorvastatin ကို ကိုလက်စထရော မြင့်မားခြင်းနှင့် triglyceride ပမာဏကို ကုသရန်အတွက် အသုံးပြုသည်။ ကိုလက်စထရောကို လျှော့ချရာတွင် atorvastatin ၏ ထိရောက်မှုသည် ဆေးပမာဏနှင့် ဆက်စပ်နေသည်၊ ဆိုလိုသည်မှာ ပမာဏများသော ပမာဏသည် ကိုလက်စထရောကို ပို၍ လျော့နည်းစေသည်။ သွေးတွင်း ကိုလက်စထရော တိုင်းတာမှုကို ကုသနေစဉ်အတွင်း ပုံမှန်ကြားကာလတွင် လုပ်ဆောင်ပြီး ဆေးပမာဏများကို ချိန်ညှိနိုင်ပါသည်။', 'V. S. International Pvt. Ltd', ' India', 'Medicine Category598.jpg', 12, 'Cardiovascular System'),
  ('med_tevlart40', 'Tevlart-40', '3’s x 10 tablets', 9250, '10+1', '', 'သွေးတိုးရောဂါ- အရွယ်ရောက်ပြီးသူများတွင် မရှိမဖြစ်လိုအပ်သော သွေးတိုးရောဂါကို ကုသခြင်း။ နှလုံးသွေးကြောဆိုင်ရာကာကွယ်ခြင်း- အရွယ်ရောက်ပြီးသူများတွင် နှလုံးသွေးကြောဆိုင်ရာရောဂါဖြစ်နိုင်ချေကို လျှော့ချပေးခြင်း- (၁) atherothrombotic နှလုံးသွေးကြောဆိုင်ရာရောဂါ (နှလုံးသွေးကြောကျဉ်းရောဂါ၊ လေဖြတ်ခြင်း သို့မဟုတ် အနားသတ်သွေးကြောဆိုင်ရာရောဂါ) သို့မဟုတ် (ii) မှတ်တမ်းတင်ထားသော ပစ်မှတ်ကိုယ်တွင်းအင်္ဂါများ ပျက်စီးခြင်းနှင့် အမျိုးအစား ၂ ဆီးချိုရောဂါ။', ' V. S. International Pvt. Ltd.', 'India', 'Medicine Category932.jpg', 12, 'Cardiovascular System'),
  ('med_winmyco', 'Winmyco', '10 g tube', 4500, '', '', 'အသေးစားဒဏ်ရာများနှင့် မီးလောင်ဒဏ်ရာများကို ကုသရန်အသုံးပြုပါတယ်', 'WINWA MEDICAL SDN. BHD', ' Malaysia', 'Medicine Category853.jpg', 24, 'Cream And Lotions'),
  ('med_vitavits', 'Vitavits', '30 chewable tablets per bottle', 11500, '', '', 'VITAVITS နေ့စဉ် Multivitamin Lysine ကို ကျန်းမာရေး ဖြည့်စွက်စာအဖြစ် အသုံးပြုသည်။', 'WINWA MEDICAL SDN. BHD', 'Malaysia', 'Medicine Category187.jpg', 6, 'Nutraceuticals And Supplements'),
  ('med_amimol', 'Amimol', '100ml per bottle', 5900, '10+1', 'Dec-24', 'MIMOL ကို ပြင်းထန်သောကူးစက်ရောဂါများ၊ ယိုယွင်းလာသောရောဂါများ၊ endocrine ကမောက်ကမဖြစ်မှု၊ ခွဲစိတ်မှုလုပ်ထုံးလုပ်နည်းများ၊ ဒဏ်ရာများ၊ မီးလောင်ဒဏ်ရာများ၊ သက်ကြီးရွယ်အိုများ၊ ထုံထုံ၊ riboflavinosis သို့မဟုတ် pellagra ကဲ့သို့သော ဗီတာမင်နှင့် အမိုင်နိုအက်ဆစ်များ ချို့တဲ့မှုနှင့်ဆက်စပ်နေသော အခြေအနေများကို ကုသရာတွင် MIMOL ကို ဖြည့်စွက်စာအဖြစ် အသုံးပြုသည်။', 'V. S. International Pvt. Ltd', 'India', 'Medicine Category732.jpg', 9, 'Nutraceuticals And Supplements'),
  ('med_merron25', 'Merron 25 Cinnarizine', '5’s x 10 tablets', 7950, '10+1', '', 'Supporting therapy for symptom of vertigo, dizziness, tinnitus, nystagmus, vomiting.', 'PT. Mersifarma TM Sukabumi', 'Indonesia', 'Medicine Category967.jpg', 54, 'Nervous System'),
  ('med_kaipar250', 'Kaipar-250', '2’s x 5 Suppositories', 4200, '10+2', 'Jan-25', ' Kaipar ကို ခေါင်းကိုက်ခြင်း၊ သွားကိုက်ခြင်း၊ dysmenorrheal နှင့် musculoskeletal pain အတွက် အကိုက်အခဲပျောက်ဆေးအဖြစ် ဖော်ပြသည်။ ၎င်းကို သာမန်အအေးမိခြင်းနှင့် ဗိုင်းရပ်စ်ပိုးကူးစက်ခြင်းကဲ့သို့သော မသက်မသာဖြစ်ပြီး အဖျားများနှင့်အတူပါရှိသော အခြေအနေများတွင် အကိုက်အခဲပျောက်ဆေးနှင့် ပိုးသတ်ဆေးအဖြစ်လည်း ညွှန်ပြထားသည်။', 'Risefarma Global Pte. Ltd', 'Singapore', 'Medicine Category904.jpg', 17, 'Analgesics And Anti-Inflammatory'),
  ('med_avistar10', 'Avistar-10 ', ' 3’s x 10 tablets', 4000, '10+1', '', 'Atorvastatin ကို ကိုလက်စထရော မြင့်မားခြင်းနှင့် triglyceride ပမာဏကို ကုသရန်အတွက် အသုံးပြုသည်။ ကိုလက်စထရောကို လျှော့ချရာတွင် atorvastatin ၏ ထိရောက်မှုသည် ဆေးပမာဏနှင့် ဆက်စပ်နေသည်၊ ဆိုလိုသည်မှာ ပမာဏများသော ပမာဏသည် ကိုလက်စထရောကို ပို၍ လျော့နည်းစေသည်။ သွေးတွင်း ကိုလက်စထရော တိုင်းတာမှုကို ကုသနေစဉ်အတွင်း ပုံမှန်ကြားကာလတွင် လုပ်ဆောင်ပြီး ဆေးပမာဏများကို ချိန်ညှိနိုင်ပါသည်။', 'V. S. International Pvt. Ltd', 'India', 'Medicine Category790.jpg', 7, 'Cardiovascular System'),
  ('med_gisomult', 'Gisomult', '2 X 15 Capsules', 9800, '10+1/100+13', '', 'Gisomult capsule သည် Ginseng ပါသော multivatimin နှင့် သတ္တုဓာတ် ဖြည့်စွက်စာ ဖြစ်ပါသည်။ Gisomult ဆေးတောင့်သည် အစာစားချင်စိတ် ဆုံးရှုံးခြင်း၊ ကိုယ်ဝန်ဆောင်ခြင်း၊ ပင်ပန်းနွမ်းနယ်ခြင်း သို့မဟုတ် အထွေထွေ အားနည်းခြင်းအတွက် အသုံးဝင်သည်။ Gisomult ဆေးတောင့်သည် ကြီးထွားမှု၊ ခွန်အားနှင့် တက်ကြွမှုကို တိုးတက်စေရန် ကူညီပေးသည်။', ' V. S. International Pvt. Ltd.', 'India', 'Medicine Category33.jpg', 56, 'Nutraceuticals And Supplements'),
  ('med_dermazolplus', 'Dermazol Plus', '10 g tube', 4200, '', '', 'Candida spp ၏ dermatophytes ဖြင့် အရေပြားပိုးဝင်ခြင်းကို ကုသရန်။ ရောင်ရမ်းခြင်းလက္ခဏာများ ထင်ရှားသည်။ gram-positive ဘက်တီးရီးယားအပေါ် Dermazol ဆန့်ကျင်ဘက်တီးရီးယားအကျိုးသက်ရောက်မှုကြောင့်၊ ထုတ်ကုန်ကို ဘက်တီးရီးယား superinfection နှင့် mycotic affection အတွက်လည်း အသုံးပြုနိုင်သည်။', 'WINWA MEDICAL SDN. BHD.', 'India', 'Medicine Category442.jpg', 12, 'Cream And Lotions'),
  ('med_bonical', 'BoniCAL', '10’s x 10 capsules', 16500, '10+1', '', 'ကယ်လ်စီယမ်ပါဝင်မှုနည်းသောအခြေအနေများဖြစ်သည့် အရိုးထုထည်ဆုံးရှုံးမှု (အရိုးပွရောဂါ) အားနည်းသောအရိုးများ (osteoomalacia/rickets)၊ ပါရာသိုင်းရွိုက်ဂလင်း၏လုပ်ဆောင်မှုကျဆင်းခြင်း (hypoparathyroidism) နှင့် အချို့သောကြွက်သားရောဂါ (latent tetany) ကဲ့သို့သော အခြေအနေများကို ကုသရန် အသုံးပြုသည်။', 'Risefarma Global Pte. Ltd', 'Singapore', 'Medicine Category104.jpg', 89, 'Nutraceuticals And Supplements'),
  ('med_vitacare', 'Vitacare', ' 3’s x 10 capsules', 5400, '10+2', 'Apr-24', 'ဤဆေးသည် အစားအသောက်ချို့တဲ့ခြင်းနှင့် အချို့သော autoimmune ရောဂါများကြောင့် ဗီတာမင်ချို့တဲ့မှုကို ကုသရန် သို့မဟုတ် ကာကွယ်ရန် အသုံးပြုသည့် ဘက်စုံဗီတာမင်ထုတ်ကုန်တစ်ခုဖြစ်သည်။', 'Risefarma Global Pte. Ltd', 'Singapore', 'Medicine Category207.jpg', 81, 'Nutraceuticals And Supplements'),
  ('med_rozator10', 'Rozator-10', '3’s x 10 tablets', 8950, '10+2', 'Dec-25', 'hypercholesterolemia ကို ကုသခြင်း- အရွယ်ရောက်ပြီးသူများ၊ ဆယ်ကျော်သက်များနှင့် အသက် 6 နှစ်နှင့်အထက် ကလေးများတွင် မူလ hypercholesterolemia (မျိုးကွဲ မိသားစုတွင်း သွေးတွင်းကိုလက်စထရော သွေးလွန်ကဲခြင်းအပါအဝင် အမျိုးအစား ll a) သို့မဟုတ် ရောစပ်ထားသော dyslipidaemia (type ll b) သည် အစားအသောက်နှင့် အခြားသော ဆေးဝါးမဟုတ်သော ကုသမှုများကို တုံ့ပြန်သည့်အခါ အစားအသောက်နှင့် ဆက်စပ်မှုအဖြစ် ( ဥပမာ - လေ့ကျင့်ခန်းလုပ်ခြင်း၊ ကိုယ်အလေးချိန်လျှော့ချခြင်း) သည် မလုံလောက်ပါ။ အစားအသောက်နှင့် အခြားသော lipid လျှော့ချခြင်း ကုသမှုများ ၏ နောက်ဆက်တွဲအနေဖြင့် Homozygous မိသားစု hypercholesterolaemia (ဥပမာ LDL apheresis) သို့မဟုတ် ထိုသို့သော ကုသမှုများ မသင့်လျော်ပါက။ နှလုံးသွေးကြောဆိုင်ရာ ဖြစ်ရပ်များကို ကာကွယ်ခြင်း- အခြားအန္တရာယ်အချက်များ ပြုပြင်ခြင်း၏ နောက်ဆက်တွဲအနေဖြင့် ပထမနှလုံးသွေးကြောဆိုင်ရာ ဖြစ်နိုင်ခြေ မြင့်မားသည်ဟု', 'V. S. International Pvt. Ltd.', 'India', 'Medicine Category303.jpg', 2, 'Cardiovascular System'),
  ('med_gvgyl500', 'Gvgyl-500', '2’s x 5 Suppositories', 13700, '10+1', '', 'စအိုလမ်းကြောင်းအသုံးပြုမှု- GVGYL-500 ကို septicaemia၊ bacteraemia၊ ဦးနှောက်အမြှေးပါး၊ necrotizing pneumonia၊ osteomyelitis၊ puerperal sepsis၊ တင်ပါးဆုံတွင်းပြည်တည်နာ၊ တင်ပါးဆုံတွင်းဆဲလ်များရောင်ခြင်း၊ peritonitis နှင့် ခွဲစိတ်ပြီးအနာပိုးဝင်ခြင်းများတွင် အသုံးပြုနိုင်ပါသည်။ အထူးသဖြင့် Bacteroides နှင့် anaerobic Streptococci မျိုးစိတ်များတွင် anaerobic ဘက်တီးရီးယားကြောင့် ခွဲစိတ်ပြီးနောက် ရောဂါပိုးများကို ကာကွယ်ခြင်း။ မိန်းမကိုယ်အသုံးပြုမှု- GVGYL-500 ကို Trichomonas vaginitis နှင့် သီးခြားမဟုတ်သော vaginitis ကုသမှုအတွက် အသုံးပြုသည်', 'BLISS GVS PHARMA LTD', 'India', 'Medicine Category576.jpg', 2, 'Anti-infective'),
  ('med_amcan5', 'Amcan-5', '3’s x 10 tablets', 3100, '10+2', '-', ' Amlodipine သည် monotherapy (hypertensives အများစု) သို့မဟုတ် ACE inhibitors၊ diuretics နှင့် beta blockers တို့နှင့် ပေါင်းစပ်၍ သွေးတိုးကျစေသော ဆေးတစ်မျိုးဖြစ်သည်။ Amlodipine သည် တည်ငြိမ်သော angina pectoris ၏ ပထမလိုင်း ကုသမှုလည်း ဖြစ်သည်။ Prinzmetal ၏ (မူကွဲ) angina ။ ၎င်းကို monotherapy အဖြစ် သို့မဟုတ် angina refractory ရှိ အခြားသော antianginals များနှင့် ပေါင်းစပ်ရာတွင် nitrates နှင့် beta blockers များအဖြစ် အသုံးပြုနိုင်ပါသည်။', 'V. S. International Pvt. Ltd. ', 'India', 'Medicine Category215.jpg', 2, 'Cardiovascular System'),
  ('med_calazite', 'Calazite', '60 ml roll-on bottle', 7000, '', '', 'အင်းဆက်ပိုးမွှားကိုက်ခြင်း၊ နေလောင်ခြင်း၊ နေလောင်ခြင်း၊ အလှကုန်၊ လက်သည်းနီမြန်းခြင်းနှင့် အခြားသော အရေပြားယားယံခြင်းများကြောင့် အရေပြားယားယံခြင်းများကို သက်သာစေရန်နှင့် ကာကွယ်သည့် lotion။', 'WINWA MEDICAL SDN. BHD. ', 'Malaysia', 'Medicine Category44.jpg', 12, 'Cream And Lotions'),
  ('med_caredropcough', 'Care Drop (Cough Drop)', '150 pouches per pack', 8500, '10+1', 'Jun-25', 'ချောင်းဆိုးခြင်းနှင့် လည်ချောင်းနာခြင်းများအတွက်ကောင်းမွန်ပါတယ်။', 'Prince Supplico', 'India', 'Medicine Category812.jpg', 54, 'Other Ranges'),
  ('med_nutrivit', 'Nutrivit', '2’s x 15 Capsules', 7500, '', '', '၎င်းသည် ကျန်းမာရေးကို ကောင်းမွန်စေရန် အထောက်အကူဖြစ်စေသော ဓာတ်တိုးဆန့်ကျင်ပစ္စည်းအဖြစ် လုပ်ဆောင်သည်။ MEDIWISE NUTRIVIT capsules များသည် ရောဂါပိုးမွှားများကို ကာကွယ်ရန်နှင့် ခုခံအားစနစ်ကို အားကောင်းလာစေရန်အတွက် အမြင်အာရုံကို ပိုမိုကောင်းမွန်စေရန် ကူညီပေးနိုင်ပါသည်။ ၎င်းသည် ခန္ဓာကိုယ်မှ အင်ဆူလင်ကို အသုံးပြုရန်နှင့် အင်ဆူလင် receptors အရေအတွက်ကို တိုးမြင့်လာစေရန် ကူညီသောကြောင့် ဆီးချိုဝေဒနာရှင်များအတွက်လည်း အသုံးဝင်ပါသည်။', 'V. S. International Pvt. Ltd.', 'India', 'Medicine Category798.jpg', 89, 'Nutraceuticals And Supplements'),
  ('med_kaipar125', 'Kaipar-125', ' 2’s x 5 Suppositories', 3000, '10+2', 'Jan-25', 'Kaipar ကို ခေါင်းကိုက်ခြင်း၊ သွားကိုက်ခြင်း၊ dysmenorrheal နှင့် musculoskeletal pain အတွက် အကိုက်အခဲပျောက်ဆေးအဖြစ် ဖော်ပြသည်။ ၎င်းကို သာမန်အအေးမိခြင်းနှင့် ဗိုင်းရပ်စ်ပိုးကူးစက်ခြင်းကဲ့သို့သော မသက်မသာဖြစ်ပြီး အဖျားများနှင့်အတူပါရှိသော အခြေအနေများတွင် အကိုက်အခဲပျောက်ဆေးနှင့် ပိုးသတ်ဆေးအဖြစ်လည်း ညွှန်ပြထားသည်။', 'Risefarma Global Pte. Ltd', 'Singapore', 'Medicine Category991.jpg', 40, 'Analgesics And Anti-Inflammatory'),
  ('med_lipovit', 'Lipovit', '10’s x 10 capsules', 30500, '10+1/50+7', 'Jun-25', 'Omega 3 polyunsaturated fatty acids ကို အစားအသောက် နှင့် လေ့ကျင့်ခန်းများ နှင့်အတူ တွဲသုံး၍ သွေးတွင်း triglyceride ပမာဏကို လျော့ကျစေပြီး သွေးကြောအတွင်း plaque များ ကြီးထွားမှုကို နှေးကွေးစေပါသည်။ နှလုံးရောဂါရှိသူများတွင် ရုတ်တရက် နှလုံးသေဆုံးနိုင်ခြေကို လျော့နည်းစေသည်။ ဦးနှောက်နှင့် အာရုံကြောစနစ် ယိုယွင်းခြင်းမှ ကာကွယ်ပေးသည်။ အရိုးနှင့်အဆစ်ကျန်းမာရေးအတွက် အကျိုးပြုသည်။ ဆံသားကျန်းမာသန်စွမ်းတောက်ပြောင်စေရန် ကူညီပေးသည်။ ခန္ဓာကိုယ်ကျန်းမာသန်စွမ်းဖို့ ထောက်ပံ့ပေးပါတယ်။', 'Risefarma Global Pte. Ltd', 'Singapore', 'Medicine Category542.jpg', 98, 'Nutraceuticals And Supplements'),
  ('med_mersibion', 'Mersibion', '3’s x 10 caplets', 7950, '10+1/30+4/50+9', 'May-26', 'polyneuritis ကဲ့သို့သော ဗီတာမင် B1၊ B6 နှင့် B12 ချို့တဲ့မှုများကို ကုသရန်။', 'PT. Mersifarma TM Sukabumi', 'Indonesia', 'Medicine Category37.jpg', 9, 'Nutraceuticals And Supplements')
ON CONFLICT ("brandName", "packingSize") DO NOTHING;


-- --------------------------------------------------------
-- STEP 4: MIGRATE THE CART ENTRIES
-- --------------------------------------------------------
-- Connects entries to the placeholder users provisioned in Step 1.

INSERT INTO "cart" (
  "id", "userId", "productId", "productName", "price", "quantity", "totalPrice", "productImage", "createdAt", "updatedAt"
) VALUES
  ('crt_140', 'usr_guest_fallback', 69, 'Kaipar-250', 4200, 1, 4200, 'Medicine Category904.jpg', NOW(), NOW()),
  ('crt_141', 'usr_guest_fallback', 69, 'Kaipar-250', 4200, 1, 4200, 'Medicine Category904.jpg', NOW(), NOW()),
  ('crt_142', 'usr_guest_fallback', 69, 'Kaipar-250', 4200, 1, 4200, 'Medicine Category904.jpg', NOW(), NOW()),
  ('crt_143', 'usr_guest_fallback', 69, 'Kaipar-250', 4200, 1, 4200, 'Medicine Category904.jpg', NOW(), NOW()),
  ('crt_148', 'usr_sana',             69, 'Kaipar-250', 4200, 26, 109200, 'Medicine Category904.jpg', NOW(), NOW())
ON CONFLICT ("id") DO NOTHING;


-- --------------------------------------------------------
-- STEP 5: MIGRATE ACTIVE SYSTEM DISCOUNTS
-- --------------------------------------------------------
-- Converts raw percentages and shifts key metrics safely to lowercase column models.

INSERT INTO "discounts" ("id", "discountName", "discountPercent", "status", "createdAt")
VALUES
  ('dsc_1', 'Moonsoon Sale', 10.00, 'disabled', NOW()),
  ('dsc_2', 'Fall Sale',     30.00, 'active',   NOW()),
  ('dsc_3', 'over_1lakhs',    5.00, 'active',   NOW()),
  ('dsc_4', 'under_1lakhs',   2.00, 'active',   NOW())
ON CONFLICT ("id") DO NOTHING;

COMMIT;