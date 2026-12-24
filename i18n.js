/* Interface strings. To add a language: add a block with the same keys, and its code to LANGS. */
const LANGS={en:{label:"English",dir:"ltr"},dv:{label:"ދިވެހި",dir:"rtl"}};
const STR={
en:{site:"Dawnline",madeBy:"Made by Fathimath Malaak Jaufar",light:"Light mode",dark:"Dark mode",toLight:"Switch to light mode",toDark:"Switch to dark mode",
 textSize:"Text size",smaller:"Make text smaller",larger:"Make text larger",reset:"Reset text size (now {p}%)",langBtn:"ދިވެހި",langAria:"Switch language to Dhivehi",about:"About",
 chooseTab:"Choose a section",loading:"Loading headlines…",loadFail:"Could not load news. Please try again.",retry:"Try again",empty:"No stories here right now.",
 tabNews:"{c} news",readAt:"Read at {s}",minAgo:"{n} min ago",hAgo:"{n} h ago",
 filter:"Show",fAll:"All",fDv:"Dhivehi",fEn:"English",translated:"Translated",showOrig:"Show original",showDv:"Show Dhivehi",
 searchPh:"Search headlines or sources…",clearSearch:"Clear search",bentoView:"Grid view",listView:"List view",saved:"Saved",saveStory:"Save story",savedEmpty:"No saved stories yet. Tap the bookmark icon on any card to save it for later.",
 livePulse:"Auto-updates every 30m",breaking:"Latest Pulse",storiesCount:"{n} stories",featuredStory:"Featured Lead",
 headerStatus:"{n} stories · {d}",gaugeTitle:"Today vs recent average",gaugeHint:"Stories published today compared with the average daily count from the loaded feed.",
 gaugeToday:"Today",gaugeAvg:"7-day avg",gaugeMax:"Scale",trendTitle:"Story trend",trendDays:"7 days",trendHint:"Article counts by publish date from the loaded feed.",
 deckTitle:"Top stories",deckPrev:"Previous featured story",deckNext:"Next featured story",quickTitle:"Quick sections",
 pagePrev:"Previous page",pageNext:"Next page",pageLabel:"Story pages",openStory:"Open story",
 viewListAria:"Show stories as a list",viewGridAria:"Show stories as a grid",noTrend:"Not enough dated stories to draw a 7-day trend.",
 overviewTitle:"About Dawnline",overviewBody:"Maldives local headlines together with world news, tech, science, courses and announcements, refreshed from public feeds every 30 minutes.",
 kpiTotal:"Total stories",kpiToday:"Stories today",kpiSources:"Active sources",kpiCats:"Categories",
 sourcesTitle:"Outlets in this feed",allSources:"All outlets",filterSource:"Filter by {s}",
 bandKicker:"Live coverage",bandTitle:"Featured desk",bandCopy:"Top stories from the current section, with a real 7-day count from the loaded feed.",
 showcaseKicker:"Sections",showcaseTitle:"Browse the desk",showcaseSub:"Open a section to read its latest stories.",
 showcasePrev:"Previous sections",showcaseNext:"Next sections",storiesIn:"{n} stories",
 feedKicker:"The feed",feedTitle:"Latest stories",leadBadge:"Lead story",
 footerExplore:"Explore",footerDesk:"Desk",footerAbout:"About Dawnline",
 navHome:"News",clearFilter:"Clear filter",skipStories:"Skip to stories",
 contact:"Contact:",email:"Email",srcNote:"Headlines and links come from each outlet's public RSS feed or headline page (Sun, Mihaaru, Avas, Edition, Raajje); full stories belong to the named source.",
 updated:"Updated {t}. Refreshes every 30 minutes.",
 popTitle:"World Population",popLive:"World population (live estimate)",popBirths:"Births this year (estimate)",popDeaths:"Deaths this year (estimate)",popGrowth:"Population growth this year (estimate)",
 popNote:"These are <strong>estimates</strong>, not exact counts. They start from the World Bank's {y} figure ({b}) and add the {gy} growth rate ({g}% a year), birth rate ({br} per 1,000) and death rate ({dr} per 1,000).",
 source:"Source:",mvPop:"Maldives population (World Bank, {y})",mvGrowth:"Growth {g}% a year ({y}).",other:"Other facts (World Bank, {y})",life:"Life expectancy worldwide:",years:"years",urban:"People living in cities:",top:"Most populated countries (World Bank, {y})",
 tabs:{Maldives:"Maldives",Courses:"Courses & Announcements",Tech:"Tech & Gadgets",Science:"Science & Discoveries",Population:"World Population",World:"World",UK:"UK",USA:"USA",India:"India","Sri Lanka":"Sri Lanka",Pakistan:"Pakistan",UAE:"UAE",Australia:"Australia"},
 cats:{}},
dv:{site:"ޑޯންލައިން",madeBy:"ހެދީ: ފާތިމަތު މަލާކް ޖައުފަރު",light:"ލައިޓް މޯޑް",dark:"ޑާކް މޯޑް",toLight:"ލައިޓް މޯޑަށް ބަދަލުކުރޭ",toDark:"ޑާކް މޯޑަށް ބަދަލުކުރޭ",
 textSize:"އަކުރުގެ ސައިޒު",smaller:"އަކުރު ކުޑަކުރޭ",larger:"އަކުރު ބޮޑުކުރޭ",reset:"އަކުރުގެ ސައިޒު އަސްލަށް ގެނޭ (މިހާރު {p}%)",langBtn:"English",langAria:"Switch language to English",about:"ތަޢާރަފު",
 chooseTab:"ބައެއް ހޮވާ",loading:"ސުރުޚީތައް ލޯޑުވަނީ…",loadFail:"ޚަބަރުތައް ލޯޑެއް ނުވި. އަލުން މަސައްކަތްކޮށްލައްވާ.",retry:"އަލުން މަސައްކަތްކޮށްލައްވާ",empty:"މިވަގުތު މިބައިގައި ޚަބަރެއް ނެތް.",
 tabNews:"{c} ޚަބަރު",readAt:"{s} ގައި ކިޔާލާ",minAgo:"{n} މިނިޓު ކުރިން",hAgo:"{n} ގަޑިއިރު ކުރިން",
 filter:"ދައްކާ",fAll:"ހުރިހާ",fDv:"ދިވެހި",fEn:"އިނގިރޭސި",translated:"ތަރުޖަމާ",showOrig:"އަސްލު ބަލާ",showDv:"ދިވެހިން ބަލާ",
 searchPh:"ސުރުޚީ ނުވަތަ ނޫސް ހޯދާ…",clearSearch:"ފޮހެލާ",bentoView:"ގްރިޑް ގޮތަށް",listView:"ލިސްޓް ގޮތަށް",saved:"ރައްކާކުރި",saveStory:"ޚަބަރު ރައްކާކުރޭ",savedEmpty:"ރައްކާކޮށްފައިވާ ޚަބަރެއް ނެތް.",
 livePulse:"ކޮންމެ 30 މިނިޓަކުން އާވޭ",breaking:"އެންމެ ފަހުގެ",storiesCount:"{n} ޚަބަރު",featuredStory:"ޚާއްޞަ ޚަބަރު",
 headerStatus:"{n} ޚަބަރު · {d}",gaugeTitle:"މިއަދާއި ކުރީގެ އެވްރެޖް",gaugeHint:"މިއަދު ޝާއިޢުވި ޚަބަރުތައް، ލޯޑުވެފައިވާ ފީޑުގެ ދުވަހެއްގެ އެވްރެޖާ އަޅައިގަނެއެވެ.",
 gaugeToday:"މިއަދު",gaugeAvg:"7 ދުވަސް އެވްރެޖް",gaugeMax:"ސްކޭލް",trendTitle:"ޚަބަރުގެ ޓްރެންޑް",trendDays:"7 ދުވަސް",trendHint:"ލޯޑުވެފައިވާ ފީޑުން ޝާއިޢުވި ތާރީޚުން ޚަބަރުގެ އަދަދު.",
 deckTitle:"މުހިންމު ޚަބަރުތައް",deckPrev:"ކުރީގެ ޚާއްޞަ ޚަބަރު",deckNext:"ދެން އޮތް ޚާއްޞަ ޚަބަރު",quickTitle:"އަވަސް ބައިތައް",
 pagePrev:"ކުރީގެ ޞަފްޙާ",pageNext:"ދެން އޮތް ޞަފްޙާ",pageLabel:"ޚަބަރު ޞަފްޙާތައް",openStory:"ޚަބަރު ހުޅުވާ",
 viewListAria:"ޚަބަރު ލިސްޓް ގޮތަށް ދައްކާ",viewGridAria:"ޚަބަރު ގްރިޑް ގޮތަށް ދައްކާ",noTrend:"7 ދުވަހުގެ ޓްރެންޑް ދައްކާން ފުދޭވަރުގެ ޚަބަރެއް ނެތް.",
 overviewTitle:"ޑޯންލައިން ތަޢާރަފު",overviewBody:"ދިވެހިރާއްޖޭގެ ލޯކަލް ޚަބަރާއި ދުނިޔޭގެ ޚަބަރު، ޓެކް، ސައިންސް، ކޯސްތަކާއި އިޢުލާންތައް ކޮންމެ 30 މިނިޓަކުން އާކޮށްދެއެވެ.",
 kpiTotal:"ޖުމްލަ ޚަބަރު",kpiToday:"މިއަދުގެ ޚަބަރު",kpiSources:"މަސްދަރުތައް",kpiCats:"ބައިތައް",
 sourcesTitle:"މި ފީޑުގައިވާ ނޫސްތައް",allSources:"ހުރިހާ ނޫސް",filterSource:"{s} އިން ފިލްޓަރުކުރޭ",
 bandKicker:"ލައިވް ކަވަރޭޖް",bandTitle:"ޚާއްޞަ ޑެސްކް",bandCopy:"މި ބައިގެ މުހިންމު ޚަބަރާއި، ލޯޑުވެފައިވާ ފީޑުގެ 7 ދުވަހުގެ އަދަދު.",
 showcaseKicker:"ބައިތައް",showcaseTitle:"ޑެސްކް ބަލާ",showcaseSub:"އެންމެ ފަހުގެ ޚަބަރު ކިޔަން ބައެއް ހުޅުވާ.",
 showcasePrev:"ކުރީގެ ބައިތައް",showcaseNext:"ދެން އޮތް ބައިތައް",storiesIn:"{n} ޚަބަރު",
 feedKicker:"ފީޑް",feedTitle:"އެންމެ ފަހުގެ ޚަބަރު",leadBadge:"ފުރަތަމަ ޚަބަރު",
 footerExplore:"ހޯދާ",footerDesk:"ޑެސްކް",footerAbout:"ޑޯންލައިން ތަޢާރަފު",
 navHome:"ޚަބަރު",clearFilter:"ފިލްޓަރު ފޮހެލާ",skipStories:"ޚަބަރުތަކަށް ދޭ",
 contact:"ގުޅުއްވުމަށް:",email:"އީމެއިލް",srcNote:"ސުރުޚީތަކާއި ލިންކުތައް ނަގަނީ ކޮންމެ ނޫހެއްގެ ޢާއްމު RSS ފީޑު ނުވަތަ ސުރުޚީގެ ޞަފްޙާއިން (ސަން، މިހާރު، އަވަސް، އެޑިޝަން، ރާއްޖެ). ފުރިހަމަ ޚަބަރުތައް ނިސްބަތްވަނީ އެ ނޫސްތަކަށް.",
 updated:"އަޕްޑޭޓްކުރީ {t}. ކޮންމެ 30 މިނިޓަކުން އާވޭ.",
 popTitle:"ދުނިޔޭގެ އާބާދީ",popLive:"ދުނިޔޭގެ އާބާދީ (ލައިވް އަންދާޒާ)",popBirths:"މިއަހަރު އުފަންވި ކުދިން (އަންދާޒާ)",popDeaths:"މިއަހަރު މަރުވި މީހުން (އަންދާޒާ)",popGrowth:"މިއަހަރު އާބާދީ އިތުރުވި މިންވަރު (އަންދާޒާ)",
 popNote:"މިއީ <strong>އަންދާޒާ</strong>، ސީދާ އަދަދުތަކެއް ނޫން. ވޯލްޑް ބޭންކުގެ {y} ވަނަ އަހަރުގެ އަދަދު ({b}) އިން ފަށައިގެން، {gy} ގެ ކުރިއެރުމުގެ ރޭޓު (އަހަރަކު {g}%)، އުފަންވުމުގެ ރޭޓު (1,000 އަކަށް {br}) އަދި މަރުވުމުގެ ރޭޓު (1,000 އަކަށް {dr}) ބޭނުންކޮށްގެން ހިސާބުކުރެވިފައި.",
 source:"މަސްދަރު:",mvPop:"ދިވެހިރާއްޖޭގެ އާބާދީ (ވޯލްޑް ބޭންކް، {y})",mvGrowth:"އަހަރަކު {g}% އިތުރުވޭ ({y}).",other:"އެހެނިހެން މަޢުލޫމާތު (ވޯލްޑް ބޭންކް، {y})",life:"ދުނިޔޭގެ އާއްމު އުމުރު:",years:"އަހަރު",urban:"ސިޓީތަކުގައި ދިރިއުޅޭ މީހުން:",top:"އެންމެ ގިނަ އާބާދީ ހުރި ޤައުމުތައް (ވޯލްޑް ބޭންކް، {y})",
 tabs:{Maldives:"ދިވެހިރާއްޖެ",Courses:"ކޯސްތަކާއި އިޢުލާންތައް",Tech:"ޓެކް އަދި ގެޖެޓްސް",Science:"ސައިންސާއި ހޯދުންތައް",Population:"ދުނިޔޭގެ އާބާދީ",World:"ދުނިޔެ",UK:"ޔޫކޭ",USA:"އެމެރިކާ",India:"އިންޑިއާ","Sri Lanka":"ސްރީ ލަންކާ",Pakistan:"ޕާކިސްތާން",UAE:"ޔޫއޭއީ",Australia:"އޮސްޓްރޭލިއާ"},
 cats:{"Top stories":"މުހިއްމު ޚަބަރު",World:"ދުނިޔެ","Science & Tech":"ސައިންސް އަދި ޓެކް",Gadgets:"ގެޖެޓްސް",Phones:"ފޯނު",Tech:"ޓެކް",Announcements:"އިޢުލާން","Courses & admissions":"ކޯސް އަދި އެޑްމިޝަން",Education:"ތަޢުލީމު",UK:"ޔޫކޭ",Discoveries:"ހޯދުންތައް",Space:"ޖައްވު",Business:"ވިޔަފާރި"}}
};
let safeGet=(k,fb)=>{try{return localStorage.getItem(k)||fb}catch(e){return fb}};
let safeSet=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let LANG=LANGS[safeGet("lang","en")]?safeGet("lang","en"):"en";
if(window.BRAND){if(BRAND.name)STR.en.site=BRAND.name;if(BRAND.nameDv)STR.dv.site=BRAND.nameDv;}

function t(k,v){let s=(STR[LANG][k]??STR.en[k]??k);for(const x in v||{})s=s.split("{"+x+"}").join(v[x]);return s}
function setLangAttrs(){const h=document.documentElement;h.lang=LANG;h.dir=LANGS[LANG].dir}
setLangAttrs();
