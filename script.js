/* ---------- DATA: districts with lat/lon ---------- */
var D={
"Karnataka":"Bagalkote,16.18,75.70;Ballari,15.14,76.92;Belagavi,15.85,74.50;Bengaluru Rural,13.29,77.54;Bengaluru Urban,12.97,77.59;Bidar,17.91,77.52;Chamarajanagar,11.93,76.94;Chikkaballapura,13.43,77.73;Chikkamagaluru,13.32,75.77;Chitradurga,14.23,76.40;Dakshina Kannada,12.91,74.86;Davanagere,14.47,75.92;Dharwad,15.46,75.01;Gadag,15.43,75.63;Hassan,13.00,76.10;Haveri,14.79,75.40;Kalaburagi,17.33,76.83;Kodagu,12.42,75.74;Kolar,13.14,78.13;Koppal,15.35,76.15;Mandya,12.52,76.90;Mysuru,12.30,76.64;Raichur,16.21,77.36;Ramanagara (Bengaluru South),12.72,77.28;Shivamogga,13.93,75.57;Tumakuru,13.34,77.10;Udupi,13.34,74.75;Uttara Kannada,14.81,74.13;Vijayanagara,15.27,76.39;Vijayapura,16.83,75.71;Yadgir,16.77,77.14",
"Maharashtra":"Kolhapur,16.70,74.24;Sangli,16.85,74.57;Solapur,17.66,75.91;Satara,17.68,74.00;Pune,18.52,73.86;Latur,18.40,76.56;Dharashiv (Osmanabad),18.19,76.04;Nanded,19.14,77.32;Sindhudurg,16.01,73.69;Ratnagiri,16.99,73.30",
"Goa":"North Goa,15.50,73.83;South Goa,15.27,73.96",
"Andhra Pradesh":"Anantapur,14.68,77.60;Sri Sathya Sai,14.17,77.81;Kurnool,15.83,78.04;Nandyal,15.48,78.48;Chittoor,13.22,79.10;Annamayya,14.05,78.75",
"Telangana":"Sangareddy,17.62,78.09;Vikarabad,17.34,77.90;Mahabubnagar,16.74,77.99;Narayanpet,16.74,77.50;Jogulamba Gadwal,16.23,77.80;Kamareddy,18.32,78.34",
"Tamil Nadu":"Krishnagiri,12.52,78.21;Dharmapuri,12.13,78.16;Salem,11.66,78.15;Erode,11.34,77.72;Coimbatore,11.02,76.96;Nilgiris,11.41,76.70",
"Kerala":"Kasaragod,12.50,74.99;Kannur,11.87,75.37;Wayanad,11.61,76.08"};
var DL={};Object.keys(D).forEach(function(s){DL[s]=D[s].split(";").map(function(x){var p=x.split(",");return{n:p[0],lat:+p[1],lon:+p[2]}})});

var DIST_ALIAS={
"bengaluru urban":["bengaluru","bangalore","bangalore urban"],
"bengaluru rural":["bengaluru","bangalore","bangalore rural"],
"belagavi":["belagavi","belgaum"],
"ballari":["ballari","bellary"],
"kalaburagi":["kalaburagi","gulbarga"],
"mysuru":["mysuru","mysore"],
"shivamogga":["shivamogga","shimoga"],
"tumakuru":["tumakuru","tumkur"],
"vijayapura":["vijayapura","bijapur"],
"chikkamagaluru":["chikkamagaluru","chikmagalur"],
"dharashiv":["dharashiv","osmanabad"]
};
function distVariants(ds){
 if(!ds)return[];
 var clean=ds.replace(/\s*\(.*\)/,"").trim(),low=clean.toLowerCase(),out=[clean];
 for(var k in DIST_ALIAS){
  if(low===k||DIST_ALIAS[k].indexOf(low)>-1){
   DIST_ALIAS[k].forEach(function(v){
    var cap=v.replace(/\b\w/g,function(m){return m.toUpperCase()});
    if(out.indexOf(cap)===-1)out.push(cap);
   });
  }
 }
 return out;
}

var CROPS={
"Cereals":"Paddy/Rice (ಭತ್ತ),Wheat (ಗೋಧಿ),Maize (ಮೆಕ್ಕೆಜೋಳ),Jowar/Sorghum (ಜೋಳ),Bajra (ಸಜ್ಜೆ),Ragi (ರಾಗಿ),Barley,Foxtail Millet (ನವಣೆ),Little Millet (ಸಾಮೆ),Korle (ಕೊರಲೆ)",
"Pulses":"Tur/Pigeon Pea (ತೊಗರಿ),Bengal Gram (ಕಡಲೆ),Green Gram (ಹೆಸರು),Black Gram (ಉದ್ದು),Horse Gram (ಹುರುಳಿ),Cowpea (ಅಲಸಂದೆ),Lentil,Field Pea,Rajma,Avare (ಅವರೆ)",
"Oilseeds":"Groundnut (ಶೇಂಗಾ),Sunflower (ಸೂರ್ಯಕಾಂತಿ),Soybean (ಸೋಯಾಬೀನ್),Safflower (ಕುಸುಬೆ),Sesame (ಎಳ್ಳು),Mustard (ಸಾಸಿವೆ),Castor (ಹರಳು),Niger,Linseed,Coconut (ತೆಂಗು),Oil Palm",
"Cash/Fibre":"Cotton (ಹತ್ತಿ),Sugarcane (ಕಬ್ಬು),Jute,Tobacco (ತಂಬಾಕು),Mesta",
"Plantation & Spices":"Coffee (ಕಾಫಿ),Tea,Rubber,Arecanut (ಅಡಿಕೆ),Cashew (ಗೇರು),Cocoa,Black Pepper (ಕಾಳುಮೆಣಸು),Cardamom (ಏಲಕ್ಕಿ),Turmeric (ಅರಿಶಿನ),Ginger (ಶುಂಠಿ),Chilli (ಮೆಣಸಿನಕಾಯಿ),Coriander (ಕೊತ್ತಂಬರಿ),Cumin,Fenugreek (ಮೆಂತ್ಯ),Garlic (ಬೆಳ್ಳುಳ್ಳಿ),Clove,Nutmeg,Vanilla",
"Vegetables":"Tomato (ಟೊಮೆಟೊ),Onion (ಈರುಳ್ಳಿ),Potato (ಆಲೂಗಡ್ಡೆ),Brinjal (ಬದನೆ),Okra (ಬೆಂಡೆ),Cabbage (ಎಲೆಕೋಸು),Cauliflower (ಹೂಕೋಸು),Carrot (ಗಜ್ಜರಿ),Beans (ಬೀನ್ಸ್),Cucumber (ಸೌತೆಕಾಯಿ),Pumpkin (ಕುಂಬಳಕಾಯಿ),Bottle Gourd (ಸೋರೆಕಾಯಿ),Bitter Gourd (ಹಾಗಲಕಾಯಿ),Ridge Gourd (ಹೀರೆಕಾಯಿ),Capsicum,Drumstick (ನುಗ್ಗೆ),Radish (ಮೂಲಂಗಿ),Beetroot,Leafy Greens (ಸೊಪ್ಪು),Green Peas,Sweet Potato,Tapioca (ಮರಗೆಣಸು)",
"Fruits":"Mango (ಮಾವು),Banana (ಬಾಳೆ),Grapes (ದ್ರಾಕ್ಷಿ),Pomegranate (ದಾಳಿಂಬೆ),Papaya (ಪಪ್ಪಾಯಿ),Guava (ಸೀಬೆ),Sapota (ಚಿಕ್ಕು),Orange/Citrus (ಕಿತ್ತಳೆ),Lemon (ನಿಂಬೆ),Pineapple,Watermelon (ಕಲ್ಲಂಗಡಿ),Muskmelon,Jackfruit (ಹಲಸು),Custard Apple (ಸೀತಾಫಲ),Apple,Litchi,Fig (ಅಂಜೂರ),Dragon Fruit",
"Flowers/Fodder/Others":"Marigold (ಚೆಂಡು ಹೂ),Rose (ಗುಲಾಬಿ),Jasmine (ಮಲ್ಲಿಗೆ),Chrysanthemum (ಸೇವಂತಿಗೆ),Napier Grass (ಮೇವು),Fodder Maize,Lucerne,Mulberry (ಹಿಪ್ಪುನೇರಳೆ),Aloe Vera,Stevia"};

var LABS=[];
var KCC="1800-180-1551";

var SOILS={
black:{kn:"ಕಪ್ಪು ಮಣ್ಣು",en:"Black Soil",hi:"काली मिट्टी",c:"Cotton, Jowar, Tur, Bengal Gram, Sunflower, Soybean"},
red:{kn:"ಕೆಂಪು ಮಣ್ಣು",en:"Red Soil",hi:"लाल मिट्टी",c:"Groundnut, Ragi, Maize, Horse Gram, Millets, Tomato"},
loam:{kn:"ಗೋಡು ಮಣ್ಣು",en:"Loamy Soil",hi:"दोमट मिट्टी",c:"Paddy, Banana, Sugarcane, Vegetables, Wheat"},
sandy:{kn:"ಮರಳು ಮಣ್ಣು",en:"Sandy Soil",hi:"रेतीली मिट्टी",c:"Watermelon, Muskmelon, Groundnut, Cowpea, Cashew, Coconut"},
laterite:{kn:"ಜಂಬಿಟ್ಟಿಗೆ ಮಣ್ಣು",en:"Laterite Soil",hi:"लेटेराइट मिट्टी",c:"Cashew, Arecanut, Coffee, Rubber, Pepper, Tapioca"},
alluvial:{kn:"ಮೆಕ್ಕಲು ಮಣ್ಣು",en:"Alluvial Soil",hi:"जलोढ़ मिट्टी",c:"Paddy, Wheat, Sugarcane, Pulses, Oilseeds"}};

/* ---------- TRANSLATIONS ---------- */
var T={
kn:{title:"ಕೃಷಿಮಿತ್ರ - ರೈತ ಮಾಹಿತಿ ಮತ್ತು ಬೆಂಬಲ ವ್ಯವಸ್ಥೆ",sub:"ಹವಾಮಾನ • ಮಾರುಕಟ್ಟೆ ಬೆಲೆ • ಮಣ್ಣು ಪರೀಕ್ಷೆ • ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು",
tabs:["🌦️ ಹವಾಮಾನ","💰 ಮಾರುಕಟ್ಟೆ","🧪 ಮಣ್ಣು ಪರೀಕ್ಷೆ","🏛️ ಯೋಜನೆಗಳು","📊 ಉಳಿಸಿದ ವರದಿ"],
n1:"🌦️ ಪ್ರಸ್ತುತ ಹವಾಮಾನ ಮತ್ತು ಕೃಷಿ ಸಲಹೆ",n2:"💰 ಮಾರುಕಟ್ಟೆ ಮತ್ತು ಎಪಿಎಂಸಿ ದರಗಳು",n3:"🧪 ಮಣ್ಣಿನ ಪರೀಕ್ಷೆ ಮತ್ತು ಬೆಳೆ ಶಿಫಾರಸು",n4:"🏛️ ರೈತಪರ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು",n5:"📊 ಉಳಿಸಿದ ಮಣ್ಣು ಪರೀಕ್ಷೆಗಳು",
state:"ರಾಜ್ಯ",district:"ಜಿಲ್ಲೆ",getw:"📍 ಹವಾಮಾನ ಪಡೆಯಿರಿ",temp:"ತಾಪಮಾನ ",feels:"ಅನುಭವ ಶಾಖ ",hum:"ಆರ್ದ್ರತೆ ",wind:"ಗಾಳಿ ",rain:"ಮಳೆ ",
next:"ಮುಂದಿನದು ➡️",prev:"⬅️ ಹಿಂದಿನದು",first:"🔄 ಮೊದಲಿಗೆ",crop:"ಬೆಳೆಯ ಹೆಸರು",apmc:"ಎಪಿಎಂಸಿ / ಮಾರುಕಟ್ಟೆ (ಐಚ್ಛಿಕ)",searchp:"🔍 ಬೆಲೆ ಹುಡುಕಿ",
farmer:"ರೈತರ ಹೆಸರು",survey:"ಸರ್ವೆ ನಂ.",soiltype:"ಮಣ್ಣಿನ ವಿಧ",testbtn:"⚡ ಮಣ್ಣು ಪರೀಕ್ಷಿಸಿ ಮತ್ತು ಉಳಿಸಿ",report:"📋 ಮಣ್ಣು ಪರೀಕ್ಷಾ ವರದಿ",advice:"💡 ಸಲಹೆ",reco:"🌱 ಶಿಫಾರಸು ಬೆಳೆಗಳು",
labs:"📞 ಹತ್ತಿರದ ಮಣ್ಣು ಪರೀಕ್ಷಾ ಕೇಂದ್ರ",findl:"🔍 ಹುಡುಕಿ",clear:"🗑️ ಎಲ್ಲಾ ಅಳಿಸಿ",
ok:"ಸೂಕ್ತ",low:"ಕಡಿಮೆ",high:"ಹೆಚ್ಚು",
aPhLow:"ಮಣ್ಣು ಆಮ್ಲೀಯ: ಸುಣ್ಣ (lime) ಹಾಕಿ.",aPhHigh:"ಮಣ್ಣು ಕ್ಷಾರೀಯ: ಜಿಪ್ಸಂ ಮತ್ತು ಕೊಟ್ಟಿಗೆ ಗೊಬ್ಬರ ಹಾಕಿ.",
aN:"ಸಾರಜನಕ ಕಡಿಮೆ: ಯೂರಿಯಾ / ಕೊಟ್ಟಿಗೆ ಗೊಬ್ಬರ ಹಾಕಿ.",aP:"ರಂಜಕ ಕಡಿಮೆ: SSP / DAP ಹಾಕಿ.",aK:"ಪೊಟ್ಯಾಶ್ ಕಡಿಮೆ: MOP ಹಾಕಿ.",aHigh:"ಕೆಲವು ಪೋಷಕಾಂಶ ಅಗತ್ಯಕ್ಕಿಂತ ಹೆಚ್ಚು: ರಸಗೊಬ್ಬರ ಕಡಿಮೆ ಮಾಡಿ.",aGood:"ಎಲ್ಲಾ ಮಟ್ಟಗಳು ಉತ್ತಮ. ಪ್ರತಿ ವರ್ಷ ಪರೀಕ್ಷಿಸಿ.",
wGood:"✅ ಹವಾಮಾನ ಕೃಷಿ ಕೆಲಸಕ್ಕೆ ಅನುಕೂಲ.",wRain:"🌧️ ಮಳೆ ಇದೆ: ಸಿಂಪಡಣೆ ಮತ್ತು ಗೊಬ್ಬರ ಹಾಕುವುದು ಮುಂದೂಡಿ.",wHot:"🔥 ಬಿಸಿಲು ಹೆಚ್ಚು: ಬೆಳಿಗ್ಗೆ/ಸಂಜೆ ನೀರು ಹಾಯಿಸಿ.",wWind:"💨 ಗಾಳಿ ಜೋರು: ಕೀಟನಾಶಕ ಸಿಂಪಡಣೆ ಬೇಡ.",
pr:"ಇತ್ತೀಚಿನ ದರ ನೋಡಲು Agmarknet ತೆರೆಯಲಾಗುತ್ತದೆ. ನಿಮ್ಮ ಆಯ್ಕೆ:",maps:"ನಕ್ಷೆಯಲ್ಲಿ ಹುಡುಕಿ",kcc:"ಕಿಸಾನ್ ಕಾಲ್ ಸೆಂಟರ್ (ಉಚಿತ)",addc:"➕ ವಿಶ್ವಾಸಾರ್ಹ ಸಂಪರ್ಕ ಸೇರಿಸಿ",ver:"✅ ಪರಿಶೀಲಿತ ಸಂಪರ್ಕಗಳು",open:"ಪೋರ್ಟಲ್ ತೆರೆಯಿರಿ ↗"},
en:{title:"KrishiMitra - Farmer Information & Support System",sub:"Weather • Market prices • Soil testing • Government schemes",
tabs:["🌦️ Weather","💰 Market","🧪 Soil Test","🏛️ Schemes","📊 Saved Reports"],
n1:"🌦️ Current Weather & Farm Advice",n2:"💰 Market & APMC Prices",n3:"🧪 Soil Testing & Crop Recommendation",n4:"🏛️ Farmer Government Schemes",n5:"📊 Saved Soil Tests",
state:"State",district:"District",getw:"📍 Get Weather",temp:"Temp ",feels:"Feels like ",hum:"Humidity ",wind:"Wind ",rain:"Rain ",
next:"Next ➡️",prev:"⬅️ Previous",first:"🔄 Back to start",crop:"Crop name",apmc:"APMC / Market (optional)",searchp:"🔍 Search price",
farmer:"Farmer name",survey:"Survey no.",soiltype:"Soil type",testbtn:"⚡ Test soil & save",report:"📋 Soil Test Report",advice:"💡 Advice",reco:"🌱 Recommended crops",
labs:"📞 Nearby Soil Testing Labs",findl:"🔍 Find",clear:"🗑️ Delete all",
ok:"Optimal",low:"Low",high:"High",
aPhLow:"Soil is acidic: apply lime.",aPhHigh:"Soil is alkaline: apply gypsum and FYM.",
aN:"Low nitrogen: apply urea / FYM.",aP:"Low phosphorus: apply SSP / DAP.",aK:"Low potash: apply MOP.",aHigh:"Some nutrients are high: reduce fertilizer.",aGood:"All levels good. Test every year.",
wGood:"✅ Weather is suitable for farm work.",wRain:"🌧️ Rain now: postpone spraying and fertilizer.",wHot:"🔥 Very hot: irrigate morning/evening.",wWind:"💨 Strong wind: avoid pesticide spraying.",
pr:"Agmarknet will open for the latest rates. Your selection:",maps:"Find on map",kcc:"Kisan Call Centre (free)",addc:"➕ Add verified contact",ver:"✅ Verified contacts",open:"Open portal ↗"},
hi:{title:"कृषिमित्र - किसान सूचना एवं सहायता प्रणाली",sub:"मौसम • मंडी भाव • मिट्टी जांच • सरकारी योजनाएं",
tabs:["🌦️ मौसम","💰 बाज़ार","🧪 मिट्टी जांच","🏛️ योजनाएं","📊 सहेजी रिपोर्ट"],
n1:"🌦️ वर्तमान मौसम और कृषि सलाह",n2:"💰 बाज़ार और APMC भाव",n3:"🧪 मिट्टी जांच और फसल सुझाव",n4:"🏛️ किसान सरकारी योजनाएं",n5:"📊 सहेजी मिट्टी जांच",
state:"राज्य",district:"जिला",getw:"📍 मौसम देखें",temp:"तापमान ",feels:"महसूस ",hum:"नमी ",wind:"हवा ",rain:"बारिश ",
next:"आगे ➡️",prev:"⬅️ पीछे",first:"🔄 शुरू में",crop:"फसल का नाम",apmc:"APMC / मंडी (वैकल्पिक)",searchp:"🔍 भाव खोजें",
farmer:"किसान का नाम",survey:"सर्वे नं.",soiltype:"मिट्टी का प्रकार",testbtn:"⚡ मिट्टी जांचें और सहेजें",report:"📋 मिट्टी जांच रिपोर्ट",advice:"💡 सलाह",reco:"🌱 सुझाई फसलें",
labs:"📞 नज़दीकी मिट्टी जांच केंद्र",findl:"🔍 खोजें",clear:"🗑️ सब हटाएं",
ok:"उचित",low:"कम",high:"ज़्यादा",
aPhLow:"मिट्टी अम्लीय है: चूना डालें।",aPhHigh:"मिट्टी क्षारीय है: जिप्सम और गोबर खाद डालें।",
aN:"नाइट्रोजन कम: यूरिया / गोबर खाद डालें।",aP:"फॉस्फोरस कम: SSP / DAP डालें।",aK:"पोटाश कम: MOP डालें।",aHigh:"कुछ पोषक तत्व ज़्यादा हैं: खाद कम करें।",aGood:"सभी स्तर अच्छे हैं। हर साल जांच करें।",
wGood:"✅ मौसम खेती के काम के लिए अनुकूल है।",wRain:"🌧️ बारिश है: छिड़काव और खाद टालें।",wHot:"🔥 बहुत गर्मी: सुबह/शाम सिंचाई करें।",wWind:"💨 तेज़ हवा: कीटनाशक छिड़काव न करें।",
pr:"ताज़ा भाव के लिए Agmarknet खुलेगा। आपका चयन:",maps:"नक्शे पर खोजें",kcc:"किसान कॉल सेंटर (निःशुल्क)",addc:"➕ सत्यापित संपर्क जोड़ें",ver:"✅ सत्यापित संपर्क",open:"पोर्टल खोलें ↗"}};

var SCH=[
["🌾 PM-KISAN","₹6,000/year direct support in 3 installments of ₹2,000.","https://pmkisan.gov.in/"],
["🛡️ PMFBY (Crop Insurance)","Crop insurance against drought, pests, unseasonal rain.","https://pmfby.gov.in/"],
["🆔 FRUITS Portal Karnataka","Farmer ID linked to RTC; needed for MSP, crop loan, benefits.","https://fruits.karnataka.gov.in/"],
["🧪 Soil Health Card","Soil nutrient testing and fertilizer recommendation.","https://soilhealth.dac.gov.in/"],
["🌱 Raita Mitra / Agriculture Dept","Subsidised seeds, fertilizers, machinery.","https://raitamitra.karnataka.gov.in/"],
["📊 Agmarknet","Daily mandi prices and arrivals.","https://agmarknet.gov.in/"]];

var lang=localStorage.getItem("km_lang")||"kn",cur=0;
function $(i){return document.getElementById(i)}
function t(k){return T[lang][k]||k}
function opts(sel,arr,ph){sel.innerHTML="";if(ph)sel.add(new Option(ph,""));arr.forEach(function(v){sel.add(new Option(v,v))})}

var LIVE_T={kn:"🔔 ಇತ್ತೀಚಿನ ಸರ್ಕಾರಿ ಘೋಷಣೆಗಳು (ಸ್ವಯಂ ನವೀಕರಣ)",en:"🔔 Latest Government Announcements (auto-updated)",hi:"🔔 नवीनतम सरकारी घोषणाएं (स्वतः अपडेट)"};
var LIVE_S={kn:"ಮೂಲ: PIB (ಭಾರತ ಸರ್ಕಾರ)",en:"Source: PIB (Govt of India)",hi:"स्रोत: PIB (भारत सरकार)"};
function loadLive(){var box=$("schLive");if(!box)return;
 fetch("/.netlify/functions/schemes?lang="+lang).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){
  var it=(j&&j.items)||[];if(!it.length){box.innerHTML="";return}
  box.innerHTML='<div class="card"><h3>'+LIVE_T[lang]+'</h3>'+it.map(function(x){var d=x.date?new Date(x.date):null,ds=d&&!isNaN(d)?d.toLocaleDateString():"";
   return '<p><a target="_blank" rel="noopener" href="'+esc(x.link)+'">'+esc(x.title)+'</a>'+(ds?' <small>('+ds+')</small>':'')+'</p>'}).join("")+'<small>'+LIVE_S[lang]+'</small></div>'
 }).catch(function(){box.innerHTML=""})}
function setLang(l){lang=l;localStorage.setItem("km_lang",l);document.documentElement.lang=l;
 document.querySelectorAll("[data-t]").forEach(function(e){e.textContent=t(e.getAttribute("data-t"))});
 $("nav").innerHTML="";T[l].tabs.forEach(function(x,i){var b=document.createElement("button");b.textContent=x;b.className=i==cur?"on":"";b.onclick=function(){go(i)};$("nav").appendChild(b)});
 var st=$("sType").value||"black";$("sType").innerHTML="";Object.keys(SOILS).forEach(function(k){$("sType").add(new Option(SOILS[k][l]+" ("+SOILS[k].c.split(",").slice(0,3).join(",")+")",k))});$("sType").value=st;
 $("schemes").innerHTML=SCH.map(function(s){return '<div class="card"><h3>'+s[0]+'</h3><p>'+s[1]+'</p><a target="_blank" rel="noopener" href="'+s[2]+'">'+t("open")+'</a></div>'}).join("");
 mLabels();renderRows();loadLive()}

function go(i){cur=i;document.querySelectorAll("section").forEach(function(s,j){s.className=j==i?"on":""});
 [].forEach.call($("nav").children,function(b,j){b.className=j==i?"on":""});if(i==4)renderRows();window.scrollTo(0,0)}

/* init selects */
var states=Object.keys(DL);
["wState","mState","lState"].forEach(function(id){opts($(id),states);$(id).value="Karnataka"});
function fillD(sid,did){opts($(did),DL[$(sid).value].map(function(d){return d.n}))}
[["wState","wDist"],["mState","mDist"],["lState","lDist"]].forEach(function(p){fillD(p[0],p[1]);$(p[0]).onchange=function(){fillD(p[0],p[1])}});
$("wDist").value="Gadag";
$("mCrop").innerHTML="";Object.keys(CROPS).forEach(function(g){var og=document.createElement("optgroup");og.label=g;CROPS[g].split(",").forEach(function(c){og.appendChild(new Option(c,c))});$("mCrop").appendChild(og)});

/* weather (Open-Meteo, free, no key) */
function getWeather(){var s=$("wState").value,n=$("wDist").value,d=DL[s].filter(function(x){return x.n==n})[0];
 $("wName").textContent="📍 "+n+", "+s;
 fetch("https://api.open-meteo.com/v1/forecast?latitude="+d.lat+"&longitude="+d.lon+"&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,precipitation")
 .then(function(r){return r.json()}).then(function(j){var c=j.current;
  $("wT").textContent=c.temperature_2m;$("wF").textContent=c.apparent_temperature;$("wH").textContent=c.relative_humidity_2m;$("wW").textContent=c.wind_speed_10m;$("wR").textContent=c.precipitation;
  var a=[];if(c.precipitation>0)a.push(t("wRain"));if(c.temperature_2m>35)a.push(t("wHot"));if(c.wind_speed_10m>20)a.push(t("wWind"));if(!a.length)a.push(t("wGood"));
  $("wAdv").innerHTML=a.join("<br>")}).catch(function(){$("wAdv").textContent="⚠️ Weather not available. Check internet."})}

/* market */
var MT={
kn:{key:"API ಕೀ (ಒಂದು ಬಾರಿ ಹಾಕಿ)",help:"data.gov.in ನಲ್ಲಿ ಉಚಿತ ಖಾತೆ ಮಾಡಿ → My Account → API Key ನಕಲಿಸಿ ಇಲ್ಲಿ ಅಂಟಿಸಿ.",all:"ಎಲ್ಲಾ ಜಿಲ್ಲೆಗಳು",opt:"📊 ಅಧಿಕೃತ Agmarknet ತೆರೆಯಿರಿ (ಐಚ್ಛಿಕ) ↗",load:"⏳ ಬೆಲೆ ಪಡೆಯಲಾಗುತ್ತಿದೆ...",nokey:"⚠️ ಮೊದಲು API ಕೀ ಹಾಕಿ (ಮೇಲಿನ 🔑 ಬಾಕ್ಸ್).",none:"ಈ ಆಯ್ಕೆಗೆ ಇಂದು ಬೆಲೆ ಲಭ್ಯವಿಲ್ಲ. ಬೇರೆ ಜಿಲ್ಲೆ/ಮಾರುಕಟ್ಟೆ ಪ್ರಯತ್ನಿಸಿ.",err:"⚠️ ಬೆಲೆ ಪಡೆಯಲಾಗಲಿಲ್ಲ. ಇಂಟರ್ನೆಟ್ ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",h:["ಮಾರುಕಟ್ಟೆ","ಜಿಲ್ಲೆ","ತಳಿ","ದಿನಾಂಕ","ಕನಿಷ್ಠ ₹","ಗರಿಷ್ಠ ₹","ಸರಾಸರಿ ₹"],unit:"ಬೆಲೆ ಪ್ರತಿ ಕ್ವಿಂಟಾಲ್ (100 ಕೆಜಿ)",saved:"ಉಳಿಸಲಾಗಿದೆ ✅"},
en:{key:"API key (enter once)",help:"Create a free account at data.gov.in → My Account → copy your API Key and paste it here.",all:"All districts",opt:"📊 Open official Agmarknet (optional) ↗",load:"⏳ Fetching prices...",nokey:"⚠️ Please enter API key first (🔑 box above).",none:"No price available today for this selection. Try another district/market.",err:"⚠️ Could not fetch prices right now. Check internet and try again.",h:["Market","District","Variety","Date","Min ₹","Max ₹","Modal ₹"],unit:"Prices per quintal (100 kg)",saved:"Saved ✅"},
hi:{key:"API कुंजी (एक बार डालें)",help:"data.gov.in पर मुफ़्त खाता बनाएं → My Account → API Key कॉपी करके यहां डालें।",all:"सभी जिले",opt:"📊 आधिकारिक Agmarknet खोलें (वैकल्पिक) ↗",load:"⏳ भाव लाए जा रहे हैं...",nokey:"⚠️ पहले API कुंजी डालें (ऊपर 🔑 बॉक्स)।",none:"इस चयन के लिए आज भाव उपलब्ध नहीं। दूसरा जिला/मंडी आज़माएं।",err:"⚠️ भाव नहीं मिल सके। इंटरनेट जांचें और दोबारा प्रयास करें।",h:["मंडी","जिला","किस्म","तारीख","न्यूनतम ₹","अधिकतम ₹","औसत ₹"],unit:"भाव प्रति क्विंटल (100 किग्रा)",saved:"सहेजा ✅"}};
function mt(k){return MT[lang][k]}
function getKey(){return ""}
function mLabels(){$("optLink").textContent=mt("opt");
 var v=$("mDist").value;fillMD();$("mDist").value=v;mc()}
function fillMD(){opts($("mDist"),DL[$("mState").value].map(function(d){return d.n}));$("mDist").insertBefore(new Option(mt("all"),""),$("mDist").firstChild);$("mDist").selectedIndex=0}
$("mState").onchange=function(){fillMD();mc()};$("mDist").onchange=mc;

var ALIAS={
"paddy":["paddy","rice"],"wheat":["wheat"],"maize":["maize"],"jowar":["jowar","sorghum"],"bajra":["bajra","pearl millet"],"ragi":["ragi","finger millet"],
"tur":["arhar","tur","red gram"],"bengal gram":["bengal gram","gram","chana"],"green gram":["green gram","moong"],"black gram":["black gram","urd"],
"horse gram":["horse gram","kulthi"],"cowpea":["cowpea","alasande"],"groundnut":["groundnut"],"sunflower":["sunflower"],"soybean":["soyabean","soybean"],
"sesame":["sesame","til"],"mustard":["mustard"],"cotton":["cotton"],"sugarcane":["sugarcane","jaggery"],"coffee":["coffee"],"tea":["tea"],"rubber":["rubber"],
"arecanut":["arecanut","betelnut","areca","supari"],"cashew":["cashew"],"pepper":["pepper"],"cardamom":["cardamom"],"turmeric":["turmeric"],
"ginger":["ginger"],"chilli":["chilli","chillies","chilly"],"coriander":["coriander"],"garlic":["garlic"],"coconut":["coconut"],
"tomato":["tomato"],"onion":["onion"],"potato":["potato"],"brinjal":["brinjal"],"okra":["bhindi","ladies finger","okra"],"cabbage":["cabbage"],
"cauliflower":["cauliflower"],"carrot":["carrot"],"beans":["beans"],"cucumber":["cucumber"],"pumpkin":["pumpkin"],"bottle gourd":["bottle gourd","lauki"],
"bitter gourd":["bitter gourd","karela"],"ridge gourd":["ridge gourd","turai"],"capsicum":["capsicum"],"drumstick":["drumstick"],"radish":["radish"],
"leafy greens":["leafy","spinach","amaranthus","palak","methi"],"banana":["banana"],"mango":["mango"],"grapes":["grapes"],"pomegranate":["pomegranate"],
"papaya":["papaya"],"guava":["guava"],"sapota":["sapota","chikoo"],"orange":["orange"],"lemon":["lemon"],"watermelon":["watermelon"],"tapioca":["tapioca"]
};
function words(c){var e=c.replace(/\s*\(.*$/,"").toLowerCase().trim();for(var k in ALIAS){if(e.indexOf(k)===0||k.indexOf(e)===0)return ALIAS[k]}
 return e.split("/").map(function(x){return x.trim().split(" ")[0]})}

MT.kn.nokey="⚠️ ಬೆಲೆ ಸೇವೆ ಇನ್ನೂ ಸಿದ್ಧವಾಗಿಲ್ಲ (ಸೈಟ್ ಮಾಲೀಕರು ಒಮ್ಮೆ ಸೆಟಪ್ ಮಾಡಬೇಕು).";MT.en.nokey="⚠️ Price service is not set up yet (site owner must do a one-time setup).";MT.hi.nokey="⚠️ भाव सेवा अभी तैयार नहीं है (साइट मालिक को एक बार सेटअप करना होगा)।";
MT.kn.avg="ಸರಾಸರಿ ಬೆಲೆ";MT.en.avg="Average price";MT.hi.avg="औसत भाव";
MT.kn.rng="ಶ್ರೇಣಿ";MT.en.rng="Range";MT.hi.rng="सीमा";
MT.kn.pq="ಪ್ರತಿ ಕ್ವಿಂಟಾಲ್";MT.en.pq="per quintal";MT.hi.pq="प्रति क्विंटल";
MT.kn.mn="ಕನಿಷ್ಠ ಬೆಲೆ";MT.en.mn="Min Price";MT.hi.mn="न्यूनतम भाव";MT.kn.mx="ಗರಿಷ್ಠ ಬೆಲೆ";MT.en.mx="Max Price";MT.hi.mx="अधिकतम भाव";MT.kn.md="ಸರಾಸರಿ ಬೆಲೆ";MT.en.md="Modal Price";MT.hi.md="औसत भाव";MT.kn.q="ಕ್ವಿಂ";MT.en.q="qtl";MT.hi.q="क्विं";
MT.kn.latest="ಈ ಸ್ಥಳದ ಇತ್ತೀಚಿನ ಲಭ್ಯ ಬೆಲೆ";MT.en.latest="Latest available price for this place";MT.hi.latest="इस स्थान का नवीनतम उपलब्ध भाव";
MT.kn.today="ಇಂದು";MT.en.today="today";MT.hi.today="आज";
MT.kn.yest="ನಿನ್ನೆ";MT.en.yest="yesterday";MT.hi.yest="कल";
MT.kn.dago="ದಿನಗಳ ಹಿಂದೆ";MT.en.dago="days ago";MT.hi.dago="दिन पहले";
MT.kn.nearD="ಈ ಮಾರುಕಟ್ಟೆಯ ಬೆಲೆ ಇಲ್ಲ; ನಿಮ್ಮ ಜಿಲ್ಲೆಯ ಇತರ ಮಾರುಕಟ್ಟೆಗಳನ್ನು ತೋರಿಸಲಾಗಿದೆ.";MT.en.nearD="No price for this exact market; showing other markets in your district.";MT.hi.nearD="इस मंडी का भाव नहीं; आपके जिले की अन्य मंडियां दिखाई गई हैं।";
MT.kn.nearS="ನಿಮ್ಮ ಜಿಲ್ಲೆಯಲ್ಲಿ ಬೆಲೆ ಇಲ್ಲ; ರಾಜ್ಯದ ಇತರ ಮಾರುಕಟ್ಟೆಗಳನ್ನು ತೋರಿಸಲಾಗಿದೆ.";MT.en.nearS="No price in your district; showing other markets in your state.";MT.hi.nearS="आपके जिले में भाव नहीं; राज्य की अन्य मंडियां दिखाई गई हैं।";
MT.kn.cachedn="ನೇರ ಮಾಹಿತಿ ಸಿಗಲಿಲ್ಲ; ಈ ಫೋನ್‌ನಲ್ಲಿ ಉಳಿಸಿದ ಕೊನೆಯ ಬೆಲೆ ತೋರಿಸಲಾಗಿದೆ.";MT.en.cachedn="Live data not found; showing the last price saved on this phone.";MT.hi.cachedn="लाइव डेटा नहीं मिला; इस फोन में सेव किया पिछला भाव दिखाया गया है।";
MT.kn.loc="ಈ ಮಾರುಕಟ್ಟೆ ನಕ್ಷೆ / ಕರೆ";MT.en.loc="Map / call this market";MT.hi.loc="इस मंडी का नक्शा / कॉल";
MT.kn.cont="📞 ಈ ಸ್ಥಳದ ಸಂಪರ್ಕಗಳು";MT.en.cont="📞 Contacts for this place";MT.hi.cont="📞 इस स्थान के संपर्क";
MT.kn.none="ಇತ್ತೀಚಿನ ಬೆಲೆ ಸಿಗಲಿಲ್ಲ. ಕೆಳಗಿನ ಸಂಪರ್ಕಗಳಿಗೆ ಕರೆ ಮಾಡಿ.";MT.en.none="No recent price found. Please call the contacts below.";MT.hi.none="हाल का भाव नहीं मिला। नीचे दिए संपर्कों पर कॉल करें।";

var DAYS_BACK=10;
function ddmmyyyy(d){function z(n){return(n<10?"0":"")+n}return z(d.getDate())+"/"+z(d.getMonth()+1)+"/"+d.getFullYear()}
function parseD(s){var p=String(s||"").split("/");return p.length==3?new Date(+p[2],+p[1]-1,+p[0]):null}
function ago(s){var d=parseD(s);if(!d)return"";var n=new Date();n=new Date(n.getFullYear(),n.getMonth(),n.getDate());var k=Math.round((n-d)/864e5);
 return k<=0?mt("today"):k==1?mt("yest"):k+" "+mt("dago")}
function pick(rs,w,ap){return rs.filter(function(r){var c=(r.commodity||"").toLowerCase();return w.some(function(x){return c.indexOf(x)>-1})&&(!ap||(r.market||"").toLowerCase().indexOf(ap)>-1)})}
function dedup(rs){var seen={};return rs.filter(function(r){var k=[r.market,r.district,r.commodity,r.variety,r.arrival_date,r.modal_price].join("|");if(seen[k])return false;seen[k]=true;return true})}

function latestPrice(st,ds,ap,w){return Promise.resolve(null)}
function fetchPrices(st,ds){
 var e=encodeURIComponent;
 return fetch("/.netlify/functions/prices?state="+e(st)+(ds?"&district="+e(ds):"")+
   "&crop="+e($("mCrop").value))
  .then(function(r){if(!r.ok)throw new Error("Price service unavailable");return r.json()})
  .then(function(j){return{records:(j&&j.records)||[],lvl:j&&j.scope==="state-fallback"?"nearS":"exact"}})
}
var REF={tomato:[1200,2400,1800],cotton:[6800,7650,7200],onion:[1500,2800,2100],ragi:[3200,3900,3600],groundnut:[5400,6500,6100],maize:[2100,3100,2600],paddy:[2300,3350,2850]};
MT.kn.refn="ℹ️ ಇದು ಪರಿಶೀಲಿಸದ ಉಲ್ಲೇಖ ಅಂದಾಜು ಮಾತ್ರ; ಅಧಿಕೃತ APMC ದರವಲ್ಲ. ನಿಖರ ಬೆಲೆಗೆ Agmarknet ನೋಡಿ.";
MT.en.refn="ℹ️ Illustrative reference only — NOT a verified APMC quote. Live market data was not found. Check official Agmarknet for exact rates.";
MT.hi.refn="ℹ️ यह केवल अप्रमाणित संदर्भ अनुमान है, आधिकारिक मंडी भाव नहीं। सटीक भाव के लिए Agmarknet देखें।";
function refPrice(st,ds,ap){var w=words($("mCrop").value),k=null;
 for(var key in REF){if(w.some(function(x){return x&&(x.indexOf(key)>-1||key.indexOf(x)>-1)})){k=key;break}}
 if(!k)return "";var v=REF[k];
 function bx(l,x,c){return "<div style='flex:1;min-width:100px;padding:8px;border-radius:8px;background:"+c+"'><small>"+l+"</small><br><b>₹"+x+" / "+mt("q")+"</b></div>"}
 return "<div class='card' style='margin:10px 0'><b>🏛️ "+esc(ds||st)+" APMC"+(ap?" - "+esc($("mApmc").value.trim()):"")+" ("+esc(st)+")</b><br><small>"+esc($("mCrop").value)+"</small>"+
 "<div style='display:flex;gap:8px;flex-wrap:wrap;margin-top:8px'>"+bx(mt("mn"),v[0],"#e8f5e9")+bx(mt("mx"),v[1],"#e8f5e9")+bx(mt("md"),v[2],"#fff4d6")+"</div>"+
 "<small style='display:block;margin-top:8px'>"+mt("refn")+"</small></div>"}

function showPrices(res,st,ds,cached){var rs=res.rows.slice(),crop=$("mCrop").value;
 rs.sort(function(a,b){var da=parseD(a.arrival_date),db=parseD(b.arrival_date),x=(db?+db:0)-(da?+da:0);return x||((+b.modal_price||0)-(+a.modal_price||0))});
 var top=rs[0].arrival_date,
 mv=rs.filter(function(r){return r.arrival_date==top}).map(function(r){return +r.modal_price||0}).filter(function(x){return x>0}),
 avg=mv.length?Math.round(mv.reduce(function(a,b){return a+b},0)/mv.length):0,
 note=cached?mt("cachedn"):res.lvl=="nearD"?mt("nearD"):res.lvl=="nearS"?mt("nearS"):"",
 ban="<div class='card' style='background:#fff4d6;color:#3b2f00'>📅 <b>"+mt("latest")+": "+esc(top||"-")+(top?" ("+esc(ago(top))+")":"")+"</b>"+(note?"<br><small>"+esc(note)+"</small>":"")+"</div>",
 big=avg?"<div class='card' style='font-size:1.2em'>💰 <b>"+esc(crop)+"</b>: "+mt("avg")+" <b>₹"+avg+"</b> "+mt("pq")+"<br><small>"+mt("rng")+": ₹"+Math.min.apply(null,mv)+" – ₹"+Math.max.apply(null,mv)+"</small></div>":"";
 function bx(l,v,c){return "<div style='flex:1;min-width:100px;padding:8px;border-radius:8px;background:"+c+"'><small>"+l+"</small><br><b>₹"+esc(v||"-")+" / "+mt("q")+"</b></div>"}
 $("mOut").innerHTML=ban+big+"<p><b>"+esc(crop)+"</b> — "+esc(st)+(ds?", "+esc(ds):"")+"<br><small>"+mt("unit")+"</small></p><div class='pc'>"+
  rs.map(function(r){var q=(r.market||"")+" APMC "+(r.district||"")+" "+st;
   return "<div class='card' style='margin:10px 0'><b>🏛️ "+esc(r.market||"")+" ("+esc(r.district||"")+")</b><br><small>"+esc((r.commodity||"")+(r.variety&&r.variety!="Other"?" – "+r.variety:""))+" • 📅 "+esc(r.arrival_date||"")+" ("+esc(ago(r.arrival_date))+")</small>"+
   "<div style='display:flex;gap:8px;flex-wrap:wrap;margin-top:8px'>"+bx(mt("mn"),r.min_price,"#e8f5e9")+bx(mt("mx"),r.max_price,"#e8f5e9")+bx(mt("md"),r.modal_price,"#fff4d6")+"</div>"+
   "<small style='display:block;margin-top:8px'>📍 <a target='_blank' rel='noopener' href='"+mp(q)+"'>"+mt("loc")+"</a></small></div>"}).join("")+"</div>"}

function searchPrice(){var out=$("mOut"),
 st=$("mState").value,ds=$("mDist").value.replace(/\s*\(.*\)/,""),ap=$("mApmc").value.trim().toLowerCase(),w=words($("mCrop").value),
 ck="km_px|"+$("mCrop").value+"|"+st+"|"+ds;
 out.innerHTML="<div class='card'>"+mt("load")+"</div>";mc();
 fetchPrices(st,ds).catch(function(){return{}}).then(function(j){
  var all=j.records||[],rs=pick(all,w,ap),lv=j.lvl||"exact";
  if(!rs.length&&ap){rs=pick(all,w,"");lv="nearD"}
  if(rs.length)return{rows:rs,lvl:lv};
  return latestPrice(st,ds,ap,w)}).then(function(res){
  if(res){try{localStorage.setItem(ck,JSON.stringify(res))}catch(e){}showPrices(res,st,ds,false);return}
  var c=null;try{c=JSON.parse(localStorage.getItem(ck)||"null")}catch(e){}
  if(c&&c.rows&&c.rows.length){showPrices(c,st,ds,true);return}
  out.innerHTML=refPrice(st,ds,ap)||"<div class='card'>"+mt("none")+"</div>"
 }).catch(function(){out.innerHTML=refPrice(st,ds,ap)||"<div class='card'>"+mt("none")+"</div>"})}

/* soil */
var rec=JSON.parse(localStorage.getItem("km_recs")||"[]"),last=null;
function lvl(v,a,b){return v<a?"low":v>b?"high":"ok"}
function testSoil(){var v={pH:+$("pH").value,N:+$("N").value,P:+$("P").value,K:+$("K").value};
 if($("pH").value===""||$("N").value===""||$("P").value===""||$("K").value===""){alert("pH, N, P, K ?");return}
 var L={pH:lvl(v.pH,6.5,7.5),N:lvl(v.N,280,560),P:lvl(v.P,23,56),K:lvl(v.K,140,280)};
 var a=[];if(L.pH=="low")a.push(t("aPhLow"));if(L.pH=="high")a.push(t("aPhHigh"));if(L.N=="low")a.push(t("aN"));if(L.P=="low")a.push(t("aP"));if(L.K=="low")a.push(t("aK"));
 if(L.N=="high"||L.P=="high"||L.K=="high")a.push(t("aHigh"));if(!a.length)a.push(t("aGood"));
 var so=SOILS[$("sType").value];
 $("rF").textContent=$("fName").value||"-";$("rS").textContent=so[lang];
 $("rTiles").innerHTML=["pH","N","P","K"].map(function(k){return '<div class="tile">'+k+'<b class="'+L[k]+'">'+v[k]+'</b>'+t(L[k])+'</div>'}).join("");
 $("rAdv").innerHTML=a.map(function(x){return "<li>"+x+"</li>"}).join("");$("rCrops").textContent=so.c;$("sOut").style.display="block";
 var n=new Date();last={d:n.toLocaleDateString(),tm:n.toLocaleTimeString(),f:($("fName").value||"-")+" "+($("fSurvey").value||""),s:so.en,pH:v.pH,N:v.N,P:v.P,K:v.K,a:a.join(" ")};
 rec.push(last);localStorage.setItem("km_recs",JSON.stringify(rec));showLabs();$("sOut").scrollIntoView({behavior:"smooth"})}

function renderRows(){$("rows").innerHTML=rec.map(function(r,i){return "<tr><td>"+(i+1)+"</td><td>"+r.d+"</td><td>"+r.tm+"</td><td>"+r.f+"</td><td>"+r.s+"</td><td>"+r.pH+"</td><td>"+r.N+"</td><td>"+r.P+"</td><td>"+r.K+"</td><td>"+r.a+"</td><td><button class='sec' onclick='del("+i+")'>🗑️</button></td></tr>"}).join("")}
function del(i){rec.splice(i,1);localStorage.setItem("km_recs",JSON.stringify(rec));renderRows()}
function clearAll(){if(confirm("Delete all?")){rec=[];localStorage.setItem("km_recs","[]");renderRows()}}
function rows(all){var src=all||!last?rec:[last];return [["Date","Time","Farmer","Soil","pH","N","P","K","Advice"]].concat(src.map(function(r){return [r.d,r.tm,r.f,r.s,r.pH,r.N,r.P,r.K,r.a]}))}
function exportXlsx(all){var ws=XLSX.utils.aoa_to_sheet(rows(all)),wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,"SoilTests");XLSX.writeFile(wb,"KrishiMitra_SoilTests.xlsx")}
function exportCsv(){var c=rows(true).map(function(r){return r.map(function(x){return '"'+String(x).replace(/"/g,'""')+'"'}).join(",")}).join("\n"),a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff"+c],{type:"text/csv"}));a.download="KrishiMitra_SoilTests.csv";a.click()}

/* soil labs & market contacts */
function mp(q){return "https://www.google.com/maps/search/"+encodeURIComponent(q)}
function userLabs(){try{return JSON.parse(localStorage.getItem("km_labs")||"[]")}catch(e){return[]}}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function contactsHTML(s,dn,add){var d=(dn||"").replace(/\s*\(.*\)/,""),p=d||s,
 m=LABS.concat(userLabs()).filter(function(l){return l.s==s&&(!dn||l.d==dn)}),h="";
 if(m.length){h+="<h4>"+t("ver")+"</h4>"+m.map(function(l){return '<div class="card"><b>'+esc(l.n)+'</b><br>'+esc(l.a||"")+'<br>📱 <a href="tel:'+esc(l.p)+'">'+esc(l.p)+'</a></div>'}).join("")}
 h+="<h4>🗺️ "+t("maps")+"</h4><ul style='line-height:2'>"+
 [["🏛️ APMC / Mandi yard","APMC market yard "+p+" "+s],["🧪 Soil testing laboratory","soil testing laboratory "+p+" "+s],["🏛️ Govt soil testing lab (Agriculture Dept)","soil testing lab Department of Agriculture "+p],["🌱 Krishi Vigyan Kendra (KVK)","Krishi Vigyan Kendra "+p+" "+s],["🏢 Raitha Samparka Kendra / Joint Director of Agriculture","Raitha Samparka Kendra "+p]]
 .map(function(x){return '<li><a target="_blank" rel="noopener" href="'+mp(x[1])+'">'+x[0]+' – '+esc(p)+'</a></li>'}).join("")+"</ul>"+
 "<p>📞 <b>"+t("kcc")+":</b> <a href='tel:18001801551'>"+KCC+"</a><br>🏛️ <a target='_blank' rel='noopener' href='https://soilhealth.dac.gov.in/'>soilhealth.dac.gov.in</a></p>"+
 (add?"<details><summary>"+t("addc")+"</summary><div style='display:grid;gap:6px;max-width:340px;margin-top:8px'><input id='cN' placeholder='Name'><input id='cP' placeholder='Phone' inputmode='tel'><input id='cA' placeholder='Address'><button onclick='addLab()'>💾 Save</button></div></details>":"");
 return h}
function showLabs(){$("lOut").innerHTML=contactsHTML($("lState").value,$("lDist").value,true)}
function mc(){var e=$("mContacts");if(e)e.innerHTML="<div class='card'><h3>"+mt("cont")+"</h3>"+contactsHTML($("mState").value,$("mDist").value,false)+"</div>"}
function addLab(){var n=$("cN").value.trim(),p=$("cP").value.trim();if(!n||!p){alert("Name & phone");return}
 var u=userLabs();u.push({s:$("lState").value,d:$("lDist").value,n:n,p:p,a:$("cA").value.trim()});localStorage.setItem("km_labs",JSON.stringify(u));showLabs()}

setLang(lang);go(0);showLabs();
