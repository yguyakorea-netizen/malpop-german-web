/* MalPop German v2.1 — app logic
   Pure vanilla JS. No external requests, no CDN (Web Speech API only).
   Data files: data-pron.js (45) · data-vocab.js + 9 lazy chunks (7,000 · 35 categories) · data-vibe.js (50) + data-vibe-2.js (+50 → 100) · data-rizz.js (30) + data-rizz-ext.js (+70 → 100) ·
   data-patterns.js + data-patterns-ext.js + data-patterns-ext2.js (5,000 = 4 levels · 2 examples each) · data-survival.js + data-survival-pack2.js + data-survival-ext2.js + data-survival-ext3.js (3,000 · 29 situations) ·
   data-regional.js + data-regional-2.js (400 · AT/CH/BY) · data-textbook.js + data-textbook-2.js (275) · data-connectors-100.js + data-connectors-pack2.js (200, lazy) ·
   16,120 searchable items in total (45 + 7,000 + 100 + 100 + 5,000 + 3,000 + 400 + 275 + 200).
   TTS: v2.7b MP3-first — 378 free-sample clips (audio/sample/*.mp3 · 24 kHz mono 48 kbps · loudnorm −16 LUFS · Sulafat) = 178 (v2.7) + 200 core-200 (Survival 100 · Patterns 100) for first-exposure Sounds/Vocab/Survival/Patterns/Vibe/Rizz/Regional/Textbook/Glue cards (playbackRate 1.0x / 0.8x / 0.75x) → Web Speech API fallback (de-DE / de-AT / de-CH smart voice picker + 10 UI-locale voices for hands-free meanings).
   +8,720 PRO clips (2026-12-31 · 1호기 500 + 2호기 1,000 + 3호기 70 Rizz + 4호기 150 Vibe + 5호기 1,000 + 6호기 1,000 + 7호기 1,000 + 8호기 1,000 + 9호기 1,000 + 10호기 1,000 + 11호기 1,000) live on Backblaze B2 → see B2_AUDIO_MAP below (local audio/sample first → B2 stream → TTS). */
(function () {
  'use strict';

  /* ═══════════════ i18n — 10 learner UI languages: en · ko · ja · zh · es · vi · th · fr · id · pt ═══════════════ */
  var I18N =

{
 "en": {
  "wpText": "de.malpop.com · v2.1",
  "langAria": "Learner language",
  "searchBtn": "Search",
  "searchAria": "Search all tabs",
  "streakOne": "🔥 Day 1 streak",
  "streakMany": "🔥 {n}-day streak",
  "heroTitle": "Speak real German,<br>one pop at a time.",
  "heroSub": "{pron} sounds · {voc} vocab · {vb} vibe · {rz} rizz · {pat} patterns · {surv} survival · {rg} Germany vs Austria vs Switzerland · {tb} textbook vs real · {gw} glue words · {all} searchable items",
  "phonTitle": "Easy Phonetic",
  "phonSample": "« GOO-ten TAHK » style",
  "phonAria": "Easy Phonetic",
  "tabPron": "🔤 Sounds ({pron})",
  "tabVocab": "📚 Vocab ({voc})",
  "tabVibe": "🌡️ Vibe ({vb})",
  "tabPatterns": "🧩 Patterns ({pat})",
  "tabSurvival": "🧳 Survival ({surv})",
  "tabRegional": "🌍 DE vs AT vs CH ({rg})",
  "tabTextbook": "📚 Textbook vs Real ({tb})",
  "tabQuiz": "🎮 Quiz · 5 LV",
  "tabAria": "Modes",
  "pronTitle": "Pronunciation, umlauts & ß — {pron} sounds",
  "pronSub": "Umlauts ä·ö·ü · ß & ss · ch (ich & ach) · the German R · vowel pairs — with 1.0x / 0.8x / 🔁 3x TTS.",
  "pronAll": "All · {n}",
  "pronIpa": "IPA",
  "pronSay": "Say it",
  "pronTip": "How to make the sound",
  "pronEx": "Example sentences",
  "pronPick": "Tap a sound tile to hear it.",
  "pronFoot": "Tip: don't try to say every word perfectly — link the words together like a native. Tap any tile to hear it at 1.0x or 0.8x, or loop it 3 times.",
  "pronG": "Sound group",
  "vocTitle": "Vocab — {voc} essential words",
  "vocSub": "35 categories · 7,000 high-frequency words ({voc}) — the 10 classic topics, der / die / das gender nouns, adjectives and adverbs, plus 10 everyday themes: health, law, farming, tools, children, media, weddings, churches & temples, sound words and counters — and 10 more: business, housing, bank, hospital, delivery, pets, social media, insurance & offices, traffic. Tap 🔊 to hear the word, then the example at 1.0x or 0.8x. ⭐ saves for later.",
  "vocSearch": "Search German or your language…",
  "vocAll": "All · {n}",
  "vocSaved": "⭐ Saved · {n}",
  "vocCount": "{n} words",
  "vocCountOne": "1 word",
  "vocExLabel": "EXAMPLE",
  "vocEmptySearch": "No words match your search. Try another word.",
  "vocEmptySaved": "No saved words yet — tap ⭐ on any word to keep it here.",
  "vocEmptyCat": "No words in this category yet.",
  "metaHint": "{s} SAMPLE · {p} PRO · tap 🔊 to hear it",
  "sample": "SAMPLE",
  "pro": "PRO",
  "tipTag": "TIP",
  "noteTag": "NOTE",
  "vibeTag": "VIBE",
  "listen": "Listen 1.0x",
  "slow": "Slow 0.8x",
  "survLock": "🔒 Unlock with MalPop Pro",
  "survSavedOn": "Saved to your list ⭐",
  "survSavedOff": "Removed from saved",
  "survMore": "Show more · {n} left",
  "starAria": "Save",
  "starAriaOn": "Remove from saved",
  "catAllDesc": "Every category in one list — filter by situation or search in your language.",
  "catSavedDesc": "Your starred items stay on this device (localStorage).",
  "vibeTitle": "Vibe Slider — {vb} temperature trios",
  "vibeSub": "One situation at three temperatures: casual → polite → formal. Drag the slider and hear the difference.",
  "vibeSegAria": "Vibe section",
  "vibeSegSlider": "🌡️ Slider · {vb}",
  "vibeSegRizz": "💘 Rizz · {rz}", "rizzChip": "💘 Rizz · {rz}",
  "vibeCount": "{n} situations",
  "vibeCountOne": "1 situation",
  "vibeEmpty": "No situations in this category yet.",
  "vibeLvCasual": "Lv 1 · Casual",
  "vibeLvPolite": "Lv 2 · Polite",
  "vibeLvFormal": "Lv 3 · Formal",
  "vibeLvCasualSub": "friends · relaxed",
  "vibeLvPoliteSub": "polite · everyday",
  "vibeLvFormalSub": "formal · business",
  "vibeSliderAria": "Temperature: casual, polite or formal",
  "rizzTitle": "💘 Compliments & Openers — {rz} lines",
  "rizzSub": "Wholesome compliments and openers in 3 vibes: cute · smooth · classy. Each card tells you when to use it.",
  "rizzAll": "All · {n}",
  "rizzSaved": "⭐ Saved · {n}",
  "rizzCount": "{n} lines",
  "rizzCountOne": "1 line",
  "rizzTip": "WHEN TO USE",
  "rizzEmpty": "No lines in this vibe yet.",
  "vibeLabBtn": "🌡️ Vibe Lab Quiz",
  "patTitle": "Core Patterns — {pat} formulas",
  "patSub": "Beginner {patB} · Travel/Daily {patT} · Polite/Business {patE} · Everyday {patD}. Swap the slots and speak — every pattern comes with two plug-and-play examples.",
  "patPillAll": "All · {n}",
  "patSearch": "Search patterns or examples…",
  "patCount": "{n} patterns",
  "patCountOne": "1 pattern",
  "patSlotTag": "SLOT",
  "patNuanceTag": "NUANCE",
  "patAllDesc": "All four levels in one list — filter by level, or search in German or your language.",
  "patEmptySearch": "No patterns match your search. Try another word.",
  "survTitle": "Travel Survival — {surv} phrases",
  "survSub": "29 real-life situations — airport, immigration, hotel, restaurant, trains & U-Bahn, café & beer garden, shopping, hospital, emergency, bars, post office, renting, hair salon, boats, church & temple, delivery, accidents, paperwork and weddings — plus bank counter, school, gym, car & parking, police, office, vet, online orders, beach and camping. Tap 🔊 to listen, 🐢 for slow, ⭐ to save.",
  "survAll": "All · {n}",
  "survSaved": "⭐ Saved · {n}",
  "survSearch": "Search German or your language…",
  "survClear": "Clear search",
  "survCount": "{n} phrases",
  "survCountOne": "1 phrase",
  "survEmptySearch": "No phrases match your search. Try another word.",
  "survEmptySaved": "No saved phrases yet — tap ⭐ on any phrase to keep it here.",
  "survEmptyCat": "No phrases in this category yet.",
  "dialTitle": "Germany vs Austria vs Switzerland — {rg} comparisons",
  "dialSub": "Standard German vs Austria · Switzerland · Bavaria. Same meaning, different words — and sounds.",
  "dialAll": "All · {n}",
  "dialMeaning": "What it means",
  "dialEmpty": "No comparisons in this region yet.",
  "dialUs": "Standard German",
  "textbookTitle": "Textbook vs Real German — {tb} cards",
  "textbookSub": "What the textbook teaches… and what native speakers actually say. Original lines only.",
  "textbookTextbook": "Textbook",
  "textbookReal": "Real life",
  "quizTitle": "5-Level Survival Quiz",
  "quizSub": "Five levels, 8 questions each: vocab → café & shopping → travel & hotel → DE vs AT vs CH → textbook vs real. Instant feedback and a shareable result card.",
  "quizLvBadge": "LV {n}",
  "quizLv1Name": "Vocabulary",
  "quizLv2Name": "Café & Shopping",
  "quizLv3Name": "Travel & Hotels",
  "quizLv4Name": "DE vs AT vs CH",
  "quizLv5Name": "Textbook vs Real",
  "quizLv1Desc": "8 questions · what does this word mean?",
  "quizLv2Desc": "8 questions · order, pay and shop",
  "quizLv3Desc": "8 questions · airports, hotels and trains",
  "quizLv4Desc": "8 questions · what would an Austrian or Swiss speaker say?",
  "quizLv5Desc": "8 questions · what would a native really say?",
  "quizStart": "Start",
  "quizBest": "Best {s}/{n}",
  "quizNoBest": "Not played yet",
  "quizBack": "Back to levels",
  "quizQof": "{i} / {n}",
  "quizScore": "Score {s}",
  "quizPromptMeaning": "What does this mean?",
  "quizPromptPhrase": "Which phrase do you use here?",
  "quizPromptWord": "Which word means “{m}”?",
  "quizPromptRegional": "How would a {r} speaker say this?",
  "quizPromptTextbook": "What would a native speaker really say?",
  "quizCorrect": "Correct! 🎉",
  "quizWrong": "Not quite — the answer is highlighted.",
  "quizNext": "Next →",
  "quizSeeResult": "See result →",
  "quizResultTitle": "Level complete!",
  "quizResultScore": "{s} / {n} correct",
  "quizResultPerfect": "Flawless! You speak like a local.",
  "quizResultGreat": "Great — your German is really growing.",
  "quizResultGood": "Nice work — review the SAMPLE cards and try again.",
  "quizResultTry": "Good start — browse the tab and come back stronger.",
  "quizShare": "Share result",
  "quizShareCopied": "Copied to clipboard!",
  "quizPlayAgain": "Play again",
  "quizNextLevel": "Next level →",
  "quizAllLevels": "← All levels",
  "quizShareTitle": "MalPop German — Survival Quiz",
  "quizShareLine": "{lv} {name}: {s}/{n}",
  "quizRankPerfect": "Perfect Score",
  "quizRankGreat": "Almost Perfect",
  "quizRankGood": "Travel Ready",
  "quizRankLow": "Rookie Explorer",
  "proTitle": "MalPop Pro",
  "proSub": "Unlock every PRO word, phrase, pattern, regional card, textbook-vs-real card, vibe set and rizz line.",
  "priceMonthly": "Monthly",
  "priceMonthlySub": "Cancel anytime",
  "priceYearly": "Yearly",
  "priceYearlySub": "7-day trial at launch · $4.17/mo",
  "saveBadge": "SAVE 40%",
  "priceLifetime": "Launch Lifetime",
  "priceLifetimeSub": "Launch price · keep forever",
  "perMo": "/mo",
  "perYr": "/yr",
  "once": "once",
  "proCta": "Pro opens at Google Play launch",
  "proFine": "This web preview is open to browse. Pro unlocks with Google Play billing when the app launches.",
  "proNoteGeneric": "PRO items unlock with MalPop Pro at launch. Everything marked SAMPLE is yours to explore now.",
  "qaUnlock": "QA preview: unlock everything on this device",
  "qaLock": "QA preview: lock again",
  "proUnlockedToast": "Pro preview is on — every PRO item is unlocked.",
  "proLockedToast": "Pro preview off — SAMPLE limits restored.",
  "soonToast": "Pro opens at launch — enjoy the SAMPLE items for now.",
  "close": "Close",
  "footTerms": "Terms: educational preview. SAMPLE items are open to browse; PRO items unlock with MalPop Pro. All phrases are original content, not copied from textbooks, shows or any publisher.",
  "footPrivacy": "Privacy Policy",
  "footContact": "Contact",
  "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop German v2.1",
  "ttsUnsupported": "Speech is not available on this browser — read the phonetic guide aloud instead.",
  "ttsNoVoice": "🔈 No voice for this language on this device yet — using the default. Add voices in your device's text-to-speech settings.",
  "loop3": "🔁 3x",
  "loop3Aria": "Play 3 times: 1.0x, 0.8x, 1.0x",
  "loopStopAria": "Stop repeat",
  "gsearchTitle": "🔍 Search everything",
  "gsearchPh": "Search German or your language…",
  "gsearchHint": "{n} matches across all tabs",
  "gsearchEmpty": "No matches — try another word.",
  "gsearchStart": "Type a word in German or your language to search every tab at once.",
  "gsearchGo": "Open tab",
  "gsPron": "🔤 Sounds",
  "gsVocab": "📚 Vocab",
  "gsVibe": "🌡️ Vibe",
  "gsRizz": "💘 Rizz",
  "gsPatterns": "🧩 Patterns",
  "gsSurvival": "🧳 Survival",
  "gsRegional": "🌍 DE vs AT vs CH",
  "gsTextbook": "📚 Textbook vs Real",
  "srcPron": "Sounds",
  "srcVocab": "Vocab",
  "srcSurvival": "Survival",
  "srcPatterns": "Patterns",
  "srcVibe": "Vibe",
  "srcRizz": "Rizz",
  "srcRegional": "DE vs AT vs CH",
  "srcTextbook": "Textbook vs Real",
  "srcQuiz": "Quiz",
  "proNoteVocab": "PRO words ({vocP} of {voc}) unlock with MalPop Pro. {vocS} SAMPLE words are open now.",
  "proNoteVibe": "PRO vibe sets ({vbP} of {vb}) unlock with MalPop Pro. {vbS} SAMPLE sets — the first in every category — are open now.",
  "proNoteRizz": "PRO rizz lines ({rzP} of {rz}) open with MalPop Pro. The {rzS} SAMPLE lines (2 per group) are open right now.",
  "proNotePatterns": "PRO patterns ({patP} of {pat}) unlock with MalPop Pro. {patS} SAMPLE patterns are open now.",
  "proNoteSurvival": "PRO phrases ({survP} of {surv}) unlock with MalPop Pro. {survS} SAMPLE phrases — 5–6 in every category — are open now.",
  "proNoteRegional": "PRO regional cards ({rgP} of {rg}) unlock with MalPop Pro. {rgS} SAMPLE cards — 6 in every region — are open now.",
  "proNoteTextbook": "PRO textbook-vs-real cards ({tbP} of {tb}) unlock with MalPop Pro. {tbS} SAMPLE cards are open now.",
  "proF8t": "Vocabulary · Patterns · Survival · Regional · Textbook vs Real — every PRO card",
  "proF8s": "SAMPLE items are open now",
  "emgTitle": "Emergency numbers — tap to call",
  "emg911": "US · Police · Fire · Ambulance",
  "emg999": "UK · Emergency (Police · Fire · Ambulance)",
  "emg112": "Europe · Emergency (all services)",
  "emgNote": "Tap to call from your phone. If you are in danger right now, call the local emergency number first.",
  "ewTitle": "9:16 travel emergency wallpaper",
  "ewSub": "Lock-screen size (1080×1920) with the emergency numbers, your allergies and your hotel address — saved as a PNG.",
  "ewPeanut": "No peanuts",
  "ewPork": "No pork",
  "ewShellfish": "No shellfish",
  "ewMild": "Mild · not spicy",
  "ewVeg": "Vegetarian",
  "ewPlacePh": "Hotel or address (optional)",
  "ewGen": "Generate wallpaper · save PNG",
  "ewPreviewAlt": "Emergency wallpaper preview",
  "ewSavedToast": "Emergency wallpaper PNG saved.",
  "ewDownload": "Download PNG",
  "ewShare": "Share",
  "ewShareTitle": "Share travel emergency wallpaper",
  "pronCount": "{n} sounds",
  "pronCountOne": "1 sound",
  "questAria": "Daily 3-minute quest",
  "questTitle": "🔥 Daily 3-Min Quest",
  "questProgress": "{n} / 3 done",
  "questListen": "Listen 3 times",
  "questSave": "Save 1 bookmark",
  "questQuiz": "Finish 1 quiz",
  "questDoneMsg": "🎉 Malpopi: today's 3-minute course is done! See you tomorrow.",
  "questStreak": "🔥 {n}-day streak",
  "questStreakZero": "🔥 Start today",
  "questFreezeTitle": "Weekly flame freeze — refills every Monday, used automatically if you miss a day",
  "questWeekAria": "This week's flame calendar",
  "questDays": "Mon,Tue,Wed,Thu,Fri,Sat,Sun",
  "questToneBtn": "🌡️ Vibe Lab",
  "questSrsBtn": "🔁 Review",
  "questSrsDue": "Due today: {n}",
  "questNoDue": "Nothing due today",
  "srsKicker": "🔁 REVIEW NOTEBOOK · 1 · 3 · 7 · 14 DAYS",
  "srsTitle": "Meet it again",
  "srsSub": "Cards you miss or save come back on the right day — 1, 3, 7 and 14 days later.",
  "srsEmptyTitle": "No cards to review yet",
  "srsEmptyBody": "Tap ＋ Review on a card or miss a quiz question and it lands here automatically.",
  "srsDue": "Due today: {n}",
  "srsTotal": "{n} in your notebook",
  "srsProgress": "{i} / {n}",
  "srsShow": "Show meaning",
  "srsGood": "I remembered ✓",
  "srsForgot": "Still fuzzy ✗",
  "srsNext": "Next review in {n} days",
  "srsWrongNote": "It's okay — see you again tomorrow.",
  "srsDoneTitle": "Review complete!",
  "srsDoneBody": "You reviewed {n} cards today.",
  "srsClose": "Done",
  "srsMore": "Review more",
  "srsLimit": "Today's {n} reviews are done — Pro is unlimited.",
  "srsAdd": "＋ Review",
  "srsAdded": "✓ Review",
  "srsAddAria": "Add to Review Notebook",
  "srsToast": "Added to your Review Notebook — first review in 1 day.",
  "srsAlready": "Already in your Review Notebook.",
  "srsStep": "Step {b}/4 · next in {d} days",
  "srsFront": "Try to recall the meaning",
  "proNoteSrs": "Review Notebook: try 10 cards a day — Pro is unlimited.",
  "proF9t": "Review Notebook (1 · 3 · 7 · 14 days) — unlimited",
  "proF9s": "10 reviews a day to try · Pro unlimited",
  "tqLaunch": "🌡️ Vibe Lab Quiz",
  "tqKicker": "🌡️ VIBE LAB · TEMPERATURE QUIZ",
  "tqTitle": "Which temperature is right?",
  "tqSub": "Read the situation, pick the right German — misses go straight to your Review Notebook.",
  "tqQTemp": "What temperature is this line?",
  "tqQPick": "Pick the German line that fits this temperature",
  "tqSituation": "Situation",
  "tqCorrect": "Correct!",
  "tqWrong": "Not quite — the answer is highlighted.",
  "tqWhy": "👃 Vibe note",
  "tqCompare": "Compare the three temperatures",
  "tqSaveSet": "⭐ Save this set",
  "tqSavedSet": "✓ Saved to review",
  "tqNext": "Next →",
  "tqSeeResult": "See result",
  "tqDoneTitle": "Vibe Lab complete!",
  "tqDoneScore": "{s} of {n} correct",
  "tqDoneBest": "Today's best: {n} / 5",
  "tqPractice": "5 more questions (Pro)",
  "tqClose": "Done",
  "tqDaily": "Today: {n} / 5 answered · Pro unlimited",
  "tqLimitTitle": "You've finished today's 5 questions",
  "tqLimitBody": "Pro lets you practise unlimited on all {vb} situations.",
  "tqWrongAdded": "Added to your Review Notebook.",
  "tqSayIn": "How would you say it {level}?",
  "tqProgress": "{i} / {n}",
  "tqSaveToast": "Saved to your Review Notebook.",
  "proNoteToneQuiz": "Vibe Lab: 5 questions a day to try — Pro is unlimited across all {vb} sets.",
  "proF10t": "Vibe Lab Quiz — unlimited",
  "proF10s": "5 questions a day · {vb} situations · Pro unlimited",
  "micAria": "Voice search",
  "micStopAria": "Stop the mic",
  "micHint": "🎙️ Tap the mic and say a word",
  "micListening": "Listening…",
  "micUnsupported": "Voice search is not supported on this browser — type your search instead.",
  "micDenied": "Microphone access was blocked — allow the mic or type your search.",
  "micError": "Couldn’t hear that — please try again or type your search.",
  "micNoSpeech": "Didn't catch that — try again.",
  "micResultToast": "Voice search: “{q}”",
  "handsfreeBtn": "🎧 Handsfree listening",
  "handsfreeStop": "Stop handsfree",
  "handsfreeNow": "Now playing · {i}/{n}",
  "handsfreeNextAria": "Next line",
  "handsfreeCloseAria": "Close player",
  "handsfreeDone": "Handsfree done! Nice work.",
  "handsfreeEmpty": "No lines to listen to in this list.",
  "handsfreeTrialToast": "You've heard the 3-line handsfree taste — Pro is unlimited.",
  "proNoteMic": "🎙️ Voice search is a MalPop Pro feature. Unlock it with MalPop Pro at launch.",
  "proNoteHandsfree": "🎧 Handsfree listening is unlimited with Pro — without Pro, a 3-line taste opens the Pro note.",
  "klookTitle": "🎟️ Travel tickets & tours · Klook",
  "klookSub": "DB & airport trains, attraction tickets, day tours and eSIM — book ahead on Klook.",
  "klookBtn": "🎟️ Book on Klook ↗",
  "klookNote": "Affiliate link: we may earn a small commission at no extra cost to you.",
  "vocLoading": "Loading words…",
  "tabBusiness": "💼 Business ({bz})",
  "tabHumor": "😂 Humor ({hm})",
  "tabLiteral": "🔄 Literal→Natural ({lt})",
  "tabConnectors": "🔗 Glue Words ({gw})",
  "bizTitle": "Business German — {bz} lines",
  "bizSub": "Email & messages, meetings & presentations, scheduling & requests, negotiation & titles — 5 categories × 28. Listen, save and review.",
  "bizTipTag": "How to use it",
  "proNoteBusiness": "PRO business lines ({bzP} of {bz}) open with MalPop Pro. The {bzS} SAMPLE lines (4 per category) are open right now.",
  "humTitle": "Humor & Hidden Meaning — {hm}",
  "humSub": "What they say vs what they really mean — soft no, understatement, irony, banter, idioms and social subtext, with a nunchi tip.",
  "humSaid": "What they say",
  "humLiteral": "Literal",
  "humReal": "Real meaning",
  "humNunchi": "Nunchi tip",
  "proNoteHumor": "PRO humor cards ({hmP} of {hm}) open with MalPop Pro. The {hmS} SAMPLE cards (5 per category) are open right now.",
  "litTitle": "Literal → Natural — {lt} pairs",
  "litSub": "❌ literal or textbook German → ✅ the natural German natives actually use, with a one-line reason.",
  "litWrong": "Literal (awkward)",
  "litRight": "Natural German",
  "litWhy": "Why",
  "litCount": "{n} pairs",
  "litCountOne": "1 pair",
  "proNoteLiteral": "PRO natural pairs ({ltP} of {lt}) open with MalPop Pro. The {ltS} SAMPLE pairs (4 per category) are open right now.",
  "connTitle": "Glue Words — {gw} pack",
  "connSub": "doch · mal · halt · ja · eigentlich · genau · hast du / haben Sie… 200 sentence glue words with a beginner one-line meaning and one example.",
  "connGuideTitle": "🔗 What are glue words?",
  "connGuideBody": "They're the « glue » words that join sentences together. Learn just one and your speech sounds far more natural.",
  "connEasy": "Easy meaning",
  "connExample": "Example",
  "gwCount": "{n} words",
  "gwCountOne": "1 word",
  "proNoteConnectors": "PRO glue words ({gwP} of {gw}) open with MalPop Pro. The {gwS} SAMPLE words (3 per category) are open right now.",
  "gsBusiness": "💼 Business",
  "gsHumor": "😂 Humor",
  "gsLiteral": "🔄 Natural",
  "gsConnectors": "🔗 Glue Words",
  "srcBusiness": "Business",
  "srcHumor": "Humor",
  "srcLiteral": "Natural",
  "srcConnectors": "Glue words",
  "emg110": "Police (110)",
  "gsearchTotal": "🔍 {n} items searchable — all tabs at once."
 },
 "ko": {
  "wpText": "de.malpop.com · v2.1",
  "langAria": "학습자 언어",
  "searchBtn": "검색",
  "searchAria": "전체 탭 검색",
  "streakOne": "🔥 1일 연속",
  "streakMany": "🔥 {n}일 연속",
  "heroTitle": "진짜 독일어로 말해요,<br>한 입씩 팝처럼.",
  "heroSub": "발음 {pron} · 단어 {voc} · 바이브 {vb} · 리즈 {rz} · 패턴 {pat} · 생존 {surv} · 독일 vs 오스트리아 vs 스위스 {rg} · 교과서 vs 현실 {tb} · 연결어 {gw} · 검색 가능 {all}개",
  "phonTitle": "이지 포네틱",
  "phonSample": "« GOO-ten TAHK » 스타일",
  "phonAria": "이지 포네틱",
  "tabPron": "🔤 발음 ({pron})",
  "tabVocab": "📚 단어 ({voc})",
  "tabVibe": "🌡️ 바이브 ({vb})",
  "tabPatterns": "🧩 패턴 ({pat})",
  "tabSurvival": "🧳 생존 ({surv})",
  "tabRegional": "🌍 독일 vs 오스트리아·스위스 ({rg})",
  "tabTextbook": "📚 교과서 vs 현실 ({tb})",
  "tabQuiz": "🎮 퀴즈 · 5단계",
  "tabAria": "모드",
  "pronTitle": "발음·움라우트·ß 치트시트 — {pron}개 소리",
  "pronSub": "움라우트 ä·ö·ü · ß와 ss · ch(ich·ach) · 독일어 R · 모음 조합 — 1.0x / 0.8x / 🔁 3회 TTS.",
  "pronAll": "전체 · {n}",
  "pronIpa": "IPA",
  "pronSay": "이렇게 발음",
  "pronTip": "소리 내는 법",
  "pronEx": "예문",
  "pronPick": "소리 타일을 눌러 들어 보세요.",
  "pronFoot": "팁: 모든 단어를 완벽하게 발음하려 하지 말고 원어민처럼 이어서 말해 보세요. 타일을 누르면 1.0x/0.8x로 듣고, 3회 반복도 할 수 있어요.",
  "pronG": "소리 그룹",
  "vocTitle": "단어 — 필수 {voc}개",
  "vocSub": "35개 카테고리 · 자주 사용되는 단어 7,000개({voc}) — 10개의 고전 주제와 der / die / das 성별 명사, 형용사, 부사, 그리고 건강·법·농사·공구·육아·미디어·결혼·교회와 사찰·의성어·단위 10가지 일상 주제, 그리고 비즈니스·주거·은행·병원·배달·반려동물·SNS·보험·관공서·교통 10가지 실생활 주제. 🔊을 탭하여 단어를 듣고 예를 1.0x 또는 0.8x로 들어보세요. ⭐ 나중을 위해 저장합니다.",
  "vocSearch": "독일어 또는 내 언어로 검색…",
  "vocAll": "전체 · {n}",
  "vocSaved": "⭐ 저장됨 · {n}",
  "vocCount": "{n}개 단어",
  "vocCountOne": "1개 단어",
  "vocExLabel": "예문",
  "vocEmptySearch": "검색과 맞는 단어가 없어요. 다른 단어로 해 보세요.",
  "vocEmptySaved": "저장한 단어가 아직 없어요 — 단어의 ⭐를 누르면 여기 모여요.",
  "vocEmptyCat": "이 카테고리에는 아직 단어가 없어요.",
  "metaHint": "{s} SAMPLE · {p} PRO · 🔊 눌러 듣기",
  "sample": "SAMPLE",
  "pro": "PRO",
  "tipTag": "팁",
  "noteTag": "노트",
  "vibeTag": "바이브",
  "listen": "듣기 1.0x",
  "slow": "천천히 0.8x",
  "survLock": "🔒 MalPop Pro로 열기",
  "survSavedOn": "내 목록에 저장 ⭐",
  "survSavedOff": "저장을 취소했어요",
  "survMore": "더 보기 · {n}개 남음",
  "starAria": "저장",
  "starAriaOn": "저장 취소",
  "catAllDesc": "모든 카테고리를 한 목록에 — 상황으로 걸러 보거나 내 언어로 검색하세요.",
  "catSavedDesc": "⭐ 저장한 항목은 이 기기에 남습니다(localStorage).",
  "vibeTitle": "Vibe 슬라이더 — {vb}개 온도 세트",
  "vibeSub": "같은 상황을 세 가지 온도로: 캐주얼 → 공손 → 포멀. 슬라이더를 밀고 차이를 들어 보세요.",
  "vibeSegAria": "바이브 구역",
  "vibeSegSlider": "🌡️ 슬라이더 · {vb}",
  "vibeSegRizz": "💘 리즈 · {rz}", "rizzChip": "💘 리즈 · {rz}",
  "vibeCount": "{n}개 상황",
  "vibeCountOne": "1개 상황",
  "vibeEmpty": "이 카테고리에는 아직 상황이 없어요.",
  "vibeLvCasual": "1단계 · 캐주얼",
  "vibeLvPolite": "2단계 · 공손",
  "vibeLvFormal": "3단계 · 포멀",
  "vibeLvCasualSub": "친구 · 편하게",
  "vibeLvPoliteSub": "공손 · 일상",
  "vibeLvFormalSub": "격식 · 비즈니스",
  "vibeSliderAria": "온도: 캐주얼, 공손 또는 포멀",
  "rizzTitle": "💘 칭찬 & 오프너 — {rz}문장",
  "rizzSub": "건전한 칭찬과 오프너를 3가지 바이브로: 귀여운 칭찬 · 스무스한 한마디 · 진심 어린 칭찬. 카드마다 언제 쓰면 되는지 알려 줘요.",
  "rizzAll": "전체 · {n}",
  "rizzSaved": "⭐ 저장됨 · {n}",
  "rizzCount": "{n}문장",
  "rizzCountOne": "1문장",
  "rizzTip": "이럴 때 사용",
  "rizzEmpty": "이 바이브에는 아직 문장이 없어요.",
  "vibeLabBtn": "🌡️ Vibe Lab 퀴즈",
  "patTitle": "핵심 패턴 — {pat}개 공식",
  "patSub": "입문 {patB} · 여행/일상 {patT} · 공손/비즈니스 {patE} · 일상 {patD}. 빈칸에 단어를 끼워 바로 말해 보세요 — 패턴마다 활용 예문이 2개씩 있어요.",
  "patPillAll": "전체 · {n}",
  "patSearch": "패턴이나 예문 검색…",
  "patCount": "{n}개 패턴",
  "patCountOne": "1개 패턴",
  "patSlotTag": "빈칸",
  "patNuanceTag": "뉘앙스",
  "patAllDesc": "세 단계를 한 목록에 — 단계로 걸러 보거나 독일어·내 언어로 검색하세요.",
  "patEmptySearch": "검색과 맞는 패턴이 없어요. 다른 단어로 해 보세요.",
  "survTitle": "여행 생존 회화 — {surv}문장",
  "survSub": "29가지 실제 상황 — 공항, 입국심사, 호텔, 식당, 기차·U-Bahn, 카페·비어가든, 쇼핑, 병원, 긴급, 바·우체국·집 구하기·미용실·배·교회와 사찰·배달·사고·행정·결혼식, 그리고 은행 창구·학교·헬스장·자동차·주차·경찰·사무실·동물병원·온라인 주문·해변·캠핑. 🔊 듣기, 🐢 천천히, ⭐ 저장.",
  "survAll": "전체 · {n}",
  "survSaved": "⭐ 저장됨 · {n}",
  "survSearch": "독일어 또는 내 언어로 검색…",
  "survClear": "검색 지우기",
  "survCount": "{n}문장",
  "survCountOne": "1문장",
  "survEmptySearch": "검색과 맞는 문장이 없어요. 다른 단어로 해 보세요.",
  "survEmptySaved": "저장한 문장이 아직 없어요 — 문장의 ⭐를 누르면 여기 모여요.",
  "survEmptyCat": "이 카테고리에는 아직 문장이 없어요.",
  "dialTitle": "독일 표준어 vs 오스트리아·스위스·바이에른 — {rg}개 비교",
  "dialSub": "독일 표준 독일어 vs 오스트리아 · 스위스 · 바이에른. 같은 뜻인데 단어도 소리도 달라요.",
  "dialAll": "전체 · {n}",
  "dialMeaning": "뜻",
  "dialEmpty": "이 지역에는 아직 비교가 없어요.",
  "dialUs": "표준 독일어",
  "textbookTitle": "교과서 vs 현실 독일어 — {tb}장",
  "textbookSub": "교과서가 가르치는 말… 그리고 원어민이 실제로 쓰는 말. 전부 오리지널 문장.",
  "textbookTextbook": "교과서",
  "textbookReal": "현실",
  "quizTitle": "5단계 생존 퀴즈",
  "quizSub": "다섯 단계, 각 8문제: 단어 → 카페·쇼핑 → 여행·호텔 → 독일 vs 오스트리아·스위스 → 교과서 vs 현실. 즉시 피드백과 공유 결과 카드.",
  "quizLvBadge": "LV {n}",
  "quizLv1Name": "단어",
  "quizLv2Name": "카페 & 쇼핑",
  "quizLv3Name": "여행 & 호텔",
  "quizLv4Name": "독일 vs 오스트리아·스위스",
  "quizLv5Name": "교과서 vs 현실",
  "quizLv1Desc": "8문제 · 이 단어 무슨 뜻?",
  "quizLv2Desc": "8문제 · 주문하고 결제하고 쇼핑",
  "quizLv3Desc": "8문제 · 공항, 호텔, 기차",
  "quizLv4Desc": "8문제 · 오스트리아·스위스 사람은 뭐라고 할까?",
  "quizLv5Desc": "8문제 · 원어민은 정말 뭐라고 할까?",
  "quizStart": "시작",
  "quizBest": "최고 {s}/{n}",
  "quizNoBest": "아직 안 풀었어요",
  "quizBack": "단계로 돌아가기",
  "quizQof": "{i} / {n}",
  "quizScore": "점수 {s}",
  "quizPromptMeaning": "무슨 뜻일까요?",
  "quizPromptPhrase": "이 상황에서 쓰는 문장은?",
  "quizPromptWord": "“{m}”에 해당하는 단어는?",
  "quizPromptRegional": "{r} 사람은 이걸 어떻게 말할까요?",
  "quizPromptTextbook": "원어민은 정말 뭐라고 말할까요?",
  "quizCorrect": "정답! 🎉",
  "quizWrong": "아쉬워요 — 정답을 표시했어요.",
  "quizNext": "다음 →",
  "quizSeeResult": "결과 보기 →",
  "quizResultTitle": "단계 완료!",
  "quizResultScore": "{s} / {n} 정답",
  "quizResultPerfect": "완벽해요! 원어민 같아요.",
  "quizResultGreat": "훌륭해요 — 독일어가 정말 늘고 있어요.",
  "quizResultGood": "잘했어요 — SAMPLE 카드를 훑고 다시 도전해요.",
  "quizResultTry": "좋은 시작이에요 — 탭을 둘러보고 더 강해져서 돌아와요.",
  "quizShare": "결과 공유",
  "quizShareCopied": "클립보드에 복사했어요!",
  "quizPlayAgain": "다시 풀기",
  "quizNextLevel": "다음 단계 →",
  "quizAllLevels": "← 전체 단계",
  "quizShareTitle": "MalPop German — 생존 퀴즈",
  "quizShareLine": "{lv} {name}: {s}/{n}",
  "quizRankPerfect": "퍼펙트 스코어",
  "quizRankGreat": "거의 완벽",
  "quizRankGood": "여행 준비 완료",
  "quizRankLow": "루키 탐험가",
  "proTitle": "MalPop Pro",
  "proSub": "모든 PRO 단어·문장·패턴·지역 카드·교과서 vs 현실 카드·바이브 세트·리즈 문장을 열어요.",
  "priceMonthly": "월간",
  "priceMonthlySub": "언제든 해지",
  "priceYearly": "연간",
  "priceYearlySub": "출시 시 7일 체험 · 월 $4.17",
  "saveBadge": "40% 할인",
  "priceLifetime": "출시 평생권",
  "priceLifetimeSub": "출시 가격 · 영구 보관",
  "perMo": "/월",
  "perYr": "/년",
  "once": "1회",
  "proCta": "Pro는 Google Play 출시 때 열려요",
  "proFine": "이 웹 미리보기는 탐색용으로 열려 있어요. 앱 출시 때 Google Play 결제로 Pro가 열립니다.",
  "proNoteGeneric": "PRO 항목은 출시 때 MalPop Pro로 열립니다. SAMPLE 표시 항목은 지금 바로 볼 수 있어요.",
  "qaUnlock": "QA 미리보기: 이 기기에서 전부 열기",
  "qaLock": "QA 미리보기: 다시 잠그기",
  "proUnlockedToast": "Pro 미리보기 켜짐 — 모든 PRO 항목이 열렸어요.",
  "proLockedToast": "Pro 미리보기 꺼짐 — SAMPLE 제한이 돌아왔어요.",
  "soonToast": "Pro는 출시 때 열려요 — 지금은 SAMPLE 항목을 즐겨요.",
  "close": "닫기",
  "footTerms": "약관: 교육용 미리보기. SAMPLE 항목은 자유롭게 보고, PRO 항목은 MalPop Pro로 열립니다. 모든 문장은 교과서·방송·출판사의 내용을 옮기지 않은 오리지널 콘텐츠입니다.",
  "footPrivacy": "개인정보처리방침",
  "footContact": "문의",
  "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop German v2.1",
  "ttsUnsupported": "이 브라우저에서는 음성이 지원되지 않아요 — 발음 가이드를 소리 내어 읽어 보세요.",
  "ttsNoVoice": "🔈 이 기기에 이 언어의 음성이 아직 없어요 — 기본 음성으로 재생해요. 기기 설정의 텍스트 읽어주기에서 음성을 추가할 수 있어요.",
  "loop3": "🔁 3회",
  "loop3Aria": "3번 듣기: 1.0x, 0.8x, 1.0x",
  "loopStopAria": "반복 멈추기",
  "gsearchTitle": "🔍 전부 검색",
  "gsearchPh": "독일어 또는 내 언어로 검색…",
  "gsearchHint": "전체 탭에서 {n}개 일치",
  "gsearchEmpty": "일치하는 항목이 없어요 — 다른 단어로 해 보세요.",
  "gsearchStart": "독일어 또는 내 언어로 단어를 입력하면 모든 탭을 한 번에 검색해요.",
  "gsearchGo": "탭 열기",
  "gsPron": "🔤 발음",
  "gsVocab": "📚 단어",
  "gsVibe": "🌡️ 바이브",
  "gsRizz": "💘 리즈",
  "gsPatterns": "🧩 패턴",
  "gsSurvival": "🧳 생존",
  "gsRegional": "🌍 독일 vs 오스트리아·스위스",
  "gsTextbook": "📚 교과서 vs 현실",
  "srcPron": "발음",
  "srcVocab": "단어",
  "srcSurvival": "생존",
  "srcPatterns": "패턴",
  "srcVibe": "바이브",
  "srcRizz": "리즈",
  "srcRegional": "독일 vs 오스트리아·스위스",
  "srcTextbook": "교과서 vs 현실",
  "srcQuiz": "퀴즈",
  "proNoteVocab": "PRO 단어({voc}개 중 {vocP}개)는 MalPop Pro로 열립니다. SAMPLE 단어 {vocS}개는 지금 바로 볼 수 있어요.",
  "proNoteVibe": "PRO 바이브 세트({vb}개 중 {vbP}개)는 MalPop Pro로 열립니다. SAMPLE 세트 {vbS}개(카테고리별 첫 세트)는 지금 바로 볼 수 있어요.",
  "proNoteRizz": "PRO 리즈 문장({rz}개 중 {rzP}개)은 MalPop Pro로 열립니다. SAMPLE 문장 {rzS}개(그룹별 2개)는 지금 바로 볼 수 있어요.",
  "proNotePatterns": "PRO 패턴({pat}개 중 {patP}개)은 MalPop Pro로 열립니다. SAMPLE 패턴 {patS}개는 지금 바로 볼 수 있어요.",
  "proNoteSurvival": "PRO 문장({surv}개 중 {survP}개)은 MalPop Pro로 열립니다. SAMPLE 문장 {survS}개(카테고리별 5~6개)는 지금 바로 볼 수 있어요.",
  "proNoteRegional": "PRO 지역 카드({rg}개 중 {rgP}개)는 MalPop Pro로 열립니다. SAMPLE 카드 {rgS}개(지역별 6개)는 지금 바로 볼 수 있어요.",
  "proNoteTextbook": "PRO 교과서 vs 현실 카드({tb}개 중 {tbP}개)는 MalPop Pro로 열립니다. SAMPLE 카드 {tbS}개는 지금 바로 볼 수 있어요.",
  "proF8t": "단어 · 패턴 · 생존 · 지역 · 교과서 vs 현실 — 모든 PRO 카드",
  "proF8s": "SAMPLE 항목은 지금 바로 볼 수 있어요",
  "emgTitle": "긴급 전화번호 — 누르면 바로 연결",
  "emg911": "미국 · 경찰 · 소방 · 구급",
  "emg999": "영국 · 긴급 (경찰 · 소방 · 구급)",
  "emg112": "유럽 · 통합 긴급 (112)",
  "emgNote": "휴대폰에서 누르면 바로 전화가 연결됩니다. 지금 위험한 상황이라면 현지 긴급 번호로 먼저 전화하세요.",
  "ewTitle": "9:16 여행 비상 배경화면",
  "ewSub": "잠금화면 크기(1080×1920)에 긴급 번호, 알레르기, 호텔 주소를 담아 PNG로 저장해요.",
  "ewPeanut": "땅콩 없음",
  "ewPork": "돼지고기 없음",
  "ewShellfish": "갑각류 없음",
  "ewMild": "덜 맵게",
  "ewVeg": "채식",
  "ewPlacePh": "호텔·주소 (선택)",
  "ewGen": "배경화면 만들기 · PNG 저장",
  "ewPreviewAlt": "긴급 배경화면 미리보기",
  "ewSavedToast": "비상 배경화면 PNG를 저장했어요.",
  "ewDownload": "PNG 저장",
  "ewShare": "공유",
  "ewShareTitle": "여행 비상 배경화면 공유",
  "pronCount": "{n}개 소리",
  "pronCountOne": "1개 소리",
  "questAria": "매일 3분 코스",
  "questTitle": "🔥 오늘의 3분 코스",
  "questProgress": "{n} / 3 완료",
  "questListen": "3번 듣기",
  "questSave": "북마크 또는 복습 1회",
  "questQuiz": "퀴즈 1회",
  "questDoneMsg": "🎉 말팝이: 오늘의 3분 코스 완료! 내일 또 만나요.",
  "questStreak": "🔥 {n}일 연속",
  "questStreakZero": "🔥 오늘 시작",
  "questFreezeTitle": "주 1회 불꽃 냉동권 — 매주 월요일 충전, 하루 빠지면 자동 사용",
  "questWeekAria": "이번 주 불꽃 달력",
  "questDays": "월,화,수,목,금,토,일",
  "questToneBtn": "🌡️ Vibe Lab",
  "questSrsBtn": "🔁 복습",
  "questSrsDue": "오늘 복습: {n}개",
  "questNoDue": "오늘 복습 없음",
  "srsKicker": "🔁 다시 만날 날 · 1 · 3 · 7 · 14일",
  "srsTitle": "또 만나요",
  "srsSub": "틀리거나 저장한 카드가 1·3·7·14일 뒤 가장 좋은 날에 돌아옵니다.",
  "srsEmptyTitle": "아직 복습할 카드가 없어요",
  "srsEmptyBody": "카드의 ＋복습을 누르거나 퀴즈에서 틀리면 여기에 자동으로 모입니다.",
  "srsDue": "오늘 복습: {n}개",
  "srsTotal": "노트에 {n}개",
  "srsProgress": "{i} / {n}",
  "srsShow": "뜻 보기",
  "srsGood": "기억했어요 ✓",
  "srsForgot": "아직 헷갈려요 ✗",
  "srsNext": "다음 복습: {n}일 뒤",
  "srsWrongNote": "괜찮아요 — 내일 다시 만나요.",
  "srsDoneTitle": "복습 완료!",
  "srsDoneBody": "오늘 {n}장 복습했어요.",
  "srsClose": "완료",
  "srsMore": "더 복습하기",
  "srsLimit": "오늘 복습 {n}장을 마쳤어요 — Pro는 무제한.",
  "srsAdd": "＋ 복습",
  "srsAdded": "✓ 복습",
  "srsAddAria": "복습 노트에 담기",
  "srsToast": "복습 노트에 담았어요 — 첫 복습은 1일 뒤.",
  "srsAlready": "이미 복습 노트에 있어요.",
  "srsStep": "단계 {b}/4 · 다음은 {d}일 뒤",
  "srsFront": "뜻을 떠올려 보세요",
  "proNoteSrs": "복습 노트: 하루 10장까지 체험 — Pro는 무제한.",
  "proF9t": "복습 노트 (1 · 3 · 7 · 14일) — 무제한",
  "proF9s": "하루 10장 복습 체험 · Pro는 무제한",
  "tqLaunch": "🌡️ Vibe Lab 퀴즈",
  "tqKicker": "🌡️ VIBE LAB · 온도 퀴즈",
  "tqTitle": "이 표현, 몇 도일까요?",
  "tqSub": "상황을 읽고 맞는 독일어를 고르세요 — 틀린 문장은 복습 노트로 자동 저장.",
  "tqQTemp": "이 문장은 어떤 온도일까요?",
  "tqQPick": "이 온도에 맞는 독일어를 고르세요",
  "tqSituation": "상황",
  "tqCorrect": "정답!",
  "tqWrong": "아쉬워요 — 정답을 표시했어요.",
  "tqWhy": "👃 뉘앙스 포인트",
  "tqCompare": "세 가지 온도 비교",
  "tqSaveSet": "⭐ 이 세트 담기",
  "tqSavedSet": "✓ 복습에 담김",
  "tqNext": "다음 →",
  "tqSeeResult": "결과 보기",
  "tqDoneTitle": "Vibe Lab 완료!",
  "tqDoneScore": "{n}문제 중 {s}문제 정답",
  "tqDoneBest": "오늘 최고: {n} / 5",
  "tqPractice": "5문제 더 풀기 (Pro)",
  "tqClose": "완료",
  "tqDaily": "오늘: {n} / 5 답함 · Pro 무제한",
  "tqLimitTitle": "오늘의 5문제를 다 풀었어요",
  "tqLimitBody": "Pro는 {vb}개 상황 전체에서 무제한으로 연습할 수 있어요.",
  "tqWrongAdded": "복습 노트에 담았어요.",
  "tqSayIn": "{level}로 말하면?",
  "tqProgress": "{i} / {n}",
  "tqSaveToast": "복습 노트에 저장했어요.",
  "proNoteToneQuiz": "Vibe Lab: 하루 5문제 체험 — Pro는 {vb}개 세트 전체 무제한.",
  "proF10t": "Vibe Lab 퀴즈 — 무제한",
  "proF10s": "하루 5문제 · {vb}개 상황 · Pro는 무제한",
  "micAria": "마이크로 찾기",
  "micStopAria": "마이크 끄기",
  "micHint": "🎙️ 마이크로 말해 보세요",
  "micListening": "듣는 중… 말해 보세요",
  "micUnsupported": "이 브라우저는 음성 검색을 지원하지 않아요.",
  "micDenied": "마이크 권한이 거부됐어요.",
  "micError": "마이크 오류 — 다시 해 보세요.",
  "micNoSpeech": "잘 안 들렸어요 — 다시 말해 보세요.",
  "micResultToast": "음성 검색: “{q}”",
  "handsfreeBtn": "🎧 핸즈프리 연속 듣기",
  "handsfreeStop": "핸즈프리 멈추기",
  "handsfreeNow": "지금 듣는 중 · {i}/{n}",
  "handsfreeNextAria": "다음 문장",
  "handsfreeCloseAria": "플레이어 닫기",
  "handsfreeDone": "연속 듣기 끝! 수고했어요.",
  "handsfreeEmpty": "이 목록에는 들을 문장이 없어요.",
  "handsfreeTrialToast": "핸즈프리 맛보기 3문장을 다 들었어요 — Pro는 무제한이에요.",
  "proNoteMic": "🎙️ 마이크 음성 검색은 MalPop Pro 전용이에요 — 말한 단어를 10개 언어 음성 인식으로 찾아 검색창에 바로 넣어요.",
  "proNoteHandsfree": "🎧 핸즈프리 연속 듣기는 Pro에서 무제한 — Pro가 아니면 3문장 맛보기 후 Pro 안내가 열려요.",
  "klookTitle": "🎟️ 여행 티켓 & 투어 · 클룩(Klook)",
  "klookSub": "DB·공항 열차, 명소 입장권, 일일 투어, eSIM까지 — 클룩에서 미리 예약하세요.",
  "klookBtn": "🎟️ 클룩에서 예약 ↗",
  "klookNote": "제휴 링크: 추가 비용 없이 소액의 수수료를 받을 수 있어요.",
  "vocLoading": "단어를 불러오는 중…",
  "tabBusiness": "💼 비즈니스 ({bz})",
  "tabHumor": "😂 유머·속뜻 ({hm})",
  "tabLiteral": "🔄 직역→자연 ({lt})",
  "tabConnectors": "🔗 연결어·추임새 ({gw})",
  "bizTitle": "비즈니스 영어 — {bz}문장",
  "bizSub": "이메일·메시지, 회의·발표, 일정·거절, 협상·요청, 호칭·매너 5가지 × 28. 🔊 듣기, ⭐ 저장, 🔁 복습.",
  "bizTipTag": "이렇게 쓰세요",
  "proNoteBusiness": "PRO 비즈니스 문장({bz}개 중 {bzP}개)은 MalPop Pro로 열립니다. SAMPLE {bzS}개(카테고리별 4개)는 지금 바로 볼 수 있어요.",
  "humTitle": "유머 & 속뜻 — {hm}개",
  "humSub": "겉뜻과 진짜 뜻이 다른 표현 — 완곡한 거절, 절제된 표현, 반어, 농담, 관용구, 상황별 속뜻. 눈치 팁까지.",
  "humSaid": "이렇게 말해요",
  "humLiteral": "겉뜻",
  "humReal": "진짜 뜻",
  "humNunchi": "눈치 팁",
  "proNoteHumor": "PRO 유머·속뜻({hm}개 중 {hmP}개)은 MalPop Pro로 열립니다. SAMPLE {hmS}개(카테고리별 5개)는 지금 바로 볼 수 있어요.",
  "litTitle": "직역 → 자연스러운 영어 — {lt}쌍",
  "litSub": "❌ 직역·콩글리시·교과서식 표현을 ✅ 원어민이 실제로 쓰는 자연스러운 영어로. 한 줄 이유까지.",
  "litWrong": "직역 (어색해요)",
  "litRight": "자연스러운 영어",
  "litWhy": "이유",
  "litCount": "{n}쌍",
  "litCountOne": "1쌍",
  "proNoteLiteral": "PRO 자연 영어({lt}쌍 중 {ltP}쌍)는 MalPop Pro로 열립니다. SAMPLE {ltS}쌍(카테고리별 4쌍)은 지금 바로 볼 수 있어요.",
  "connTitle": "연결어·추임새 — {gw}팩",
  "connSub": "doch · 말 · 정지 · ja · eigentlich · genau · hast du / haben Sie… 초보자 한 줄 의미와 한 예가 포함된 200개의 문장 접착제 단어입니다.",
  "connGuideTitle": "🔗 연결어가 뭐예요?",
  "connGuideBody": "문장과 문장을 이어 주는 ‘풀’ 같은 말이에요. 하나만 알아도 말이 훨씬 자연스러워져요.",
  "connEasy": "쉬운 뜻",
  "connExample": "예문",
  "gwCount": "{n}개",
  "gwCountOne": "1개",
  "proNoteConnectors": "PRO 연결어({gw}개 중 {gwP}개)는 MalPop Pro로 열립니다. SAMPLE {gwS}개(카테고리별 3개)는 지금 바로 볼 수 있어요.",
  "gsBusiness": "💼 비즈니스",
  "gsHumor": "😂 유머·속뜻",
  "gsLiteral": "🔄 자연 영어",
  "gsConnectors": "🔗 연결어",
  "srcBusiness": "비즈니스",
  "srcHumor": "유머·속뜻",
  "srcLiteral": "자연 영어",
  "srcConnectors": "연결어",
  "emg110": "경찰 (110)",
  "gsearchTotal": "🔍 {n}개 항목 검색 가능 — 모든 탭을 동시에."
 },
 "ja": {
  "wpText": "de.malpop.com · v2.1",
  "langAria": "学習者の言語",
  "searchBtn": "検索",
  "searchAria": "全タブを検索",
  "streakOne": "🔥 1日連続",
  "streakMany": "🔥 {n}日連続",
  "heroTitle": "本物のドイツ語を、<br>ひと口ずつ。",
  "heroSub": "{pron} 発音 · {voc} 単語 · {vb} バイブ · {rz} リズ · {pat} パターン · {surv} サバイバル · {rg} ドイツ vs オーストリア vs スイス · {tb} 教科書 vs リアル · {gw} つなぎ言葉 · 検索可能 {all} 件",
  "phonTitle": "イージー・フォネティック",
  "phonSample": "« GOO-ten TAHK » スタイル",
  "phonAria": "イージー・フォネティック",
  "tabPron": "🔤 発音 ({pron})",
  "tabVocab": "📚 単語 ({voc})",
  "tabVibe": "🌡️ バイブ ({vb})",
  "tabPatterns": "🧩 パターン ({pat})",
  "tabSurvival": "🧳 サバイバル ({surv})",
  "tabRegional": "🌍 ドイツ vs オーストリア・スイス ({rg})",
  "tabTextbook": "📚 教科書 vs リアル ({tb})",
  "tabQuiz": "🎮 クイズ · 5段",
  "tabAria": "モード",
  "pronTitle": "発音・ウムラウト・ß チートシート — {pron} 音",
  "pronSub": "ウムラウト ä·ö·ü · ß と ss · ch（ich・ach）· ドイツ語のR · 母音の組み合わせ — 1.0x / 0.8x / 🔁 3回 TTS。",
  "pronAll": "すべて · {n}",
  "pronIpa": "IPA",
  "pronSay": "こう言う",
  "pronTip": "音の出し方",
  "pronEx": "例文",
  "pronPick": "音のタイルをタップして聞いてみましょう。",
  "pronFoot": "ヒント: すべての単語を完璧に言おうとせず、ネイティブのように音をつなげてみましょう。タイルを押すと1.0x/0.8xで聞け、3回ループもできます。",
  "pronG": "音のグループ",
  "vocTitle": "単語 — 必須 {voc} 語",
  "vocSub": "35 のカテゴリ · 7,000 の高頻度単語 ({voc}) — 10 の古典的なトピック、der / die / das 性名詞、形容詞、副詞に加え、健康・法律・農業・道具・育児・メディア・結婚・教会と寺院・擬音語・助数詞の 10 テーマ、さらにビジネス・住まい・銀行・病院・配達・ペット・SNS・保険・役所・交通の 10 テーマ。 🔊 をタップして単語を聞いてから、1.0x または 0.8x で例を聞きます。 ⭐ 後で使用するために保存します。",
  "vocSearch": "ドイツ語または自分の言語で検索…",
  "vocAll": "すべて · {n}",
  "vocSaved": "⭐ 保存済み · {n}",
  "vocCount": "{n}語",
  "vocCountOne": "1語",
  "vocExLabel": "例文",
  "vocEmptySearch": "検索に合う単語がありません。別の単語で試してください。",
  "vocEmptySaved": "保存した単語はまだありません — 単語の⭐を押すとここに集まります。",
  "vocEmptyCat": "このカテゴリーにはまだ単語がありません。",
  "metaHint": "{s} SAMPLE · {p} PRO · 🔊で聞く",
  "sample": "SAMPLE",
  "pro": "PRO",
  "tipTag": "ヒント",
  "noteTag": "メモ",
  "vibeTag": "バイブ",
  "listen": "1.0xで聞く",
  "slow": "ゆっくり 0.8x",
  "survLock": "🔒 MalPop Proで解放",
  "survSavedOn": "リストに保存 ⭐",
  "survSavedOff": "保存を解除しました",
  "survMore": "もっと見る · 残り{n}",
  "starAria": "保存",
  "starAriaOn": "保存を解除",
  "catAllDesc": "全カテゴリーを1つのリストに — 状況で絞るか、自分の言語で検索。",
  "catSavedDesc": "⭐を付けた項目はこの端末に残ります(localStorage)。",
  "vibeTitle": "Vibeスライダー — {vb}セット",
  "vibeSub": "同じ場面を3つの温度で: カジュアル → 丁寧 → フォーマル。スライダーを動かして違いを聞きましょう。",
  "vibeSegAria": "バイブのセクション",
  "vibeSegSlider": "🌡️ スライダー · {vb}",
  "vibeSegRizz": "💘 リズ · {rz}", "rizzChip": "💘 リズ · {rz}",
  "vibeCount": "{n}場面",
  "vibeCountOne": "1場面",
  "vibeEmpty": "このカテゴリーにはまだ場面がありません。",
  "vibeLvCasual": "Lv 1 · カジュアル",
  "vibeLvPolite": "Lv 2 · 丁寧",
  "vibeLvFormal": "Lv 3 · フォーマル",
  "vibeLvCasualSub": "友達 · くだけた",
  "vibeLvPoliteSub": "丁寧 · 日常",
  "vibeLvFormalSub": "フォーマル · ビジネス",
  "vibeSliderAria": "温度: カジュアル、丁寧、フォーマル",
  "rizzTitle": "💘 褒め言葉＆オープナー — {rz}フレーズ",
  "rizzSub": "健全な褒め言葉とオープナーを3つのバイブで：キュート · スマート · 誠実。各カードに使う場面を紹介。",
  "rizzAll": "すべて · {n}",
  "rizzSaved": "⭐ 保存済み · {n}",
  "rizzCount": "{n}フレーズ",
  "rizzCountOne": "1フレーズ",
  "rizzTip": "使う場面",
  "rizzEmpty": "このバイブにはまだフレーズがありません。",
  "vibeLabBtn": "🌡️ Vibe Lab クイズ",
  "patTitle": "コアパターン — {pat}公式",
  "patSub": "入門 {patB} · 旅行/日常 {patT} · 丁寧/ビジネス {patE} · 毎日 {patD}。空欄に単語を入れてすぐ話そう — パターンごとに例文2つ付き。",
  "patPillAll": "すべて · {n}",
  "patSearch": "パターンや例文を検索…",
  "patCount": "{n}パターン",
  "patCountOne": "1パターン",
  "patSlotTag": "空欄",
  "patNuanceTag": "ニュアンス",
  "patAllDesc": "3レベルを1つのリストに — レベルで絞るか、ドイツ語・自分の言語で検索。",
  "patEmptySearch": "検索に合うパターンがありません。別の単語で試してください。",
  "survTitle": "旅のサバイバル — {surv}フレーズ",
  "survSub": "29つのリアルな場面 — 空港、入国審査、ホテル、レストラン、電車・Uバーン、カフェ・ビアガーデン、買い物、病院、緊急、バー・郵便局・賃貸・美容室・船・教会と寺院・デリバリー・事故・役所・結婚式、さらに銀行窓口・学校・ジム・車・駐車・警察・オフィス・動物病院・ネット注文・ビーチ・キャンプ。 🔊で聞く、🐢でゆっくり、⭐で保存。",
  "survAll": "すべて · {n}",
  "survSaved": "⭐ 保存済み · {n}",
  "survSearch": "ドイツ語または自分の言語で検索…",
  "survClear": "検索を消す",
  "survCount": "{n}フレーズ",
  "survCountOne": "1フレーズ",
  "survEmptySearch": "検索に合うフレーズがありません。別の単語で試してください。",
  "survEmptySaved": "保存したフレーズはまだありません — フレーズの⭐を押すとここに集まります。",
  "survEmptyCat": "このカテゴリーにはまだフレーズがありません。",
  "dialTitle": "ドイツ標準語 vs オーストリア・スイス・バイエルン — {rg} 比較",
  "dialSub": "ドイツ標準ドイツ語 vs オーストリア · スイス · バイエルン。同じ意味でも言葉も音も違います。",
  "dialAll": "すべて · {n}",
  "dialMeaning": "意味",
  "dialEmpty": "この地域にはまだ比較がありません。",
  "dialUs": "標準ドイツ語",
  "textbookTitle": "教科書 vs リアル・ドイツ語 — {tb} 枚",
  "textbookSub": "教科書が教える言い方… そしてネイティブが実際に使う言い方。すべてオリジナル。",
  "textbookTextbook": "教科書",
  "textbookReal": "リアル",
  "quizTitle": "5段階サバイバルクイズ",
  "quizSub": "5レベル、各8問：単語 → カフェ・買い物 → 旅行・ホテル → ドイツ vs オーストリア・スイス → 教科書 vs リアル。即時フィードバックと共有できる結果カード。",
  "quizLvBadge": "LV {n}",
  "quizLv1Name": "単語",
  "quizLv2Name": "カフェ＆買い物",
  "quizLv3Name": "旅行＆ホテル",
  "quizLv4Name": "ドイツ vs オーストリア・スイス",
  "quizLv5Name": "教科書 vs リアル",
  "quizLv1Desc": "8問 · この単語の意味は？",
  "quizLv2Desc": "8問 · 注文・支払い・買い物",
  "quizLv3Desc": "8問 · 空港、ホテル、電車",
  "quizLv4Desc": "8問 · オーストリア・スイスの人は何と言う？",
  "quizLv5Desc": "8問 · ネイティブは本当に何と言う？",
  "quizStart": "スタート",
  "quizBest": "ベスト {s}/{n}",
  "quizNoBest": "まだ未挑戦",
  "quizBack": "レベルへ戻る",
  "quizQof": "{i} / {n}",
  "quizScore": "スコア {s}",
  "quizPromptMeaning": "どういう意味？",
  "quizPromptPhrase": "この場面で使うフレーズは？",
  "quizPromptWord": "“{m}”を表す単語は？",
  "quizPromptRegional": "{r}の人はこれを何と言う？",
  "quizPromptTextbook": "ネイティブは本当に何と言う？",
  "quizCorrect": "正解！🎉",
  "quizWrong": "おしい — 正解をハイライトしました。",
  "quizNext": "次へ →",
  "quizSeeResult": "結果を見る →",
  "quizResultTitle": "レベルクリア！",
  "quizResultScore": "{s} / {n} 正解",
  "quizResultPerfect": "完璧！ネイティブみたいです。",
  "quizResultGreat": "すごい — ドイツ語が本当に身についてきています。",
  "quizResultGood": "よくできました — SAMPLEカードを見直してもう一度。",
  "quizResultTry": "いいスタート — タブを見て、もっと強くなって戻ってきましょう。",
  "quizShare": "結果をシェア",
  "quizShareCopied": "クリップボードにコピーしました！",
  "quizPlayAgain": "もう一度",
  "quizNextLevel": "次のレベル →",
  "quizAllLevels": "← 全レベル",
  "quizShareTitle": "MalPop German — サバイバルクイズ",
  "quizShareLine": "{lv} {name}: {s}/{n}",
  "quizRankPerfect": "パーフェクト",
  "quizRankGreat": "ほぼ完璧",
  "quizRankGood": "旅の準備OK",
  "quizRankLow": "ルーキー探検家",
  "proTitle": "MalPop Pro",
  "proSub": "すべてのPRO単語・フレーズ・パターン・地域カード・教科書vsリアルカード・バイブセット・リズフレーズを解放。",
  "priceMonthly": "月額",
  "priceMonthlySub": "いつでも解約",
  "priceYearly": "年額",
  "priceYearlySub": "リリース時7日間トライアル · 月$4.17",
  "saveBadge": "40% OFF",
  "priceLifetime": "リリース限定 生涯版",
  "priceLifetimeSub": "リリース価格 · ずっと使える",
  "perMo": "/月",
  "perYr": "/年",
  "once": "一回",
  "proCta": "ProはGoogle Play公開時に解放",
  "proFine": "このウェブプレビューは閲覧用に開放されています。アプリ公開時にGoogle Playの課金でProが解放されます。",
  "proNoteGeneric": "PRO項目は公開時にMalPop Proで解放されます。SAMPLE表示の項目は今すぐ見られます。",
  "qaUnlock": "QAプレビュー: この端末ですべて解放",
  "qaLock": "QAプレビュー: もう一度ロック",
  "proUnlockedToast": "ProプレビューON — すべてのPRO項目が解放されました。",
  "proLockedToast": "ProプレビューOFF — SAMPLEの制限に戻りました。",
  "soonToast": "Proは公開時に解放 — 今はSAMPLE項目をお楽しみください。",
  "close": "閉じる",
  "footTerms": "規約: 教育用プレビュー。SAMPLE項目は自由に閲覧でき、PRO項目はMalPop Proで解放されます。すべてのフレーズは教科書・番組・出版社の内容を写さないオリジナルです。",
  "footPrivacy": "プライバシーポリシー",
  "footContact": "お問い合わせ",
  "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop German v2.1",
  "ttsUnsupported": "このブラウザでは音声が使えません — 発音ガイドを声に出して読んでみてください。",
  "ttsNoVoice": "🔈 この端末にはこの言語の音声がまだありません — 既定の音声で再生します。端末の設定で音声を追加できます。",
  "loop3": "🔁 3回",
  "loop3Aria": "3回再生: 1.0x, 0.8x, 1.0x",
  "loopStopAria": "リピート停止",
  "gsearchTitle": "🔍 ぜんぶ検索",
  "gsearchPh": "ドイツ語または自分の言語で検索…",
  "gsearchHint": "全タブで{n}件一致",
  "gsearchEmpty": "一致なし — 別の単語で試してください。",
  "gsearchStart": "ドイツ語または自分の言語で単語を入力すると、全タブを一度に検索します。",
  "gsearchGo": "タブを開く",
  "gsPron": "🔤 発音",
  "gsVocab": "📚 単語",
  "gsVibe": "🌡️ バイブ",
  "gsRizz": "💘 リズ",
  "gsPatterns": "🧩 パターン",
  "gsSurvival": "🧳 サバイバル",
  "gsRegional": "🌍 ドイツ vs オーストリア・スイス",
  "gsTextbook": "📚 教科書 vs リアル",
  "srcPron": "発音",
  "srcVocab": "単語",
  "srcSurvival": "サバイバル",
  "srcPatterns": "パターン",
  "srcVibe": "バイブ",
  "srcRizz": "リズ",
  "srcRegional": "ドイツ vs オーストリア・スイス",
  "srcTextbook": "教科書 vs リアル",
  "srcQuiz": "クイズ",
  "proNoteVocab": "PRO単語（{voc}語中{vocP}語）はMalPop Proで解放。SAMPLE単語{vocS}語は今すぐ見られます。",
  "proNoteVibe": "PROバイブセット（{vb}中{vbP}）はMalPop Proで解放。SAMPLEセット{vbS}（各カテゴリーの最初の1つ）は今すぐ見られます。",
  "proNoteRizz": "PROリズフレーズ（{rz}中{rzP}）はMalPop Proで解放。SAMPLEフレーズ{rzS}（各グループ2つ）は今すぐ見られます。",
  "proNotePatterns": "PROパターン（{pat}中{patP}）はMalPop Proで解放。SAMPLEパターン{patS}は今すぐ見られます。",
  "proNoteSurvival": "PROフレーズ（{surv}中{survP}）はMalPop Proで解放。SAMPLEフレーズ{survS}（各カテゴリー5〜6つ）は今すぐ見られます。",
  "proNoteRegional": "PRO地域カード（{rg}中{rgP}）はMalPop Proで解放。SAMPLEカード{rgS}（各地域6つ）は今すぐ見られます。",
  "proNoteTextbook": "PRO教科書vsリアルカード（{tb}中{tbP}）はMalPop Proで解放。SAMPLEカード{tbS}は今すぐ見られます。",
  "proF8t": "単語・パターン・サバイバル・地域・教科書 vs リアル — すべてのPROカード",
  "proF8s": "SAMPLE項目は今すぐ見られます",
  "emgTitle": "緊急電話番号 — タップで発信",
  "emg911": "アメリカ · 警察 · 消防 · 救急",
  "emg999": "イギリス · 緊急（警察・消防・救急）",
  "emg112": "ヨーロッパ · 統合緊急 (112)",
  "emgNote": "スマホでタップするとすぐ発信できます。今まさに危険なときは、現地の緊急番号に先に電話してください。",
  "ewTitle": "9:16 旅行緊急壁紙",
  "ewSub": "ロック画面サイズ（1080×1920）に緊急番号・アレルギー・ホテル住所を入れてPNGで保存。",
  "ewPeanut": "ピーナッツなし",
  "ewPork": "豚肉なし",
  "ewShellfish": "甲殻類なし",
  "ewMild": "辛くしないで",
  "ewVeg": "ベジタリアン",
  "ewPlacePh": "ホテル・住所（任意）",
  "ewGen": "壁紙を作成・PNG保存",
  "ewPreviewAlt": "緊急壁紙のプレビュー",
  "ewSavedToast": "緊急壁紙のPNGを保存しました。",
  "ewDownload": "PNG保存",
  "ewShare": "シェア",
  "ewShareTitle": "旅行緊急壁紙をシェア",
  "pronCount": "{n}音",
  "pronCountOne": "1音",
  "questAria": "毎日3分コース",
  "questTitle": "🔥 今日の3分コース",
  "questProgress": "{n} / 3 完了",
  "questListen": "3回聞く",
  "questSave": "ブックマーク・復習 1回",
  "questQuiz": "クイズ1回",
  "questDoneMsg": "🎉 マルポピ：今日の3分コース完了！また明日。",
  "questStreak": "🔥 {n}日連続",
  "questStreakZero": "🔥 今日からスタート",
  "questFreezeTitle": "週1回の連続フリーズ — 毎週月曜に補充、1日空くと自動で使われます",
  "questWeekAria": "今週のフレームカレンダー",
  "questDays": "月,火,水,木,金,土,日",
  "questToneBtn": "🌡️ Vibe Lab",
  "questSrsBtn": "🔁 復習",
  "questSrsDue": "今日の復習：{n}枚",
  "questNoDue": "今日の復習なし",
  "srsKicker": "🔁 復習ノート · 1 · 3 · 7 · 14日",
  "srsTitle": "また会いましょう",
  "srsSub": "間違えたカードや保存したカードが、1・3・7・14日後のベストな日に戻ってきます。",
  "srsEmptyTitle": "復習するカードはまだありません",
  "srsEmptyBody": "カードの「＋復習」を押すか、クイズで間違えると、ここに自動でたまります。",
  "srsDue": "今日の復習：{n}枚",
  "srsTotal": "ノートに{n}枚",
  "srsProgress": "{i} / {n}",
  "srsShow": "意味を見る",
  "srsGood": "覚えてた ✓",
  "srsForgot": "あいまい ✗",
  "srsNext": "次の復習：{n}日後",
  "srsWrongNote": "大丈夫 — 明日また会いましょう。",
  "srsDoneTitle": "復習完了！",
  "srsDoneBody": "今日は{n}枚復習しました。",
  "srsClose": "完了",
  "srsMore": "もっと復習する",
  "srsLimit": "今日の復習は{n}枚完了 — Proなら無制限です。",
  "srsAdd": "＋復習",
  "srsAdded": "✓復習",
  "srsAddAria": "復習ノートに追加",
  "srsToast": "復習ノートに追加 — 初回の復習は1日後です。",
  "srsAlready": "すでに復習ノートに入っています。",
  "srsStep": "ステップ {b}/4 · 次は{d}日後",
  "srsFront": "意味を思い出してみましょう",
  "proNoteSrs": "復習ノート：1日10枚まで復習できます — Proは無制限。",
  "proF9t": "復習ノート（1・3・7・14日）— 無制限",
  "proF9s": "1日10枚の復習がお試し · Proで無制限",
  "tqLaunch": "🌡️ Vibe Lab クイズ",
  "tqKicker": "🌡️ Vibe Lab · 温度クイズ",
  "tqTitle": "この温度、どれ？",
  "tqSub": "場面を読んで正しいドイツ語を選びましょう — 間違えた文は復習ノートに自動登録。",
  "tqQTemp": "この文はどの温度？",
  "tqQPick": "この温度に合うドイツ語を選ぼう",
  "tqSituation": "場面",
  "tqCorrect": "正解！",
  "tqWrong": "おしい — 正解をハイライトしました。",
  "tqWhy": "👃 バイブのポイント",
  "tqCompare": "3つの温度をくらべる",
  "tqSaveSet": "⭐ このセットを保存",
  "tqSavedSet": "✓ 復習に保存済み",
  "tqNext": "次へ →",
  "tqSeeResult": "結果を見る",
  "tqDoneTitle": "Vibe Lab完了！",
  "tqDoneScore": "{n}問中 {s}問正解",
  "tqDoneBest": "今日のベスト：{n} / 5",
  "tqPractice": "もう5問（Pro）",
  "tqClose": "完了",
  "tqDaily": "今日：{n} / 5 回答済み · Proは無制限",
  "tqLimitTitle": "今日の5問が終わりました",
  "tqLimitBody": "Proなら{vb}すべての場面で無制限に練習できます。",
  "tqWrongAdded": "復習ノートに追加しました。",
  "tqSayIn": "{level}で言うと？",
  "tqProgress": "{i} / {n}",
  "tqSaveToast": "復習ノートに保存しました。",
  "proNoteToneQuiz": "Vibe Lab：1日5問お試し — Proは{vb}セットすべてで無制限。",
  "proF10t": "Vibe Lab クイズ — 無制限",
  "proF10s": "1日5問・{vb}場面 · Proで無制限",
  "micAria": "マイクで検索",
  "micStopAria": "マイクを止める",
  "micHint": "🎙️ マイクに向かって話してね",
  "micListening": "聞いています…話してください",
  "micUnsupported": "このブラウザは音声検索に対応していません。",
  "micDenied": "マイクの許可が拒否されました。",
  "micError": "マイクのエラー — もう一度お試しください。",
  "micNoSpeech": "聞き取れませんでした — もう一度話してください。",
  "micResultToast": "音声検索: “{q}”",
  "handsfreeBtn": "🎧 ハンズフリー連続再生",
  "handsfreeStop": "ハンズフリー停止",
  "handsfreeNow": "再生中 · {i}/{n}",
  "handsfreeNextAria": "次のフレーズ",
  "handsfreeCloseAria": "プレーヤーを閉じる",
  "handsfreeDone": "連続再生おわり！お疲れさま。",
  "handsfreeEmpty": "このリストに再生できるフレーズがありません。",
  "handsfreeTrialToast": "ハンズフリーお試し3フレーズが終わりました — Proは無制限です。",
  "proNoteMic": "🎙️ マイク音声検索はMalPop Pro専用 — 話した単語を10言語の音声認識で検索欄にすぐ入れます。",
  "proNoteHandsfree": "🎧 ハンズフリー連続再生はProで無制限 — 非Proは3フレーズのお試し後にProのご案内が開きます。",
  "klookTitle": "🎟️ 旅行チケット＆ツアー · Klook",
  "klookSub": "DB・空港列車、観光スポットのチケット、日帰りツアー、eSIM — Klookで事前予約。",
  "klookBtn": "🎟️ Klookで予約 ↗",
  "klookNote": "アフィリエイトリンク：追加費用なしで少額の手数料を受け取る場合があります。",
  "vocLoading": "単語を読み込み中…",
  "tabBusiness": "💼 ビジネス ({bz})",
  "tabHumor": "😂 ユーモア・本音 ({hm})",
  "tabLiteral": "🔄 直訳→自然 ({lt})",
  "tabConnectors": "🔗 つなぎ言葉 ({gw})",
  "bizTitle": "ビジネス英語 — {bz}フレーズ",
  "bizSub": "メール・メッセージ、会議・発表、日程・断り、交渉・依頼、敬称・マナーの5カテゴリー × 28。🔊 聞く、⭐ 保存、🔁 復習。",
  "bizTipTag": "使い方",
  "proNoteBusiness": "PROビジネスフレーズ（{bz}中{bzP}）はMalPop Proで解放。SAMPLE {bzS}つ（各カテゴリー4つ）は今すぐ見られます。",
  "humTitle": "ユーモア＆本音 — {hm}本",
  "humSub": "建前と本音が違う表現——やわらかい断り・控えめな表現・皮肉・冗談・慣用句・場面の本音。空気の読み方つき。",
  "humSaid": "こう言う",
  "humLiteral": "建前・表面の意味",
  "humReal": "本音・本当の意味",
  "humNunchi": "空気を読むヒント",
  "proNoteHumor": "PROユーモア・本音（{hm}中{hmP}）はMalPop Proで解放。SAMPLE {hmS}つ（各カテゴリー5つ）は今すぐ見られます。",
  "litTitle": "直訳→自然な英語 — {lt}組",
  "litSub": "❌ 直訳・コングリッシュ・教科書式を ✅ ネイティブが本当に使う自然な英語へ。理由もひとこと。",
  "litWrong": "直訳（不自然）",
  "litRight": "自然な英語",
  "litWhy": "理由",
  "litCount": "{n}組",
  "litCountOne": "1組",
  "proNoteLiteral": "PRO自然英語（{lt}組中{ltP}組）はMalPop Proで解放。SAMPLE {ltS}組（各カテゴリー4組）は今すぐ見られます。",
  "connTitle": "つなぎ言葉・口癖 — {gw}パック",
  "connSub": "doch · mal · halt · ja · eigentlich · genau · hast du / haben Sie…初心者向けの一行意味と一例付きの200文の接着単語。",
  "connGuideTitle": "🔗 つなぎ言葉って？",
  "connGuideBody": "文と文をくっつける「のり」のような言葉。ひとつ覚えるだけでぐっと自然になります。",
  "connEasy": "やさしい意味",
  "connExample": "例文",
  "gwCount": "{n}個",
  "gwCountOne": "1個",
  "proNoteConnectors": "PROつなぎ言葉（{gw}中{gwP}）はMalPop Proで解放。SAMPLE {gwS}個（各カテゴリー3個）は今すぐ見られます。",
  "gsBusiness": "💼 ビジネス",
  "gsHumor": "😂 ユーモア・本音",
  "gsLiteral": "🔄 自然な英語",
  "gsConnectors": "🔗 つなぎ言葉",
  "srcBusiness": "ビジネス",
  "srcHumor": "ユーモア・本音",
  "srcLiteral": "自然な英語",
  "srcConnectors": "つなぎ言葉",
  "emg110": "警察 (110)",
  "gsearchTotal": "🔍 {n} 個のアイテムが検索可能 — すべてのタブを一度に検索できます。"
 },
 "zh": {
  "wpText": "de.malpop.com · v2.1",
  "langAria": "学习者语言",
  "searchBtn": "搜索",
  "searchAria": "搜索所有标签页",
  "streakOne": "🔥 连续 1 天",
  "streakMany": "🔥 连续 {n} 天",
  "heroTitle": "说真正的德语，<br>像汽水一样一口一个。",
  "heroSub": "{pron} 发音 · {voc} 词汇 · {vb} 语气 · {rz} 情话 · {pat} 句型 · {surv} 生存 · {rg} 德国 vs 奥地利 vs 瑞士 · {tb} 课本 vs 现实 · {gw} 粘合词 · 可搜索 {all} 项",
  "phonTitle": "简易音标",
  "phonSample": "« GOO-ten TAHK » 风格",
  "phonAria": "简易音标",
  "tabPron": "🔤 发音 ({pron})",
  "tabVocab": "📚 单词 ({voc})",
  "tabVibe": "🌡️ 语气 ({vb})",
  "tabPatterns": "🧩 句型 ({pat})",
  "tabSurvival": "🧳 生存 ({surv})",
  "tabRegional": "🌍 德国 vs 奥地利·瑞士 ({rg})",
  "tabTextbook": "📚 课本 vs 现实 ({tb})",
  "tabQuiz": "🎮 测验 · 5 级",
  "tabAria": "模式",
  "pronTitle": "发音、变音与 ß 小抄 — {pron} 个音",
  "pronSub": "变音 ä·ö·ü · ß 与 ss · ch（ich·ach）· 德语 R · 元音组合 — 支持 1.0x / 0.8x / 🔁 3x TTS。",
  "pronAll": "全部 · {n}",
  "pronIpa": "IPA",
  "pronSay": "这样读",
  "pronTip": "怎么发音",
  "pronEx": "例句",
  "pronPick": "点一下音块就能听。",
  "pronFoot": "提示：不要每个词都追求完美，像母语者一样把词连起来说。点任意音块可以用 1.0x / 0.8x 听，也可以循环 3 次。",
  "pronG": "发音组",
  "vocTitle": "词汇 — {voc} 基本词汇",
  "vocSub": "35 个类别 · 7,000 个高频词 ({voc}) — 10 个经典主题、der / die / das 性别名词、形容词和副词，再加上健康、法律、农业、工具、育儿、媒体、婚礼、教堂与寺庙、拟声词、量词 10 个日常主题，以及商务、住房、银行、医院、外卖、宠物、社交媒体、保险与机关、交通 10 个主题。点按 🔊 收听单词，然后点按 1.0x 或 0.8x 的示例。 ⭐ 保存以供日后使用。",
  "vocSearch": "搜德语或你的语言…",
  "vocAll": "全部 · {n}",
  "vocSaved": "⭐ 已收藏 · {n}",
  "vocCount": "{n} 个词",
  "vocCountOne": "1 个词",
  "vocExLabel": "例句",
  "vocEmptySearch": "没有匹配的单词，换一个词试试。",
  "vocEmptySaved": "还没有收藏的单词 — 点任意单词的 ⭐ 就会留在这里。",
  "vocEmptyCat": "这个类别还没有单词。",
  "metaHint": "{s} SAMPLE · {p} PRO · 点 🔊 听",
  "sample": "SAMPLE",
  "pro": "PRO",
  "tipTag": "提示",
  "noteTag": "注释",
  "vibeTag": "语气",
  "listen": "听 1.0x",
  "slow": "慢速 0.8x",
  "survLock": "🔒 用 MalPop Pro 解锁",
  "survSavedOn": "已加入收藏 ⭐",
  "survSavedOff": "已取消收藏",
  "survMore": "再看 · 还剩 {n} 个",
  "starAria": "收藏",
  "starAriaOn": "取消收藏",
  "catAllDesc": "所有类别在一个列表里 — 按情境筛选，或用你的语言搜索。",
  "catSavedDesc": "⭐ 收藏的项目保存在这台设备上(localStorage)。",
  "vibeTitle": "Vibe 滑杆 — {vb} 组温度",
  "vibeSub": "同一个情境，三种温度：随意 → 礼貌 → 正式。拖动滑杆听听区别。",
  "vibeSegAria": "语气分区",
  "vibeSegSlider": "🌡️ 滑杆 · {vb}",
  "vibeSegRizz": "💘 撩人句 · {rz}", "rizzChip": "💘 撩人句 · {rz}",
  "vibeCount": "{n} 个情境",
  "vibeCountOne": "1 个情境",
  "vibeEmpty": "这个类别还没有情境。",
  "vibeLvCasual": "Lv 1 · 随意",
  "vibeLvPolite": "Lv 2 · 礼貌",
  "vibeLvFormal": "Lv 3 · 正式",
  "vibeLvCasualSub": "朋友 · 放松",
  "vibeLvPoliteSub": "礼貌 · 日常",
  "vibeLvFormalSub": "正式 · 商务",
  "vibeSliderAria": "温度：随意、礼貌或正式",
  "rizzTitle": "💘 夸人与开场 — {rz} 句",
  "rizzSub": "健康得体的夸奖和开场，三种气质：可爱 · 自信 · 真诚。每张卡都告诉你什么时候用。",
  "rizzAll": "全部 · {n}",
  "rizzSaved": "⭐ 已收藏 · {n}",
  "rizzCount": "{n} 句",
  "rizzCountOne": "1 句",
  "rizzTip": "什么时候用",
  "rizzEmpty": "这种气质还没有句子。",
  "vibeLabBtn": "🌡️ Vibe Lab 测验",
  "patTitle": "核心句型 — {pat} 个公式",
  "patSub": "入门 {patB} · 旅行/日常 {patT} · 礼貌/商务 {patE} · 日常 {patD}。把词填进空格就能说 — 每个句型配两个现成例句。",
  "patPillAll": "全部 · {n}",
  "patSearch": "搜句型或例句…",
  "patCount": "{n} 个句型",
  "patCountOne": "1 个句型",
  "patSlotTag": "空格",
  "patNuanceTag": "语气",
  "patAllDesc": "四个级别在一个列表里 — 按级别筛选，或搜德语或你的语言。",
  "patEmptySearch": "没有匹配的句型，换一个词试试。",
  "survTitle": "旅行生存 — {surv} 句",
  "survSub": "29 个真实场景 — 机场、入境、酒店、餐厅、火车与地铁、咖啡馆与啤酒花园、购物、医院、紧急，酒吧、邮局、租房、美发店、乘船、教堂与寺庙、外卖、事故、办事、婚礼，以及银行柜台、学校、健身房、汽车与停车、警察、办公室、宠物医院、网购、海滩、露营。点 🔊 听，🐢 慢速，⭐ 收藏。",
  "survAll": "全部 · {n}",
  "survSaved": "⭐ 已收藏 · {n}",
  "survSearch": "搜德语或你的语言…",
  "survClear": "清除搜索",
  "survCount": "{n} 句",
  "survCountOne": "1 句",
  "survEmptySearch": "没有匹配的句子，换一个词试试。",
  "survEmptySaved": "还没有收藏的句子 — 点任意句子的 ⭐ 就会留在这里。",
  "survEmptyCat": "这个类别还没有句子。",
  "dialTitle": "德国标准德语 vs 奥地利·瑞士·巴伐利亚 — {rg} 个比较",
  "dialSub": "德国标准德语 vs 奥地利 · 瑞士 · 巴伐利亚。意思一样，词和发音都不同。",
  "dialAll": "全部 · {n}",
  "dialMeaning": "意思",
  "dialEmpty": "这个地区还没有对比。",
  "dialUs": "标准德语",
  "textbookTitle": "课本 vs 现实德语 — {tb} 张",
  "textbookSub": "课本教你怎么说… 母语者实际上怎么说。全部原创句子。",
  "textbookTextbook": "课本",
  "textbookReal": "现实",
  "quizTitle": "5 级生存测验",
  "quizSub": "五个级别，各 8 题：单词 → 咖啡与购物 → 旅行与酒店 → 德国 vs 奥地利·瑞士 → 课本 vs 现实。即时反馈和可分享的成绩卡。",
  "quizLvBadge": "LV {n}",
  "quizLv1Name": "单词",
  "quizLv2Name": "咖啡与购物",
  "quizLv3Name": "旅行与酒店",
  "quizLv4Name": "德国 vs 奥地利·瑞士",
  "quizLv5Name": "课本 vs 现实",
  "quizLv1Desc": "8 题 · 这个词什么意思？",
  "quizLv2Desc": "8 题 · 点单、付款、购物",
  "quizLv3Desc": "8 题 · 机场、酒店与火车",
  "quizLv4Desc": "8 题 · 奥地利或瑞士人会怎么说？",
  "quizLv5Desc": "8 题 · 母语者真的怎么说？",
  "quizStart": "开始",
  "quizBest": "最好 {s}/{n}",
  "quizNoBest": "还没玩过",
  "quizBack": "回到级别",
  "quizQof": "{i} / {n}",
  "quizScore": "得分 {s}",
  "quizPromptMeaning": "这是什么意思？",
  "quizPromptPhrase": "这个情境用哪一句？",
  "quizPromptWord": "“{m}”对应哪个单词？",
  "quizPromptRegional": "{r} 人这句话怎么说？",
  "quizPromptTextbook": "母语者真的会怎么说？",
  "quizCorrect": "答对了！🎉",
  "quizWrong": "差一点 — 已高亮正确答案。",
  "quizNext": "下一题 →",
  "quizSeeResult": "看结果 →",
  "quizResultTitle": "过关！",
  "quizResultScore": "{s} / {n} 正确",
  "quizResultPerfect": "完美！你说得像本地人。",
  "quizResultGreat": "很棒 — 你的德语真的在进步。",
  "quizResultGood": "做得不错 — 复习一下 SAMPLE 卡片再来一次。",
  "quizResultTry": "好的开始 — 逛逛标签页，变强了再回来。",
  "quizShare": "分享结果",
  "quizShareCopied": "已复制到剪贴板！",
  "quizPlayAgain": "再玩一次",
  "quizNextLevel": "下一级 →",
  "quizAllLevels": "← 全部级别",
  "quizShareTitle": "MalPop German — 生存测验",
  "quizShareLine": "{lv} {name}: {s}/{n}",
  "quizRankPerfect": "满分",
  "quizRankGreat": "近乎完美",
  "quizRankGood": "旅行就绪",
  "quizRankLow": "新手探险家",
  "proTitle": "MalPop Pro",
  "proSub": "解锁所有 PRO 单词、句子、句型、地区卡、课本vs现实卡、语气组和撩人句。",
  "priceMonthly": "月付",
  "priceMonthlySub": "随时取消",
  "priceYearly": "年付",
  "priceYearlySub": "发布时 7 天试用 · 每月 $4.17",
  "saveBadge": "省 40%",
  "priceLifetime": "发布期终身版",
  "priceLifetimeSub": "发布价 · 永久使用",
  "perMo": "/月",
  "perYr": "/年",
  "once": "一次",
  "proCta": "Pro 将在 Google Play 发布时开放",
  "proFine": "这个网页预览开放浏览。应用发布时通过 Google Play 付费解锁 Pro。",
  "proNoteGeneric": "PRO 项目将在发布时用 MalPop Pro 解锁。标有 SAMPLE 的内容现在就能看。",
  "qaUnlock": "QA 预览：在这台设备上全部解锁",
  "qaLock": "QA 预览：重新锁定",
  "proUnlockedToast": "Pro 预览已开启 — 所有 PRO 项目已解锁。",
  "proLockedToast": "Pro 预览已关闭 — SAMPLE 限制恢复。",
  "soonToast": "Pro 发布时开放 — 先享受 SAMPLE 内容吧。",
  "close": "关闭",
  "footTerms": "条款：教育预览。SAMPLE 内容可自由浏览，PRO 内容用 MalPop Pro 解锁。所有句子均为原创，不摘自任何课本、节目或出版社。",
  "footPrivacy": "隐私政策",
  "footContact": "联系",
  "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop German v2.1",
  "ttsUnsupported": "这个浏览器不支持语音 — 请把发音指南大声读出来。",
  "ttsNoVoice": "🔈 此设备还没有该语言的语音 — 使用默认语音播放。可在系统设置中添加语音。",
  "loop3": "🔁 3 次",
  "loop3Aria": "播放 3 次：1.0x、0.8x、1.0x",
  "loopStopAria": "停止重复",
  "gsearchTitle": "🔍 搜索全部",
  "gsearchPh": "搜德语或你的语言…",
  "gsearchHint": "所有标签页共 {n} 个匹配",
  "gsearchEmpty": "没有匹配 — 换一个词试试。",
  "gsearchStart": "输入德语或你的语言的词，一次搜索所有标签页。",
  "gsearchGo": "打开标签页",
  "gsPron": "🔤 发音",
  "gsVocab": "📚 单词",
  "gsVibe": "🌡️ 语气",
  "gsRizz": "💘 撩人句",
  "gsPatterns": "🧩 句型",
  "gsSurvival": "🧳 生存",
  "gsRegional": "🌍 德国 vs 奥地利·瑞士",
  "gsTextbook": "📚 课本 vs 现实",
  "srcPron": "发音",
  "srcVocab": "单词",
  "srcSurvival": "生存",
  "srcPatterns": "句型",
  "srcVibe": "语气",
  "srcRizz": "撩人句",
  "srcRegional": "德国 vs 奥地利·瑞士",
  "srcTextbook": "课本 vs 现实",
  "srcQuiz": "测验",
  "proNoteVocab": "PRO 单词（{voc} 个中的 {vocP} 个）用 MalPop Pro 解锁。SAMPLE 单词 {vocS} 个现在可看。",
  "proNoteVibe": "PRO 语气组（{vb} 组中的 {vbP} 组）用 MalPop Pro 解锁。SAMPLE 组 {vbS}（每类第一组）现在可看。",
  "proNoteRizz": "PRO 情话（{rz} 句中 {rzP} 句）用 MalPop Pro 解锁。{rzS} 句 SAMPLE（每组 2 句）现在就能看。",
  "proNotePatterns": "PRO 句型（{pat} 个中的 {patP} 个）用 MalPop Pro 解锁。SAMPLE 句型 {patS} 个现在可看。",
  "proNoteSurvival": "PRO 句子（{surv} 句中的 {survP} 句）用 MalPop Pro 解锁。SAMPLE 句 {survS}（每类 5–6 句）现在可看。",
  "proNoteRegional": "PRO 地区卡（{rg} 张中的 {rgP} 张）用 MalPop Pro 解锁。SAMPLE 卡 {rgS}（每区 6 张）现在可看。",
  "proNoteTextbook": "PRO 课本vs现实卡（{tb} 张中的 {tbP} 张）用 MalPop Pro 解锁。SAMPLE 卡 {tbS} 张现在可看。",
  "proF8t": "单词 · 句型 · 生存 · 地区 · 课本 vs 现实 — 所有 PRO 卡",
  "proF8s": "SAMPLE 内容现在可看",
  "emgTitle": "紧急电话 — 点击直接拨打",
  "emg911": "美国 · 警察 · 消防 · 救护车",
  "emg999": "英国 · 紧急（警察 · 消防 · 救护车）",
  "emg112": "欧洲 · 综合紧急 (112)",
  "emgNote": "在手机上点击即可直接拨打。如果你现在正处于危险中，请先拨打当地紧急号码。",
  "ewTitle": "9:16 旅行紧急壁纸",
  "ewSub": "锁屏尺寸（1080×1920），包含紧急号码、过敏信息和酒店地址，保存为 PNG。",
  "ewPeanut": "不要花生",
  "ewPork": "不要猪肉",
  "ewShellfish": "不要贝类",
  "ewMild": "不辣",
  "ewVeg": "素食",
  "ewPlacePh": "酒店或地址（选填）",
  "ewGen": "生成壁纸 · 保存 PNG",
  "ewPreviewAlt": "紧急壁纸预览",
  "ewSavedToast": "已保存紧急壁纸 PNG。",
  "ewDownload": "保存 PNG",
  "ewShare": "分享",
  "ewShareTitle": "分享旅行紧急壁纸",
  "pronCount": "{n} 个音",
  "pronCountOne": "1 个音",
  "questAria": "每日3分钟课程",
  "questTitle": "🔥 今日3分钟课程",
  "questProgress": "{n} / 3 完成",
  "questListen": "听3次",
  "questSave": "收藏或复习 1次",
  "questQuiz": "完成1次测验",
  "questDoneMsg": "🎉 马尔波比：今天的3分钟课程完成！明天见。",
  "questStreak": "🔥 连续 {n} 天",
  "questStreakZero": "🔥 今天开始",
  "questFreezeTitle": "每周1次连续冻结 — 每周一自动补充，漏掉一天时自动使用",
  "questWeekAria": "本周火焰日历",
  "questDays": "一,二,三,四,五,六,日",
  "questToneBtn": "🌡️ 语气实验室",
  "questSrsBtn": "🔁 复习",
  "questSrsDue": "今日复习：{n} 张",
  "questNoDue": "今日无需复习",
  "srsKicker": "🔁 复习笔记本 · 1 · 3 · 7 · 14 天",
  "srsTitle": "再次相见",
  "srsSub": "答错或收藏的卡片会在 1、3、7、14 天后准时回来。",
  "srsEmptyTitle": "还没有要复习的卡片",
  "srsEmptyBody": "点击卡片上的「＋复习」，或者测验答错，就会自动收录在这里。",
  "srsDue": "今日复习：{n} 张",
  "srsTotal": "笔记本共 {n} 张",
  "srsProgress": "{i} / {n}",
  "srsShow": "显示意思",
  "srsGood": "记住了 ✓",
  "srsForgot": "有点模糊 ✗",
  "srsNext": "下次复习：{n} 天后",
  "srsWrongNote": "没关系 — 明天再见一次。",
  "srsDoneTitle": "复习完成！",
  "srsDoneBody": "今天复习了 {n} 张卡片。",
  "srsClose": "完成",
  "srsMore": "继续复习",
  "srsLimit": "今天已复习 {n} 张 — Pro 可无限复习。",
  "srsAdd": "＋复习",
  "srsAdded": "✓复习",
  "srsAddAria": "加入复习笔记本",
  "srsToast": "已加入复习笔记本 — 1 天后第一次复习。",
  "srsAlready": "已经在复习笔记本里了。",
  "srsStep": "阶段 {b}/4 · 下次 {d} 天后",
  "srsFront": "回想一下意思",
  "proNoteSrs": "复习笔记本：每天可复习 10 张 — Pro 无限。",
  "proF9t": "复习笔记本（1 · 3 · 7 · 14 天）— 无限",
  "proF9s": "每天可试 10 张 · Pro 无限",
  "tqLaunch": "🌡️ 语气实验室测验",
  "tqKicker": "🌡️ 语气实验室 · 温度测验",
  "tqTitle": "这句话是几度？",
  "tqSub": "读懂情境，选出正确的德语 — 答错的句子会自动存入复习笔记。",
  "tqQTemp": "这句话是什么温度？",
  "tqQPick": "选出适合这个温度的德语句子",
  "tqSituation": "情境",
  "tqCorrect": "答对了！",
  "tqWrong": "差一点 — 已高亮正确答案。",
  "tqWhy": "👃 语感要点",
  "tqCompare": "三种温度对比",
  "tqSaveSet": "⭐ 收藏这一组",
  "tqSavedSet": "✓ 已存到复习",
  "tqNext": "下一题 →",
  "tqSeeResult": "查看结果",
  "tqDoneTitle": "语气实验室完成！",
  "tqDoneScore": "{n} 题答对 {s} 题",
  "tqDoneBest": "今日最佳：{n} / 5",
  "tqPractice": "再练 5 题（Pro）",
  "tqClose": "完成",
  "tqDaily": "今天：{n} / 5 已答 · Pro 无限",
  "tqLimitTitle": "今天的 5 题已完成",
  "tqLimitBody": "Pro 可在全部 {vb} 个情境中无限练习。",
  "tqWrongAdded": "已加入复习笔记本。",
  "tqSayIn": "用「{level}」怎么说？",
  "tqProgress": "{i} / {n}",
  "tqSaveToast": "已保存到复习笔记本。",
  "proNoteToneQuiz": "语气实验室：每天 5 题 — Pro 可在 {vb} 组全部无限练习。",
  "proF10t": "语气实验室测验 — 无限",
  "proF10s": "每天 5 题 · {vb} 个情境 · Pro 无限",
  "micAria": "语音搜索",
  "micStopAria": "停止语音",
  "micHint": "🎙️ 对着麦克风说",
  "micListening": "正在听…请说",
  "micUnsupported": "此浏览器不支持语音搜索。",
  "micDenied": "麦克风权限被拒绝。",
  "micError": "麦克风出错 — 请重试。",
  "micNoSpeech": "没听清 — 请再说一次。",
  "micResultToast": "语音搜索：“{q}”",
  "handsfreeBtn": "🎧 免提连续听",
  "handsfreeStop": "停止免提播放",
  "handsfreeNow": "正在播放 · {i}/{n}",
  "handsfreeNextAria": "下一句",
  "handsfreeCloseAria": "关闭播放器",
  "handsfreeDone": "连续听结束！辛苦了。",
  "handsfreeEmpty": "这个列表里没有可播放的句子。",
  "handsfreeTrialToast": "免提试用 3 句已听完 — Pro 可无限畅听。",
  "proNoteMic": "🎙️ 麦克风语音搜索是 MalPop Pro 专属 — 用 10 种语言的语音识别把你说的话填进搜索框。",
  "proNoteHandsfree": "🎧 免提连续听在 Pro 中无限畅听 — 非 Pro 用户试听 3 句后会弹出 Pro 提示。",
  "klookTitle": "🎟️ 旅行门票与一日游 · Klook",
  "klookSub": "DB 与机场列车、景点门票、一日游、eSIM — 在 Klook 提前预订。",
  "klookBtn": "🎟️ 在 Klook 预订 ↗",
  "klookNote": "联盟推广链接：我们可能获得少量佣金，您无需额外付费。",
  "vocLoading": "正在加载单词…",
  "tabBusiness": "💼 商务 ({bz})",
  "tabHumor": "😂 幽默·潜台词 ({hm})",
  "tabLiteral": "🔄 直译→自然 ({lt})",
  "tabConnectors": "🔗 粘合词 ({gw})",
  "bizTitle": "商务英语 — {bz} 句",
  "bizSub": "邮件与消息、会议与汇报、日程与婉拒、谈判与请求、称呼与礼仪 5 类 × 28。🔊 听、⭐ 收藏、🔁 复习。",
  "bizTipTag": "用法",
  "proNoteBusiness": "PRO 商务句子（{bz} 句中 {bzP} 句）用 MalPop Pro 解锁。SAMPLE {bzS} 句（每类 4 句）现在就能看。",
  "humTitle": "幽默与潜台词 — {hm} 条",
  "humSub": "字面意思和真实含义不同的话——委婉拒绝、低调说法、反讽、玩笑、习语、场合潜台词，还有察言观色小贴士。",
  "humSaid": "他们会说",
  "humLiteral": "字面意思",
  "humReal": "真实含义",
  "humNunchi": "察言观色小贴士",
  "proNoteHumor": "PRO 幽默与潜台词（{hm} 条中 {hmP} 条）用 MalPop Pro 解锁。SAMPLE {hmS} 条（每类 5 条）现在就能看。",
  "litTitle": "直译→自然英语 — {lt} 对",
  "litSub": "❌ 直译、中式英语、课本式表达 → ✅ 母语者真正在用的自然英语，附一句话理由。",
  "litWrong": "直译（别扭）",
  "litRight": "自然英语",
  "litWhy": "原因",
  "litCount": "{n} 对",
  "litCountOne": "1 对",
  "proNoteLiteral": "PRO 自然英语（{lt} 对中 {ltP} 对）用 MalPop Pro 解锁。SAMPLE {ltS} 对（每类 4 对）现在就能看。",
  "connTitle": "粘合词 — {gw} 包",
  "connSub": "doch · mal ·halt · ja · eigentlich · genau · hast du / haben Sie… 200 个句子粘合词，具有初学者的单行含义和一个示例。",
  "connGuideTitle": "🔗 什么是粘合词？",
  "connGuideBody": "它们是把句子连在一起的「胶水」词。只要学会一个，说话就会自然得多。",
  "connEasy": "简单解释",
  "connExample": "例句",
  "gwCount": "{n} 个",
  "gwCountOne": "1 个",
  "proNoteConnectors": "PRO 粘合词（{gw} 个中 {gwP} 个）用 MalPop Pro 解锁。{gwS} 个 SAMPLE（每类 3 个）现在就能看。",
  "gsBusiness": "💼 商务",
  "gsHumor": "😂 幽默·潜台词",
  "gsLiteral": "🔄 自然英语",
  "gsConnectors": "🔗 粘合词",
  "srcBusiness": "商务",
  "srcHumor": "幽默·潜台词",
  "srcLiteral": "自然英语",
  "srcConnectors": "粘合词",
  "emg110": "警察 (110)",
  "gsearchTotal": "🔍 {n} 个项目可搜索 - 一次搜索所有选项卡。"
 },
 "es": {
  "wpText": "de.malpop.com · v2.1",
  "langAria": "Idioma del aprendiz",
  "searchBtn": "Buscar",
  "searchAria": "Buscar en todas las pestañas",
  "streakOne": "🔥 Racha de 1 día",
  "streakMany": "🔥 Racha de {n} días",
  "heroTitle": "Habla auténtico alemán,<br>un pop a la vez.",
  "heroSub": "{pron} sonidos · {voc} vocabulario · {vb} vibe · {rz} rizz · {pat} patrones · {surv} supervivencia · {rg} Alemania vs Austria vs Suiza · {tb} libro vs real · {gw} palabras de unión · {all} elementos buscables",
  "phonTitle": "Fonética fácil",
  "phonSample": "Estilo « GOO-ten TAHK »",
  "phonAria": "Fonética fácil",
  "tabPron": "🔤 Sonidos ({pron})",
  "tabVocab": "📚 Vocab ({voc})",
  "tabVibe": "🌡️ Vibe ({vb})",
  "tabPatterns": "🧩 Patrones ({pat})",
  "tabSurvival": "🧳 Supervivencia ({surv})",
  "tabRegional": "🌍 DE vs AT vs CH ({rg})",
  "tabTextbook": "📚 Libro vs Real ({tb})",
  "tabQuiz": "🎮 Quiz · 5 NV",
  "tabAria": "Modos",
  "pronTitle": "Pronunciación, diéresis y ß - sonidos {pron}",
  "pronSub": "Diéresis ä·ö·ü · ß & ss · ch (ich & ach) · la R alemana · pares de vocales — con 1.0x / 0.8x / 🔁 3x TTS.",
  "pronAll": "Todos · {n}",
  "pronIpa": "IPA",
  "pronSay": "Dilo así",
  "pronTip": "Cómo hacer el sonido",
  "pronEx": "Frases de ejemplo",
  "pronPick": "Toca un azulejo de sonido para oírlo.",
  "pronFoot": "Consejo: no intentes decir cada palabra perfecta — une las palabras como un nativo. Toca cualquier azulejo para oírlo a 1.0x u 0.8x, o repítelo 3 veces.",
  "pronG": "Grupo de sonidos",
  "vocTitle": "Vocab — {voc} palabras esenciales",
  "vocSub": "35 categorías · 7000 palabras de alta frecuencia ({voc}): los 10 temas clásicos, los sustantivos de género der / die / das, adjetivos y adverbios, más 10 temas cotidianos: salud, derecho, campo, herramientas, niños, medios, bodas, iglesias y templos, onomatopeyas y contadores — y 10 más: negocios, vivienda, banco, hospital, reparto, mascotas, redes sociales, seguros y oficinas, tráfico. Toca 🔊 para escuchar la palabra y luego el ejemplo en 1,0x o 0,8x. ⭐ guarda para más tarde.",
  "vocSearch": "Busca en alemán o en tu idioma…",
  "vocAll": "Todas · {n}",
  "vocSaved": "⭐ Guardadas · {n}",
  "vocCount": "{n} palabras",
  "vocCountOne": "1 palabra",
  "vocExLabel": "EJEMPLO",
  "vocEmptySearch": "Ninguna palabra coincide. Prueba otra.",
  "vocEmptySaved": "Aún no hay palabras guardadas — toca ⭐ en cualquier palabra.",
  "vocEmptyCat": "Aún no hay palabras en esta categoría.",
  "metaHint": "{s} SAMPLE · {p} PRO · toca 🔊 para oírlo",
  "sample": "SAMPLE",
  "pro": "PRO",
  "tipTag": "TIP",
  "noteTag": "NOTA",
  "vibeTag": "VIBE",
  "listen": "Escuchar 1.0x",
  "slow": "Lento 0.8x",
  "survLock": "🔒 Desbloquea con MalPop Pro",
  "survSavedOn": "Guardado en tu lista ⭐",
  "survSavedOff": "Quitado de guardados",
  "survMore": "Ver más · quedan {n}",
  "starAria": "Guardar",
  "starAriaOn": "Quitar de guardados",
  "catAllDesc": "Todas las categorías en una lista — filtra por situación o busca en tu idioma.",
  "catSavedDesc": "Tus elementos con ⭐ se quedan en este dispositivo (localStorage).",
  "vibeTitle": "Vibe Slider — {vb} tríos de temperatura",
  "vibeSub": "Una situación en tres temperaturas: casual → educado → formal. Mueve el deslizador y oye la diferencia.",
  "vibeSegAria": "Sección Vibe",
  "vibeSegSlider": "🌡️ Deslizador · {vb}",
  "vibeSegRizz": "💘 Rizz · {rz}", "rizzChip": "💘 Rizz · {rz}",
  "vibeCount": "{n} situaciones",
  "vibeCountOne": "1 situación",
  "vibeEmpty": "Aún no hay situaciones en esta categoría.",
  "vibeLvCasual": "Nv 1 · Casual",
  "vibeLvPolite": "Nv 2 · Educado",
  "vibeLvFormal": "Nv 3 · Formal",
  "vibeLvCasualSub": "amigos · relajado",
  "vibeLvPoliteSub": "educado · diario",
  "vibeLvFormalSub": "formal · negocios",
  "vibeSliderAria": "Temperatura: casual, educado o formal",
  "rizzTitle": "💘 Halagos y aperturas — {rz} frases",
  "rizzSub": "Elogios y abridores saludables en 3 vibraciones: lindo · suave · elegante. Cada tarjeta te indica cuándo usarla.",
  "rizzAll": "Todas · {n}",
  "rizzSaved": "⭐ Guardadas · {n}",
  "rizzCount": "{n} frases",
  "rizzCountOne": "1 frase",
  "rizzTip": "CUÁNDO USARLO",
  "rizzEmpty": "Aún no hay frases en este vibe.",
  "vibeLabBtn": "🌡️ Quiz de Vibe Lab",
  "patTitle": "Patrones clave — {pat} fórmulas",
  "patSub": "Principiante {patB} · Viaje/Día a día {patT} · Educado/Negocios {patE} · Cotidiano {patD}. Cambia los huecos y habla — cada patrón trae dos ejemplos listos.",
  "patPillAll": "Todos · {n}",
  "patSearch": "Busca patrones o ejemplos…",
  "patCount": "{n} patrones",
  "patCountOne": "1 patrón",
  "patSlotTag": "HUECO",
  "patNuanceTag": "MATIZ",
  "patAllDesc": "Los tres niveles en una lista: filtre por nivel o busque en alemán o en su idioma.",
  "patEmptySearch": "Ningún patrón coincide. Prueba otra palabra.",
  "survTitle": "Supervivencia viajera — {surv} frases",
  "survSub": "29 situaciones de la vida real: aeropuerto, inmigración, hotel, restaurante, tren y U-Bahn, cafetería y cervecería, compras, hospital, urgencias, bares, correos, alquiler, peluquería, barcos, iglesias y templos, reparto, accidentes, trámites y bodas — más ventanilla, escuela, gimnasio, coche y aparcamiento, policía, oficina, veterinario, pedidos online, playa y camping. Toca 🔊 para escuchar, 🐢 para lento, ⭐ para guardar.",
  "survAll": "Todas · {n}",
  "survSaved": "⭐ Guardadas · {n}",
  "survSearch": "Busca en alemán o en tu idioma…",
  "survClear": "Borrar búsqueda",
  "survCount": "{n} frases",
  "survCountOne": "1 frase",
  "survEmptySearch": "Ninguna frase coincide. Prueba otra palabra.",
  "survEmptySaved": "Aún no hay frases guardadas — toca ⭐ en cualquier frase.",
  "survEmptyCat": "Aún no hay frases en esta categoría.",
  "dialTitle": "Alemania vs Austria vs Suiza — {rg} comparaciones",
  "dialSub": "Alemán estándar vs Austria · Suiza · Baviera. Mismo significado, diferentes palabras y sonidos.",
  "dialAll": "Todas · {n}",
  "dialMeaning": "Qué significa",
  "dialEmpty": "Aún no hay comparaciones en esta región.",
  "dialUs": "Alemán estándar",
  "textbookTitle": "Libro de texto vs alemán real: tarjetas {tb}",
  "textbookSub": "Lo que enseña el libro… y lo que dicen de verdad los nativos. Solo frases originales.",
  "textbookTextbook": "Libro",
  "textbookReal": "Vida real",
  "quizTitle": "Quiz de supervivencia · 5 niveles",
  "quizSub": "Cinco niveles, 8 preguntas cada uno: vocabulario → café y compras → viajes y hotel → DE vs AT vs CH → libro de texto vs real. Comentarios instantáneos y una tarjeta de resultados que se puede compartir.",
  "quizLvBadge": "NV {n}",
  "quizLv1Name": "Vocabulario",
  "quizLv2Name": "Café y compras",
  "quizLv3Name": "Viaje y hoteles",
  "quizLv4Name": "DE frente a AT frente a CH",
  "quizLv5Name": "Libro vs Real",
  "quizLv1Desc": "8 preguntas · ¿qué significa esta palabra?",
  "quizLv2Desc": "8 preguntas · pedir, pagar y comprar",
  "quizLv3Desc": "8 preguntas · aeropuertos, hoteles y trenes",
  "quizLv4Desc": "8 preguntas · ¿Qué diría un hablante de Austria o de Suiza?",
  "quizLv5Desc": "8 preguntas · ¿qué diría de verdad un nativo?",
  "quizStart": "Empezar",
  "quizBest": "Mejor {s}/{n}",
  "quizNoBest": "Sin jugar aún",
  "quizBack": "Volver a niveles",
  "quizQof": "{i} / {n}",
  "quizScore": "Puntos {s}",
  "quizPromptMeaning": "¿Qué significa?",
  "quizPromptPhrase": "¿Qué frase usas aquí?",
  "quizPromptWord": "¿Qué palabra significa “{m}”?",
  "quizPromptRegional": "¿Cómo diría esto alguien de {r}?",
  "quizPromptTextbook": "¿Qué diría realmente un nativo?",
  "quizCorrect": "¡Correcto! 🎉",
  "quizWrong": "Casi — la respuesta correcta está resaltada.",
  "quizNext": "Siguiente →",
  "quizSeeResult": "Ver resultado →",
  "quizResultTitle": "¡Nivel completado!",
  "quizResultScore": "{s} / {n} correctas",
  "quizResultPerfect": "¡Perfecto! Hablas como un local.",
  "quizResultGreat": "Genial, tu alemán está realmente mejorando.",
  "quizResultGood": "Buen trabajo — repasa las tarjetas SAMPLE e inténtalo otra vez.",
  "quizResultTry": "Buen comienzo — mira la pestaña y vuelve más fuerte.",
  "quizShare": "Compartir resultado",
  "quizShareCopied": "¡Copiado al portapapeles!",
  "quizPlayAgain": "Jugar otra vez",
  "quizNextLevel": "Siguiente nivel →",
  "quizAllLevels": "← Todos los niveles",
  "quizShareTitle": "MalPop Alemán — Prueba de supervivencia",
  "quizShareLine": "{lv} {name}: {s}/{n}",
  "quizRankPerfect": "Puntuación perfecta",
  "quizRankGreat": "Casi perfecto",
  "quizRankGood": "Listo para viajar",
  "quizRankLow": "Explorador novato",
  "proTitle": "MalPop Pro",
  "proSub": "Desbloquea cada palabra, frase, patrón, tarjeta regional, tarjeta libro-vs-real, set de vibe y frase rizz PRO.",
  "priceMonthly": "Mensual",
  "priceMonthlySub": "Cancela cuando quieras",
  "priceYearly": "Anual",
  "priceYearlySub": "Prueba de 7 días al lanzar · $4.17/mes",
  "saveBadge": "AHORRA 40%",
  "priceLifetime": "Lanzamiento vitalicio",
  "priceLifetimeSub": "Precio de lanzamiento · para siempre",
  "perMo": "/mes",
  "perYr": "/año",
  "once": "una vez",
  "proCta": "Pro se abre en el lanzamiento en Google Play",
  "proFine": "Esta vista web está abierta para navegar. Pro se desbloquea con el pago de Google Play cuando se lance la app.",
  "proNoteGeneric": "Los elementos PRO se desbloquean con MalPop Pro al lanzar. Todo lo marcado SAMPLE es tuyo para explorar ahora.",
  "qaUnlock": "Vista QA: desbloquear todo en este dispositivo",
  "qaLock": "Vista QA: bloquear de nuevo",
  "proUnlockedToast": "Vista Pro activada — todo lo PRO está desbloqueado.",
  "proLockedToast": "Vista Pro desactivada — límites SAMPLE restaurados.",
  "soonToast": "Pro se abre al lanzar — disfruta de los SAMPLE por ahora.",
  "close": "Cerrar",
  "footTerms": "Términos: vista educativa. Los elementos SAMPLE están abiertos; los PRO se desbloquean con MalPop Pro. Todas las frases son originales, no copiadas de libros, programas ni editoriales.",
  "footPrivacy": "Política de privacidad",
  "footContact": "Contacto",
  "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Alemán v2.1",
  "ttsUnsupported": "La voz no está disponible en este navegador — lee en voz alta la guía de pronunciación.",
  "ttsNoVoice": "🔈 Aún no hay voz para este idioma en este dispositivo — se usa la voz predeterminada. Puedes añadir voces en los ajustes del dispositivo.",
  "loop3": "🔁 3x",
  "loop3Aria": "Reproducir 3 veces: 1.0x, 0.8x, 1.0x",
  "loopStopAria": "Detener repetición",
  "gsearchTitle": "🔍 Buscar todo",
  "gsearchPh": "Busca en alemán o en tu idioma…",
  "gsearchHint": "{n} coincidencias en todas las pestañas",
  "gsearchEmpty": "Sin coincidencias — prueba otra palabra.",
  "gsearchStart": "Escriba una palabra en alemán o en su idioma para buscar en todas las pestañas a la vez.",
  "gsearchGo": "Abrir pestaña",
  "gsPron": "🔤 Sonidos",
  "gsVocab": "📚 Vocab",
  "gsVibe": "🌡️ Vibe",
  "gsRizz": "💘 Rizz",
  "gsPatterns": "🧩 Patrones",
  "gsSurvival": "🧳 Supervivencia",
  "gsRegional": "🌍 DE vs AT vs CH",
  "gsTextbook": "📚 Libro vs Real",
  "srcPron": "Sonidos",
  "srcVocab": "Vocab",
  "srcSurvival": "Supervivencia",
  "srcPatterns": "Patrones",
  "srcVibe": "Vibe",
  "srcRizz": "Rizz",
  "srcRegional": "DE vs AT vs CH",
  "srcTextbook": "Libro vs Real",
  "srcQuiz": "Quiz",
  "proNoteVocab": "Las palabras PRO ({vocP} de {voc}) se desbloquean con MalPop Pro. {vocS} palabras SAMPLE están abiertas ahora.",
  "proNoteVibe": "Los sets de vibe PRO ({vbP} de {vb}) se desbloquean con MalPop Pro. {vbS} sets SAMPLE — el primero de cada categoría — están abiertos ahora.",
  "proNoteRizz": "Las líneas PRO rizz ({rzP} de {rz}) se abren con MalPop Pro. Las líneas {rzS} SAMPLE (2 por grupo) están abiertas ahora mismo.",
  "proNotePatterns": "Los patrones PRO ({patP} de {pat}) se desbloquean con MalPop Pro. {patS} patrones SAMPLE están abiertos ahora.",
  "proNoteSurvival": "Las frases PRO ({survP} de {surv}) se desbloquean con MalPop Pro. {survS} frases SAMPLE — 5–6 por categoría — están abiertas ahora.",
  "proNoteRegional": "Las tarjetas regionales PRO ({rgP} de {rg}) se desbloquean con MalPop Pro. {rgS} tarjetas SAMPLE — 6 por región — están abiertas ahora.",
  "proNoteTextbook": "Las tarjetas libro-vs-real PRO ({tbP} de {tb}) se desbloquean con MalPop Pro. {tbS} tarjetas SAMPLE están abiertas ahora.",
  "proF8t": "Vocab · Patrones · Supervivencia · Regional · Libro vs Real — cada tarjeta PRO",
  "proF8s": "Los elementos SAMPLE están abiertos ahora",
  "emgTitle": "Números de emergencia — toca para llamar",
  "emg911": "EE. UU. · Policía · Bomberos · Ambulancia",
  "emg999": "Reino Unido · Emergencias (Policía · Bomberos · Ambulancia)",
  "emg112": "Europa · Emergencia (todos los servicios)",
  "emgNote": "Toca para llamar desde tu teléfono. Si estás en peligro ahora mismo, llama primero al número local de emergencias.",
  "ewTitle": "Fondo de pantalla de emergencia de viaje 9:16",
  "ewSub": "Tamaño de pantalla de bloqueo (1080×1920) con los números de emergencia, tus alergias y la dirección del hotel, guardado como PNG.",
  "ewPeanut": "Sin cacahuetes",
  "ewPork": "Sin cerdo",
  "ewShellfish": "Sin mariscos",
  "ewMild": "Poco picante",
  "ewVeg": "Vegetariano",
  "ewPlacePh": "Hotel o dirección (opcional)",
  "ewGen": "Crear fondo · guardar PNG",
  "ewPreviewAlt": "Vista previa del fondo de emergencia",
  "ewSavedToast": "Fondo de emergencia PNG guardado.",
  "ewDownload": "Guardar PNG",
  "ewShare": "Compartir",
  "ewShareTitle": "Compartir fondo de emergencia de viaje",
  "pronCount": "{n} sonidos",
  "pronCountOne": "1 sonido",
  "questAria": "Curso diario de 3 minutos",
  "questTitle": "🔥 Curso de 3 minutos de hoy",
  "questProgress": "{n} / 3 hechas",
  "questListen": "Escuchar 3 veces",
  "questSave": "Guardar o repasar 1",
  "questQuiz": "Completar 1 quiz",
  "questDoneMsg": "🎉 Malpopi: ¡curso de 3 minutos completado! Nos vemos mañana.",
  "questStreak": "🔥 Racha de {n} días",
  "questStreakZero": "🔥 Empieza hoy",
  "questFreezeTitle": "Congelación semanal de racha — se recarga cada lunes y se usa sola si te saltas un día",
  "questWeekAria": "Calendario de llamas de esta semana",
  "questDays": "L,M,X,J,V,S,D",
  "questToneBtn": "🌡️ Vibe Lab",
  "questSrsBtn": "🔁 Repaso",
  "questSrsDue": "Repaso de hoy: {n}",
  "questNoDue": "Sin repasos pendientes",
  "srsKicker": "🔁 CUADERNO DE REPASO · 1 · 3 · 7 · 14 DÍAS",
  "srsTitle": "Nos vemos otra vez",
  "srsSub": "Las tarjetas que falles o guardes vuelven en el día justo: 1, 3, 7 y 14 días después.",
  "srsEmptyTitle": "Aún no hay nada para repasar",
  "srsEmptyBody": "Pulsa ＋ Repaso en cualquier tarjeta o falla una pregunta del quiz — aparecerá aquí sola.",
  "srsDue": "Repaso de hoy: {n}",
  "srsTotal": "{n} en tu cuaderno",
  "srsProgress": "{i} / {n}",
  "srsShow": "Ver significado",
  "srsGood": "Lo recordé ✓",
  "srsForgot": "Aún no ✗",
  "srsNext": "Próximo repaso: en {n} día(s)",
  "srsWrongNote": "Sin problema — la veremos otra vez mañana.",
  "srsDoneTitle": "¡Repaso completo!",
  "srsDoneBody": "{n} tarjetas repasadas hoy.",
  "srsClose": "Listo",
  "srsMore": "Repasar más",
  "srsLimit": "Hoy ya repasaste {n} tarjetas — con Pro es ilimitado.",
  "srsAdd": "＋ Repaso",
  "srsAdded": "✓ Repaso",
  "srsAddAria": "Añadir al cuaderno de repaso",
  "srsToast": "Añadida al cuaderno de repaso — primer repaso en 1 día.",
  "srsAlready": "Ya está en tu cuaderno de repaso.",
  "srsStep": "Etapa {b}/4 · próximo en {d} días",
  "srsFront": "Recuerda el significado",
  "proNoteSrs": "Cuaderno de repaso: hasta 10 repasos al día — con Pro son ilimitados.",
  "proF9t": "Cuaderno de repaso (1 · 3 · 7 · 14 días) — ilimitado",
  "proF9s": "10 repasos al día de prueba · ilimitado con Pro",
  "tqLaunch": "🌡️ Quiz de Vibe Lab",
  "tqKicker": "🌡️ LAB DE TONO · QUIZ DE TEMPERATURA",
  "tqTitle": "¿A qué temperatura va?",
  "tqSub": "Lea la situación, elija el alemán correcto; los errores van directamente a su Cuaderno de revisión.",
  "tqQTemp": "¿Qué temperatura tiene esta frase?",
  "tqQPick": "Elige la línea alemana que se ajuste a esta temperatura.",
  "tqSituation": "Situación",
  "tqCorrect": "¡Correcto!",
  "tqWrong": "Casi — la respuesta correcta está resaltada.",
  "tqWhy": "👃 Punto de matiz",
  "tqCompare": "Las 3 temperaturas",
  "tqSaveSet": "⭐ Guardar este set",
  "tqSavedSet": "✓ Guardado en Repaso",
  "tqNext": "Siguiente →",
  "tqSeeResult": "Ver resultado",
  "tqDoneTitle": "¡Vibe Lab completo!",
  "tqDoneScore": "{s} de {n} correctas",
  "tqDoneBest": "Mejor de hoy: {n} / 5",
  "tqPractice": "Practicar 5 más (Pro)",
  "tqClose": "Listo",
  "tqDaily": "Hoy: {n} / 5 respondidas · Pro ilimitado",
  "tqLimitTitle": "Has terminado las 5 preguntas de hoy",
  "tqLimitBody": "Pro desbloquea rondas ilimitadas en las {vb} situaciones.",
  "tqWrongAdded": "Añadida a tu cuaderno de repaso.",
  "tqSayIn": "¿Cómo se dice en {level}?",
  "tqProgress": "{i} / {n}",
  "tqSaveToast": "Guardada en tu cuaderno de repaso.",
  "proNoteToneQuiz": "Tone Lab: 5 preguntas al día — Pro añade práctica ilimitada en los {vb} sets.",
  "proF10t": "Tone Lab Quiz — práctica ilimitada",
  "proF10s": "5 preguntas al día · {vb} situaciones · ilimitado con Pro",
  "micAria": "Buscar con micrófono",
  "micStopAria": "Detener micrófono",
  "micHint": "🎙️ Habla al micrófono",
  "micListening": "Escuchando… habla ahora",
  "micUnsupported": "Este navegador no admite búsqueda por voz.",
  "micDenied": "Se denegó el permiso del micrófono.",
  "micError": "Error de micrófono: inténtalo de nuevo.",
  "micNoSpeech": "No te escuché — intenta otra vez.",
  "micResultToast": "Búsqueda por voz: «{q}»",
  "handsfreeBtn": "🎧 Escucha manos libres",
  "handsfreeStop": "Detener manos libres",
  "handsfreeNow": "Reproduciendo · {i}/{n}",
  "handsfreeNextAria": "Siguiente",
  "handsfreeCloseAria": "Cerrar reproductor",
  "handsfreeDone": "¡Fin de la escucha! Buen trabajo.",
  "handsfreeEmpty": "No hay frases para reproducir en esta lista.",
  "handsfreeTrialToast": "Terminaste las 3 frases de prueba — con Pro es ilimitado.",
  "proNoteMic": "🎙️ La búsqueda por voz es exclusiva de MalPop Pro: reconoce lo que dices en 10 idiomas y lo escribe en el buscador.",
  "proNoteHandsfree": "🎧 La escucha manos libres es ilimitada con Pro — sin Pro se escuchan 3 frases de prueba y se abre el aviso de Pro.",
  "klookTitle": "🎟️ Boletos de viaje y tours · Klook",
  "klookSub": "Trenes DB y del aeropuerto, entradas para atracciones, excursiones de un día y eSIM: reserve con antelación en Klook.",
  "klookBtn": "🎟️ Reserva en Klook ↗",
  "klookNote": "Enlace de afiliado: podemos ganar una pequeña comisión sin coste adicional para ti.",
  "vocLoading": "Cargando palabras…",
  "tabBusiness": "💼 Negocios ({bz})",
  "tabHumor": "😂 Humor ({hm})",
  "tabLiteral": "🔄 Literal→Natural ({lt})",
  "tabConnectors": "🔗 Palabras de unión ({gw})",
  "bizTitle": "Inglés de negocios — {bz} frases",
  "bizSub": "Correo, reuniones, agenda, negociación y tratamiento: 5 categorías × 28. 🔊 escuchar, ⭐ guardar, 🔁 repasar.",
  "bizTipTag": "Cómo usarlo",
  "proNoteBusiness": "Las frases PRO de negocios ({bzP} de {bz}) se abren con MalPop Pro. Las {bzS} SAMPLE (4 por categoría) ya se ven.",
  "humTitle": "Humor y doble sentido — {hm}",
  "humSub": "Lo que se dice y lo que se quiere decir: negativas suaves, subestimación, ironía, bromas, modismos y subtexto, con su clave de lectura.",
  "humSaid": "Así lo dicen",
  "humLiteral": "Literal",
  "humReal": "Lo que de verdad significa",
  "humNunchi": "Clave para leerlo",
  "proNoteHumor": "Las entradas PRO ({hmP} de {hm}) se abren con MalPop Pro. Las {hmS} SAMPLE (5 por categoría) ya se ven.",
  "litTitle": "Literal → natural — {lt} pares",
  "litSub": "❌ Traducción literal o de libro → ✅ inglés natural, con el motivo en una línea.",
  "litWrong": "Literal (suena raro)",
  "litRight": "Inglés natural",
  "litWhy": "Por qué",
  "litCount": "{n} pares",
  "litCountOne": "1 par",
  "proNoteLiteral": "Los pares PRO ({ltP} de {lt}) se abren con MalPop Pro. Los {ltS} SAMPLE (4 por categoría) ya se ven.",
  "connTitle": "Palabras de unión — paquete {gw}",
  "connSub": "doch · mal · halt · ja · eigentlich · genau · hast du / haben Sie… Palabras de pegamento de 200 oraciones con un significado de una línea para principiantes y un ejemplo.",
  "connGuideTitle": "🔗 ¿Qué son las palabras de unión?",
  "connGuideBody": "Son las palabras «pegamento» que unen las frases. Aprende solo una y tu forma de hablar sonará mucho más natural.",
  "connEasy": "En simple",
  "connExample": "Ejemplo",
  "gwCount": "{n}",
  "gwCountOne": "1",
  "proNoteConnectors": "Las palabras adhesivas PRO ({gwP} de {gw}) se abren con MalPop Pro. Las palabras de MUESTRA {gwS} (3 por categoría) están abiertas ahora mismo.",
  "gsBusiness": "💼 Negocios",
  "gsHumor": "😂 Humor",
  "gsLiteral": "🔄 Inglés natural",
  "gsConnectors": "🔗 Palabras de unión",
  "srcBusiness": "Negocios",
  "srcHumor": "Humor",
  "srcLiteral": "Inglés natural",
  "srcConnectors": "Palabras de unión",
  "emg110": "Policía (110)",
  "gsearchTotal": "🔍 {n} elementos que se pueden buscar: todas las pestañas a la vez."
 },
 "vi": {
  "wpText": "de.malpop.com · v2.1",
  "langAria": "Ngôn ngữ người học",
  "searchBtn": "Tìm",
  "searchAria": "Tìm trong mọi tab",
  "streakOne": "🔥 Chuỗi 1 ngày",
  "streakMany": "🔥 Chuỗi {n} ngày",
  "heroTitle": "Nói tiếng Đức thực thụ<br>mỗi lần một tiếng.",
  "heroSub": "{pron} âm · {voc} từ vựng · {vb} vibe · {rz} rizz · {pat} mẫu câu · {surv} sinh tồn · {rg} Đức vs Áo vs Thụy Sĩ · {tb} sách vs thực tế · {gw} từ nối · {all} mục có thể tìm kiếm",
  "phonTitle": "Phiên âm dễ",
  "phonSample": "Kiểu « GOO-ten TAHK »",
  "phonAria": "Phiên âm dễ",
  "tabPron": "🔤 Âm ({pron})",
  "tabVocab": "📚 Từ vựng ({voc})",
  "tabVibe": "🌡️ Sắc thái ({vb})",
  "tabPatterns": "🧩 Mẫu câu ({pat})",
  "tabSurvival": "🧳 Sinh tồn ({surv})",
  "tabRegional": "🌍 Đức vs Áo vs Thụy Sĩ ({rg})",
  "tabTextbook": "📚 Sách vs Thực tế ({tb})",
  "tabQuiz": "🎮 Quiz · 5 cấp",
  "tabAria": "Chế độ",
  "pronTitle": "Phát âm, dấu biến âm & ß — {pron} âm",
  "pronSub": "Biến âm ä·ö·ü · ß & ss · ch (ich & ach) · R tiếng Đức · cặp nguyên âm — 1.0x / 0.8x / 🔁 3x TTS.",
  "pronAll": "Tất cả · {n}",
  "pronIpa": "IPA",
  "pronSay": "Đọc thế này",
  "pronTip": "Cách tạo âm",
  "pronEx": "Câu ví dụ",
  "pronPick": "Chạm vào ô âm thanh để nghe.",
  "pronFoot": "Mẹo: đừng cố nói hoàn hảo từng từ — hãy nối các từ lại như người bản xứ. Chạm ô bất kỳ để nghe 1.0x hoặc 0.8x, hoặc lặp 3 lần.",
  "pronG": "Nhóm âm",
  "vocTitle": "Từ vựng — {voc} từ cần thiết",
  "vocSub": "35 danh mục · 7.000 từ tần suất cao ({voc}) — 10 chủ đề cổ điển, danh từ giống der / die / das, tính từ và trạng từ, cùng 10 chủ đề hằng ngày: sức khỏe, pháp luật, nông nghiệp, công cụ, trẻ em, truyền thông, đám cưới, nhà thờ & chùa, từ tượng thanh, đơn vị — và 10 chủ đề nữa: kinh doanh, nhà ở, ngân hàng, bệnh viện, giao hàng, thú cưng, mạng xã hội, bảo hiểm & cơ quan, giao thông. Nhấn 🔊 để nghe từ, sau đó nhấn vào ví dụ ở mức 1,0x hoặc 0,8x. ⭐ lưu lại sau.",
  "vocSearch": "Tìm kiếm tiếng Đức hoặc ngôn ngữ của bạn…",
  "vocAll": "Tất cả · {n}",
  "vocSaved": "⭐ Đã lưu · {n}",
  "vocCount": "{n} từ",
  "vocCountOne": "1 từ",
  "vocExLabel": "VÍ DỤ",
  "vocEmptySearch": "Không có từ nào khớp. Thử từ khác nhé.",
  "vocEmptySaved": "Chưa lưu từ nào — chạm ⭐ ở bất kỳ từ nào để giữ ở đây.",
  "vocEmptyCat": "Chủ đề này chưa có từ nào.",
  "metaHint": "{s} SAMPLE · {p} PRO · chạm 🔊 để nghe",
  "sample": "SAMPLE",
  "pro": "PRO",
  "tipTag": "MẸO",
  "noteTag": "GHI CHÚ",
  "vibeTag": "SẮC THÁI",
  "listen": "Nghe 1.0x",
  "slow": "Chậm 0.8x",
  "survLock": "🔒 Mở bằng MalPop Pro",
  "survSavedOn": "Đã lưu vào danh sách ⭐",
  "survSavedOff": "Đã bỏ lưu",
  "survMore": "Xem thêm · còn {n}",
  "starAria": "Lưu",
  "starAriaOn": "Bỏ lưu",
  "catAllDesc": "Mọi chủ đề trong một danh sách — lọc theo tình huống hoặc tìm bằng ngôn ngữ của bạn.",
  "catSavedDesc": "Mục ⭐ của bạn ở lại thiết bị này (localStorage).",
  "vibeTitle": "Vibe Slider — {vb} bộ ba sắc thái",
  "vibeSub": "Một tình huống ở ba nhiệt độ: thân mật → lịch sự → trang trọng. Kéo thanh trượt và nghe khác biệt.",
  "vibeSegAria": "Mục sắc thái",
  "vibeSegSlider": "🌡️ Thanh trượt · {vb}",
  "vibeSegRizz": "💘 Rizz · {rz}", "rizzChip": "💘 Rizz · {rz}",
  "vibeCount": "{n} tình huống",
  "vibeCountOne": "1 tình huống",
  "vibeEmpty": "Chủ đề này chưa có tình huống nào.",
  "vibeLvCasual": "Cấp 1 · Thân mật",
  "vibeLvPolite": "Cấp 2 · Lịch sự",
  "vibeLvFormal": "Cấp 3 · Trang trọng",
  "vibeLvCasualSub": "bạn bè · thoải mái",
  "vibeLvPoliteSub": "lịch sự · hằng ngày",
  "vibeLvFormalSub": "trang trọng · công việc",
  "vibeSliderAria": "Nhiệt độ: thân mật, lịch sự hoặc trang trọng",
  "rizzTitle": "💘 Lời khen & câu mở chuyện — {rz} câu",
  "rizzSub": "Những lời khen và mở đầu lành mạnh với 3 cảm xúc: dễ thương · mượt mà · sang trọng. Mỗi thẻ sẽ cho bạn biết khi nào nên sử dụng nó.",
  "rizzAll": "Tất cả · {n}",
  "rizzSaved": "⭐ Đã lưu · {n}",
  "rizzCount": "{n} câu",
  "rizzCountOne": "1 câu",
  "rizzTip": "KHI NÀO DÙNG",
  "rizzEmpty": "Sắc thái này chưa có câu nào.",
  "vibeLabBtn": "🌡️ Quiz Vibe Lab",
  "patTitle": "Mẫu câu cốt lõi — {pat} công thức",
  "patSub": "Sơ cấp {patB} · Du lịch/Hằng ngày {patT} · Lịch sự/Công việc {patE} · Thường ngày {patD}. Thay chỗ trống và nói — mỗi mẫu câu có 2 ví dụ dùng ngay.",
  "patPillAll": "Tất cả · {n}",
  "patSearch": "Tìm mẫu câu hoặc ví dụ…",
  "patCount": "{n} mẫu câu",
  "patCountOne": "1 mẫu câu",
  "patSlotTag": "CHỖ TRỐNG",
  "patNuanceTag": "SẮC THÁI",
  "patAllDesc": "Tất cả ba cấp độ trong một danh sách - lọc theo cấp độ hoặc tìm kiếm bằng tiếng Đức hoặc ngôn ngữ của bạn.",
  "patEmptySearch": "Không có mẫu câu nào khớp. Thử từ khác nhé.",
  "survTitle": "Sinh tồn du lịch — {surv} câu",
  "survSub": "29 tình huống thực tế — sân bay, nhập cư, khách sạn, nhà hàng, xe lửa & U-Bahn, quán cà phê & vườn bia, mua sắm, bệnh viện, khẩn cấp, quán bar, bưu điện, thuê nhà, tiệm tóc, thuyền, nhà thờ & chùa, giao đồ ăn, tai nạn, giấy tờ và đám cưới — cùng quầy giao dịch, trường học, phòng gym, xe hơi & đỗ xe, cảnh sát, văn phòng, thú y, đặt hàng online, bãi biển và cắm trại. Nhấn 🔊 để nghe, 🐢 để chậm, ⭐ để lưu.",
  "survAll": "Tất cả · {n}",
  "survSaved": "⭐ Đã lưu · {n}",
  "survSearch": "Tìm kiếm tiếng Đức hoặc ngôn ngữ của bạn…",
  "survClear": "Xóa tìm kiếm",
  "survCount": "{n} câu",
  "survCountOne": "1 câu",
  "survEmptySearch": "Không có câu nào khớp. Thử từ khác nhé.",
  "survEmptySaved": "Chưa lưu câu nào — chạm ⭐ ở bất kỳ câu nào để giữ ở đây.",
  "survEmptyCat": "Chủ đề này chưa có câu nào.",
  "dialTitle": "Đức vs Áo vs Thụy Sĩ — {rg} so sánh",
  "dialSub": "Tiêu chuẩn Đức vs Áo · Thụy Sĩ · Bavaria. Cùng một ý nghĩa, các từ khác nhau - và âm thanh.",
  "dialAll": "Tất cả · {n}",
  "dialMeaning": "Nghĩa là gì",
  "dialEmpty": "Vùng này chưa có so sánh nào.",
  "dialUs": "Tiếng Đức chuẩn",
  "textbookTitle": "Sách giáo khoa và tiếng Đức thực sự — thẻ {tb}",
  "textbookSub": "Sách dạy thế nào… và người bản xứ thật sự nói gì. Toàn bộ câu đều nguyên bản.",
  "textbookTextbook": "Sách",
  "textbookReal": "Thực tế",
  "quizTitle": "Quiz sinh tồn 5 cấp",
  "quizSub": "Năm cấp độ, mỗi cấp độ 8 câu hỏi: từ vựng → quán cà phê & mua sắm → du lịch & khách sạn → DE vs AT vs CH → sách giáo khoa vs thực tế. Phản hồi tức thì và thẻ kết quả có thể chia sẻ.",
  "quizLvBadge": "CẤP {n}",
  "quizLv1Name": "Từ vựng",
  "quizLv2Name": "Cà phê & mua sắm",
  "quizLv3Name": "Du lịch & khách sạn",
  "quizLv4Name": "Đức vs Áo vs Thụy Sĩ",
  "quizLv5Name": "Sách vs Thực tế",
  "quizLv1Desc": "8 câu · từ này nghĩa là gì?",
  "quizLv2Desc": "8 câu · gọi món, thanh toán, mua sắm",
  "quizLv3Desc": "8 câu hỏi · sân bay, khách sạn và xe lửa",
  "quizLv4Desc": "8 câu hỏi · Một người nói tiếng Áo hoặc Thụy Sĩ sẽ nói gì?",
  "quizLv5Desc": "8 câu · người bản xứ thật sự nói gì?",
  "quizStart": "Bắt đầu",
  "quizBest": "Tốt nhất {s}/{n}",
  "quizNoBest": "Chưa chơi",
  "quizBack": "Về các cấp",
  "quizQof": "{i} / {n}",
  "quizScore": "Điểm {s}",
  "quizPromptMeaning": "Nghĩa là gì?",
  "quizPromptPhrase": "Tình huống này dùng câu nào?",
  "quizPromptWord": "Từ nào có nghĩa “{m}”?",
  "quizPromptRegional": "Người {r} sẽ nói câu này thế nào?",
  "quizPromptTextbook": "Người bản xứ thật sự sẽ nói gì?",
  "quizCorrect": "Chính xác! 🎉",
  "quizWrong": "Chưa đúng — đáp án đúng đã được tô sáng.",
  "quizNext": "Tiếp →",
  "quizSeeResult": "Xem kết quả →",
  "quizResultTitle": "Hoàn thành cấp!",
  "quizResultScore": "Đúng {s} / {n}",
  "quizResultPerfect": "Hoàn hảo! Bạn nói như người bản xứ.",
  "quizResultGreat": "Tuyệt vời - tiếng Đức của bạn đang thực sự phát triển.",
  "quizResultGood": "Làm tốt — xem lại thẻ SAMPLE và thử lại.",
  "quizResultTry": "Khởi đầu tốt — xem qua tab rồi quay lại mạnh hơn.",
  "quizShare": "Chia sẻ kết quả",
  "quizShareCopied": "Đã sao chép!",
  "quizPlayAgain": "Chơi lại",
  "quizNextLevel": "Cấp tiếp theo →",
  "quizAllLevels": "← Tất cả cấp",
  "quizShareTitle": "MalPop German — Câu đố sinh tồn",
  "quizShareLine": "{lv} {name}: {s}/{n}",
  "quizRankPerfect": "Điểm tuyệt đối",
  "quizRankGreat": "Gần hoàn hảo",
  "quizRankGood": "Sẵn sàng du lịch",
  "quizRankLow": "Nhà thám hiểm tập sự",
  "proTitle": "MalPop Pro",
  "proSub": "Mở khóa mọi từ, câu, mẫu câu, thẻ vùng miền, thẻ sách-vs-thực tế, bộ sắc thái và câu rizz PRO.",
  "priceMonthly": "Hàng tháng",
  "priceMonthlySub": "Hủy bất cứ lúc nào",
  "priceYearly": "Hàng năm",
  "priceYearlySub": "Dùng thử 7 ngày khi ra mắt · $4.17/tháng",
  "saveBadge": "TIẾT KIỆM 40%",
  "priceLifetime": "Trọn đời ra mắt",
  "priceLifetimeSub": "Giá ra mắt · giữ mãi mãi",
  "perMo": "/tháng",
  "perYr": "/năm",
  "once": "một lần",
  "proCta": "Pro mở khi ra mắt trên Google Play",
  "proFine": "Bản xem trước web này mở để xem. Pro mở khóa bằng thanh toán Google Play khi ứng dụng ra mắt.",
  "proNoteGeneric": "Mục PRO mở khóa với MalPop Pro khi ra mắt. Mọi thứ ghi SAMPLE bạn xem được ngay.",
  "qaUnlock": "Xem QA: mở khóa tất cả trên thiết bị này",
  "qaLock": "Xem QA: khóa lại",
  "proUnlockedToast": "Đã bật xem Pro — mọi mục PRO đã mở.",
  "proLockedToast": "Đã tắt xem Pro — khôi phục giới hạn SAMPLE.",
  "soonToast": "Pro mở khi ra mắt — hãy tận hưởng các mục SAMPLE trước nhé.",
  "close": "Đóng",
  "footTerms": "Điều khoản: bản xem trước giáo dục. Mục SAMPLE xem tự do; mục PRO mở bằng MalPop Pro. Mọi câu đều là nội dung nguyên bản, không sao chép từ sách giáo khoa, chương trình hay nhà xuất bản.",
  "footPrivacy": "Chính sách quyền riêng tư",
  "footContact": "Liên hệ",
  "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop tiếng Đức v2.1",
  "ttsUnsupported": "Trình duyệt này không có giọng đọc — hãy đọc to hướng dẫn phát âm nhé.",
  "ttsNoVoice": "🔈 Thiết bị chưa có giọng đọc cho ngôn ngữ này — đang dùng giọng mặc định. Bạn có thể thêm giọng trong cài đặt thiết bị.",
  "loop3": "🔁 3 lần",
  "loop3Aria": "Phát 3 lần: 1.0x, 0.8x, 1.0x",
  "loopStopAria": "Dừng lặp",
  "gsearchTitle": "🔍 Tìm tất cả",
  "gsearchPh": "Tìm kiếm tiếng Đức hoặc ngôn ngữ của bạn…",
  "gsearchHint": "{n} kết quả trong mọi tab",
  "gsearchEmpty": "Không có kết quả — thử từ khác nhé.",
  "gsearchStart": "Nhập một từ bằng tiếng Đức hoặc ngôn ngữ của bạn để tìm kiếm mọi tab cùng một lúc.",
  "gsearchGo": "Mở tab",
  "gsPron": "🔤 Âm",
  "gsVocab": "📚 Từ vựng",
  "gsVibe": "🌡️ Sắc thái",
  "gsRizz": "💘 Rizz",
  "gsPatterns": "🧩 Mẫu câu",
  "gsSurvival": "🧳 Sinh tồn",
  "gsRegional": "🌍 Đức vs Áo vs Thụy Sĩ",
  "gsTextbook": "📚 Sách vs Thực tế",
  "srcPron": "Âm",
  "srcVocab": "Từ vựng",
  "srcSurvival": "Sinh tồn",
  "srcPatterns": "Mẫu câu",
  "srcVibe": "Sắc thái",
  "srcRizz": "Rizz",
  "srcRegional": "Đức vs Áo vs Thụy Sĩ",
  "srcTextbook": "Sách vs Thực tế",
  "srcQuiz": "Quiz",
  "proNoteVocab": "Từ PRO ({vocP} / {voc}) mở bằng MalPop Pro. {vocS} từ SAMPLE đang mở.",
  "proNoteVibe": "Bộ sắc thái PRO ({vbP} / {vb}) mở bằng MalPop Pro. {vbS} bộ SAMPLE — bộ đầu mỗi chủ đề — đang mở.",
  "proNoteRizz": "Dòng rizz PRO ({rzP} của {rz}) mở bằng MalPop Pro. Các dòng MẪU {rzS} (2 mỗi nhóm) hiện đang mở.",
  "proNotePatterns": "Mẫu câu PRO ({patP} / {pat}) mở bằng MalPop Pro. {patS} mẫu câu SAMPLE đang mở.",
  "proNoteSurvival": "Câu PRO ({survP} / {surv}) mở bằng MalPop Pro. {survS} câu SAMPLE — 5–6 mỗi chủ đề — đang mở.",
  "proNoteRegional": "Thẻ vùng miền PRO ({rgP} / {rg}) mở bằng MalPop Pro. {rgS} thẻ SAMPLE — 6 mỗi vùng — đang mở.",
  "proNoteTextbook": "Thẻ sách-vs-thực tế PRO ({tbP} / {tb}) mở bằng MalPop Pro. {tbS} thẻ SAMPLE đang mở.",
  "proF8t": "Từ vựng · Mẫu câu · Sinh tồn · Vùng miền · Sách vs Thực tế — mọi thẻ PRO",
  "proF8s": "Mục SAMPLE đang mở",
  "emgTitle": "Số khẩn cấp — chạm để gọi",
  "emg911": "Mỹ · Cảnh sát · Cứu hỏa · Cấp cứu",
  "emg999": "Anh · Khẩn cấp (Cảnh sát · Cứu hỏa · Cấp cứu)",
  "emg112": "Châu Âu · Khẩn cấp (tất cả dịch vụ)",
  "emgNote": "Chạm để gọi ngay trên điện thoại. Nếu bạn đang gặp nguy hiểm ngay lúc này, hãy gọi số khẩn cấp địa phương trước.",
  "ewTitle": "Hình nền khẩn cấp du lịch 9:16",
  "ewSub": "Kích thước màn hình khóa (1080×1920) với số khẩn cấp, dị ứng của bạn và địa chỉ khách sạn — lưu thành PNG.",
  "ewPeanut": "Không đậu phộng",
  "ewPork": "Không thịt lợn",
  "ewShellfish": "Không hải sản có vỏ",
  "ewMild": "Ít cay",
  "ewVeg": "Ăn chay",
  "ewPlacePh": "Khách sạn hoặc địa chỉ (tùy chọn)",
  "ewGen": "Tạo hình nền · lưu PNG",
  "ewPreviewAlt": "Xem trước hình nền khẩn cấp",
  "ewSavedToast": "Đã lưu PNG hình nền khẩn cấp.",
  "ewDownload": "Lưu PNG",
  "ewShare": "Chia sẻ",
  "ewShareTitle": "Chia sẻ hình nền khẩn cấp du lịch",
  "pronCount": "{n} âm",
  "pronCountOne": "1 âm",
  "questAria": "Khóa học 3 phút hằng ngày",
  "questTitle": "🔥 Khóa 3 phút hôm nay",
  "questProgress": "{n} / 3 xong",
  "questListen": "Nghe 3 lần",
  "questSave": "Lưu hoặc ôn 1 lần",
  "questQuiz": "Xong 1 bài quiz",
  "questDoneMsg": "🎉 Malpopi: khóa 3 phút hôm nay hoàn thành! Hẹn gặp lại ngày mai.",
  "questStreak": "🔥 Chuỗi {n} ngày",
  "questStreakZero": "🔥 Bắt đầu hôm nay",
  "questFreezeTitle": "Đóng băng chuỗi hằng tuần — nạp lại mỗi thứ Hai, tự dùng khi bạn nghỉ một ngày",
  "questWeekAria": "Lịch ngọn lửa tuần này",
  "questDays": "T2,T3,T4,T5,T6,T7,CN",
  "questToneBtn": "🌡️ Vibe Lab",
  "questSrsBtn": "🔁 Ôn tập",
  "questSrsDue": "Ôn hôm nay: {n}",
  "questNoDue": "Không có bài ôn",
  "srsKicker": "🔁 SỔ ÔN TẬP · 1 · 3 · 7 · 14 NGÀY",
  "srsTitle": "Gặp lại nhau nhé",
  "srsSub": "Thẻ bạn làm sai hoặc lưu sẽ quay lại đúng ngày — 1, 3, 7 và 14 ngày sau.",
  "srsEmptyTitle": "Chưa có gì để ôn",
  "srsEmptyBody": "Nhấn ＋ Ôn tập trên bất kỳ thẻ nào, hoặc sai một câu quiz — thẻ sẽ tự vào đây.",
  "srsDue": "Ôn hôm nay: {n}",
  "srsTotal": "{n} thẻ trong sổ",
  "srsProgress": "{i} / {n}",
  "srsShow": "Xem nghĩa",
  "srsGood": "Nhớ rồi ✓",
  "srsForgot": "Chưa nhớ ✗",
  "srsNext": "Lần ôn tới: sau {n} ngày",
  "srsWrongNote": "Không sao — mai gặp lại nhé.",
  "srsDoneTitle": "Ôn tập xong!",
  "srsDoneBody": "Hôm nay ôn {n} thẻ.",
  "srsClose": "Xong",
  "srsMore": "Ôn thêm",
  "srsLimit": "Hôm nay bạn đã ôn {n} thẻ — Pro thì không giới hạn.",
  "srsAdd": "＋ Ôn tập",
  "srsAdded": "✓ Ôn tập",
  "srsAddAria": "Thêm vào Sổ ôn tập",
  "srsToast": "Đã vào Sổ ôn tập — lần ôn đầu sau 1 ngày.",
  "srsAlready": "Thẻ này đã có trong Sổ ôn tập.",
  "srsStep": "Bậc {b}/4 · lần tới sau {d} ngày",
  "srsFront": "Nhớ lại nghĩa",
  "proNoteSrs": "Sổ ôn tập: tối đa 10 thẻ mỗi ngày — Pro không giới hạn.",
  "proF9t": "Sổ ôn tập (1 · 3 · 7 · 14 ngày) — không giới hạn",
  "proF9s": "10 thẻ ôn mỗi ngày để thử · không giới hạn với Pro",
  "tqLaunch": "🌡️ Quiz Vibe Lab",
  "tqKicker": "🌡️ LAB GIỌNG · QUIZ NHIỆT ĐỘ",
  "tqTitle": "Câu này ở mức nào?",
  "tqSub": "Đọc tình huống, chọn tiếng Đức phù hợp — nếu sai hãy vào thẳng Sổ ôn tập của bạn.",
  "tqQTemp": "Câu này có nhiệt độ nào?",
  "tqQPick": "Chọn dòng Đức phù hợp với nhiệt độ này",
  "tqSituation": "Tình huống",
  "tqCorrect": "Chính xác!",
  "tqWrong": "Chưa đúng — đáp án đúng đã được tô sáng.",
  "tqWhy": "👃 Điểm sắc thái",
  "tqCompare": "Cả 3 nhiệt độ",
  "tqSaveSet": "⭐ Lưu bộ này",
  "tqSavedSet": "✓ Đã lưu vào Ôn tập",
  "tqNext": "Tiếp →",
  "tqSeeResult": "Xem kết quả",
  "tqDoneTitle": "Hoàn thành Vibe Lab!",
  "tqDoneScore": "Đúng {s} / {n}",
  "tqDoneBest": "Tốt nhất hôm nay: {n} / 5",
  "tqPractice": "Luyện thêm 5 câu (Pro)",
  "tqClose": "Xong",
  "tqDaily": "Hôm nay: {n} / 5 câu · Pro không giới hạn",
  "tqLimitTitle": "Bạn đã làm xong 5 câu hôm nay",
  "tqLimitBody": "Pro mở khóa luyện tập không giới hạn ở cả {vb} tình huống.",
  "tqWrongAdded": "Đã thêm vào Sổ ôn tập.",
  "tqSayIn": "Nói bằng {level} thì sao?",
  "tqProgress": "{i} / {n}",
  "tqSaveToast": "Đã lưu vào Sổ ôn tập.",
  "proNoteToneQuiz": "Tone Lab: 5 câu mỗi ngày — Pro thêm luyện tập không giới hạn ở {vb} bộ.",
  "proF10t": "Quiz Vibe Lab — không giới hạn",
  "proF10s": "5 câu mỗi ngày · {vb} tình huống · không giới hạn với Pro",
  "micAria": "Tìm bằng micrô",
  "micStopAria": "Tắt micrô",
  "micHint": "🎙️ Nói vào micrô",
  "micListening": "Đang nghe… hãy nói",
  "micUnsupported": "Trình duyệt này không hỗ trợ tìm kiếm bằng giọng nói.",
  "micDenied": "Quyền micrô đã bị từ chối.",
  "micError": "Lỗi micrô — hãy thử lại.",
  "micNoSpeech": "Không nghe rõ — thử nói lại nhé.",
  "micResultToast": "Tìm bằng giọng nói: “{q}”",
  "handsfreeBtn": "🎧 Nghe rảnh tay",
  "handsfreeStop": "Dừng nghe rảnh tay",
  "handsfreeNow": "Đang phát · {i}/{n}",
  "handsfreeNextAria": "Câu tiếp theo",
  "handsfreeCloseAria": "Đóng trình phát",
  "handsfreeDone": "Hết chuỗi nghe rồi! Giỏi lắm.",
  "handsfreeEmpty": "Danh sách này không có câu nào để nghe.",
  "handsfreeTrialToast": "Đã hết 3 câu dùng thử — Pro nghe không giới hạn.",
  "proNoteMic": "🎙️ Tìm kiếm bằng giọng nói chỉ có ở MalPop Pro — nhận dạng giọng nói 10 ngôn ngữ và điền ngay vào ô tìm kiếm.",
  "proNoteHandsfree": "🎧 Nghe rảnh tay không giới hạn với Pro — bản thường nghe thử 3 câu rồi mở thông báo Pro.",
  "klookTitle": "🎟️ Vé du lịch & tour · Klook",
  "klookSub": "Tàu DB & sân bay, vé tham quan, chuyến tham quan trong ngày và eSIM — đặt trước trên Klook.",
  "klookBtn": "🎟️ Đặt trên Klook ↗",
  "klookNote": "Liên kết tiếp thị: chúng tôi có thể nhận hoa hồng nhỏ mà bạn không phải trả thêm.",
  "vocLoading": "Đang tải từ…",
  "tabBusiness": "💼 Công sở ({bz})",
  "tabHumor": "😂 Hài hước ({hm})",
  "tabLiteral": "🔄 Dịch thô→Tự nhiên ({lt})",
  "tabConnectors": "🔗 Từ nối ({gw})",
  "bizTitle": "Tiếng Anh công sở — {bz} câu",
  "bizSub": "Email, họp, lịch, đàm phán, xưng hô: 5 nhóm × 28. 🔊 nghe, ⭐ lưu, 🔁 ôn tập.",
  "bizTipTag": "Cách dùng",
  "proNoteBusiness": "Câu PRO ({bzP}/{bz}) mở khóa với MalPop Pro. {bzS} câu SAMPLE (4 mỗi nhóm) xem ngay.",
  "humTitle": "Hài hước & ý ngầm — {hm}",
  "humSub": "Nói một đằng, nghĩa một nẻo: từ chối khéo, nói giảm, mỉa mai, đùa, thành ngữ và ý ngầm, kèm mẹo đọc tình huống.",
  "humSaid": "Họ nói thế này",
  "humLiteral": "Nghĩa đen",
  "humReal": "Ý thật",
  "humNunchi": "Mẹo đọc tình huống",
  "proNoteHumor": "Mục PRO ({hmP}/{hm}) mở khóa với MalPop Pro. {hmS} mục SAMPLE (5 mỗi nhóm) xem ngay.",
  "litTitle": "Dịch thô → tự nhiên — {lt} cặp",
  "litSub": "❌ Dịch thô, Konglish, kiểu sách giáo khoa → ✅ tiếng Anh tự nhiên, kèm lý do ngắn.",
  "litWrong": "Dịch thô (nghe gượng)",
  "litRight": "Tiếng Anh tự nhiên",
  "litWhy": "Vì sao",
  "litCount": "{n} cặp",
  "litCountOne": "1 cặp",
  "proNoteLiteral": "Cặp PRO ({ltP}/{lt}) mở khóa với MalPop Pro. {ltS} cặp SAMPLE (4 mỗi nhóm) xem ngay.",
  "connTitle": "Từ nối — gói {gw}",
  "connSub": "doch · mal · stop · ja · eigentlich · genau · hast du / haben Sie… 200 câu kết dính các từ với nghĩa một dòng dành cho người mới bắt đầu và một ví dụ.",
  "connGuideTitle": "🔗 Từ nối là gì?",
  "connGuideBody": "Đó là những từ « keo » nối các câu lại với nhau. Chỉ cần học một từ, lời nói của bạn đã tự nhiên hơn hẳn.",
  "connEasy": "Nghĩa dễ hiểu",
  "connExample": "Ví dụ",
  "gwCount": "{n} mục",
  "gwCountOne": "1 mục",
  "proNoteConnectors": "Các từ keo PRO ({gwP} của {gw}) mở bằng MalPop Pro. Các từ MẪU {gwS} (3 từ mỗi danh mục) hiện đang mở.",
  "gsBusiness": "💼 Công sở",
  "gsHumor": "😂 Hài hước",
  "gsLiteral": "🔄 Tiếng Anh tự nhiên",
  "gsConnectors": "🔗 Từ nối",
  "srcBusiness": "Công sở",
  "srcHumor": "Hài hước",
  "srcLiteral": "Tiếng Anh tự nhiên",
  "srcConnectors": "Từ nối",
  "emg110": "Cảnh sát (110)",
  "gsearchTotal": "🔍 {n} mục có thể tìm kiếm được — tất cả các tab cùng một lúc."
 },
 "th": {
  "wpText": "de.malpop.com · v2.1",
  "langAria": "ภาษาของผู้เรียน",
  "searchBtn": "ค้นหา",
  "searchAria": "ค้นหาทุกแท็บ",
  "streakOne": "🔥 ต่อเนื่อง 1 วัน",
  "streakMany": "🔥 ต่อเนื่อง {n} วัน",
  "heroTitle": "พูดภาษาเยอรมันได้<br>ทีละคำ",
  "heroSub": "{pron} เสียง · {voc} คำศัพท์ · {vb} ไวบ์ · {rz} rizz · {pat} แพตเทิร์น · {surv} การเอาตัวรอด · {rg} เยอรมนี vs ออสเตรีย vs สวิตเซอร์แลนด์ · {tb} หนังสือเรียน vs ของจริง · {gw} คำเชื่อม · ค้นหาได้ {all} รายการ",
  "phonTitle": "ออกเสียงแบบง่าย",
  "phonSample": "สไตล์ « GOO-ten TAHK »",
  "phonAria": "ออกเสียงแบบง่าย",
  "tabPron": "🔤 เสียง ({pron})",
  "tabVocab": "📚 คำศัพท์ ({voc})",
  "tabVibe": "🌡️ โทน ({vb})",
  "tabPatterns": "🧩 แพตเทิร์น ({pat})",
  "tabSurvival": "🧳 เอาตัวรอด ({surv})",
  "tabRegional": "🌍 เยอรมนี vs ออสเตรีย·สวิตเซอร์แลนด์ ({rg})",
  "tabTextbook": "📚 ตำรา vs จริง ({tb})",
  "tabQuiz": "🎮 ควิซ · 5 ระดับ",
  "tabAria": "โหมด",
  "pronTitle": "การออกเสียง อุมเลาท์ & ß — {pron} เสียง",
  "pronSub": "อุมเลาท์ ä·ö·ü · ß & ss · ch (ich & ach) · เสียง R เยอรมัน · สระคู่ — 1.0x / 0.8x / 🔁 3x TTS",
  "pronAll": "ทั้งหมด · {n}",
  "pronIpa": "IPA",
  "pronSay": "ออกเสียงแบบนี้",
  "pronTip": "วิธีออกเสียง",
  "pronEx": "ประโยคตัวอย่าง",
  "pronPick": "แตะช่องเสียงเพื่อฟัง",
  "pronFoot": "เคล็ดลับ: ไม่ต้องออกเสียงทุกคำให้สมบูรณ์แบบ — เชื่อมคำเหมือนเจ้าของภาษา แตะช่องใดก็ได้เพื่อฟังที่ 1.0x หรือ 0.8x หรือเล่นซ้ำ 3 รอบ",
  "pronG": "กลุ่มเสียง",
  "vocTitle": "คำศัพท์ — {voc} คำสำคัญ",
  "vocSub": "35 หมวดหมู่ · คำความถี่สูง 7,000 คำ ({voc}) — 10 หัวข้อคลาสสิก คำนามเพศ der / die / das คำคุณศัพท์ และคำวิเศษณ์ รวมถึง 10 หัวข้อประจำวัน: สุขภาพ กฎหมาย เกษตรกรรม เครื่องมือ เด็ก สื่อ งานแต่ง โบสถ์และวัด คำเลียนเสียง คำนับ — และอีก 10 หัวข้อ: ธุรกิจ ที่อยู่อาศัย ธนาคาร โรงพยาบาล การส่งของ สัตว์เลี้ยง โซเชียล ประกันและหน่วยงาน การจราจร แตะ 🔊 เพื่อฟังคำนั้น จากนั้นตัวอย่างที่ 1.0x หรือ 0.8x ⭐ บันทึกไว้ใช้ภายหลัง",
  "vocSearch": "ค้นหาภาษาเยอรมันหรือภาษาของคุณ...",
  "vocAll": "ทั้งหมด · {n}",
  "vocSaved": "⭐ บันทึกแล้ว · {n}",
  "vocCount": "{n} คำ",
  "vocCountOne": "1 คำ",
  "vocExLabel": "ตัวอย่าง",
  "vocEmptySearch": "ไม่พบคำที่ค้นหา ลองคำอื่นดู",
  "vocEmptySaved": "ยังไม่มีคำที่บันทึก — แตะ ⭐ ที่คำใดก็ได้",
  "vocEmptyCat": "หมวดนี้ยังไม่มีคำ",
  "metaHint": "{s} SAMPLE · {p} PRO · แตะ 🔊 เพื่อฟัง",
  "sample": "SAMPLE",
  "pro": "PRO",
  "tipTag": "เคล็ดลับ",
  "noteTag": "หมายเหตุ",
  "vibeTag": "โทน",
  "listen": "ฟัง 1.0x",
  "slow": "ช้า 0.8x",
  "survLock": "🔒 ปลดล็อกด้วย MalPop Pro",
  "survSavedOn": "บันทึกในรายการแล้ว ⭐",
  "survSavedOff": "ยกเลิกการบันทึก",
  "survMore": "ดูเพิ่ม · เหลือ {n}",
  "starAria": "บันทึก",
  "starAriaOn": "ยกเลิกบันทึก",
  "catAllDesc": "ทุกหมวดในรายการเดียว — กรองตามสถานการณ์หรือค้นหาภาษาของคุณ",
  "catSavedDesc": "รายการ ⭐ ของคุณเก็บอยู่ในอุปกรณ์นี้ (localStorage)",
  "vibeTitle": "Vibe Slider — {vb} ชุดระดับความสุภาพ",
  "vibeSub": "สถานการณ์เดียวใน 3 ระดับ: สบายๆ → สุภาพ → เป็นทางการ เลื่อนแถบแล้วฟังความต่าง",
  "vibeSegAria": "ส่วนโทน",
  "vibeSegSlider": "🌡️ สไลเดอร์ · {vb}",
  "vibeSegRizz": "💘 ริซ · {rz}", "rizzChip": "💘 ริซ · {rz}",
  "vibeCount": "{n} สถานการณ์",
  "vibeCountOne": "1 สถานการณ์",
  "vibeEmpty": "หมวดนี้ยังไม่มีสถานการณ์",
  "vibeLvCasual": "Lv 1 · สบายๆ",
  "vibeLvPolite": "Lv 2 · สุภาพ",
  "vibeLvFormal": "Lv 3 · เป็นทางการ",
  "vibeLvCasualSub": "เพื่อน · ผ่อนคลาย",
  "vibeLvPoliteSub": "สุภาพ · ทั่วไป",
  "vibeLvFormalSub": "ทางการ · ธุรกิจ",
  "vibeSliderAria": "ระดับ: สบายๆ สุภาพ หรือเป็นทางการ",
  "rizzTitle": "💘 คำชม & ประโยคเปิด — {rz} ประโยค",
  "rizzSub": "คำชมและคำเปิดที่ดีต่อสุขภาพใน 3 ความรู้สึก: น่ารัก · นุ่มนวล · มีระดับ การ์ดแต่ละใบจะบอกคุณว่าควรใช้เมื่อใด",
  "rizzAll": "ทั้งหมด · {n}",
  "rizzSaved": "⭐ บันทึกแล้ว · {n}",
  "rizzCount": "{n} ประโยค",
  "rizzCountOne": "1 ประโยค",
  "rizzTip": "ใช้เมื่อไหร่",
  "rizzEmpty": "โทนนี้ยังไม่มีประโยค",
  "vibeLabBtn": "🌡️ ควิซ Vibe Lab",
  "patTitle": "แพตเทิร์นหลัก — {pat} สูตร",
  "patSub": "เริ่มต้น {patB} · ท่องเที่ยว/ประจำวัน {patT} · สุภาพ/ธุรกิจ {patE} · ชีวิตประจำวัน {patD} เปลี่ยนช่องว่างแล้วพูดได้เลย — ทุกแพตเทิร์นมีตัวอย่าง 2 ประโยค",
  "patPillAll": "ทั้งหมด · {n}",
  "patSearch": "ค้นหาแพตเทิร์นหรือตัวอย่าง…",
  "patCount": "{n} แพตเทิร์น",
  "patCountOne": "1 แพตเทิร์น",
  "patSlotTag": "ช่องว่าง",
  "patNuanceTag": "ความหมายแฝง",
  "patAllDesc": "ทั้งสามระดับในรายการเดียว — กรองตามระดับ หรือค้นหาเป็นภาษาเยอรมันหรือภาษาของคุณ",
  "patEmptySearch": "ไม่พบแพตเทิร์นที่ค้นหา ลองคำอื่นดู",
  "survTitle": "ท่องเที่ยวเอาตัวรอด — {surv} ประโยค",
  "survSub": "29 สถานการณ์ในชีวิตจริง — สนามบิน การเข้าเมือง โรงแรม ร้านอาหาร รถไฟและ U-Bahn ร้านกาแฟและลานเบียร์ ช้อปปิ้ง โรงพยาบาล เหตุฉุกเฉิน บาร์ ไปรษณีย์ การเช่า ร้านทำผม เรือ โบสถ์และวัด การส่งของ อุบัติเหตุ เอกสาร งานแต่ง — และเคาน์เตอร์ธนาคาร โรงเรียน ยิม รถและที่จอด ตำรวจ ออฟฟิศ สัตวแพทย์ สั่งซื้อออนไลน์ หาดทราย แคมป์ปิ้ง แตะ 🔊 เพื่อฟัง 🐢 เพื่อช้า ⭐ เพื่อบันทึก",
  "survAll": "ทั้งหมด · {n}",
  "survSaved": "⭐ บันทึกแล้ว · {n}",
  "survSearch": "ค้นหาภาษาเยอรมันหรือภาษาของคุณ...",
  "survClear": "ล้างการค้นหา",
  "survCount": "{n} ประโยค",
  "survCountOne": "1 ประโยค",
  "survEmptySearch": "ไม่พบประโยคที่ค้นหา ลองคำอื่นดู",
  "survEmptySaved": "ยังไม่มีประโยคที่บันทึก — แตะ ⭐ ที่ประโยคใดก็ได้",
  "survEmptyCat": "หมวดนี้ยังไม่มีประโยค",
  "dialTitle": "เยอรมนี vs ออสเตรีย vs สวิตเซอร์แลนด์ — {rg} การเปรียบเทียบ",
  "dialSub": "เยอรมันมาตรฐาน vs ออสเตรีย · สวิตเซอร์แลนด์ · บาวาเรีย ความหมายเดียวกัน คำพูดและเสียงต่างกัน",
  "dialAll": "ทั้งหมด · {n}",
  "dialMeaning": "ความหมาย",
  "dialEmpty": "ภูมิภาคนี้ยังไม่มีการเปรียบเทียบ",
  "dialUs": "ภาษาเยอรมันมาตรฐาน",
  "textbookTitle": "หนังสือเรียนเทียบกับภาษาเยอรมันแท้ — การ์ด {tb}",
  "textbookSub": "สิ่งที่ตำราสอน… และสิ่งที่เจ้าของภาษาพูดจริง ทุกประโยคเป็นต้นฉบับ",
  "textbookTextbook": "ตำรา",
  "textbookReal": "ชีวิตจริง",
  "quizTitle": "ควิซเอาตัวรอด 5 ระดับ",
  "quizSub": "ห้าระดับ แต่ละคำถามมี 8 ข้อ: คำศัพท์ → คาเฟ่ & ช้อปปิ้ง → การเดินทางและโรงแรม → DE กับ AT กับ CH → หนังสือเรียน vs ของจริง ข้อเสนอแนะทันทีและการ์ดผลลัพธ์ที่แชร์ได้",
  "quizLvBadge": "LV {n}",
  "quizLv1Name": "คำศัพท์",
  "quizLv2Name": "คาเฟ่ & ช้อปปิ้ง",
  "quizLv3Name": "ท่องเที่ยว & โรงแรม",
  "quizLv4Name": "เยอรมนี vs ออสเตรีย·สวิตเซอร์แลนด์",
  "quizLv5Name": "ตำรา vs จริง",
  "quizLv1Desc": "8 ข้อ · คำนี้แปลว่าอะไร?",
  "quizLv2Desc": "8 ข้อ · สั่ง จ่าย ช้อปปิ้ง",
  "quizLv3Desc": "8 คำถาม · สนามบิน โรงแรม และรถไฟ",
  "quizLv4Desc": "คำถาม 8 ข้อ · ผู้พูดชาวออสเตรียหรือสวิสจะพูดอะไร?",
  "quizLv5Desc": "8 ข้อ · เจ้าของภาษาพูดจริงว่าอะไร?",
  "quizStart": "เริ่ม",
  "quizBest": "ดีที่สุด {s}/{n}",
  "quizNoBest": "ยังไม่ได้เล่น",
  "quizBack": "กลับไปหน้าระดับ",
  "quizQof": "{i} / {n}",
  "quizScore": "คะแนน {s}",
  "quizPromptMeaning": "แปลว่าอะไร?",
  "quizPromptPhrase": "สถานการณ์นี้ใช้ประโยคใด?",
  "quizPromptWord": "คำใดหมายถึง “{m}”?",
  "quizPromptRegional": "คน{r}จะพูดประโยคนี้ว่าอะไร?",
  "quizPromptTextbook": "เจ้าของภาษาจะพูดจริงว่าอะไร?",
  "quizCorrect": "ถูกต้อง! 🎉",
  "quizWrong": "เกือบถูก — ไฮไลต์คำตอบที่ถูกแล้ว",
  "quizNext": "ถัดไป →",
  "quizSeeResult": "ดูผลลัพธ์ →",
  "quizResultTitle": "ผ่านระดับแล้ว!",
  "quizResultScore": "ถูก {s} / {n}",
  "quizResultPerfect": "สมบูรณ์แบบ! พูดเหมือนคนท้องถิ่น",
  "quizResultGreat": "เยี่ยมมาก ภาษาเยอรมันของคุณกำลังเติบโตขึ้นจริงๆ",
  "quizResultGood": "ทำได้ดี — ทบทวนการ์ด SAMPLE แล้วลองอีกครั้ง",
  "quizResultTry": "เริ่มต้นได้ดี — ดูแท็บอื่นแล้วกลับมาแข็งแกร่งขึ้น",
  "quizShare": "แชร์ผลลัพธ์",
  "quizShareCopied": "คัดลอกแล้ว!",
  "quizPlayAgain": "เล่นอีกครั้ง",
  "quizNextLevel": "ระดับถัดไป →",
  "quizAllLevels": "← ทุกระดับ",
  "quizShareTitle": "MalPop German — แบบทดสอบเอาตัวรอด",
  "quizShareLine": "{lv} {name}: {s}/{n}",
  "quizRankPerfect": "คะแนนเต็ม",
  "quizRankGreat": "เกือบสมบูรณ์แบบ",
  "quizRankGood": "พร้อมเที่ยว",
  "quizRankLow": "นักสำรวจมือใหม่",
  "proTitle": "MalPop Pro",
  "proSub": "ปลดล็อกทุกคำ ประโยค แพตเทิร์น การ์ดภูมิภาค การ์ดตำรา-vs-จริง ชุดโทน และประโยคริซแบบ PRO",
  "priceMonthly": "รายเดือน",
  "priceMonthlySub": "ยกเลิกได้ทุกเมื่อ",
  "priceYearly": "รายปี",
  "priceYearlySub": "ทดลอง 7 วันตอนเปิดตัว · $4.17/เดือน",
  "saveBadge": "ประหยัด 40%",
  "priceLifetime": "ตลอดชีพตอนเปิดตัว",
  "priceLifetimeSub": "ราคาเปิดตัว · เก็บไว้ตลอด",
  "perMo": "/เดือน",
  "perYr": "/ปี",
  "once": "ครั้งเดียว",
  "proCta": "Pro จะเปิดตอนเปิดตัวบน Google Play",
  "proFine": "หน้าเว็บตัวอย่างนี้เปิดให้ชม Pro จะปลดล็อกด้วยการชำระเงิน Google Play เมื่อแอปเปิดตัว",
  "proNoteGeneric": "รายการ PRO จะปลดล็อกด้วย MalPop Pro ตอนเปิดตัว ทุกอย่างที่ติด SAMPLE ดูได้เลยตอนนี้",
  "qaUnlock": "ดูตัวอย่าง QA: ปลดล็อกทั้งหมดในอุปกรณ์นี้",
  "qaLock": "ดูตัวอย่าง QA: ล็อกอีกครั้ง",
  "proUnlockedToast": "เปิดดูตัวอย่าง Pro แล้ว — ทุกอย่าง PRO ปลดล็อก",
  "proLockedToast": "ปิดดูตัวอย่าง Pro — กลับสู่ขีดจำกัด SAMPLE",
  "soonToast": "Pro จะเปิดตอนเปิดตัว — สนุกกับรายการ SAMPLE ไปก่อนนะ",
  "close": "ปิด",
  "footTerms": "เงื่อนไข: ตัวอย่างเพื่อการศึกษา รายการ SAMPLE เปิดให้ดู; PRO ปลดล็อกด้วย MalPop Pro ทุกประโยคเป็นเนื้อหาต้นฉบับ ไม่คัดลอกจากตำรา รายการ หรือสำนักพิมพ์ใด",
  "footPrivacy": "นโยบายความเป็นส่วนตัว",
  "footContact": "ติดต่อ",
  "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop ภาษาเยอรมัน v2.1",
  "ttsUnsupported": "เบราว์เซอร์นี้ไม่รองรับเสียง — อ่านคู่มือออกเสียงออกเสียงดูนะ",
  "ttsNoVoice": "🔈 อุปกรณ์นี้ยังไม่มีเสียงสำหรับภาษานี้ — ใช้เสียงเริ่มต้นแทน เพิ่มเสียงได้ในการตั้งค่าอุปกรณ์",
  "loop3": "🔁 3 รอบ",
  "loop3Aria": "เล่น 3 ครั้ง: 1.0x, 0.8x, 1.0x",
  "loopStopAria": "หยุดเล่นซ้ำ",
  "gsearchTitle": "🔍 ค้นหาทั้งหมด",
  "gsearchPh": "ค้นหาภาษาเยอรมันหรือภาษาของคุณ...",
  "gsearchHint": "ตรงกัน {n} รายการในทุกแท็บ",
  "gsearchEmpty": "ไม่พบรายการ — ลองคำอื่นดู",
  "gsearchStart": "พิมพ์คำในภาษาเยอรมันหรือภาษาของคุณเพื่อค้นหาทุกแท็บในคราวเดียว",
  "gsearchGo": "เปิดแท็บ",
  "gsPron": "🔤 เสียง",
  "gsVocab": "📚 คำศัพท์",
  "gsVibe": "🌡️ โทน",
  "gsRizz": "💘 ริซ",
  "gsPatterns": "🧩 แพตเทิร์น",
  "gsSurvival": "🧳 เอาตัวรอด",
  "gsRegional": "🌍 เยอรมนี vs ออสเตรีย·สวิตเซอร์แลนด์",
  "gsTextbook": "📚 ตำรา vs จริง",
  "srcPron": "เสียง",
  "srcVocab": "คำศัพท์",
  "srcSurvival": "เอาตัวรอด",
  "srcPatterns": "แพตเทิร์น",
  "srcVibe": "โทน",
  "srcRizz": "ริซ",
  "srcRegional": "เยอรมนี vs ออสเตรีย·สวิตเซอร์แลนด์",
  "srcTextbook": "ตำรา vs จริง",
  "srcQuiz": "ควิซ",
  "proNoteVocab": "คำ PRO ({vocP} จาก {voc}) ปลดล็อกด้วย MalPop Pro คำ SAMPLE {vocS} คำเปิดดูได้เลย",
  "proNoteVibe": "ชุดโทน PRO ({vbP} จาก {vb}) ปลดล็อกด้วย MalPop Pro ชุด SAMPLE {vbS} ชุด (ชุดแรกของแต่ละหมวด) เปิดดูได้เลย",
  "proNoteRizz": "เส้น Rizz PRO ({rzP} จาก {rz}) เปิดด้วย MalPop Pro {rzS} SAMPLE บรรทัด (2 ต่อกลุ่ม) เปิดอยู่ในขณะนี้",
  "proNotePatterns": "แพตเทิร์น PRO ({patP} จาก {pat}) ปลดล็อกด้วย MalPop Pro แพตเทิร์น SAMPLE {patS} เปิดดูได้เลย",
  "proNoteSurvival": "ประโยค PRO ({survP} จาก {surv}) ปลดล็อกด้วย MalPop Pro ประโยค SAMPLE {survS} (5–6 ต่อหมวด) เปิดดูได้เลย",
  "proNoteRegional": "การ์ดภูมิภาค PRO ({rgP} จาก {rg}) ปลดล็อกด้วย MalPop Pro การ์ด SAMPLE {rgS} (6 ต่อภูมิภาค) เปิดดูได้เลย",
  "proNoteTextbook": "การ์ดตำรา-vs-จริง PRO ({tbP} จาก {tb}) ปลดล็อกด้วย MalPop Pro การ์ด SAMPLE {tbS} เปิดดูได้เลย",
  "proF8t": "คำศัพท์ · แพตเทิร์น · เอาตัวรอด · ภูมิภาค · ตำรา vs จริง — ทุกการ์ด PRO",
  "proF8s": "รายการ SAMPLE เปิดดูได้เลย",
  "emgTitle": "หมายเลขฉุกเฉิน — แตะเพื่อโทร",
  "emg911": "สหรัฐฯ · ตำรวจ · ดับเพลิง · รถพยาบาล",
  "emg999": "สหราชอาณาจักร · เหตุฉุกเฉิน (ตำรวจ · ดับเพลิง · รถพยาบาล)",
  "emg112": "ยุโรป · เหตุฉุกเฉิน (บริการทั้งหมด)",
  "emgNote": "แตะเพื่อโทรออกจากมือถือทันที หากคุณกำลังตกอยู่ในอันตราย ให้โทรหมายเลขฉุกเฉินในพื้นที่ก่อน",
  "ewTitle": "วอลเปเปอร์ฉุกเฉินสำหรับท่องเที่ยว 9:16",
  "ewSub": "ขนาดหน้าจอล็อก (1080×1920) มีหมายเลขฉุกเฉิน ข้อมูลแพ้อาหาร และที่อยู่โรงแรม บันทึกเป็น PNG",
  "ewPeanut": "ไม่ใส่ถั่วลิสง",
  "ewPork": "ไม่ใส่หมู",
  "ewShellfish": "ไม่ใส่อาหารทะเลมีเปลือก",
  "ewMild": "ไม่เผ็ด",
  "ewVeg": "มังสวิรัติ",
  "ewPlacePh": "โรงแรมหรือที่อยู่ (ไม่บังคับ)",
  "ewGen": "สร้างวอลเปเปอร์ · บันทึก PNG",
  "ewPreviewAlt": "ตัวอย่างวอลเปเปอร์ฉุกเฉิน",
  "ewSavedToast": "บันทึก PNG วอลเปเปอร์ฉุกเฉินแล้ว",
  "ewDownload": "บันทึก PNG",
  "ewShare": "แชร์",
  "ewShareTitle": "แชร์วอลเปเปอร์ฉุกเฉินสำหรับท่องเที่ยว",
  "pronCount": "{n} เสียง",
  "pronCountOne": "1 เสียง",
  "questAria": "คอร์สวันละ 3 นาที",
  "questTitle": "🔥 คอร์ส 3 นาทีวันนี้",
  "questProgress": "{n} / 3 เสร็จแล้ว",
  "questListen": "ฟัง 3 ครั้ง",
  "questSave": "บุ๊กมาร์กหรือทบทวน 1",
  "questQuiz": "ทำควิซ 1 ชุด",
  "questDoneMsg": "🎉 มาลป็อปปี้: คอร์ส 3 นาทีของวันนี้เสร็จแล้ว! เจอกันพรุ่งนี้",
  "questStreak": "🔥 ต่อเนื่อง {n} วัน",
  "questStreakZero": "🔥 เริ่มวันนี้",
  "questFreezeTitle": "ตั๋วแช่แข็งสตรีคสัปดาห์ละ 1 ครั้ง — เติมทุกวันจันทร์ และใช้ให้เองเมื่อขาด 1 วัน",
  "questWeekAria": "ปฏิทินเปลวไฟสัปดาห์นี้",
  "questDays": "จ,อ,พ,พฤ,ศ,ส,อา",
  "questToneBtn": "🌡️ Vibe Lab",
  "questSrsBtn": "🔁 ทบทวน",
  "questSrsDue": "ทบทวนวันนี้: {n}",
  "questNoDue": "ไม่มีทบทวนวันนี้",
  "srsKicker": "🔁 สมุดทบทวน · 1 · 3 · 7 · 14 วัน",
  "srsTitle": "เจอกันอีกครั้ง",
  "srsSub": "การ์ดที่ตอบผิดหรือบันทึกไว้จะกลับมาอีกครั้งในวันที่ مناسب — 1, 3, 7 และ 14 วันถัดไป",
  "srsEmptyTitle": "ยังไม่มีอะไรต้องทบทวน",
  "srsEmptyBody": "กด ＋ ทบทวนบนการ์ดใดก็ได้ หรือตอบควิซผิด — จะเข้ามาที่นี่อัตโนมัติ",
  "srsDue": "ทบทวนวันนี้: {n}",
  "srsTotal": "ในสมุดมี {n} ใบ",
  "srsProgress": "{i} / {n}",
  "srsShow": "ดูความหมาย",
  "srsGood": "จำได้ ✓",
  "srsForgot": "ยังไม่แน่ใจ ✗",
  "srsNext": "ทบทวนครั้งต่อไป: อีก {n} วัน",
  "srsWrongNote": "ไม่เป็นไร — พรุ่งนี้เจอกันอีก",
  "srsDoneTitle": "ทบทวนครบแล้ว!",
  "srsDoneBody": "วันนี้ทบทวน {n} ใบ",
  "srsClose": "เสร็จ",
  "srsMore": "ทบทวนต่อ",
  "srsLimit": "วันนี้ทบทวนไปแล้ว {n} ใบ — Pro ไม่จำกัด",
  "srsAdd": "＋ ทบทวน",
  "srsAdded": "✓ ทบทวน",
  "srsAddAria": "เพิ่มในสมุดทบทวน",
  "srsToast": "เพิ่มในสมุดทบทวนแล้ว — ทบทวนครั้งแรกใน 1 วัน",
  "srsAlready": "การ์ดนี้อยู่ในสมุดทบทวนแล้ว",
  "srsStep": "ขั้น {b}/4 · ครั้งต่อไปอีก {d} วัน",
  "srsFront": "นึกถึงความหมาย",
  "proNoteSrs": "สมุดทบทวน: ทบทวนได้สูงสุด 10 ใบ/วัน — Pro ไม่จำกัด",
  "proF9t": "สมุดทบทวน (1 · 3 · 7 · 14 วัน) — ไม่จำกัด",
  "proF9s": "ทบทวนได้ 10 ใบ/วัน · ไม่จำกัดด้วย Pro",
  "tqLaunch": "🌡️ ควิซ Vibe Lab",
  "tqKicker": "🌡️ Vibe Lab · ควิซระดับความสุภาพ",
  "tqTitle": "ประโยคนี้อยู่ระดับไหน?",
  "tqSub": "อ่านสถานการณ์ เลือกภาษาเยอรมันที่ถูกต้อง — ผู้พลาดไปที่สมุดบันทึกทบทวนของคุณโดยตรง",
  "tqQTemp": "ประโยคนี้เป็นระดับไหน?",
  "tqQPick": "เลือกสายเยอรมันที่เหมาะกับอุณหภูมินี้",
  "tqSituation": "สถานการณ์",
  "tqCorrect": "ถูกต้อง!",
  "tqWrong": "เกือบถูก — ไฮไลต์คำตอบที่ถูกแล้ว",
  "tqWhy": "👃 จุดน้ำเสียง",
  "tqCompare": "ทั้ง 3 ระดับ",
  "tqSaveSet": "⭐ บันทึกชุดนี้",
  "tqSavedSet": "✓ บันทึกในทบทวนแล้ว",
  "tqNext": "ถัดไป →",
  "tqSeeResult": "ดูผลลัพธ์",
  "tqDoneTitle": "จบVibe Lab!",
  "tqDoneScore": "ถูก {s} จาก {n}",
  "tqDoneBest": "ดีที่สุดวันนี้: {n} / 5",
  "tqPractice": "ฝึกอีก 5 ข้อ (Pro)",
  "tqClose": "เสร็จ",
  "tqDaily": "วันนี้: {n} / 5 ข้อ · Pro ไม่จำกัด",
  "tqLimitTitle": "ทำครบ 5 ข้อของวันนี้แล้ว",
  "tqLimitBody": "Pro ปลดล็อกการฝึกไม่จำกัดในทั้ง {vb} สถานการณ์",
  "tqWrongAdded": "เพิ่มในสมุดทบทวนแล้ว",
  "tqSayIn": "พูดแบบ{level}ยังไง?",
  "tqProgress": "{i} / {n}",
  "tqSaveToast": "บันทึกในสมุดทบทวนแล้ว",
  "proNoteToneQuiz": "Tone Lab: วันละ 5 ข้อ — Pro ฝึกได้ไม่จำกัดในทั้ง {vb} ชุด",
  "proF10t": "ควิซ Vibe Lab — ไม่จำกัด",
  "proF10s": "วันละ 5 ข้อ · {vb} สถานการณ์ · ไม่จำกัดด้วย Pro",
  "micAria": "ค้นหาด้วยไมโครโฟน",
  "micStopAria": "หยุดไมโครโฟน",
  "micHint": "🎙️ พูดใส่ไมโครโฟนได้เลย",
  "micListening": "กำลังฟัง… พูดได้เลย",
  "micUnsupported": "เบราว์เซอร์นี้ไม่รองรับการค้นหาด้วยเสียง",
  "micDenied": "สิทธิ์ไมโครโฟนถูกปฏิเสธ",
  "micError": "ไมโครโฟนขัดข้อง — ลองอีกครั้ง",
  "micNoSpeech": "ฟังไม่ชัด — พูดใหม่อีกครั้ง",
  "micResultToast": "ค้นหาด้วยเสียง: “{q}”",
  "handsfreeBtn": "🎧 ฟังต่อเนื่องแบบแฮนด์ฟรี",
  "handsfreeStop": "หยุดโหมดแฮนด์ฟรี",
  "handsfreeNow": "กำลังเล่น · {i}/{n}",
  "handsfreeNextAria": "ประโยคถัดไป",
  "handsfreeCloseAria": "ปิดเครื่องเล่น",
  "handsfreeDone": "ฟังต่อเนื่องจบแล้ว! เก่งมาก",
  "handsfreeEmpty": "ไม่มีประโยคให้ฟังในรายการนี้",
  "handsfreeTrialToast": "ฟังตัวอย่าง 3 ประโยคครบแล้ว — Pro ฟังได้ไม่จำกัด",
  "proNoteMic": "🎙️ ค้นหาด้วยเสียงไมโครโฟนเป็นของ MalPop Pro — รองรับการรู้จำเสียง 10 ภาษาและเติมคำลงช่องค้นหาให้ทันที",
  "proNoteHandsfree": "🎧 ฟังต่อเนื่องแบบแฮนด์ฟรีไม่จำกัดใน Pro — รุ่น 일반ฟังตัวอย่าง 3 ประโยคแล้วเปิดแจ้งเตือน Pro",
  "klookTitle": "🎟️ ตั๋วท่องเที่ยวและทัวร์ · Klook",
  "klookSub": "DB และรถไฟสนามบิน ตั๋วสถานที่ท่องเที่ยว ทัวร์แบบไปเช้าเย็นกลับ และ eSIM — จองล่วงหน้ากับ Klook",
  "klookBtn": "🎟️ จองผ่าน Klook ↗",
  "klookNote": "ลิงก์พันธมิตร: เราอาจได้รับค่าคอมมิชชั่นเล็กน้อยโดยคุณไม่ต้องจ่ายเพิ่ม",
  "vocLoading": "กำลังโหลดคำศัพท์…",
  "tabBusiness": "💼 ธุรกิจ ({bz})",
  "tabHumor": "😂 อารมณ์ขัน ({hm})",
  "tabLiteral": "🔄 แปลตรง→เป็นธรรมชาติ ({lt})",
  "tabConnectors": "🔗 คำเชื่อม ({gw})",
  "bizTitle": "ภาษาอังกฤษเพื่อธุรกิจ — {bz} ประโยค",
  "bizSub": "อีเมล การประชุม กำหนดการ การเจรจา คำเรียก: 5 หมวด × 28 🔊 ฟัง ⭐ บันทึก 🔁 ทบทวน",
  "bizTipTag": "วิธีใช้",
  "proNoteBusiness": "ประโยค PRO ({bzP} จาก {bz}) ปลดล็อกด้วย MalPop Pro · SAMPLE {bzS} ประโยค (หมวดละ 4) ดูได้เลย",
  "humTitle": "อารมณ์ขันและความหมายแฝง — {hm}",
  "humSub": "พูดอย่าง หมายอีกอย่าง: ปฏิเสธนุ่มนวล พูดถ่อมตัว ประชด หยอกล้อ สำนวน และความหมายแฝง พร้อมทิปอ่านใจ",
  "humSaid": "เขาพูดแบบนี้",
  "humLiteral": "ความหมายตรงตัว",
  "humReal": "ความหมายจริง",
  "humNunchi": "ทิปอ่านใจ",
  "proNoteHumor": "รายการ PRO ({hmP} จาก {hm}) ปลดล็อกด้วย MalPop Pro · SAMPLE {hmS} รายการ (หมวดละ 5) ดูได้เลย",
  "litTitle": "แปลตรง→ภาษาอังกฤษธรรมชาติ — {lt} คู่",
  "litSub": "❌ แปลตรงตัว คงก์ลิช แบบตำรา → ✅ ภาษาอังกฤษธรรมชาติที่เจ้าของภาษาพูดจริง พร้อมเหตุผลสั้น ๆ",
  "litWrong": "แปลตรงตัว (ฟังดูแปลก)",
  "litRight": "ภาษาอังกฤษธรรมชาติ",
  "litWhy": "เหตุผล",
  "litCount": "{n} คู่",
  "litCountOne": "1 คู่",
  "proNoteLiteral": "คู่ PRO ({ltP} จาก {lt}) ปลดล็อกด้วย MalPop Pro · SAMPLE {ltS} คู่ (หมวดละ 4) ดูได้เลย",
  "connTitle": "คำเชื่อม — แพ็ก {gw}",
  "connSub": "doch · mal · หยุด · ja · eigentlich · genau · hast du / haben Sie… ประโยค 200 ประโยคที่มีความหมายบรรทัดเดียวเริ่มต้นและตัวอย่างหนึ่งตัวอย่าง",
  "connGuideTitle": "🔗 คำเชื่อมคืออะไร?",
  "connGuideBody": "คือคำ « กาว » ที่เชื่อมประโยคเข้าด้วยกัน เรียนแค่คำเดียว คำพูดของคุณก็เป็นธรรมชาติขึ้นมาก",
  "connEasy": "ความหมายง่าย ๆ",
  "connExample": "ตัวอย่าง",
  "gwCount": "{n} คำ",
  "gwCountOne": "1 คำ",
  "proNoteConnectors": "คำกาว PRO ({gwP} จาก {gw}) เปิดด้วย MalPop Pro {gwS} คำตัวอย่าง (3 คำต่อหมวดหมู่) เปิดอยู่ในขณะนี้",
  "gsBusiness": "💼 ธุรกิจ",
  "gsHumor": "😂 อารมณ์ขัน",
  "gsLiteral": "🔄 ภาษาอังกฤษธรรมชาติ",
  "gsConnectors": "🔗 คำเชื่อม",
  "srcBusiness": "ธุรกิจ",
  "srcHumor": "อารมณ์ขัน",
  "srcLiteral": "ภาษาอังกฤษธรรมชาติ",
  "srcConnectors": "คำเชื่อม",
  "emg110": "ตำรวจ (110)",
  "gsearchTotal": "🔍 {n} รายการที่สามารถค้นหาได้ — แท็บทั้งหมดพร้อมกัน"
 },
 "fr": {
  "wpText": "de.malpop.com · v2.1",
  "langAria": "Langue de l'apprenant",
  "searchBtn": "Rechercher",
  "searchAria": "Rechercher dans tous les onglets",
  "streakOne": "🔥 Série de 1 jour",
  "streakMany": "🔥 Série de {n} jours",
  "heroTitle": "Parlez le vrai allemand,<br>pop après pop.",
  "heroSub": "{pron} sons · {voc} mots · {vb} vibes · {rz} rizz · {pat} modèles · {surv} survie · {rg} Allemagne vs Autriche vs Suisse · {tb} manuel vs réel · {gw} mots de liaison · {all} éléments consultables",
  "phonTitle": "Phonétique facile",
  "phonSample": "Style « GOO-ten TAHK »",
  "phonAria": "Phonétique facile",
  "tabPron": "🔤 Sons ({pron})",
  "tabVocab": "📚 Vocab ({voc})",
  "tabVibe": "🌡️ Vibe ({vb})",
  "tabPatterns": "🧩 Structures ({pat})",
  "tabSurvival": "🧳 Survie ({surv})",
  "tabRegional": "🌍 Allemagne vs Autriche·Suisse ({rg})",
  "tabTextbook": "📚 Manuel vs Réel ({tb})",
  "tabQuiz": "🎮 Quiz · 5 NV",
  "tabAria": "Modes",
  "pronTitle": "Prononciation, tréma & ß — {pron} sons",
  "pronSub": "Tréma ä·ö·ü · ß & ss · ch (ich & ach) · le R allemand · paires de voyelles — avec 1.0x / 0.8x / 🔁 3x TTS.",
  "pronAll": "Tous · {n}",
  "pronIpa": "API",
  "pronSay": "Dis-le ainsi",
  "pronTip": "Comment faire le son",
  "pronEx": "Phrases d'exemple",
  "pronPick": "Touche une tuile de son pour l'entendre.",
  "pronFoot": "Astuce : n'essaie pas de dire chaque mot parfaitement — lie les mots comme un natif. Touche une tuile pour l'entendre à 1.0x ou 0.8x, ou en boucle 3 fois.",
  "pronG": "Groupe de sons",
  "vocTitle": "Vocabulaire — {voc} mots essentiels",
  "vocSub": "35 catégories · 7 000 mots à haute fréquence ({voc}) — les 10 sujets classiques, les noms der / die / das, les adjectifs et les adverbes, plus 10 thèmes du quotidien : santé, droit, ferme, outils, enfants, médias, mariages, églises et temples, onomatopées et unités — et 10 de plus : affaires, logement, banque, hôpital, livraison, animaux, réseaux sociaux, assurance et bureaux, circulation. Appuyez sur 🔊 pour entendre le mot, puis l'exemple à 1,0x ou 0,8x. ⭐ enregistre pour plus tard.",
  "vocSearch": "Recherchez en allemand ou dans votre langue…",
  "vocAll": "Tous · {n}",
  "vocSaved": "⭐ Enregistrés · {n}",
  "vocCount": "{n} mots",
  "vocCountOne": "1 mot",
  "vocExLabel": "EXEMPLE",
  "vocEmptySearch": "Aucun mot ne correspond. Essaie un autre mot.",
  "vocEmptySaved": "Pas encore de mots enregistrés — touche ⭐ sur n'importe quel mot.",
  "vocEmptyCat": "Pas encore de mots dans cette catégorie.",
  "metaHint": "{s} SAMPLE · {p} PRO · touche 🔊 pour entendre",
  "sample": "SAMPLE",
  "pro": "PRO",
  "tipTag": "ASTUCE",
  "noteTag": "NOTE",
  "vibeTag": "VIBE",
  "listen": "Écouter 1.0x",
  "slow": "Lent 0.8x",
  "survLock": "🔒 Débloque avec MalPop Pro",
  "survSavedOn": "Enregistré dans ta liste ⭐",
  "survSavedOff": "Retiré des enregistrés",
  "survMore": "Voir plus · {n} restants",
  "starAria": "Enregistrer",
  "starAriaOn": "Retirer des enregistrés",
  "catAllDesc": "Toutes les catégories en une liste — filtre par situation ou cherche dans ta langue.",
  "catSavedDesc": "Tes éléments ⭐ restent sur cet appareil (localStorage).",
  "vibeTitle": "Vibe Slider — {vb} trios de température",
  "vibeSub": "Une situation à trois températures : décontracté → poli → formel. Fais glisser le curseur et écoute la différence.",
  "vibeSegAria": "Section Vibe",
  "vibeSegSlider": "🌡️ Curseur · {vb}",
  "vibeSegRizz": "💘 Rizz · {rz}", "rizzChip": "💘 Rizz · {rz}",
  "vibeCount": "{n} situations",
  "vibeCountOne": "1 situation",
  "vibeEmpty": "Pas encore de situations dans cette catégorie.",
  "vibeLvCasual": "Nv 1 · Décontracté",
  "vibeLvPolite": "Nv 2 · Poli",
  "vibeLvFormal": "Nv 3 · Formel",
  "vibeLvCasualSub": "amis · détendu",
  "vibeLvPoliteSub": "poli · quotidien",
  "vibeLvFormalSub": "formel · affaires",
  "vibeSliderAria": "Température : décontracté, poli ou formel",
  "rizzTitle": "💘 Compliments & ouvertures — {rz} phrases",
  "rizzSub": "Des compliments et des ouvertures bienveillants en 3 vibes : mignon · smooth · classe. Chaque carte indique quand l'utiliser.",
  "rizzAll": "Toutes · {n}",
  "rizzSaved": "⭐ Enregistrées · {n}",
  "rizzCount": "{n} phrases",
  "rizzCountOne": "1 phrase",
  "rizzTip": "QUAND L'UTILISER",
  "rizzEmpty": "Pas encore de phrases dans cette vibe.",
  "vibeLabBtn": "🌡️ Quiz Vibe Lab",
  "patTitle": "Structures clés — {pat} formules",
  "patSub": "Débutant {patB} · Voyage/Quotidien {patT} · Poli/Affaires {patE} · Quotidien {patD}. Change les cases et parle — chaque structure a deux exemples prêts à l'emploi.",
  "patPillAll": "Toutes · {n}",
  "patSearch": "Cherche une structure ou un exemple…",
  "patCount": "{n} structures",
  "patCountOne": "1 structure",
  "patSlotTag": "CASE",
  "patNuanceTag": "NUANCE",
  "patAllDesc": "Les quatre niveaux dans une seule liste — filtrez par niveau, ou cherchez en allemand ou dans votre langue.",
  "patEmptySearch": "Aucune structure ne correspond. Essaie un autre mot.",
  "survTitle": "Survie en voyage — {surv} phrases",
  "survSub": "29 situations de la vie réelle — aéroport, immigration, hôtel, restaurant, trains et U-Bahn, café et jardin de bière, magasins, hôpital, urgence, bars, poste, location, coiffeur, bateaux, églises et temples, livraison, accidents, démarches et mariages — plus guichet, école, salle de sport, voiture et parking, police, bureau, vétérinaire, commandes en ligne, plage et camping. Appuyez sur 🔊 pour écouter, 🐢 pour ralentir, ⭐ pour enregistrer.",
  "survAll": "Toutes · {n}",
  "survSaved": "⭐ Enregistrées · {n}",
  "survSearch": "Recherchez en allemand ou dans votre langue…",
  "survClear": "Effacer la recherche",
  "survCount": "{n} phrases",
  "survCountOne": "1 phrase",
  "survEmptySearch": "Aucune phrase ne correspond. Essaie un autre mot.",
  "survEmptySaved": "Pas encore de phrases enregistrées — touche ⭐ sur n'importe quelle phrase.",
  "survEmptyCat": "Pas encore de phrases dans cette catégorie.",
  "dialTitle": "Allemagne vs Autriche vs Suisse — {rg} comparaisons",
  "dialSub": "Allemand standard vs Autriche · Suisse · Bavière. Même sens, mots et sons différents.",
  "dialAll": "Toutes · {n}",
  "dialMeaning": "Ce que ça veut dire",
  "dialEmpty": "Pas encore de comparaisons dans cette région.",
  "dialUs": "Allemand standard",
  "textbookTitle": "Manuel vs allemand réel — {tb} cartes",
  "textbookSub": "Ce que le manuel enseigne… et ce que disent vraiment les natifs. Uniquement des phrases originales.",
  "textbookTextbook": "Manuel",
  "textbookReal": "Vie réelle",
  "quizTitle": "Quiz de survie · 5 niveaux",
  "quizSub": "Cinq niveaux, 8 questions chacun : vocabulaire → café & shopping → voyage & hôtel → Allemagne vs Autriche·Suisse → manuel vs réel. Feedback immédiat et carte de résultats partageable.",
  "quizLvBadge": "NV {n}",
  "quizLv1Name": "Vocabulaire",
  "quizLv2Name": "Café et achats",
  "quizLv3Name": "Voyage et hôtels",
  "quizLv4Name": "Allemagne vs Autriche·Suisse",
  "quizLv5Name": "Manuel vs Réel",
  "quizLv1Desc": "8 questions · que veut dire ce mot ?",
  "quizLv2Desc": "8 questions · commander, payer, acheter",
  "quizLv3Desc": "8 questions · aéroports, hôtels et trains",
  "quizLv4Desc": "8 questions · que dirait un Autrichien ou un Suisse ?",
  "quizLv5Desc": "8 questions · que dirait vraiment un natif ?",
  "quizStart": "Commencer",
  "quizBest": "Meilleur {s}/{n}",
  "quizNoBest": "Pas encore joué",
  "quizBack": "Retour aux niveaux",
  "quizQof": "{i} / {n}",
  "quizScore": "Score {s}",
  "quizPromptMeaning": "Qu'est-ce que ça veut dire ?",
  "quizPromptPhrase": "Quelle phrase utilises-tu ici ?",
  "quizPromptWord": "Quel mot veut dire « {m} » ?",
  "quizPromptRegional": "Comment dirait quelqu'un de {r} ?",
  "quizPromptTextbook": "Que dirait vraiment un natif ?",
  "quizCorrect": "Correct ! 🎉",
  "quizWrong": "Presque — la bonne réponse est surlignée.",
  "quizNext": "Suivant →",
  "quizSeeResult": "Voir le résultat →",
  "quizResultTitle": "Niveau terminé !",
  "quizResultScore": "{s} / {n} correctes",
  "quizResultPerfect": "Parfait ! Tu parles comme un local.",
  "quizResultGreat": "Bravo — votre allemand progresse vraiment.",
  "quizResultGood": "Bien joué — revois les cartes SAMPLE et réessaie.",
  "quizResultTry": "Bon début — explore l'onglet et reviens plus fort.",
  "quizShare": "Partager le résultat",
  "quizShareCopied": "Copié dans le presse-papiers !",
  "quizPlayAgain": "Rejouer",
  "quizNextLevel": "Niveau suivant →",
  "quizAllLevels": "← Tous les niveaux",
  "quizShareTitle": "MalPop German — Quiz de survie",
  "quizShareLine": "{lv} {name} : {s}/{n}",
  "quizRankPerfect": "Score parfait",
  "quizRankGreat": "Presque parfait",
  "quizRankGood": "Prêt pour le voyage",
  "quizRankLow": "Explorateur débutant",
  "proTitle": "MalPop Pro",
  "proSub": "Débloque chaque mot, phrase, structure, carte régionale, carte manuel-vs-réel, set de vibe et phrase rizz PRO.",
  "priceMonthly": "Mensuel",
  "priceMonthlySub": "Résiliable à tout moment",
  "priceYearly": "Annuel",
  "priceYearlySub": "Essai 7 jours au lancement · 4,17 $/mois",
  "saveBadge": "ÉCONOMISE 40 %",
  "priceLifetime": "À vie au lancement",
  "priceLifetimeSub": "Prix de lancement · pour toujours",
  "perMo": "/mois",
  "perYr": "/an",
  "once": "une fois",
  "proCta": "Pro s'ouvre au lancement sur Google Play",
  "proFine": "Cet aperçu web est ouvert à la navigation. Pro se débloque avec le paiement Google Play au lancement de l'app.",
  "proNoteGeneric": "Les éléments PRO se débloquent avec MalPop Pro au lancement. Tout ce qui est marqué SAMPLE est à explorer dès maintenant.",
  "qaUnlock": "Aperçu QA : tout débloquer sur cet appareil",
  "qaLock": "Aperçu QA : verrouiller à nouveau",
  "proUnlockedToast": "Aperçu Pro activé — tous les éléments PRO sont débloqués.",
  "proLockedToast": "Aperçu Pro désactivé — limites SAMPLE rétablies.",
  "soonToast": "Pro s'ouvre au lancement — profite des SAMPLE pour l'instant.",
  "close": "Fermer",
  "footTerms": "Conditions : aperçu éducatif. Les éléments SAMPLE sont ouverts ; les PRO se débloquent avec MalPop Pro. Toutes les phrases sont originales, non copiées de manuels, d'émissions ou d'éditeurs.",
  "footPrivacy": "Politique de confidentialité",
  "footContact": "Contact",
  "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop German v2.1",
  "ttsUnsupported": "La voix n'est pas disponible sur ce navigateur — lis le guide de prononciation à voix haute.",
  "ttsNoVoice": "🔈 Aucune voix pour cette langue sur cet appareil pour l'instant — la voix par défaut est utilisée. Tu peux ajouter des voix dans les réglages de l'appareil.",
  "loop3": "🔁 3x",
  "loop3Aria": "Lire 3 fois : 1.0x, 0.8x, 1.0x",
  "loopStopAria": "Arrêter la répétition",
  "gsearchTitle": "🔍 Chercher partout",
  "gsearchPh": "Recherchez en allemand ou dans votre langue…",
  "gsearchHint": "{n} résultats dans tous les onglets",
  "gsearchEmpty": "Aucun résultat — essaie un autre mot.",
  "gsearchStart": "Tapez un mot en allemand ou dans votre langue pour chercher dans tous les onglets à la fois.",
  "gsearchGo": "Ouvrir l'onglet",
  "gsPron": "🔤 Sons",
  "gsVocab": "📚 Vocab",
  "gsVibe": "🌡️ Vibe",
  "gsRizz": "💘 Rizz",
  "gsPatterns": "🧩 Structures",
  "gsSurvival": "🧳 Survie",
  "gsRegional": "🌍 Allemagne vs Autriche·Suisse",
  "gsTextbook": "📚 Manuel vs Réel",
  "srcPron": "Sons",
  "srcVocab": "Vocab",
  "srcSurvival": "Survie",
  "srcPatterns": "Structures",
  "srcVibe": "Vibe",
  "srcRizz": "Rizz",
  "srcRegional": "Allemagne vs Autriche·Suisse",
  "srcTextbook": "Manuel vs Réel",
  "srcQuiz": "Quiz",
  "proNoteVocab": "Les mots PRO ({vocP} sur {voc}) se débloquent avec MalPop Pro. {vocS} mots SAMPLE sont ouverts maintenant.",
  "proNoteVibe": "Les sets de vibe PRO ({vbP} sur {vb}) se débloquent avec MalPop Pro. {vbS} sets SAMPLE — le premier de chaque catégorie — sont ouverts maintenant.",
  "proNoteRizz": "Les lignes PRO rizz ({rzP} sur {rz}) s'ouvrent avec MalPop Pro. Les {rzS} lignes SAMPLE (2 par groupe) sont ouvertes dès maintenant.",
  "proNotePatterns": "Les structures PRO ({patP} sur {pat}) se débloquent avec MalPop Pro. {patS} structures SAMPLE sont ouvertes maintenant.",
  "proNoteSurvival": "Les phrases PRO ({survP} sur {surv}) se débloquent avec MalPop Pro. {survS} phrases SAMPLE — 5–6 par catégorie — sont ouvertes maintenant.",
  "proNoteRegional": "Les cartes régionales PRO ({rgP} sur {rg}) se débloquent avec MalPop Pro. {rgS} cartes SAMPLE — 6 par région — sont ouvertes maintenant.",
  "proNoteTextbook": "Les cartes manuel-vs-réel PRO ({tbP} sur {tb}) se débloquent avec MalPop Pro. {tbS} cartes SAMPLE sont ouvertes maintenant.",
  "proF8t": "Vocab · Structures · Survie · Régions · Manuel vs Réel — chaque carte PRO",
  "proF8s": "Les éléments SAMPLE sont ouverts maintenant",
  "emgTitle": "Numéros d'urgence — touchez pour appeler",
  "emg911": "États-Unis · Police · Pompiers · Ambulance",
  "emg999": "Royaume-Uni · Urgences (Police · Pompiers · Ambulance)",
  "emg112": "Europe · Urgence (tous les services)",
  "emgNote": "Touchez pour appeler depuis votre téléphone. Si vous êtes en danger maintenant, appelez d'abord le numéro d'urgence local.",
  "ewTitle": "Fond d'écran d'urgence de voyage 9:16",
  "ewSub": "Format écran de verrouillage (1080×1920) avec les numéros d'urgence, vos allergies et l'adresse de l'hôtel — enregistré en PNG.",
  "ewPeanut": "Sans arachides",
  "ewPork": "Sans porc",
  "ewShellfish": "Sans crustacés",
  "ewMild": "Peu épicé",
  "ewVeg": "Végétarien",
  "ewPlacePh": "Hôtel ou adresse (facultatif)",
  "ewGen": "Créer le fond · enregistrer PNG",
  "ewPreviewAlt": "Aperçu du fond d'urgence",
  "ewSavedToast": "Fond d'urgence PNG enregistré.",
  "ewDownload": "Enregistrer PNG",
  "ewShare": "Partager",
  "ewShareTitle": "Partager le fond d'urgence de voyage",
  "pronCount": "{n} sons",
  "pronCountOne": "1 son",
  "questAria": "Cours quotidien de 3 minutes",
  "questTitle": "🔥 Cours de 3 minutes du jour",
  "questProgress": "{n} / 3 terminés",
  "questListen": "Écouter 3×",
  "questSave": "Favori ou révision 1",
  "questQuiz": "Terminer 1 quiz",
  "questDoneMsg": "🎉 Malpopi : cours de 3 minutes terminé ! À demain.",
  "questStreak": "🔥 Série de {n} jours",
  "questStreakZero": "🔥 Commence aujourd'hui",
  "questFreezeTitle": "Gel hebdomadaire de série — rechargé chaque lundi, utilisé automatiquement si tu manques un jour",
  "questWeekAria": "Calendrier des flammes de la semaine",
  "questDays": "L,M,M,J,V,S,D",
  "questToneBtn": "🌡️ Vibe Lab",
  "questSrsBtn": "🔁 Révision",
  "questSrsDue": "Révision du jour : {n}",
  "questNoDue": "Rien à réviser",
  "srsKicker": "🔁 CARNET DE RÉVISION · 1 · 3 · 7 · 14 JOURS",
  "srsTitle": "On se revoit",
  "srsSub": "Les cartes ratées ou enregistrées reviennent le bon jour — 1, 3, 7 et 14 jours après.",
  "srsEmptyTitle": "Rien à réviser pour l'instant",
  "srsEmptyBody": "Appuie sur ＋ Révision sur une carte, ou rate une question de quiz — ça arrive ici tout seul.",
  "srsDue": "Révision du jour : {n}",
  "srsTotal": "{n} dans ton carnet",
  "srsProgress": "{i} / {n}",
  "srsShow": "Voir le sens",
  "srsGood": "Je m'en souviens ✓",
  "srsForgot": "Pas encore ✗",
  "srsNext": "Prochaine révision : dans {n} jour(s)",
  "srsWrongNote": "Pas grave — on se revoit demain.",
  "srsDoneTitle": "Révision terminée !",
  "srsDoneBody": "{n} cartes révisées aujourd'hui.",
  "srsClose": "Terminé",
  "srsMore": "Réviser encore",
  "srsLimit": "Tu as révisé {n} cartes aujourd'hui — avec Pro, c'est illimité.",
  "srsAdd": "＋ Révision",
  "srsAdded": "✓ Révision",
  "srsAddAria": "Ajouter au carnet de révision",
  "srsToast": "Ajouté au carnet de révision — première révision dans 1 jour.",
  "srsAlready": "Cette carte est déjà dans ton carnet de révision.",
  "srsStep": "Étape {b}/4 · prochaine dans {d} jours",
  "srsFront": "Rappelle-toi le sens",
  "proNoteSrs": "Carnet de révision : jusqu'à 10 révisions par jour — illimité avec Pro.",
  "proF9t": "Carnet de révision (1 · 3 · 7 · 14 jours) — illimité",
  "proF9s": "10 révisions par jour à essayer · illimité avec Pro",
  "tqLaunch": "🌡️ Quiz du Vibe Lab",
  "tqKicker": "🌡️ LABO TON · QUIZ DE TEMPÉRATURE",
  "tqTitle": "À quelle température ?",
  "tqSub": "Lisez la situation, choisissez le bon allemand — les erreurs vont directement dans votre Carnet de révision.",
  "tqQTemp": "Quelle est la température de cette phrase ?",
  "tqQPick": "Choisissez la phrase allemande qui correspond à cette température",
  "tqSituation": "Situation",
  "tqCorrect": "Correct !",
  "tqWrong": "Presque — la bonne réponse est surlignée.",
  "tqWhy": "👃 Point nuance",
  "tqCompare": "Les 3 températures",
  "tqSaveSet": "⭐ Enregistrer ce trio",
  "tqSavedSet": "✓ Enregistré en révision",
  "tqNext": "Suivant →",
  "tqSeeResult": "Voir le résultat",
  "tqDoneTitle": "Vibe Lab terminé !",
  "tqDoneScore": "{s} / {n} correctes",
  "tqDoneBest": "Meilleur du jour : {n} / 5",
  "tqPractice": "S'entraîner sur 5 de plus (Pro)",
  "tqClose": "Terminé",
  "tqDaily": "Aujourd'hui : {n} / 5 répondues · Pro illimité",
  "tqLimitTitle": "Tu as terminé les 5 questions du jour",
  "tqLimitBody": "Pro débloque des séries illimitées sur les {vb} situations.",
  "tqWrongAdded": "Ajouté à ton carnet de révision.",
  "tqSayIn": "On le dit comment en {level} ?",
  "tqProgress": "{i} / {n}",
  "tqSaveToast": "Enregistré dans le carnet de révision.",
  "proNoteToneQuiz": "Tone Lab : 5 questions par jour — Pro ajoute un entraînement illimité sur les {vb} séries.",
  "proF10t": "Quiz du Vibe Lab — entraînement illimité",
  "proF10s": "5 questions par jour · {vb} situations · illimité avec Pro",
  "micAria": "Rechercher au micro",
  "micStopAria": "Arrêter le micro",
  "micHint": "🎙️ Parlez au micro",
  "micListening": "J'écoute… parlez",
  "micUnsupported": "Ce navigateur ne prend pas en charge la recherche vocale.",
  "micDenied": "L'accès au micro a été refusé.",
  "micError": "Erreur de micro — réessayez.",
  "micNoSpeech": "Je n'ai rien entendu — réessayez.",
  "micResultToast": "Recherche vocale : « {q} »",
  "handsfreeBtn": "🎧 Écoute mains libres",
  "handsfreeStop": "Arrêter mains libres",
  "handsfreeNow": "Lecture en cours · {i}/{n}",
  "handsfreeNextAria": "Suivant",
  "handsfreeCloseAria": "Fermer le lecteur",
  "handsfreeDone": "Écoute terminée ! Bravo.",
  "handsfreeEmpty": "Aucune phrase à écouter dans cette liste.",
  "handsfreeTrialToast": "Les 3 phrases d'essai sont finies — Pro, c'est illimité.",
  "proNoteMic": "🎙️ La recherche vocale est réservée à MalPop Pro — la reconnaissance vocale en 10 langues remplit le champ de recherche.",
  "proNoteHandsfree": "🎧 L'écoute mains libres est illimitée avec Pro — sans Pro, 3 phrases d'essai puis l'annonce Pro s'ouvre.",
  "klookTitle": "🎟️ Billets de voyage et circuits · Klook",
  "klookSub": "Trains DB et aéroport, billets d'attractions, excursions d'une journée et eSIM — réservez à l'avance sur Klook.",
  "klookBtn": "🎟️ Réservez sur Klook ↗",
  "klookNote": "Lien d'affiliation : nous pouvons percevoir une petite commission sans surcoût pour vous.",
  "vocLoading": "Chargement des mots…",
  "tabBusiness": "💼 Affaires ({bz})",
  "tabHumor": "😂 Humour ({hm})",
  "tabLiteral": "🔄 Littéral→Naturel ({lt})",
  "tabConnectors": "🔗 Mots de liaison ({gw})",
  "bizTitle": "Anglais professionnel — {bz} phrases",
  "bizSub": "E-mail, réunions, agenda, négociation et titres : 5 catégories × 28. 🔊 écouter, ⭐ garder, 🔁 réviser.",
  "bizTipTag": "Mode d'emploi",
  "proNoteBusiness": "Les phrases PRO ({bzP} sur {bz}) s'ouvrent avec MalPop Pro. Les {bzS} SAMPLE (4 par catégorie) sont visibles.",
  "humTitle": "Humour et sous-entendus — {hm}",
  "humSub": "Ce qui est dit et ce qui est voulu : refus doux, litote, ironie, taquineries, idiomes et sous-entendus, avec la clé de lecture.",
  "humSaid": "Ils disent",
  "humLiteral": "Sens littéral",
  "humReal": "Vrai sens",
  "humNunchi": "Clé de lecture",
  "proNoteHumor": "Les fiches PRO ({hmP} sur {hm}) s'ouvrent avec MalPop Pro. Les {hmS} SAMPLE (5 par catégorie) sont visibles.",
  "litTitle": "Littéral → naturel — {lt} paires",
  "litSub": "❌ Traduction littérale ou de manuel → ✅ anglais naturel, avec la raison en une ligne.",
  "litWrong": "Littéral (bizarre)",
  "litRight": "Anglais naturel",
  "litWhy": "Pourquoi",
  "litCount": "{n} paires",
  "litCountOne": "1 paire",
  "proNoteLiteral": "Les paires PRO ({ltP} sur {lt}) s'ouvrent avec MalPop Pro. Les {ltS} SAMPLE (4 par catégorie) sont visibles.",
  "connTitle": "Mots de liaison — pack {gw}",
  "connSub": "doch · mal · halt · ja · eigentlich · genau · hast du / haben Sie… 200 phrases collent des mots avec un sens débutant sur une ligne et un exemple.",
  "connGuideTitle": "🔗 Que sont les mots de liaison ?",
  "connGuideBody": "Ce sont les mots « colle » qui relient les phrases. Apprenez-en un seul et votre discours devient beaucoup plus naturel.",
  "connEasy": "En clair",
  "connExample": "Exemple",
  "gwCount": "{n}",
  "gwCountOne": "1",
  "proNoteConnectors": "Les mots de liaison PRO ({gwP} sur {gw}) s'ouvrent avec MalPop Pro. Les {gwS} mots SAMPLE (3 par catégorie) sont ouverts dès maintenant.",
  "gsBusiness": "💼 Affaires",
  "gsHumor": "😂 Humour",
  "gsLiteral": "🔄 Anglais naturel",
  "gsConnectors": "🔗 Mots de liaison",
  "srcBusiness": "Affaires",
  "srcHumor": "Humour",
  "srcLiteral": "Anglais naturel",
  "srcConnectors": "Mots de liaison",
  "emg110": "Police (110)",
  "gsearchTotal": "🔍 {n} éléments consultables – tous les onglets à la fois."
 },
 "id": {
  "wpText": "de.malpop.com · v2.1",
  "langAria": "Bahasa pelajar",
  "searchBtn": "Cari",
  "searchAria": "Cari di semua tab",
  "streakOne": "🔥 Runtun 1 hari",
  "streakMany": "🔥 Runtun {n} hari",
  "heroTitle": "Bicaralah dalam bahasa Jerman yang sesungguhnya,<br>satu per satu.",
  "heroSub": "{pron} suara · {voc} kosakata · {vb} vibe · {rz} rizz · {pat} pola · {surv} bertahan hidup · {rg} Jerman vs Austria vs Swiss · {tb} buku teks vs nyata · {gw} kata sambung · {all} item dapat dicari",
  "phonTitle": "Fonetik mudah",
  "phonSample": "Gaya « GOO-ten TAHK »",
  "phonAria": "Fonetik mudah",
  "tabPron": "🔤 Bunyi ({pron})",
  "tabVocab": "📚 Kosakata ({voc})",
  "tabVibe": "🌡️ Vibe ({vb})",
  "tabPatterns": "🧩 Pola ({pat})",
  "tabSurvival": "🧳 Bertahan ({surv})",
  "tabRegional": "🌍 Jerman vs Austria·Swiss ({rg})",
  "tabTextbook": "📚 Buku vs Nyata ({tb})",
  "tabQuiz": "🎮 Kuis · 5 LV",
  "tabAria": "Mode",
  "pronTitle": "Pengucapan, umlaut & ß — bunyi {pron}",
  "pronSub": "Umlaut ä·ö·ü · ß & ss · ch (ich & ach) · R Jerman · pasangan vokal — dengan 1.0x / 0.8x / 🔁 3x TTS.",
  "pronAll": "Semua · {n}",
  "pronIpa": "IPA",
  "pronSay": "Ucapkan begini",
  "pronTip": "Cara membentuk bunyi",
  "pronEx": "Kalimat contoh",
  "pronPick": "Ketuk ubin bunyi untuk mendengar.",
  "pronFoot": "Tips: jangan coba setiap kata sempurna — sambungkan kata seperti penutur asli. Ketuk ubin mana pun untuk mendengar 1.0x atau 0.8x, atau ulangi 3 kali.",
  "pronG": "Kelompok bunyi",
  "vocTitle": "Vocab — {voc} kata-kata penting",
  "vocSub": "35 kategori · 7.000 kata berfrekuensi tinggi ({voc}) — 10 topik klasik, kata benda der / die / das, kata sifat dan kata keterangan, plus 10 tema sehari-hari: kesehatan, hukum, pertanian, perkakas, anak-anak, media, pernikahan, gereja & kuil, kata bunyi, satuan — dan 10 lagi: bisnis, hunian, bank, rumah sakit, pengiriman, hewan peliharaan, media sosial, asuransi & instansi, lalu lintas. Ketuk 🔊 untuk mendengarkan kata, lalu contoh pada 1.0x atau 0.8x. ⭐ menyimpan untuk nanti.",
  "vocSearch": "Cari bahasa Jerman atau bahasa Anda…",
  "vocAll": "Semua · {n}",
  "vocSaved": "⭐ Tersimpan · {n}",
  "vocCount": "{n} kata",
  "vocCountOne": "1 kata",
  "vocExLabel": "CONTOH",
  "vocEmptySearch": "Tidak ada kata yang cocok. Coba kata lain.",
  "vocEmptySaved": "Belum ada kata tersimpan — ketuk ⭐ pada kata mana pun.",
  "vocEmptyCat": "Belum ada kata di kategori ini.",
  "metaHint": "{s} SAMPLE · {p} PRO · ketuk 🔊 untuk mendengar",
  "sample": "SAMPLE",
  "pro": "PRO",
  "tipTag": "TIPS",
  "noteTag": "CATATAN",
  "vibeTag": "VIBE",
  "listen": "Dengar 1.0x",
  "slow": "Lambat 0.8x",
  "survLock": "🔒 Buka dengan MalPop Pro",
  "survSavedOn": "Disimpan ke daftarmu ⭐",
  "survSavedOff": "Dihapus dari simpanan",
  "survMore": "Lihat lebih · sisa {n}",
  "starAria": "Simpan",
  "starAriaOn": "Hapus dari simpanan",
  "catAllDesc": "Semua kategori dalam satu daftar — saring per situasi atau cari dalam bahasamu.",
  "catSavedDesc": "Item ⭐ kamu tetap di perangkat ini (localStorage).",
  "vibeTitle": "Vibe Slider — {vb} trio suhu",
  "vibeSub": "Satu situasi dalam tiga suhu: santai → sopan → formal. Geser slider dan dengar bedanya.",
  "vibeSegAria": "Bagian Vibe",
  "vibeSegSlider": "🌡️ Slider · {vb}",
  "vibeSegRizz": "💘 Rizz · {rz}", "rizzChip": "💘 Rizz · {rz}",
  "vibeCount": "{n} situasi",
  "vibeCountOne": "1 situasi",
  "vibeEmpty": "Belum ada situasi di kategori ini.",
  "vibeLvCasual": "Lv 1 · Santai",
  "vibeLvPolite": "Lv 2 · Sopan",
  "vibeLvFormal": "Lv 3 · Formal",
  "vibeLvCasualSub": "teman · santai",
  "vibeLvPoliteSub": "sopan · sehari-hari",
  "vibeLvFormalSub": "formal · bisnis",
  "vibeSliderAria": "Suhu: santai, sopan, atau formal",
  "rizzTitle": "💘 Pujian & pembuka — {rz} kalimat",
  "rizzSub": "Pujian dan pembuka yang sehat dalam 3 suasana: imut · halus · berkelas. Setiap kartu memberi tahu Anda kapan harus menggunakannya.",
  "rizzAll": "Semua · {n}",
  "rizzSaved": "⭐ Tersimpan · {n}",
  "rizzCount": "{n} kalimat",
  "rizzCountOne": "1 kalimat",
  "rizzTip": "KAPAN DIPAKAI",
  "rizzEmpty": "Belum ada kalimat di vibe ini.",
  "vibeLabBtn": "🌡️ Kuis Vibe Lab",
  "patTitle": "Pola inti — {pat} formula",
  "patSub": "Pemula {patB} · Perjalanan/Harian {patT} · Sopan/Bisnis {patE} · Sehari-hari {patD}. Ganti isinya dan bicara — tiap pola punya dua contoh siap pakai.",
  "patPillAll": "Semua · {n}",
  "patSearch": "Cari pola atau contoh…",
  "patCount": "{n} pola",
  "patCountOne": "1 pola",
  "patSlotTag": "SLOT",
  "patNuanceTag": "NUANSA",
  "patAllDesc": "Ketiga level dalam satu daftar — filter berdasarkan level, atau cari dalam bahasa Jerman atau bahasa Anda.",
  "patEmptySearch": "Tidak ada pola yang cocok. Coba kata lain.",
  "survTitle": "Bertahan saat bepergian — {surv} frasa",
  "survSub": "29 situasi kehidupan nyata — bandara, imigrasi, hotel, restoran, kereta & U-Bahn, kafe & taman bir, belanja, rumah sakit, darurat, bar, kantor pos, sewa, salon, perahu, gereja & kuil, pengiriman, kecelakaan, dokumen dan pernikahan — plus teller bank, sekolah, gym, mobil & parkir, polisi, kantor, dokter hewan, pesanan online, pantai dan berkemah. Ketuk 🔊 untuk mendengarkan, 🐢 untuk lambat, ⭐ untuk menyimpan.",
  "survAll": "Semua · {n}",
  "survSaved": "⭐ Tersimpan · {n}",
  "survSearch": "Cari bahasa Jerman atau bahasa Anda…",
  "survClear": "Hapus pencarian",
  "survCount": "{n} frasa",
  "survCountOne": "1 frasa",
  "survEmptySearch": "Tidak ada frasa yang cocok. Coba kata lain.",
  "survEmptySaved": "Belum ada frasa tersimpan — ketuk ⭐ pada frasa mana pun.",
  "survEmptyCat": "Belum ada frasa di kategori ini.",
  "dialTitle": "Jerman vs Austria vs Swiss — {rg} perbandingan",
  "dialSub": "Standar Jerman vs Austria · Swiss · Bavaria. Arti yang sama, kata-kata yang berbeda - dan suara.",
  "dialAll": "Semua · {n}",
  "dialMeaning": "Artinya",
  "dialEmpty": "Belum ada perbandingan di daerah ini.",
  "dialUs": "Bahasa Jerman standar",
  "textbookTitle": "Buku Teks vs Bahasa Jerman Asli — kartu {tb}",
  "textbookSub": "Apa yang diajarkan buku… dan apa yang benar-benar dikatakan penutur asli. Semua kalimat orisinal.",
  "textbookTextbook": "Buku",
  "textbookReal": "Nyata",
  "quizTitle": "Kuis bertahan 5 level",
  "quizSub": "Lima level, masing-masing 8 pertanyaan: kosakata → kafe & belanja → perjalanan & hotel → DE vs AT vs CH → buku teks vs nyata. Umpan balik instan dan kartu hasil yang dapat dibagikan.",
  "quizLvBadge": "LV {n}",
  "quizLv1Name": "Kosakata",
  "quizLv2Name": "Kafe & Belanja",
  "quizLv3Name": "Perjalanan & Hotel",
  "quizLv4Name": "Jerman vs Austria·Swiss",
  "quizLv5Name": "Buku vs Nyata",
  "quizLv1Desc": "8 soal · apa arti kata ini?",
  "quizLv2Desc": "8 soal · pesan, bayar, belanja",
  "quizLv3Desc": "8 pertanyaan · bandara, hotel dan kereta api",
  "quizLv4Desc": "8 pertanyaan · apa yang akan dikatakan oleh penutur bahasa Austria atau Swiss?",
  "quizLv5Desc": "8 soal · apa kata penutur asli sungguhan?",
  "quizStart": "Mulai",
  "quizBest": "Terbaik {s}/{n}",
  "quizNoBest": "Belum dimainkan",
  "quizBack": "Kembali ke level",
  "quizQof": "{i} / {n}",
  "quizScore": "Skor {s}",
  "quizPromptMeaning": "Apa artinya?",
  "quizPromptPhrase": "Frasa mana yang kamu pakai di sini?",
  "quizPromptWord": "Kata mana yang berarti “{m}”?",
  "quizPromptRegional": "Bagaimana orang {r} mengatakan ini?",
  "quizPromptTextbook": "Apa yang benar-benar dikatakan penutur asli?",
  "quizCorrect": "Benar! 🎉",
  "quizWrong": "Hampir — jawaban benar disorot.",
  "quizNext": "Berikutnya →",
  "quizSeeResult": "Lihat hasil →",
  "quizResultTitle": "Level selesai!",
  "quizResultScore": "{s} / {n} benar",
  "quizResultPerfect": "Sempurna! Kamu bicara seperti penduduk lokal.",
  "quizResultGreat": "Hebat — bahasa Jerman Anda benar-benar berkembang.",
  "quizResultGood": "Bagus — tinjau kartu SAMPLE lalu coba lagi.",
  "quizResultTry": "Awal yang bagus — lihat tab dulu lalu kembali lebih kuat.",
  "quizShare": "Bagikan hasil",
  "quizShareCopied": "Disalin ke papan klip!",
  "quizPlayAgain": "Main lagi",
  "quizNextLevel": "Level berikutnya →",
  "quizAllLevels": "← Semua level",
  "quizShareTitle": "MalPop Jerman — Kuis Bertahan Hidup",
  "quizShareLine": "{lv} {name}: {s}/{n}",
  "quizRankPerfect": "Skor Sempurna",
  "quizRankGreat": "Hampir Sempurna",
  "quizRankGood": "Siap Bepergian",
  "quizRankLow": "Penjelajah Pemula",
  "proTitle": "MalPop Pro",
  "proSub": "Buka semua kata, frasa, pola, kartu daerah, kartu buku-vs-nyata, set vibe, dan kalimat rizz PRO.",
  "priceMonthly": "Bulanan",
  "priceMonthlySub": "Batal kapan saja",
  "priceYearly": "Tahunan",
  "priceYearlySub": "Uji coba 7 hari saat rilis · $4,17/bln",
  "saveBadge": "HEMAT 40%",
  "priceLifetime": "Seumur Hidup Rilis",
  "priceLifetimeSub": "Harga rilis · simpan selamanya",
  "perMo": "/bln",
  "perYr": "/thn",
  "once": "sekali",
  "proCta": "Pro terbuka saat rilis di Google Play",
  "proFine": "Pratinjau web ini terbuka untuk dijelajahi. Pro terbuka lewat pembayaran Google Play saat aplikasi rilis.",
  "proNoteGeneric": "Item PRO terbuka dengan MalPop Pro saat rilis. Semua yang bertanda SAMPLE bisa kamu jelajahi sekarang.",
  "qaUnlock": "Pratinjau QA: buka semuanya di perangkat ini",
  "qaLock": "Pratinjau QA: kunci lagi",
  "proUnlockedToast": "Pratinjau Pro aktif — semua item PRO terbuka.",
  "proLockedToast": "Pratinjau Pro mati — batas SAMPLE kembali.",
  "soonToast": "Pro terbuka saat rilis — nikmati item SAMPLE dulu.",
  "close": "Tutup",
  "footTerms": "Ketentuan: pratinjau edukasi. Item SAMPLE terbuka; item PRO terbuka dengan MalPop Pro. Semua frasa orisinal, tidak disalin dari buku, acara, atau penerbit mana pun.",
  "footPrivacy": "Kebijakan Privasi",
  "footContact": "Kontak",
  "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Jerman v2.1",
  "ttsUnsupported": "Suara tidak tersedia di browser ini — baca panduan fonetik dengan suara keras.",
  "ttsNoVoice": "🔈 Perangkat ini belum memiliki suara untuk bahasa ini — memakai suara bawaan. Kamu bisa menambahkan suara di pengaturan perangkat.",
  "loop3": "🔁 3×",
  "loop3Aria": "Putar 3 kali: 1.0x, 0.8x, 1.0x",
  "loopStopAria": "Hentikan ulangan",
  "gsearchTitle": "🔍 Cari semuanya",
  "gsearchPh": "Cari bahasa Jerman atau bahasa Anda…",
  "gsearchHint": "{n} cocok di semua tab",
  "gsearchEmpty": "Tidak ada yang cocok — coba kata lain.",
  "gsearchStart": "Ketikkan kata dalam bahasa Jerman atau bahasa Anda untuk mencari setiap tab sekaligus.",
  "gsearchGo": "Buka tab",
  "gsPron": "🔤 Bunyi",
  "gsVocab": "📚 Kosakata",
  "gsVibe": "🌡️ Vibe",
  "gsRizz": "💘 Rizz",
  "gsPatterns": "🧩 Pola",
  "gsSurvival": "🧳 Bertahan",
  "gsRegional": "🌍 Jerman vs Austria·Swiss",
  "gsTextbook": "📚 Buku vs Nyata",
  "srcPron": "Bunyi",
  "srcVocab": "Kosakata",
  "srcSurvival": "Bertahan",
  "srcPatterns": "Pola",
  "srcVibe": "Vibe",
  "srcRizz": "Rizz",
  "srcRegional": "Jerman vs Austria·Swiss",
  "srcTextbook": "Buku vs Nyata",
  "srcQuiz": "Kuis",
  "proNoteVocab": "Kata PRO ({vocP} dari {voc}) terbuka dengan MalPop Pro. {vocS} kata SAMPLE terbuka sekarang.",
  "proNoteVibe": "Set vibe PRO ({vbP} dari {vb}) terbuka dengan MalPop Pro. {vbS} set SAMPLE — yang pertama di tiap kategori — terbuka sekarang.",
  "proNoteRizz": "Garis rizz PRO ({rzP} dari {rz}) dibuka dengan MalPop Pro. Jalur SAMPEL {rzS} (2 per grup) sedang dibuka saat ini.",
  "proNotePatterns": "Pola PRO ({patP} dari {pat}) terbuka dengan MalPop Pro. {patS} pola SAMPLE terbuka sekarang.",
  "proNoteSurvival": "Frasa PRO ({survP} dari {surv}) terbuka dengan MalPop Pro. {survS} frasa SAMPLE — 5–6 per kategori — terbuka sekarang.",
  "proNoteRegional": "Kartu daerah PRO ({rgP} dari {rg}) terbuka dengan MalPop Pro. {rgS} kartu SAMPLE — 6 per daerah — terbuka sekarang.",
  "proNoteTextbook": "Kartu buku-vs-nyata PRO ({tbP} dari {tb}) terbuka dengan MalPop Pro. {tbS} kartu SAMPLE terbuka sekarang.",
  "proF8t": "Kosakata · Pola · Bertahan · Daerah · Buku vs Nyata — semua kartu PRO",
  "proF8s": "Item SAMPLE terbuka sekarang",
  "emgTitle": "Nomor darurat — ketuk untuk menelepon",
  "emg911": "AS · Polisi · Pemadam Kebakaran · Ambulans",
  "emg999": "Inggris · Darurat (Polisi · Pemadam Kebakaran · Ambulans)",
  "emg112": "Eropa · Darurat (semua layanan)",
  "emgNote": "Ketuk untuk langsung menelepon dari ponsel. Jika kamu dalam bahaya saat ini, hubungi nomor darurat setempat lebih dulu.",
  "ewTitle": "Wallpaper darurat perjalanan 9:16",
  "ewSub": "Ukuran layar kunci (1080×1920) dengan nomor darurat, alergimu, dan alamat hotel — disimpan sebagai PNG.",
  "ewPeanut": "Tanpa kacang",
  "ewPork": "Tanpa babi",
  "ewShellfish": "Tanpa seafood bercangkang",
  "ewMild": "Tidak pedas",
  "ewVeg": "Vegetarian",
  "ewPlacePh": "Hotel atau alamat (opsional)",
  "ewGen": "Buat wallpaper · simpan PNG",
  "ewPreviewAlt": "Pratinjau wallpaper darurat",
  "ewSavedToast": "Wallpaper darurat PNG disimpan.",
  "ewDownload": "Simpan PNG",
  "ewShare": "Bagikan",
  "ewShareTitle": "Bagikan wallpaper darurat perjalanan",
  "pronCount": "{n} bunyi",
  "pronCountOne": "1 bunyi",
  "questAria": "Kursus Harian 3 Menit",
  "questTitle": "🔥 Kursus 3 Menit Hari Ini",
  "questProgress": "{n} / 3 selesai",
  "questListen": "Dengar 3×",
  "questSave": "Simpan atau ulas 1",
  "questQuiz": "Selesaikan 1 kuis",
  "questDoneMsg": "🎉 Malpopi: kursus 3 menit hari ini selesai! Sampai jumpa besok.",
  "questStreak": "🔥 Runtun {n} hari",
  "questStreakZero": "🔥 Mulai hari ini",
  "questFreezeTitle": "Pembekuan runtun mingguan — diisi ulang tiap Senin, dipakai otomatis kalau kamu absen sehari",
  "questWeekAria": "Kalender api minggu ini",
  "questDays": "S,S,R,K,J,S,M",
  "questToneBtn": "🌡️ Vibe Lab",
  "questSrsBtn": "🔁 Ulasan",
  "questSrsDue": "Ulasan hari ini: {n}",
  "questNoDue": "Tidak ada ulasan",
  "srsKicker": "🔁 BUKU ULASAN · 1 · 3 · 7 · 14 HARI",
  "srsTitle": "Ketemu lagi",
  "srsSub": "Kartu yang salah atau kamu simpan akan kembali di hari yang tepat — 1, 3, 7, dan 14 hari kemudian.",
  "srsEmptyTitle": "Belum ada yang perlu diulas",
  "srsEmptyBody": "Tekan ＋ Ulasan di kartu mana pun, atau salah jawab kuis — otomatis masuk ke sini.",
  "srsDue": "Ulasan hari ini: {n}",
  "srsTotal": "{n} di buku ulasanmu",
  "srsProgress": "{i} / {n}",
  "srsShow": "Lihat arti",
  "srsGood": "Ingat ✓",
  "srsForgot": "Belum ✗",
  "srsNext": "Ulasan berikutnya: {n} hari lagi",
  "srsWrongNote": "Tidak apa-apa — kita ketemu lagi besok.",
  "srsDoneTitle": "Ulasan selesai!",
  "srsDoneBody": "{n} kartu diulas hari ini.",
  "srsClose": "Selesai",
  "srsMore": "Ulas lagi",
  "srsLimit": "Hari ini kamu sudah mengulas {n} kartu — Pro jadi tanpa batas.",
  "srsAdd": "＋ Ulasan",
  "srsAdded": "✓ Ulasan",
  "srsAddAria": "Tambah ke Buku Ulasan",
  "srsToast": "Masuk Buku Ulasan — ulasan pertama 1 hari lagi.",
  "srsAlready": "Sudah ada di Buku Ulasan.",
  "srsStep": "Tahap {b}/4 · berikutnya {d} hari lagi",
  "srsFront": "Ingat kembali artinya",
  "proNoteSrs": "Buku Ulasan: sampai 10 ulasan sehari — Pro tanpa batas.",
  "proF9t": "Buku Ulasan (1 · 3 · 7 · 14 hari) — tanpa batas",
  "proF9s": "10 kartu ulasan sehari untuk dicoba · tanpa batas dengan Pro",
  "tqLaunch": "🌡️ Kuis Vibe Lab",
  "tqKicker": "🌡️ LAB NADA · KUIS SUHU",
  "tqTitle": "Suhu yang mana?",
  "tqSub": "Baca situasinya, pilih bahasa Jerman yang tepat — kesalahan langsung masuk ke Buku Catatan Tinjauan Anda.",
  "tqQTemp": "Kalimat ini bersuhu apa?",
  "tqQPick": "Pilih garis Jerman yang sesuai dengan suhu ini",
  "tqSituation": "Situasi",
  "tqCorrect": "Benar!",
  "tqWrong": "Hampir — jawaban benar disorot.",
  "tqWhy": "👃 Poin nuansa",
  "tqCompare": "Ketiga suhu",
  "tqSaveSet": "⭐ Simpan set ini",
  "tqSavedSet": "✓ Tersimpan di Ulasan",
  "tqNext": "Berikutnya →",
  "tqSeeResult": "Lihat hasil",
  "tqDoneTitle": "Vibe Lab selesai!",
  "tqDoneScore": "{s} dari {n} benar",
  "tqDoneBest": "Terbaik hari ini: {n} / 5",
  "tqPractice": "Latihan 5 lagi (Pro)",
  "tqClose": "Selesai",
  "tqDaily": "Hari ini: {n} / 5 dijawab · Pro tanpa batas",
  "tqLimitTitle": "Kamu sudah menyelesaikan 5 soal hari ini",
  "tqLimitBody": "Pro membuka latihan tanpa batas di semua {vb} situasi.",
  "tqWrongAdded": "Ditambahkan ke Buku Ulasan.",
  "tqSayIn": "Bagaimana mengatakannya dalam {level}?",
  "tqProgress": "{i} / {n}",
  "tqSaveToast": "Disimpan ke Buku Ulasan.",
  "proNoteToneQuiz": "Tone Lab: 5 soal sehari — Pro menambah latihan tanpa batas di {vb} set.",
  "proF10t": "Kuis Vibe Lab — tanpa batas",
  "proF10s": "5 soal sehari · {vb} situasi · tanpa batas dengan Pro",
  "micAria": "Cari dengan mikrofon",
  "micStopAria": "Hentikan mikrofon",
  "micHint": "🎙️ Bicara ke mikrofon",
  "micListening": "Mendengarkan… silakan bicara",
  "micUnsupported": "Browser ini tidak mendukung pencarian suara.",
  "micDenied": "Izin mikrofon ditolak.",
  "micError": "Kesalahan mikrofon — coba lagi.",
  "micNoSpeech": "Tidak terdengar — coba lagi.",
  "micResultToast": "Pencarian suara: “{q}”",
  "handsfreeBtn": "🎧 Dengar tanpa tangan",
  "handsfreeStop": "Hentikan mode bebas tangan",
  "handsfreeNow": "Sedang diputar · {i}/{n}",
  "handsfreeNextAria": "Berikutnya",
  "handsfreeCloseAria": "Tutup pemutar",
  "handsfreeDone": "Selesai mendengarkan! Hebat.",
  "handsfreeEmpty": "Tidak ada kalimat untuk diputar di daftar ini.",
  "handsfreeTrialToast": "3 kalimat percobaan selesai — Pro tanpa batas.",
  "proNoteMic": "🎙️ Pencarian suara dengan mikrofon khusus MalPop Pro — pengenalan suara 10 bahasa langsung menulis ke kotak pencarian.",
  "proNoteHandsfree": "🎧 Mendengar tanpa tangan tanpa batas di Pro — versi biasa mendengar 3 kalimat percobaan lalu muncul info Pro.",
  "klookTitle": "🎟️ Tiket perjalanan & tur · Klook",
  "klookSub": "DB & kereta bandara, tiket atraksi, wisata sehari, dan eSIM — pesan terlebih dahulu di Klook.",
  "klookBtn": "🎟️ Pesan di Klook ↗",
  "klookNote": "Tautan afiliasi: kami bisa mendapat komisi kecil tanpa biaya tambahan bagi Anda.",
  "vocLoading": "Memuat kata…",
  "tabBusiness": "💼 Bisnis ({bz})",
  "tabHumor": "😂 Humor ({hm})",
  "tabLiteral": "🔄 Harfiah→Alami ({lt})",
  "tabConnectors": "🔗 Kata sambung ({gw})",
  "bizTitle": "Bahasa Inggris bisnis — {bz} kalimat",
  "bizSub": "Email, rapat, jadwal, negosiasi, sapaan: 5 kategori × 28. 🔊 dengar, ⭐ simpan, 🔁 ulangi.",
  "bizTipTag": "Cara pakai",
  "proNoteBusiness": "Kalimat PRO ({bzP} dari {bz}) terbuka dengan MalPop Pro. {bzS} SAMPLE (4 per kategori) bisa langsung dilihat.",
  "humTitle": "Humor & makna tersembunyi — {hm}",
  "humSub": "Kata dan maksudnya bisa berbeda: penolakan halus, meremehkan, ironi, canda, idiom, dan subteks, plus tips membaca situasi.",
  "humSaid": "Mereka bilang",
  "humLiteral": "Arti harfiah",
  "humReal": "Maksud sebenarnya",
  "humNunchi": "Tips membaca situasi",
  "proNoteHumor": "Entri PRO ({hmP} dari {hm}) terbuka dengan MalPop Pro. {hmS} SAMPLE (5 per kategori) bisa langsung dilihat.",
  "litTitle": "Harfiah → alami — {lt} pasang",
  "litSub": "❌ Terjemahan harfiah, Konglish, gaya buku → ✅ bahasa Inggris alami, plus alasannya.",
  "litWrong": "Harfiah (terdengar aneh)",
  "litRight": "Bahasa Inggris alami",
  "litWhy": "Alasan",
  "litCount": "{n} pasang",
  "litCountOne": "1 pasang",
  "proNoteLiteral": "Pasangan PRO ({ltP} dari {lt}) terbuka dengan MalPop Pro. {ltS} SAMPLE (4 per kategori) bisa langsung dilihat.",
  "connTitle": "Kata sambung — paket {gw}",
  "connSub": "doch · mal · berhenti · ja · eigentlich · genau · hast du / haben Sie… 200 kata perekat kalimat dengan makna satu baris pemula dan satu contoh.",
  "connGuideTitle": "🔗 Apa itu kata sambung?",
  "connGuideBody": "Itulah kata-kata « lem » yang menyambungkan kalimat. Pelajari satu saja, bicaramu langsung terdengar jauh lebih alami.",
  "connEasy": "Arti mudah",
  "connExample": "Contoh",
  "gwCount": "{n} kata",
  "gwCountOne": "1 kata",
  "proNoteConnectors": "Kata lem PRO ({gwP} dari {gw}) dibuka dengan MalPop Pro. {gwS} CONTOH kata (3 per kategori) sedang dibuka saat ini.",
  "gsBusiness": "💼 Bisnis",
  "gsHumor": "😂 Humor",
  "gsLiteral": "🔄 Bahasa Inggris alami",
  "gsConnectors": "🔗 Kata sambung",
  "srcBusiness": "Bisnis",
  "srcHumor": "Humor",
  "srcLiteral": "Bahasa Inggris alami",
  "srcConnectors": "Kata sambung",
  "emg110": "Polisi (110)",
  "gsearchTotal": "🔍 {n} item dapat dicari — semua tab sekaligus."
 },
 "pt": {
  "wpText": "de.malpop.com · v2.1",
  "langAria": "Idioma do aprendiz",
  "searchBtn": "Buscar",
  "searchAria": "Buscar em todas as abas",
  "streakOne": "🔥 Sequência de 1 dia",
  "streakMany": "🔥 Sequência de {n} dias",
  "heroTitle": "Fale alemão de verdade,<br>um pop de cada vez.",
  "heroSub": "{pron} sons · {voc} vocabulário · {vb} vibe · {rz} rizz · {pat} padrões · {surv} sobrevivência · {rg} Alemanha vs Áustria vs Suíça · {tb} livro vs real · {gw} palavras de ligação · {all} itens pesquisáveis",
  "phonTitle": "Fonética fácil",
  "phonSample": "Estilo « GOO-ten TAHK »",
  "phonAria": "Fonética fácil",
  "tabPron": "🔤 Sons ({pron})",
  "tabVocab": "📚 Vocab ({voc})",
  "tabVibe": "🌡️ Vibe ({vb})",
  "tabPatterns": "🧩 Padrões ({pat})",
  "tabSurvival": "🧳 Sobrevivência ({surv})",
  "tabRegional": "🌍 Alemanha vs Áustria·Suíça ({rg})",
  "tabTextbook": "📚 Livro vs Real ({tb})",
  "tabQuiz": "🎮 Quiz · 5 NV",
  "tabAria": "Modos",
  "pronTitle": "Pronúncia, tremas e ß — sons {pron}",
  "pronSub": "Trema ä·ö·ü · ß & ss · ch (ich & ach) · o R alemão · pares de vogais — com 1.0x / 0.8x / 🔁 3x TTS.",
  "pronAll": "Todos · {n}",
  "pronIpa": "AFI",
  "pronSay": "Diga assim",
  "pronTip": "Como fazer o som",
  "pronEx": "Frases de exemplo",
  "pronPick": "Toque num bloco de som para ouvir.",
  "pronFoot": "Dica: não tente dizer cada palavra perfeita — conecte as palavras como um nativo. Toque em qualquer bloco para ouvir a 1.0x ou 0.8x, ou repita 3 vezes.",
  "pronG": "Grupo de sons",
  "vocTitle": "Vocab — {voc} palavras essenciais",
  "vocSub": "35 categorias · 7.000 palavras de alta frequência ({voc}) — os 10 tópicos clássicos, substantivos der / die / das, adjetivos e advérbios, mais 10 temas cotidianos: saúde, direito, fazenda, ferramentas, crianças, mídia, casamentos, igrejas e templos, onomatopeias e unidades — e mais 10: negócios, moradia, banco, hospital, entrega, animais, redes sociais, seguros e repartições, trânsito. Toque em 🔊 para ouvir a palavra e depois o exemplo em 1,0x ou 0,8x. ⭐ salva para depois.",
  "vocSearch": "Pesquise alemão ou seu idioma…",
  "vocAll": "Todas · {n}",
  "vocSaved": "⭐ Salvas · {n}",
  "vocCount": "{n} palavras",
  "vocCountOne": "1 palavra",
  "vocExLabel": "EXEMPLO",
  "vocEmptySearch": "Nenhuma palavra corresponde. Tente outra.",
  "vocEmptySaved": "Ainda não há palavras salvas — toque ⭐ em qualquer palavra.",
  "vocEmptyCat": "Ainda não há palavras nesta categoria.",
  "metaHint": "{s} SAMPLE · {p} PRO · toque 🔊 para ouvir",
  "sample": "SAMPLE",
  "pro": "PRO",
  "tipTag": "DICA",
  "noteTag": "NOTA",
  "vibeTag": "VIBE",
  "listen": "Ouvir 1.0x",
  "slow": "Lento 0.8x",
  "survLock": "🔒 Desbloqueie com MalPop Pro",
  "survSavedOn": "Salvo na sua lista ⭐",
  "survSavedOff": "Removido dos salvos",
  "survMore": "Ver mais · {n} restantes",
  "starAria": "Salvar",
  "starAriaOn": "Remover dos salvos",
  "catAllDesc": "Todas as categorias numa lista — filtre por situação ou busque no seu idioma.",
  "catSavedDesc": "Seus itens ⭐ ficam neste aparelho (localStorage).",
  "vibeTitle": "Vibe Slider — {vb} trios de temperatura",
  "vibeSub": "Uma situação em três temperaturas: casual → educado → formal. Arraste o controle e ouça a diferença.",
  "vibeSegAria": "Seção Vibe",
  "vibeSegSlider": "🌡️ Controle · {vb}",
  "vibeSegRizz": "💘 Rizz · {rz}", "rizzChip": "💘 Rizz · {rz}",
  "vibeCount": "{n} situações",
  "vibeCountOne": "1 situação",
  "vibeEmpty": "Ainda não há situações nesta categoria.",
  "vibeLvCasual": "Nv 1 · Casual",
  "vibeLvPolite": "Nv 2 · Educado",
  "vibeLvFormal": "Nv 3 · Formal",
  "vibeLvCasualSub": "amigos · relaxado",
  "vibeLvPoliteSub": "educado · dia a dia",
  "vibeLvFormalSub": "formal · negócios",
  "vibeSliderAria": "Temperatura: casual, educado ou formal",
  "rizzTitle": "💘 Elogios e aberturas — {rz} frases",
  "rizzSub": "Elogios saudáveis e aberturas em 3 vibrações: fofo · suave · elegante. Cada cartão informa quando usá-lo.",
  "rizzAll": "Todas · {n}",
  "rizzSaved": "⭐ Salvas · {n}",
  "rizzCount": "{n} frases",
  "rizzCountOne": "1 frase",
  "rizzTip": "QUANDO USAR",
  "rizzEmpty": "Ainda não há frases nesta vibe.",
  "vibeLabBtn": "🌡️ Quiz do Vibe Lab",
  "patTitle": "Padrões essenciais — {pat} fórmulas",
  "patSub": "Iniciante {patB} · Viagem/Dia a dia {patT} · Educado/Negócios {patE} · Cotidiano {patD}. Troque as lacunas e fale — cada padrão tem dois exemplos prontos.",
  "patPillAll": "Todos · {n}",
  "patSearch": "Busque padrões ou exemplos…",
  "patCount": "{n} padrões",
  "patCountOne": "1 padrão",
  "patSlotTag": "LACUNA",
  "patNuanceTag": "NUANCE",
  "patAllDesc": "Todos os quatro níveis em uma lista — filtre por nível ou pesquise em alemão ou no seu idioma.",
  "patEmptySearch": "Nenhum padrão corresponde. Tente outra palavra.",
  "survTitle": "Sobrevivência em viagem — {surv} frases",
  "survSub": "29 situações da vida real — aeroporto, imigração, hotel, restaurante, trens e U-Bahn, café e cervejaria, compras, hospital, emergência, bares, correios, aluguel, salão, barcos, igrejas e templos, entrega, acidentes, documentos e casamentos — mais caixa, escola, academia, carro e estacionamento, polícia, escritório, veterinário, pedidos online, praia e camping. Toque em 🔊 para ouvir, 🐢 para devagar, ⭐ para salvar.",
  "survAll": "Todas · {n}",
  "survSaved": "⭐ Salvas · {n}",
  "survSearch": "Pesquise alemão ou seu idioma…",
  "survClear": "Limpar busca",
  "survCount": "{n} frases",
  "survCountOne": "1 frase",
  "survEmptySearch": "Nenhuma frase corresponde. Tente outra palavra.",
  "survEmptySaved": "Ainda não há frases salvas — toque ⭐ em qualquer frase.",
  "survEmptyCat": "Ainda não há frases nesta categoria.",
  "dialTitle": "Alemanha vs Áustria vs Suíça — {rg} comparações",
  "dialSub": "Padrão Alemão vs Áustria · Suíça · Baviera. Mesmo significado, palavras diferentes – e sons.",
  "dialAll": "Todas · {n}",
  "dialMeaning": "O que significa",
  "dialEmpty": "Ainda não há comparações nesta região.",
  "dialUs": "Alemão padrão",
  "textbookTitle": "Livro didático vs alemão real — {tb} cartões",
  "textbookSub": "O que o livro ensina… e o que os nativos dizem de verdade. Só frases originais.",
  "textbookTextbook": "Livro",
  "textbookReal": "Vida real",
  "quizTitle": "Quiz de sobrevivência · 5 níveis",
  "quizSub": "Cinco níveis, 8 perguntas cada: vocabulário → café e compras → viagens e hotéis → DE vs AT vs CH → livro didático vs real. Feedback instantâneo e um cartão de resultados compartilhável.",
  "quizLvBadge": "NV {n}",
  "quizLv1Name": "Vocabulário",
  "quizLv2Name": "Café e compras",
  "quizLv3Name": "Viagem e hotéis",
  "quizLv4Name": "Alemanha vs Áustria·Suíça",
  "quizLv5Name": "Livro vs Real",
  "quizLv1Desc": "8 perguntas · o que esta palavra significa?",
  "quizLv2Desc": "8 perguntas · pedir, pagar e comprar",
  "quizLv3Desc": "8 perguntas · aeroportos, hotéis e trens",
  "quizLv4Desc": "8 perguntas · o que diria um falante austríaco ou suíço?",
  "quizLv5Desc": "8 perguntas · o que um nativo diria de verdade?",
  "quizStart": "Começar",
  "quizBest": "Melhor {s}/{n}",
  "quizNoBest": "Ainda não jogou",
  "quizBack": "Voltar aos níveis",
  "quizQof": "{i} / {n}",
  "quizScore": "Pontos {s}",
  "quizPromptMeaning": "O que significa?",
  "quizPromptPhrase": "Qual frase você usa aqui?",
  "quizPromptWord": "Qual palavra significa “{m}”?",
  "quizPromptRegional": "Como alguém de {r} diria isso?",
  "quizPromptTextbook": "O que um nativo diria de verdade?",
  "quizCorrect": "Certo! 🎉",
  "quizWrong": "Quase — a resposta certa está destacada.",
  "quizNext": "Próxima →",
  "quizSeeResult": "Ver resultado →",
  "quizResultTitle": "Nível concluído!",
  "quizResultScore": "{s} / {n} certas",
  "quizResultPerfect": "Perfeito! Você fala como um local.",
  "quizResultGreat": "Ótimo – seu alemão está realmente crescendo.",
  "quizResultGood": "Bom trabalho — revise os cartões SAMPLE e tente de novo.",
  "quizResultTry": "Bom começo — explore a aba e volte mais forte.",
  "quizShare": "Compartilhar resultado",
  "quizShareCopied": "Copiado para a área de transferência!",
  "quizPlayAgain": "Jogar de novo",
  "quizNextLevel": "Próximo nível →",
  "quizAllLevels": "← Todos os níveis",
  "quizShareTitle": "MalPop Alemão - Questionário de Sobrevivência",
  "quizShareLine": "{lv} {name}: {s}/{n}",
  "quizRankPerfect": "Pontuação perfeita",
  "quizRankGreat": "Quase perfeito",
  "quizRankGood": "Pronto para viajar",
  "quizRankLow": "Explorador iniciante",
  "proTitle": "MalPop Pro",
  "proSub": "Desbloqueie cada palavra, frase, padrão, cartão regional, cartão livro-vs-real, set de vibe e frase rizz PRO.",
  "priceMonthly": "Mensal",
  "priceMonthlySub": "Cancele quando quiser",
  "priceYearly": "Anual",
  "priceYearlySub": "Teste de 7 dias no lançamento · US$ 4,17/mês",
  "saveBadge": "ECONOMIZE 40%",
  "priceLifetime": "Vitalício de lançamento",
  "priceLifetimeSub": "Preço de lançamento · para sempre",
  "perMo": "/mês",
  "perYr": "/ano",
  "once": "uma vez",
  "proCta": "A Pro abre no lançamento no Google Play",
  "proFine": "Esta prévia web está aberta para navegar. A Pro é desbloqueada com o pagamento do Google Play quando o app for lançado.",
  "proNoteGeneric": "Os itens PRO são desbloqueados com o MalPop Pro no lançamento. Tudo marcado SAMPLE é seu para explorar agora.",
  "qaUnlock": "Prévia QA: desbloquear tudo neste aparelho",
  "qaLock": "Prévia QA: bloquear de novo",
  "proUnlockedToast": "Prévia Pro ligada — todo item PRO está desbloqueado.",
  "proLockedToast": "Prévia Pro desligada — limites SAMPLE restaurados.",
  "soonToast": "A Pro abre no lançamento — aproveite os itens SAMPLE por enquanto.",
  "close": "Fechar",
  "footTerms": "Termos: prévia educativa. Itens SAMPLE estão abertos; itens PRO são desbloqueados com o MalPop Pro. Todas as frases são conteúdo original, não copiadas de livros, programas ou editoras.",
  "footPrivacy": "Política de Privacidade",
  "footContact": "Contato",
  "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Alemão v2.1",
  "ttsUnsupported": "A voz não está disponível neste navegador — leia o guia de pronúncia em voz alta.",
  "ttsNoVoice": "🔈 Ainda não há voz para este idioma neste dispositivo — usando a voz padrão. Você pode adicionar vozes nas configurações do dispositivo.",
  "loop3": "🔁 3x",
  "loop3Aria": "Tocar 3 vezes: 1.0x, 0.8x, 1.0x",
  "loopStopAria": "Parar repetição",
  "gsearchTitle": "🔍 Buscar tudo",
  "gsearchPh": "Pesquise alemão ou seu idioma…",
  "gsearchHint": "{n} resultados em todas as abas",
  "gsearchEmpty": "Sem resultados — tente outra palavra.",
  "gsearchStart": "Digite uma palavra em alemão ou no seu idioma para pesquisar todas as guias de uma vez.",
  "gsearchGo": "Abrir aba",
  "gsPron": "🔤 Sons",
  "gsVocab": "📚 Vocab",
  "gsVibe": "🌡️ Vibe",
  "gsRizz": "💘 Rizz",
  "gsPatterns": "🧩 Padrões",
  "gsSurvival": "🧳 Sobrevivência",
  "gsRegional": "🌍 Alemanha vs Áustria·Suíça",
  "gsTextbook": "📚 Livro vs Real",
  "srcPron": "Sons",
  "srcVocab": "Vocab",
  "srcSurvival": "Sobrevivência",
  "srcPatterns": "Padrões",
  "srcVibe": "Vibe",
  "srcRizz": "Rizz",
  "srcRegional": "Alemanha vs Áustria·Suíça",
  "srcTextbook": "Livro vs Real",
  "srcQuiz": "Quiz",
  "proNoteVocab": "As palavras PRO ({vocP} de {voc}) desbloqueiam com o MalPop Pro. {vocS} palavras SAMPLE estão abertas agora.",
  "proNoteVibe": "Os sets de vibe PRO ({vbP} de {vb}) desbloqueiam com o MalPop Pro. {vbS} sets SAMPLE — o primeiro de cada categoria — estão abertos agora.",
  "proNoteRizz": "Linhas PRO Rizz ({rzP} de {rz}) abertas com MalPop Pro. As linhas {rzS} SAMPLE (2 por grupo) estão abertas agora.",
  "proNotePatterns": "Os padrões PRO ({patP} de {pat}) desbloqueiam com o MalPop Pro. {patS} padrões SAMPLE estão abertos agora.",
  "proNoteSurvival": "As frases PRO ({survP} de {surv}) desbloqueiam com o MalPop Pro. {survS} frases SAMPLE — 5–6 por categoria — estão abertas agora.",
  "proNoteRegional": "Os cartões regionais PRO ({rgP} de {rg}) desbloqueiam com o MalPop Pro. {rgS} cartões SAMPLE — 6 por região — estão abertos agora.",
  "proNoteTextbook": "Os cartões livro-vs-real PRO ({tbP} de {tb}) desbloqueiam com o MalPop Pro. {tbS} cartões SAMPLE estão abertos agora.",
  "proF8t": "Vocab · Padrões · Sobrevivência · Regiões · Livro vs Real — cada cartão PRO",
  "proF8s": "Itens SAMPLE estão abertos agora",
  "emgTitle": "Números de emergência — toque para ligar",
  "emg911": "EUA · Polícia · Bombeiros · Ambulância",
  "emg999": "Reino Unido · Emergência (Polícia · Bombeiros · Ambulância)",
  "emg112": "Europa · Emergência (todos os serviços)",
  "emgNote": "Toque para ligar direto do celular. Se você estiver em perigo agora, ligue primeiro para o número de emergência local.",
  "ewTitle": "Papel de parede de emergência de viagem 9:16",
  "ewSub": "Tamanho de tela de bloqueio (1080×1920) com os números de emergência, suas alergias e o endereço do hotel — salvo em PNG.",
  "ewPeanut": "Sem amendoim",
  "ewPork": "Sem carne de porco",
  "ewShellfish": "Sem frutos do mar",
  "ewMild": "Pouco apimentado",
  "ewVeg": "Vegetariano",
  "ewPlacePh": "Hotel ou endereço (opcional)",
  "ewGen": "Criar papel de parede · salvar PNG",
  "ewPreviewAlt": "Prévia do papel de parede de emergência",
  "ewSavedToast": "Papel de parede de emergência PNG salvo.",
  "ewDownload": "Salvar PNG",
  "ewShare": "Compartilhar",
  "ewShareTitle": "Compartilhar papel de parede de emergência de viagem",
  "pronCount": "{n} sons",
  "pronCountOne": "1 som",
  "questAria": "Curso diário de 3 minutos",
  "questTitle": "🔥 Curso de 3 minutos de hoje",
  "questProgress": "{n} / 3 feitos",
  "questListen": "Ouvir 3×",
  "questSave": "Salvar ou revisar 1",
  "questQuiz": "Completar 1 quiz",
  "questDoneMsg": "🎉 Malpopi: curso de 3 minutos de hoje concluído! Até amanhã.",
  "questStreak": "🔥 Sequência de {n} dias",
  "questStreakZero": "🔥 Comece hoje",
  "questFreezeTitle": "Congelamento semanal da sequência — recarrega toda segunda-feira e é usado sozinho se você faltar um dia",
  "questWeekAria": "Calendário de chamas desta semana",
  "questDays": "S,T,Q,Q,S,S,D",
  "questToneBtn": "🌡️ Vibe Lab",
  "questSrsBtn": "🔁 Revisão",
  "questSrsDue": "Revisão de hoje: {n}",
  "questNoDue": "Nada para revisar",
  "srsKicker": "🔁 CADERNO DE REVISÃO · 1 · 3 · 7 · 14 DIAS",
  "srsTitle": "Vamos nos ver de novo",
  "srsSub": "Os cards que você errar ou salvar voltam no dia certo — 1, 3, 7 e 14 dias depois.",
  "srsEmptyTitle": "Nada para revisar ainda",
  "srsEmptyBody": "Toque em ＋ Revisão em qualquer card ou erre uma questão do quiz — aparece aqui automaticamente.",
  "srsDue": "Revisão de hoje: {n}",
  "srsTotal": "{n} no seu caderno",
  "srsProgress": "{i} / {n}",
  "srsShow": "Ver significado",
  "srsGood": "Lembrei ✓",
  "srsForgot": "Ainda não ✗",
  "srsNext": "Próxima revisão: em {n} dia(s)",
  "srsWrongNote": "Sem problema — nos vemos de novo amanhã.",
  "srsDoneTitle": "Revisão concluída!",
  "srsDoneBody": "{n} cards revisados hoje.",
  "srsClose": "Concluir",
  "srsMore": "Revisar mais",
  "srsLimit": "Hoje você já revisou {n} cards — com Pro é ilimitado.",
  "srsAdd": "＋ Revisão",
  "srsAdded": "✓ Revisão",
  "srsAddAria": "Adicionar ao caderno de revisão",
  "srsToast": "Adicionado ao caderno de revisão — primeira revisão em 1 dia.",
  "srsAlready": "Este card já está no caderno de revisão.",
  "srsStep": "Etapa {b}/4 · próxima em {d} dias",
  "srsFront": "Lembre o significado",
  "proNoteSrs": "Caderno de revisão: até 10 revisões por dia — com Pro é ilimitado.",
  "proF9t": "Caderno de revisão (1 · 3 · 7 · 14 dias) — ilimitado",
  "proF9s": "10 revisões por dia para testar · ilimitado com Pro",
  "tqLaunch": "🌡️ Quiz do Vibe Lab",
  "tqKicker": "🌡️ LAB DE TOM · QUIZ DE TEMPERATURA",
  "tqTitle": "Qual é a temperatura?",
  "tqSub": "Leia a situação, escolha o alemão certo – os erros vão direto para o seu Caderno de Revisão.",
  "tqQTemp": "Qual é a temperatura desta frase?",
  "tqQPick": "Escolha a linha alemã que se adapta a esta temperatura",
  "tqSituation": "Situação",
  "tqCorrect": "Certo!",
  "tqWrong": "Quase — a resposta certa está destacada.",
  "tqWhy": "👃 Ponto de nuance",
  "tqCompare": "As 3 temperaturas",
  "tqSaveSet": "⭐ Salvar este conjunto",
  "tqSavedSet": "✓ Salvo na Revisão",
  "tqNext": "Próxima →",
  "tqSeeResult": "Ver resultado",
  "tqDoneTitle": "Vibe Lab concluído!",
  "tqDoneScore": "{s} de {n} certas",
  "tqDoneBest": "Melhor de hoje: {n} / 5",
  "tqPractice": "Praticar mais 5 (Pro)",
  "tqClose": "Concluir",
  "tqDaily": "Hoje: {n} / 5 respondidas · Pro ilimitado",
  "tqLimitTitle": "Você terminou as 5 perguntas de hoje",
  "tqLimitBody": "O Pro libera rodadas ilimitadas nas {vb} situações.",
  "tqWrongAdded": "Adicionado ao seu caderno de revisão.",
  "tqSayIn": "Como dizer em {level}?",
  "tqProgress": "{i} / {n}",
  "tqSaveToast": "Salvo no caderno de revisão.",
  "proNoteToneQuiz": "Tone Lab: 5 perguntas por dia — Pro adiciona prática ilimitada nos {vb} conjuntos.",
  "proF10t": "Quiz do Vibe Lab — prática ilimitada",
  "proF10s": "5 perguntas por dia · {vb} situações · ilimitado com Pro",
  "micAria": "Buscar com microfone",
  "micStopAria": "Parar microfone",
  "micHint": "🎙️ Fale no microfone",
  "micListening": "Ouvindo… fale agora",
  "micUnsupported": "Este navegador não suporta busca por voz.",
  "micDenied": "A permissão do microfone foi negada.",
  "micError": "Erro no microfone — tente de novo.",
  "micNoSpeech": "Não ouvi direito — tente de novo.",
  "micResultToast": "Busca por voz: “{q}”",
  "handsfreeBtn": "🎧 Escuta mãos livres",
  "handsfreeStop": "Parar mãos livres",
  "handsfreeNow": "Tocando · {i}/{n}",
  "handsfreeNextAria": "Próximo",
  "handsfreeCloseAria": "Fechar player",
  "handsfreeDone": "Fim da escuta! Muito bem.",
  "handsfreeEmpty": "Não há frases para ouvir nesta lista.",
  "handsfreeTrialToast": "As 3 frases de teste acabaram — no Pro é ilimitado.",
  "proNoteMic": "🎙️ A busca por voz com microfone é exclusiva do MalPop Pro — o reconhecimento em 10 idiomas preenche a busca na hora.",
  "proNoteHandsfree": "🎧 A escuta mãos livres é ilimitada no Pro — sem Pro, você ouve 3 frases de teste e o aviso do Pro abre.",
  "klookTitle": "🎟️ Bilhetes de viagem e passeios · Klook",
  "klookSub": "Trens DB e de aeroporto, ingressos para atrações, passeios diurnos e eSIM – reserve com antecedência no Klook.",
  "klookBtn": "🎟️ Reserve no Klook ↗",
  "klookNote": "Link de afiliado: podemos receber uma pequena comissão sem custo extra para você.",
  "vocLoading": "Carregando palavras…",
  "tabBusiness": "💼 Negócios ({bz})",
  "tabHumor": "😂 Humor ({hm})",
  "tabLiteral": "🔄 Literal→Natural ({lt})",
  "tabConnectors": "🔗 Palavras de ligação ({gw})",
  "bizTitle": "Inglês de negócios — {bz} frases",
  "bizSub": "E-mail, reuniões, agenda, negociação e tratamento: 5 categorias × 28. 🔊 ouvir, ⭐ salvar, 🔁 revisar.",
  "bizTipTag": "Como usar",
  "proNoteBusiness": "As frases PRO ({bzP} de {bz}) abrem com o MalPop Pro. As {bzS} SAMPLE (4 por categoria) já aparecem.",
  "humTitle": "Humor e entrelinhas — {hm}",
  "humSub": "O que se diz e o que se quer dizer: não suave, atenuação, ironia, brincadeira, expressões e entrelinhas, com dica de leitura.",
  "humSaid": "Eles dizem",
  "humLiteral": "Sentido literal",
  "humReal": "Sentido real",
  "humNunchi": "Dica para entender",
  "proNoteHumor": "As entradas PRO ({hmP} de {hm}) abrem com o MalPop Pro. As {hmS} SAMPLE (5 por categoria) já aparecem.",
  "litTitle": "Literal → natural — {lt} pares",
  "litSub": "❌ Tradução literal, Konglish, estilo livro → ✅ inglês natural, com o motivo em uma linha.",
  "litWrong": "Literal (soa estranho)",
  "litRight": "Inglês natural",
  "litWhy": "Por quê",
  "litCount": "{n} pares",
  "litCountOne": "1 par",
  "proNoteLiteral": "Os pares PRO ({ltP} de {lt}) abrem com o MalPop Pro. Os {ltS} SAMPLE (4 por categoria) já aparecem.",
  "connTitle": "Palavras de ligação — pacote {gw}",
  "connSub": "doch · mal · halt · ja · eigentlich · genau · hast du / haben Sie… 200 frases colam palavras com significado de uma linha para iniciante e um exemplo.",
  "connGuideTitle": "🔗 O que são palavras de ligação?",
  "connGuideBody": "São as palavras «cola» que unem as frases. Aprenda apenas uma e sua fala soará muito mais natural.",
  "connEasy": "Em palavras simples",
  "connExample": "Exemplo",
  "gwCount": "{n}",
  "gwCountOne": "1",
  "proNoteConnectors": "Palavras cola PRO ({gwP} de {gw}) abertas com MalPop Pro. As palavras {gwS} AMOSTRA (3 por categoria) estão abertas agora.",
  "gsBusiness": "💼 Negócios",
  "gsHumor": "😂 Humor",
  "gsLiteral": "🔄 Inglês natural",
  "gsConnectors": "🔗 Palavras de ligação",
  "srcBusiness": "Negócios",
  "srcHumor": "Humor",
  "srcLiteral": "Inglês natural",
  "srcConnectors": "Palavras de ligação",
  "emg110": "Polícia (110)",
  "gsearchTotal": "🔍 {n} itens pesquisáveis ​​— todas as guias de uma vez."
 }
};








  /* ═══════════════ Storage & state ═══════════════ */
  var LS = {
    lang: 'malpop_de_lang_v1', phon: 'malpop_de_phon_v1', pro: 'malpop_de_pro_v1',
    streak: 'malpop_de_streak_v1', saved: 'malpop_de_saved_v1', quiz: 'malpop_de_quiz_v1',
    quest: 'malpop_de_quest_v2', srs: 'malpop_de_srs_v1', tq: 'malpop_de_vibelab_v1',
    vocSaved: 'malpop_de_vocab_saved_v1', vibeSaved: 'malpop_de_vibe_saved_v1'
  };
  var store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} },
    remove: function (k) { try { window.localStorage.removeItem(k); } catch (e) {} }
  };

  var LANGS = ['en', 'ko', 'ja', 'zh', 'es', 'vi', 'th', 'fr', 'id', 'pt'];
  var state = {
    lang: 'en', tab: 'pron', phon: true,
    prFilter: 'all', prSel: 'pr-th-01',
    patLevel: 'all', patQuery: '', patPage: 1,
    survCat: 'all', survQuery: '', survPage: 1,
    vocCat: 'all', vocQuery: '', vocPage: 1, vocSaved: {},
    vibeMode: 'slider', vibeCat: 'all', vibePage: 1, vibeSel: {}, vbSaved: {},
    rizzGroup: 'all', rizzPage: 1,
    dialRegion: 'all', dialOpen: null,
    bzCat: 'all', bzPage: 1, hmCat: 'all', hmPage: 1, ltCat: 'all', ltPage: 1, gwCat: 'all', gwPage: 1,
    saved: {},
    gsQuery: '',
    quiz: { view: 'levels', level: null, qs: [], idx: 0, score: 0, answered: false, chosen: -1 }
  };
  var PAGE = 12;
  var VOC_PAGE = 12;
  var VB_PAGE = 10;
  var RZ_PAGE = 12;
  var PAT_PAGE = 20;
  var BZ_PAGE = 12;
  var HM_PAGE = 12;
  var LT_PAGE = 12;
  var GW_PAGE = 12;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function extend(a, b) { for (var k in b) if (Object.prototype.hasOwnProperty.call(b, k)) a[k] = b[k]; return a; }

  /* ═══════════════ i18n ═══════════════ */
  function t(key) {
    var d = I18N[state.lang] || I18N.ko;
    var v = d[key] != null ? d[key] : (I18N.ko[key] != null ? I18N.ko[key] : key);
    return fmtCounts(v);
  }
  function fmt(key, vars) {
    var s = t(key);
    for (var k in vars) s = s.split('{' + k + '}').join(String(vars[k]).replace(/\B(?=(\d{3})+(?!\d))/g, ','));
    return s;
  }
  function pickL(obj, base) {
    if (!obj) return '';
    var v = obj[base + '_' + state.lang];
    if (v != null && v !== '') return v;
    v = obj[base + '_ko'];
    return v != null ? v : '';
  }
  function pick(localized) { return localized && localized[state.lang] != null ? localized[state.lang] : (localized ? localized.ko : ''); }

  /* ═══════════════ Data access ═══════════════ */
  function pronData() { return window.MALPOP_DE_PRON || { groups: [], items: [] }; }
  function pronGroup(id) { var r = null; pronData().groups.forEach(function (g) { if (g.id === id) r = g; }); return r; }
  function pronById(id) { var r = null; pronData().items.forEach(function (x) { if (x.id === id) r = x; }); return r; }

  var survMerged = null;
  function survival() {
    var base = window.MALPOP_DE_SURVIVAL || { categories: [], items: [] };
    var ext = window.MALPOP_DE_SURVIVAL_2;
    var ext2 = window.MALPOP_DE_SURVIVAL_3;
    var ext3 = window.MALPOP_DE_SURVIVAL_4;
    var hasExt = !!(ext && ext.items && ext.items.length);
    var hasExt2 = !!(ext2 && ext2.items && ext2.items.length);
    var hasExt3 = !!(ext3 && ext3.items && ext3.items.length);
    if (!hasExt && !hasExt2 && !hasExt3) return base;
    if (!survMerged) {
      var cats = base.categories.slice();
      var items = base.items.slice();
      if (hasExt) { items = items.concat(ext.items); if (ext.categories && ext.categories.length) cats = cats.concat(ext.categories); }
      if (hasExt2) { items = items.concat(ext2.items); if (ext2.categories && ext2.categories.length) cats = cats.concat(ext2.categories); }
      if (hasExt3) { items = items.concat(ext3.items); if (ext3.categories && ext3.categories.length) cats = cats.concat(ext3.categories); }
      survMerged = { version: 1, packId: 'survival-3000', total: (base.total && base.total > items.length) ? base.total : items.length, categories: cats, items: items };
    }
    return survMerged;
  }
  function survTotal() { var b = window.MALPOP_DE_SURVIVAL || {}; var n = survival().items.length; return (b.total && b.total > n) ? b.total : n; }
  function survCat(id) { var r = null; survival().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }

  var regMerged = null;
  function regionalData() {
    var base = window.MALPOP_DE_REGIONAL || { regions: [], items: [] };
    var ext = window.MALPOP_DE_REGIONAL_2;
    if (!ext || !ext.items || !ext.items.length) return base;
    if (!regMerged) regMerged = { version: 1, packId: 'regional-400', total: base.items.length + ext.items.length, regions: base.regions.concat(ext.regions || []), items: base.items.concat(ext.items) };
    return regMerged;
  }
  function regionalRegion(id) { var r = null; regionalData().regions.forEach(function (x) { if (x.id === id) r = x; }); return r; }
  function regionLang(id) { return id === 'at' ? 'de-AT' : id === 'ch' ? 'de-CH' : 'de-DE'; }

  var tbMerged = null;
  function textbookData() {
    var base = window.MALPOP_DE_TEXTBOOK || { items: [] };
    var ext = window.MALPOP_DE_TEXTBOOK_2;
    if (!ext || !ext.items || !ext.items.length) return base;
    if (!tbMerged) tbMerged = { version: 1, packId: 'textbook-275', total: base.items.length + ext.items.length, items: base.items.concat(ext.items) };
    return tbMerged;
  }

  function vocabData() { return window.MALPOP_DE_VOCAB || { categories: [], items: [] }; }
  function vocCat(id) { var r = null; vocabData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function vocById(id) { var r = null; vocabData().items.forEach(function (x) { if (x.id === id) r = x; }); return r; }

  /* Vocab lazy chunks — data-vocab.js ships the first 500 words; the other 6,500 arrive via data-vocab-2.js … data-vocab-6.js (+2,500), pack2 (+1,000), ext1k (+1,000), ext2 (+1,000) and ext3 (+1,000 → 7,000). */
  var VOC_CHUNKS = ['data-vocab-2.js', 'data-vocab-3.js', 'data-vocab-4.js', 'data-vocab-5.js', 'data-vocab-6.js', 'data-vocab-pack2.js', 'data-vocab-ext1k.js', 'data-vocab-ext2.js', 'data-vocab-ext3.js'];
  var vocChunkState = 0, vocChunkCbs = [];
  function vocabReady() {
    var V = window.MALPOP_DE_VOCAB;
    if (!V || !V._chunks) return true;
    return !!(V._loaded && V._loadedCount >= V._chunks) && V.items.length >= ((V.counts && V.counts.total) || 0);
  }
  function loadVocabChunks(cb) {
    if (vocabReady()) { if (cb) cb(); return; }
    if (cb) vocChunkCbs.push(cb);
    if (vocChunkState === 1) return;
    vocChunkState = 1;
    var left = VOC_CHUNKS.length;
    function done() {
      if (--left > 0) return;
      vocChunkState = 2;
      gsCache = null; gsFp = '';
      var cbs = vocChunkCbs; vocChunkCbs = [];
      cbs.forEach(function (fn) { try { fn(); } catch (e) {} });
    }
    VOC_CHUNKS.forEach(function (src) {
      var sc = document.createElement('script');
      sc.src = src; sc.async = true; sc.onload = done; sc.onerror = done;
      document.body.appendChild(sc);
    });
  }

  var vibeMerged = null;
  function vibeData() {
    var base = window.MALPOP_DE_VIBE || { categories: [], items: [] };
    var ext = window.MALPOP_DE_VIBE_2;
    if (!ext || !ext.items || !ext.items.length) return base;
    if (!vibeMerged) vibeMerged = { version: 1, packId: 'vibe-100', total: base.items.length + ext.items.length, categories: base.categories.concat(ext.categories || []), items: base.items.concat(ext.items) };
    return vibeMerged;
  }
  function vibeCat(id) { var r = null; vibeData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function vbById(id) { var r = null; vibeData().items.forEach(function (x) { if (x.id === id) r = x; }); return r; }

  var rizzMerged = null, rizzMergedLen = -1;
  function rizzData() {
    var base = window.MALPOP_DE_RIZZ || { groups: [], items: [] };
    var packs = window.MALPOP_DE_RIZZ_PACKS;
    if (!packs || !packs.length) return base;
    if (!rizzMerged || rizzMergedLen !== packs.length) {
      var items = base.items.slice();
      packs.forEach(function (pk) { items = items.concat(pk.items || []); });
      var sN = tierCount(items);
      rizzMerged = { version: 2, groups: base.groups, items: items, counts: { total: items.length, sample: sN, pro: items.length - sN } };
      rizzMergedLen = packs.length;
    }
    return rizzMerged;
  }
  function rizzGroup(id) { var r = null; rizzData().groups.forEach(function (g) { if (g.id === id) r = g; }); return r; }
  function rzById(id) { var r = null; rizzData().items.forEach(function (x) { if (x.id === id) r = x; }); return r; }

  var patMerged = null;
  function patternsData() {
    var base = window.MALPOP_DE_PATTERNS || { levels: [], items: [] };
    var ext = window.MALPOP_DE_PATTERNS_EXT;
    var ext2 = window.MALPOP_DE_PATTERNS_EXT2;
    var hasExt = !!(ext && ext.items && ext.items.length);
    var hasExt2 = !!(ext2 && ext2.items && ext2.items.length);
    if (!hasExt && !hasExt2) return base;
    if (!patMerged) {
      var items = base.items.slice();
      var levels = base.levels.slice();
      if (hasExt) items = items.concat(ext.items);
      if (hasExt2) {
        items = items.concat(ext2.items);
        if (ext2.level && !levels.some(function (l) { return l.id === ext2.level.id; })) levels.push(ext2.level);
      }
      patMerged = { version: 1, packId: 'core-5000', levels: levels, counts: base.counts, items: items };
    }
    return patMerged;
  }
  function patLevel(id) { var r = null; patternsData().levels.forEach(function (x) { if (x.id === id) r = x; }); return r; }
  function patById(id) { var r = null; patternsData().items.forEach(function (x) { if (x.id === id) r = x; }); return r; }

  /* ═══════════════ v2.0 packs — 💼 Business 140 · 😂 Humor 300 · 🔄 Literal 200 · 🔗 Glue Words 100 (lazy loaded) ═══════════════ */
  function businessData() { return window.MALPOP_DE_BUSINESS || { categories: [], items: [] }; }
  function bizCat(id) { var r = null; businessData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function humorData() { return window.MALPOP_DE_HUMOR || { categories: [], items: [] }; }
  function humCat(id) { var r = null; humorData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function literalData() { return window.MALPOP_DE_LITERAL || { categories: [], items: [] }; }
  function litCat(id) { var r = null; literalData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  var connMerged = null;
  function connectorsData() {
    var base = window.MALPOP_DE_CONNECTORS || { categories: [], items: [] };
    var ext = window.MALPOP_DE_CONNECTORS_2;
    if (!ext || !ext.items || !ext.items.length) return base;
    if (!connMerged) {
      var its = base.items.concat(ext.items);
      var sc = tierCount(its);
      connMerged = { version: 1, packId: 'glue-words-200', total: its.length, counts: { total: its.length, sample: sc, pro: its.length - sc }, categories: base.categories, items: its };
    }
    return connMerged;
  }
  function connCat(id) { var r = null; connectorsData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function connEasyText(it) {
    if (!it) return '';
    var v = it['easy_' + state.lang];
    if (v != null && String(v).trim()) return v;
    if (state.lang === 'ko' && it.ko) return it.ko;
    return it.easy || '';
  }

  var LAZY = {
    patx: { src: 'data-patterns-ext.js', test: function () { return !!(window.MALPOP_DE_PATTERNS_EXT && window.MALPOP_DE_PATTERNS_EXT.items); } },
    patx2: { src: 'data-patterns-ext2.js', test: function () { return !!(window.MALPOP_DE_PATTERNS_EXT2 && window.MALPOP_DE_PATTERNS_EXT2.items); } },
    surv: { src: 'data-survival-pack2.js', test: function () { return !!(window.MALPOP_DE_SURVIVAL_2 && window.MALPOP_DE_SURVIVAL_2.items); } },
    surv2: { src: 'data-survival-ext2.js', test: function () { return !!(window.MALPOP_DE_SURVIVAL_3 && window.MALPOP_DE_SURVIVAL_3.items); } },
    surv3: { src: 'data-survival-ext3.js', test: function () { return !!(window.MALPOP_DE_SURVIVAL_4 && window.MALPOP_DE_SURVIVAL_4.items); } },
    con: { src: 'data-connectors-100.js', test: function () { return !!(window.MALPOP_DE_CONNECTORS && window.MALPOP_DE_CONNECTORS.items); } },
    con2: { src: 'data-connectors-pack2.js', test: function () { return !!(window.MALPOP_DE_CONNECTORS_2 && window.MALPOP_DE_CONNECTORS_2.items); } }
  };
  var lazyState = {}, lazyCbs = {};
  function lazyReady(key) { return !!(LAZY[key] && LAZY[key].test()); }
  function ensureData(key, cb) {
    if (!LAZY[key] || lazyReady(key)) { if (cb) cb(); return; }
    if (cb) { lazyCbs[key] = lazyCbs[key] || []; lazyCbs[key].push(cb); }
    if (lazyState[key] === 1) return;
    lazyState[key] = 1;
    var sc = document.createElement('script');
    sc.src = LAZY[key].src; sc.async = true;
    sc.onload = function () {
      lazyState[key] = 2;
      patMerged = null; vibeMerged = null; regMerged = null; survMerged = null; tbMerged = null; connMerged = null; rizzMerged = null; rizzMergedLen = -1;
      gsCache = null; gsFp = '';
      afterDataLoaded(key);
      var cbs = lazyCbs[key] || []; lazyCbs[key] = [];
      cbs.forEach(function (fn) { try { fn(); } catch (e) {} });
    };
    sc.onerror = function () { lazyState[key] = 0; console.error('MalPop German: ' + LAZY[key].src + ' failed to load'); };
    document.body.appendChild(sc);
  }
  function afterDataLoaded(key) {
    applyStaticI18n();
    if (key === 'con') { ensureData('con2', function () { if (state.tab === 'connectors') renderConnectors(); if ($('#gSearchModal') && !$('#gSearchModal').hidden) gsRender(); }); if (state.tab === 'connectors') renderConnectors(); }
    if (key === 'patx') { ensureData('patx2', function () { if (state.tab === 'patterns') renderPatterns(); }); if (state.tab === 'patterns') renderPatterns(); }
    if (key === 'patx2' && state.tab === 'patterns') renderPatterns();
    if (key === 'surv') { ensureData('surv2', function () { if (state.tab === 'survival') renderSurv(); if ($('#gSearchModal') && !$('#gSearchModal').hidden) gsRender(); }); if (state.tab === 'survival') renderSurv(); }
    if (key === 'surv2') { ensureData('surv3', function () { if (state.tab === 'survival') renderSurv(); if ($('#gSearchModal') && !$('#gSearchModal').hidden) gsRender(); }); if (state.tab === 'survival') renderSurv(); }
    if (key === 'surv3' && state.tab === 'survival') renderSurv();
    if (key === 'con2' && state.tab === 'connectors') renderConnectors();
    if ($('#gSearchModal') && !$('#gSearchModal').hidden) gsRender();
    if (hf.active) hfUpdateBar();
  }

  /* Live counts — every number shown in the UI is computed from the data files. */
  function tierCount(list) { var n = 0; list.forEach(function (x) { if (x.tier === 'sample') n++; }); return n; }
  function dataCounts() {
    var pr = pronData().items, sv = survival().items, pt = patternsData().items, rg = regionalData().items, tb = textbookData().items;
    var svTot = survTotal();
    var v = vocabData().items, vb = vibeData().items, rz = rizzData().items;
    var Pm = (window.MALPOP_DE_PATTERNS && window.MALPOP_DE_PATTERNS.counts) || {};
    var lv = { beginner: 0, travel: 0, polite: 0, daily: 0 };
    pt.forEach(function (x) { if (lv[x.level] != null) lv[x.level]++; });
    var pLv = Pm.levels || lv;
    var pat = Pm.total || pt.length;
    var patS = Pm.sample != null ? Pm.sample : tierCount(pt);
    var patP = Pm.pro != null ? Pm.pro : pat - patS;
    var bz = (window.MALPOP_DE_BUSINESS && window.MALPOP_DE_BUSINESS.counts) || { total: 0, sample: 0, pro: 0 };
    var hm = (window.MALPOP_DE_HUMOR && window.MALPOP_DE_HUMOR.counts) || { total: 0, sample: 0, pro: 0 };
    var lt = (window.MALPOP_DE_LITERAL && window.MALPOP_DE_LITERAL.counts) || { total: 0, sample: 0, pro: 0 };
    var gw = (window.MALPOP_DE_CONNECTORS && window.MALPOP_DE_CONNECTORS.counts) || { total: 200, sample: 15, pro: 185 };
    var vTot = (vocabData().counts && vocabData().counts.total) || v.length;
    var allN = pr.length + vTot + vb.length + rz.length + pat + svTot + rg.length + tb.length + gw.total;
    return {
      pron: pr.length,
      pat: pat, patS: patS, patP: patP,
      patB: pLv.beginner || 0, patT: pLv.travel || 0, patE: pLv.polite || 0, patD: pLv.daily || 0,
      surv: svTot, survS: tierCount(sv), survP: svTot - tierCount(sv),
      rg: rg.length, rgS: tierCount(rg), rgP: rg.length - tierCount(rg),
      tb: tb.length, tbS: tierCount(tb), tbP: tb.length - tierCount(tb),
      voc: (vocabData().counts && vocabData().counts.total) || v.length,
      vocS: (vocabData().counts && vocabData().counts.sample) || tierCount(v),
      vocP: (vocabData().counts && vocabData().counts.pro) || (v.length - tierCount(v)),
      vb: vb.length, vbS: tierCount(vb), vbP: vb.length - tierCount(vb),
      rz: rz.length, rzS: tierCount(rz), rzP: rz.length - tierCount(rz),
      bz: bz.total, bzS: bz.sample, bzP: bz.pro,
      hm: hm.total, hmS: hm.sample, hmP: hm.pro,
      lt: lt.total, ltS: lt.sample, ltP: lt.pro,
      gw: gw.total, gwS: gw.sample, gwP: gw.pro,
      all: allN
    };
  }
  function fmtCounts(str) {
    var c = dataCounts();
    return String(str).replace(/\{(pron|patB|patT|patE|patD|patS|patP|pat|survS|survP|surv|rgS|rgP|rg|tbS|tbP|tb|voc|vocS|vocP|vb|vbS|vbP|rz|rzS|rzP|bz|bzS|bzP|hm|hmS|hmP|lt|ltS|ltP|gw|gwS|gwP|all)\}/g, function (m, k) {
      return c[k] != null ? String(c[k]).replace(/\B(?=(\d{3})+(?!\d))/g, ',') : m;
    });
  }

  /* ═══════════════ TTS (Web Speech API — smart voice ranking: exact locale › quality · safe fallback) ═══════════════ */
  var voiceCache = {};
  var voiceNoticeShown = false;
  var VOICE_FALLBACK = {
    en: ['en-us', 'en-gb', 'en-au', 'en-ca'], ko: ['ko-kr'], ja: ['ja-jp'], zh: ['zh-cn', 'zh-tw', 'zh-hk'],
    es: ['es-es', 'es-mx', 'es-419', 'es-us'], fr: ['fr-fr', 'fr-ca', 'fr-be', 'fr-ch'], de: ['de-de', 'de-at', 'de-ch'],
    it: ['it-it', 'it-ch'], vi: ['vi-vn'], th: ['th-th'], id: ['id-id'], pt: ['pt-br', 'pt-pt']
  };
  var VOICE_BAD = /espeak|compact|novelty|eloquence|albert|bad news|bahh|bells|boing|bubbles|cellos|fred|good news|hysterical|jester|junior|organ|superstar|trinoids|whisper|zarvox/i;
  function getVoices() {
    try { return window.speechSynthesis.getVoices() || []; } catch (e) { return []; }
  }
  /* 고품질·자연스러운 보이스 가산점 (Natural · Neural · Premium · Enhanced · Wavenet · Siri · Google · Online) · 로봇 보이스는 감점 */
  function voiceQuality(v) {
    var n = String((v && v.name) || '');
    if (VOICE_BAD.test(n)) return -200;
    var q = 0;
    if (/natural/i.test(n)) q += 60;
    if (/neural/i.test(n)) q += 55;
    if (/premium/i.test(n)) q += 50;
    if (/enhanced/i.test(n)) q += 45;
    if (/wavenet/i.test(n)) q += 45;
    if (/siri/i.test(n)) q += 40;
    if (/google/i.test(n)) q += 35;
    if (/online/i.test(n)) q += 25;
    if (v && v.localService === false) q += 10;
    if (v && v.default) q += 5;
    return q;
  }
  /* 점수 = 로케일 일치(요청 로케일 정확 100 > 같은 언어 우선 지역 70-… > 언어만 45 / 다른 지역 35) + 품질 가산점 */
  function pickVoice(vs, lang) {
    if (!vs || !vs.length) return null;
    var want = String(lang || 'de-DE').toLowerCase().replace(/_/g, '-');
    var base = want.split('-')[0];
    var pref = VOICE_FALLBACK[base] || [want];
    var best = null, bestScore = -1e9;
    for (var i = 0; i < vs.length; i++) {
      var v = vs[i];
      var vl = String((v && v.lang) || '').toLowerCase().replace(/_/g, '-');
      if (!vl || vl.split('-')[0] !== base) continue;
      var s = voiceQuality(v);
      if (vl === want) s += 100;
      else { var fi = pref.indexOf(vl); if (fi >= 0) s += 70 - fi * 3; else if (vl === base) s += 45; else s += 35; }
      if (s > bestScore) { bestScore = s; best = v; }
    }
    return best;
  }
  function voiceFor(lang) {
    if (voiceCache[lang] !== undefined) return voiceCache[lang];
    var v = pickVoice(getVoices(), lang);
    if (v) voiceCache[lang] = v;
    return v;
  }
  /* 요청한 언어 접두사 보이스가 아예 없을 때 — 세션당 1회만 가볍게 안내하고 기본 음성으로 계속 재생 */
  function notifyNoVoice() {
    if (voiceNoticeShown) return;
    voiceNoticeShown = true;
    try { showToast(t('ttsNoVoice')); } catch (e) {}
  }
  function applyVoice(u, lang) {
    var v = voiceFor(lang);
    if (v) { u.voice = v; return v; }
    notifyNoVoice();
    return null;
  }
  if ('speechSynthesis' in window) {
    try { window.speechSynthesis.addEventListener('voiceschanged', function () { voiceCache = {}; }); } catch (e) {}
  }
  /* ═══════════════ 🔊 Native sample MP3 — MP3-first playback + speechSynthesis fallback (v2.7 · 2026-12-30) ═══════════════ */
  var SAMPLE_AUDIO_MAP = {
    "über": "audio/sample/snd-pr-umlaut-01.mp3",
    "fünf": "audio/sample/snd-pr-umlaut-02.mp3",
    "Der Zug fährt über Köln.": "audio/sample/snd-pr-umlaut-01-ex.mp3",
    "Straße": "audio/sample/snd-pr-eszett-01.mp3",
    "heißen": "audio/sample/snd-pr-eszett-02.mp3",
    "Ich wohne in der Hauptstraße.": "audio/sample/snd-pr-eszett-01-ex.mp3",
    "ich": "audio/sample/snd-pr-ch-01.mp3",
    "nicht": "audio/sample/snd-pr-ch-02.mp3",
    "Ich heiße Anna.": "audio/sample/snd-pr-ch-01-ex.mp3",
    "rot": "audio/sample/snd-pr-r-01.mp3",
    "trinken": "audio/sample/snd-pr-r-02.mp3",
    "Das Auto ist rot.": "audio/sample/snd-pr-r-01-ex.mp3",
    "Liebe": "audio/sample/snd-pr-vowels-01.mp3",
    "mein": "audio/sample/snd-pr-vowels-02.mp3",
    "Liebe Grüße aus München!": "audio/sample/snd-pr-vowels-01-ex.mp3",
    "hallo": "audio/sample/voc-greet-01.mp3",
    "Hallo, wie geht es dir?": "audio/sample/voc-greet-01-ex.mp3",
    "die Zeit": "audio/sample/voc-time-01.mp3",
    "Ich habe heute keine Zeit.": "audio/sample/voc-time-01-ex.mp3",
    "das Essen": "audio/sample/voc-food-01.mp3",
    "Das Essen schmeckt fantastisch.": "audio/sample/voc-food-01-ex.mp3",
    "das Flugzeug": "audio/sample/voc-travel-01.mp3",
    "Das Flugzeug landet um acht.": "audio/sample/voc-travel-01-ex.mp3",
    "die Arbeit": "audio/sample/voc-work-01.mp3",
    "Die Arbeit macht mir Spaß.": "audio/sample/voc-work-01-ex.mp3",
    "das Handy": "audio/sample/voc-tech-01.mp3",
    "Mein Handy hat keinen Akku mehr.": "audio/sample/voc-tech-01-ex.mp3",
    "glücklich": "audio/sample/voc-feel-01.mp3",
    "Ich bin einfach glücklich.": "audio/sample/voc-feel-01-ex.mp3",
    "das Haus": "audio/sample/voc-home-01.mp3",
    "Das Haus hat einen Garten.": "audio/sample/voc-home-01-ex.mp3",
    "der Körper": "audio/sample/voc-body-01.mp3",
    "Der Körper braucht Schlaf.": "audio/sample/voc-body-01-ex.mp3",
    "gehen": "audio/sample/voc-verb-01.mp3",
    "Ich gehe jetzt nach Hause.": "audio/sample/voc-verb-01-ex.mp3",
    "der Vater": "audio/sample/voc-nounm-001.mp3",
    "Wie der Vater, so der Sohn.": "audio/sample/voc-nounm-001-ex.mp3",
    "die Mutter": "audio/sample/voc-nounf-001.mp3",
    "Meine Mutter spricht nicht sehr gut Englisch.": "audio/sample/voc-nounf-001-ex.mp3",
    "das Zurück": "audio/sample/voc-nounn-001.mp3",
    "Es ist aus zwischen uns, gib mir meinen Ring zurück!": "audio/sample/voc-nounn-001-ex.mp3",
    "schön": "audio/sample/voc-adj-001.mp3",
    "Diese Neuigkeit ist zu schön, um wahr zu sein.": "audio/sample/voc-adj-001-ex.mp3",
    "gar": "audio/sample/voc-adv-001.mp3",
    "Ich bin auf gar keinen Fall auf dich wütend.": "audio/sample/voc-adv-001-ex.mp3",
    "die Sprechstunde": "audio/sample/voc-health-001.mp3",
    "Die Sprechstunde beginnt jeden Morgen um acht Uhr.": "audio/sample/voc-health-001-ex.mp3",
    "der Mietvertrag": "audio/sample/voc-law-001.mp3",
    "Im Mietvertrag steht eine Kündigungsfrist von drei Monaten.": "audio/sample/voc-law-001-ex.mp3",
    "der Bauernhof": "audio/sample/voc-farm-001.mp3",
    "Der Bauernhof liegt am Ende des Feldwegs.": "audio/sample/voc-farm-001-ex.mp3",
    "der Hammer": "audio/sample/voc-tools-001.mp3",
    "Der Hammer liegt griffbereit auf der Werkbank.": "audio/sample/voc-tools-001-ex.mp3",
    "das Fläschchen": "audio/sample/voc-kids-001.mp3",
    "Das Fläschchen steht warm im Wasserbad.": "audio/sample/voc-kids-001-ex.mp3",
    "die Tageszeitung": "audio/sample/voc-media-001.mp3",
    "Die Tageszeitung liegt jeden Morgen vor der Tür.": "audio/sample/voc-media-001-ex.mp3",
    "der Verlobungsring": "audio/sample/voc-wedding-001.mp3",
    "Der Verlobungsring passt nur am linken Ringfinger.": "audio/sample/voc-wedding-001-ex.mp3",
    "die Kathedrale": "audio/sample/voc-temple-001.mp3",
    "Die Kathedrale ist das höchste Gebäude der Altstadt.": "audio/sample/voc-temple-001-ex.mp3",
    "platsch": "audio/sample/voc-onoma-001.mp3",
    "Platsch! Der Stein landet mitten im See.": "audio/sample/voc-onoma-001-ex.mp3",
    "das Kilogramm": "audio/sample/voc-counting-001.mp3",
    "Das Paket wiegt genau ein Kilogramm.": "audio/sample/voc-counting-001-ex.mp3",
    "Wo ist der Check-in-Schalter?": "audio/sample/sv-airport-01.mp3",
    "Hier sind mein Pass und mein Ticket.": "audio/sample/sv-airport-02.mp3",
    "Guten Tag, hier ist mein Pass.": "audio/sample/sv-immigration-01.mp3",
    "Ich komme aus Südkorea.": "audio/sample/sv-immigration-02.mp3",
    "Ich habe eine Reservierung auf den Namen Park.": "audio/sample/sv-hotel-01.mp3",
    "Ich möchte einchecken.": "audio/sample/sv-hotel-02.mp3",
    "Ein Tisch für zwei, bitte.": "audio/sample/sv-restaurant-01.mp3",
    "Wir haben reserviert.": "audio/sample/sv-restaurant-02.mp3",
    "Wo ist der Fahrkartenautomat?": "audio/sample/sv-transport-01.mp3",
    "Ich möchte eine Fahrkarte nach München.": "audio/sample/sv-transport-02.mp3",
    "Einen Kaffee, bitte.": "audio/sample/sv-cafe-01.mp3",
    "Einen Cappuccino mit Hafermilch, bitte.": "audio/sample/sv-cafe-02.mp3",
    "Was kostet das?": "audio/sample/sv-shopping-01.mp3",
    "Haben Sie das in einer anderen Größe?": "audio/sample/sv-shopping-02.mp3",
    "Ich brauche einen Arzt.": "audio/sample/sv-hospital-01.mp3",
    "Können Sie einen Arzt rufen?": "audio/sample/sv-hospital-02.mp3",
    "Hilfe!": "audio/sample/sv-emergency-01.mp3",
    "Rufen Sie die Polizei!": "audio/sample/sv-emergency-02.mp3",
    "Gibt es hier in der Nähe eine gute Bar?": "audio/sample/sv-nightlife-001.mp3",
    "Wann öffnet die Bar heute Abend?": "audio/sample/sv-nightlife-002.mp3",
    "Wo ist die nächste Postfiliale?": "audio/sample/sv-post-001.mp3",
    "Wann öffnet die Postfiliale?": "audio/sample/sv-post-002.mp3",
    "Ich suche eine Wohnung in dieser Gegend.": "audio/sample/sv-rent-001.mp3",
    "Haben Sie noch eine Wohnung frei?": "audio/sample/sv-rent-002.mp3",
    "Haben Sie heute noch einen Termin frei?": "audio/sample/sv-salon-001.mp3",
    "Wann haben Sie den nächsten freien Termin?": "audio/sample/sv-salon-002.mp3",
    "Wo fährt die Fähre ab?": "audio/sample/sv-boat-001.mp3",
    "Wo ist der Fähranleger?": "audio/sample/sv-boat-002.mp3",
    "Wann ist die Kirche geöffnet?": "audio/sample/sv-temple-001.mp3",
    "Ist der Dom heute zu besichtigen?": "audio/sample/sv-temple-002.mp3",
    "Ich möchte etwas zu essen bestellen.": "audio/sample/sv-delivery-001.mp3",
    "Bestellen Sie per App oder per Telefon?": "audio/sample/sv-delivery-002.mp3",
    "Hilfe, es gab einen Unfall!": "audio/sample/sv-accident-001.mp3",
    "Rufen Sie sofort einen Krankenwagen!": "audio/sample/sv-accident-002.mp3",
    "Wo ist das Bürgeramt?": "audio/sample/sv-paperwork-001.mp3",
    "Ich brauche einen Termin im Bürgeramt.": "audio/sample/sv-paperwork-002.mp3",
    "Herzlichen Glückwunsch zur Hochzeit!": "audio/sample/sv-wedding-001.mp3",
    "Alles Gute für eure gemeinsame Zukunft!": "audio/sample/sv-wedding-002.mp3",
    "Ich bin Lena.": "audio/sample/pt-b-01-ex1.mp3",
    "Ich bin müde.": "audio/sample/pt-b-01-ex2.mp3",
    "Ich heiße Jonas.": "audio/sample/pt-b-02-ex1.mp3",
    "Ich heiße Sara Weber.": "audio/sample/pt-b-02-ex2.mp3",
    "Du bist deutsch?": "audio/sample/pt-b-03-ex1.mp3",
    "Du bist fertig?": "audio/sample/pt-b-03-ex2.mp3",
    "Das ist mein Bruder.": "audio/sample/pt-b-04-ex1.mp3",
    "Das ist eine gute Idee.": "audio/sample/pt-b-04-ex2.mp3",
    "Wo finde ich den Bahnsteig?": "audio/sample/pt-t-01-ex1.mp3",
    "Wo finde ich ein Taxi?": "audio/sample/pt-t-01-ex2.mp3",
    "Wie komme ich zum Flughafen?": "audio/sample/pt-t-02-ex1.mp3",
    "Wie komme ich ins Zentrum?": "audio/sample/pt-t-02-ex2.mp3",
    "Gibt es hier eine Apotheke?": "audio/sample/pt-t-03-ex1.mp3",
    "Gibt es hier WLAN?": "audio/sample/pt-t-03-ex2.mp3",
    "Haben Sie eine Karte?": "audio/sample/pt-t-04-ex1.mp3",
    "Haben Sie ein Zimmer frei?": "audio/sample/pt-t-04-ex2.mp3",
    "Wären Sie so freundlich, kurz zu warten?": "audio/sample/pt-p-01-ex1.mp3",
    "Wären Sie so freundlich, mir zu helfen?": "audio/sample/pt-p-01-ex2.mp3",
    "Ich würde gern einen Termin machen.": "audio/sample/pt-p-02-ex1.mp3",
    "Ich würde gern mit Ihnen sprechen.": "audio/sample/pt-p-02-ex2.mp3",
    "Ich möchte mich nach den Preisen erkundigen.": "audio/sample/pt-p-03-ex1.mp3",
    "Ich möchte mich nach dem Termin erkundigen.": "audio/sample/pt-p-03-ex2.mp3",
    "Vielen Dank für Ihre Hilfe.": "audio/sample/pt-p-04-ex1.mp3",
    "Vielen Dank für die schnelle Antwort.": "audio/sample/pt-p-04-ex2.mp3",
    "Na, lange nicht gesehen! Wie geht's?": "audio/sample/vb-greeting-01-casual.mp3",
    "Schön, Sie wiederzusehen! Wie geht es Ihnen?": "audio/sample/vb-greeting-01-polite.mp3",
    "Guten Tag, wie schön, Sie wiederzusehen!": "audio/sample/vb-greeting-01-formal.mp3",
    "Ich hätte gern einen Kaffee, bitte.": "audio/sample/vb-cafe-01-polite.mp3",
    "Ich wünsche einen Kaffee, bitte.": "audio/sample/vb-cafe-01-formal.mp3",
    "Dein Lächeln macht meinen Tag schöner.": "audio/sample/rz-cute-01.mp3",
    "Du bist der schönste Teil meines Tages.": "audio/sample/rz-cute-02.mp3",
    "Wollen wir mal einen Kaffee trinken gehen?": "audio/sample/rz-smooth-01.mp3",
    "Hast du schon Pläne fürs Wochenende?": "audio/sample/rz-smooth-02.mp3",
    "Es war mir eine große Freude, Sie kennenzulernen.": "audio/sample/rz-classy-01.mp3",
    "Sie haben einen sehr wachen Geist.": "audio/sample/rz-classy-02.mp3",
    "Der Januar ist kalt.": "audio/sample/rg-at-01-us.mp3",
    "Der Jänner ist kalt.": "audio/sample/rg-at-01-other.mp3",
    "Ich fahre mit dem Fahrrad.": "audio/sample/rg-ch-01-us.mp3",
    "Ich fahre mit dem Velo.": "audio/sample/rg-ch-01-other.mp3",
    "Guten Tag!": "audio/sample/rg-by-01-us.mp3",
    "Grüß Gott!": "audio/sample/rg-by-01-other.mp3",
    "Guten Tag, wie geht es Ihnen?": "audio/sample/tb-01-textbook.mp3",
    "Na, alles klar?": "audio/sample/tb-01-real.mp3",
    "Ich heiße Kim und bin Student.": "audio/sample/tb-02-textbook.mp3",
    "Ich bin der Kim.": "audio/sample/tb-02-real.mp3",
    "aber": "audio/sample/gw-001.mp3",
    "Ich würde kommen, aber ich arbeite heute Abend.": "audio/sample/gw-001-ex.mp3",
    "wirklich": "audio/sample/gw-021.mp3",
    "Das Essen ist wirklich lecker.": "audio/sample/gw-021-ex.mp3",
    "doch": "audio/sample/gw-041.mp3",
    "Warum kommst du nicht? — Doch, ich komme!": "audio/sample/gw-041-ex.mp3",
    "hast du / haben Sie": "audio/sample/gw-061.mp3",
    "Hast du einen Stift? · Haben Sie einen Stift?": "audio/sample/gw-061-ex.mp3",
    "zuerst": "audio/sample/gw-081.mp3",
    "Zuerst lass mich erklären.": "audio/sample/gw-081-ex.mp3",
    "also": "audio/sample/gw-002.mp3",
    "Es regnet, also bleiben wir zu Hause.": "audio/sample/gw-002-ex.mp3",
    "deshalb": "audio/sample/gw-003.mp3",
    "Der Zug fiel aus, deshalb nahm ich ein Taxi.": "audio/sample/gw-003-ex.mp3",
    "sehr": "audio/sample/gw-022.mp3",
    "Sie ist sehr freundlich.": "audio/sample/gw-022-ex.mp3",
    "total": "audio/sample/gw-023.mp3",
    "Das ist total interessant!": "audio/sample/gw-023-ex.mp3",
    "mal": "audio/sample/gw-042.mp3",
    "Schau mal her.": "audio/sample/gw-042-ex.mp3",
    "halt": "audio/sample/gw-043.mp3",
    "Das ist halt so.": "audio/sample/gw-043-ex.mp3",
    "bist du / sind Sie": "audio/sample/gw-062.mp3",
    "Bist du fertig? · Sind Sie fertig?": "audio/sample/gw-062-ex.mp3",
    "kannst du / können Sie": "audio/sample/gw-063.mp3",
    "Kannst du helfen? · Können Sie helfen?": "audio/sample/gw-063-ex.mp3",
    "dann": "audio/sample/gw-082.mp3",
    "Dann gehen wir ins Museum.": "audio/sample/gw-082-ex.mp3",
    "danach": "audio/sample/gw-083.mp3",
    "Danach trinken wir einen Kaffee.": "audio/sample/gw-083-ex.mp3",
    "Ich möchte einen Fensterplatz.": "audio/sample/sv-airport-03.mp3",
    "Ich möchte einen Gangplatz.": "audio/sample/sv-airport-04.mp3",
    "Hat der Flug Verspätung?": "audio/sample/sv-airport-05.mp3",
    "Von welchem Terminal fliegt der Flug nach Berlin?": "audio/sample/sv-airport-06.mp3",
    "Ich bin zum Urlaub hier.": "audio/sample/sv-immigration-03.mp3",
    "Ich bin geschäftlich hier.": "audio/sample/sv-immigration-04.mp3",
    "Ich bleibe zehn Tage.": "audio/sample/sv-immigration-05.mp3",
    "Ich wohne in einem Hotel.": "audio/sample/sv-immigration-06.mp3",
    "Ist das Frühstück inklusive?": "audio/sample/sv-hotel-03.mp3",
    "Wann gibt es Frühstück?": "audio/sample/sv-hotel-04.mp3",
    "Wann ist der Check-out?": "audio/sample/sv-hotel-05.mp3",
    "Kann ich mein Gepäck hier lassen?": "audio/sample/sv-hotel-06.mp3",
    "Können wir draußen sitzen?": "audio/sample/sv-restaurant-03.mp3",
    "Die Speisekarte, bitte.": "audio/sample/sv-restaurant-04.mp3",
    "Was empfehlen Sie heute?": "audio/sample/sv-restaurant-05.mp3",
    "Was ist das Tagesgericht?": "audio/sample/sv-restaurant-06.mp3",
    "Hin und zurück, bitte.": "audio/sample/sv-transport-03.mp3",
    "Nur einfach, bitte.": "audio/sample/sv-transport-04.mp3",
    "Wann fährt der nächste Zug nach Berlin?": "audio/sample/sv-transport-05.mp3",
    "Von welchem Gleis fährt der Zug?": "audio/sample/sv-transport-06.mp3",
    "Einen Tee mit Zitrone, bitte.": "audio/sample/sv-cafe-03.mp3",
    "Ein Stück Kuchen, bitte.": "audio/sample/sv-cafe-04.mp3",
    "Was kostet der Kaffee?": "audio/sample/sv-cafe-05.mp3",
    "Zum Mitnehmen, bitte.": "audio/sample/sv-cafe-06.mp3",
    "Haben Sie das in Blau?": "audio/sample/sv-shopping-03.mp3",
    "Kann ich das anprobieren?": "audio/sample/sv-shopping-04.mp3",
    "Wo ist die Umkleidekabine?": "audio/sample/sv-shopping-05.mp3",
    "Das passt mir nicht.": "audio/sample/sv-shopping-06.mp3",
    "Ich fühle mich nicht gut.": "audio/sample/sv-hospital-03.mp3",
    "Mir ist schwindelig.": "audio/sample/sv-hospital-04.mp3",
    "Mir ist übel.": "audio/sample/sv-hospital-05.mp3",
    "Ich habe Fieber.": "audio/sample/sv-hospital-06.mp3",
    "Rufen Sie einen Krankenwagen!": "audio/sample/sv-emergency-03.mp3",
    "Es gab einen Unfall.": "audio/sample/sv-emergency-04.mp3",
    "Ich brauche sofort Hilfe.": "audio/sample/sv-emergency-05.mp3",
    "Ich bin bestohlen worden.": "audio/sample/sv-emergency-06.mp3",
    "Bis wann haben Sie heute geöffnet?": "audio/sample/sv-nightlife-003.mp3",
    "Haben Sie noch einen Tisch für zwei frei?": "audio/sample/sv-nightlife-004.mp3",
    "Wir haben eine Reservierung auf den Namen Park.": "audio/sample/sv-nightlife-005.mp3",
    "Bis wann ist heute geöffnet?": "audio/sample/sv-post-003.mp3",
    "Ich möchte einen Brief verschicken.": "audio/sample/sv-post-004.mp3",
    "Was kostet ein Standardbrief nach Korea?": "audio/sample/sv-post-005.mp3",
    "Ist die Wohnung noch verfügbar?": "audio/sample/sv-rent-003.mp3",
    "Wann kann ich die Wohnung besichtigen?": "audio/sample/sv-rent-004.mp3",
    "Ich habe einen Besichtigungstermin.": "audio/sample/sv-rent-005.mp3",
    "Kann ich einen Termin für morgen machen?": "audio/sample/sv-salon-003.mp3",
    "Gibt es Wartezeit ohne Termin?": "audio/sample/sv-salon-004.mp3",
    "Wie lange dauert es ohne Termin?": "audio/sample/sv-salon-005.mp3",
    "Wann fährt die nächste Fähre?": "audio/sample/sv-boat-003.mp3",
    "Wie oft fährt die Fähre?": "audio/sample/sv-boat-004.mp3",
    "Fährt diese Fähre nach Helgoland?": "audio/sample/sv-boat-005.mp3",
    "Kann man den Glockenturm besichtigen?": "audio/sample/sv-temple-003.mp3",
    "Gibt es eine Führung durch die Kirche?": "audio/sample/sv-temple-004.mp3",
    "Wann beginnt die Führung?": "audio/sample/sv-temple-005.mp3",
    "Kann ich telefonisch bestellen?": "audio/sample/sv-delivery-003.mp3",
    "Kann ich das Gericht ohne Zwiebeln bekommen?": "audio/sample/sv-delivery-004.mp3",
    "Ich bestelle einmal die Nummer sieben.": "audio/sample/sv-delivery-005.mp3",
    "Bitte rufen Sie die Polizei!": "audio/sample/sv-accident-003.mp3",
    "Gibt es hier einen Arzt?": "audio/sample/sv-accident-004.mp3",
    "Ist jemand verletzt?": "audio/sample/sv-accident-005.mp3",
    "Wann haben Sie Termine frei?": "audio/sample/sv-paperwork-003.mp3",
    "Gibt es eine Warteschlange ohne Termin?": "audio/sample/sv-paperwork-004.mp3",
    "Wie lange dauert die Bearbeitung vor Ort?": "audio/sample/sv-paperwork-005.mp3",
    "Ich wünsche euch von Herzen Glück!": "audio/sample/sv-wedding-003.mp3",
    "Schön, dass ihr geheiratet habt!": "audio/sample/sv-wedding-004.mp3",
    "Ihr seht wunderbar aus!": "audio/sample/sv-wedding-005.mp3",
    "Guten Tag, ich brauche einen Termin für die Kontoeröffnung.": "audio/sample/sv-bank-001.mp3",
    "Ich möchte ein Girokonto eröffnen.": "audio/sample/sv-bank-002.mp3",
    "Welche Unterlagen brauche ich für ein Konto?": "audio/sample/sv-bank-003.mp3",
    "Ich habe meinen Pass und meine Meldebescheinigung dabei.": "audio/sample/sv-bank-004.mp3",
    "Wie hoch ist die monatliche Kontoführungsgebühr?": "audio/sample/sv-bank-005.mp3",
    "Ich möchte mein Kind für die Schule anmelden.": "audio/sample/sv-school-001.mp3",
    "Welche Unterlagen brauche ich für die Anmeldung?": "audio/sample/sv-school-002.mp3",
    "Wann ist der Anmeldetermin?": "audio/sample/sv-school-003.mp3",
    "Ist noch ein Platz in der ersten Klasse frei?": "audio/sample/sv-school-004.mp3",
    "Wie viele Kinder sind in der Klasse?": "audio/sample/sv-school-005.mp3",
    "Ich interessiere mich für eine Mitgliedschaft.": "audio/sample/sv-gym-001.mp3",
    "Was kostet die Mitgliedschaft im Monat?": "audio/sample/sv-gym-002.mp3",
    "Gibt es eine Aufnahmegebühr?": "audio/sample/sv-gym-003.mp3",
    "Wie lange läuft der Vertrag?": "audio/sample/sv-gym-004.mp3",
    "Kann ich monatlich kündigen?": "audio/sample/sv-gym-005.mp3",
    "Ich möchte voll tanken, bitte.": "audio/sample/sv-car-001.mp3",
    "Machen Sie bitte Super, bleifrei.": "audio/sample/sv-car-002.mp3",
    "Wo ist die Zapfsäule Nummer vier?": "audio/sample/sv-car-003.mp3",
    "Ich zahle an der Kasse.": "audio/sample/sv-car-004.mp3",
    "Kann ich an der Kasse mit Karte zahlen?": "audio/sample/sv-car-005.mp3",
    "Guten Tag, kann ich Ihnen helfen?": "audio/sample/sv-police-001.mp3",
    "Hier sind mein Pass und mein Führerschein.": "audio/sample/sv-police-002.mp3",
    "Ich habe alle Papiere im Handschuhfach.": "audio/sample/sv-police-003.mp3",
    "Warum halten Sie mich an?": "audio/sample/sv-police-004.mp3",
    "Habe ich etwas falsch gemacht?": "audio/sample/sv-police-005.mp3",
    "Guten Morgen, ich bin neu hier.": "audio/sample/sv-office-001.mp3",
    "Ich habe heute meinen ersten Arbeitstag.": "audio/sample/sv-office-002.mp3",
    "Können Sie mir den Arbeitsplatz zeigen?": "audio/sample/sv-office-003.mp3",
    "Wo finde ich die Küche?": "audio/sample/sv-office-004.mp3",
    "Wo ist der Drucker?": "audio/sample/sv-office-005.mp3",
    "Ich brauche einen Termin für meinen Hund.": "audio/sample/sv-vet-001.mp3",
    "Haben Sie heute noch einen Termin?": "audio/sample/sv-vet-002.mp3",
    "Mein Hund frisst seit gestern nichts.": "audio/sample/sv-vet-003.mp3",
    "Er trinkt sehr viel Wasser.": "audio/sample/sv-vet-004.mp3",
    "Das ist sehr lecker.": "audio/sample/pt-b-05-ex1.mp3",
    "Das ist zu teuer.": "audio/sample/pt-b-05-ex2.mp3",
    "Hier ist Ihr Kaffee.": "audio/sample/pt-b-06-ex1.mp3",
    "Hier ist das Problem.": "audio/sample/pt-b-06-ex2.mp3",
    "Ich habe einen Hund.": "audio/sample/pt-b-07-ex1.mp3",
    "Ich habe zwei Tickets.": "audio/sample/pt-b-07-ex2.mp3",
    "Ich habe zwei Brüder.": "audio/sample/pt-b-08-ex1.mp3",
    "Ich habe viele Fragen.": "audio/sample/pt-b-08-ex2.mp3",
    "Ich habe kein Kleingeld.": "audio/sample/pt-b-09-ex1.mp3",
    "Ich habe keine Ahnung.": "audio/sample/pt-b-09-ex2.mp3",
    "Es gibt einen Supermarkt hier.": "audio/sample/pt-b-10-ex1.mp3",
    "Es gibt viel zu sehen.": "audio/sample/pt-b-10-ex2.mp3",
    "Es gibt kein Brot mehr.": "audio/sample/pt-b-11-ex1.mp3",
    "Es gibt kein Problem.": "audio/sample/pt-b-11-ex2.mp3",
    "Ich will einen Kaffee.": "audio/sample/pt-b-12-ex1.mp3",
    "Ich will nach Hause.": "audio/sample/pt-b-12-ex2.mp3",
    "Ich möchte ein Brötchen.": "audio/sample/pt-b-13-ex1.mp3",
    "Ich möchte reservieren.": "audio/sample/pt-b-13-ex2.mp3",
    "Kann ich helfen?": "audio/sample/pt-b-14-ex1.mp3",
    "Kann ich hier parken?": "audio/sample/pt-b-14-ex2.mp3",
    "Kannst du mir helfen?": "audio/sample/pt-b-15-ex1.mp3",
    "Kannst du das wiederholen?": "audio/sample/pt-b-15-ex2.mp3",
    "Ich muss gehen.": "audio/sample/pt-b-16-ex1.mp3",
    "Ich muss noch arbeiten.": "audio/sample/pt-b-16-ex2.mp3",
    "Ich mag Schokolade.": "audio/sample/pt-b-17-ex1.mp3",
    "Ich mag schwimmen.": "audio/sample/pt-b-17-ex2.mp3",
    "Ich mag Fisch nicht.": "audio/sample/pt-b-18-ex1.mp3",
    "Ich mag Warten nicht.": "audio/sample/pt-b-18-ex2.mp3",
    "Ich liebe meinen Job.": "audio/sample/pt-b-19-ex1.mp3",
    "Ich liebe es, zu kochen.": "audio/sample/pt-b-19-ex2.mp3",
    "Ich hasse Montage.": "audio/sample/pt-b-20-ex1.mp3",
    "Ich hasse es zu warten.": "audio/sample/pt-b-20-ex2.mp3",
    "Ich spreche Deutsch.": "audio/sample/pt-b-21-ex1.mp3",
    "Ich spreche ein bisschen Koreanisch.": "audio/sample/pt-b-21-ex2.mp3",
    "Ich hätte gern einen Kaffee.": "audio/sample/pt-t-05-ex1.mp3",
    "Ich hätte gern zwei Brezeln.": "audio/sample/pt-t-05-ex2.mp3",
    "Ich nehme die Suppe.": "audio/sample/pt-t-06-ex1.mp3",
    "Ich nehme ein Bier vom Fass.": "audio/sample/pt-t-06-ex2.mp3",
    "Was kostet das Ticket nach München?": "audio/sample/pt-t-07-ex1.mp3",
    "Was kostet ein Kaffee?": "audio/sample/pt-t-07-ex2.mp3",
    "Was empfehlen Sie?": "audio/sample/pt-t-08-ex1.mp3",
    "Was empfehlen Sie zum Frühstück?": "audio/sample/pt-t-08-ex2.mp3",
    "Für wie viele Personen?": "audio/sample/pt-t-09-ex1.mp3",
    "Für wie viele Personen ist die Reservierung?": "audio/sample/pt-t-09-ex2.mp3",
    "Ich habe reserviert.": "audio/sample/pt-t-10-ex1.mp3",
    "Ich habe auf den Namen Park reserviert.": "audio/sample/pt-t-10-ex2.mp3",
    "Ein Tisch für zwei Personen, bitte.": "audio/sample/pt-t-11-ex1.mp3",
    "Ein Tisch für vier Personen, bitte.": "audio/sample/pt-t-11-ex2.mp3",
    "Die Rechnung, bitte.": "audio/sample/pt-t-12-ex1.mp3",
    "Die Rechnung, bitte — getrennt.": "audio/sample/pt-t-12-ex2.mp3",
    "Mit Karte, bitte.": "audio/sample/pt-t-13-ex1.mp3",
    "Mit Karte, bitte — ich habe kein Bargeld.": "audio/sample/pt-t-13-ex2.mp3",
    "Bar, bitte.": "audio/sample/pt-t-14-ex1.mp3",
    "Bar, bitte — ich habe es passend.": "audio/sample/pt-t-14-ex2.mp3",
    "Ist die Kurtaxe inklusive?": "audio/sample/pt-t-15-ex2.mp3",
    "Wo ist die Toilette, bitte?": "audio/sample/pt-t-16-ex1.mp3",
    "Wo ist die Toilette im Erdgeschoss?": "audio/sample/pt-t-16-ex2.mp3",
    "Ich bin Kim und habe eine Reservierung.": "audio/sample/pt-t-17-ex1.mp3",
    "Ich bin Herr Park und habe eine Reservierung.": "audio/sample/pt-t-17-ex2.mp3",
    "Wann ist der Check-in?": "audio/sample/pt-t-18-ex1.mp3",
    "Wann ist der Check-in am Sonntag?": "audio/sample/pt-t-18-ex2.mp3",
    "Wann ist der Check-out spätestens?": "audio/sample/pt-t-19-ex2.mp3",
    "Ich möchte einchecken, bitte.": "audio/sample/pt-t-20-ex2.mp3",
    "Ich möchte auschecken.": "audio/sample/pt-t-21-ex1.mp3",
    "Ich möchte auschecken und die Rechnung bekommen.": "audio/sample/pt-t-21-ex2.mp3",
    "Ich bedanke mich für Ihr Verständnis.": "audio/sample/pt-p-05-ex1.mp3",
    "Ich bedanke mich für Ihre Geduld.": "audio/sample/pt-p-05-ex2.mp3",
    "Ich entschuldige mich für die Verspätung.": "audio/sample/pt-p-06-ex1.mp3",
    "Ich entschuldige mich für das Missverständnis.": "audio/sample/pt-p-06-ex2.mp3",
    "Es tut mir leid, dass das passiert ist.": "audio/sample/pt-p-07-ex1.mp3",
    "Es tut mir leid, dass ich Ihnen nicht helfen konnte.": "audio/sample/pt-p-07-ex2.mp3",
    "Darf ich Ihnen behilflich sein?": "audio/sample/pt-p-08-ex1.mp3",
    "Darf ich Ihnen beim Tragen behilflich sein?": "audio/sample/pt-p-08-ex2.mp3",
    "Kann ich Ihnen helfen?": "audio/sample/pt-p-09-ex1.mp3",
    "Kann ich Ihnen etwas bringen?": "audio/sample/pt-p-09-ex2.mp3",
    "Ich hätte eine Frage zu dem Vertrag.": "audio/sample/pt-p-10-ex1.mp3",
    "Ich hätte eine Frage zu der Rechnung.": "audio/sample/pt-p-10-ex2.mp3",
    "Hätten Sie einen Moment Zeit?": "audio/sample/pt-p-11-ex1.mp3",
    "Hätten Sie eine Minute für mich?": "audio/sample/pt-p-11-ex2.mp3",
    "Würde es Ihnen passen, wenn wir uns morgen treffen?": "audio/sample/pt-p-12-ex1.mp3",
    "Würde es Ihnen passen, wenn ich später komme?": "audio/sample/pt-p-12-ex2.mp3",
    "Wäre es möglich, den Termin zu verschieben?": "audio/sample/pt-p-13-ex1.mp3",
    "Wäre es möglich, mir das schriftlich zu geben?": "audio/sample/pt-p-13-ex2.mp3",
    "Ich wäre Ihnen dankbar, wenn Sie mir Bescheid geben.": "audio/sample/pt-p-14-ex1.mp3",
    "Ich wäre Ihnen dankbar, wenn Sie das prüfen könnten.": "audio/sample/pt-p-14-ex2.mp3",
    "Wir freuen uns auf die Zusammenarbeit.": "audio/sample/pt-p-15-ex1.mp3",
    "Wir freuen uns auf Ihren Besuch.": "audio/sample/pt-p-15-ex2.mp3",
    "Mit freundlichen Grüßen": "audio/sample/pt-p-16-ex1.mp3",
    "Mit freundlichen Grüßen, Kim Park": "audio/sample/pt-p-16-ex2.mp3",
    "Sehr geehrte Damen und Herren,": "audio/sample/pt-p-17-ex1.mp3",
    "Sehr geehrte Damen und Herren, ich habe eine Frage.": "audio/sample/pt-p-17-ex2.mp3",
    "Sehr geehrter Herr Müller,": "audio/sample/pt-p-18-ex1.mp3",
    "Sehr geehrter Herr Schmidt, ich schreibe wegen des Termins.": "audio/sample/pt-p-18-ex2.mp3",
    "Sehr geehrte Frau Müller,": "audio/sample/pt-p-19-ex1.mp3",
    "Sehr geehrte Frau Weber, vielen Dank für Ihre Nachricht.": "audio/sample/pt-p-19-ex2.mp3",
    "Ich wende mich an Sie, weil ich eine Frage habe.": "audio/sample/pt-p-20-ex1.mp3",
    "Ich wende mich an Sie, weil ich Hilfe brauche.": "audio/sample/pt-p-20-ex2.mp3",
    "Ich beziehe mich auf Ihre E-Mail.": "audio/sample/pt-p-21-ex1.mp3",
    "Ich beziehe mich auf unser Gespräch von gestern.": "audio/sample/pt-p-21-ex2.mp3",
    "Sprichst du Englisch?": "audio/sample/pt-b-22-ex1.mp3"
  };
  var sampleAudio = { el: null, token: 0, playing: null, last: null };
  /* ═══════════════ ☁️ Backblaze B2 PRO MP3 index (german/audio/b2/<id>.mp3 · 8,720 clips · 2026-12-31 · de-DE-KatjaNeural · edge-tts)
     1호기 500: Survival 250 (29 situations round-robin · sv-airport-07 … sv-paperwork-014)
       + Patterns 250 (125 patterns: beginner pt-b-23 … pt-b-54 · travel pt-t-23 … pt-t-62 · polite pt-p-22 … pt-p-53 · daily pt-d-1 … pt-d-31).
     2호기 1,000: Survival 500 (next PRO round-robin of all 29 situations: sv-airport-16 … sv-shopping-036)
       + Patterns 500 (250 patterns: beginner pt-b-55 … pt-b-118 · travel pt-t-63 … pt-t-137 · polite pt-p-54 … pt-p-115 · daily pt-d-32 … pt-d-93).
     5호기 1,000: Survival 500 (next PRO round-robin of all 29 situations: sv-airport-035 … sv-shopping-057)
       + Patterns 500 (250 patterns: beginner pt-b-119 … pt-b-181 · travel pt-t-138 … pt-t-200 · polite pt-p-116 … pt-p-177 · daily pt-d-94 … pt-d-155).
     6호기 1,000: Survival 500 (next PRO round-robin of all 29 situations: sv-airport-053 … sv-shopping-077)
       + Patterns 500 (250 patterns: beginner pt-b-182 … pt-b-244 · travel pt-t-201 … pt-t-263 · polite pt-p-178 … pt-p-240 · daily pt-d-156 … pt-d-217).
     7호기 1,000: Survival 500 (next PRO round-robin of all 29 situations: sv-airport-071 … sv-shopping-095)
       + Patterns 500 (250 patterns: beginner pt-b-245 … pt-b-307 · travel pt-t-264 … pt-t-326 · polite pt-p-241 … pt-p-302 · daily pt-d-218 … pt-d-279).
     8호기 1,000: Survival 500 (next PRO round-robin of all 29 situations: sv-airport-090 … sv-hospital-103)
       + Patterns 500 (250 patterns: beginner pt-b-308 … pt-b-370 · travel pt-t-327 … pt-t-391 · polite pt-p-303 … pt-p-364 · daily pt-d-280 … pt-d-341).
     9호기 1,000: Survival 70 (ALL remaining PRO cards — Survival PRO 100% complete: sv-airport-108 … sv-hotel-115)
       + Patterns 930 (465 patterns: beginner pt-b-371 … pt-b-487 · travel pt-t-392 … pt-t-524 · polite pt-p-365 … pt-p-480 · daily pt-d-342 … pt-d-457).
     10호기 1,000: Survival 0 (Survival PRO already 100% since 9호기) + Patterns 1,000 (500 patterns × 2 examples — Patterns PRO only):
       beginner pt-b-488 … pt-b-612 · travel pt-t-525 … pt-t-649 · polite pt-p-481 … pt-p-605 · daily pt-d-458 … pt-d-582.
     11호기 1,000: Survival 0 + Patterns 1,000 (500 patterns × 2 examples — Patterns PRO only):
       beginner pt-b-613 … pt-b-738 · travel pt-t-650 … pt-t-775 · polite pt-p-606 … pt-p-730 · daily pt-d-583 … pt-d-707.
     Streamed from the public Backblaze B2 bucket `malpop-audio`:
     https://f004.backblazeb2.com/file/malpop-audio/german/audio/b2/<id>.mp3 (CORS + Range enabled · audio/mpeg).
     Playback order: repo-local audio/sample/*.mp3 (SAMPLE_AUDIO_MAP · 378 clips) FIRST → B2 stream (this map · 7,720 clips) → smart de-DE TTS.
     Mirror of audio/b2_map.json (7,720 keys). ═══════════════
     +70 Rizz extension clips (2026-12-30 · rz-cute-11 … rz2-146 · same site voice · edge-tts · B2 malpop-audio/<prefix>audio/b2/).
     4호기 150: 🌡️ Vibe +150 (data-vibe-2.js vb-family-01 … vb-online-05 — 10 new categories × 5 sets · casual/polite/formal · 10 SAMPLE / 40 PRO sets · all lines · same site voice · edge-tts). ═══════════════ */
  var B2_AUDIO_BASE = 'https://f004.backblazeb2.com/file/malpop-audio/german/';
  var B2_AUDIO_DIR = 'audio/b2/';
  var B2_AUDIO_MAP = {
    "Wie viel Gepäck darf ich mitnehmen?": "sv-airport-07",
    "Hier ist meine Hoteladresse.": "sv-immigration-07",
    "Wie ist der WLAN-Code?": "sv-hotel-07",
    "Ich bin Vegetarier.": "sv-restaurant-07",
    "Muss ich umsteigen?": "sv-transport-07",
    "Hier, bitte.": "sv-cafe-07",
    "Das ist zu klein.": "sv-shopping-07",
    "Ich habe Kopfschmerzen.": "sv-hospital-07",
    "Mein Handy wurde gestohlen.": "sv-emergency-07",
    "Ist der Tisch am Fenster reserviert?": "sv-nightlife-006",
    "Wie viele Briefmarken brauche ich dafür?": "sv-post-006",
    "Ist die Wohnung möbliert?": "sv-rent-006",
    "Ich habe einen Termin um drei Uhr.": "sv-salon-006",
    "Wie lange dauert die Überfahrt?": "sv-boat-006",
    "Wie lange dauert die Führung?": "sv-temple-006",
    "Gibt es eine vegetarische Option?": "sv-delivery-006",
    "Ich bin unverletzt.": "sv-accident-006",
    "Hier ist meine Terminbestätigung.": "sv-paperwork-006",
    "Das Brautkleid ist wunderschön.": "sv-wedding-006",
    "Ist das Konto online kostenfrei?": "sv-bank-006",
    "Wer ist die Klassenlehrerin?": "sv-school-006",
    "Gibt es eine Probezeit?": "sv-gym-006",
    "Die Zapfsäule gibt kein Benzin.": "sv-car-006",
    "Ich glaube, ich bin nicht zu schnell gefahren.": "sv-police-006",
    "Wie funktioniert der Kopierer?": "sv-office-006",
    "Mein Hund humpelt vorne rechts.": "sv-vet-006",
    "Kann ich die Lieferadresse korrigieren?": "sv-online-006",
    "Was kostet der Parkplatz am Strand?": "sv-beach-006",
    "Was kostet der Stellplatz pro Nacht?": "sv-camping-006",
    "Dieser Koffer ist Handgepäck.": "sv-airport-08",
    "Ich besuche Freunde.": "sv-immigration-08",
    "Wo ist der Aufzug?": "sv-hotel-08",
    "Ich esse kein Fleisch.": "sv-restaurant-08",
    "Wo muss ich umsteigen?": "sv-transport-08",
    "Noch einen Kaffee, bitte.": "sv-cafe-08",
    "Das ist zu groß.": "sv-shopping-08",
    "Ich habe Bauchschmerzen.": "sv-hospital-08",
    "Meine Tasche ist weg.": "sv-emergency-08",
    "Kann man draußen sitzen?": "sv-nightlife-007",
    "Haben Sie Briefmarken für Postkarten?": "sv-post-007",
    "Wie viele Zimmer hat die Wohnung?": "sv-rent-007",
    "Ich heiße Park und habe einen Termin.": "sv-salon-007",
    "Was kostet eine Überfahrt nach Wangerooge?": "sv-boat-007",
    "Was kostet der Eintritt?": "sv-temple-007",
    "Ist das Gericht scharf?": "sv-delivery-007",
    "Er hat sich am Bein verletzt.": "sv-accident-007",
    "Ich möchte mich ummelden.": "sv-paperwork-007",
    "Du strahlst ja richtig!": "sv-wedding-007",
    "Ich möchte bitte Geld abheben.": "sv-bank-007",
    "Ich möchte die Klassenlehrerin sprechen.": "sv-school-007",
    "Kann ich eine Woche kostenfrei testen?": "sv-gym-007",
    "Der Automat nimmt meinen Schein nicht.": "sv-car-007",
    "Die Geschwindigkeit war ausgeschildert.": "sv-police-007",
    "Wo liegt das Büromaterial?": "sv-office-007",
    "Die Pfote ist geschwollen.": "sv-vet-007",
    "Die Hausnummer ist falsch eingetragen.": "sv-online-007",
    "Gibt es einen Hundestrand in der Nähe?": "sv-beach-007",
    "Ist Strom im Preis enthalten?": "sv-camping-007",
    "Ich habe nur ein Handgepäckstück.": "sv-airport-09",
    "Dies ist meine erste Reise nach Deutschland.": "sv-immigration-09",
    "Haben Sie ein ruhiges Zimmer?": "sv-hotel-09",
    "Ich bin allergisch gegen Nüsse.": "sv-restaurant-09",
    "Wie lange dauert die Fahrt?": "sv-transport-09",
    "Mit Zucker, bitte.": "sv-cafe-09",
    "Haben Sie eine Nummer größer?": "sv-shopping-09",
    "Es tut hier weh.": "sv-hospital-09",
    "Mein Pass ist verschwunden.": "sv-emergency-09",
    "Gibt es eine Kleiderordnung?": "sv-nightlife-008",
    "Ich brauche bitte drei Briefmarken.": "sv-post-008",
    "Wie groß ist die Wohnung in Quadratmetern?": "sv-rent-008",
    "Wie lange dauert der Haarschnitt?": "sv-salon-008",
    "Gibt es eine Hin- und Rückfahrkarte?": "sv-boat-008",
    "Gibt es eine Ermäßigung für Senioren?": "sv-temple-008",
    "Ist das ohne Gluten?": "sv-delivery-008",
    "Die Wunde blutet und lässt sich kaum stoppen.": "sv-accident-008",
    "Ich möchte mich anmelden.": "sv-paperwork-008",
    "Was für eine schöne Feier!": "sv-wedding-008",
    "Der Automat nimmt meine Karte nicht.": "sv-bank-008",
    "Wann sind die Sprechzeiten?": "sv-school-008",
    "Zeigen Sie mir bitte die Geräte.": "sv-gym-008",
    "Ich brauche Öl für den Motor.": "sv-car-008",
    "Ich habe das Schild nicht gesehen.": "sv-police-008",
    "Ich brauche einen neuen Stift.": "sv-office-008",
    "Er jammert, wenn ich anfasse.": "sv-vet-008",
    "Ich möchte eine größere Menge bestellen.": "sv-online-008",
    "Darf man hier schwimmen?": "sv-beach-008",
    "Brauchen Sie ein Verlängerungskabel?": "sv-camping-008",
    "Wo ist die Sicherheitskontrolle?": "sv-airport-10",
    "Das ist mein Rückflugticket.": "sv-immigration-10",
    "Hat das Zimmer einen Balkon?": "sv-hotel-10",
    "Ist da Schweinefleisch drin?": "sv-restaurant-10",
    "Hat der Zug Verspätung?": "sv-transport-10",
    "Ohne Zucker, bitte.": "sv-cafe-10",
    "Ich schaue mich nur um.": "sv-shopping-10",
    "Ich habe seit gestern Schmerzen.": "sv-hospital-10",
    "Ich habe mich verlaufen.": "sv-emergency-10",
    "Muss man hier Eintritt zahlen?": "sv-nightlife-009",
    "Kann ich den Brief hier aufgeben?": "sv-post-009",
    "In welchem Stock liegt die Wohnung?": "sv-rent-009",
    "Was kostet ein Haarschnitt?": "sv-salon-009",
    "Eine Rückfahrkarte, bitte.": "sv-boat-009",
    "Ist der Eintritt für Kinder umsonst?": "sv-temple-009",
    "Haben Sie auch Kindergerichte?": "sv-delivery-009",
    "Bitte tupfen Sie auf die Wunde.": "sv-accident-009",
    "Welche Unterlagen brauche ich dafür?": "sv-paperwork-009",
    "Wo sitze ich bei der Feier?": "sv-wedding-009",
    "Der Automat zeigt eine Fehlermeldung.": "sv-bank-009",
    "Können wir einen Termin vereinbaren?": "sv-school-009",
    "Wann ist der ruhigste Zeitpunkt zum Trainieren?": "sv-gym-009",
    "Können Sie den Ölstand prüfen?": "sv-car-009",
    "Es war dunkel und es hat geregnet.": "sv-police-009",
    "Wie ist das Passwort für das WLAN?": "sv-office-009",
    "Sie hat sich übergeben.": "sv-vet-009",
    "Gibt es einen Mengenrabatt?": "sv-online-009",
    "Wie ist die Strömung heute?": "sv-beach-009",
    "Wo ist der Stromanschluss?": "sv-camping-009",
    "Muss ich die Schuhe ausziehen?": "sv-airport-11",
    "Ich habe eine Reiseversicherung.": "sv-immigration-11",
    "Die Klimaanlage funktioniert nicht.": "sv-hotel-11",
    "Ist das vegetarisch?": "sv-restaurant-11",
    "Ist das der Zug nach Köln?": "sv-transport-11",
    "Eine Brezel, bitte.": "sv-cafe-11",
    "Ich nehme das.": "sv-shopping-11",
    "Ich bin allergisch gegen Penicillin.": "sv-hospital-11",
    "Wo ist die Polizeistation?": "sv-emergency-11",
    "Wie hoch ist der Eintritt heute?": "sv-nightlife-010",
    "Wo ist der Briefkasten?": "sv-post-010",
    "Fährt ein Aufzug bis in den dritten Stock?": "sv-rent-010",
    "Ist Waschen inklusive?": "sv-salon-010",
    "Nur die Hinfahrt, bitte.": "sv-boat-010",
    "Brauche ich eine Kopfbedeckung?": "sv-temple-010",
    "Was ist das Tagesangebot?": "sv-delivery-010",
    "Drücken Sie fest auf die Wunde.": "sv-accident-010",
    "Hier ist mein Mietvertrag.": "sv-paperwork-010",
    "Wo finde ich meinen Platz?": "sv-wedding-010",
    "Meine Karte ist im Automaten stecken geblieben.": "sv-bank-010",
    "Mein Kind ist heute krank.": "sv-school-010",
    "Wie voll ist es abends?": "sv-gym-010",
    "Der Reifendruck ist zu niedrig.": "sv-car-010",
    "Ich bin zum ersten Mal in dieser Stadt.": "sv-police-010",
    "Kann ich mich mit dem Gastnetz verbinden?": "sv-office-010",
    "Das Erbrochene war gelblich.": "sv-vet-010",
    "Der Rabattcode funktioniert nicht.": "sv-online-010",
    "Gibt es Quallen im Wasser?": "sv-beach-010",
    "Wie viel Strom dürfen wir nutzen?": "sv-camping-010",
    "Ich habe einen Laptop in der Tasche.": "sv-airport-12",
    "Ich habe nichts zu verzollen.": "sv-immigration-12",
    "Die Heizung ist zu schwach.": "sv-hotel-12",
    "Das bitte ohne Zwiebeln.": "sv-restaurant-12",
    "Ist dieser Platz frei?": "sv-transport-12",
    "Ein Weißbier, bitte.": "sv-cafe-12",
    "Wo ist die Kasse?": "sv-shopping-12",
    "Ich nehme dieses Medikament.": "sv-hospital-12",
    "Ich möchte eine Anzeige machen.": "sv-emergency-12",
    "Darf ich bitte Ihren Ausweis sehen?": "sv-nightlife-011",
    "Wann wird der Briefkasten geleert?": "sv-post-011",
    "Ist die Wohnung hell?": "sv-rent-011",
    "Bitte nur schneiden, nicht föhnen.": "sv-salon-011",
    "Gibt es eine Ermäßigung für Kinder?": "sv-boat-011",
    "Muss ich die Schultern bedecken?": "sv-temple-011",
    "Wann kommt das Essen ungefähr?": "sv-delivery-011",
    "Ich rufe die 112 an.": "sv-accident-011",
    "Hier ist die Wohnungsgeberbestätigung.": "sv-paperwork-011",
    "Können Sie mir meinen Tisch zeigen?": "sv-wedding-011",
    "Ich habe meine Geheimzahl vergessen.": "sv-bank-011",
    "Mein Sohn hat Fieber und bleibt zu Hause.": "sv-school-011",
    "Gibt es einen Trainingsplan für Anfänger?": "sv-gym-011",
    "Wo ist der Luftdruckautomat?": "sv-car-011",
    "Ich fahre seit zwanzig Jahren unfallfrei.": "sv-police-011",
    "Wie komme ich in das System?": "sv-office-011",
    "Mein Hund hat Durchfall.": "sv-vet-011",
    "Ist der Artikel noch lieferbar?": "sv-online-011",
    "Ist heute Flut oder Ebbe?": "sv-beach-011",
    "Wo ist die Wasserstelle?": "sv-camping-011",
    "Wo ist das Gate?": "sv-airport-13",
    "Ich habe nur Geschenke dabei.": "sv-immigration-13",
    "Die Dusche läuft nicht ab.": "sv-hotel-13",
    "Ich nehme das Schnitzel.": "sv-restaurant-13",
    "Entschuldigung, das ist mein Platz.": "sv-transport-13",
    "Eine Maß, bitte.": "sv-cafe-13",
    "Kann ich mit Karte bezahlen?": "sv-shopping-13",
    "Hier ist meine Versicherungskarte.": "sv-hospital-13",
    "Können Sie mir helfen?": "sv-emergency-13",
    "Was kostet ein Bier vom Fass?": "sv-nightlife-012",
    "Ich möchte ein Paket versenden.": "sv-post-012",
    "Wie hoch ist die Miete?": "sv-rent-012",
    "Ich möchte die Haare waschen lassen.": "sv-salon-012",
    "Fahren Kinder unter sechs umsonst?": "sv-boat-012",
    "Muss man hier barfuß gehen?": "sv-temple-012",
    "Wie lange ist die Wartezeit am Telefon?": "sv-delivery-012",
    "Die Adresse ist Hauptstraße 15.": "sv-accident-012",
    "Hier ist mein Aufenthaltstitel.": "sv-paperwork-012",
    "Der Platz ist mit meinem Namen beschriftet.": "sv-wedding-012",
    "Wie kann ich meine Geheimzahl ändern?": "sv-bank-012",
    "Bitte entschuldigen Sie die Abwesenheit.": "sv-school-012",
    "Kann mir jemand den Plan erklären?": "sv-gym-012",
    "Können Sie die Reifen aufpumpen?": "sv-car-012",
    "Kann ich das Bußgeld sofort bezahlen?": "sv-police-012",
    "Ich habe noch keinen Zugang zur Software.": "sv-office-012",
    "Seit wann ist das so, fragen Sie?": "sv-vet-012",
    "Wann kommt der Artikel wieder?": "sv-online-012",
    "Wann ist der Wasserstand am höchsten?": "sv-beach-012",
    "Kann ich Wasser für den Kocher holen?": "sv-camping-012",
    "Hat sich das Gate geändert?": "sv-airport-14",
    "Das ist für den eigenen Gebrauch.": "sv-immigration-14",
    "Das Licht im Bad ist kaputt.": "sv-hotel-14",
    "Ich nehme die Suppe als Vorspeise.": "sv-restaurant-14",
    "Wo ist die erste Klasse?": "sv-transport-14",
    "Ein Radler, bitte.": "sv-cafe-14",
    "Bekomme ich eine Quittung?": "sv-shopping-14",
    "Ich habe eine Reisekrankenversicherung.": "sv-hospital-14",
    "Kann ich mit jemandem sprechen, der Englisch spricht?": "sv-emergency-14",
    "Was empfehlen Sie von den Cocktails?": "sv-nightlife-013",
    "Wie schwer darf das Paket sein?": "sv-post-013",
    "Sind die Nebenkosten in der Miete enthalten?": "sv-rent-013",
    "Welches Shampoo passt zu meinen Haaren?": "sv-salon-013",
    "Gibt es einen Familienrabatt?": "sv-boat-013",
    "Darf ich hier Fotos machen?": "sv-temple-013",
    "Liefern Sie auch in die Goethestraße?": "sv-delivery-013",
    "Wir sind vor der Bäckerei am Markt.": "sv-accident-013",
    "Mein Reisepass liegt bei den Unterlagen.": "sv-paperwork-013",
    "Wer sitzt an meinem Tisch?": "sv-wedding-013",
    "Ich möchte eine neue Karte beantragen.": "sv-bank-013",
    "Muss ich eine Entschuldigung schreiben?": "sv-school-013",
    "Ich hatte lange keinen Sport gemacht.": "sv-gym-013",
    "Ich brauche Winterreifen.": "sv-car-013",
    "Bekomme ich einen Beleg?": "sv-police-013",
    "Können Sie mir einen Zugang einrichten?": "sv-office-013",
    "Es hat vor zwei Tagen angefangen.": "sv-vet-013",
    "Das Bild zeigt eine andere Farbe.": "sv-online-013",
    "Wie sicher ist das Wasser für Kinder?": "sv-beach-013",
    "Ist das Wasser hier trinkbar?": "sv-camping-013",
    "Wann beginnt das Boarding?": "sv-airport-15",
    "Ich habe nur Kleidung und ein Handy.": "sv-immigration-15",
    "Könnten Sie mir ein Handtuch bringen?": "sv-hotel-15",
    "Was gibt es zu trinken?": "sv-restaurant-15",
    "Kann ich das Ticket im Zug kaufen?": "sv-transport-15",
    "Was ist hier die Spezialität?": "sv-cafe-15",
    "Ist das im Angebot?": "sv-shopping-15",
    "Brauche ich ein Rezept?": "sv-hospital-15",
    "Ich bin allein hier.": "sv-emergency-15",
    "Haben Sie alkoholfreie Getränke?": "sv-nightlife-014",
    "Wie groß darf das Paket höchstens sein?": "sv-post-014",
    "Wie hoch sind die Nebenkosten?": "sv-rent-014",
    "Meine Kopfhaut ist empfindlich.": "sv-salon-014",
    "Fährt die Fähre auch am Sonntag?": "sv-boat-014",
    "Ist Blitzlicht erlaubt?": "sv-temple-014",
    "Gibt es eine Mindestbestellwert?": "sv-delivery-014",
    "Der Unfall ist auf der Kreuzung Passauer Straße.": "sv-accident-014",
    "Mein Pass ist abgelaufen.": "sv-paperwork-014",
    "Ich verstehe die Frage.": "pt-b-23-ex1",
    "Ich verstehe das sehr gut.": "pt-b-23-ex2",
    "Wie spät ist es?": "pt-t-23-ex1",
    "Wie spät ist es jetzt in Berlin?": "pt-t-23-ex2",
    "Anbei finden Sie den Vertrag.": "pt-p-22-ex1",
    "Anbei finden Sie die Rechnung.": "pt-p-22-ex2",
    "Ich muss heute beim Bürgeramt das Paket abgeben.": "pt-d-1-ex1",
    "Ich muss heute beim Bürgeramt die Rechnung abgeben.": "pt-d-1-ex2",
    "Ich verstehe nicht.": "pt-b-24-ex1",
    "Ich verstehe nicht, tut mir leid.": "pt-b-24-ex2",
    "Wann öffnet die Bäckerei?": "pt-t-24-ex1",
    "Wann öffnet das Museum?": "pt-t-24-ex2",
    "Bitte lassen Sie mich wissen, ob es passt.": "pt-p-23-ex1",
    "Bitte lassen Sie mich wissen, wann Sie Zeit haben.": "pt-p-23-ex2",
    "Ich muss heute bei der Bank die Schlüssel abgeben.": "pt-d-2-ex1",
    "Ich muss heute bei der Bank das Formular abgeben.": "pt-d-2-ex2",
    "Wie sagt man „danke“ auf Englisch?": "pt-b-25-ex1",
    "Wie sagt man dieses Wort auf Deutsch?": "pt-b-25-ex2",
    "Wann schließt der Supermarkt?": "pt-t-25-ex1",
    "Wann schließt die Apotheke?": "pt-t-25-ex2",
    "Wir bitten um Ihre Rückmeldung.": "pt-p-24-ex1",
    "Wir bitten um kurze Rückmeldung.": "pt-p-24-ex2",
    "Ich muss heute beim Finanzamt die Bestätigung abgeben.": "pt-d-3-ex1",
    "Ich muss heute beim Finanzamt die Karte abgeben.": "pt-d-3-ex2",
    "Was ist das?": "pt-b-26-ex1",
    "Was ist das für ein Tier?": "pt-b-26-ex2",
    "Ist das in der Nähe?": "pt-t-26-ex1",
    "Ist das in der Nähe vom Bahnhof?": "pt-t-26-ex2",
    "Ich würde mich freuen, wenn wir zusammenarbeiten.": "pt-p-25-ex1",
    "Ich würde mich freuen, wenn Sie mir antworten.": "pt-p-25-ex2",
    "Ich muss heute bei der Krankenkasse das Paket abgeben.": "pt-d-4-ex1",
    "Ich muss heute bei der Krankenkasse die Rechnung abgeben.": "pt-d-4-ex2",
    "Wer ist das?": "pt-b-27-ex1",
    "Wer ist das am Telefon?": "pt-b-27-ex2",
    "Wie weit ist es bis zum Dom?": "pt-t-27-ex1",
    "Wie weit ist es bis zur Altstadt?": "pt-t-27-ex2",
    "Vielen Dank im Voraus.": "pt-p-26-ex1",
    "Vielen Dank im Voraus für Ihre Mühe.": "pt-p-26-ex2",
    "Ich muss heute beim Vermieter die Schlüssel abgeben.": "pt-d-5-ex1",
    "Ich muss heute beim Vermieter das Formular abgeben.": "pt-d-5-ex2",
    "Wo ist der Bahnhof?": "pt-b-28-ex1",
    "Wo ist mein Ticket?": "pt-b-28-ex2",
    "Gehen Sie geradeaus.": "pt-t-28-ex1",
    "Gehen Sie nach links.": "pt-t-28-ex2",
    "Für Rückfragen stehe ich Ihnen gern zur Verfügung.": "pt-p-27-ex1",
    "Für Rückfragen stehe ich Ihnen gern jederzeit zur Verfügung.": "pt-p-27-ex2",
    "Ich muss morgen beim Bürgeramt die Bestätigung abgeben.": "pt-d-6-ex1",
    "Ich muss morgen beim Bürgeramt die Karte abgeben.": "pt-d-6-ex2",
    "Wo sind die Toiletten?": "pt-b-29-ex1",
    "Wo sind meine Schlüssel?": "pt-b-29-ex2",
    "Nehmen Sie die U-Bahn.": "pt-t-29-ex1",
    "Nehmen Sie den Bus Nummer fünf.": "pt-t-29-ex2",
    "Ich melde mich bei Ihnen.": "pt-p-28-ex1",
    "Ich melde mich bei Ihnen, sobald ich mehr weiß.": "pt-p-28-ex2",
    "Ich muss morgen bei der Bank das Paket abgeben.": "pt-d-7-ex1",
    "Ich muss morgen bei der Bank die Rechnung abgeben.": "pt-d-7-ex2",
    "Wann fährt der Zug?": "pt-b-30-ex1",
    "Wann kommst du?": "pt-b-30-ex2",
    "Sie müssen in Köln umsteigen.": "pt-t-30-ex1",
    "Sie müssen hier zurückfahren.": "pt-t-30-ex2",
    "Ich rufe Sie morgen zurück.": "pt-p-29-ex1",
    "Ich rufe Sie morgen Nachmittag zurück.": "pt-p-29-ex2",
    "Ich muss morgen beim Finanzamt die Schlüssel abgeben.": "pt-d-8-ex1",
    "Ich muss morgen beim Finanzamt das Formular abgeben.": "pt-d-8-ex2",
    "Warum bist du traurig?": "pt-b-31-ex1",
    "Warum ist das Geschäft zu?": "pt-b-31-ex2",
    "Ich steige in Frankfurt um.": "pt-t-31-ex1",
    "Ich steige am Hauptbahnhof um.": "pt-t-31-ex2",
    "Hätten Sie Zeit am Dienstag?": "pt-p-31-ex1",
    "Hätten Sie Zeit am Anfang der Woche?": "pt-p-31-ex2",
    "Ich muss morgen bei der Krankenkasse die Bestätigung abgeben.": "pt-d-9-ex1",
    "Ich muss morgen bei der Krankenkasse die Karte abgeben.": "pt-d-9-ex2",
    "Wie geht es dir?": "pt-b-32-ex1",
    "Wie komme ich zum Dom?": "pt-b-32-ex2",
    "Wann fährt der nächste Zug?": "pt-t-33-ex1",
    "Wann fährt der nächste Bus zum Schloss?": "pt-t-33-ex2",
    "Würde Ihnen Montag um zehn passen?": "pt-p-32-ex1",
    "Würde Ihnen der Vormittag passen?": "pt-p-32-ex2",
    "Ich muss morgen beim Vermieter das Paket abgeben.": "pt-d-10-ex1",
    "Ich muss morgen beim Vermieter die Rechnung abgeben.": "pt-d-10-ex2",
    "Wie viel kostet das?": "pt-b-33-ex1",
    "Wie viel Uhr ist es?": "pt-b-33-ex2",
    "Wann kommt der nächste Zug?": "pt-t-34-ex1",
    "Wann kommt der nächste Bus in die Stadt?": "pt-t-34-ex2",
    "Ich muss den Termin leider verschieben.": "pt-p-33-ex1",
    "Ich muss den Termin leider auf Freitag verschieben.": "pt-p-33-ex2",
    "Ich muss am Montag beim Bürgeramt die Schlüssel abgeben.": "pt-d-11-ex1",
    "Ich muss am Montag beim Bürgeramt das Formular abgeben.": "pt-d-11-ex2",
    "Welcher Bus fährt zum Flughafen?": "pt-b-34-ex1",
    "Welche Farbe magst du?": "pt-b-34-ex2",
    "Ich glaube, ich habe mich verfahren.": "pt-t-36-ex1",
    "Ich glaube, ich habe mich verfahren — können Sie helfen?": "pt-t-36-ex2",
    "Ich muss den Termin leider absagen.": "pt-p-34-ex1",
    "Ich muss den Termin leider aus gesundheitlichen Gründen absagen.": "pt-p-34-ex2",
    "Ich muss am Montag bei der Bank die Bestätigung abgeben.": "pt-d-12-ex1",
    "Ich muss am Montag bei der Bank die Karte abgeben.": "pt-d-12-ex2",
    "Ist das teuer?": "pt-b-35-ex1",
    "Ist das noch offen?": "pt-b-35-ex2",
    "Können Sie mir das auf der Karte zeigen?": "pt-t-37-ex1",
    "Können Sie mir das auf meiner Karte zeigen?": "pt-t-37-ex2",
    "Bestätigen Sie mir bitte den Termin.": "pt-p-35-ex1",
    "Bestätigen Sie mir bitte die Buchung.": "pt-p-35-ex2",
    "Ich muss am Montag beim Finanzamt das Paket abgeben.": "pt-d-13-ex1",
    "Ich muss am Montag beim Finanzamt die Rechnung abgeben.": "pt-d-13-ex2",
    "Kommen Sie bitte.": "pt-b-36-ex1",
    "Warten Sie bitte.": "pt-b-36-ex2",
    "Bitte sprechen Sie langsamer.": "pt-t-38-ex1",
    "Bitte sprechen Sie etwas langsamer.": "pt-t-38-ex2",
    "Ich bestätige Ihnen den Termin.": "pt-p-36-ex1",
    "Ich bestätige Ihnen den Eingang der Zahlung.": "pt-p-36-ex2",
    "Ich muss am Montag bei der Krankenkasse die Schlüssel abgeben.": "pt-d-14-ex1",
    "Ich muss am Montag bei der Krankenkasse das Formular abgeben.": "pt-d-14-ex2",
    "Könnten Sie mir helfen?": "pt-b-37-ex1",
    "Könnten Sie das wiederholen?": "pt-b-37-ex2",
    "Können Sie das buchstabieren?": "pt-t-39-ex1",
    "Können Sie das bitte buchstabieren?": "pt-t-39-ex2",
    "Vielen Dank für Ihre schnelle Antwort.": "pt-p-37-ex1",
    "Vielen Dank für Ihre schnelle Antwort und Ihre Hilfe.": "pt-p-37-ex2",
    "Ich muss am Montag beim Vermieter die Bestätigung abgeben.": "pt-d-15-ex1",
    "Ich muss am Montag beim Vermieter die Karte abgeben.": "pt-d-15-ex2",
    "Darf ich hier rauchen?": "pt-b-38-ex1",
    "Darf ich mitkommen?": "pt-b-38-ex2",
    "Wie schreibt man das?": "pt-t-40-ex1",
    "Wie schreibt man das auf Deutsch?": "pt-t-40-ex2",
    "Entschuldigen Sie bitte die Verspätung.": "pt-p-38-ex1",
    "Entschuldigen Sie bitte die Verspätung meiner Antwort.": "pt-p-38-ex2",
    "Ich muss am Freitag beim Bürgeramt das Paket abgeben.": "pt-d-16-ex1",
    "Ich muss am Freitag beim Bürgeramt die Rechnung abgeben.": "pt-d-16-ex2",
    "Ich kann schwimmen.": "pt-b-39-ex1",
    "Ich kann gut kochen.": "pt-b-39-ex2",
    "Ich verstehe nur ein bisschen Deutsch.": "pt-t-41-ex1",
    "Ich verstehe nur ein bisschen Deutsch, langsam bitte.": "pt-t-41-ex2",
    "Wie darf ich Ihnen helfen?": "pt-p-39-ex1",
    "Wie darf ich Ihnen heute helfen?": "pt-p-39-ex2",
    "Ich muss am Freitag bei der Bank die Schlüssel abgeben.": "pt-d-17-ex1",
    "Ich muss am Freitag bei der Bank das Formular abgeben.": "pt-d-17-ex2",
    "Ich kann heute nicht kommen.": "pt-b-40-ex1",
    "Ich kann nicht schlafen.": "pt-b-40-ex2",
    "Sprechen Sie Englisch?": "pt-t-42-ex1",
    "Sprechen Sie Englisch oder Deutsch?": "pt-t-42-ex2",
    "Was kann ich für Sie tun?": "pt-p-40-ex1",
    "Was kann ich für Sie tun — brauchen Sie Hilfe?": "pt-p-40-ex2",
    "Ich muss am Freitag beim Finanzamt die Bestätigung abgeben.": "pt-d-18-ex1",
    "Ich muss am Freitag beim Finanzamt die Karte abgeben.": "pt-d-18-ex2",
    "Ich werde dich anrufen.": "pt-b-41-ex1",
    "Ich werde das machen.": "pt-b-41-ex2",
    "Ich brauche dringend einen Arzt.": "pt-t-43-ex1",
    "Ich brauche dringend eine Fahrkarte.": "pt-t-43-ex2",
    "Ich leite das an meine Kollegin weiter.": "pt-p-41-ex1",
    "Ich leite das an die Buchhaltung weiter.": "pt-p-41-ex2",
    "Ich muss am Freitag bei der Krankenkasse das Paket abgeben.": "pt-d-19-ex1",
    "Ich muss am Freitag bei der Krankenkasse die Rechnung abgeben.": "pt-d-19-ex2",
    "Ich habe gegessen.": "pt-b-42-ex1",
    "Ich habe das gesehen.": "pt-b-42-ex2",
    "Haben Sie das Hemd in einer anderen Größe?": "pt-t-44-ex1",
    "Haben Sie die Schuhe in einer anderen Größe?": "pt-t-44-ex2",
    "Ich kümmere mich darum.": "pt-p-42-ex1",
    "Ich kümmere mich sofort darum.": "pt-p-42-ex2",
    "Ich muss am Freitag beim Vermieter die Schlüssel abgeben.": "pt-d-20-ex1",
    "Ich muss am Freitag beim Vermieter das Formular abgeben.": "pt-d-20-ex2",
    "Ich war in München.": "pt-b-43-ex1",
    "Ich war sehr müde.": "pt-b-43-ex2",
    "Ich möchte ein Ticket kaufen.": "pt-t-47-ex1",
    "Ich möchte ein Souvenir kaufen.": "pt-t-47-ex2",
    "Ich melde mich dann bei Ihnen.": "pt-p-43-ex1",
    "Ich melde mich dann bei Ihnen, vielen Dank.": "pt-p-43-ex2",
    "Ich muss am Wochenende beim Bürgeramt die Bestätigung abgeben.": "pt-d-21-ex1",
    "Ich muss am Wochenende beim Bürgeramt die Karte abgeben.": "pt-d-21-ex2",
    "Ich bin gegangen.": "pt-b-44-ex1",
    "Ich bin nach Hause gefahren.": "pt-b-44-ex2",
    "Das ist mir zu teuer.": "pt-t-48-ex1",
    "Das ist mir leider zu teuer.": "pt-t-48-ex2",
    "Das ist eine gute Frage.": "pt-p-44-ex1",
    "Das ist eine gute Frage, lassen Sie mich nachsehen.": "pt-p-44-ex2",
    "Ich muss am Wochenende bei der Bank das Paket abgeben.": "pt-d-22-ex1",
    "Ich muss am Wochenende bei der Bank die Rechnung abgeben.": "pt-d-22-ex2",
    "Mir ist kalt.": "pt-b-45-ex1",
    "Mir ist langweilig.": "pt-b-45-ex2",
    "Gibt es einen Rabatt?": "pt-t-49-ex1",
    "Gibt es einen Rabatt für Studenten?": "pt-t-49-ex2",
    "Da stimme ich Ihnen zu.": "pt-p-45-ex1",
    "Da stimme ich Ihnen vollkommen zu.": "pt-p-45-ex2",
    "Ich muss am Wochenende beim Finanzamt die Schlüssel abgeben.": "pt-d-23-ex1",
    "Ich muss am Wochenende beim Finanzamt das Formular abgeben.": "pt-d-23-ex2",
    "Ich bin schneller geworden.": "pt-b-46-ex1",
    "Es ist kalt geworden.": "pt-b-46-ex2",
    "Kann ich das zurückgeben?": "pt-t-52-ex1",
    "Kann ich das morgen zurückgeben?": "pt-t-52-ex2",
    "Da muss ich Ihnen leider widersprechen.": "pt-p-46-ex1",
    "Da muss ich Ihnen leider widersprechen, ich sehe das anders.": "pt-p-46-ex2",
    "Ich muss am Wochenende bei der Krankenkasse die Bestätigung abgeben.": "pt-d-24-ex1",
    "Ich muss am Wochenende bei der Krankenkasse die Karte abgeben.": "pt-d-24-ex2",
    "Es ist warm heute.": "pt-b-47-ex1",
    "Es ist schon spät.": "pt-b-47-ex2",
    "Ich möchte das umtauschen.": "pt-t-53-ex1",
    "Ich möchte das umtauschen — es ist zu klein.": "pt-t-53-ex2",
    "Ich sehe das etwas anders.": "pt-p-47-ex1",
    "Ich sehe das etwas anders als Sie.": "pt-p-47-ex2",
    "Ich muss am Wochenende beim Vermieter das Paket abgeben.": "pt-d-25-ex1",
    "Ich muss am Wochenende beim Vermieter die Rechnung abgeben.": "pt-d-25-ex2",
    "Es regnet den ganzen Tag.": "pt-b-48-ex1",
    "Es regnet nicht mehr.": "pt-b-48-ex2",
    "Haben Sie eine Quittung?": "pt-t-54-ex1",
    "Haben Sie eine Quittung für die Versicherung?": "pt-t-54-ex2",
    "Meiner Meinung nach ist das die beste Lösung.": "pt-p-48-ex1",
    "Meiner Meinung nach sollten wir warten.": "pt-p-48-ex2",
    "Ich muss nächste Woche beim Bürgeramt die Schlüssel abgeben.": "pt-d-26-ex1",
    "Ich muss nächste Woche beim Bürgeramt das Formular abgeben.": "pt-d-26-ex2",
    "Ich gehe nach Hause.": "pt-b-49-ex1",
    "Ich gehe zum Bäcker.": "pt-b-49-ex2",
    "Ich habe das Rezept.": "pt-t-55-ex1",
    "Ich habe das Rezept vom Arzt.": "pt-t-55-ex2",
    "Ich schlage vor, dass wir morgen telefonieren.": "pt-p-49-ex1",
    "Ich schlage vor, wir warten noch einen Tag.": "pt-p-49-ex2",
    "Ich muss nächste Woche bei der Bank die Bestätigung abgeben.": "pt-d-27-ex1",
    "Ich muss nächste Woche bei der Bank die Karte abgeben.": "pt-d-27-ex2",
    "Ich fahre nach Berlin.": "pt-b-50-ex1",
    "Ich fahre zum Flughafen.": "pt-b-50-ex2",
    "Ich bin krank.": "pt-t-56-ex1",
    "Ich bin krank und brauche Hilfe.": "pt-t-56-ex2",
    "Wie wäre es, wenn wir uns Montag treffen?": "pt-p-50-ex1",
    "Wie wäre es, wenn ich die Unterlagen schicke?": "pt-p-50-ex2",
    "Ich muss nächste Woche beim Finanzamt das Paket abgeben.": "pt-d-28-ex1",
    "Ich muss nächste Woche beim Finanzamt die Rechnung abgeben.": "pt-d-28-ex2",
    "Ich wohne in Hamburg.": "pt-b-51-ex1",
    "Ich wohne in Deutschland.": "pt-b-51-ex2",
    "Rufen Sie bitte einen Krankenwagen.": "pt-t-58-ex1",
    "Rufen Sie bitte einen Krankenwagen — es ist dringend.": "pt-t-58-ex2",
    "Könnten wir das schriftlich machen?": "pt-p-51-ex1",
    "Könnten wir das schriftlich per E-Mail machen?": "pt-p-51-ex2",
    "Ich muss nächste Woche bei der Krankenkasse die Schlüssel abgeben.": "pt-d-29-ex1",
    "Ich muss nächste Woche bei der Krankenkasse das Formular abgeben.": "pt-d-29-ex2",
    "Ich komme aus Korea.": "pt-b-52-ex1",
    "Ich komme aus einer kleinen Stadt.": "pt-b-52-ex2",
    "Ich habe Schmerzen im Bauch.": "pt-t-59-ex1",
    "Ich habe Schmerzen am Knie.": "pt-t-59-ex2",
    "Schicken Sie mir bitte die Adresse.": "pt-p-52-ex1",
    "Schicken Sie mir bitte die Unterlagen.": "pt-p-52-ex2",
    "Ich muss nächste Woche beim Vermieter die Bestätigung abgeben.": "pt-d-30-ex1",
    "Ich muss nächste Woche beim Vermieter die Karte abgeben.": "pt-d-30-ex2",
    "Ich arbeite als Lehrer.": "pt-b-53-ex1",
    "Ich arbeite als Ingenieurin.": "pt-b-53-ex2",
    "Haben Sie etwas gegen Schmerzen?": "pt-t-62-ex1",
    "Haben Sie Tabletten gegen Schmerzen?": "pt-t-62-ex2",
    "Ich schicke Ihnen die Rechnung.": "pt-p-53-ex1",
    "Ich schicke Ihnen die Datei heute Abend.": "pt-p-53-ex2",
    "Ich habe zu Hause heute das Paket verloren.": "pt-d-31-ex1",
    "Ich habe zu Hause heute die Rechnung verloren.": "pt-d-31-ex2",
    "Ich arbeite bei einer Bank.": "pt-b-54-ex1",
    "Ich arbeite bei meinem Vater.": "pt-b-54-ex2",
    "Das Boarding ist verspätet?": "sv-airport-16",
    "Muss ich das auspacken?": "sv-immigration-16",
    "Kann ich noch eine Decke bekommen?": "sv-hotel-16",
    "Ein Bier vom Fass, bitte.": "sv-restaurant-16",
    "Fährt diese U-Bahn zum Hauptbahnhof?": "sv-transport-16",
    "Gibt es WLAN?": "sv-cafe-16",
    "Haben Sie etwas Günstigeres?": "sv-shopping-18",
    "Wo ist die nächste Apotheke?": "sv-hospital-16",
    "Meine Adresse ist das Hotel.": "sv-emergency-16",
    "Welches Bier ist hier das beliebteste?": "sv-nightlife-015",
    "Was kostet der Versand nach Deutschland?": "sv-post-015",
    "Was ist in den Nebenkosten enthalten?": "sv-rent-015",
    "Bitte nicht zu heiß waschen.": "sv-salon-015",
    "Wann ist die letzte Fähre zurück?": "sv-boat-015",
    "Dürfen Kinder mit hinein?": "sv-temple-015",
    "Haben Sie eine Liefergebühr?": "sv-delivery-015",
    "Wann kommt der Notarzt?": "sv-accident-015",
    "Ich brauche einen neuen Reisepass.": "sv-paperwork-015",
    "Ist an diesem Tisch noch ein Stuhl leer?": "sv-wedding-014",
    "Wie lange dauert es, bis die Karte kommt?": "sv-bank-014",
    "Ich bringe die Entschuldigung morgen mit.": "sv-school-014",
    "Ich habe Rückenprobleme.": "sv-gym-014",
    "Was kostet der Reifenwechsel?": "sv-car-014",
    "Wo kann ich den Betrag überweisen?": "sv-police-014",
    "Wie sind die Arbeitszeiten hier?": "sv-office-014",
    "Ich habe die Symptome notiert.": "sv-vet-014",
    "Ich brauche die Größe L, nicht M.": "sv-online-014",
    "Ist ein Rettungsschwimmer da?": "sv-beach-014",
    "Wo ist die Entsorgungsstation?": "sv-camping-014",
    "Ich bin spät dran, können Sie mir helfen?": "sv-airport-17",
    "Wo ist die Gepäckausgabe?": "sv-immigration-17",
    "Kann ich später auschecken?": "sv-hotel-17",
    "Ein Glas Weißwein, bitte.": "sv-restaurant-17",
    "Wo ist die U-Bahn-Station?": "sv-transport-17",
    "Wie lautet das WLAN-Passwort?": "sv-cafe-17",
    "Kann ich das umtauschen?": "sv-shopping-19",
    "Wie oft soll ich die Tablette nehmen?": "sv-hospital-18",
    "Bitte kommen Sie schnell!": "sv-emergency-17",
    "Einmal ein helles Bier, bitte.": "sv-nightlife-016",
    "Wie lange dauert der Versand?": "sv-post-016",
    "Sind Heizung und Wasser inklusive?": "sv-rent-016",
    "Ich möchte einen neuen Schnitt.": "sv-salon-016",
    "Wie viele Personen passen auf das Boot?": "sv-boat-016",
    "Ist ein Tempelbesuch für Touristen erlaubt?": "sv-temple-016",
    "Kann ich beim Boten mit Karte zahlen?": "sv-delivery-016",
    "Kann jemand Erste Hilfe leisten?": "sv-accident-016",
    "Wie lange dauert die Ausstellung?": "sv-paperwork-016",
    "Darf ich mich dazusetzen?": "sv-wedding-015",
    "Bitte sperren Sie meine Karte sofort.": "sv-bank-015",
    "Bis wann muss die Entschuldigung da sein?": "sv-school-015",
    "Worauf soll ich achten?": "sv-gym-015",
    "Können Sie die Reifen heute montieren?": "sv-car-015",
    "Wie lange habe ich Zeit zu zahlen?": "sv-police-015",
    "Gibt es Gleitzeit?": "sv-office-015",
    "Mein Hund hat etwas Giftiges gefressen.": "sv-vet-015",
    "Passt die Größe normal?": "sv-online-015",
    "Was bedeutet die gelbe Flagge?": "sv-beach-015",
    "Wo ist die Chemietoilette zu entleeren?": "sv-camping-015",
    "Wo ist das Gepäckband?": "sv-airport-18",
    "Können Sie das bitte wiederholen?": "sv-immigration-19",
    "Kann ich das Zimmer verlängern?": "sv-hotel-18",
    "Noch ein Wasser, bitte.": "sv-restaurant-18",
    "Welche Linie fährt zum Zentrum?": "sv-transport-18",
    "Kann ich mit Karte zahlen?": "sv-cafe-18",
    "Ich möchte das zurückgeben.": "sv-shopping-20",
    "Gibt es Nebenwirkungen?": "sv-hospital-19",
    "Hier ist meine Telefonnummer.": "sv-emergency-18",
    "Zwei Gläser Rotwein, bitte.": "sv-nightlife-017",
    "Gibt es eine Sendungsverfolgung?": "sv-post-017",
    "Wie hoch ist die Kaution?": "sv-rent-017",
    "Was empfehlen Sie für meine Gesichtsform?": "sv-salon-017",
    "Muss ich vorher reservieren?": "sv-boat-017",
    "Kann man hier beten?": "sv-temple-017",
    "Zahle ich online oder beim Boten?": "sv-delivery-017",
    "Ich kenne mich in Erster Hilfe aus.": "sv-accident-017",
    "Was kostet der Reisepass?": "sv-paperwork-017",
    "Wo gibt es hier Toiletten?": "sv-wedding-016",
    "Ich habe meine Karte verloren.": "sv-bank-016",
    "Mein Kind kommt heute später.": "sv-school-016",
    "Welche Übung ist gut für den Rücken?": "sv-gym-016",
    "Wie lange dauert der Radwechsel?": "sv-car-016",
    "Ich möchte den Bescheid schriftlich haben.": "sv-police-016",
    "Wann ist die Mittagspause?": "sv-office-016",
    "Ich glaube, er hat Schokolade erwischt.": "sv-vet-016",
    "Wie fällt der Artikel aus?": "sv-online-016",
    "Wird es heute regnen?": "sv-beach-016",
    "Wo sind die Duschen?": "sv-camping-016",
    "Mein Koffer ist nicht angekommen.": "sv-airport-19",
    "Ich habe eine Frage.": "sv-immigration-21",
    "Könnte ich die Rechnung bekommen?": "sv-hotel-20",
    "Guten Appetit!": "sv-restaurant-19",
    "Wo ist der Ausgang zur Straße?": "sv-transport-19",
    "Kann ich hier draußen sitzen?": "sv-cafe-20",
    "Das ist kaputt.": "sv-shopping-21",
    "Ich bin schwanger.": "sv-hospital-20",
    "Danke für die schnelle Hilfe.": "sv-emergency-19",
    "Ich nehme einen Gin Tonic.": "sv-nightlife-018",
    "Ich möchte das Paket versichern.": "sv-post-018",
    "Sind es drei Monatsmieten Kaution?": "sv-rent-018",
    "Wie hat man die Haare hier früher geschnitten?": "sv-salon-018",
    "Kann ich das Ticket online kaufen?": "sv-boat-018",
    "Wo ist der Andachtsraum?": "sv-temple-018",
    "Ich zahle bar beim Boten.": "sv-delivery-018",
    "Ich halte die Hände übereinander.": "sv-accident-019",
    "Kann ich das Passfoto hier machen?": "sv-paperwork-018",
    "Wo kann ich meinen Mantel abgeben?": "sv-wedding-017",
    "Mir wurde die Geldbörse gestohlen.": "sv-bank-017",
    "Ich hole mein Kind früher ab.": "sv-school-017",
    "Wie stelle ich das Laufband ein?": "sv-gym-017",
    "Ich habe eine Reifenpanne.": "sv-car-017",
    "Kann ich Einspruch einlegen?": "sv-police-017",
    "Kann ich die Pause später nehmen?": "sv-office-017",
    "Wie viel hat er gefressen?": "sv-vet-017",
    "Kann ich zwei Größen bestellen?": "sv-online-017",
    "Gibt es ein Gewitter?": "sv-beach-017",
    "Wann ist die Dusche warm?": "sv-camping-017",
    "Ich habe meinen Koffer verloren.": "sv-airport-20",
    "Wo ist der Ausgang?": "sv-immigration-22",
    "Akzeptieren Sie Kreditkarten?": "sv-hotel-21",
    "Das schmeckt sehr lecker.": "sv-restaurant-20",
    "Die Tür öffnet sich nicht.": "sv-transport-20",
    "Ist der Platz noch frei?": "sv-cafe-21",
    "Haben Sie das auch online?": "sv-shopping-22",
    "Ich habe eine Wunde am Bein.": "sv-hospital-21",
    "Es geht mir besser.": "sv-emergency-20",
    "Ohne Eis, bitte.": "sv-nightlife-019",
    "Bis zu welchem Betrag ist es versichert?": "sv-post-019",
    "Kann man die Kaution in Raten zahlen?": "sv-rent-019",
    "Bitte an den Seiten kurz.": "sv-salon-019",
    "Wo kann ich das Ticket abholen?": "sv-boat-019",
    "Wo ist der Altar?": "sv-temple-019",
    "Hier ist meine Adresse.": "sv-delivery-019",
    "Atmet sie noch?": "sv-accident-020",
    "Ich habe schon Passfotos dabei.": "sv-paperwork-019",
    "Wo kann ich das Geschenk abgeben?": "sv-wedding-018",
    "Ich möchte eine Überweisung machen.": "sv-bank-018",
    "Kann mein Kind nach der Schule betreut werden?": "sv-school-018",
    "Wie lange soll ich aufwärmen?": "sv-gym-018",
    "Das Reserverad ist auch platt.": "sv-car-018",
    "Welche Frist gilt für den Einspruch?": "sv-police-018",
    "Wie melde ich mich krank?": "sv-office-018",
    "Er hat eine Wespe geschluckt.": "sv-vet-018",
    "Ich bezahle lieber per Rechnung.": "sv-online-018",
    "Wie stark ist der Wind?": "sv-beach-018",
    "Wie viel kostet die Dusche?": "sv-camping-018",
    "Wo ist der Schalter für verlorenes Gepäck?": "sv-airport-21",
    "Muss ich hier warten?": "sv-immigration-23",
    "Würden Sie mir bitte ein Taxi rufen?": "sv-hotel-22",
    "Das ist mir zu scharf.": "sv-restaurant-21",
    "Ich habe den Zug verpasst.": "sv-transport-21",
    "Zwei Bier, bitte.": "sv-cafe-22",
    "Wo ist die Bäckerei?": "sv-shopping-23",
    "Bitte rufen Sie einen Krankenwagen.": "sv-hospital-22",
    "Hilfe, ich brauche Hilfe!": "sv-emergency-021",
    "Mit etwas mehr Limette, bitte.": "sv-nightlife-020",
    "Ist der Inhalt zerbrechlich.": "sv-post-020",
    "Wie lange ist die Kündigungsfrist?": "sv-rent-020",
    "Oben bitte etwas länger.": "sv-salon-020",
    "Muss ich mein Gepäck anmelden?": "sv-boat-020",
    "Wo sind die Kerzen?": "sv-temple-020",
    "Die Klingel ist mit Park beschriftet.": "sv-delivery-020",
    "Er ist bewusstlos.": "sv-accident-021",
    "Kann ich einen vorläufigen Pass beantragen?": "sv-paperwork-020",
    "Wo steht der Geschenketisch?": "sv-wedding-019",
    "Wie lautet die IBAN für diese Überweisung?": "sv-bank-019",
    "Gibt es einen Hort in der Nähe?": "sv-school-019",
    "Wie viele Sätze soll ich machen?": "sv-gym-019",
    "Können Sie mein Auto zur Werkstatt bringen?": "sv-car-019",
    "Ich habe die Kfz-Versicherung dabei.": "sv-police-019",
    "Ich bin heute krank und arbeite von Hause aus.": "sv-office-019",
    "Die Katze hat einen Kratzer am Auge.": "sv-vet-019",
    "Welche Zahlungsarten gibt es?": "sv-online-019",
    "Bekomme ich einen Sonnenbrand bei dem Wetter?": "sv-beach-019",
    "Gibt es Toilettenpapier?": "sv-camping-019",
    "Wo bekomme ich ein Taxi?": "sv-airport-22",
    "Danke für Ihre Hilfe.": "sv-immigration-24",
    "Wie komme ich zum Hauptbahnhof?": "sv-hotel-23",
    "Können wir bitte zahlen?": "sv-restaurant-22",
    "Der Zug ist ausgefallen.": "sv-transport-22",
    "Zahlen, bitte.": "sv-cafe-23",
    "Ich suche ein Geschenk.": "sv-shopping-24",
    "Wo ist die Notaufnahme?": "sv-hospital-23",
    "Kann mir jemand helfen?": "sv-emergency-022",
    "Können Sie mir einen leichten Drink mixen?": "sv-nightlife-021",
    "Bitte vorsichtig behandeln.": "sv-post-021",
    "Wie lange läuft der Mietvertrag?": "sv-rent-021",
    "Hinten bitte stufig.": "sv-salon-021",
    "Wie viele Koffer darf ich mitnehmen?": "sv-boat-021",
    "Kann ich eine Kerze anzünden?": "sv-temple-021",
    "Wir wohnen im dritten Stock.": "sv-delivery-021",
    "Bitte legen Sie ihn in die stabile Seitenlage.": "sv-accident-022",
    "Ich brauche eine Meldebescheinigung.": "sv-paperwork-021",
    "Wo ist das Gästebuch?": "sv-wedding-020",
    "Bitte buchen Sie den Betrag von meinem Konto ab.": "sv-bank-020",
    "Wie viel kostet die Betreuung?": "sv-school-020",
    "Ist das Gewicht für mich zu schwer?": "sv-gym-020",
    "Wie viel kostet das Abschleppen?": "sv-car-020",
    "Die Plakette ist gültig, oder?": "sv-police-020",
    "Mein Kind ist krank, ich muss flexibel bleiben.": "sv-office-020",
    "Sie kneift das Auge zu.": "sv-vet-020",
    "Die Karte wurde abgelehnt, warum?": "sv-online-020",
    "Wo kann ich eine Liege mieten?": "sv-beach-020",
    "Wo stelle ich den Müll hin?": "sv-camping-020",
    "Wo ist der Bahnhof am Flughafen?": "sv-airport-23",
    "Wo ist die nächste Toilette?": "sv-immigration-25",
    "Gibt es hier einen Parkplatz?": "sv-hotel-24",
    "Getrennt, bitte.": "sv-restaurant-23",
    "Kann ich mein Ticket stornieren?": "sv-transport-23",
    "Das war sehr lecker.": "sv-cafe-24",
    "Ich suche ein Souvenir.": "sv-shopping-25",
    "Danke, es geht mir schon besser.": "sv-hospital-24",
    "Rufen Sie schnell einen Arzt!": "sv-emergency-023",
    "Gibt es hier etwas zum Knabbern?": "sv-nightlife-022",
    "Können Sie das Paket wasserdicht verpacken?": "sv-post-022",
    "Ist der Mietvertrag unbefristet?": "sv-rent-022",
    "Nur die Spitzen schneiden.": "sv-salon-022",
    "Darf mein Fahrrad mit auf die Fähre?": "sv-boat-022",
    "Was kostet eine Kerze?": "sv-temple-022",
    "Bitte klingeln und nicht anrufen.": "sv-delivery-022",
    "Bitte lockern Sie die Kleidung.": "sv-accident-023",
    "Kann ich die Meldebescheinigung sofort bekommen?": "sv-paperwork-022",
    "Darf ich das Gästebuch unterschreiben?": "sv-wedding-021",
    "Ich möchte einen Dauerauftrag einrichten.": "sv-bank-021",
    "Gibt es ein Mittagessen in der Schule?": "sv-school-021",
    "Können Sie mir die Haltung zeigen?": "sv-gym-021",
    "Mein Auto springt nicht an.": "sv-car-021",
    "Meine Papiere sind zu Hause.": "sv-police-021",
    "Kann ich morgen später anfangen?": "sv-office-021",
    "Sein Ohr riecht unangenehm.": "sv-vet-021",
    "Kann ich mit PayPal bezahlen?": "sv-online-021",
    "Was kostet ein Sonnenschirm für den Tag?": "sv-beach-021",
    "Wie trennen wir den Müll hier?": "sv-camping-021",
    "Gibt es einen Zug in die Innenstadt?": "sv-airport-24",
    "Ich bin Tourist.": "sv-immigration-026",
    "Ist das Hotel im Zentrum?": "sv-hotel-25",
    "Zusammen, bitte.": "sv-restaurant-24",
    "Wo sind die Schließfächer?": "sv-transport-24",
    "Schönen Tag noch!": "sv-cafe-25",
    "Haben Sie Postkarten?": "sv-shopping-26",
    "Ich brauche eine Bescheinigung.": "sv-hospital-25",
    "Rufen Sie die Feuerwehr!": "sv-emergency-024",
    "Haben Sie eine Speisekarte für die Nacht?": "sv-nightlife-023",
    "Brauche ich einen Karton?": "sv-post-023",
    "Darf ich einen Hund halten?": "sv-rent-023",
    "Ein bisschen mehr als die letzten drei Zentimeter.": "sv-salon-023",
    "Was kostet die Fahrradmitnahme?": "sv-boat-023",
    "Wo ist der Opferstock?": "sv-temple-023",
    "Der Eingang ist an der Seite.": "sv-delivery-023",
    "Das Kind zittert.": "sv-accident-024",
    "Was kostet die Bescheinigung?": "sv-paperwork-023",
    "Was soll ich ins Gästebuch schreiben?": "sv-wedding-022",
    "Können Sie den Dauerauftrag zum Monatsende stoppen?": "sv-bank-022",
    "Was kostet das Mittagessen monatlich?": "sv-school-022",
    "Tut das im Knie weh, ist das normal?": "sv-gym-022",
    "Die Batterie ist leer.": "sv-car-022",
    "Kann ich sie bis morgen nachreichen?": "sv-police-022",
    "Ich muss früher gehen wegen eines Termins.": "sv-office-022",
    "Er kratzt sich ständig am Ohr.": "sv-vet-022",
    "Ist die Zahlung angekommen?": "sv-online-022",
    "Ist der Strandkorb noch zu haben?": "sv-beach-022",
    "Dürfen wir ein Lagerfeuer machen?": "sv-camping-022",
    "Was kostet das Ticket in die Stadt?": "sv-airport-25",
    "Ich besuche meine Familie.": "sv-immigration-027",
    "Ich brauche noch ein Handtuch.": "sv-hotel-26",
    "Stimmt so, danke.": "sv-restaurant-25",
    "Können Sie mir helfen, mein Gleis zu finden?": "sv-transport-25",
    "Zwei Kaffee, bitte.": "sv-cafe-026",
    "Wie viel macht das?": "sv-shopping-27",
    "Ich brauche eine Apotheke.": "sv-hospital-026",
    "Es brennt!": "sv-emergency-025",
    "Was gibt es heute an kleinen Gerichten?": "sv-nightlife-024",
    "Haben Sie hier Kartons und Klebeband?": "sv-post-024",
    "Ist eine Katze erlaubt?": "sv-rent-024",
    "Bitte nicht zu kurz!": "sv-salon-024",
    "Darf mein Hund mitfahren?": "sv-boat-024",
    "Wo kommt meine Spende hin?": "sv-temple-024",
    "Der Aufzug funktioniert gerade nicht.": "sv-delivery-024",
    "Bitte geben Sie mir ein Handtuch.": "sv-accident-025",
    "Ich brauche eine Geburtsurkunde.": "sv-paperwork-024",
    "Wie funktioniert das Hochzeitsspiel?": "sv-wedding-023",
    "Ich möchte die Lastschrift zurückbuchen lassen.": "sv-bank-023",
    "Mein Kind hat eine Lebensmittelallergie.": "sv-school-023",
    "Ich spüre einen stechenden Schmerz.": "sv-gym-023",
    "Können Sie Starthilfe geben?": "sv-car-023",
    "Meinen Ausweis habe ich heute nicht dabei.": "sv-police-023",
    "Ich nehme nächste Woche Urlaub.": "sv-office-023",
    "Ich habe eine Zecke im Nacken gefunden.": "sv-vet-023",
    "Bitte schicken Sie mir die Rechnung.": "sv-online-023",
    "Kann ich zwei Liegen bekommen?": "sv-beach-023",
    "Ist Grillen am Platz erlaubt?": "sv-camping-023",
    "Wo ist ein Geldautomat?": "sv-airport-26",
    "Ich mache hier Urlaub.": "sv-immigration-028",
    "Das Zimmer 204 ist noch nicht sauber.": "sv-hotel-27",
    "Könnten Sie ein Foto von uns machen?": "sv-restaurant-26",
    "Wo ist die Haltestelle?": "sv-transport-026",
    "Einen Espresso, bitte.": "sv-cafe-027",
    "Stimmt so.": "sv-shopping-28",
    "Ich brauche ein Schmerzmittel.": "sv-hospital-027",
    "Gibt es hier einen Notausgang?": "sv-emergency-026",
    "Ich nehme die Nachos mit Käse.": "sv-nightlife-025",
    "Wie viel kostet der Karton?": "sv-post-025",
    "Darf ich die Wände streichen?": "sv-rent-025",
    "Noch etwas haarschonend.": "sv-salon-025",
    "Braucht der Hund einen Maulkorb?": "sv-boat-025",
    "Kann ich mit Karte spenden?": "sv-temple-025",
    "Bitte rufen Sie an, wenn Sie unten sind.": "sv-delivery-025",
    "Bitte decken Sie ihn zu.": "sv-accident-026",
    "Kann ich die Geburtsurkunde beantragen?": "sv-paperwork-025",
    "Muss ich an dem Spiel teilnehmen?": "sv-wedding-024",
    "Der Betrag wurde doppelt abgebucht.": "sv-bank-024",
    "Mein Kind darf keine Nüsse essen.": "sv-school-024",
    "Ich habe mich beim Training verletzt.": "sv-gym-024",
    "Die Warnleuchte ist angegangen.": "sv-car-024",
    "Die Adresse in meinem Ausweis ist alt.": "sv-police-024",
    "Ist mein Urlaubsantrag genehmigt?": "sv-office-024",
    "Können Sie die Zecke entfernen?": "sv-vet-024",
    "Ich brauche eine Rechnung mit Mehrwertsteuer.": "sv-online-024",
    "Wo kann ich mich hier umziehen?": "sv-beach-024",
    "Gibt es einen Grillplatz?": "sv-camping-024",
    "Wo ist die Toilette in der Nähe?": "sv-airport-28",
    "Ich bin hier für eine Konferenz.": "sv-immigration-029",
    "Ich habe den Schlüssel verloren.": "sv-hotel-28",
    "Ist dieser Tisch noch frei?": "sv-restaurant-27",
    "Wo fährt der Bus ab?": "sv-transport-027",
    "Einen Americano, bitte.": "sv-cafe-028",
    "Vielen Dank, einen schönen Tag noch.": "sv-shopping-29",
    "Haben Sie etwas gegen Kopfschmerzen?": "sv-hospital-028",
    "Wo ist der nächste Notausgang?": "sv-emergency-027",
    "Das ist nicht das, was ich bestellt habe.": "sv-nightlife-026",
    "Ich habe das Paket schon zu Hause verpackt.": "sv-post-026",
    "Darf ich ein Regal anbohren?": "sv-rent-026",
    "Mit der Maschine, bitte.": "sv-salon-026",
    "Wo ist die Autospur?": "sv-boat-026",
    "Darf ich mich hinsetzen?": "sv-temple-026",
    "Ich komme gleich herunter.": "sv-delivery-026",
    "Jemand hat den Defibrillator geholt.": "sv-accident-027",
    "Wo bekomme ich die beglaubigte Kopie?": "sv-paperwork-026",
    "Die Spiele waren sehr lustig.": "sv-wedding-025",
    "Ich habe eine Abbuchung nicht erkannt.": "sv-bank-025",
    "Bitte geben Sie das an die Küche weiter.": "sv-school-025",
    "Gibt es einen Erste-Hilfe-Kasten?": "sv-gym-025",
    "Was bedeutet diese Kontrollleuchte?": "sv-car-025",
    "Ich wohne erst seit einem Monat hier.": "sv-police-025",
    "Wie viel Urlaub habe ich noch?": "sv-office-025",
    "Die Kralle ist eingerissen.": "sv-vet-025",
    "Kann ich meine Firmenadresse angeben?": "sv-online-025",
    "Gibt es eine Dusche am Strand?": "sv-beach-025",
    "Dürfen wir Holz sammeln?": "sv-camping-025",
    "Können Sie mir mit dem Gepäck helfen?": "sv-airport-29",
    "Ich bin hier für ein Studium.": "sv-immigration-030",
    "Können Sie mir die Adresse aufschreiben?": "sv-hotel-29",
    "Wir warten noch auf jemanden.": "sv-restaurant-28",
    "Welcher Bus fährt zum Zentrum?": "sv-transport-028",
    "Einen Latte Macchiato, bitte.": "sv-cafe-029",
    "Wo ist der Supermarkt?": "sv-shopping-30",
    "Ich habe Zahnschmerzen.": "sv-hospital-029",
    "Können Sie mir den Weg zeigen?": "sv-emergency-028",
    "Ich habe einen Mojito bestellt, keinen Caipirinha.": "sv-nightlife-027",
    "Darf ich das Paket hier zukleben?": "sv-post-027",
    "Kann ich einen Kellerraum nutzen?": "sv-rent-027",
    "Ohne Maschine, nur mit der Schere.": "sv-salon-027",
    "Wann darf ich mit dem Auto an Bord?": "sv-boat-027",
    "Wo darf man nicht fotografieren?": "sv-temple-027",
    "Ich warte im Treppenhaus.": "sv-delivery-027",
    "Wo ist ein Feuerlöscher?": "sv-accident-028",
    "Kann ich hier beglaubigen lassen?": "sv-paperwork-027",
    "Wann beginnt der Eröffnungstanz?": "sv-wedding-026",
    "Bitte prüfen Sie diesen Umsatz für mich.": "sv-bank-026",
    "Mein Kind braucht Medikamente in der Schule.": "sv-school-026",
    "Wo sind die Umkleidekabinen?": "sv-gym-026",
    "Die Bremse fühlt sich weich an.": "sv-car-026",
    "Ich bin geschäftlich in der Stadt.": "sv-police-026",
    "Kann ich zwei Tage im Dezember übertragen?": "sv-office-026",
    "Er hat sich die Kralle blutig gerissen.": "sv-vet-026",
    "Mit wie vielen Tagen Versand muss ich rechnen?": "sv-online-026",
    "Gibt es Toiletten hier?": "sv-beach-026",
    "Wo kann ich Holz kaufen?": "sv-camping-026",
    "Ich möchte meinen Flug umbuchen.": "sv-airport-30",
    "Ich arbeite hier.": "sv-immigration-031",
    "Vielen Dank für Ihren Service.": "sv-hotel-30",
    "Könnte ich eine Tüte für den Rest haben?": "sv-restaurant-29",
    "Fährt dieser Bus zum Flughafen?": "sv-transport-029",
    "Einen Cappuccino, bitte.": "sv-cafe-030",
    "Ich sehe mich nur um.": "sv-shopping-031",
    "Ich habe Halsschmerzen.": "sv-hospital-030",
    "Ich habe mein Handy verloren.": "sv-emergency-029",
    "Entschuldigung, das Glas ist verschmutzt.": "sv-nightlife-028",
    "Muss ich eine Zollinhaltserklärung ausfüllen?": "sv-post-028",
    "Gibt es einen Fahrradkeller?": "sv-rent-028",
    "Bitte einen sauberen Übergang.": "sv-salon-028",
    "Muss ich den Motor abstellen?": "sv-boat-028",
    "Bitte seien Sie leise.": "sv-temple-028",
    "Nicht klingeln, bitte.": "sv-delivery-028",
    "Das Auto hat den Radfahrer angefahren.": "sv-accident-029",
    "Was kostet eine Beglaubigung?": "sv-paperwork-028",
    "Wann kommt die Torte?": "sv-wedding-027",
    "Ich brauche einen Kontoauszug für das Amt.": "sv-bank-027",
    "Wer verwahrt die Medikamente?": "sv-school-027",
    "Wie funktionieren die Schließfächer?": "sv-gym-027",
    "Das Auto macht ein komisches Geräusch.": "sv-car-027",
    "Ich bin auf dem Weg zum Flughafen.": "sv-police-027",
    "Wer vertritt mich im Urlaub?": "sv-office-027",
    "Können Sie die Kralle schneiden?": "sv-vet-027",
    "Wird die Lieferung nachverfolgbar sein?": "sv-online-027",
    "Was kostet die Toilette?": "sv-beach-027",
    "Gibt es eine Feuerstelle mit Rost?": "sv-camping-027",
    "Mein Gepäck fehlt.": "sv-airport-031",
    "Ich habe hier einen Arbeitsvertrag.": "sv-immigration-032",
    "Ich habe ein Zimmer reserviert.": "sv-hotel-031",
    "Es war sehr gut, vielen Dank.": "sv-restaurant-30",
    "Wo ist die U-Bahn?": "sv-transport-030",
    "Einen Kakao, bitte.": "sv-cafe-031",
    "Ich suche Schuhe.": "sv-shopping-033",
    "Ich habe Rückenschmerzen.": "sv-hospital-031",
    "Ich habe meine Tasche verloren.": "sv-emergency-030",
    "Könnten wir bitte noch zwei Bier haben?": "sv-nightlife-029",
    "Was muss in die Zollinhaltserklärung?": "sv-post-029",
    "Gibt es einen eigenen Eingang?": "sv-rent-029",
    "Die Ohren bitte freibleiben.": "sv-salon-029",
    "Gibt es eine Laderampe?": "sv-boat-029",
    "Hier ist es gerade still.": "sv-temple-029",
    "Bitte einfach hinstellen und klopfen.": "sv-delivery-029",
    "Ich bin mit dem Auto zusammengestoßen.": "sv-accident-030",
    "Ich brauche eine Aufenthaltserlaubnis.": "sv-paperwork-029",
    "Wann gibt es das Essen?": "sv-wedding-028",
    "Können Sie mir den Kontoauszug ausdrucken?": "sv-bank-028",
    "Mein Kind hat Probleme mit dem Lesen.": "sv-school-028",
    "Brauche ich ein eigenes Schloss?": "sv-gym-028",
    "Es quietscht beim Bremsen.": "sv-car-028",
    "Ich habe es eilig, mein Zug geht gleich.": "sv-police-028",
    "Ich habe die Übergabe vorbereitet.": "sv-office-028",
    "Mein Hund hat einen Ausschlag am Bauch.": "sv-vet-028",
    "Ich habe keine Sendungsnummer bekommen.": "sv-online-028",
    "Wo kann ich etwas essen?": "sv-beach-028",
    "Wann ist die Nachtruhe?": "sv-camping-028",
    "Können Sie mein Gepäck suchen?": "sv-airport-032",
    "Ich bleibe eine Woche.": "sv-immigration-033",
    "Auf welchen Namen?": "sv-hotel-032",
    "Einen Tisch für drei, bitte.": "sv-restaurant-031",
    "Welche Linie fährt zur Hauptstraße?": "sv-transport-031",
    "Einen heißen Schokoladenkuchen, bitte.": "sv-cafe-032",
    "Ich suche eine Jacke.": "sv-shopping-034",
    "Ich habe Husten.": "sv-hospital-032",
    "Ich habe mein Portemonnaie verloren.": "sv-emergency-031",
    "Dürfen wir die Rechnung bitte begleichen?": "sv-nightlife-030",
    "Ich schicke nur persönliche Kleidung.": "sv-post-030",
    "Ist die Wohnung ohne Stufen erreichbar?": "sv-rent-030",
    "Bitte die Augenbrauen mitzupfen? — hmm → Bitte die Augenbrauen zupfen.": "sv-salon-030",
    "Wo kann ich parken, bis das Schiff kommt?": "sv-boat-030",
    "Gibt es hier eine Bekleidungsvorschrift?": "sv-temple-030",
    "Liefern Sie auch am Sonntag?": "sv-delivery-030",
    "Der Fahrer hat mich übersehen.": "sv-accident-031",
    "Was kostet die Aufenthaltserlaubnis?": "sv-paperwork-030",
    "Wo ist das Buffet?": "sv-wedding-029",
    "Ich möchte meinen Kontostand wissen.": "sv-bank-029",
    "Wir vermuten eine Lese-Rechtschreib-Schwäche.": "sv-school-029",
    "Kann ich ein Handtuch ausleihen?": "sv-gym-029",
    "Der Motor läuft unruhig.": "sv-car-029",
    "Darf ich jetzt weiterfahren?": "sv-police-029",
    "Wie läuft die Abwesenheitsnotiz?": "sv-office-029",
    "Seit der Impfung ist er müde.": "sv-vet-029",
    "Das Paket steht seit drei Tagen still.": "sv-online-029",
    "Gibt es hier ein Fischbrötchen?": "sv-beach-029",
    "Dürfen Kinder bis wann draußen sein?": "sv-camping-029",
    "Wo kann ich mein Gepäck abholen?": "sv-airport-033",
    "Ich bleibe bis zum zwanzigsten.": "sv-immigration-034",
    "Ich möchte ein Zimmer für zwei Nächte.": "sv-hotel-033",
    "Haben Sie noch einen Tisch frei?": "sv-restaurant-032",
    "Wie viele Stationen sind es?": "sv-transport-032",
    "Einen Tee mit Milch, bitte.": "sv-cafe-033",
    "Haben Sie das in meiner Größe?": "sv-shopping-035",
    "Ich habe eine Erkältung.": "sv-hospital-033",
    "Jemand hat meine Tasche gestohlen.": "sv-emergency-032",
    "Zahlen wir zusammen oder getrennt?": "sv-nightlife-031",
    "Es sind keine Lebensmittel im Paket.": "sv-post-031",
    "Gibt es einen Balkon?": "sv-rent-031",
    "Nur die Augenbrauen, bitte.": "sv-salon-031",
    "Gibt es einen Wartebereich?": "sv-boat-031",
    "Ist kurze Kleidung unpassend?": "sv-temple-031",
    "Bis wann kann ich bestellen?": "sv-delivery-031",
    "Er ist über die rote Ampel gefahren.": "sv-accident-032",
    "Wie lange gilt die Aufenthaltserlaubnis?": "sv-paperwork-031",
    "Gibt es auch vegetarische Gerichte?": "sv-wedding-030",
    "Ist das Geld schon auf dem Konto?": "sv-bank-030",
    "Kann die Schule eine Förderung anbieten?": "sv-school-030",
    "Ist das Handtuch inklusive?": "sv-gym-030",
    "Ich brauche einen Termin für die Inspektion.": "sv-car-030",
    "Wo ist der nächste Polizeiposten?": "sv-police-030",
    "Soll ich eine Abwesenheitsnotiz einrichten?": "sv-office-030",
    "Die nächste Impfung wäre im März fällig.": "sv-vet-030",
    "Die Sendungsverfolgung zeigt keinen Fortschritt.": "sv-online-030",
    "Kann ich eine Flasche Wasser kaufen?": "sv-beach-030",
    "Gibt es einen Spielplatz?": "sv-camping-030",
    "Ist das mein Koffer?": "sv-airport-034",
    "Ich bleibe nur zwei Tage.": "sv-immigration-035",
    "Haben Sie ein freies Zimmer?": "sv-hotel-034",
    "Wie lange muss ich warten?": "sv-restaurant-033",
    "Wo ist der Automat?": "sv-transport-033",
    "Einen Kräutertee, bitte.": "sv-cafe-034",
    "Welche Größe ist das?": "sv-shopping-036",
    "Ich lerne Deutsch.": "pt-b-55-ex1",
    "Ich lerne für die Prüfung.": "pt-b-55-ex2",
    "Wie oft soll ich das nehmen?": "pt-t-63-ex1",
    "Wie oft soll ich das am Tag nehmen?": "pt-t-63-ex2",
    "Haben Sie das schon erhalten?": "pt-p-54-ex1",
    "Haben Sie meine E-Mail schon erhalten?": "pt-p-54-ex2",
    "Ich habe zu Hause morgen die Schlüssel verloren.": "pt-d-32-ex1",
    "Ich habe zu Hause morgen das Formular verloren.": "pt-d-32-ex2",
    "Ich spiele Fußball.": "pt-b-56-ex1",
    "Ich spiele Klavier.": "pt-b-56-ex2",
    "Ich brauche Hilfe.": "pt-t-66-ex1",
    "Ich brauche Hilfe bei der Adresse.": "pt-t-66-ex2",
    "Ich habe Ihre Nachricht erhalten.": "pt-p-55-ex1",
    "Ich habe Ihre Nachricht erhalten, vielen Dank.": "pt-p-55-ex2",
    "Ich habe zu Hause am Montag die Bestätigung verloren.": "pt-d-33-ex1",
    "Ich habe zu Hause am Montag die Karte verloren.": "pt-d-33-ex2",
    "Ich höre gern Musik.": "pt-b-57-ex1",
    "Ich höre dich nicht.": "pt-b-57-ex2",
    "Wo ist die Polizei?": "pt-t-67-ex1",
    "Wo ist die nächste Polizei?": "pt-t-67-ex2",
    "Ich habe Ihre E-Mail gelesen.": "pt-p-56-ex1",
    "Ich habe Ihre E-Mail gelesen und antworte heute.": "pt-p-56-ex2",
    "Ich habe zu Hause am Freitag das Paket verloren.": "pt-d-34-ex1",
    "Ich habe zu Hause am Freitag die Rechnung verloren.": "pt-d-34-ex2",
    "Ich lese ein Buch.": "pt-b-58-ex1",
    "Ich lese morgens die Zeitung.": "pt-b-58-ex2",
    "Mein Pass ist weg.": "pt-t-69-ex1",
    "Mein Pass ist weg — was muss ich tun?": "pt-t-69-ex2",
    "Bitte um Rückruf.": "pt-p-57-ex1",
    "Bitte um Rückruf unter dieser Nummer.": "pt-p-57-ex2",
    "Ich habe zu Hause am Wochenende die Schlüssel verloren.": "pt-d-35-ex1",
    "Ich habe zu Hause am Wochenende das Formular verloren.": "pt-d-35-ex2",
    "Ich trinke Kaffee.": "pt-b-59-ex1",
    "Ich trinke viel Wasser.": "pt-b-59-ex2",
    "Ich habe meine Tasche leider verloren.": "pt-t-70-ex1",
    "Ich habe meine Tasche im Zug verloren.": "pt-t-70-ex2",
    "Ich rufe nur kurz durch.": "pt-p-58-ex1",
    "Ich rufe nur kurz durch, störe ich?": "pt-p-58-ex2",
    "Ich habe zu Hause nächste Woche die Bestätigung verloren.": "pt-d-36-ex1",
    "Ich habe zu Hause nächste Woche die Karte verloren.": "pt-d-36-ex2",
    "Ich koche Reis.": "pt-b-61-ex1",
    "Ich koche heute Abend.": "pt-b-61-ex2",
    "Alles ist gut.": "pt-t-72-ex1",
    "Alles ist gut, danke der Nachfrage.": "pt-t-72-ex2",
    "Worum geht es genau?": "pt-p-59-ex1",
    "Worum geht es genau in dem Angebot?": "pt-p-59-ex2",
    "Ich hole heute das Paket am Bahnhof ab.": "pt-d-37-ex1",
    "Ich hole heute die Rechnung am Bahnhof ab.": "pt-d-37-ex2",
    "Ich kaufe Brot.": "pt-b-62-ex1",
    "Ich kaufe ein neues Handy.": "pt-b-62-ex2",
    "Ich bin auf dem Weg nach Berlin.": "pt-t-74-ex1",
    "Ich bin auf dem Weg zum Hotel.": "pt-t-74-ex2",
    "Könnten Sie das konkretisieren?": "pt-p-60-ex1",
    "Könnten Sie das mit einem Beispiel konkretisieren?": "pt-p-60-ex2",
    "Ich hole heute die Schlüssel in der Innenstadt ab.": "pt-d-38-ex1",
    "Ich hole heute das Formular in der Innenstadt ab.": "pt-d-38-ex2",
    "Ich brauche Wasser.": "pt-b-63-ex1",
    "Ich brauche keine Hilfe.": "pt-b-63-ex2",
    "Mein Zug hat Verspätung.": "pt-t-75-ex1",
    "Mein Zug hat zwanzig Minuten Verspätung.": "pt-t-75-ex2",
    "Was meinen Sie damit?": "pt-p-61-ex1",
    "Was meinen Sie damit genau?": "pt-p-61-ex2",
    "Ich hole heute die Bestätigung im Supermarkt ab.": "pt-d-39-ex1",
    "Ich hole heute die Karte im Supermarkt ab.": "pt-d-39-ex2",
    "Ich suche meinen Schlüssel.": "pt-b-64-ex1",
    "Ich suche ein Hotel.": "pt-b-64-ex2",
    "Ich muss den Zug nehmen.": "pt-t-77-ex1",
    "Ich muss den Zug um acht nehmen.": "pt-t-77-ex2",
    "Darf ich kurz nachfragen?": "pt-p-62-ex1",
    "Darf ich kurz nachfragen, bevor wir weitermachen?": "pt-p-62-ex2",
    "Ich hole heute das Paket in der Apotheke ab.": "pt-d-40-ex1",
    "Ich hole heute die Rechnung in der Apotheke ab.": "pt-d-40-ex2",
    "Ich finde das Hotel gut.": "pt-b-65-ex1",
    "Ich finde den Film super.": "pt-b-65-ex2",
    "Der Zug fällt aus.": "pt-t-78-ex1",
    "Der Zug um neun fällt aus.": "pt-t-78-ex2",
    "Verstehe ich das richtig, dass der Termin steht?": "pt-p-63-ex1",
    "Verstehe ich das richtig, dass Sie morgen kommen?": "pt-p-63-ex2",
    "Ich hole heute die Schlüssel zu Hause ab.": "pt-d-41-ex1",
    "Ich hole heute das Formular zu Hause ab.": "pt-d-41-ex2",
    "Ich finde, das ist eine gute Idee.": "pt-b-66-ex1",
    "Ich finde, wir sollten gehen.": "pt-b-66-ex2",
    "Kannst du mich um sieben wecken?": "pt-t-82-ex1",
    "Kannst du mich morgen früh wecken?": "pt-t-82-ex2",
    "Ich hätte noch eine Frage.": "pt-p-64-ex1",
    "Ich hätte noch eine Frage zum Termin.": "pt-p-64-ex2",
    "Ich hole heute die Bestätigung im Büro ab.": "pt-d-42-ex1",
    "Ich hole heute die Karte im Büro ab.": "pt-d-42-ex2",
    "Ich glaube, er kommt später.": "pt-b-67-ex1",
    "Ich glaube, das stimmt.": "pt-b-67-ex2",
    "Wir treffen uns um acht.": "pt-t-83-ex1",
    "Wir treffen uns um halb sieben.": "pt-t-83-ex2",
    "Danke für die Information.": "pt-p-65-ex1",
    "Danke für die Information, das hilft mir sehr.": "pt-p-65-ex2",
    "Ich hole morgen das Paket am Bahnhof ab.": "pt-d-43-ex1",
    "Ich hole morgen die Rechnung am Bahnhof ab.": "pt-d-43-ex2",
    "Ich denke an dich.": "pt-b-68-ex1",
    "Ich denke an den Urlaub.": "pt-b-68-ex2",
    "Wir treffen uns am Bahnhof.": "pt-t-84-ex1",
    "Wir treffen uns vor dem Kino.": "pt-t-84-ex2",
    "Gern können wir telefonieren.": "pt-p-66-ex1",
    "Gern können wir morgen telefonieren.": "pt-p-66-ex2",
    "Ich hole morgen die Schlüssel in der Innenstadt ab.": "pt-d-44-ex1",
    "Ich hole morgen das Formular in der Innenstadt ab.": "pt-d-44-ex2",
    "Ich weiß, wo er wohnt.": "pt-b-69-ex1",
    "Ich weiß das nicht genau.": "pt-b-69-ex2",
    "Hast du Zeit am Freitag?": "pt-t-85-ex1",
    "Hast du Zeit am Wochenende?": "pt-t-85-ex2",
    "Wann hätten Sie Zeit für ein Gespräch?": "pt-p-67-ex1",
    "Wann hätten Sie diese Woche Zeit für ein Gespräch?": "pt-p-67-ex2",
    "Ich hole morgen die Bestätigung im Supermarkt ab.": "pt-d-45-ex1",
    "Ich hole morgen die Karte im Supermarkt ab.": "pt-d-45-ex2",
    "Ich weiß nicht.": "pt-b-70-ex1",
    "Ich weiß es leider nicht.": "pt-b-70-ex2",
    "Ich bin dabei.": "pt-t-86-ex1",
    "Klingt gut, ich bin dabei.": "pt-t-86-ex2",
    "Ich bin ab neun Uhr erreichbar.": "pt-p-68-ex1",
    "Ich bin ab Mittag erreichbar.": "pt-p-68-ex2",
    "Ich hole morgen das Paket in der Apotheke ab.": "pt-d-46-ex1",
    "Ich hole morgen die Rechnung in der Apotheke ab.": "pt-d-46-ex2",
    "Ich fühle mich gut.": "pt-b-71-ex1",
    "Ich fühle mich ein bisschen krank.": "pt-b-71-ex2",
    "Ich kann leider nicht.": "pt-t-87-ex1",
    "Ich kann leider nicht, ich habe schon etwas vor.": "pt-t-87-ex2",
    "Ich bin im Homeoffice.": "pt-p-69-ex1",
    "Ich bin heute im Homeoffice.": "pt-p-69-ex2",
    "Ich hole morgen die Schlüssel zu Hause ab.": "pt-d-47-ex1",
    "Ich hole morgen das Formular zu Hause ab.": "pt-d-47-ex2",
    "Mir geht es sehr gut.": "pt-b-72-ex1",
    "Mir geht es nicht so gut.": "pt-b-72-ex2",
    "Passt es dir um sechs?": "pt-t-88-ex1",
    "Passt es dir um zwanzig Uhr?": "pt-t-88-ex2",
    "Ich bin unterwegs, ich rufe zurück.": "pt-p-70-ex1",
    "Ich bin unterwegs, ich rufe später zurück.": "pt-p-70-ex2",
    "Ich hole morgen die Bestätigung im Büro ab.": "pt-d-48-ex1",
    "Ich hole morgen die Karte im Büro ab.": "pt-d-48-ex2",
    "Ich freue mich auf das Wochenende.": "pt-b-73-ex1",
    "Ich freue mich auf deinen Besuch.": "pt-b-73-ex2",
    "Lass uns essen gehen.": "pt-t-89-ex1",
    "Lass uns einen Kaffee trinken.": "pt-t-89-ex2",
    "Ich bin krankgemeldet.": "pt-p-71-ex1",
    "Ich bin bis Freitag krankgemeldet.": "pt-p-71-ex2",
    "Ich hole am Montag das Paket am Bahnhof ab.": "pt-d-49-ex1",
    "Ich hole am Montag die Rechnung am Bahnhof ab.": "pt-d-49-ex2",
    "Ich habe den Schlüssel vergessen.": "pt-b-74-ex1",
    "Ich habe deinen Namen vergessen.": "pt-b-74-ex2",
    "Wollen wir ins Kino gehen?": "pt-t-90-ex1",
    "Wollen wir spazieren gehen?": "pt-t-90-ex2",
    "Ich nehme mir frei.": "pt-p-72-ex1",
    "Ich nehme mir am Freitag frei.": "pt-p-72-ex2",
    "Ich hole am Montag die Schlüssel in der Innenstadt ab.": "pt-d-50-ex1",
    "Ich hole am Montag das Formular in der Innenstadt ab.": "pt-d-50-ex2",
    "Ich habe Angst vor Hunden.": "pt-b-75-ex1",
    "Ich habe Angst vor Fliegen.": "pt-b-75-ex2",
    "Was hältst du davon?": "pt-t-91-ex1",
    "Was hältst du davon, morgen zu fahren?": "pt-t-91-ex2",
    "Ich mache Überstunden.": "pt-p-73-ex1",
    "Ich mache diese Woche Überstunden.": "pt-p-73-ex2",
    "Ich hole am Montag die Bestätigung im Supermarkt ab.": "pt-d-51-ex1",
    "Ich hole am Montag die Karte im Supermarkt ab.": "pt-d-51-ex2",
    "Ich habe Lust auf Eis.": "pt-b-76-ex1",
    "Ich habe Lust auf einen Ausflug.": "pt-b-76-ex2",
    "Ich habe schon Pläne.": "pt-t-92-ex1",
    "Ich habe schon Pläne für Samstag.": "pt-t-92-ex2",
    "Wir sprechen uns morgen.": "pt-p-74-ex1",
    "Wir sprechen uns morgen um zehn.": "pt-p-74-ex2",
    "Ich hole am Montag das Paket in der Apotheke ab.": "pt-d-52-ex1",
    "Ich hole am Montag die Rechnung in der Apotheke ab.": "pt-d-52-ex2",
    "Ich habe keine Zeit.": "pt-b-77-ex1",
    "Ich habe heute leider keine Zeit.": "pt-b-77-ex2",
    "Ich bin unterwegs.": "pt-t-93-ex1",
    "Ich bin unterwegs, ich komme gleich.": "pt-t-93-ex2",
    "Ich schicke Ihnen die Unterlagen.": "pt-p-75-ex1",
    "Ich schicke Ihnen die Unterlagen noch heute.": "pt-p-75-ex2",
    "Ich hole am Montag die Schlüssel zu Hause ab.": "pt-d-53-ex1",
    "Ich hole am Montag das Formular zu Hause ab.": "pt-d-53-ex2",
    "Ich habe Hunger.": "pt-b-78-ex1",
    "Ich habe großen Hunger.": "pt-b-78-ex2",
    "Schick mir bitte deine Adresse.": "pt-t-94-ex1",
    "Schick mir bitte deine Adresse per Chat.": "pt-t-94-ex2",
    "In der Anlage finden Sie den Vertrag.": "pt-p-76-ex1",
    "In der Anlage finden Sie den Vertrag und die Rechnung.": "pt-p-76-ex2",
    "Ich hole am Montag die Bestätigung im Büro ab.": "pt-d-54-ex1",
    "Ich hole am Montag die Karte im Büro ab.": "pt-d-54-ex2",
    "Ich habe Durst.": "pt-b-79-ex1",
    "Ich habe Durst auf etwas Kaltes.": "pt-b-79-ex2",
    "Wie ist deine Nummer?": "pt-t-95-ex1",
    "Wie ist deine Nummer, für den Notfall?": "pt-t-95-ex2",
    "Bitte prüfen Sie die Rechnung.": "pt-p-77-ex1",
    "Bitte prüfen Sie die Angaben noch einmal.": "pt-p-77-ex2",
    "Ich hole am Freitag das Paket am Bahnhof ab.": "pt-d-55-ex1",
    "Ich hole am Freitag die Rechnung am Bahnhof ab.": "pt-d-55-ex2",
    "Ich bin einverstanden.": "pt-b-80-ex1",
    "Damit bin ich ganz einverstanden.": "pt-b-80-ex2",
    "Ruf mich an, wenn du da bist.": "pt-t-96-ex1",
    "Ruf mich an, wenn du am Hotel bist.": "pt-t-96-ex2",
    "Ich habe die Rechnung geprüft.": "pt-p-78-ex1",
    "Ich habe die Rechnung geprüft, sie stimmt.": "pt-p-78-ex2",
    "Ich hole am Freitag die Schlüssel in der Innenstadt ab.": "pt-d-56-ex1",
    "Ich hole am Freitag das Formular in der Innenstadt ab.": "pt-d-56-ex2",
    "Ich bin dagegen.": "pt-b-81-ex1",
    "Da bin ich leider dagegen.": "pt-b-81-ex2",
    "Ich komme um acht.": "pt-t-97-ex1",
    "Ich komme später.": "pt-t-97-ex2",
    "Die Zahlung ist unterwegs.": "pt-p-79-ex1",
    "Die Zahlung ist unterwegs, bitte um Geduld.": "pt-p-79-ex2",
    "Ich hole am Freitag die Bestätigung im Supermarkt ab.": "pt-d-57-ex1",
    "Ich hole am Freitag die Karte im Supermarkt ab.": "pt-d-57-ex2",
    "Ich mache Sport.": "pt-b-82-ex1",
    "Ich mache Urlaub.": "pt-b-82-ex2",
    "Bis später, ich muss los.": "pt-t-98-ex1",
    "Bis später, ich muss leider los.": "pt-t-98-ex2",
    "Die Lieferung kommt am Dienstag.": "pt-p-80-ex1",
    "Die Lieferung kommt am Montagvormittag.": "pt-p-80-ex2",
    "Ich hole am Freitag das Paket in der Apotheke ab.": "pt-d-58-ex1",
    "Ich hole am Freitag die Rechnung in der Apotheke ab.": "pt-d-58-ex2",
    "Ich rufe meine Mutter an.": "pt-b-83-ex1",
    "Ich rufe dich morgen an.": "pt-b-83-ex2",
    "Können Sie mir ein Wasser bringen?": "pt-t-100-ex1",
    "Können Sie mir die Speisekarte bringen?": "pt-t-100-ex2",
    "Ich habe den Termin im Kalender.": "pt-p-81-ex1",
    "Ich habe den Termin im Kalender, ich komme.": "pt-p-81-ex2",
    "Ich hole am Freitag die Schlüssel zu Hause ab.": "pt-d-59-ex1",
    "Ich hole am Freitag das Formular zu Hause ab.": "pt-d-59-ex2",
    "Ich schreibe meiner Freundin.": "pt-b-84-ex1",
    "Ich schreibe dem Chef.": "pt-b-84-ex2",
    "Wo ist der Flughafen?": "pt-t-101-ex1",
    "Entschuldigung, wo ist der Flughafen?": "pt-t-101-ex2",
    "Ich erinnere Sie an den Termin.": "pt-p-82-ex1",
    "Ich erinnere Sie an die Zahlung.": "pt-p-82-ex2",
    "Ich hole am Freitag die Bestätigung im Büro ab.": "pt-d-60-ex1",
    "Ich hole am Freitag die Karte im Büro ab.": "pt-d-60-ex2",
    "Ich warte auf den Bus.": "pt-b-85-ex1",
    "Ich warte auf dich.": "pt-b-85-ex2",
    "Wo ist das Hotel?": "pt-t-102-ex1",
    "Entschuldigung, wo ist das Hotel?": "pt-t-102-ex2",
    "Am besten per E-Mail.": "pt-p-83-ex1",
    "Am besten per E-Mail, dann haben wir es schriftlich.": "pt-p-83-ex2",
    "Ich hole am Wochenende das Paket am Bahnhof ab.": "pt-d-61-ex1",
    "Ich hole am Wochenende die Rechnung am Bahnhof ab.": "pt-d-61-ex2",
    "Ich helfe meiner Mutter.": "pt-b-86-ex1",
    "Ich helfe dir gern.": "pt-b-86-ex2",
    "Wo ist die Apotheke?": "pt-t-103-ex1",
    "Entschuldigung, wo ist die Apotheke?": "pt-t-103-ex2",
    "Können Sie mir das schriftlich geben?": "pt-p-84-ex1",
    "Können Sie mir das schriftlich per E-Mail geben?": "pt-p-84-ex2",
    "Ich hole am Wochenende die Schlüssel in der Innenstadt ab.": "pt-d-62-ex1",
    "Ich hole am Wochenende das Formular in der Innenstadt ab.": "pt-d-62-ex2",
    "Ich bitte um Hilfe.": "pt-b-87-ex1",
    "Ich bitte um einen Termin.": "pt-b-87-ex2",
    "Wo ist das Restaurant?": "pt-t-105-ex1",
    "Entschuldigung, wo ist das Restaurant?": "pt-t-105-ex2",
    "Ich bestätige den Termin.": "pt-p-85-ex1",
    "Ich bestätige den Termin für Donnerstag.": "pt-p-85-ex2",
    "Ich hole am Wochenende die Bestätigung im Supermarkt ab.": "pt-d-63-ex1",
    "Ich hole am Wochenende die Karte im Supermarkt ab.": "pt-d-63-ex2",
    "Ich versuche es noch mal.": "pt-b-88-ex1",
    "Ich versuche zu schlafen.": "pt-b-88-ex2",
    "Wo ist die Bank?": "pt-t-106-ex1",
    "Entschuldigung, wo ist die Bank?": "pt-t-106-ex2",
    "Der Termin passt mir gut.": "pt-p-86-ex1",
    "Der Termin passt mir gut, vielen Dank.": "pt-p-86-ex2",
    "Ich hole am Wochenende das Paket in der Apotheke ab.": "pt-d-64-ex1",
    "Ich hole am Wochenende die Rechnung in der Apotheke ab.": "pt-d-64-ex2",
    "Ich beginne die Arbeit.": "pt-b-89-ex1",
    "Ich beginne um neun.": "pt-b-89-ex2",
    "Wo ist das Museum?": "pt-t-107-ex1",
    "Entschuldigung, wo ist das Museum?": "pt-t-107-ex2",
    "Der Termin passt mir leider nicht.": "pt-p-87-ex1",
    "Der Termin passt mir leider nicht, geht es auch am Mittwoch?": "pt-p-87-ex2",
    "Ich hole am Wochenende die Schlüssel zu Hause ab.": "pt-d-65-ex1",
    "Ich hole am Wochenende das Formular zu Hause ab.": "pt-d-65-ex2",
    "Ich höre auf zu rauchen.": "pt-b-90-ex1",
    "Ich höre jetzt auf.": "pt-b-90-ex2",
    "Wo ist der Markt?": "pt-t-108-ex1",
    "Entschuldigung, wo ist der Markt?": "pt-t-108-ex2",
    "Könnten Sie mir bitte helfen?": "pt-p-88-ex1",
    "Könnten Sie mir bitte beim Ausfüllen helfen?": "pt-p-88-ex2",
    "Ich hole am Wochenende die Bestätigung im Büro ab.": "pt-d-66-ex1",
    "Ich hole am Wochenende die Karte im Büro ab.": "pt-d-66-ex2",
    "Ich mache das Licht an.": "pt-b-91-ex1",
    "Ich mache den Fernseher an.": "pt-b-91-ex2",
    "Wo ist der Bahnhof, bitte?": "pt-t-110-ex1",
    "Entschuldigung, wo ist der Bahnhof, bitte?": "pt-t-110-ex2",
    "Ich danke Ihnen für Ihre Geduld.": "pt-p-89-ex1",
    "Ich danke Ihnen für Ihre Geduld und Ihr Verständnis.": "pt-p-89-ex2",
    "Ich hole nächste Woche das Paket am Bahnhof ab.": "pt-d-67-ex1",
    "Ich hole nächste Woche die Rechnung am Bahnhof ab.": "pt-d-67-ex2",
    "Ich mache das Licht aus.": "pt-b-92-ex1",
    "Ich mache mein Handy aus.": "pt-b-92-ex2",
    "Wo ist der Flughafen, bitte?": "pt-t-111-ex1",
    "Entschuldigung, wo ist der Flughafen, bitte?": "pt-t-111-ex2",
    "Danke für Ihr Verständnis.": "pt-p-90-ex1",
    "Danke für Ihr Verständnis — ich melde mich morgen.": "pt-p-90-ex2",
    "Ich hole nächste Woche die Schlüssel in der Innenstadt ab.": "pt-d-68-ex1",
    "Ich hole nächste Woche das Formular in der Innenstadt ab.": "pt-d-68-ex2",
    "Ich ziehe meine Jacke an.": "pt-b-93-ex1",
    "Ich ziehe die Schuhe an.": "pt-b-93-ex2",
    "Wo ist das Hotel, bitte?": "pt-t-112-ex1",
    "Entschuldigung, wo ist das Hotel, bitte?": "pt-t-112-ex2",
    "Es tut mir leid für die Umstände.": "pt-p-91-ex1",
    "Es tut mir leid für die Umstände — ich kümmere mich darum.": "pt-p-91-ex2",
    "Ich hole nächste Woche die Bestätigung im Supermarkt ab.": "pt-d-69-ex1",
    "Ich hole nächste Woche die Karte im Supermarkt ab.": "pt-d-69-ex2",
    "Ich stehe um sechs auf.": "pt-b-94-ex1",
    "Ich stehe früh auf.": "pt-b-94-ex2",
    "Wo ist die Apotheke, bitte?": "pt-t-113-ex1",
    "Entschuldigung, wo ist die Apotheke, bitte?": "pt-t-113-ex2",
    "Ich wünsche Ihnen einen schönen Tag.": "pt-p-92-ex1",
    "Ich wünsche Ihnen einen schönen Tag, auf Wiedersehen.": "pt-p-92-ex2",
    "Ich hole nächste Woche das Paket in der Apotheke ab.": "pt-d-70-ex1",
    "Ich hole nächste Woche die Rechnung in der Apotheke ab.": "pt-d-70-ex2",
    "Ich sehe einen Vogel.": "pt-b-95-ex1",
    "Ich sehe dich!": "pt-b-95-ex2",
    "Wo ist der Supermarkt, bitte?": "pt-t-114-ex1",
    "Entschuldigung, wo ist der Supermarkt, bitte?": "pt-t-114-ex2",
    "Ich wünsche Ihnen ein schönes Wochenende.": "pt-p-93-ex1",
    "Ich wünsche Ihnen ein schönes Wochenende und vielen Dank.": "pt-p-93-ex2",
    "Ich hole nächste Woche die Schlüssel zu Hause ab.": "pt-d-71-ex1",
    "Ich hole nächste Woche das Formular zu Hause ab.": "pt-d-71-ex2",
    "Ich bin zu Hause.": "pt-b-96-ex1",
    "Ich bin im Büro.": "pt-b-96-ex2",
    "Wo ist die Haltestelle, bitte?": "pt-t-115-ex1",
    "Entschuldigung, wo ist die Haltestelle, bitte?": "pt-t-115-ex2",
    "Auf Wiederhören.": "pt-p-94-ex1",
    "Auf Wiederhören, vielen Dank für Ihren Anruf.": "pt-p-94-ex2",
    "Ich hole nächste Woche die Bestätigung im Büro ab.": "pt-d-72-ex1",
    "Ich hole nächste Woche die Karte im Büro ab.": "pt-d-72-ex2",
    "Ich bin gleich zurück.": "pt-b-97-ex1",
    "Ich bin gleich wieder da.": "pt-b-97-ex2",
    "Wo ist das Restaurant, bitte?": "pt-t-116-ex1",
    "Entschuldigung, wo ist das Restaurant, bitte?": "pt-t-116-ex2",
    "Bis zum Termin.": "pt-p-95-ex1",
    "Bis zum Termin am Montag.": "pt-p-95-ex2",
    "Kannst du heute das Paket mitbringen?": "pt-d-73-ex1",
    "Kannst du heute die Rechnung mitbringen?": "pt-d-73-ex2",
    "Ich komme gleich.": "pt-b-98-ex1",
    "Ich komme sofort.": "pt-b-98-ex2",
    "Wo ist die Bank, bitte?": "pt-t-117-ex1",
    "Entschuldigung, wo ist die Bank, bitte?": "pt-t-117-ex2",
    "Alles Gute für Sie.": "pt-p-96-ex1",
    "Alles Gute für Sie und Ihre Familie.": "pt-p-96-ex2",
    "Kannst du morgen die Schlüssel mitbringen?": "pt-d-74-ex1",
    "Kannst du morgen das Formular mitbringen?": "pt-d-74-ex2",
    "Das gefällt mir sehr.": "pt-b-99-ex1",
    "Das gefällt mir nicht.": "pt-b-99-ex2",
    "Wo ist das Museum, bitte?": "pt-t-118-ex1",
    "Entschuldigung, wo ist das Museum, bitte?": "pt-t-118-ex2",
    "Herzlichen Glückwunsch zum Geburtstag!": "pt-p-97-ex1",
    "Herzlichen Glückwunsch zum neuen Job!": "pt-p-97-ex2",
    "Kannst du am Montag die Bestätigung mitbringen?": "pt-d-75-ex1",
    "Kannst du am Montag die Karte mitbringen?": "pt-d-75-ex2",
    "Wie bitte?": "pt-b-100-ex1",
    "Wie bitte, kannst du das wiederholen?": "pt-b-100-ex2",
    "Wo ist der Markt, bitte?": "pt-t-119-ex1",
    "Entschuldigung, wo ist der Markt, bitte?": "pt-t-119-ex2",
    "Viel Erfolg bei der Prüfung!": "pt-p-98-ex1",
    "Viel Erfolg bei dem Projekt!": "pt-p-98-ex2",
    "Kannst du am Freitag das Paket mitbringen?": "pt-d-76-ex1",
    "Kannst du am Freitag die Rechnung mitbringen?": "pt-d-76-ex2",
    "Ich möchte heute schwimmen.": "pt-b-101-ex1",
    "Ich möchte heute schlafen.": "pt-b-101-ex2",
    "Wo ist die U-Bahn, bitte?": "pt-t-120-ex1",
    "Entschuldigung, wo ist die U-Bahn, bitte?": "pt-t-120-ex2",
    "Gute Besserung.": "pt-p-99-ex1",
    "Gute Besserung, ruh dich aus!": "pt-p-99-ex2",
    "Kannst du am Wochenende die Schlüssel mitbringen?": "pt-d-77-ex1",
    "Kannst du am Wochenende das Formular mitbringen?": "pt-d-77-ex2",
    "Ich möchte morgen arbeiten.": "pt-b-102-ex1",
    "Ich möchte morgen lesen.": "pt-b-102-ex2",
    "Fährt der Zug nach Berlin?": "pt-t-121-ex1",
    "Entschuldigung, fährt der Zug nach Berlin?": "pt-t-121-ex2",
    "Schöne Grüße an deine Mutter!": "pt-p-100-ex1",
    "Schöne Grüße an Ihre Familie!": "pt-p-100-ex2",
    "Kannst du nächste Woche die Bestätigung mitbringen?": "pt-d-78-ex1",
    "Kannst du nächste Woche die Karte mitbringen?": "pt-d-78-ex2",
    "Ich möchte jetzt kochen.": "pt-b-103-ex1",
    "Ich möchte jetzt laufen.": "pt-b-103-ex2",
    "Fährt der Zug nach München?": "pt-t-122-ex1",
    "Entschuldigung, fährt der Zug nach München?": "pt-t-122-ex2",
    "Könnten Sie mir die Rechnung schicken?": "pt-p-101-ex1",
    "Entschuldigung, könnten Sie mir die Rechnung schicken?": "pt-p-101-ex2",
    "Ich brauche heute eine Stunde für das Paket.": "pt-d-79-ex1",
    "Ich brauche heute zwei Stunden für die Rechnung.": "pt-d-79-ex2",
    "Ich möchte am Montag tanzen.": "pt-b-104-ex1",
    "Ich möchte am Montag singen.": "pt-b-104-ex2",
    "Fährt der Zug nach Hamburg?": "pt-t-123-ex1",
    "Entschuldigung, fährt der Zug nach Hamburg?": "pt-t-123-ex2",
    "Könnten Sie mir die Bestätigung schicken?": "pt-p-102-ex1",
    "Entschuldigung, könnten Sie mir die Bestätigung schicken?": "pt-p-102-ex2",
    "Ich brauche morgen einen Tag für die Schlüssel.": "pt-d-80-ex1",
    "Ich brauche morgen drei Tage für das Formular.": "pt-d-80-ex2",
    "Ich möchte heute Abend spielen.": "pt-b-105-ex1",
    "Ich möchte heute Abend reisen.": "pt-b-105-ex2",
    "Fährt der Zug nach Wien?": "pt-t-124-ex1",
    "Entschuldigung, fährt der Zug nach Wien?": "pt-t-124-ex2",
    "Könnten Sie mir einen Termin geben?": "pt-p-103-ex1",
    "Entschuldigung, könnten Sie mir einen Termin geben?": "pt-p-103-ex2",
    "Ich brauche am Montag eine Woche für die Bestätigung.": "pt-d-81-ex1",
    "Ich brauche am Montag einen Monat für die Karte.": "pt-d-81-ex2",
    "Ich möchte nächste Woche lernen.": "pt-b-106-ex1",
    "Ich möchte nächste Woche warten.": "pt-b-106-ex2",
    "Fährt der Zug nach Zürich?": "pt-t-125-ex1",
    "Entschuldigung, fährt der Zug nach Zürich?": "pt-t-125-ex2",
    "Könnten Sie mir das Formular schicken?": "pt-p-104-ex1",
    "Entschuldigung, könnten Sie mir das Formular schicken?": "pt-p-104-ex2",
    "Ich brauche am Freitag eine Stunde für das Paket.": "pt-d-82-ex1",
    "Ich brauche am Freitag zwei Stunden für die Rechnung.": "pt-d-82-ex2",
    "Ich möchte am Wochenende helfen.": "pt-b-107-ex1",
    "Ich möchte am Wochenende bezahlen.": "pt-b-107-ex2",
    "Fährt der Zug nach Frankfurt?": "pt-t-126-ex1",
    "Entschuldigung, fährt der Zug nach Frankfurt?": "pt-t-126-ex2",
    "Könnten Sie mir die Adresse nennen?": "pt-p-105-ex1",
    "Entschuldigung, könnten Sie mir die Adresse nennen?": "pt-p-105-ex2",
    "Ich brauche am Wochenende einen Tag für die Schlüssel.": "pt-d-83-ex1",
    "Ich brauche am Wochenende drei Tage für das Formular.": "pt-d-83-ex2",
    "Ich möchte jeden Tag frühstücken.": "pt-b-108-ex1",
    "Ich möchte jeden Tag einkaufen.": "pt-b-108-ex2",
    "Fährt der Zug nach Köln?": "pt-t-127-ex1",
    "Entschuldigung, fährt der Zug nach Köln?": "pt-t-127-ex2",
    "Könnten Sie mir einen Rabatt geben?": "pt-p-106-ex1",
    "Entschuldigung, könnten Sie mir einen Rabatt geben?": "pt-p-106-ex2",
    "Ich brauche nächste Woche eine Woche für die Bestätigung.": "pt-d-84-ex1",
    "Ich brauche nächste Woche einen Monat für die Karte.": "pt-d-84-ex2",
    "Ich möchte gleich anrufen.": "pt-b-109-ex1",
    "Ich möchte gleich aufräumen.": "pt-b-109-ex2",
    "Fährt der Zug nach Busan?": "pt-t-128-ex1",
    "Entschuldigung, fährt der Zug nach Busan?": "pt-t-128-ex2",
    "Könnten Sie mir die Lieferung bestätigen?": "pt-p-107-ex1",
    "Entschuldigung, könnten Sie mir die Lieferung bestätigen?": "pt-p-107-ex2",
    "Ich gebe dem Vermieter heute das Paket zurück.": "pt-d-85-ex1",
    "Ich gebe dem Vermieter heute die Rechnung zurück.": "pt-d-85-ex2",
    "Ich möchte bald spazieren gehen.": "pt-b-110-ex1",
    "Ich möchte bald Fahrrad fahren.": "pt-b-110-ex2",
    "Fährt der Bus nach Berlin?": "pt-t-129-ex1",
    "Entschuldigung, fährt der Bus nach Berlin?": "pt-t-129-ex2",
    "Könnten Sie mir die Zahlungsfrist verlängern?": "pt-p-108-ex1",
    "Entschuldigung, könnten Sie mir die Zahlungsfrist verlängern?": "pt-p-108-ex2",
    "Ich gebe der Nachbarin heute die Schlüssel zurück.": "pt-d-86-ex1",
    "Ich gebe der Nachbarin heute das Formular zurück.": "pt-d-86-ex2",
    "Ich möchte morgens schwimmen.": "pt-b-111-ex1",
    "Ich möchte morgens schlafen.": "pt-b-111-ex2",
    "Fährt der Bus nach München?": "pt-t-130-ex1",
    "Entschuldigung, fährt der Bus nach München?": "pt-t-130-ex2",
    "Könnten Sie mir weitere Informationen geben?": "pt-p-109-ex1",
    "Entschuldigung, könnten Sie mir weitere Informationen geben?": "pt-p-109-ex2",
    "Ich gebe dem Kollegen heute die Bestätigung zurück.": "pt-d-87-ex1",
    "Ich gebe dem Kollegen heute die Karte zurück.": "pt-d-87-ex2",
    "Ich möchte abends arbeiten.": "pt-b-112-ex1",
    "Ich möchte abends lesen.": "pt-b-112-ex2",
    "Fährt der Bus nach Hamburg?": "pt-t-131-ex1",
    "Entschuldigung, fährt der Bus nach Hamburg?": "pt-t-131-ex2",
    "Könnten Sie mir Ihren Namen nennen?": "pt-p-110-ex1",
    "Entschuldigung, könnten Sie mir Ihren Namen nennen?": "pt-p-110-ex2",
    "Ich gebe der Bank heute das Paket zurück.": "pt-d-88-ex1",
    "Ich gebe der Bank heute die Rechnung zurück.": "pt-d-88-ex2",
    "Ich will heute kochen.": "pt-b-113-ex1",
    "Ich will heute laufen.": "pt-b-113-ex2",
    "Fährt der Bus nach Wien?": "pt-t-132-ex1",
    "Entschuldigung, fährt der Bus nach Wien?": "pt-t-132-ex2",
    "Könnten Sie mir die Unterlagen zusenden?": "pt-p-111-ex1",
    "Entschuldigung, könnten Sie mir die Unterlagen zusenden?": "pt-p-111-ex2",
    "Ich gebe dem Hausmeister heute die Schlüssel zurück.": "pt-d-89-ex1",
    "Ich gebe dem Hausmeister heute das Formular zurück.": "pt-d-89-ex2",
    "Ich will morgen tanzen.": "pt-b-114-ex1",
    "Ich will morgen singen.": "pt-b-114-ex2",
    "Fährt der Bus nach Zürich?": "pt-t-133-ex1",
    "Entschuldigung, fährt der Bus nach Zürich?": "pt-t-133-ex2",
    "Könnten Sie bitte Platz nehmen?": "pt-p-112-ex1",
    "Entschuldigung, könnten Sie bitte Platz nehmen?": "pt-p-112-ex2",
    "Ich gebe der Verkäuferin heute die Bestätigung zurück.": "pt-d-90-ex1",
    "Ich gebe der Verkäuferin heute die Karte zurück.": "pt-d-90-ex2",
    "Ich will jetzt spielen.": "pt-b-115-ex1",
    "Ich will jetzt reisen.": "pt-b-115-ex2",
    "Fährt der Bus nach Frankfurt?": "pt-t-134-ex1",
    "Entschuldigung, fährt der Bus nach Frankfurt?": "pt-t-134-ex2",
    "Könnten Sie bitte kurz warten?": "pt-p-113-ex1",
    "Entschuldigung, könnten Sie bitte kurz warten?": "pt-p-113-ex2",
    "Ich gebe dem Vermieter morgen das Paket zurück.": "pt-d-91-ex1",
    "Ich gebe dem Vermieter morgen die Rechnung zurück.": "pt-d-91-ex2",
    "Ich will am Montag lernen.": "pt-b-116-ex1",
    "Ich will am Montag warten.": "pt-b-116-ex2",
    "Fährt der Bus nach Köln?": "pt-t-135-ex1",
    "Entschuldigung, fährt der Bus nach Köln?": "pt-t-135-ex2",
    "Könnten Sie bitte das wiederholen?": "pt-p-114-ex1",
    "Entschuldigung, könnten Sie bitte das wiederholen?": "pt-p-114-ex2",
    "Ich gebe der Nachbarin morgen die Schlüssel zurück.": "pt-d-92-ex1",
    "Ich gebe der Nachbarin morgen das Formular zurück.": "pt-d-92-ex2",
    "Ich will heute Abend helfen.": "pt-b-117-ex1",
    "Ich will heute Abend bezahlen.": "pt-b-117-ex2",
    "Fährt der Bus nach Busan?": "pt-t-136-ex1",
    "Entschuldigung, fährt der Bus nach Busan?": "pt-t-136-ex2",
    "Könnten Sie bitte das aufschreiben?": "pt-p-115-ex1",
    "Entschuldigung, könnten Sie bitte das aufschreiben?": "pt-p-115-ex2",
    "Ich gebe dem Kollegen morgen die Bestätigung zurück.": "pt-d-93-ex1",
    "Ich gebe dem Kollegen morgen die Karte zurück.": "pt-d-93-ex2",
    "Ich will nächste Woche frühstücken.": "pt-b-118-ex1",
    "Ich will nächste Woche einkaufen.": "pt-b-118-ex2",
    "Fährt die U-Bahn nach Berlin?": "pt-t-137-ex1",
    "Entschuldigung, fährt die U-Bahn nach Berlin?": "pt-t-137-ex2",
    "Dein Lachen ist einfach ansteckend.": "rz-cute-11",
    "Ich könnte dir stundenlang zuhören.": "rz-cute-12",
    "Mit dir wird selbst ein grauer Tag heller.": "rz-cute-13",
    "Deine Augen haben etwas Beruhigendes.": "rz-cute-14",
    "Du siehst in Jogginghose genauso süß aus.": "rz-cute-15",
    "Ich liebe es, wie du Geschichten erzählst.": "rz-cute-16",
    "Du schaffst mehr, als du denkst.": "rz-cute-17",
    "Dein Lächeln ist mein Lieblingsanblick.": "rz-cute-18",
    "Ich mag deine kleinen Aufmerksamkeiten.": "rz-cute-19",
    "Du bist mein Sonnenschein am Morgen.": "rz-cute-20",
    "Du bist der liebste Mensch, den ich kenne.": "rz-cute-21",
    "Mit dir vergeht die Zeit viel zu schnell.": "rz-cute-22",
    "Du hast ein Herz aus Gold.": "rz-cute-23",
    "Du findest immer die richtigen Worte.": "rz-cute-24",
    "Ich bin einfach gern in deiner Nähe.": "rz-cute-25",
    "Deine Hand passt perfekt in meine.": "rz-cute-26",
    "Du bist mein Lieblingsort.": "rz-cute-27",
    "Ich mag, wie du dich um andere kümmerst.": "rz-cute-28",
    "Du bringst mich zum Lächeln, ohne es zu versuchen.": "rz-cute-29",
    "Dein Lächeln steckt richtig an.": "rz-cute-30",
    "Ich liebe deine Begeisterung für die kleinen Dinge.": "rz-cute-31",
    "Wir zwei sind ein echtes Team.": "rz-cute-32",
    "Du bist mein liebster Mensch auf der Welt.": "rz-cute-33",
    "Ich freue mich immer, dich zu sehen.": "rz-cute-34",
    "Wollen wir auf das gute Ende mit einem Drink anstoßen?": "rz-smooth-11",
    "Zeigst du mir deinen Lieblingsort in der Stadt?": "rz-smooth-12",
    "Ich spendiere dir das Dessert, wenn du mir von deiner besten Reise erzählst.": "rz-smooth-13",
    "Hast du eine Stunde für einen Kaffee?": "rz-smooth-14",
    "Setzen wir das Gespräch heute Abend am Telefon fort?": "rz-smooth-15",
    "Was hältst du von diesem Restaurant? Probieren wir es aus.": "rz-smooth-16",
    "Ich kenne eine schöne Bar — kommst du mit?": "rz-smooth-17",
    "Was machst du morgen Abend?": "rz-smooth-18",
    "Lass uns das mal persönlich besprechen, sonst schreiben wir ewig.": "rz-smooth-19",
    "Warst du schon mal dort? Dann gehen wir zusammen hin.": "rz-smooth-20",
    "Gibst du mir deine Nummer? Ich schicke dir den Link.": "rz-smooth-21",
    "Ich gehe ins Kino — willst du mitkommen?": "rz-smooth-22",
    "Treffen wir uns um acht vor dem Café?": "rz-smooth-23",
    "Ich würde dich gern mal ohne die ganze Gruppe sehen.": "rz-smooth-24",
    "Hast du am Sonntag Zeit für einen Brunch?": "rz-smooth-25",
    "Trinken wir noch einen, bevor du gehst?": "rz-smooth-26",
    "Zu zweit macht es doch viel mehr Spaß, oder?": "rz-smooth-27",
    "Ich lade dich zum Essen ein — ich kenne da ein gutes Lokal.": "rz-smooth-28",
    "Gehen wir zusammen bis zur Haltestelle?": "rz-smooth-29",
    "Zeigst du mir bei einem Kaffee deine Lieblingsplaylist?": "rz-smooth-30",
    "Ich schicke dir meine Adresse — wann passt es dir?": "rz-smooth-31",
    "Machen wir das am Donnerstag fest?": "rz-smooth-32",
    "Ich schulde dir noch ein Abendessen — wann passt es dir?": "rz-smooth-33",
    "Ihre Anwesenheit hat diesen Abend besonders gemacht.": "rz-classy-11",
    "Sie haben eine beeindruckende Bildung.": "rz-classy-12",
    "Ich würde Sie sehr gern zum Abendessen einladen.": "rz-classy-13",
    "Es wäre mir eine Ehre, Sie wiederzusehen.": "rz-classy-14",
    "Sie haben eine sehr angenehme Stimme.": "rz-classy-15",
    "Ihre Eleganz wirkt ganz natürlich.": "rz-classy-16",
    "So aufmerksame Menschen trifft man selten.": "rz-classy-17",
    "Sie haben eine sehr elegante Art, die Dinge zu sehen.": "rz-classy-18",
    "Darf ich Ihnen ein Getränk anbieten?": "rz-classy-19",
    "Darf ich Sie ein Stück begleiten?": "rz-classy-20",
    "Sie sind eine ausgesprochen angenehme Gesellschaft.": "rz-classy-21",
    "Ihre Arbeit verdient mehr Anerkennung.": "rz-classy-22",
    "Ihre Worte haben mich sehr berührt.": "rz-classy-23",
    "Es wäre mir ein Vergnügen, Sie näher kennenzulernen.": "rz-classy-24",
    "Sie haben ein sehr gewinnendes Lächeln.": "rz-classy-25",
    "Ich hoffe, wir sehen uns bald wieder.": "rz-classy-26",
    "Ihr Werdegang ist wirklich beeindruckend.": "rz-classy-27",
    "Ich würde unser Gespräch gern bei einem Kaffee fortsetzen.": "rz-classy-28",
    "Sie haben ein besonderes Talent für Worte.": "rz-classy-29",
    "Ihr Blick ist sehr ausdrucksstark.": "rz-classy-30",
    "Ich würde mich freuen, Sie nächste Woche wiederzusehen.": "rz-classy-31",
    "Sie haben diesem Treffen eine angenehme Energie gegeben.": "rz-classy-32",
    "Vielen Dank für dieses bereichernde Gespräch.": "rz-classy-33",
    "Gibst du mir mal das Salz rüber?": "vb-family-01-cas",
    "Könntest du mir bitte das Salz geben?": "vb-family-01-pol",
    "Würden Sie mir bitte das Salz reichen?": "vb-family-01-for",
    "Mama, ich komm heute später heim.": "vb-family-02-cas",
    "Mama, ich werde heute etwas später nach Hause kommen.": "vb-family-02-pol",
    "Ich möchte Ihnen mitteilen, dass ich heute erst später nach Hause komme.": "vb-family-02-for",
    "Danke für das Geschenk, Tante Mia!": "vb-family-03-cas",
    "Vielen Dank für das schöne Geschenk, Tante Mia.": "vb-family-03-pol",
    "Ich möchte Ihnen herzlich für das Geschenk danken.": "vb-family-03-for",
    "Kannst du am Samstag auf die Kinder aufpassen?": "vb-family-04-cas",
    "Könntest du am Samstag bitte auf die Kinder aufpassen?": "vb-family-04-pol",
    "Wären Sie so freundlich, am Samstag auf die Kinder aufzupassen?": "vb-family-04-for",
    "Kommt ihr am Sonntag zum Essen?": "vb-family-05-cas",
    "Wir würden uns freuen, wenn ihr am Sonntag zum Essen kommt.": "vb-family-05-pol",
    "Wir laden Sie herzlich zum Abendessen am Sonntag ein.": "vb-family-05-for",
    "Hey, hast du mal kurz einen Bohrer für mich?": "vb-neighbor-01-cas",
    "Entschuldigung, könnten Sie mir kurz einen Bohrer leihen?": "vb-neighbor-01-pol",
    "Wären Sie so freundlich, mir Ihren Bohrer für kurze Zeit zu leihen?": "vb-neighbor-01-for",
    "Ich hab dein Paket angenommen, ist bei mir.": "vb-neighbor-02-cas",
    "Ihr Paket ist angekommen, ich habe es für Sie angenommen.": "vb-neighbor-02-pol",
    "Ihr Paket wurde bei mir abgegeben; ich habe es selbstverständlich aufbewahrt.": "vb-neighbor-02-for",
    "Kommst du mal auf einen Kaffee rüber?": "vb-neighbor-03-cas",
    "Möchten Sie nicht einmal auf einen Kaffee vorbeikommen?": "vb-neighbor-03-pol",
    "Ich würde mich freuen, Sie einmal zu einem Kaffee bei uns begrüßen zu dürfen.": "vb-neighbor-03-for",
    "Gießt du mir im Urlaub die Blumen?": "vb-neighbor-04-cas",
    "Könnten Sie in meinem Urlaub die Blumen gießen?": "vb-neighbor-04-pol",
    "Wären Sie so freundlich, während meines Urlaubs meine Blumen zu gießen?": "vb-neighbor-04-for",
    "Dir auch ein schönes Wochenende, bis Montag!": "vb-neighbor-05-cas",
    "Ich wünsche Ihnen ein schönes Wochenende!": "vb-neighbor-05-pol",
    "Ich wünsche Ihnen ein erholsames Wochenende und einen angenehmen Start in die neue Woche.": "vb-neighbor-05-for",
    "Was kostet das hier denn?": "vb-shopping-01-cas",
    "Könnten Sie mir bitte sagen, was das kostet?": "vb-shopping-01-pol",
    "Dürfte ich Sie fragen, wie viel dieser Artikel kostet?": "vb-shopping-01-for",
    "Habt ihr das auch in größer?": "vb-shopping-02-cas",
    "Haben Sie dieses Kleidungsstück auch in einer anderen Größe?": "vb-shopping-02-pol",
    "Würden Sie nachsehen, ob es diesen Artikel in einer weiteren Größe gibt?": "vb-shopping-02-for",
    "Kann ich das mal anprobieren?": "vb-shopping-03-cas",
    "Könnte ich das bitte einmal anprobieren?": "vb-shopping-03-pol",
    "Darf ich diesen Artikel zur Anprobe in die Kabine mitnehmen?": "vb-shopping-03-for",
    "Kannst du am Preis noch was machen?": "vb-shopping-04-cas",
    "Wäre beim Preis eventuell noch etwas möglich?": "vb-shopping-04-pol",
    "Ich würde gern fragen, ob ein Nachlass auf den Preis möglich wäre.": "vb-shopping-04-for",
    "Ich guck mich nur um, danke.": "vb-shopping-05-cas",
    "Vielen Dank, ich schaue mich nur ein wenig um.": "vb-shopping-05-pol",
    "Vielen Dank, ich möchte mich vorerst nur informieren.": "vb-shopping-05-for",
    "Entschuldige, wie komme ich zur Altstadt?": "vb-travel-01-cas",
    "Entschuldigung, könnten Sie mir sagen, wie ich zur Altstadt komme?": "vb-travel-01-pol",
    "Entschuldigen Sie, würden Sie mir freundlicherweise den Weg zur Altstadt beschreiben?": "vb-travel-01-for",
    "Na, bist du auch auf Tour hier?": "vb-travel-02-cas",
    "Sind Sie auch von weit her angereist?": "vb-travel-02-pol",
    "Darf ich fragen, ob Sie ebenfalls privat oder geschäftlich reisen?": "vb-travel-02-for",
    "Einmal die Bratwurst mit Brötchen, bitte.": "vb-travel-03-cas",
    "Ich hätte gern einmal die Bratwurst mit Brötchen, bitte.": "vb-travel-03-pol",
    "Ich wünsche bitte eine Portion Bratwurst mit Brötchen.": "vb-travel-03-for",
    "Kann ich mein Handy hier kurz laden?": "vb-travel-04-cas",
    "Könnte ich mein Handy hier bitte kurz aufladen?": "vb-travel-04-pol",
    "Würden Sie mir erlauben, mein Mobiltelefon hier kurz aufzuladen?": "vb-travel-04-for",
    "War super mit euch, bis bald!": "vb-travel-05-cas",
    "Es war sehr schön mit Ihnen, auf Wiedersehen!": "vb-travel-05-pol",
    "Es war mir ein Vergnügen; ich wünsche Ihnen noch eine angenehme Reise.": "vb-travel-05-for",
    "Ich hab echt üble Kopfschmerzen.": "vb-health-01-cas",
    "Ich habe leider ziemlich starke Kopfschmerzen.": "vb-health-01-pol",
    "Ich leide seit heute Morgen unter Kopfschmerzen.": "vb-health-01-for",
    "Ich bin krank, ich bleib heute zu Hause.": "vb-health-02-cas",
    "Ich fühle mich nicht gut und bleibe heute zu Hause.": "vb-health-02-pol",
    "Ich muss mich für heute krankmelden und bitte um Ihr Verständnis.": "vb-health-02-for",
    "Hast du was gegen Husten?": "vb-health-03-cas",
    "Könnten Sie mir etwas gegen Husten empfehlen?": "vb-health-03-pol",
    "Ich bitte um eine Empfehlung für ein Mittel gegen meinen Husten.": "vb-health-03-for",
    "Ruh dich mal aus, du siehst müde aus.": "vb-health-04-cas",
    "Sie sollten sich einmal ausruhen, Sie sehen müde aus.": "vb-health-04-pol",
    "Ich empfehle Ihnen, sich ausgiebig zu erholen, Sie wirken erschöpft.": "vb-health-04-for",
    "Mir geht's wieder echt gut!": "vb-health-05-cas",
    "Mir geht es wieder deutlich besser, vielen Dank.": "vb-health-05-pol",
    "Ich fühle mich inzwischen wieder wesentlich besser, vielen Dank für Ihre Fürsorge.": "vb-health-05-for",
    "Da bin ich echt anderer Meinung.": "vb-opinion-01-cas",
    "Da bin ich etwas anderer Meinung.": "vb-opinion-01-pol",
    "Ich muss Ihnen in diesem Punkt leider widersprechen.": "vb-opinion-01-for",
    "Coole Idee, ich bin dabei!": "vb-opinion-02-cas",
    "Die Idee gefällt mir sehr gut.": "vb-opinion-02-pol",
    "Ihre Idee finde ich überaus überzeugend.": "vb-opinion-02-for",
    "Ich hab da echt keine Ahnung, ehrlich gesagt.": "vb-opinion-03-cas",
    "Ich bin mir da noch nicht ganz sicher.": "vb-opinion-03-pol",
    "Ich bin mir in dieser Frage noch nicht völlig gewiss.": "vb-opinion-03-for",
    "Der Film war echt der Hammer!": "vb-opinion-04-cas",
    "Der Film hat mir wirklich gut gefallen.": "vb-opinion-04-pol",
    "Der Film hat bei mir einen nachhaltigen Eindruck hinterlassen.": "vb-opinion-04-for",
    "Guter Punkt, da stimme ich dir zu!": "vb-opinion-05-cas",
    "Das ist ein sehr guter Punkt, da stimme ich Ihnen zu.": "vb-opinion-05-pol",
    "Dieser Einwand ist berechtigt; ich teile Ihre Einschätzung.": "vb-opinion-05-for",
    "Kommst du am Samstag zu meiner Party?": "vb-invitation-01-cas",
    "Hast du am Samstag Lust auf meine Party?": "vb-invitation-01-pol",
    "Ich würde mich freuen, Sie zu meiner Feier am Samstag einladen zu dürfen.": "vb-invitation-01-for",
    "Wollen wir mittags zusammen was essen gehen?": "vb-invitation-02-cas",
    "Hätten Sie Lust, gemeinsam mit mir zu Mittag zu essen?": "vb-invitation-02-pol",
    "Darf ich Sie zu einem gemeinsamen Mittagessen einladen?": "vb-invitation-02-for",
    "Na klar, ich bin dabei!": "vb-invitation-03-cas",
    "Sehr gern, vielen Dank für die Einladung.": "vb-invitation-03-pol",
    "Ich nehme die Einladung mit großem Vergnügen an.": "vb-invitation-03-for",
    "Schade, ich kann leider nicht.": "vb-invitation-04-cas",
    "Vielen Dank für die Einladung, leider kann ich nicht kommen.": "vb-invitation-04-pol",
    "Ich danke Ihnen verbindlich für die Einladung, muss jedoch mit Bedauern absagen.": "vb-invitation-04-for",
    "Darf ich meinen Freund mitbringen?": "vb-invitation-05-cas",
    "Wäre es in Ordnung, wenn ich jemanden mitbringe?": "vb-invitation-05-pol",
    "Gestatten Sie, dass ich meine Begleitung mitbringe?": "vb-invitation-05-for",
    "Das schmeckt echt mega, wow!": "vb-compliment-01-cas",
    "Das Essen schmeckt hervorragend, vielen Dank.": "vb-compliment-01-pol",
    "Ich möchte Ihnen sagen, dass das Mahl ausgezeichnet war.": "vb-compliment-01-for",
    "Super gemacht, das war echt stark!": "vb-compliment-02-cas",
    "Das haben Sie wirklich sehr gut gemacht.": "vb-compliment-02-pol",
    "Ich möchte Ihnen meine Anerkennung für Ihre hervorragende Arbeit aussprechen.": "vb-compliment-02-for",
    "Dein Outfit sieht echt klasse aus!": "vb-compliment-03-cas",
    "Ihr Outfit sieht sehr schick aus.": "vb-compliment-03-pol",
    "Erlauben Sie mir das Kompliment: Ihre Kleidung ist außergewöhnlich elegant.": "vb-compliment-03-for",
    "Dein Deutsch ist echt super!": "vb-compliment-04-cas",
    "Ihr Deutsch ist schon sehr gut.": "vb-compliment-04-pol",
    "Ihre Deutschkenntnisse sind bereits beeindruckend.": "vb-compliment-04-for",
    "Danke, das ist echt lieb von dir!": "vb-compliment-05-cas",
    "Vielen Dank, das freut mich sehr.": "vb-compliment-05-pol",
    "Herzlichen Dank, Ihr Kompliment ehrt mich sehr.": "vb-compliment-05-for",
    "Nee, danke, ich bleib beim Wasser.": "vb-refuse-01-cas",
    "Nein danke, ich verzichte auf Alkohol.": "vb-refuse-01-pol",
    "Ich danke Ihnen, doch ich möchte lieber darauf verzichten.": "vb-refuse-01-for",
    "Sorry, ich hab selbst grad nichts übrig.": "vb-refuse-02-cas",
    "Tut mir leid, ich kann Ihnen leider kein Geld leihen.": "vb-refuse-02-pol",
    "Ich bitte um Verständnis, dass ich Ihnen kein Darlehen gewähren kann.": "vb-refuse-02-for",
    "Sorry, dafür hab ich grad keine Zeit.": "vb-refuse-03-cas",
    "Das ist leider derzeit nicht möglich.": "vb-refuse-03-pol",
    "Leider sehe ich mich außerstande, diese Aufgabe zu übernehmen.": "vb-refuse-03-for",
    "Nee, diesmal nicht, aber danke!": "vb-refuse-04-cas",
    "Danke, aber diesmal muss ich leider verzichten.": "vb-refuse-04-pol",
    "Ich bedauere sehr, dass ich an Ihrer Veranstaltung nicht teilnehmen kann.": "vb-refuse-04-for",
    "Lass mich bitte gerade in Ruhe.": "vb-refuse-05-cas",
    "Bitte lassen Sie mich einen Moment allein.": "vb-refuse-05-pol",
    "Ich würde bitten, mir einen Augenblick der Ruhe zu gewähren.": "vb-refuse-05-for",
    "Hallo, ich hoffe, es geht dir gut.": "vb-online-01-cas",
    "Guten Tag, ich hoffe, es geht Ihnen gut.": "vb-online-01-pol",
    "Sehr geehrte Frau Berger, ich hoffe, Sie hatten eine angenehme Woche.": "vb-online-01-for",
    "Hast du meine Nachricht gesehen?": "vb-online-02-cas",
    "Hätten Sie einen Moment, meine Nachricht zu lesen?": "vb-online-02-pol",
    "Dürfte ich Sie bitten, meine Nachricht kurz zu prüfen?": "vb-online-02-for",
    "Ich meld mich später, bin grad unterwegs.": "vb-online-03-cas",
    "Ich melde mich später bei Ihnen, da ich gerade unterwegs bin.": "vb-online-03-pol",
    "Ich werde Ihnen zu einem späteren Zeitpunkt antworten, da ich derzeit unabkömmlich bin.": "vb-online-03-for",
    "Danke für die schnelle Antwort!": "vb-online-04-cas",
    "Vielen Dank für Ihre schnelle Rückmeldung.": "vb-online-04-pol",
    "Ich danke Ihnen vielmals für Ihre zügige Rückmeldung.": "vb-online-04-for",
    "Bis später, wir schreiben uns!": "vb-online-05-cas",
    "Schönen Tag noch, bis bald.": "vb-online-05-pol",
    "Ich wünsche Ihnen einen angenehmen Tag und verbleibe mit freundlichen Grüßen.": "vb-online-05-for",
    "Darf ich das als Handgepäck mitnehmen?": "sv-airport-035",
    "Ich bin auf dem Rückweg nach Hause.": "sv-immigration-036",
    "Was kostet das Zimmer pro Nacht?": "sv-hotel-035",
    "Wir sind vier Personen.": "sv-restaurant-034",
    "Kann ich ein Ticket beim Fahrer kaufen?": "sv-transport-034",
    "Einen Minztee, bitte.": "sv-cafe-035",
    "Welche Größe haben Sie?": "sv-shopping-037",
    "Ich habe Schnupfen.": "sv-hospital-034",
    "Mein Pass wurde gestohlen.": "sv-emergency-033",
    "Jeder zahlt für sich, bitte.": "sv-nightlife-032",
    "Was ist der Wert des Inhalts?": "sv-post-032",
    "Ist ein Stellplatz für das Auto dabei?": "sv-rent-032",
    "Ich möchte mir die Haare färben lassen.": "sv-salon-032",
    "Wo ist der Kartenverkauf?": "sv-boat-032",
    "Darf ich mit Hut hinein?": "sv-temple-032",
    "Ich möchte nachbestellen.": "sv-delivery-032",
    "Ich habe Vorfahrt gehabt.": "sv-accident-033",
    "Ich möchte meinen Aufenthaltstitel verlängern.": "sv-paperwork-032",
    "Ich darf kein Gluten essen.": "sv-wedding-031",
    "Wann ist die Überweisung angekommen?": "sv-bank-031",
    "Gibt es zusätzlichen Förderunterricht?": "sv-school-031",
    "Wo ist die Sauna?": "sv-gym-031",
    "Wann ist die Hauptuntersuchung fällig?": "sv-car-031",
    "Ich möchte etwas zur Anzeige bringen.": "sv-police-031",
    "Wann ist das Meeting?": "sv-office-031",
    "Welche Impfung braucht er noch?": "sv-vet-031",
    "Mein Paket ist nicht angekommen.": "sv-online-031",
    "Bitte ohne Eis, danke.": "sv-beach-031",
    "Wo können wir schwimmen?": "sv-camping-031",
    "Ist mein Rucksack zu groß?": "sv-airport-036",
    "Mein Rückflugticket habe ich hier.": "sv-immigration-037",
    "Ist das Frühstück inbegriffen?": "sv-hotel-036",
    "Kann ich die Speisekarte haben?": "sv-restaurant-035",
    "Ich brauche eine Tageskarte.": "sv-transport-035",
    "Einen Eistee, bitte.": "sv-cafe-036",
    "Ich habe Größe achtunddreißig.": "sv-shopping-038",
    "Ich bin erkältet.": "sv-hospital-035",
    "Hilfe, ich werde verfolgt.": "sv-emergency-034",
    "Akzeptieren Sie auch Kreditkarte?": "sv-nightlife-033",
    "Bitte schicken Sie das Paket als Standard.": "sv-post-033",
    "Wie ist die Anbindung an die U-Bahn?": "sv-rent-033",
    "Ich möchte Strähnchen.": "sv-salon-033",
    "Ist die Überfahrt heute stürmisch?": "sv-boat-033",
    "Ist hier ein Gottesdienst?": "sv-temple-033",
    "Kann ich meine Bestellung ändern?": "sv-delivery-033",
    "Der andere hat zu schnell gebremst.": "sv-accident-034",
    "Wann kann ich den Termin vereinbaren?": "sv-paperwork-033",
    "Gibt es etwas ohne Milch?": "sv-wedding-032",
    "Die Überweisung ist nicht angekommen.": "sv-bank-032",
    "Mein Kind wird in der Schule geärgert.": "sv-school-032",
    "Welche Regeln gelten in der Sauna?": "sv-gym-032",
    "Können Sie die Plakette erneuern?": "sv-car-032",
    "Meine Tasche wurde gestohlen.": "sv-police-032",
    "Wo findet die Besprechung statt?": "sv-office-032",
    "Ich brauche eine Bescheinigung für die Hundepension.": "sv-vet-032",
    "Der Bote hat mich nicht angetroffen.": "sv-online-032",
    "Wo ist die nächste Strandbar?": "sv-beach-032",
    "Ist der See zum Baden geeignet?": "sv-camping-032",
    "Muss ich meinen Laptop herausnehmen?": "sv-airport-037",
    "Hier ist meine Hotelreservierung.": "sv-immigration-038",
    "Wann ist das Frühstück?": "sv-hotel-037",
    "Haben Sie eine englische Speisekarte?": "sv-restaurant-036",
    "Ich brauche eine Wochenkarte.": "sv-transport-036",
    "Einen Eiskaffee, bitte.": "sv-cafe-037",
    "Was ist Ihre Empfehlung?": "sv-shopping-040",
    "Mir ist schlecht.": "sv-hospital-036",
    "Lassen Sie mich in Ruhe!": "sv-emergency-035",
    "Nur Bargeld? Gibt es einen Automaten in der Nähe?": "sv-nightlife-034",
    "Ich brauche es dringend, bitte per Express.": "sv-post-034",
    "Wie lange fährt man bis ins Zentrum?": "sv-rent-034",
    "Wie viel kostet das Färben?": "sv-salon-034",
    "Wie hoch ist der Wellengang?": "sv-boat-034",
    "Wann beginnt der Gottesdienst?": "sv-temple-034",
    "Wie kann ich meine Bestellung stornieren?": "sv-delivery-034",
    "Ich habe nur das Kennzeichen notiert.": "sv-accident-035",
    "Gibt es einen Online-Antrag?": "sv-paperwork-034",
    "Ist das Dessert schon da?": "sv-wedding-033",
    "Ich habe an die falsche IBAN überwiesen.": "sv-bank-033",
    "Andere Kinder nehmen ihm das Pausenbrot weg.": "sv-school-033",
    "Ist die Sauna im Preis enthalten?": "sv-gym-033",
    "Ich brauche eine neue Windschutzscheibe.": "sv-car-033",
    "Jemand hat mein Fenster eingeschlagen.": "sv-police-033",
    "Ist das Meeting online?": "sv-office-033",
    "Die Pension verlangt den Impfpass.": "sv-vet-033",
    "Ich war den ganzen Tag zu Hause.": "sv-online-033",
    "Haben Sie einen Kaffee für mich?": "sv-beach-033",
    "Gibt es einen Badestrand am Platz?": "sv-camping-033",
    "Darf ich das hier lassen?": "sv-airport-038",
    "Ich wohne bei einem Freund.": "sv-immigration-039",
    "Wo ist das Frühstückszimmer?": "sv-hotel-038",
    "Ist das scharf?": "sv-restaurant-038",
    "Ich brauche eine Kinderkarte.": "sv-transport-037",
    "Ein Glas Wasser, bitte.": "sv-cafe-038",
    "Gibt es das in einer anderen Farbe?": "sv-shopping-041",
    "Ich habe mich übergeben.": "sv-hospital-037",
    "Gehen Sie weg!": "sv-emergency-036",
    "Stimmt die Rechnung so?": "sv-nightlife-035",
    "Was kostet der Expressversand?": "sv-post-035",
    "Wie sind die Nachbarn?": "sv-rent-035",
    "Welche Farbe passt zu mir?": "sv-salon-035",
    "Fällt die Fähre bei Sturm aus?": "sv-boat-035",
    "Wie lange dauert die Messe?": "sv-temple-035",
    "Meine Bestellung ist noch nicht angekommen.": "sv-delivery-035",
    "Tauschen wir die Daten aus.": "sv-accident-036",
    "Welches Formular muss ich ausfüllen?": "sv-paperwork-035",
    "Kann ich mehr von der Suppe haben?": "sv-wedding-034",
    "Können Sie die Überweisung zurückholen?": "sv-bank-034",
    "Bitte sprechen Sie mit den Eltern.": "sv-school-034",
    "Gibt es Kurse am Abend?": "sv-gym-034",
    "Der Scheibenwischer wischt schlecht.": "sv-car-034",
    "Mein Fahrrad wurde geklaut.": "sv-police-034",
    "Können Sie mir den Link schicken?": "sv-office-034",
    "Ist die Tollwutimpfung gültig?": "sv-vet-034",
    "Das Paket liegt angeblich beim Nachbarn.": "sv-online-034",
    "Kann ich die Liege mit Karte zahlen?": "sv-beach-034",
    "Gibt es Moskitos am Abend?": "sv-camping-034",
    "Wo ist mein Gate?": "sv-airport-039",
    "Hier ist die Adresse meines Hotels.": "sv-immigration-040",
    "Wann muss ich auschecken?": "sv-hotel-039",
    "Ist das vegan?": "sv-restaurant-039",
    "Zählt das als Kurzstrecke?": "sv-transport-038",
    "Einen Orangensaft, bitte.": "sv-cafe-039",
    "Gibt es das in Schwarz?": "sv-shopping-042",
    "Ich habe Durchfall.": "sv-hospital-038",
    "Ich rufe die Polizei!": "sv-emergency-037",
    "Das Trinkgeld ist schon dabei.": "sv-nightlife-036",
    "Kann ich das Paket eingeschrieben schicken?": "sv-post-036",
    "Ist die Wohnung ruhig?": "sv-rent-036",
    "Bitte ein dunkles Braun.": "sv-salon-036",
    "Gibt es eine Ersatzverbindung?": "sv-boat-036",
    "Kann ich am Gottesdienst teilnehmen?": "sv-temple-036",
    "Ich warte schon seit einer Stunde.": "sv-delivery-036",
    "Hier ist mein Führerschein.": "sv-accident-037",
    "Kann ich das Formular bei Ihnen ausfüllen?": "sv-paperwork-036",
    "Was ist das für ein Gericht?": "sv-wedding-035",
    "Ich möchte Auslandsgeld überweisen.": "sv-bank-035",
    "Ich möchte das Gespräch mit der Schulleitung.": "sv-school-035",
    "Wann findet Yoga statt?": "sv-gym-035",
    "Können Sie das Licht einstellen?": "sv-car-035",
    "Das ist mir heute Nacht passiert.": "sv-police-035",
    "Ich habe den Termin nicht im Kalender.": "sv-office-035",
    "Brauche ich den Mikrochip für die Reise?": "sv-vet-035",
    "Ich habe nichts beim Nachbarn gefunden.": "sv-online-035",
    "Nehmen Sie Karten an, oder nur Bargeld?": "sv-beach-035",
    "Brauchen wir einen Mückenschutz?": "sv-camping-035",
    "Wie komme ich zum Gate B12?": "sv-airport-040",
    "Ich habe eine Einladung.": "sv-immigration-041",
    "Ist meine Rechnung fertig?": "sv-hotel-040",
    "Enthält das Nüsse?": "sv-restaurant-040",
    "Wo muss ich entwerten?": "sv-transport-039",
    "Einen frisch gepressten Saft, bitte.": "sv-cafe-040",
    "Gibt es das in Weiß?": "sv-shopping-043",
    "Ich habe eine Lebensmittelvergiftung.": "sv-hospital-039",
    "Bitte rufen Sie die Polizei.": "sv-emergency-038",
    "Können Sie das bitte aufteilen?": "sv-nightlife-037",
    "Ich möchte einen Einschreibebrief.": "sv-post-037",
    "Wann ist der Einzugstermin?": "sv-rent-037",
    "Bitte nuanciert, nicht zu hell.": "sv-salon-037",
    "Wann wird das Schiff ablegen?": "sv-boat-037",
    "Gibt es eine Messe auf Englisch?": "sv-temple-037",
    "Wo bleibt meine Bestellung?": "sv-delivery-037",
    "Hier ist meine Versicherungsnummer.": "sv-accident-038",
    "Ich habe das Formular schon ausgefüllt.": "sv-paperwork-037",
    "Das schmeckt köstlich!": "sv-wedding-036",
    "Welche Gebühren fallen dafür an?": "sv-bank-036",
    "Wie ist die Regel bei Handys in der Schule?": "sv-school-036",
    "Kann ich mich für den Kurs anmelden?": "sv-gym-036",
    "Ein Außenspiegel ist kaputt.": "sv-car-036",
    "Der Diebstahl war am Bahnhof.": "sv-police-036",
    "Können wir das Meeting um eine Stunde verschieben?": "sv-office-036",
    "Ist der Chip lesbar?": "sv-vet-036",
    "Können Sie einen erneuten Versuch machen?": "sv-online-036",
    "Wo ist der Geldautomat?": "sv-beach-037",
    "Wo kann ich Handy aufladen?": "sv-camping-036",
    "Ist das Gate schon offen?": "sv-airport-041",
    "Ich bin zum ersten Mal hier.": "sv-immigration-042",
    "Kann ich die Rechnung per E-Mail bekommen?": "sv-hotel-041",
    "Ich bin allergisch gegen Gluten.": "sv-restaurant-041",
    "Ist das Ticket schon entwertet?": "sv-transport-040",
    "Ein Brötchen mit Käse, bitte.": "sv-cafe-041",
    "Gibt es das in Rot?": "sv-shopping-044",
    "Ich bin allergisch gegen Bienenstiche.": "sv-hospital-040",
    "Wo ist die Polizeiwache?": "sv-emergency-039",
    "Ich glaube, hier ist ein Fehler in der Rechnung.": "sv-nightlife-038",
    "Wann kommt das Paket voraussichtlich an?": "sv-post-038",
    "Ab wann kann ich einziehen?": "sv-rent-038",
    "Wie lange hält die Farbe?": "sv-salon-038",
    "Ist das Bord bereits geöffnet?": "sv-boat-038",
    "Ist die Messe auf Deutsch?": "sv-temple-038",
    "Die Bestellung ist längst überfällig.": "sv-delivery-038",
    "Hier ist mein Personalausweis.": "sv-accident-039",
    "Bitte unterschreiben Sie hier unten.": "sv-paperwork-038",
    "Bitte nur ein kleines Stück.": "sv-wedding-037",
    "Wer trägt die Spesen bei der Überweisung?": "sv-bank-037",
    "Darf mein Kind ein Handy mitbringen?": "sv-school-037",
    "Sind noch Plätze im Kurs frei?": "sv-gym-037",
    "Ich möchte eine Autowäsche.": "sv-car-037",
    "Ich habe das Kennzeichen gesehen.": "sv-police-037",
    "Ich schaffe es heute nicht zum Termin.": "sv-office-037",
    "Die Katze braucht eine Kastration.": "sv-vet-037",
    "Bitte stellen Sie das Paket in den Hausflur.": "sv-online-037",
    "Kann ich einen Sonnenschutz kaufen?": "sv-beach-038",
    "Gibt es WLAN am Platz?": "sv-camping-037",
    "Wird der Flug pünktlich sein?": "sv-airport-042",
    "Ich war schon einmal hier.": "sv-immigration-043",
    "Ich zahle mit Karte.": "sv-hotel-042",
    "Ich esse keinen Fisch.": "sv-restaurant-042",
    "Kann ich die Karte am Automaten aufladen?": "sv-transport-041",
    "Ein Croissant, bitte.": "sv-cafe-042",
    "Haben Sie das auch in Leder?": "sv-shopping-045",
    "Ich habe Asthma.": "sv-hospital-041",
    "Ich möchte eine Anzeige erstatten.": "sv-emergency-040",
    "Wir möchten noch ein Wasser, bitte.": "sv-nightlife-039",
    "Kann ich das Paket online verfolgen?": "sv-post-039",
    "Ist die Wohnung frisch renoviert?": "sv-rent-039",
    "Muss ich nach dem Färben nachbehandeln?": "sv-salon-039",
    "Wo ist der Einstieg?": "sv-boat-039",
    "Ich verstehe die Predigt nicht.": "sv-temple-039",
    "Können Sie den Fahrer anrufen?": "sv-delivery-039",
    "Verständigen wir die Polizei.": "sv-accident-040",
    "Wo ist der Briefkasten für den Antrag?": "sv-paperwork-039",
    "Bekommst du ein Stück Torte?": "sv-wedding-038",
    "Ich möchte Geld in Schweizer Franken wechseln.": "sv-bank-038",
    "Mein Kind braucht eine Brille im Unterricht.": "sv-school-038",
    "Wie viele Leute sind im Kurs?": "sv-gym-038",
    "Was kostet die Innenreinigung?": "sv-car-038",
    "Der Täter ist in Richtung Innenstadt gelaufen.": "sv-police-038",
    "Können wir das Protokoll teilen?": "sv-office-038",
    "Wann ist der beste Zeitpunkt dafür?": "sv-vet-038",
    "Der Ablageort ist die Garage.": "sv-online-038",
    "Haben Sie Sonnencreme mit hohem Schutz?": "sv-beach-039",
    "Wie komme ich hier ins WLAN?": "sv-camping-038",
    "Der Flug ist verspätet.": "sv-airport-043",
    "Das ist mein Koffer.": "sv-immigration-044",
    "Ich zahle bar.": "sv-hotel-043",
    "Ich esse keine Milchprodukte.": "sv-restaurant-043",
    "Wo ist der Fahrplan?": "sv-transport-042",
    "Ein Stück Apfelkuchen, bitte.": "sv-cafe-043",
    "Ist das echtes Leder?": "sv-shopping-046",
    "Ich habe Diabetes.": "sv-hospital-042",
    "Ich brauche eine Diebstahlanzeige.": "sv-emergency-041",
    "Gibt es hier eine Garderobe?": "sv-nightlife-041",
    "Wie lautet die Sendungsnummer?": "sv-post-040",
    "Wie alt ist die Heizung?": "sv-rent-040",
    "Ich möchte eine Dauerwelle.": "sv-salon-040",
    "Achtung, Gangway!": "sv-boat-040",
    "Gibt es einen Text zum Mitlesen?": "sv-temple-040",
    "Der Fahrer ist nicht erreichbar.": "sv-delivery-040",
    "Warten wir auf die Polizei.": "sv-accident-041",
    "Kann ich den Antrag persönlich abgeben?": "sv-paperwork-040",
    "Ich bin schon satt.": "sv-wedding-039",
    "Wie ist heute der Wechselkurs?": "sv-bank-039",
    "Kann mein Kind vorne sitzen?": "sv-school-039",
    "Muss ich mich vorher anmelden?": "sv-gym-039",
    "Ich möchte das Auto verkaufen.": "sv-car-039",
    "Hier sind meine Fotos vom Schaden.": "sv-police-039",
    "Wer schreibt das Protokoll?": "sv-office-039",
    "Was kostet die Operation?": "sv-vet-039",
    "Ich möchte das Paket im Paketshop abholen.": "sv-online-039",
    "Mein Kind hat einen Sonnenbrand.": "sv-beach-040",
    "Gibt es ein Gemeinschaftshaus?": "sv-camping-039",
    "Der Flug wurde gestrichen.": "sv-airport-044",
    "Ich habe nur Souvenirs.": "sv-immigration-045",
    "Die Heizung funktioniert nicht.": "sv-hotel-044",
    "Ich hätte gern das Menü.": "sv-restaurant-044",
    "Wann kommt die nächste Bahn?": "sv-transport-043",
    "Ein Stück Schokoladenkuchen, bitte.": "sv-cafe-044",
    "Ist das waschmaschinenfest?": "sv-shopping-047",
    "Ich brauche mein Insulin.": "sv-hospital-043",
    "Können Sie mich zum Krankenhaus bringen?": "sv-emergency-042",
    "Kann ich meine Jacke abgeben?": "sv-nightlife-042",
    "Können Sie die Nummer auf den Beleg schreiben?": "sv-post-041",
    "Gibt es Probleme mit Feuchtigkeit?": "sv-rent-041",
    "Ist eine Dauerwelle schädlich?": "sv-salon-041",
    "Passen Sie auf die Lücke auf!": "sv-boat-041",
    "Wo ist der Kirchenchor?": "sv-temple-041",
    "Der Bote hat die falsche Adresse gefunden.": "sv-delivery-041",
    "Ich will die Polizei rufen.": "sv-accident-042",
    "Bekommen ich eine Eingangsbestätigung?": "sv-paperwork-041",
    "Was trinkt ihr?": "sv-wedding-040",
    "Kann ich hier bar bezahlen?": "sv-bank-040",
    "Wie lange dauert eine Schulstunde?": "sv-school-040",
    "Ich möchte den Kurs am Montag absagen.": "sv-gym-040",
    "Wie viel ist das Auto noch wert?": "sv-car-040",
    "Ich habe den Schaden gemeldet.": "sv-police-040",
    "Ich übernehme gern das Protokoll.": "sv-office-040",
    "Gibt es einen Kostenvoranschlag?": "sv-vet-040",
    "Wo ist der nächste Paketshop?": "sv-online-040",
    "Was hilft gegen den Sonnenbrand?": "sv-beach-041",
    "Kann man dort kochen?": "sv-camping-040",
    "Ich habe meinen Anschlussflug verpasst.": "sv-airport-045",
    "Ich habe Geschenke für meine Familie.": "sv-immigration-046",
    "Das Licht im Bad geht nicht.": "sv-hotel-045",
    "Als Hauptgericht nehme ich den Fisch.": "sv-restaurant-045",
    "Wann fährt der letzte Zug?": "sv-transport-044",
    "Ein Stück Torte, bitte.": "sv-cafe-045",
    "Wie wasche ich das?": "sv-shopping-048",
    "Ich habe hohen Blutdruck.": "sv-hospital-044",
    "Ich bin verletzt.": "sv-emergency-043",
    "Ist die Garderobe kostenpflichtig?": "sv-nightlife-043",
    "Bitte geben Sie mir eine Quittung.": "sv-post-042",
    "Schimmelt die Ecke im Schlafzimmer?": "sv-rent-042",
    "Ich will meine Haare wieder glätten.": "sv-salon-042",
    "Wo sind die Rettungswesten?": "sv-boat-042",
    "Wann singt der Chor?": "sv-temple-042",
    "Ich habe die falsche Bestellung bekommen.": "sv-delivery-042",
    "Bitte unterschreiben Sie hier.": "sv-accident-043",
    "Bitte senden Sie mir die Eingangsbestätigung.": "sv-paperwork-042",
    "Ich nehme ein Glas Sekt.": "sv-wedding-041",
    "Ich möchte einen Reisescheck einlösen.": "sv-bank-041",
    "Wann beginnt der Unterricht?": "sv-school-041",
    "Kann ich die Stunde verschieben?": "sv-gym-041",
    "Ich suche einen Kleinwagen für die Stadt.": "sv-car-041",
    "Ich brauche eine Bescheinigung für die Versicherung.": "sv-police-041",
    "Was ist die Tagesordnung?": "sv-office-041",
    "Ist die Narkose sicher für sie?": "sv-vet-041",
    "Wie lange liegt das Paket dort?": "sv-online-041",
    "Ich habe mich an einer Muschel geschnitten.": "sv-beach-042",
    "Ist die Küche heute geöffnet?": "sv-camping-041",
    "Kann ich auf einen anderen Flug umbuchen?": "sv-airport-046",
    "Ich habe nur Kleidung dabei.": "sv-immigration-047",
    "Der Wasserhahn tropft.": "sv-hotel-046",
    "Ich möchte das Steak medium.": "sv-restaurant-046",
    "Wann fährt der erste Zug?": "sv-transport-045",
    "Einen Kuchen zum Mitnehmen, bitte.": "sv-cafe-046",
    "Wo ist die Umkleide?": "sv-shopping-049",
    "Ich brauche einen Krankenwagen.": "sv-hospital-045",
    "Mein Freund ist verletzt.": "sv-emergency-044",
    "Wann ist die letzte Bestellung?": "sv-nightlife-044",
    "Ich habe meine Sendungsnummer verloren.": "sv-post-043",
    "Ist das Fenster dicht?": "sv-rent-043",
    "Wie viel kostet das Glätten?": "sv-salon-043",
    "Wie ziehe ich die Rettungsweste an?": "sv-boat-043",
    "Darf ich die Orgel hören?": "sv-temple-043",
    "Ich habe zwei Gerichte statt eines bekommen.": "sv-delivery-043",
    "Ich brauche eine Unfallmeldung.": "sv-accident-044",
    "Wie ist die Bearbeitungszeit?": "sv-paperwork-043",
    "Ich bleibe bei Wasser.": "sv-wedding-042",
    "Ich brauche Kleingeld für den Automaten.": "sv-bank-042",
    "Wann endet der Unterricht am Freitag?": "sv-school-042",
    "Fällt die Stunde am Feiertag aus?": "sv-gym-042",
    "Gibt es ein Auto mit Automatik?": "sv-car-042",
    "Bekomme ich die Bescheinigung heute?": "sv-police-042",
    "Ich habe einen Punkt für die Agenda.": "sv-office-042",
    "Sie ist schon zwölf Jahre alt.": "sv-vet-042",
    "Der Paketautomat ist defekt.": "sv-online-042",
    "Haben Sie ein Pflaster?": "sv-beach-043",
    "Gibt es einen Aufenthaltsraum bei Regen?": "sv-camping-042",
    "Wo ist der Umbuchungsschalter?": "sv-airport-047",
    "Ich habe kein Bargeld.": "sv-immigration-048",
    "Die Toilette ist verstopft.": "sv-hotel-047",
    "Ich möchte das Steak durch.": "sv-restaurant-047",
    "Fährt dieser Zug nach Salzburg?": "sv-transport-046",
    "Kann ich den Kaffee mitnehmen?": "sv-cafe-047",
    "Passt das gut?": "sv-shopping-050",
    "Ich brauche einen Dolmetscher.": "sv-hospital-046",
    "Mein Kind ist krank.": "sv-emergency-045",
    "Wie lange ist heute noch geöffnet?": "sv-nightlife-045",
    "Können Sie das Paket für mich nachforschen?": "sv-post-044",
    "Wie hoch ist die Abschlagszahlung für die Küche?": "sv-rent-044",
    "Ich hätte gern lockere Wellen.": "sv-salon-044",
    "Ist das Boot mit Rettungsbooten ausgestattet?": "sv-boat-044",
    "Wann wird die Orgel gespielt?": "sv-temple-044",
    "Mein Gericht fehlt in der Tüte.": "sv-delivery-044",
    "Kann ich eine Kopie des Berichts bekommen?": "sv-accident-045",
    "Wie lange dauert das Verfahren?": "sv-paperwork-044",
    "Auf das Brautpaar!": "sv-wedding-043",
    "Können Sie einen Hunderter wechseln?": "sv-bank-043",
    "Fällt der Unterricht nächste Woche aus?": "sv-school-043",
    "Gibt es eine Vertretung für den Trainer?": "sv-gym-043",
    "Wie hoch ist der Verbrauch?": "sv-car-043",
    "Wie lautet die Aktennummer?": "sv-police-043",
    "Kann ich das kurz erklären?": "sv-office-043",
    "Mein Hund hat Diabetes.": "sv-vet-043",
    "Ich habe den Abholcode nicht erhalten.": "sv-online-043",
    "Mein Fuß blutet ein wenig.": "sv-beach-044",
    "Welche Regeln gelten für Hunde?": "sv-camping-043",
    "Wo ist die Passkontrolle?": "sv-airport-048",
    "Ich bezahle mit Karte.": "sv-immigration-049",
    "Die Dusche ist kaputt.": "sv-hotel-048",
    "Ich hätte gern eine Beilage.": "sv-restaurant-048",
    "Hält dieser Zug in Linz?": "sv-transport-047",
    "Einen Kaffee to go, bitte.": "sv-cafe-048",
    "Es ist mir zu eng.": "sv-shopping-051",
    "Können Sie Deutsch sprechen?": "sv-hospital-047",
    "Mein Kind hat Fieber.": "sv-emergency-046",
    "Ab wann gilt die Sperrstunde?": "sv-nightlife-046",
    "Mein Paket ist seit einer Woche unterwegs.": "sv-post-045",
    "Ist die Einbauküche im Preis enthalten?": "sv-rent-045",
    "Bitte ein kräftiges Finish.": "sv-salon-045",
    "Wie viele Ausgänge gibt es?": "sv-boat-045",
    "Gibt es eine Kirchenzeitung?": "sv-temple-045",
    "Die Pommes sind kalt.": "sv-delivery-045",
    "Sie können den Bericht per E-Mail schicken.": "sv-accident-046",
    "Kann ich den Stand meines Antrags abfragen?": "sv-paperwork-045",
    "Auf die Braut!": "sv-wedding-044",
    "Ich möchte ein Sparkonto mit Zinsen.": "sv-bank-044",
    "Gibt es eine Vertretung für die Klasse?": "sv-school-044",
    "Ich brauche einen Personal Trainer.": "sv-gym-044",
    "Kann ich das Auto Probefahren?": "sv-car-044",
    "Kann ich mich online melden?": "sv-police-044",
    "Ich verstehe den Punkt nicht ganz.": "sv-office-044",
    "Er bekommt zweimal täglich Insulin.": "sv-vet-044",
    "Das Paket ist beschädigt bei mir angekommen.": "sv-online-044",
    "Ich bin in eine Qualle getreten.": "sv-beach-045",
    "Muss der Hund angeleint sein?": "sv-camping-044",
    "Ich habe meinen Pass vergessen.": "sv-airport-049",
    "Wo kann ich mein Visum verlängern?": "sv-immigration-050",
    "Das Fenster schließt nicht.": "sv-hotel-049",
    "Ich möchte einen Salat dazu.": "sv-restaurant-049",
    "Wo ist der Speisewagen?": "sv-transport-048",
    "Mit zwei Zucker, bitte.": "sv-cafe-049",
    "Es ist mir zu weit.": "sv-shopping-052",
    "Ich habe eine Versicherung.": "sv-hospital-048",
    "Ich kann nicht atmen.": "sv-emergency-047",
    "Fährt um diese Zeit noch eine U-Bahn?": "sv-nightlife-047",
    "Das Paket ist nicht angekommen.": "sv-post-046",
    "Wer übernimmt die Ablöse für die Möbel?": "sv-rent-046",
    "Bitte natürlich stylen.": "sv-salon-046",
    "Wo ist die Sammelstelle?": "sv-boat-046",
    "Wo ist das Gemeindehaus?": "sv-temple-046",
    "Die Suppe ist ausgelaufen.": "sv-delivery-046",
    "Ich mache Fotos von der Unfallstelle.": "sv-accident-047",
    "Wie lautet meine Aktenzeichen?": "sv-paperwork-046",
    "Auf den Bräutigam!": "sv-wedding-045",
    "Wie hoch ist der Zinssatz im Moment?": "sv-bank-045",
    "Wann sind die Herbstferien?": "sv-school-045",
    "Was kostet eine Stunde mit dem Trainer?": "sv-gym-045",
    "Wann ist das Auto abholbereit?": "sv-car-045",
    "Ich wurde auf der Straße angesprochen.": "sv-police-045",
    "Können Sie das noch einmal sagen?": "sv-office-045",
    "Das Medikament ist leer.": "sv-vet-045",
    "Der Karton war aufgerissen.": "sv-online-045",
    "Tut die Stelle sehr weh?": "sv-beach-046",
    "Gibt es einen Hundestrand?": "sv-camping-045",
    "Ich habe meinen Pass verloren.": "sv-airport-050",
    "Brauche ich ein Visum?": "sv-immigration-051",
    "Der Fernseher geht nicht.": "sv-hotel-050",
    "Gibt es ein Kindergericht?": "sv-restaurant-050",
    "Wo ist mein Platz?": "sv-transport-049",
    "Ohne Milch, bitte.": "sv-cafe-050",
    "Ich nehme es.": "sv-shopping-055",
    "Ich brauche eine Rechnung für die Versicherung.": "sv-hospital-049",
    "Ich habe starke Schmerzen.": "sv-emergency-048",
    "Wo ist die nächste Taxihaltestelle?": "sv-nightlife-048",
    "Das Paket kam beschädigt an.": "sv-post-047",
    "Bekomme ich die Wohnung zum vereinbarten Termin?": "sv-rent-047",
    "Ich habe ein Hochzeitsevent, bitte festlich.": "sv-salon-047",
    "Mir ist ein bisschen schlecht.": "sv-boat-047",
    "Gibt es danach Kaffee?": "sv-temple-047",
    "Die Verpackung ist beschädigt.": "sv-delivery-047",
    "Ich schreibe die Daten des Zeugen auf.": "sv-accident-048",
    "Ich brauche ein Führungszeugnis.": "sv-paperwork-047",
    "Auf eure Liebe!": "sv-wedding-046",
    "Lohnt sich ein Tagesgeldkonto für mich?": "sv-bank-046",
    "Wie lange dauern die Sommerferien?": "sv-school-046",
    "Kann ich zehn Stunden im Paket buchen?": "sv-gym-046",
    "Ich möchte ein Auto mieten.": "sv-car-046",
    "Ein Mann hat mich festgehalten.": "sv-police-046",
    "Was genau ist die Frist?": "sv-office-046",
    "Wie viel von den Tabletten?": "sv-vet-046",
    "Ein Teil fehlt in der Lieferung.": "sv-online-046",
    "Was soll ich gegen den Stich machen?": "sv-beach-047",
    "Unser Zelt ist zu nah an anderen, oder?": "sv-camping-046",
    "Kann ich eine Kopie meines Passes machen?": "sv-airport-051",
    "Ich habe ein Visum.": "sv-immigration-052",
    "Das WLAN funktioniert nicht.": "sv-hotel-051",
    "Kann ich das ohne Zwiebeln bekommen?": "sv-restaurant-051",
    "Darf ich hier sitzen?": "sv-transport-050",
    "Mit Sojamilch, bitte.": "sv-cafe-051",
    "Kann ich zwei Stück nehmen?": "sv-shopping-056",
    "Wie viel kostet die Behandlung?": "sv-hospital-050",
    "Ich bin ohnmächtig geworden.": "sv-emergency-049",
    "Können Sie mir ein Taxi rufen?": "sv-nightlife-049",
    "Der Inhalt war zerbrochen.": "sv-post-048",
    "Wann unterschreiben wir den Mietvertrag?": "sv-rent-048",
    "Bitte kein Haarspray.": "sv-salon-048",
    "Ich werde seekrank.": "sv-boat-048",
    "Wann ist die Andacht am Samstag?": "sv-temple-048",
    "Es fehlt die Soße.": "sv-delivery-048",
    "Der Zeuge hat alles gesehen.": "sv-accident-049",
    "Wo beantrage ich ein Führungszeugnis?": "sv-paperwork-048",
    "Zum Wohl!": "sv-wedding-047",
    "Ich möchte einen Sparplan einrichten.": "sv-bank-047",
    "Wann ist der letzte Schultag vor den Ferien?": "sv-school-047",
    "Ich möchte einen Termin für die Einweisung.": "sv-gym-047",
    "Was kostet die Miete pro Tag?": "sv-car-047",
    "Ich habe mich bedroht gefühlt.": "sv-police-047",
    "Bis wann brauchen Sie das Ergebnis?": "sv-office-047",
    "Wie gebe ich die Tropfen?": "sv-vet-047",
    "Ich habe einen falschen Artikel bekommen.": "sv-online-047",
    "Ich habe Salzwasser geschluckt.": "sv-beach-048",
    "Können wir an einen ruhigeren Platz wechseln?": "sv-camping-047",
    "Wo ist die Toilette?": "sv-airport-052",
    "Hier ist mein Visum.": "sv-immigration-053",
    "Es ist zu laut im Zimmer.": "sv-hotel-052",
    "Kann ich das ohne Knoblauch bekommen?": "sv-restaurant-052",
    "Dieser Platz ist reserviert.": "sv-transport-051",
    "Mit Hafermilch, bitte.": "sv-cafe-052",
    "Haben Sie noch mehr davon?": "sv-shopping-057",
    "Ich will am Wochenende anrufen.": "pt-b-119-ex1",
    "Ich will am Wochenende aufräumen.": "pt-b-119-ex2",
    "Fährt die U-Bahn nach München?": "pt-t-138-ex1",
    "Entschuldigung, fährt die U-Bahn nach München?": "pt-t-138-ex2",
    "Könnten Sie bitte mir das erklären?": "pt-p-116-ex1",
    "Entschuldigung, könnten Sie bitte mir das erklären?": "pt-p-116-ex2",
    "Ich gebe der Bank morgen das Paket zurück.": "pt-d-94-ex1",
    "Ich gebe der Bank morgen die Rechnung zurück.": "pt-d-94-ex2",
    "Ich will jeden Tag spazieren gehen.": "pt-b-120-ex1",
    "Ich will jeden Tag Fahrrad fahren.": "pt-b-120-ex2",
    "Fährt die U-Bahn nach Hamburg?": "pt-t-139-ex1",
    "Entschuldigung, fährt die U-Bahn nach Hamburg?": "pt-t-139-ex2",
    "Könnten Sie bitte die Tür schließen?": "pt-p-117-ex1",
    "Entschuldigung, könnten Sie bitte die Tür schließen?": "pt-p-117-ex2",
    "Ich gebe dem Hausmeister morgen die Schlüssel zurück.": "pt-d-95-ex1",
    "Ich gebe dem Hausmeister morgen das Formular zurück.": "pt-d-95-ex2",
    "Ich will gleich schwimmen.": "pt-b-121-ex1",
    "Ich will gleich schlafen.": "pt-b-121-ex2",
    "Fährt die U-Bahn nach Wien?": "pt-t-140-ex1",
    "Entschuldigung, fährt die U-Bahn nach Wien?": "pt-t-140-ex2",
    "Könnten Sie bitte den Vertrag prüfen?": "pt-p-118-ex1",
    "Entschuldigung, könnten Sie bitte den Vertrag prüfen?": "pt-p-118-ex2",
    "Ich gebe der Verkäuferin morgen die Bestätigung zurück.": "pt-d-96-ex1",
    "Ich gebe der Verkäuferin morgen die Karte zurück.": "pt-d-96-ex2",
    "Ich will bald arbeiten.": "pt-b-122-ex1",
    "Ich will bald lesen.": "pt-b-122-ex2",
    "Fährt die U-Bahn nach Zürich?": "pt-t-141-ex1",
    "Entschuldigung, fährt die U-Bahn nach Zürich?": "pt-t-141-ex2",
    "Könnten Sie bitte die Datei senden?": "pt-p-119-ex1",
    "Entschuldigung, könnten Sie bitte die Datei senden?": "pt-p-119-ex2",
    "Ich gebe dem Vermieter am Montag das Paket zurück.": "pt-d-97-ex1",
    "Ich gebe dem Vermieter am Montag die Rechnung zurück.": "pt-d-97-ex2",
    "Ich will morgens kochen.": "pt-b-123-ex1",
    "Ich will morgens laufen.": "pt-b-123-ex2",
    "Fährt die U-Bahn nach Frankfurt?": "pt-t-142-ex1",
    "Entschuldigung, fährt die U-Bahn nach Frankfurt?": "pt-t-142-ex2",
    "Könnten Sie bitte den Termin bestätigen?": "pt-p-120-ex1",
    "Entschuldigung, könnten Sie bitte den Termin bestätigen?": "pt-p-120-ex2",
    "Ich gebe der Nachbarin am Montag die Schlüssel zurück.": "pt-d-98-ex1",
    "Ich gebe der Nachbarin am Montag das Formular zurück.": "pt-d-98-ex2",
    "Ich will abends tanzen.": "pt-b-124-ex1",
    "Ich will abends singen.": "pt-b-124-ex2",
    "Fährt die U-Bahn nach Köln?": "pt-t-143-ex1",
    "Entschuldigung, fährt die U-Bahn nach Köln?": "pt-t-143-ex2",
    "Könnten Sie bitte sich setzen?": "pt-p-121-ex1",
    "Entschuldigung, könnten Sie bitte sich setzen?": "pt-p-121-ex2",
    "Ich gebe dem Kollegen am Montag die Bestätigung zurück.": "pt-d-99-ex1",
    "Ich gebe dem Kollegen am Montag die Karte zurück.": "pt-d-99-ex2",
    "Ich muss heute spielen.": "pt-b-125-ex1",
    "Ich muss heute reisen.": "pt-b-125-ex2",
    "Fährt die U-Bahn nach Busan?": "pt-t-144-ex1",
    "Entschuldigung, fährt die U-Bahn nach Busan?": "pt-t-144-ex2",
    "Könnten Sie bitte mir Bescheid geben?": "pt-p-122-ex1",
    "Entschuldigung, könnten Sie bitte mir Bescheid geben?": "pt-p-122-ex2",
    "Ich gebe der Bank am Montag das Paket zurück.": "pt-d-100-ex1",
    "Ich gebe der Bank am Montag die Rechnung zurück.": "pt-d-100-ex2",
    "Ich muss morgen lernen.": "pt-b-126-ex1",
    "Ich muss morgen warten.": "pt-b-126-ex2",
    "Fährt die Straßenbahn nach Berlin?": "pt-t-145-ex1",
    "Entschuldigung, fährt die Straßenbahn nach Berlin?": "pt-t-145-ex2",
    "Könnten Sie bitte das Gespräch verschieben?": "pt-p-123-ex1",
    "Entschuldigung, könnten Sie bitte das Gespräch verschieben?": "pt-p-123-ex2",
    "Ich gebe dem Hausmeister am Montag die Schlüssel zurück.": "pt-d-101-ex1",
    "Ich gebe dem Hausmeister am Montag das Formular zurück.": "pt-d-101-ex2",
    "Ich muss jetzt helfen.": "pt-b-127-ex1",
    "Ich muss jetzt bezahlen.": "pt-b-127-ex2",
    "Fährt die Straßenbahn nach München?": "pt-t-146-ex1",
    "Entschuldigung, fährt die Straßenbahn nach München?": "pt-t-146-ex2",
    "Ich würde gern einen Termin vereinbaren.": "pt-p-124-ex1",
    "Ich würde gern einen Termin vereinbaren. Danke.": "pt-p-124-ex2",
    "Ich gebe der Verkäuferin am Montag die Bestätigung zurück.": "pt-d-102-ex1",
    "Ich gebe der Verkäuferin am Montag die Karte zurück.": "pt-d-102-ex2",
    "Ich muss am Montag frühstücken.": "pt-b-128-ex1",
    "Ich muss am Montag einkaufen.": "pt-b-128-ex2",
    "Fährt die Straßenbahn nach Hamburg?": "pt-t-147-ex1",
    "Entschuldigung, fährt die Straßenbahn nach Hamburg?": "pt-t-147-ex2",
    "Ich würde gern das Formular ausfüllen.": "pt-p-125-ex1",
    "Ich würde gern das Formular ausfüllen. Danke.": "pt-p-125-ex2",
    "Ich gebe dem Vermieter am Freitag das Paket zurück.": "pt-d-103-ex1",
    "Ich gebe dem Vermieter am Freitag die Rechnung zurück.": "pt-d-103-ex2",
    "Ich muss heute Abend anrufen.": "pt-b-129-ex1",
    "Ich muss heute Abend aufräumen.": "pt-b-129-ex2",
    "Fährt die Straßenbahn nach Wien?": "pt-t-148-ex1",
    "Entschuldigung, fährt die Straßenbahn nach Wien?": "pt-t-148-ex2",
    "Ich würde gern einen Tisch reservieren.": "pt-p-126-ex1",
    "Ich würde gern einen Tisch reservieren. Danke.": "pt-p-126-ex2",
    "Ich gebe der Nachbarin am Freitag die Schlüssel zurück.": "pt-d-104-ex1",
    "Ich gebe der Nachbarin am Freitag das Formular zurück.": "pt-d-104-ex2",
    "Ich muss nächste Woche spazieren gehen.": "pt-b-130-ex1",
    "Ich muss nächste Woche Fahrrad fahren.": "pt-b-130-ex2",
    "Fährt die Straßenbahn nach Zürich?": "pt-t-149-ex1",
    "Entschuldigung, fährt die Straßenbahn nach Zürich?": "pt-t-149-ex2",
    "Ich würde gern ein Zimmer buchen.": "pt-p-127-ex1",
    "Ich würde gern ein Zimmer buchen. Danke.": "pt-p-127-ex2",
    "Ich gebe dem Kollegen am Freitag die Bestätigung zurück.": "pt-d-105-ex1",
    "Ich gebe dem Kollegen am Freitag die Karte zurück.": "pt-d-105-ex2",
    "Ich muss am Wochenende schwimmen.": "pt-b-131-ex1",
    "Ich muss am Wochenende schlafen.": "pt-b-131-ex2",
    "Fährt die Straßenbahn nach Frankfurt?": "pt-t-150-ex1",
    "Entschuldigung, fährt die Straßenbahn nach Frankfurt?": "pt-t-150-ex2",
    "Ich würde gern die Rechnung prüfen.": "pt-p-128-ex1",
    "Ich würde gern die Rechnung prüfen. Danke.": "pt-p-128-ex2",
    "Ich gebe der Bank am Freitag das Paket zurück.": "pt-d-106-ex1",
    "Ich gebe der Bank am Freitag die Rechnung zurück.": "pt-d-106-ex2",
    "Ich muss jeden Tag arbeiten.": "pt-b-132-ex1",
    "Ich muss jeden Tag lesen.": "pt-b-132-ex2",
    "Fährt die Straßenbahn nach Köln?": "pt-t-151-ex1",
    "Entschuldigung, fährt die Straßenbahn nach Köln?": "pt-t-151-ex2",
    "Ich würde gern den Vertrag unterschreiben.": "pt-p-129-ex1",
    "Ich würde gern den Vertrag unterschreiben. Danke.": "pt-p-129-ex2",
    "Ich gebe dem Hausmeister am Freitag die Schlüssel zurück.": "pt-d-107-ex1",
    "Ich gebe dem Hausmeister am Freitag das Formular zurück.": "pt-d-107-ex2",
    "Ich muss gleich kochen.": "pt-b-133-ex1",
    "Ich muss gleich laufen.": "pt-b-133-ex2",
    "Fährt die Straßenbahn nach Busan?": "pt-t-152-ex1",
    "Entschuldigung, fährt die Straßenbahn nach Busan?": "pt-t-152-ex2",
    "Ich würde gern mit dem Manager sprechen.": "pt-p-130-ex1",
    "Ich würde gern mit dem Manager sprechen. Danke.": "pt-p-130-ex2",
    "Ich gebe der Verkäuferin am Freitag die Bestätigung zurück.": "pt-d-108-ex1",
    "Ich gebe der Verkäuferin am Freitag die Karte zurück.": "pt-d-108-ex2",
    "Ich muss bald tanzen.": "pt-b-134-ex1",
    "Ich muss bald singen.": "pt-b-134-ex2",
    "Fährt das Schiff nach Berlin?": "pt-t-153-ex1",
    "Entschuldigung, fährt das Schiff nach Berlin?": "pt-t-153-ex2",
    "Ich würde gern ein Angebot erhalten.": "pt-p-131-ex1",
    "Ich würde gern ein Angebot erhalten. Danke.": "pt-p-131-ex2",
    "Ich gebe dem Vermieter am Wochenende das Paket zurück.": "pt-d-109-ex1",
    "Ich gebe dem Vermieter am Wochenende die Rechnung zurück.": "pt-d-109-ex2",
    "Ich muss morgens spielen.": "pt-b-135-ex1",
    "Ich muss morgens reisen.": "pt-b-135-ex2",
    "Fährt das Schiff nach München?": "pt-t-154-ex1",
    "Entschuldigung, fährt das Schiff nach München?": "pt-t-154-ex2",
    "Ich würde gern die Lieferung ändern.": "pt-p-132-ex1",
    "Ich würde gern die Lieferung ändern. Danke.": "pt-p-132-ex2",
    "Ich gebe der Nachbarin am Wochenende die Schlüssel zurück.": "pt-d-110-ex1",
    "Ich gebe der Nachbarin am Wochenende das Formular zurück.": "pt-d-110-ex2",
    "Ich muss abends lernen.": "pt-b-136-ex1",
    "Ich muss abends warten.": "pt-b-136-ex2",
    "Fährt das Schiff nach Hamburg?": "pt-t-155-ex1",
    "Entschuldigung, fährt das Schiff nach Hamburg?": "pt-t-155-ex2",
    "Ich würde gern den Termin verschieben.": "pt-p-133-ex1",
    "Ich würde gern den Termin verschieben. Danke.": "pt-p-133-ex2",
    "Ich gebe dem Kollegen am Wochenende die Bestätigung zurück.": "pt-d-111-ex1",
    "Ich gebe dem Kollegen am Wochenende die Karte zurück.": "pt-d-111-ex2",
    "Ich kann heute helfen.": "pt-b-137-ex1",
    "Ich kann heute bezahlen.": "pt-b-137-ex2",
    "Fährt das Schiff nach Wien?": "pt-t-156-ex1",
    "Entschuldigung, fährt das Schiff nach Wien?": "pt-t-156-ex2",
    "Ich würde gern Zugang beantragen.": "pt-p-134-ex1",
    "Ich würde gern Zugang beantragen. Danke.": "pt-p-134-ex2",
    "Ich gebe der Bank am Wochenende das Paket zurück.": "pt-d-112-ex1",
    "Ich gebe der Bank am Wochenende die Rechnung zurück.": "pt-d-112-ex2",
    "Ich kann morgen frühstücken.": "pt-b-138-ex1",
    "Ich kann morgen einkaufen.": "pt-b-138-ex2",
    "Fährt das Schiff nach Zürich?": "pt-t-157-ex1",
    "Entschuldigung, fährt das Schiff nach Zürich?": "pt-t-157-ex2",
    "Ich würde gern ein Treffen vorschlagen.": "pt-p-135-ex1",
    "Ich würde gern ein Treffen vorschlagen. Danke.": "pt-p-135-ex2",
    "Ich gebe dem Hausmeister am Wochenende die Schlüssel zurück.": "pt-d-113-ex1",
    "Ich gebe dem Hausmeister am Wochenende das Formular zurück.": "pt-d-113-ex2",
    "Ich kann jetzt anrufen.": "pt-b-139-ex1",
    "Ich kann jetzt aufräumen.": "pt-b-139-ex2",
    "Fährt das Schiff nach Frankfurt?": "pt-t-158-ex1",
    "Entschuldigung, fährt das Schiff nach Frankfurt?": "pt-t-158-ex2",
    "Ich würde gern einen Termin vereinbaren, wenn das möglich ist.": "pt-p-136-ex1",
    "Ich würde gern einen Termin vereinbaren, wenn das möglich ist. Danke.": "pt-p-136-ex2",
    "Ich gebe der Verkäuferin am Wochenende die Bestätigung zurück.": "pt-d-114-ex1",
    "Ich gebe der Verkäuferin am Wochenende die Karte zurück.": "pt-d-114-ex2",
    "Ich kann am Montag spazieren gehen.": "pt-b-140-ex1",
    "Ich kann am Montag Fahrrad fahren.": "pt-b-140-ex2",
    "Fährt das Schiff nach Köln?": "pt-t-159-ex1",
    "Entschuldigung, fährt das Schiff nach Köln?": "pt-t-159-ex2",
    "Ich würde gern das Formular ausfüllen, wenn das möglich ist.": "pt-p-137-ex1",
    "Ich würde gern das Formular ausfüllen, wenn das möglich ist. Danke.": "pt-p-137-ex2",
    "Ich gebe dem Vermieter nächste Woche das Paket zurück.": "pt-d-115-ex1",
    "Ich gebe dem Vermieter nächste Woche die Rechnung zurück.": "pt-d-115-ex2",
    "Ich kann heute Abend schwimmen.": "pt-b-141-ex1",
    "Ich kann heute Abend schlafen.": "pt-b-141-ex2",
    "Fährt das Schiff nach Busan?": "pt-t-160-ex1",
    "Entschuldigung, fährt das Schiff nach Busan?": "pt-t-160-ex2",
    "Ich würde gern einen Tisch reservieren, wenn das möglich ist.": "pt-p-138-ex1",
    "Ich würde gern einen Tisch reservieren, wenn das möglich ist. Danke.": "pt-p-138-ex2",
    "Ich gebe der Nachbarin nächste Woche die Schlüssel zurück.": "pt-d-116-ex1",
    "Ich gebe der Nachbarin nächste Woche das Formular zurück.": "pt-d-116-ex2",
    "Ich kann nächste Woche arbeiten.": "pt-b-142-ex1",
    "Ich kann nächste Woche lesen.": "pt-b-142-ex2",
    "Fährt die Fähre nach Berlin?": "pt-t-161-ex1",
    "Entschuldigung, fährt die Fähre nach Berlin?": "pt-t-161-ex2",
    "Ich würde gern ein Zimmer buchen, wenn das möglich ist.": "pt-p-139-ex1",
    "Ich würde gern ein Zimmer buchen, wenn das möglich ist. Danke.": "pt-p-139-ex2",
    "Ich gebe dem Kollegen nächste Woche die Bestätigung zurück.": "pt-d-117-ex1",
    "Ich gebe dem Kollegen nächste Woche die Karte zurück.": "pt-d-117-ex2",
    "Ich kann am Wochenende kochen.": "pt-b-143-ex1",
    "Ich kann am Wochenende laufen.": "pt-b-143-ex2",
    "Fährt die Fähre nach München?": "pt-t-162-ex1",
    "Entschuldigung, fährt die Fähre nach München?": "pt-t-162-ex2",
    "Ich würde gern die Rechnung prüfen, wenn das möglich ist.": "pt-p-140-ex1",
    "Ich würde gern die Rechnung prüfen, wenn das möglich ist. Danke.": "pt-p-140-ex2",
    "Ich gebe der Bank nächste Woche das Paket zurück.": "pt-d-118-ex1",
    "Ich gebe der Bank nächste Woche die Rechnung zurück.": "pt-d-118-ex2",
    "Ich kann jeden Tag tanzen.": "pt-b-144-ex1",
    "Ich kann jeden Tag singen.": "pt-b-144-ex2",
    "Fährt die Fähre nach Hamburg?": "pt-t-163-ex1",
    "Entschuldigung, fährt die Fähre nach Hamburg?": "pt-t-163-ex2",
    "Ich würde gern den Vertrag unterschreiben, wenn das möglich ist.": "pt-p-141-ex1",
    "Ich würde gern den Vertrag unterschreiben, wenn das möglich ist. Danke.": "pt-p-141-ex2",
    "Ich gebe dem Hausmeister nächste Woche die Schlüssel zurück.": "pt-d-119-ex1",
    "Ich gebe dem Hausmeister nächste Woche das Formular zurück.": "pt-d-119-ex2",
    "Ich kann gleich spielen.": "pt-b-145-ex1",
    "Ich kann gleich reisen.": "pt-b-145-ex2",
    "Fährt die Fähre nach Wien?": "pt-t-164-ex1",
    "Entschuldigung, fährt die Fähre nach Wien?": "pt-t-164-ex2",
    "Ich würde gern mit dem Manager sprechen, wenn das möglich ist.": "pt-p-142-ex1",
    "Ich würde gern mit dem Manager sprechen, wenn das möglich ist. Danke.": "pt-p-142-ex2",
    "Ich gebe der Verkäuferin nächste Woche die Bestätigung zurück.": "pt-d-120-ex1",
    "Ich gebe der Verkäuferin nächste Woche die Karte zurück.": "pt-d-120-ex2",
    "Ich kann bald lernen.": "pt-b-146-ex1",
    "Ich kann bald warten.": "pt-b-146-ex2",
    "Fährt die Fähre nach Zürich?": "pt-t-165-ex1",
    "Entschuldigung, fährt die Fähre nach Zürich?": "pt-t-165-ex2",
    "Ich würde gern ein Angebot erhalten, wenn das möglich ist.": "pt-p-143-ex1",
    "Ich würde gern ein Angebot erhalten, wenn das möglich ist. Danke.": "pt-p-143-ex2",
    "Meine Nachbarin hat heute das Paket abgegeben.": "pt-d-121-ex1",
    "Meine Nachbarin hat heute die Rechnung abgegeben.": "pt-d-121-ex2",
    "Ich kann morgens helfen.": "pt-b-147-ex1",
    "Ich kann morgens bezahlen.": "pt-b-147-ex2",
    "Fährt die Fähre nach Frankfurt?": "pt-t-166-ex1",
    "Entschuldigung, fährt die Fähre nach Frankfurt?": "pt-t-166-ex2",
    "Ich würde gern die Lieferung ändern, wenn das möglich ist.": "pt-p-144-ex1",
    "Ich würde gern die Lieferung ändern, wenn das möglich ist. Danke.": "pt-p-144-ex2",
    "Meine Nachbarin hat morgen die Schlüssel abgegeben.": "pt-d-122-ex1",
    "Meine Nachbarin hat morgen das Formular abgegeben.": "pt-d-122-ex2",
    "Ich kann abends frühstücken.": "pt-b-148-ex1",
    "Ich kann abends einkaufen.": "pt-b-148-ex2",
    "Fährt die Fähre nach Köln?": "pt-t-167-ex1",
    "Entschuldigung, fährt die Fähre nach Köln?": "pt-t-167-ex2",
    "Ich würde gern den Termin verschieben, wenn das möglich ist.": "pt-p-145-ex1",
    "Ich würde gern den Termin verschieben, wenn das möglich ist. Danke.": "pt-p-145-ex2",
    "Meine Nachbarin hat am Montag die Bestätigung abgegeben.": "pt-d-123-ex1",
    "Meine Nachbarin hat am Montag die Karte abgegeben.": "pt-d-123-ex2",
    "Ich soll heute anrufen.": "pt-b-149-ex1",
    "Ich soll heute aufräumen.": "pt-b-149-ex2",
    "Fährt die Fähre nach Busan?": "pt-t-168-ex1",
    "Entschuldigung, fährt die Fähre nach Busan?": "pt-t-168-ex2",
    "Ich würde gern Zugang beantragen, wenn das möglich ist.": "pt-p-146-ex1",
    "Ich würde gern Zugang beantragen, wenn das möglich ist. Danke.": "pt-p-146-ex2",
    "Meine Nachbarin hat am Freitag das Paket abgegeben.": "pt-d-124-ex1",
    "Meine Nachbarin hat am Freitag die Rechnung abgegeben.": "pt-d-124-ex2",
    "Ich soll morgen spazieren gehen.": "pt-b-150-ex1",
    "Ich soll morgen Fahrrad fahren.": "pt-b-150-ex2",
    "Fährt der Fernbus nach Berlin?": "pt-t-169-ex1",
    "Entschuldigung, fährt der Fernbus nach Berlin?": "pt-t-169-ex2",
    "Ich würde gern ein Treffen vorschlagen, wenn das möglich ist.": "pt-p-147-ex1",
    "Ich würde gern ein Treffen vorschlagen, wenn das möglich ist. Danke.": "pt-p-147-ex2",
    "Meine Nachbarin hat am Wochenende die Schlüssel abgegeben.": "pt-d-125-ex1",
    "Meine Nachbarin hat am Wochenende das Formular abgegeben.": "pt-d-125-ex2",
    "Ich soll jetzt schwimmen.": "pt-b-151-ex1",
    "Ich soll jetzt schlafen.": "pt-b-151-ex2",
    "Fährt der Fernbus nach München?": "pt-t-170-ex1",
    "Entschuldigung, fährt der Fernbus nach München?": "pt-t-170-ex2",
    "Ich bedanke mich für Ihre Hilfe.": "pt-p-148-ex1",
    "Ich bedanke mich für Ihre Hilfe. Danke.": "pt-p-148-ex2",
    "Meine Nachbarin hat nächste Woche die Bestätigung abgegeben.": "pt-d-126-ex1",
    "Meine Nachbarin hat nächste Woche die Karte abgegeben.": "pt-d-126-ex2",
    "Ich soll am Montag arbeiten.": "pt-b-152-ex1",
    "Ich soll am Montag lesen.": "pt-b-152-ex2",
    "Fährt der Fernbus nach Hamburg?": "pt-t-171-ex1",
    "Entschuldigung, fährt der Fernbus nach Hamburg?": "pt-t-171-ex2",
    "Ich bedanke mich für Ihre schnelle Antwort.": "pt-p-149-ex1",
    "Ich bedanke mich für Ihre schnelle Antwort. Danke.": "pt-p-149-ex2",
    "Mein Kollege hat heute das Paket abgegeben.": "pt-d-127-ex1",
    "Mein Kollege hat heute die Rechnung abgegeben.": "pt-d-127-ex2",
    "Ich soll heute Abend kochen.": "pt-b-153-ex1",
    "Ich soll heute Abend laufen.": "pt-b-153-ex2",
    "Fährt der Fernbus nach Wien?": "pt-t-172-ex1",
    "Entschuldigung, fährt der Fernbus nach Wien?": "pt-t-172-ex2",
    "Ich bedanke mich für die Informationen.": "pt-p-150-ex1",
    "Ich bedanke mich für die Informationen. Danke.": "pt-p-150-ex2",
    "Mein Kollege hat morgen die Schlüssel abgegeben.": "pt-d-128-ex1",
    "Mein Kollege hat morgen das Formular abgegeben.": "pt-d-128-ex2",
    "Ich soll nächste Woche tanzen.": "pt-b-154-ex1",
    "Ich soll nächste Woche singen.": "pt-b-154-ex2",
    "Fährt der Fernbus nach Zürich?": "pt-t-173-ex1",
    "Entschuldigung, fährt der Fernbus nach Zürich?": "pt-t-173-ex2",
    "Ich bedanke mich für das Gespräch.": "pt-p-151-ex1",
    "Ich bedanke mich für das Gespräch. Danke.": "pt-p-151-ex2",
    "Mein Kollege hat am Montag die Bestätigung abgegeben.": "pt-d-129-ex1",
    "Mein Kollege hat am Montag die Karte abgegeben.": "pt-d-129-ex2",
    "Ich soll am Wochenende spielen.": "pt-b-155-ex1",
    "Ich soll am Wochenende reisen.": "pt-b-155-ex2",
    "Fährt der Fernbus nach Frankfurt?": "pt-t-174-ex1",
    "Entschuldigung, fährt der Fernbus nach Frankfurt?": "pt-t-174-ex2",
    "Ich bedanke mich für Ihr Angebot.": "pt-p-152-ex1",
    "Ich bedanke mich für Ihr Angebot. Danke.": "pt-p-152-ex2",
    "Mein Kollege hat am Freitag das Paket abgegeben.": "pt-d-130-ex1",
    "Mein Kollege hat am Freitag die Rechnung abgegeben.": "pt-d-130-ex2",
    "Ich soll jeden Tag lernen.": "pt-b-156-ex1",
    "Ich soll jeden Tag warten.": "pt-b-156-ex2",
    "Fährt der Fernbus nach Köln?": "pt-t-175-ex1",
    "Entschuldigung, fährt der Fernbus nach Köln?": "pt-t-175-ex2",
    "Ich bedanke mich für die Bestellung.": "pt-p-153-ex1",
    "Ich bedanke mich für die Bestellung. Danke.": "pt-p-153-ex2",
    "Mein Kollege hat am Wochenende die Schlüssel abgegeben.": "pt-d-131-ex1",
    "Mein Kollege hat am Wochenende das Formular abgegeben.": "pt-d-131-ex2",
    "Ich soll gleich helfen.": "pt-b-157-ex1",
    "Ich soll gleich bezahlen.": "pt-b-157-ex2",
    "Fährt der Fernbus nach Busan?": "pt-t-176-ex1",
    "Entschuldigung, fährt der Fernbus nach Busan?": "pt-t-176-ex2",
    "Ich bedanke mich für die Einladung.": "pt-p-154-ex1",
    "Ich bedanke mich für die Einladung. Danke.": "pt-p-154-ex2",
    "Mein Kollege hat nächste Woche die Bestätigung abgegeben.": "pt-d-132-ex1",
    "Mein Kollege hat nächste Woche die Karte abgegeben.": "pt-d-132-ex2",
    "Ich soll bald frühstücken.": "pt-b-158-ex1",
    "Ich soll bald einkaufen.": "pt-b-158-ex2",
    "Wann fährt der Zug nach Berlin?": "pt-t-177-ex1",
    "Entschuldigung, wann fährt der Zug nach Berlin?": "pt-t-177-ex2",
    "Ich bedanke mich für Ihre Unterstützung.": "pt-p-155-ex1",
    "Ich bedanke mich für Ihre Unterstützung. Danke.": "pt-p-155-ex2",
    "Meine Schwester hat heute das Paket abgegeben.": "pt-d-133-ex1",
    "Meine Schwester hat heute die Rechnung abgegeben.": "pt-d-133-ex2",
    "Ich soll morgens anrufen.": "pt-b-159-ex1",
    "Ich soll morgens aufräumen.": "pt-b-159-ex2",
    "Wann fährt der Zug nach München?": "pt-t-178-ex1",
    "Entschuldigung, wann fährt der Zug nach München?": "pt-t-178-ex2",
    "Ich bedanke mich für die Rückmeldung.": "pt-p-156-ex1",
    "Ich bedanke mich für die Rückmeldung. Danke.": "pt-p-156-ex2",
    "Meine Schwester hat morgen die Schlüssel abgegeben.": "pt-d-134-ex1",
    "Meine Schwester hat morgen das Formular abgegeben.": "pt-d-134-ex2",
    "Ich soll abends spazieren gehen.": "pt-b-160-ex1",
    "Ich soll abends Fahrrad fahren.": "pt-b-160-ex2",
    "Wann fährt der Zug nach Hamburg?": "pt-t-179-ex1",
    "Entschuldigung, wann fährt der Zug nach Hamburg?": "pt-t-179-ex2",
    "Ich bedanke mich für die Zusammenarbeit.": "pt-p-157-ex1",
    "Ich bedanke mich für die Zusammenarbeit. Danke.": "pt-p-157-ex2",
    "Meine Schwester hat am Montag die Bestätigung abgegeben.": "pt-d-135-ex1",
    "Meine Schwester hat am Montag die Karte abgegeben.": "pt-d-135-ex2",
    "Ich darf heute schwimmen.": "pt-b-161-ex1",
    "Ich darf heute schlafen.": "pt-b-161-ex2",
    "Wann fährt der Zug nach Wien?": "pt-t-180-ex1",
    "Entschuldigung, wann fährt der Zug nach Wien?": "pt-t-180-ex2",
    "Ich bedanke mich für das Verständnis.": "pt-p-158-ex1",
    "Ich bedanke mich für das Verständnis. Danke.": "pt-p-158-ex2",
    "Meine Schwester hat am Freitag das Paket abgegeben.": "pt-d-136-ex1",
    "Meine Schwester hat am Freitag die Rechnung abgegeben.": "pt-d-136-ex2",
    "Ich darf morgen arbeiten.": "pt-b-162-ex1",
    "Ich darf morgen lesen.": "pt-b-162-ex2",
    "Wann fährt der Zug nach Zürich?": "pt-t-181-ex1",
    "Entschuldigung, wann fährt der Zug nach Zürich?": "pt-t-181-ex2",
    "Vielen Dank für Ihre Geduld.": "pt-p-159-ex1",
    "Vielen Dank für Ihre Geduld. Danke.": "pt-p-159-ex2",
    "Meine Schwester hat am Wochenende die Schlüssel abgegeben.": "pt-d-137-ex1",
    "Meine Schwester hat am Wochenende das Formular abgegeben.": "pt-d-137-ex2",
    "Ich darf jetzt kochen.": "pt-b-163-ex1",
    "Ich darf jetzt laufen.": "pt-b-163-ex2",
    "Wann fährt der Zug nach Frankfurt?": "pt-t-182-ex1",
    "Entschuldigung, wann fährt der Zug nach Frankfurt?": "pt-t-182-ex2",
    "Vielen Dank für die Informationen.": "pt-p-160-ex1",
    "Vielen Dank für die Informationen. Danke.": "pt-p-160-ex2",
    "Meine Schwester hat nächste Woche die Bestätigung abgegeben.": "pt-d-138-ex1",
    "Meine Schwester hat nächste Woche die Karte abgegeben.": "pt-d-138-ex2",
    "Ich darf am Montag tanzen.": "pt-b-164-ex1",
    "Ich darf am Montag singen.": "pt-b-164-ex2",
    "Wann fährt der Zug nach Köln?": "pt-t-183-ex1",
    "Entschuldigung, wann fährt der Zug nach Köln?": "pt-t-183-ex2",
    "Vielen Dank für das Gespräch.": "pt-p-161-ex1",
    "Vielen Dank für das Gespräch. Danke.": "pt-p-161-ex2",
    "Mein Vater hat heute das Paket abgegeben.": "pt-d-139-ex1",
    "Mein Vater hat heute die Rechnung abgegeben.": "pt-d-139-ex2",
    "Ich darf heute Abend spielen.": "pt-b-165-ex1",
    "Ich darf heute Abend reisen.": "pt-b-165-ex2",
    "Wann fährt der Zug nach Busan?": "pt-t-184-ex1",
    "Entschuldigung, wann fährt der Zug nach Busan?": "pt-t-184-ex2",
    "Vielen Dank für Ihr Angebot.": "pt-p-162-ex1",
    "Vielen Dank für Ihr Angebot. Danke.": "pt-p-162-ex2",
    "Mein Vater hat morgen die Schlüssel abgegeben.": "pt-d-140-ex1",
    "Mein Vater hat morgen das Formular abgegeben.": "pt-d-140-ex2",
    "Ich darf nächste Woche lernen.": "pt-b-166-ex1",
    "Ich darf nächste Woche warten.": "pt-b-166-ex2",
    "Wann fährt der Bus nach Berlin?": "pt-t-185-ex1",
    "Entschuldigung, wann fährt der Bus nach Berlin?": "pt-t-185-ex2",
    "Vielen Dank für die Bestellung.": "pt-p-163-ex1",
    "Vielen Dank für die Bestellung. Danke.": "pt-p-163-ex2",
    "Mein Vater hat am Montag die Bestätigung abgegeben.": "pt-d-141-ex1",
    "Mein Vater hat am Montag die Karte abgegeben.": "pt-d-141-ex2",
    "Ich darf am Wochenende helfen.": "pt-b-167-ex1",
    "Ich darf am Wochenende bezahlen.": "pt-b-167-ex2",
    "Wann fährt der Bus nach München?": "pt-t-186-ex1",
    "Entschuldigung, wann fährt der Bus nach München?": "pt-t-186-ex2",
    "Vielen Dank für die Einladung.": "pt-p-164-ex1",
    "Vielen Dank für die Einladung. Danke.": "pt-p-164-ex2",
    "Mein Vater hat am Freitag das Paket abgegeben.": "pt-d-142-ex1",
    "Mein Vater hat am Freitag die Rechnung abgegeben.": "pt-d-142-ex2",
    "Ich darf jeden Tag frühstücken.": "pt-b-168-ex1",
    "Ich darf jeden Tag einkaufen.": "pt-b-168-ex2",
    "Wann fährt der Bus nach Hamburg?": "pt-t-187-ex1",
    "Entschuldigung, wann fährt der Bus nach Hamburg?": "pt-t-187-ex2",
    "Vielen Dank für Ihre Unterstützung.": "pt-p-165-ex1",
    "Vielen Dank für Ihre Unterstützung. Danke.": "pt-p-165-ex2",
    "Mein Vater hat am Wochenende die Schlüssel abgegeben.": "pt-d-143-ex1",
    "Mein Vater hat am Wochenende das Formular abgegeben.": "pt-d-143-ex2",
    "Ich darf gleich anrufen.": "pt-b-169-ex1",
    "Ich darf gleich aufräumen.": "pt-b-169-ex2",
    "Wann fährt der Bus nach Wien?": "pt-t-188-ex1",
    "Entschuldigung, wann fährt der Bus nach Wien?": "pt-t-188-ex2",
    "Vielen Dank für die Rückmeldung.": "pt-p-166-ex1",
    "Vielen Dank für die Rückmeldung. Danke.": "pt-p-166-ex2",
    "Mein Vater hat nächste Woche die Bestätigung abgegeben.": "pt-d-144-ex1",
    "Mein Vater hat nächste Woche die Karte abgegeben.": "pt-d-144-ex2",
    "Ich darf bald spazieren gehen.": "pt-b-170-ex1",
    "Ich darf bald Fahrrad fahren.": "pt-b-170-ex2",
    "Wann fährt der Bus nach Zürich?": "pt-t-189-ex1",
    "Entschuldigung, wann fährt der Bus nach Zürich?": "pt-t-189-ex2",
    "Vielen Dank für die Zusammenarbeit.": "pt-p-167-ex1",
    "Vielen Dank für die Zusammenarbeit. Danke.": "pt-p-167-ex2",
    "Der Hausmeister hat heute das Paket abgegeben.": "pt-d-145-ex1",
    "Der Hausmeister hat heute die Rechnung abgegeben.": "pt-d-145-ex2",
    "Ich darf morgens schwimmen.": "pt-b-171-ex1",
    "Ich darf morgens schlafen.": "pt-b-171-ex2",
    "Wann fährt der Bus nach Frankfurt?": "pt-t-190-ex1",
    "Entschuldigung, wann fährt der Bus nach Frankfurt?": "pt-t-190-ex2",
    "Vielen Dank für das Verständnis.": "pt-p-168-ex1",
    "Vielen Dank für das Verständnis. Danke.": "pt-p-168-ex2",
    "Der Hausmeister hat morgen die Schlüssel abgegeben.": "pt-d-146-ex1",
    "Der Hausmeister hat morgen das Formular abgegeben.": "pt-d-146-ex2",
    "Ich darf abends arbeiten.": "pt-b-172-ex1",
    "Ich darf abends lesen.": "pt-b-172-ex2",
    "Wann fährt der Bus nach Köln?": "pt-t-191-ex1",
    "Entschuldigung, wann fährt der Bus nach Köln?": "pt-t-191-ex2",
    "Ich entschuldige mich für den Fehler.": "pt-p-169-ex1",
    "Ich entschuldige mich für den Fehler. Danke.": "pt-p-169-ex2",
    "Der Hausmeister hat am Montag die Bestätigung abgegeben.": "pt-d-147-ex1",
    "Der Hausmeister hat am Montag die Karte abgegeben.": "pt-d-147-ex2",
    "Ich möchte heute einen Kaffee.": "pt-b-173-ex1",
    "Ich möchte heute ein Wasser.": "pt-b-173-ex2",
    "Wann fährt der Bus nach Busan?": "pt-t-192-ex1",
    "Entschuldigung, wann fährt der Bus nach Busan?": "pt-t-192-ex2",
    "Ich entschuldige mich für die Unannehmlichkeiten.": "pt-p-170-ex1",
    "Ich entschuldige mich für die Unannehmlichkeiten. Danke.": "pt-p-170-ex2",
    "Der Hausmeister hat am Freitag das Paket abgegeben.": "pt-d-148-ex1",
    "Der Hausmeister hat am Freitag die Rechnung abgegeben.": "pt-d-148-ex2",
    "Ich möchte morgen einen Tisch.": "pt-b-174-ex1",
    "Ich möchte morgen die Rechnung.": "pt-b-174-ex2",
    "Wann fährt die U-Bahn nach Berlin?": "pt-t-193-ex1",
    "Entschuldigung, wann fährt die U-Bahn nach Berlin?": "pt-t-193-ex2",
    "Ich entschuldige mich für die späte Antwort.": "pt-p-171-ex1",
    "Ich entschuldige mich für die späte Antwort. Danke.": "pt-p-171-ex2",
    "Der Hausmeister hat am Wochenende die Schlüssel abgegeben.": "pt-d-149-ex1",
    "Der Hausmeister hat am Wochenende das Formular abgegeben.": "pt-d-149-ex2",
    "Ich möchte jetzt das Ticket.": "pt-b-175-ex1",
    "Ich möchte jetzt einen Platz.": "pt-b-175-ex2",
    "Wann fährt die U-Bahn nach München?": "pt-t-194-ex1",
    "Entschuldigung, wann fährt die U-Bahn nach München?": "pt-t-194-ex2",
    "Ich entschuldige mich für das Problem.": "pt-p-172-ex1",
    "Ich entschuldige mich für das Problem. Danke.": "pt-p-172-ex2",
    "Der Hausmeister hat nächste Woche die Bestätigung abgegeben.": "pt-d-150-ex1",
    "Der Hausmeister hat nächste Woche die Karte abgegeben.": "pt-d-150-ex2",
    "Ich möchte am Montag eine Fahrkarte.": "pt-b-176-ex1",
    "Ich möchte am Montag ein Zimmer.": "pt-b-176-ex2",
    "Wann fährt die U-Bahn nach Hamburg?": "pt-t-195-ex1",
    "Entschuldigung, wann fährt die U-Bahn nach Hamburg?": "pt-t-195-ex2",
    "Ich entschuldige mich für die falsche Lieferung.": "pt-p-173-ex1",
    "Ich entschuldige mich für die falsche Lieferung. Danke.": "pt-p-173-ex2",
    "Die Verkäuferin hat heute das Paket abgegeben.": "pt-d-151-ex1",
    "Die Verkäuferin hat heute die Rechnung abgegeben.": "pt-d-151-ex2",
    "Ich möchte heute Abend einen Termin.": "pt-b-177-ex1",
    "Ich möchte heute Abend das Formular.": "pt-b-177-ex2",
    "Wann fährt die U-Bahn nach Wien?": "pt-t-196-ex1",
    "Entschuldigung, wann fährt die U-Bahn nach Wien?": "pt-t-196-ex2",
    "Ich entschuldige mich für die fehlende Rechnung.": "pt-p-174-ex1",
    "Ich entschuldige mich für die fehlende Rechnung. Danke.": "pt-p-174-ex2",
    "Die Verkäuferin hat morgen die Schlüssel abgegeben.": "pt-d-152-ex1",
    "Die Verkäuferin hat morgen das Formular abgegeben.": "pt-d-152-ex2",
    "Ich möchte nächste Woche eine Bestellung.": "pt-b-178-ex1",
    "Ich möchte nächste Woche einen Apfel.": "pt-b-178-ex2",
    "Wann fährt die U-Bahn nach Zürich?": "pt-t-197-ex1",
    "Entschuldigung, wann fährt die U-Bahn nach Zürich?": "pt-t-197-ex2",
    "Ich entschuldige mich für den Tippfehler.": "pt-p-175-ex1",
    "Ich entschuldige mich für den Tippfehler. Danke.": "pt-p-175-ex2",
    "Die Verkäuferin hat am Montag die Bestätigung abgegeben.": "pt-d-153-ex1",
    "Die Verkäuferin hat am Montag die Karte abgegeben.": "pt-d-153-ex2",
    "Ich möchte am Wochenende das Menü.": "pt-b-179-ex1",
    "Ich möchte am Wochenende eine Quittung.": "pt-b-179-ex2",
    "Wann fährt die U-Bahn nach Frankfurt?": "pt-t-198-ex1",
    "Entschuldigung, wann fährt die U-Bahn nach Frankfurt?": "pt-t-198-ex2",
    "Ich entschuldige mich für die Verzögerung.": "pt-p-176-ex1",
    "Ich entschuldige mich für die Verzögerung. Danke.": "pt-p-176-ex2",
    "Die Verkäuferin hat am Freitag das Paket abgegeben.": "pt-d-154-ex1",
    "Die Verkäuferin hat am Freitag die Rechnung abgegeben.": "pt-d-154-ex2",
    "Ich möchte jeden Tag einen Schlüssel.": "pt-b-180-ex1",
    "Ich möchte jeden Tag ein Foto.": "pt-b-180-ex2",
    "Wann fährt die U-Bahn nach Köln?": "pt-t-199-ex1",
    "Entschuldigung, wann fährt die U-Bahn nach Köln?": "pt-t-199-ex2",
    "Ich entschuldige mich für die Störung.": "pt-p-177-ex1",
    "Ich entschuldige mich für die Störung. Danke.": "pt-p-177-ex2",
    "Die Verkäuferin hat am Wochenende die Schlüssel abgegeben.": "pt-d-155-ex1",
    "Die Verkäuferin hat am Wochenende das Formular abgegeben.": "pt-d-155-ex2",
    "Ich möchte gleich eine Tasse Tee.": "pt-b-181-ex1",
    "Ich möchte gleich einen Stift.": "pt-b-181-ex2",
    "Wann fährt die U-Bahn nach Busan?": "pt-t-200-ex1",
    "Entschuldigung, wann fährt die U-Bahn nach Busan?": "pt-t-200-ex2",
    "Ich möchte einen Platz am Notausgang.": "sv-airport-053",
    "Ich möchte Asyl beantragen.": "sv-immigration-054",
    "Kann ich ein anderes Zimmer haben?": "sv-hotel-053",
    "Bitte ohne Eis.": "sv-restaurant-053",
    "Das ist mein Platz.": "sv-transport-052",
    "Mit Mandelmilch, bitte.": "sv-cafe-053",
    "Wie viel kostet das Stück?": "sv-shopping-058",
    "Muss ich eine Anzahlung leisten?": "sv-hospital-051",
    "Ich habe mich am Kopf verletzt.": "sv-emergency-050",
    "Ist die Gegend hier nachts sicher?": "sv-nightlife-050",
    "Ich möchte einen Schadensersatz beantragen.": "sv-post-049",
    "Kann ich den Mietvertrag vorher lesen?": "sv-rent-049",
    "Ich möchte einen Barttrimmen lassen.": "sv-salon-049",
    "Haben Sie Tabletten gegen Seekrankheit?": "sv-boat-049",
    "Wer ist heute der Pfarrer?": "sv-temple-049",
    "Ich habe Getränke nicht erhalten.": "sv-delivery-049",
    "Ich habe alles mit dem Handy gefilmt.": "sv-accident-050",
    "Kann ich das Führungszeugnis online beantragen?": "sv-paperwork-049",
    "Prost!": "sv-wedding-048",
    "Bitte überweisen Sie fünfzig Euro monatlich auf das Sparkonto.": "sv-bank-048",
    "Ich brauche eine Bescheinigung für das Amt.": "sv-school-048",
    "Wie funktioniert das Gerät mit dem Display?": "sv-gym-048",
    "Ist die Versicherung enthalten?": "sv-car-048",
    "Es gab eine Schlägerei vor dem Lokal.": "sv-police-048",
    "Ich schaffe die Frist nur mit Hilfe.": "sv-office-048",
    "Er lässt sich nicht anfassen.": "sv-vet-048",
    "Die Farbe ist anders als bestellt.": "sv-online-048",
    "Mir ist schwindelig von der Sonne.": "sv-beach-049",
    "Ist der Platz am Zaun erlaubt?": "sv-camping-048",
    "Ich möchte einen Platz am Gang.": "sv-airport-054",
    "Wo ist das Büro für Ausländer?": "sv-immigration-055",
    "Ich möchte ein ruhigeres Zimmer.": "sv-hotel-054",
    "Bitte extra scharf.": "sv-restaurant-054",
    "Wo ist die Fahrradmitnahme?": "sv-transport-053",
    "Extra heiß, bitte.": "sv-cafe-054",
    "Wie viel kostet das zusammen?": "sv-shopping-059",
    "Wo ist die Ambulanz?": "sv-hospital-052",
    "Ich blute.": "sv-emergency-051",
    "Gehen wir noch auf ein Getränk?": "sv-nightlife-051",
    "Hier ist meine Abholbenachrichtigung.": "sv-post-050",
    "Ich möchte den Vertrag erst prüfen lassen.": "sv-rent-050",
    "Bitte den Bart auf Kontur trimmen.": "sv-salon-050",
    "Ich brauche frische Luft.": "sv-boat-050",
    "Kann ich mit dem Pfarrer sprechen?": "sv-temple-050",
    "Ich habe eine optionale Zutat gewählt.": "sv-delivery-050",
    "Wir gehen zur Versicherung.": "sv-accident-051",
    "Wie lange dauert das Führungszeugnis?": "sv-paperwork-050",
    "Ein Hoch auf das Brautpaar!": "sv-wedding-049",
    "Ich möchte einen Kredit beantragen.": "sv-bank-049",
    "Können Sie die Anmeldung bestätigen?": "sv-school-049",
    "Können Sie mir das Programm zeigen?": "sv-gym-049",
    "Wie viel muss ich im Schadensfall selbst zahlen?": "sv-car-049",
    "Zwei Personen haben sich gestritten.": "sv-police-049",
    "Kann jemand die Aufgabe übernehmen?": "sv-office-049",
    "Zeigen Sie mir bitte, wie ich das mache.": "sv-vet-049",
    "Der Artikel ist gebraucht, nicht neu.": "sv-online-049",
    "Ich brauche einen Schatten.": "sv-beach-050",
    "Wo ist die Notfallnummer des Platzes?": "sv-camping-049",
    "Ich möchte einen Platz am Fenster.": "sv-airport-055",
    "Ich habe meinen Aufenthaltstitel.": "sv-immigration-056",
    "Ich möchte ein Zimmer mit Blick.": "sv-hotel-055",
    "Ich möchte ein Wasser ohne Kohlensäure.": "sv-restaurant-055",
    "Kann ich mein Fahrrad mitnehmen?": "sv-transport-054",
    "Bitte nicht zu heiß.": "sv-cafe-055",
    "Ist der Preis im Angebot?": "sv-shopping-060",
    "Muss ich einen Termin machen?": "sv-hospital-053",
    "Ich habe Verbrennungen.": "sv-emergency-052",
    "Was machst du heute Abend?": "sv-nightlife-052",
    "Ich möchte ein Paket abholen.": "sv-post-051",
    "Im Vertrag steht eine Staffelmiete.": "sv-rent-051",
    "Nur den Schnurrbart kürzen.": "sv-salon-051",
    "Wo ist das Deck?": "sv-boat-051",
    "Wann hat das Pfarrbüro offen?": "sv-temple-051",
    "Die Bestellung hat zu lange gedauert.": "sv-delivery-051",
    "Ich melde den Schaden meiner Versicherung.": "sv-accident-052",
    "Ich brauche eine Steueridentifikationsnummer.": "sv-paperwork-051",
    "Spielt die Band noch einen Walzer?": "sv-wedding-050",
    "Wie hoch kann der Kredit sein?": "sv-bank-050",
    "Mein Kind wechselt die Schule.": "sv-school-050",
    "Lädt die Mitgliedskarte auch Getränke?": "sv-gym-050",
    "Ich möchte die Vollkaskoversicherung.": "sv-car-050",
    "Es ist viel zu laut hier, wir haben es gemeldet.": "sv-police-050",
    "Wer ist für den Bereich zuständig?": "sv-office-050",
    "Ich brauche eine Nachkontrolle.": "sv-vet-050",
    "Ich möchte den Artikel zurückgeben.": "sv-online-050",
    "Wo ist der Schatten am Strand?": "sv-beach-051",
    "Gibt es einen Sanitärbereich für Familien?": "sv-camping-050",
    "Kann ich einen Platz neben meiner Frau haben?": "sv-airport-056",
    "Hier ist meine Aufenthaltserlaubnis.": "sv-immigration-057",
    "Ich brauche ein zusätzliches Handtuch.": "sv-hotel-056",
    "Ich möchte ein Wasser mit Kohlensäure.": "sv-restaurant-056",
    "Wo ist das Taxi?": "sv-transport-055",
    "Mit einem Schuss Sirup, bitte.": "sv-cafe-056",
    "Kann ich einen Studentenrabatt bekommen?": "sv-shopping-061",
    "Kann ich heute zum Arzt?": "sv-hospital-054",
    "Ich habe eine allergische Reaktion.": "sv-emergency-053",
    "Hast du Lust, mitzukommen?": "sv-nightlife-053",
    "Kann ich das Paket für meinen Nachbarn abholen?": "sv-post-052",
    "Ist die Staffelmiete rechtens?": "sv-rent-052",
    "Wie viel kostet die Rasur?": "sv-salon-052",
    "Darf man auf dem Deck rauchen?": "sv-boat-052",
    "Ich möchte mich taufen lassen.": "sv-temple-052",
    "Ich möchte mich über die Bestellung beschweren.": "sv-delivery-052",
    "Welche Versicherung zahlt den Schaden?": "sv-accident-053",
    "Wo steht meine Steuernummer?": "sv-paperwork-052",
    "Wann spielt die nächste Runde Musik?": "sv-wedding-051",
    "Wie lange läuft der Kredit?": "sv-bank-051",
    "Wie läuft die Abmeldung ab?": "sv-school-051",
    "Wo ist der Getränkeautomat?": "sv-gym-051",
    "Kann ich das Auto in einer anderen Stadt abgeben?": "sv-car-051",
    "Die Musik läuft jede Nacht bis drei.": "sv-police-051",
    "An wen wende ich mich bei Fragen?": "sv-office-051",
    "Wann soll ich wieder kommen?": "sv-vet-051",
    "Wie funktioniert die Rücksendung?": "sv-online-051",
    "Darf ich hier ein Zelt aufbauen?": "sv-beach-052",
    "Für Kinder gibt es eine Windeltonne?": "sv-camping-051",
    "Ich reise mit meinem Kind.": "sv-airport-057",
    "Ich möchte meinen Aufenthalt anmelden.": "sv-immigration-058",
    "Können Sie mir eine Decke bringen?": "sv-hotel-057",
    "Ein Glas Leitungswasser, bitte.": "sv-restaurant-057",
    "Können Sie mich zum Bahnhof bringen?": "sv-transport-056",
    "Welche Kuchen haben Sie?": "sv-cafe-057",
    "Können Sie mir einen besseren Preis geben?": "sv-shopping-062",
    "Ich habe Schmerzen hier.": "sv-hospital-055",
    "Ich habe etwas Falsches gegessen.": "sv-emergency-054",
    "Ich lade dich zu einem Drink ein.": "sv-nightlife-054",
    "Der Nachbar hat ein Paket für mich angenommen.": "sv-post-053",
    "Die Klausel zur Schönheitsreparatur ist mir unklar.": "sv-rent-053",
    "Ich hätte gern eine Glattrasur.": "sv-salon-053",
    "Wo ist die Toilette an Bord?": "sv-boat-053",
    "Ich möchte mein Kind taufen lassen.": "sv-temple-053",
    "Ich möchte eine Rückerstattung.": "sv-delivery-053",
    "Die Kaskoversicherung übernimmt die Reparatur.": "sv-accident-054",
    "Ich möchte eine Steuererklärung abgeben.": "sv-paperwork-053",
    "Darf ich um diesen Tanz bitten?": "sv-wedding-052",
    "Wie hoch ist die monatliche Rate?": "sv-bank-052",
    "Kann mein Kind in die nächste Klasse wechseln?": "sv-school-052",
    "Darf ich eigene Getränke mitbringen?": "sv-gym-052",
    "Der Tank war halb voll bei Abholung.": "sv-car-052",
    "Die Nachbarn sind völlig ruhig bei uns.": "sv-police-052",
    "Ich schicke die Datei bis Mittag.": "sv-office-052",
    "Soll ich etwas für zu Hause mitnehmen?": "sv-vet-052",
    "Bekomme ich ein Rücksendelabel?": "sv-online-052",
    "Ist Grillen erlaubt?": "sv-beach-053",
    "Wie komme ich zum Supermarkt?": "sv-camping-052",
    "Haben Sie einen Kindersitz?": "sv-airport-058",
    "Wo sind die Formulare?": "sv-immigration-059",
    "Kann ich einen Wecker bekommen?": "sv-hotel-058",
    "Eine Flasche Rotwein, bitte.": "sv-restaurant-058",
    "Können Sie mich zum Flughafen bringen?": "sv-transport-057",
    "Was empfehlen Sie zum Kaffee?": "sv-cafe-058",
    "Brauche ich eine Garantie?": "sv-shopping-064",
    "Der Schmerz ist hier stark.": "sv-hospital-056",
    "Ich glaube, ich habe eine Vergiftung.": "sv-emergency-055",
    "Das erste Getränk geht auf mich.": "sv-nightlife-055",
    "Ich habe die Benachrichtigungskarte nicht gefunden.": "sv-post-054",
    "Muss ich beim Auszug renovieren?": "sv-rent-054",
    "Bitte heißes Handtuch vorher.": "sv-salon-054",
    "Gibt es einen Kiosk an Bord?": "sv-boat-054",
    "Welche Papiere braucht die Taufe?": "sv-temple-054",
    "Bekommen wir eine Entschuldigung?": "sv-delivery-054",
    "Ist die Insassenversicherung auch dabei?": "sv-accident-055",
    "Haben Sie hier Formulare für die Steuer?": "sv-paperwork-054",
    "Tanzst du mit mir?": "sv-wedding-053",
    "Kann ich den Kredit vorzeitig zurückzahlen?": "sv-bank-053",
    "Mein Kind soll eine Klasse wiederholen.": "sv-school-053",
    "Gibt es einen Ruheraum?": "sv-gym-053",
    "Ich möchte das Auto früher zurückgeben.": "sv-car-053",
    "Ich möchte keine Probleme mit den Nachbarn.": "sv-police-053",
    "Die Datei ist im Ordner abgelegt.": "sv-office-053",
    "Braucht er eine Halskrause?": "sv-vet-053",
    "Ist der Rückversand kostenfrei?": "sv-online-053",
    "Wo darf mein Hund ins Wasser?": "sv-beach-054",
    "Wie weit ist der Bäcker?": "sv-camping-053",
    "Ist der Flug voll?": "sv-airport-059",
    "Können Sie mir beim Formular helfen?": "sv-immigration-060",
    "Bitte wecken Sie mich um sieben.": "sv-hotel-059",
    "Was für Bier haben Sie?": "sv-restaurant-059",
    "Bitte zum Hotel Schiller.": "sv-transport-058",
    "Haben Sie auch belegte Brote?": "sv-cafe-059",
    "Wie lange ist die Garantie?": "sv-shopping-065",
    "Es tut weh, wenn ich gehe.": "sv-hospital-057",
    "Ich habe zu viel getrunken.": "sv-emergency-056",
    "Auf dein Wohl!": "sv-nightlife-056",
    "Wie lange liegt das Paket in der Filiale?": "sv-post-055",
    "Wie viel ist die Kaution genau?": "sv-rent-055",
    "Nicht zu nah an der Haut rasieren.": "sv-salon-055",
    "Bekommt man an Bord etwas zu trinken?": "sv-boat-055",
    "Ich bin konfirmiert.": "sv-temple-055",
    "Kann ich eine Gutschrift bekommen?": "sv-delivery-055",
    "Was ist die Selbstbeteiligung?": "sv-accident-056",
    "Kann ich die Steuererklärung abgeben?": "sv-paperwork-055",
    "Ich kann nicht so gut tanzen.": "sv-wedding-054",
    "Gibt es eine Sondertilgung?": "sv-bank-054",
    "Wie wird die Note im Zeugnis berechnet?": "sv-school-054",
    "Wie lange darf ich duschen?": "sv-gym-054",
    "Bitte prüfen Sie das Auto gemeinsam mit mir.": "sv-car-054",
    "Mein Vermieter hat mir die Tür geöffnet.": "sv-police-054",
    "Ich habe die Datei freigegeben.": "sv-office-054",
    "Soll ich die Wunde verbinden?": "sv-vet-054",
    "Bis wann kann ich zurückgeben?": "sv-online-054",
    "Muss mein Hund angeleint sein?": "sv-beach-055",
    "Gibt es morgens frische Brötchen?": "sv-camping-054",
    "Wie lange dauert der Flug?": "sv-airport-060",
    "Ich spreche nur ein bisschen Deutsch.": "sv-immigration-061",
    "Ich brauche einen Adapter.": "sv-hotel-060",
    "Ich möchte ein Bier vom Fass.": "sv-restaurant-060",
    "Wie viel kostet die Fahrt?": "sv-transport-059",
    "Haben Sie ein Frühstücksangebot?": "sv-cafe-060",
    "Bis wann kann ich es zurückgeben?": "sv-shopping-067",
    "Der Schmerz kommt und geht.": "sv-hospital-058",
    "Ich friere.": "sv-emergency-058",
    "Darf ich mich zu euch setzen?": "sv-nightlife-057",
    "Bitte noch einmal zustellen.": "sv-post-056",
    "Wann muss ich die Kaution überweisen?": "sv-rent-056",
    "Ich habe empfindliche Haut.": "sv-salon-056",
    "Wie teuer ist ein Kaffee an Bord?": "sv-boat-056",
    "Wir sind evangelisch.": "sv-temple-056",
    "Ich möchte ein Ersatzgericht.": "sv-delivery-056",
    "Wie hoch ist die Selbstbeteiligung?": "sv-accident-057",
    "Ich brauche eine Bescheinigung für die Bank.": "sv-paperwork-056",
    "Die Musik ist wirklich gut.": "sv-wedding-055",
    "Ich möchte die Rate für drei Monate aussetzen.": "sv-bank-055",
    "Wann gibt es das Zeugnis?": "sv-school-055",
    "Gibt es Fön und Duschgel?": "sv-gym-055",
    "Da ist ein Kratzer, der war schon vorher.": "sv-car-055",
    "Die Wohnung wurde durchsucht.": "sv-police-055",
    "Können Sie die Datei prüfen?": "sv-office-055",
    "Wie lange muss der Verband bleiben?": "sv-vet-055",
    "Die vierzehn Tage sind fast um.": "sv-online-055",
    "Darf ich Muscheln mitnehmen?": "sv-beach-056",
    "Wann ist der Empfang besetzt?": "sv-camping-055",
    "Wie hoch ist die Verspätung?": "sv-airport-061",
    "Können wir auf Englisch sprechen?": "sv-immigration-062",
    "Haben Sie einen Föhn?": "sv-hotel-061",
    "Ein Bier, bitte.": "sv-restaurant-061",
    "Bitte halten Sie hier.": "sv-transport-060",
    "Gibt es ein Frühstück?": "sv-cafe-061",
    "Kann ich das Geld zurückbekommen?": "sv-shopping-068",
    "Ich schlafe schlecht.": "sv-hospital-059",
    "Es ist zu heiß hier.": "sv-emergency-059",
    "Ist hier noch Platz?": "sv-nightlife-058",
    "Kann ich einen neuen Zustelltermin vereinbaren?": "sv-post-057",
    "Brauche ich eine Mietschuldenfreiheitsbescheinigung?": "sv-rent-057",
    "Bitte ein mildes Aftershave.": "sv-salon-057",
    "Wann erreichen wir die Insel?": "sv-boat-057",
    "Wir sind katholisch.": "sv-temple-057",
    "Können Sie das Gericht neu schicken?": "sv-delivery-057",
    "Ich habe eine Teilkasko.": "sv-accident-058",
    "Kann ich eine Bestätigung für den Arbeitgeber bekommen?": "sv-paperwork-057",
    "Ich hole uns etwas zu trinken.": "sv-wedding-056",
    "Ich habe Schwierigkeiten, die Rate zu zahlen.": "sv-bank-056",
    "Kann ich das Zeugnis besprechen?": "sv-school-056",
    "Ist das Studio barrierefrei?": "sv-gym-056",
    "Ich brauche einen Kindersitz.": "sv-car-056",
    "Ich möchte Anzeige gegen unbekannt erstatten.": "sv-police-056",
    "Ich habe eine Anmerkung im Dokument gemacht.": "sv-office-056",
    "Darf er danach schwimmen?": "sv-vet-056",
    "Ich möchte tauschen, nicht zurückgeben.": "sv-online-056",
    "Ist das Sammeln von Steinen verboten?": "sv-beach-057",
    "Wir kommen heute spät an.": "sv-camping-056",
    "Gibt es etwas zu essen?": "sv-airport-062",
    "Brauche ich einen Übersetzer?": "sv-immigration-063",
    "Gibt es einen Aufzug?": "sv-hotel-062",
    "Einen Apfelsaft, bitte.": "sv-restaurant-062",
    "Können Sie hier warten?": "sv-transport-061",
    "Ist das belegte Brot vegetarisch?": "sv-cafe-062",
    "Wo ist die Kasse für Kartenzahlung?": "sv-shopping-069",
    "Ich habe Schlaflosigkeit.": "sv-hospital-060",
    "Können Sie das Fenster öffnen?": "sv-emergency-060",
    "Wir suchen noch eine Bar mit Musik.": "sv-nightlife-059",
    "Bitte an die Packstation liefern.": "sv-post-058",
    "Hier sind meine Gehaltsnachweise.": "sv-rent-058",
    "Mein Bart juckt nach der Rasur.": "sv-salon-058",
    "Ruft man uns, wenn wir anlegen?": "sv-boat-058",
    "Ich bin nicht religiös.": "sv-temple-058",
    "Ich habe ein Foto vom Problem gemacht.": "sv-delivery-058",
    "Ich habe eine Vollkasko.": "sv-accident-059",
    "Ich brauche ein ärztliches Attest.": "sv-paperwork-058",
    "Kann ich dir noch etwas holen?": "sv-wedding-057",
    "Gibt es eine Stundung für diesen Monat?": "sv-bank-057",
    "Mein Kind hat Angst vor der Prüfung.": "sv-school-057",
    "Wo ist der Aufzug zum Umkleidebereich?": "sv-gym-057",
    "Darf ich mit dem Auto nach Österreich fahren?": "sv-car-057",
    "Der Nachbar bedroht mich immer wieder.": "sv-police-057",
    "Der Entwurf ist noch nicht fertig.": "sv-office-057",
    "Wann darf sie wieder Futter?": "sv-vet-057",
    "Gibt es den Artikel in einer anderen Größe?": "sv-online-057",
    "Wo ist der Mülleimer?": "sv-beach-058",
    "Können wir die Schlüssel abholen?": "sv-camping-057",
    "Ich möchte etwas zu trinken.": "sv-airport-063",
    "Ich habe die Anmeldung nicht dabei.": "sv-immigration-064",
    "Wo ist die Treppe?": "sv-hotel-063",
    "Noch ein Glas, bitte.": "sv-restaurant-063",
    "Der Taxameter läuft nicht.": "sv-transport-062",
    "Ich esse glutenfrei.": "sv-cafe-063",
    "Kann ich mit Bargeld zahlen?": "sv-shopping-070",
    "Ich fühle mich schwach.": "sv-hospital-061",
    "Ich muss mich ausruhen.": "sv-emergency-061",
    "Spielt hier heute eine Band?": "sv-nightlife-060",
    "Wie melde ich mich für die Packstation an?": "sv-post-059",
    "Ich habe eine Schufa-Auskunft dabei.": "sv-rent-059",
    "Gibt es Produkte für Bartpflege?": "sv-salon-059",
    "Wie lange haben wir Aufenthalt?": "sv-boat-059",
    "Ich glaube an Gott.": "sv-temple-059",
    "Ich schicke Ihnen das Foto.": "sv-delivery-059",
    "Brauche ich ein ärztliches Attest?": "sv-accident-060",
    "Ich habe die Krankschreibung schon.": "sv-paperwork-059",
    "Wo ist der Fotograf?": "sv-wedding-058",
    "Ich möchte meine Kontodaten aktualisieren.": "sv-bank-058",
    "Gibt es Hilfe bei Prüfungsangst?": "sv-school-058",
    "Kann ich mein Kind mitbringen?": "sv-gym-058",
    "Wo darf ich hier parken?": "sv-car-058",
    "Ich habe Angst nach Hause zu gehen.": "sv-police-058",
    "Ich habe die Zahlen aktualisiert.": "sv-office-058",
    "Soll ich die Zähne täglich putzen?": "sv-vet-058",
    "Bitte senden Sie den Ersatz sofort.": "sv-online-058",
    "Ich möchte den Strand sauber verlassen.": "sv-beach-059",
    "Bekommen wir einen Schlüssel für die Dusche?": "sv-camping-058",
    "Kann ich meine Flasche mitnehmen?": "sv-airport-064",
    "Ich habe meinen Ausweis nicht.": "sv-immigration-065",
    "Gibt es einen Parkplatz?": "sv-hotel-064",
    "Können wir teilen?": "sv-restaurant-064",
    "Bitte langsam fahren.": "sv-transport-063",
    "Gibt es zuckerfreie Getränke?": "sv-cafe-064",
    "Haben Sie Kleingeld?": "sv-shopping-071",
    "Ich habe Schüttelfrost.": "sv-hospital-062",
    "Kann ich mich hier hinsetzen?": "sv-emergency-062",
    "Wann beginnt das DJ-Set?": "sv-nightlife-061",
    "Was ist die Postleitzahl?": "sv-post-060",
    "Kann ich die Miete per Überweisung zahlen?": "sv-rent-060",
    "Welche Creme empfehlen Sie?": "sv-salon-060",
    "Wo ist der Bus zum Strand?": "sv-boat-060",
    "Ich interessiere mich für den Buddhismus.": "sv-temple-060",
    "Hier ist meine Bestellnummer.": "sv-delivery-060",
    "Wo bekomme ich das Gutachten?": "sv-accident-061",
    "Bitte stempeln Sie das Dokument.": "sv-paperwork-060",
    "Wann gibt es die Gruppenfotos?": "sv-wedding-059",
    "Meine Adresse hat sich geändert.": "sv-bank-059",
    "Wie kann ich mein Kind zu Hause unterstützen?": "sv-school-059",
    "Gibt es Kinderbetreuung beim Training?": "sv-gym-059",
    "Ist das Parken am Wochenende frei?": "sv-car-059",
    "Kann ich eine Wegweisung beantragen?": "sv-police-059",
    "Die Zahlen stimmen nicht mit der Rechnung überein.": "sv-office-059",
    "Ich fand Flöhe im Fell.": "sv-vet-059",
    "Wann wird das Geld erstattet?": "sv-online-059",
    "Kann ich ein Boot mieten?": "sv-beach-060",
    "Was ist die Check-out-Zeit?": "sv-camping-059",
    "Wo kann ich Wasser kaufen?": "sv-airport-065",
    "Darf ich meinen Rucksack öffnen?": "sv-immigration-066",
    "Ist das Hotelzentrum in der Nähe?": "sv-hotel-065",
    "Kann ich das mitnehmen?": "sv-restaurant-065",
    "Ich möchte ein Taxi bestellen.": "sv-transport-064",
    "Haben Sie entkoffeinierten Kaffee?": "sv-cafe-065",
    "Wo ist die Rolltreppe?": "sv-shopping-072",
    "Ich bin dehydriert.": "sv-hospital-063",
    "Bitte bringen Sie mich zum Ausgang.": "sv-emergency-063",
    "Kann man hier Musikwünsche machen?": "sv-nightlife-062",
    "Meine Adresse ist nicht richtig geschrieben.": "sv-post-061",
    "An welche Bank zahle ich die Miete?": "sv-rent-061",
    "Ich möchte auch die Nägel machen lassen.": "sv-salon-061",
    "Ich möchte ein Boot mieten.": "sv-boat-061",
    "Ich würde gern mehr über den Glauben lernen.": "sv-temple-061",
    "Wie lautet die Bestellnummer?": "sv-delivery-061",
    "Kann ich die Werkstatt selbst wählen?": "sv-accident-062",
    "Bitte kopieren Sie mein Dokument.": "sv-paperwork-061",
    "Bitte stell dich hier hin.": "sv-wedding-060",
    "Bitte ändern Sie meine Telefonnummer im System.": "sv-bank-060",
    "Welche Bücher braucht mein Kind?": "sv-school-060",
    "Ab welchem Alter darf man trainieren?": "sv-gym-060",
    "Wie lange gilt der Parkschein?": "sv-car-060",
    "Bekomme ich Schutz?": "sv-police-060",
    "Ich brauche die Rechnung als PDF.": "sv-office-060",
    "Wir haben ein neues Kätzchen zu Hause.": "sv-vet-060",
    "Auf welche Karte geht die Rückzahlung?": "sv-online-060",
    "Was kostet eine Stunde mit dem Boot?": "sv-beach-061",
    "Können wir eine Stunde länger bleiben?": "sv-camping-060",
    "Wo ist die Lounge?": "sv-airport-066",
    "Das ist für meinen persönlichen Gebrauch.": "sv-immigration-067",
    "Wie komme ich zum Bahnhof?": "sv-hotel-066",
    "Kann ich das einpacken lassen?": "sv-restaurant-066",
    "Wie lange dauert es bis zum Hotel?": "sv-transport-065",
    "Ist der Kaffee stark?": "sv-cafe-066",
    "In welchem Stock ist die Damenabteilung?": "sv-shopping-073",
    "Ich vertrage das Medikament nicht.": "sv-hospital-064",
    "Ich habe keinen Schlüssel.": "sv-emergency-064",
    "Ist die Tanzfläche unten oder oben?": "sv-nightlife-063",
    "Können Sie die Adresse noch korrigieren?": "sv-post-062",
    "Die Heizung bleibt kalt.": "sv-rent-062",
    "Bitte eine Maniküre.": "sv-salon-062",
    "Was kostet ein Ruderboot pro Stunde?": "sv-boat-062",
    "Gibt es Gesprächskreise?": "sv-temple-062",
    "Kann ich den Lieferstatus sehen?": "sv-delivery-062",
    "Die Werkstatt meines Vertrauens ist in der Innenstadt.": "sv-accident-063",
    "Gibt es einen Kopierer hier?": "sv-paperwork-062",
    "Lächel mal in die Kamera!": "sv-wedding-061",
    "Ich möchte eine Vollmacht für meine Frau einrichten.": "sv-bank-061",
    "Wo kaufe ich die Schulbücher?": "sv-school-061",
    "Gibt es einen Studententarif?": "sv-gym-061",
    "Muss ich die Parkscheibe benutzen?": "sv-car-061",
    "Mein Telefon wird ständig belästigt.": "sv-police-061",
    "Kann die Rechnung an meine Kostenstelle?": "sv-office-061",
    "Kann das die anderen Tiere anstecken?": "sv-vet-061",
    "Die Erstattung ist noch nicht da.": "sv-online-061",
    "Gibt es Schwimmwesten für Kinder?": "sv-beach-062",
    "Bleibt unser Platz frei, wenn wir zum Wandern gehen?": "sv-camping-061",
    "Ich habe kein Handgepäck.": "sv-airport-067",
    "Ich habe Medikamente dabei.": "sv-immigration-068",
    "Können Sie ein Taxi rufen?": "sv-hotel-067",
    "Das Essen ist kalt.": "sv-restaurant-067",
    "Gibt es hier einen Bahnhof?": "sv-transport-066",
    "Kann ich einen Nachschlag bekommen?": "sv-cafe-067",
    "In welchem Stock ist die Herrenabteilung?": "sv-shopping-074",
    "Ich habe eine Allergie.": "sv-hospital-065",
    "Ich habe mich eingeschlossen.": "sv-emergency-065",
    "Ich hole uns noch etwas zu trinken.": "sv-nightlife-064",
    "Gibt es ein Nachsendeabonnement?": "sv-post-063",
    "Im Bad läuft das Wasser nicht ab.": "sv-rent-063",
    "Wie viel kostet eine Maniküre?": "sv-salon-063",
    "Gibt es auch Motorboote?": "sv-boat-063",
    "Gibt es einen Hauskreis?": "sv-temple-063",
    "In der App steht, das Essen ist unterwegs.": "sv-delivery-063",
    "Wann wird der Wagen abgeholt?": "sv-accident-064",
    "Brauche ich eine Einwilligung?": "sv-paperwork-063",
    "Das Foto ist etwas unscharf.": "sv-wedding-062",
    "Kann meine Tochter Geld abheben?": "sv-bank-062",
    "Sind die Bücher leihweise?": "sv-school-062",
    "Gibt es einen Familientarif?": "sv-gym-062",
    "Ich habe einen Strafzettel bekommen.": "sv-car-062",
    "Der Anrufer kennt meinen Namen.": "sv-police-062",
    "Wann wird die Rechnung freigegeben?": "sv-office-062",
    "Welche Wurmkur empfehlen Sie?": "sv-vet-062",
    "Es fehlen noch die Versandkosten.": "sv-online-062",
    "Darf ich das Boot ohne Schein fahren?": "sv-beach-063",
    "Wie ist der Wanderweg zur Quelle?": "sv-camping-062",
    "Mein Koffer ist zu schwer.": "sv-airport-068",
    "Hier ist mein Rezept.": "sv-immigration-069",
    "Können Sie mir ein Restaurant empfehlen?": "sv-hotel-068",
    "Das Essen ist zu salzig.": "sv-restaurant-068",
    "Wo ist der Gleis?": "sv-transport-067",
    "Wo ist der Zucker?": "sv-cafe-068",
    "Gibt es eine Papeterie?": "sv-shopping-075",
    "Ich habe eine Wunde.": "sv-hospital-066",
    "Kann jemand die Tür öffnen?": "sv-emergency-066",
    "Hast du Feuer?": "sv-nightlife-065",
    "Ich bin umgezogen und brauche einen Nachsendeauftrag.": "sv-post-064",
    "Das Fenster im Wohnzimmer schließt nicht.": "sv-rent-064",
    "Bitte die Nagelhaut nicht schneiden.": "sv-salon-064",
    "Für wie viele Personen ist das Boot?": "sv-boat-064",
    "Kann ich der Gemeinde beitreten?": "sv-temple-064",
    "Der Fahrer steht vor einem anderen Haus.": "sv-delivery-064",
    "Wie lange dauert die Reparatur?": "sv-accident-065",
    "Ich lege gegen den Bescheid Widerspruch ein.": "sv-paperwork-064",
    "Ich muss mal kurz raus.": "sv-wedding-063",
    "Wie alt muss man für ein Konto sein?": "sv-bank-063",
    "Wie hoch ist der Elternbeitrag?": "sv-school-063",
    "Kann ich meine Mitgliedschaft pausieren?": "sv-gym-063",
    "Ich möchte den Strafzettel bezahlen.": "sv-car-063",
    "Es kamen Drohbriefe.": "sv-police-063",
    "Ich habe die Lieferung nicht gefunden.": "sv-office-063",
    "Wie oft wiederhole ich die Wurmkur?": "sv-vet-063",
    "Ich möchte mein Konto löschen.": "sv-online-063",
    "Wie weit ist die Insel?": "sv-beach-064",
    "Gibt es eine Karte für die Wanderwege?": "sv-camping-063",
    "Wie viel kostet das Übergepäck?": "sv-airport-069",
    "Ich habe nichts Falsches getan.": "sv-immigration-070",
    "Haben Sie eine Stadtkarte?": "sv-hotel-069",
    "Das Essen ist zu scharf.": "sv-restaurant-069",
    "Auf welchem Gleis fährt der Zug?": "sv-transport-068",
    "Wo ist die Milch?": "sv-cafe-069",
    "Gibt es einen Supermarkt hier?": "sv-shopping-076",
    "Ich habe mich verletzt.": "sv-hospital-067",
    "Der Aufzug steckt fest.": "sv-emergency-067",
    "Rauchen ist hier drinnen verboten.": "sv-nightlife-066",
    "Wie lange gilt der Nachsendeauftrag?": "sv-post-065",
    "Im Flur ist eine Lampe kaputt.": "sv-rent-065",
    "Welchen Nagellack haben Sie?": "sv-salon-065",
    "Brauche ich einen Bootsführerschein?": "sv-boat-065",
    "Wo kann ich mich anmelden?": "sv-temple-065",
    "Ich bin in der Nähe, ich winke.": "sv-delivery-065",
    "Ich brauche einen Leihwagen.": "sv-accident-066",
    "Wie lange ist die Widerspruchsfrist?": "sv-paperwork-065",
    "Es ist ziemlich warm hier.": "sv-wedding-064",
    "Ich möchte mein Konto kündigen.": "sv-bank-064",
    "Wofür wird der Beitrag verwendet?": "sv-school-064",
    "Ich bin vier Wochen im Urlaub.": "sv-gym-064",
    "Gegen den Bescheid möchte ich Einspruch einlegen.": "sv-car-064",
    "Ich habe die Briefe aufgehoben.": "sv-police-064",
    "Der Lieferschein fehlt noch.": "sv-office-064",
    "Mein Hund zieht stark an der Leine.": "sv-vet-064",
    "Bitte löschen Sie meine Daten.": "sv-online-064",
    "Fährt ein Boot zur Insel?": "sv-beach-065",
    "Wie lang ist die leichte Strecke?": "sv-camping-064",
    "Wo ist die Gepäckaufbewahrung?": "sv-airport-070",
    "Kann ich einen Anwalt anrufen?": "sv-immigration-071",
    "Wo ist die Rezeption?": "sv-hotel-070",
    "Das schmeckt nicht.": "sv-restaurant-070",
    "Wo ist der Zug nach Hamburg?": "sv-transport-069",
    "Brauche ich einen Löffel?": "sv-cafe-070",
    "Wo sind die Getränke?": "sv-shopping-077",
    "Ich möchte bald einen Kaffee.": "pt-b-182-ex1",
    "Ich möchte bald ein Wasser.": "pt-b-182-ex2",
    "Wann fährt die Straßenbahn nach Berlin?": "pt-t-201-ex1",
    "Entschuldigung, wann fährt die Straßenbahn nach Berlin?": "pt-t-201-ex2",
    "Ich entschuldige mich für die schlechte Qualität.": "pt-p-178-ex1",
    "Ich entschuldige mich für die schlechte Qualität. Danke.": "pt-p-178-ex2",
    "Die Verkäuferin hat nächste Woche die Bestätigung abgegeben.": "pt-d-156-ex1",
    "Die Verkäuferin hat nächste Woche die Karte abgegeben.": "pt-d-156-ex2",
    "Ich möchte morgens einen Tisch.": "pt-b-183-ex1",
    "Ich möchte morgens die Rechnung.": "pt-b-183-ex2",
    "Wann fährt die Straßenbahn nach München?": "pt-t-202-ex1",
    "Entschuldigung, wann fährt die Straßenbahn nach München?": "pt-t-202-ex2",
    "Ich interessiere mich für Ihr Angebot.": "pt-p-179-ex1",
    "Ich interessiere mich für Ihr Angebot. Danke.": "pt-p-179-ex2",
    "Meine Nachbarin kommt um acht Uhr am Bahnhof vorbei.": "pt-d-157-ex1",
    "Meine Nachbarin kommt um acht Uhr am Bahnhof vorbei. Danke.": "pt-d-157-ex2",
    "Ich möchte abends das Ticket.": "pt-b-184-ex1",
    "Ich möchte abends einen Platz.": "pt-b-184-ex2",
    "Wann fährt die Straßenbahn nach Hamburg?": "pt-t-203-ex1",
    "Entschuldigung, wann fährt die Straßenbahn nach Hamburg?": "pt-t-203-ex2",
    "Ich interessiere mich für die Stelle.": "pt-p-180-ex1",
    "Ich interessiere mich für die Stelle. Danke.": "pt-p-180-ex2",
    "Meine Nachbarin kommt um acht Uhr in der Innenstadt vorbei.": "pt-d-158-ex1",
    "Meine Nachbarin kommt um acht Uhr in der Innenstadt vorbei. Danke.": "pt-d-158-ex2",
    "Ich brauche heute eine Fahrkarte.": "pt-b-185-ex1",
    "Ich brauche heute ein Zimmer.": "pt-b-185-ex2",
    "Wann fährt die Straßenbahn nach Wien?": "pt-t-204-ex1",
    "Entschuldigung, wann fährt die Straßenbahn nach Wien?": "pt-t-204-ex2",
    "Ich interessiere mich für die Wohnung.": "pt-p-181-ex1",
    "Ich interessiere mich für die Wohnung. Danke.": "pt-p-181-ex2",
    "Meine Nachbarin kommt um acht Uhr im Supermarkt vorbei.": "pt-d-159-ex1",
    "Meine Nachbarin kommt um acht Uhr im Supermarkt vorbei. Danke.": "pt-d-159-ex2",
    "Ich brauche morgen einen Termin.": "pt-b-186-ex1",
    "Ich brauche morgen das Formular.": "pt-b-186-ex2",
    "Wann fährt die Straßenbahn nach Zürich?": "pt-t-205-ex1",
    "Entschuldigung, wann fährt die Straßenbahn nach Zürich?": "pt-t-205-ex2",
    "Ich interessiere mich für den Kurs.": "pt-p-182-ex1",
    "Ich interessiere mich für den Kurs. Danke.": "pt-p-182-ex2",
    "Meine Nachbarin kommt um acht Uhr in der Apotheke vorbei.": "pt-d-160-ex1",
    "Meine Nachbarin kommt um acht Uhr in der Apotheke vorbei. Danke.": "pt-d-160-ex2",
    "Ich brauche jetzt eine Bestellung.": "pt-b-187-ex1",
    "Ich brauche jetzt einen Apfel.": "pt-b-187-ex2",
    "Wann fährt die Straßenbahn nach Frankfurt?": "pt-t-206-ex1",
    "Entschuldigung, wann fährt die Straßenbahn nach Frankfurt?": "pt-t-206-ex2",
    "Ich interessiere mich für das Produkt.": "pt-p-183-ex1",
    "Ich interessiere mich für das Produkt. Danke.": "pt-p-183-ex2",
    "Meine Nachbarin kommt um acht Uhr zu Hause vorbei.": "pt-d-161-ex1",
    "Meine Nachbarin kommt um acht Uhr zu Hause vorbei. Danke.": "pt-d-161-ex2",
    "Ich brauche am Montag das Menü.": "pt-b-188-ex1",
    "Ich brauche am Montag eine Quittung.": "pt-b-188-ex2",
    "Wann fährt die Straßenbahn nach Köln?": "pt-t-207-ex1",
    "Entschuldigung, wann fährt die Straßenbahn nach Köln?": "pt-t-207-ex2",
    "Ich interessiere mich für die Zusammenarbeit.": "pt-p-184-ex1",
    "Ich interessiere mich für die Zusammenarbeit. Danke.": "pt-p-184-ex2",
    "Meine Nachbarin kommt um acht Uhr im Büro vorbei.": "pt-d-162-ex1",
    "Meine Nachbarin kommt um acht Uhr im Büro vorbei. Danke.": "pt-d-162-ex2",
    "Ich brauche heute Abend einen Schlüssel.": "pt-b-189-ex1",
    "Ich brauche heute Abend ein Foto.": "pt-b-189-ex2",
    "Wann fährt die Straßenbahn nach Busan?": "pt-t-208-ex1",
    "Entschuldigung, wann fährt die Straßenbahn nach Busan?": "pt-t-208-ex2",
    "Ich interessiere mich für die Messe.": "pt-p-185-ex1",
    "Ich interessiere mich für die Messe. Danke.": "pt-p-185-ex2",
    "Meine Nachbarin kommt um zehn Uhr am Bahnhof vorbei.": "pt-d-163-ex1",
    "Meine Nachbarin kommt um zehn Uhr am Bahnhof vorbei. Danke.": "pt-d-163-ex2",
    "Ich brauche nächste Woche eine Tasse Tee.": "pt-b-190-ex1",
    "Ich brauche nächste Woche einen Stift.": "pt-b-190-ex2",
    "Wann fährt das Schiff nach Berlin?": "pt-t-209-ex1",
    "Entschuldigung, wann fährt das Schiff nach Berlin?": "pt-t-209-ex2",
    "Ich interessiere mich für das Programm.": "pt-p-186-ex1",
    "Ich interessiere mich für das Programm. Danke.": "pt-p-186-ex2",
    "Meine Nachbarin kommt um zehn Uhr in der Innenstadt vorbei.": "pt-d-164-ex1",
    "Meine Nachbarin kommt um zehn Uhr in der Innenstadt vorbei. Danke.": "pt-d-164-ex2",
    "Ich brauche am Wochenende einen Kaffee.": "pt-b-191-ex1",
    "Ich brauche am Wochenende ein Wasser.": "pt-b-191-ex2",
    "Wann fährt das Schiff nach München?": "pt-t-210-ex1",
    "Entschuldigung, wann fährt das Schiff nach München?": "pt-t-210-ex2",
    "Ich interessiere mich für Ihre Dienstleistung.": "pt-p-187-ex1",
    "Ich interessiere mich für Ihre Dienstleistung. Danke.": "pt-p-187-ex2",
    "Meine Nachbarin kommt um zehn Uhr im Supermarkt vorbei.": "pt-d-165-ex1",
    "Meine Nachbarin kommt um zehn Uhr im Supermarkt vorbei. Danke.": "pt-d-165-ex2",
    "Ich brauche jeden Tag einen Tisch.": "pt-b-192-ex1",
    "Ich brauche jeden Tag die Rechnung.": "pt-b-192-ex2",
    "Wann fährt das Schiff nach Hamburg?": "pt-t-211-ex1",
    "Entschuldigung, wann fährt das Schiff nach Hamburg?": "pt-t-211-ex2",
    "Ich interessiere mich für die Mitgliedschaft.": "pt-p-188-ex1",
    "Ich interessiere mich für die Mitgliedschaft. Danke.": "pt-p-188-ex2",
    "Meine Nachbarin kommt um zehn Uhr in der Apotheke vorbei.": "pt-d-166-ex1",
    "Meine Nachbarin kommt um zehn Uhr in der Apotheke vorbei. Danke.": "pt-d-166-ex2",
    "Ich brauche gleich das Ticket.": "pt-b-193-ex1",
    "Ich brauche gleich einen Platz.": "pt-b-193-ex2",
    "Wann fährt das Schiff nach Wien?": "pt-t-212-ex1",
    "Entschuldigung, wann fährt das Schiff nach Wien?": "pt-t-212-ex2",
    "Ich interessiere mich für den Termin.": "pt-p-189-ex1",
    "Ich interessiere mich für den Termin. Danke.": "pt-p-189-ex2",
    "Meine Nachbarin kommt um zehn Uhr zu Hause vorbei.": "pt-d-167-ex1",
    "Meine Nachbarin kommt um zehn Uhr zu Hause vorbei. Danke.": "pt-d-167-ex2",
    "Ich brauche bald eine Fahrkarte.": "pt-b-194-ex1",
    "Ich brauche bald ein Zimmer.": "pt-b-194-ex2",
    "Wann fährt das Schiff nach Zürich?": "pt-t-213-ex1",
    "Entschuldigung, wann fährt das Schiff nach Zürich?": "pt-t-213-ex2",
    "Ich interessiere mich für Ihre Firma.": "pt-p-190-ex1",
    "Ich interessiere mich für Ihre Firma. Danke.": "pt-p-190-ex2",
    "Meine Nachbarin kommt um zehn Uhr im Büro vorbei.": "pt-d-168-ex1",
    "Meine Nachbarin kommt um zehn Uhr im Büro vorbei. Danke.": "pt-d-168-ex2",
    "Ich brauche morgens einen Termin.": "pt-b-195-ex1",
    "Ich brauche morgens das Formular.": "pt-b-195-ex2",
    "Wann fährt das Schiff nach Frankfurt?": "pt-t-214-ex1",
    "Entschuldigung, wann fährt das Schiff nach Frankfurt?": "pt-t-214-ex2",
    "Ich warte auf Ihre Antwort.": "pt-p-191-ex1",
    "Ich warte auf Ihre Antwort. Danke.": "pt-p-191-ex2",
    "Meine Nachbarin kommt um zwölf Uhr am Bahnhof vorbei.": "pt-d-169-ex1",
    "Meine Nachbarin kommt um zwölf Uhr am Bahnhof vorbei. Danke.": "pt-d-169-ex2",
    "Ich brauche abends eine Bestellung.": "pt-b-196-ex1",
    "Ich brauche abends einen Apfel.": "pt-b-196-ex2",
    "Wann fährt das Schiff nach Köln?": "pt-t-215-ex1",
    "Entschuldigung, wann fährt das Schiff nach Köln?": "pt-t-215-ex2",
    "Ich warte auf die Bestätigung.": "pt-p-192-ex1",
    "Ich warte auf die Bestätigung. Danke.": "pt-p-192-ex2",
    "Meine Nachbarin kommt um zwölf Uhr in der Innenstadt vorbei.": "pt-d-170-ex1",
    "Meine Nachbarin kommt um zwölf Uhr in der Innenstadt vorbei. Danke.": "pt-d-170-ex2",
    "Ich kaufe heute das Menü.": "pt-b-197-ex1",
    "Ich kaufe heute eine Quittung.": "pt-b-197-ex2",
    "Wann fährt das Schiff nach Busan?": "pt-t-216-ex1",
    "Entschuldigung, wann fährt das Schiff nach Busan?": "pt-t-216-ex2",
    "Ich warte auf die Lieferung.": "pt-p-193-ex1",
    "Ich warte auf die Lieferung. Danke.": "pt-p-193-ex2",
    "Meine Nachbarin kommt um zwölf Uhr im Supermarkt vorbei.": "pt-d-171-ex1",
    "Meine Nachbarin kommt um zwölf Uhr im Supermarkt vorbei. Danke.": "pt-d-171-ex2",
    "Ich kaufe morgen einen Schlüssel.": "pt-b-198-ex1",
    "Ich kaufe morgen ein Foto.": "pt-b-198-ex2",
    "Wann fährt die Fähre nach Berlin?": "pt-t-217-ex1",
    "Entschuldigung, wann fährt die Fähre nach Berlin?": "pt-t-217-ex2",
    "Ich warte auf den Rückruf.": "pt-p-194-ex1",
    "Ich warte auf den Rückruf. Danke.": "pt-p-194-ex2",
    "Meine Nachbarin kommt um zwölf Uhr in der Apotheke vorbei.": "pt-d-172-ex1",
    "Meine Nachbarin kommt um zwölf Uhr in der Apotheke vorbei. Danke.": "pt-d-172-ex2",
    "Ich kaufe jetzt eine Tasse Tee.": "pt-b-199-ex1",
    "Ich kaufe jetzt einen Stift.": "pt-b-199-ex2",
    "Wann fährt die Fähre nach München?": "pt-t-218-ex1",
    "Entschuldigung, wann fährt die Fähre nach München?": "pt-t-218-ex2",
    "Ich warte auf das Angebot.": "pt-p-195-ex1",
    "Ich warte auf das Angebot. Danke.": "pt-p-195-ex2",
    "Meine Nachbarin kommt um zwölf Uhr zu Hause vorbei.": "pt-d-173-ex1",
    "Meine Nachbarin kommt um zwölf Uhr zu Hause vorbei. Danke.": "pt-d-173-ex2",
    "Ich kaufe am Montag einen Kaffee.": "pt-b-200-ex1",
    "Ich kaufe am Montag ein Wasser.": "pt-b-200-ex2",
    "Wann fährt die Fähre nach Hamburg?": "pt-t-219-ex1",
    "Entschuldigung, wann fährt die Fähre nach Hamburg?": "pt-t-219-ex2",
    "Ich warte auf die Rechnung.": "pt-p-196-ex1",
    "Ich warte auf die Rechnung. Danke.": "pt-p-196-ex2",
    "Meine Nachbarin kommt um zwölf Uhr im Büro vorbei.": "pt-d-174-ex1",
    "Meine Nachbarin kommt um zwölf Uhr im Büro vorbei. Danke.": "pt-d-174-ex2",
    "Ich kaufe heute Abend einen Tisch.": "pt-b-201-ex1",
    "Ich kaufe heute Abend die Rechnung.": "pt-b-201-ex2",
    "Wann fährt die Fähre nach Wien?": "pt-t-220-ex1",
    "Entschuldigung, wann fährt die Fähre nach Wien?": "pt-t-220-ex2",
    "Ich warte auf die Unterlagen.": "pt-p-197-ex1",
    "Ich warte auf die Unterlagen. Danke.": "pt-p-197-ex2",
    "Meine Nachbarin kommt am Nachmittag am Bahnhof vorbei.": "pt-d-175-ex1",
    "Meine Nachbarin kommt am Nachmittag am Bahnhof vorbei. Danke.": "pt-d-175-ex2",
    "Ich kaufe nächste Woche das Ticket.": "pt-b-202-ex1",
    "Ich kaufe nächste Woche einen Platz.": "pt-b-202-ex2",
    "Wann fährt die Fähre nach Zürich?": "pt-t-221-ex1",
    "Entschuldigung, wann fährt die Fähre nach Zürich?": "pt-t-221-ex2",
    "Ich warte auf das Paket.": "pt-p-198-ex1",
    "Ich warte auf das Paket. Danke.": "pt-p-198-ex2",
    "Meine Nachbarin kommt am Nachmittag in der Innenstadt vorbei.": "pt-d-176-ex1",
    "Meine Nachbarin kommt am Nachmittag in der Innenstadt vorbei. Danke.": "pt-d-176-ex2",
    "Ich kaufe am Wochenende eine Fahrkarte.": "pt-b-203-ex1",
    "Ich kaufe am Wochenende ein Zimmer.": "pt-b-203-ex2",
    "Wann fährt die Fähre nach Frankfurt?": "pt-t-222-ex1",
    "Entschuldigung, wann fährt die Fähre nach Frankfurt?": "pt-t-222-ex2",
    "Ich warte auf Ihre Nachricht.": "pt-p-199-ex1",
    "Ich warte auf Ihre Nachricht. Danke.": "pt-p-199-ex2",
    "Meine Nachbarin kommt am Nachmittag im Supermarkt vorbei.": "pt-d-177-ex1",
    "Meine Nachbarin kommt am Nachmittag im Supermarkt vorbei. Danke.": "pt-d-177-ex2",
    "Ich kaufe jeden Tag einen Termin.": "pt-b-204-ex1",
    "Ich kaufe jeden Tag das Formular.": "pt-b-204-ex2",
    "Wann fährt die Fähre nach Köln?": "pt-t-223-ex1",
    "Entschuldigung, wann fährt die Fähre nach Köln?": "pt-t-223-ex2",
    "Ich warte auf die Freigabe.": "pt-p-200-ex1",
    "Ich warte auf die Freigabe. Danke.": "pt-p-200-ex2",
    "Meine Nachbarin kommt am Nachmittag in der Apotheke vorbei.": "pt-d-178-ex1",
    "Meine Nachbarin kommt am Nachmittag in der Apotheke vorbei. Danke.": "pt-d-178-ex2",
    "Ich kaufe gleich eine Bestellung.": "pt-b-205-ex1",
    "Ich kaufe gleich einen Apfel.": "pt-b-205-ex2",
    "Wann fährt die Fähre nach Busan?": "pt-t-224-ex1",
    "Entschuldigung, wann fährt die Fähre nach Busan?": "pt-t-224-ex2",
    "Ich warte auf den Termin.": "pt-p-201-ex1",
    "Ich warte auf den Termin. Danke.": "pt-p-201-ex2",
    "Meine Nachbarin kommt am Nachmittag zu Hause vorbei.": "pt-d-179-ex1",
    "Meine Nachbarin kommt am Nachmittag zu Hause vorbei. Danke.": "pt-d-179-ex2",
    "Ich kaufe bald das Menü.": "pt-b-206-ex1",
    "Ich kaufe bald eine Quittung.": "pt-b-206-ex2",
    "Wann fährt der Fernbus nach Berlin?": "pt-t-225-ex1",
    "Entschuldigung, wann fährt der Fernbus nach Berlin?": "pt-t-225-ex2",
    "Ich warte auf die Zahlung.": "pt-p-202-ex1",
    "Ich warte auf die Zahlung. Danke.": "pt-p-202-ex2",
    "Meine Nachbarin kommt am Nachmittag im Büro vorbei.": "pt-d-180-ex1",
    "Meine Nachbarin kommt am Nachmittag im Büro vorbei. Danke.": "pt-d-180-ex2",
    "Ich kaufe morgens einen Schlüssel.": "pt-b-207-ex1",
    "Ich kaufe morgens ein Foto.": "pt-b-207-ex2",
    "Wann fährt der Fernbus nach München?": "pt-t-226-ex1",
    "Entschuldigung, wann fährt der Fernbus nach München?": "pt-t-226-ex2",
    "Bitte schicken Sie mir das Angebot.": "pt-p-203-ex1",
    "Bitte schicken Sie mir das Angebot. Danke.": "pt-p-203-ex2",
    "Meine Nachbarin kommt am Abend am Bahnhof vorbei.": "pt-d-181-ex1",
    "Meine Nachbarin kommt am Abend am Bahnhof vorbei. Danke.": "pt-d-181-ex2",
    "Ich kaufe abends eine Tasse Tee.": "pt-b-208-ex1",
    "Ich kaufe abends einen Stift.": "pt-b-208-ex2",
    "Wann fährt der Fernbus nach Hamburg?": "pt-t-227-ex1",
    "Entschuldigung, wann fährt der Fernbus nach Hamburg?": "pt-t-227-ex2",
    "Bitte schicken Sie mir die Bestätigung.": "pt-p-205-ex1",
    "Bitte schicken Sie mir die Bestätigung. Danke.": "pt-p-205-ex2",
    "Meine Nachbarin kommt am Abend in der Innenstadt vorbei.": "pt-d-182-ex1",
    "Meine Nachbarin kommt am Abend in der Innenstadt vorbei. Danke.": "pt-d-182-ex2",
    "Ich suche heute einen Kaffee.": "pt-b-209-ex1",
    "Ich suche heute ein Wasser.": "pt-b-209-ex2",
    "Wann fährt der Fernbus nach Wien?": "pt-t-228-ex1",
    "Entschuldigung, wann fährt der Fernbus nach Wien?": "pt-t-228-ex2",
    "Bitte schicken Sie mir die Unterlagen.": "pt-p-206-ex1",
    "Bitte schicken Sie mir die Unterlagen. Danke.": "pt-p-206-ex2",
    "Meine Nachbarin kommt am Abend im Supermarkt vorbei.": "pt-d-183-ex1",
    "Meine Nachbarin kommt am Abend im Supermarkt vorbei. Danke.": "pt-d-183-ex2",
    "Ich suche morgen einen Tisch.": "pt-b-210-ex1",
    "Ich suche morgen die Rechnung.": "pt-b-210-ex2",
    "Wann fährt der Fernbus nach Zürich?": "pt-t-229-ex1",
    "Entschuldigung, wann fährt der Fernbus nach Zürich?": "pt-t-229-ex2",
    "Bitte schicken Sie mir die Adresse.": "pt-p-207-ex1",
    "Bitte schicken Sie mir die Adresse. Danke.": "pt-p-207-ex2",
    "Meine Nachbarin kommt am Abend in der Apotheke vorbei.": "pt-d-184-ex1",
    "Meine Nachbarin kommt am Abend in der Apotheke vorbei. Danke.": "pt-d-184-ex2",
    "Ich suche jetzt das Ticket.": "pt-b-211-ex1",
    "Ich suche jetzt einen Platz.": "pt-b-211-ex2",
    "Wann fährt der Fernbus nach Frankfurt?": "pt-t-230-ex1",
    "Entschuldigung, wann fährt der Fernbus nach Frankfurt?": "pt-t-230-ex2",
    "Bitte schicken Sie mir die Preisliste.": "pt-p-208-ex1",
    "Bitte schicken Sie mir die Preisliste. Danke.": "pt-p-208-ex2",
    "Meine Nachbarin kommt am Abend zu Hause vorbei.": "pt-d-185-ex1",
    "Meine Nachbarin kommt am Abend zu Hause vorbei. Danke.": "pt-d-185-ex2",
    "Ich suche am Montag eine Fahrkarte.": "pt-b-212-ex1",
    "Ich suche am Montag ein Zimmer.": "pt-b-212-ex2",
    "Wann fährt der Fernbus nach Köln?": "pt-t-231-ex1",
    "Entschuldigung, wann fährt der Fernbus nach Köln?": "pt-t-231-ex2",
    "Bitte schicken Sie mir den Vertrag.": "pt-p-209-ex1",
    "Bitte schicken Sie mir den Vertrag. Danke.": "pt-p-209-ex2",
    "Meine Nachbarin kommt am Abend im Büro vorbei.": "pt-d-186-ex1",
    "Meine Nachbarin kommt am Abend im Büro vorbei. Danke.": "pt-d-186-ex2",
    "Ich suche heute Abend einen Termin.": "pt-b-213-ex1",
    "Ich suche heute Abend das Formular.": "pt-b-213-ex2",
    "Wann fährt der Fernbus nach Busan?": "pt-t-232-ex1",
    "Entschuldigung, wann fährt der Fernbus nach Busan?": "pt-t-232-ex2",
    "Bitte schicken Sie mir die Datei.": "pt-p-210-ex1",
    "Bitte schicken Sie mir die Datei. Danke.": "pt-p-210-ex2",
    "Meine Nachbarin kommt nach der Arbeit am Bahnhof vorbei.": "pt-d-187-ex1",
    "Meine Nachbarin kommt nach der Arbeit am Bahnhof vorbei. Danke.": "pt-d-187-ex2",
    "Ich suche nächste Woche eine Bestellung.": "pt-b-214-ex1",
    "Ich suche nächste Woche einen Apfel.": "pt-b-214-ex2",
    "Ich fahre nach München.": "pt-t-233-ex1",
    "Ich fahre nach München. Danke.": "pt-t-233-ex2",
    "Bitte schicken Sie mir das Formular.": "pt-p-211-ex1",
    "Bitte schicken Sie mir das Formular. Danke.": "pt-p-211-ex2",
    "Meine Nachbarin kommt nach der Arbeit in der Innenstadt vorbei.": "pt-d-188-ex1",
    "Meine Nachbarin kommt nach der Arbeit in der Innenstadt vorbei. Danke.": "pt-d-188-ex2",
    "Ich suche am Wochenende das Menü.": "pt-b-215-ex1",
    "Ich suche am Wochenende eine Quittung.": "pt-b-215-ex2",
    "Ich fahre nach Hamburg.": "pt-t-234-ex1",
    "Ich fahre nach Hamburg. Danke.": "pt-t-234-ex2",
    "Bitte schicken Sie mir die Informationen.": "pt-p-212-ex1",
    "Bitte schicken Sie mir die Informationen. Danke.": "pt-p-212-ex2",
    "Meine Nachbarin kommt nach der Arbeit im Supermarkt vorbei.": "pt-d-189-ex1",
    "Meine Nachbarin kommt nach der Arbeit im Supermarkt vorbei. Danke.": "pt-d-189-ex2",
    "Ich suche jeden Tag einen Schlüssel.": "pt-b-216-ex1",
    "Ich suche jeden Tag ein Foto.": "pt-b-216-ex2",
    "Ich fahre nach Wien.": "pt-t-235-ex1",
    "Ich fahre nach Wien. Danke.": "pt-t-235-ex2",
    "Bitte schicken Sie mir die Quittung.": "pt-p-213-ex1",
    "Bitte schicken Sie mir die Quittung. Danke.": "pt-p-213-ex2",
    "Meine Nachbarin kommt nach der Arbeit in der Apotheke vorbei.": "pt-d-190-ex1",
    "Meine Nachbarin kommt nach der Arbeit in der Apotheke vorbei. Danke.": "pt-d-190-ex2",
    "Ich suche gleich eine Tasse Tee.": "pt-b-217-ex1",
    "Ich suche gleich einen Stift.": "pt-b-217-ex2",
    "Ich fahre nach Zürich.": "pt-t-236-ex1",
    "Ich fahre nach Zürich. Danke.": "pt-t-236-ex2",
    "Bitte schicken Sie mir die Details.": "pt-p-214-ex1",
    "Bitte schicken Sie mir die Details. Danke.": "pt-p-214-ex2",
    "Meine Nachbarin kommt nach der Arbeit zu Hause vorbei.": "pt-d-191-ex1",
    "Meine Nachbarin kommt nach der Arbeit zu Hause vorbei. Danke.": "pt-d-191-ex2",
    "Ich suche bald einen Kaffee.": "pt-b-218-ex1",
    "Ich suche bald ein Wasser.": "pt-b-218-ex2",
    "Ich fahre nach Frankfurt.": "pt-t-237-ex1",
    "Ich fahre nach Frankfurt. Danke.": "pt-t-237-ex2",
    "Bitte senden Sie mir das Angebot per E-Mail.": "pt-p-215-ex1",
    "Bitte senden Sie mir das Angebot per E-Mail. Danke.": "pt-p-215-ex2",
    "Meine Nachbarin kommt nach der Arbeit im Büro vorbei.": "pt-d-192-ex1",
    "Meine Nachbarin kommt nach der Arbeit im Büro vorbei. Danke.": "pt-d-192-ex2",
    "Ich suche morgens einen Tisch.": "pt-b-219-ex1",
    "Ich suche morgens die Rechnung.": "pt-b-219-ex2",
    "Ich fahre nach Köln.": "pt-t-238-ex1",
    "Ich fahre nach Köln. Danke.": "pt-t-238-ex2",
    "Bitte senden Sie mir die Rechnung per E-Mail.": "pt-p-216-ex1",
    "Bitte senden Sie mir die Rechnung per E-Mail. Danke.": "pt-p-216-ex2",
    "Mein Kollege kommt um acht Uhr am Bahnhof vorbei.": "pt-d-193-ex1",
    "Mein Kollege kommt um acht Uhr am Bahnhof vorbei. Danke.": "pt-d-193-ex2",
    "Ich suche abends das Ticket.": "pt-b-220-ex1",
    "Ich suche abends einen Platz.": "pt-b-220-ex2",
    "Ich fahre nach Busan.": "pt-t-239-ex1",
    "Ich fahre nach Busan. Danke.": "pt-t-239-ex2",
    "Bitte senden Sie mir die Bestätigung per E-Mail.": "pt-p-217-ex1",
    "Bitte senden Sie mir die Bestätigung per E-Mail. Danke.": "pt-p-217-ex2",
    "Mein Kollege kommt um acht Uhr in der Innenstadt vorbei.": "pt-d-194-ex1",
    "Mein Kollege kommt um acht Uhr in der Innenstadt vorbei. Danke.": "pt-d-194-ex2",
    "Ich nehme heute eine Fahrkarte.": "pt-b-221-ex1",
    "Ich nehme heute ein Zimmer.": "pt-b-221-ex2",
    "Ich fliege nach Berlin.": "pt-t-240-ex1",
    "Ich fliege nach Berlin. Danke.": "pt-t-240-ex2",
    "Bitte senden Sie mir die Unterlagen per E-Mail.": "pt-p-218-ex1",
    "Bitte senden Sie mir die Unterlagen per E-Mail. Danke.": "pt-p-218-ex2",
    "Mein Kollege kommt um acht Uhr im Supermarkt vorbei.": "pt-d-195-ex1",
    "Mein Kollege kommt um acht Uhr im Supermarkt vorbei. Danke.": "pt-d-195-ex2",
    "Ich nehme morgen einen Termin.": "pt-b-222-ex1",
    "Ich nehme morgen das Formular.": "pt-b-222-ex2",
    "Ich fliege nach München.": "pt-t-241-ex1",
    "Ich fliege nach München. Danke.": "pt-t-241-ex2",
    "Bitte senden Sie mir die Adresse per E-Mail.": "pt-p-219-ex1",
    "Bitte senden Sie mir die Adresse per E-Mail. Danke.": "pt-p-219-ex2",
    "Mein Kollege kommt um acht Uhr in der Apotheke vorbei.": "pt-d-196-ex1",
    "Mein Kollege kommt um acht Uhr in der Apotheke vorbei. Danke.": "pt-d-196-ex2",
    "Ich nehme jetzt eine Bestellung.": "pt-b-223-ex1",
    "Ich nehme jetzt einen Apfel.": "pt-b-223-ex2",
    "Ich fliege nach Hamburg.": "pt-t-242-ex1",
    "Ich fliege nach Hamburg. Danke.": "pt-t-242-ex2",
    "Bitte senden Sie mir die Preisliste per E-Mail.": "pt-p-220-ex1",
    "Bitte senden Sie mir die Preisliste per E-Mail. Danke.": "pt-p-220-ex2",
    "Mein Kollege kommt um acht Uhr zu Hause vorbei.": "pt-d-197-ex1",
    "Mein Kollege kommt um acht Uhr zu Hause vorbei. Danke.": "pt-d-197-ex2",
    "Ich nehme am Montag das Menü.": "pt-b-224-ex1",
    "Ich nehme am Montag eine Quittung.": "pt-b-224-ex2",
    "Ich fliege nach Wien.": "pt-t-243-ex1",
    "Ich fliege nach Wien. Danke.": "pt-t-243-ex2",
    "Bitte senden Sie mir den Vertrag per E-Mail.": "pt-p-221-ex1",
    "Bitte senden Sie mir den Vertrag per E-Mail. Danke.": "pt-p-221-ex2",
    "Mein Kollege kommt um acht Uhr im Büro vorbei.": "pt-d-198-ex1",
    "Mein Kollege kommt um acht Uhr im Büro vorbei. Danke.": "pt-d-198-ex2",
    "Ich nehme heute Abend einen Schlüssel.": "pt-b-225-ex1",
    "Ich nehme heute Abend ein Foto.": "pt-b-225-ex2",
    "Ich fliege nach Zürich.": "pt-t-244-ex1",
    "Ich fliege nach Zürich. Danke.": "pt-t-244-ex2",
    "Bitte senden Sie mir die Datei per E-Mail.": "pt-p-222-ex1",
    "Bitte senden Sie mir die Datei per E-Mail. Danke.": "pt-p-222-ex2",
    "Mein Kollege kommt um zehn Uhr am Bahnhof vorbei.": "pt-d-199-ex1",
    "Mein Kollege kommt um zehn Uhr am Bahnhof vorbei. Danke.": "pt-d-199-ex2",
    "Ich nehme nächste Woche eine Tasse Tee.": "pt-b-226-ex1",
    "Ich nehme nächste Woche einen Stift.": "pt-b-226-ex2",
    "Ich fliege nach Frankfurt.": "pt-t-245-ex1",
    "Ich fliege nach Frankfurt. Danke.": "pt-t-245-ex2",
    "Bitte senden Sie mir das Formular per E-Mail.": "pt-p-223-ex1",
    "Bitte senden Sie mir das Formular per E-Mail. Danke.": "pt-p-223-ex2",
    "Mein Kollege kommt um zehn Uhr in der Innenstadt vorbei.": "pt-d-200-ex1",
    "Mein Kollege kommt um zehn Uhr in der Innenstadt vorbei. Danke.": "pt-d-200-ex2",
    "Ich nehme am Wochenende einen Kaffee.": "pt-b-227-ex1",
    "Ich nehme am Wochenende ein Wasser.": "pt-b-227-ex2",
    "Ich fliege nach Köln.": "pt-t-246-ex1",
    "Ich fliege nach Köln. Danke.": "pt-t-246-ex2",
    "Bitte senden Sie mir die Informationen per E-Mail.": "pt-p-224-ex1",
    "Bitte senden Sie mir die Informationen per E-Mail. Danke.": "pt-p-224-ex2",
    "Mein Kollege kommt um zehn Uhr im Supermarkt vorbei.": "pt-d-201-ex1",
    "Mein Kollege kommt um zehn Uhr im Supermarkt vorbei. Danke.": "pt-d-201-ex2",
    "Ich nehme jeden Tag einen Tisch.": "pt-b-228-ex1",
    "Ich nehme jeden Tag die Rechnung.": "pt-b-228-ex2",
    "Ich fliege nach Busan.": "pt-t-247-ex1",
    "Ich fliege nach Busan. Danke.": "pt-t-247-ex2",
    "Bitte senden Sie mir die Quittung per E-Mail.": "pt-p-225-ex1",
    "Bitte senden Sie mir die Quittung per E-Mail. Danke.": "pt-p-225-ex2",
    "Mein Kollege kommt um zehn Uhr in der Apotheke vorbei.": "pt-d-202-ex1",
    "Mein Kollege kommt um zehn Uhr in der Apotheke vorbei. Danke.": "pt-d-202-ex2",
    "Ich nehme gleich das Ticket.": "pt-b-229-ex1",
    "Ich nehme gleich einen Platz.": "pt-b-229-ex2",
    "Ich reise nach Berlin.": "pt-t-248-ex1",
    "Ich reise nach Berlin. Danke.": "pt-t-248-ex2",
    "Bitte senden Sie mir die Details per E-Mail.": "pt-p-226-ex1",
    "Bitte senden Sie mir die Details per E-Mail. Danke.": "pt-p-226-ex2",
    "Mein Kollege kommt um zehn Uhr zu Hause vorbei.": "pt-d-203-ex1",
    "Mein Kollege kommt um zehn Uhr zu Hause vorbei. Danke.": "pt-d-203-ex2",
    "Ich nehme bald eine Fahrkarte.": "pt-b-230-ex1",
    "Ich nehme bald ein Zimmer.": "pt-b-230-ex2",
    "Ich reise nach München.": "pt-t-249-ex1",
    "Ich reise nach München. Danke.": "pt-t-249-ex2",
    "Ich habe eine Frage an Sie.": "pt-p-227-ex1",
    "Ich habe eine Frage an Sie. Danke.": "pt-p-227-ex2",
    "Mein Kollege kommt um zehn Uhr im Büro vorbei.": "pt-d-204-ex1",
    "Mein Kollege kommt um zehn Uhr im Büro vorbei. Danke.": "pt-d-204-ex2",
    "Ich nehme morgens einen Termin.": "pt-b-231-ex1",
    "Ich nehme morgens das Formular.": "pt-b-231-ex2",
    "Ich reise nach Hamburg.": "pt-t-250-ex1",
    "Ich reise nach Hamburg. Danke.": "pt-t-250-ex2",
    "Ich habe eine Bitte an Sie.": "pt-p-228-ex1",
    "Ich habe eine Bitte an Sie. Danke.": "pt-p-228-ex2",
    "Mein Kollege kommt um zwölf Uhr am Bahnhof vorbei.": "pt-d-205-ex1",
    "Mein Kollege kommt um zwölf Uhr am Bahnhof vorbei. Danke.": "pt-d-205-ex2",
    "Ich nehme abends eine Bestellung.": "pt-b-232-ex1",
    "Ich nehme abends einen Apfel.": "pt-b-232-ex2",
    "Ich reise nach Wien.": "pt-t-251-ex1",
    "Ich reise nach Wien. Danke.": "pt-t-251-ex2",
    "Ich habe ein Anliegen an Sie.": "pt-p-229-ex1",
    "Ich habe ein Anliegen an Sie. Danke.": "pt-p-229-ex2",
    "Mein Kollege kommt um zwölf Uhr in der Innenstadt vorbei.": "pt-d-206-ex1",
    "Mein Kollege kommt um zwölf Uhr in der Innenstadt vorbei. Danke.": "pt-d-206-ex2",
    "Ich habe heute das Menü.": "pt-b-233-ex1",
    "Ich habe heute eine Quittung.": "pt-b-233-ex2",
    "Ich reise nach Zürich.": "pt-t-252-ex1",
    "Ich reise nach Zürich. Danke.": "pt-t-252-ex2",
    "Ich habe eine Nachricht an Sie.": "pt-p-230-ex1",
    "Ich habe eine Nachricht an Sie. Danke.": "pt-p-230-ex2",
    "Mein Kollege kommt um zwölf Uhr im Supermarkt vorbei.": "pt-d-207-ex1",
    "Mein Kollege kommt um zwölf Uhr im Supermarkt vorbei. Danke.": "pt-d-207-ex2",
    "Ich habe morgen einen Schlüssel.": "pt-b-234-ex1",
    "Ich habe morgen ein Foto.": "pt-b-234-ex2",
    "Ich reise nach Frankfurt.": "pt-t-253-ex1",
    "Ich reise nach Frankfurt. Danke.": "pt-t-253-ex2",
    "Ich habe einen Termin an Sie.": "pt-p-231-ex1",
    "Ich habe einen Termin an Sie. Danke.": "pt-p-231-ex2",
    "Mein Kollege kommt um zwölf Uhr in der Apotheke vorbei.": "pt-d-208-ex1",
    "Mein Kollege kommt um zwölf Uhr in der Apotheke vorbei. Danke.": "pt-d-208-ex2",
    "Ich habe jetzt eine Tasse Tee.": "pt-b-235-ex1",
    "Ich habe jetzt einen Stift.": "pt-b-235-ex2",
    "Ich reise nach Köln.": "pt-t-254-ex1",
    "Ich reise nach Köln. Danke.": "pt-t-254-ex2",
    "Ich habe eine Bestellung an Sie.": "pt-p-232-ex1",
    "Ich habe eine Bestellung an Sie. Danke.": "pt-p-232-ex2",
    "Mein Kollege kommt um zwölf Uhr zu Hause vorbei.": "pt-d-209-ex1",
    "Mein Kollege kommt um zwölf Uhr zu Hause vorbei. Danke.": "pt-d-209-ex2",
    "Ich habe am Montag einen Kaffee.": "pt-b-236-ex1",
    "Ich habe am Montag ein Wasser.": "pt-b-236-ex2",
    "Ich reise nach Busan.": "pt-t-255-ex1",
    "Ich reise nach Busan. Danke.": "pt-t-255-ex2",
    "Ich habe ein Problem an Sie.": "pt-p-233-ex1",
    "Ich habe ein Problem an Sie. Danke.": "pt-p-233-ex2",
    "Mein Kollege kommt um zwölf Uhr im Büro vorbei.": "pt-d-210-ex1",
    "Mein Kollege kommt um zwölf Uhr im Büro vorbei. Danke.": "pt-d-210-ex2",
    "Ich habe heute Abend einen Tisch.": "pt-b-237-ex1",
    "Ich habe heute Abend die Rechnung.": "pt-b-237-ex2",
    "Ich fahre morgen nach Berlin.": "pt-t-256-ex1",
    "Ich fahre morgen nach Berlin. Danke.": "pt-t-256-ex2",
    "Ich habe eine Reklamation an Sie.": "pt-p-234-ex1",
    "Ich habe eine Reklamation an Sie. Danke.": "pt-p-234-ex2",
    "Mein Kollege kommt am Nachmittag am Bahnhof vorbei.": "pt-d-211-ex1",
    "Mein Kollege kommt am Nachmittag am Bahnhof vorbei. Danke.": "pt-d-211-ex2",
    "Ich habe nächste Woche das Ticket.": "pt-b-238-ex1",
    "Ich habe nächste Woche einen Platz.": "pt-b-238-ex2",
    "Ich fahre morgen nach München.": "pt-t-257-ex1",
    "Ich fahre morgen nach München. Danke.": "pt-t-257-ex2",
    "Ich habe eine Anfrage an Sie.": "pt-p-235-ex1",
    "Ich habe eine Anfrage an Sie. Danke.": "pt-p-235-ex2",
    "Mein Kollege kommt am Nachmittag in der Innenstadt vorbei.": "pt-d-212-ex1",
    "Mein Kollege kommt am Nachmittag in der Innenstadt vorbei. Danke.": "pt-d-212-ex2",
    "Ich habe am Wochenende eine Fahrkarte.": "pt-b-239-ex1",
    "Ich habe am Wochenende ein Zimmer.": "pt-b-239-ex2",
    "Ich fahre morgen nach Hamburg.": "pt-t-258-ex1",
    "Ich fahre morgen nach Hamburg. Danke.": "pt-t-258-ex2",
    "Ich habe ein Dokument an Sie.": "pt-p-236-ex1",
    "Ich habe ein Dokument an Sie. Danke.": "pt-p-236-ex2",
    "Mein Kollege kommt am Nachmittag im Supermarkt vorbei.": "pt-d-213-ex1",
    "Mein Kollege kommt am Nachmittag im Supermarkt vorbei. Danke.": "pt-d-213-ex2",
    "Ich habe jeden Tag einen Termin.": "pt-b-240-ex1",
    "Ich habe jeden Tag das Formular.": "pt-b-240-ex2",
    "Ich fahre morgen nach Wien.": "pt-t-259-ex1",
    "Ich fahre morgen nach Wien. Danke.": "pt-t-259-ex2",
    "Ich habe eine Information an Sie.": "pt-p-237-ex1",
    "Ich habe eine Information an Sie. Danke.": "pt-p-237-ex2",
    "Mein Kollege kommt am Nachmittag in der Apotheke vorbei.": "pt-d-214-ex1",
    "Mein Kollege kommt am Nachmittag in der Apotheke vorbei. Danke.": "pt-d-214-ex2",
    "Ich habe gleich eine Bestellung.": "pt-b-241-ex1",
    "Ich habe gleich einen Apfel.": "pt-b-241-ex2",
    "Ich fahre morgen nach Zürich.": "pt-t-260-ex1",
    "Ich fahre morgen nach Zürich. Danke.": "pt-t-260-ex2",
    "Ich habe einen Vorschlag an Sie.": "pt-p-238-ex1",
    "Ich habe einen Vorschlag an Sie. Danke.": "pt-p-238-ex2",
    "Mein Kollege kommt am Nachmittag zu Hause vorbei.": "pt-d-215-ex1",
    "Mein Kollege kommt am Nachmittag zu Hause vorbei. Danke.": "pt-d-215-ex2",
    "Ich habe bald das Menü.": "pt-b-242-ex1",
    "Ich habe bald eine Quittung.": "pt-b-242-ex2",
    "Ich fahre morgen nach Frankfurt.": "pt-t-261-ex1",
    "Ich fahre morgen nach Frankfurt. Danke.": "pt-t-261-ex2",
    "Ich habe eine Nachricht für Sie.": "pt-p-239-ex1",
    "Ich habe eine Nachricht für Sie. Danke.": "pt-p-239-ex2",
    "Mein Kollege kommt am Nachmittag im Büro vorbei.": "pt-d-216-ex1",
    "Mein Kollege kommt am Nachmittag im Büro vorbei. Danke.": "pt-d-216-ex2",
    "Ich habe morgens einen Schlüssel.": "pt-b-243-ex1",
    "Ich habe morgens ein Foto.": "pt-b-243-ex2",
    "Ich fahre morgen nach Köln.": "pt-t-262-ex1",
    "Ich fahre morgen nach Köln. Danke.": "pt-t-262-ex2",
    "Ich habe eine Information für Sie.": "pt-p-240-ex1",
    "Ich habe eine Information für Sie. Danke.": "pt-p-240-ex2",
    "Mein Kollege kommt am Abend am Bahnhof vorbei.": "pt-d-217-ex1",
    "Mein Kollege kommt am Abend am Bahnhof vorbei. Danke.": "pt-d-217-ex2",
    "Ich habe abends eine Tasse Tee.": "pt-b-244-ex1",
    "Ich habe abends einen Stift.": "pt-b-244-ex2",
    "Ich fahre morgen nach Busan.": "pt-t-263-ex1",
    "Ich fahre morgen nach Busan. Danke.": "pt-t-263-ex2",
    "Wie viel kostet die Aufbewahrung pro Tag?": "sv-airport-071",
    "Ich verstehe diese Frage nicht.": "sv-immigration-072",
    "Ich bin um zwei Uhr angekommen.": "sv-hotel-071",
    "Das habe ich nicht bestellt.": "sv-restaurant-071",
    "Ist das der Zug nach Berlin?": "sv-transport-070",
    "Kann ich einen Teller haben?": "sv-cafe-071",
    "Wo ist das Brot?": "sv-shopping-078",
    "Ich habe mir den Knöchel verstaucht.": "sv-hospital-068",
    "Ich brauche Strom für mein Handy.": "sv-emergency-068",
    "Wo darf man rauchen?": "sv-nightlife-067",
    "Ich möchte einem Paket retournieren.": "sv-post-066",
    "Seit gestern gibt es kein warmes Wasser.": "sv-rent-066",
    "Bitte ein helles Rosa.": "sv-salon-066",
    "Kann ich ohne Erfahrung fahren?": "sv-boat-066",
    "Gibt es einen Pilgerweg in der Nähe?": "sv-temple-066",
    "Der Fahrer hat angerufen.": "sv-delivery-066",
    "Übernimmt die Versicherung den Leihwagen?": "sv-accident-067",
    "Ich habe die Frist verpasst.": "sv-paperwork-066",
    "Mir ist ein bisschen schwindelig.": "sv-wedding-065",
    "Was passiert mit dem Restguthaben?": "sv-bank-065",
    "Ich möchte dem Elternbeirat beitreten.": "sv-school-065",
    "Was passiert bei einem Umzug?": "sv-gym-065",
    "Die Beschilderung war unklar.": "sv-car-065",
    "Ich habe schriftliche Beweise.": "sv-police-065",
    "Können Sie beim Lieferanten nachfragen?": "sv-office-065",
    "Er bellt alle anderen Hunde an.": "sv-vet-065",
    "Wie kann ich mein Passwort ändern?": "sv-online-065",
    "Wann fährt das letzte Boot zurück?": "sv-beach-066",
    "Ist der Weg für Kinder geeignet?": "sv-camping-065",
    "Ich brauche einen Wagen für mein Gepäck.": "sv-airport-072",
    "Was bedeutet dieses Wort?": "sv-immigration-073",
    "Ich habe meinen Schlüssel verloren.": "sv-hotel-072",
    "Ich glaube, das ist ein Fehler.": "sv-restaurant-072",
    "Wo ist die zweite Klasse?": "sv-transport-071",
    "Kann ich eine Serviette haben?": "sv-cafe-072",
    "Wo ist die Molkerei?": "sv-shopping-079",
    "Ich habe mir den Arm gebrochen.": "sv-hospital-069",
    "Wo kann ich mein Handy laden?": "sv-emergency-069",
    "Ich bin ein bisschen betrunken.": "sv-nightlife-068",
    "Die Rücksendung ist bereits bezahlt.": "sv-post-067",
    "Können Sie das bitte reparieren?": "sv-rent-067",
    "Wie lange hält der Lack?": "sv-salon-067",
    "Gibt es eine Einweisung?": "sv-boat-067",
    "Wie lange dauert die Wallfahrt?": "sv-temple-067",
    "Es gibt ein Problem mit der Adresse in der App.": "sv-delivery-067",
    "Ist der Wagen noch fahrbereit?": "sv-accident-068",
    "Kann ich die Frist verlängern lassen?": "sv-paperwork-067",
    "Kann ich ein Glas Wasser haben?": "sv-wedding-066",
    "Bitte schließen Sie das Konto zum Monatsende.": "sv-bank-066",
    "Wann ist der nächste Elternabend?": "sv-school-066",
    "Kann ich die Mitgliedschaft übertragen?": "sv-gym-066",
    "Darauf stand kein Halteverbot.": "sv-car-066",
    "Ich möchte eine Kopie der Anzeige.": "sv-police-066",
    "Ich habe eine Rückfrage zum Auftrag.": "sv-office-066",
    "Er hat Angst vor dem Staubsauger.": "sv-vet-066",
    "Ich komme nicht mehr in mein Konto, das Passwort passt nicht.": "sv-online-066",
    "Ich möchte schnorcheln.": "sv-beach-067",
    "Gibt es einen Bach auf dem Weg?": "sv-camping-066",
    "Wo stehen die Gepäckwagen?": "sv-airport-073",
    "Können Sie das langsamer sagen?": "sv-immigration-074",
    "Ich habe meinen Schlüssel im Zimmer gelassen.": "sv-hotel-073",
    "Ich habe eine Frage zur Rechnung.": "sv-restaurant-073",
    "Kann ich auf einen späteren Zug umsteigen?": "sv-transport-072",
    "Kann ich hier sitzen?": "sv-cafe-073",
    "Haben Sie frisches Gemüse?": "sv-shopping-080",
    "Ich blute stark.": "sv-hospital-070",
    "Ich habe kein Geld mehr.": "sv-emergency-070",
    "Ich vertrage keinen Alkohol mehr.": "sv-nightlife-069",
    "Hier ist das Retourenetikett.": "sv-post-068",
    "Wann kommt der Handwerker?": "sv-rent-068",
    "Kann man den Lack abkratzen?": "sv-salon-068",
    "Wo sind die Schwimmwesten?": "sv-boat-068",
    "Kann ich einen Pilgerstempel bekommen?": "sv-temple-068",
    "Meine Hausnummer ist 133.": "sv-delivery-068",
    "Das Vorderrad ist kaputt.": "sv-accident-069",
    "Bitte geben Sie mir schriftlich Auskunft.": "sv-paperwork-068",
    "Kann ich mal kurz vor die Tür?": "sv-wedding-067",
    "Ich brauche eine Bescheinigung über das Konto.": "sv-bank-067",
    "Ich kann am Elternabend nicht teilnehmen.": "sv-school-067",
    "Ich möchte meine Mitgliedschaft kündigen.": "sv-gym-067",
    "Ich musste kurz halten, um zu laden.": "sv-car-067",
    "Wer bearbeitet meinen Fall?": "sv-police-067",
    "Der Kunde hat eine Frage zur Lieferzeit.": "sv-office-067",
    "Kann das ein Trainingsthema sein?": "sv-vet-067",
    "Der Link zum Zurücksetzen funktioniert nicht.": "sv-online-067",
    "Leihen Sie Schnorchel und Brille aus?": "sv-beach-068",
    "Wie hoch ist der Aussichtspunkt?": "sv-camping-067",
    "Ich habe meinen Sitzplatz gefunden.": "sv-airport-074",
    "Ich muss eine Frage stellen.": "sv-immigration-075",
    "Kann ich einen zweiten Schlüssel haben?": "sv-hotel-074",
    "Die Rechnung ist zu hoch.": "sv-restaurant-074",
    "Wann ist die nächste Abfahrt?": "sv-transport-073",
    "Ist der Tisch frei?": "sv-cafe-074",
    "Ist das Obst aus der Region?": "sv-shopping-081",
    "Ich wurde gebissen.": "sv-hospital-071",
    "Ich habe meinen Zug verpasst.": "sv-emergency-071",
    "Ich bleibe heute bei Wasser.": "sv-nightlife-070",
    "Ich möchte dieses Paket zurückschicken.": "sv-post-069",
    "Bitte kommen Sie am Vormittag.": "sv-rent-069",
    "Ich hätte gern eine Pediküre.": "sv-salon-069",
    "Wie tief ist das Wasser hier?": "sv-boat-069",
    "Wo ist die Pilgerunterkunft?": "sv-temple-069",
    "Bitte geben Sie das Essen bei der Nachbarin ab.": "sv-delivery-069",
    "Die Windschutzscheibe ist gesprungen.": "sv-accident-070",
    "Ich habe eine E-Mail geschickt.": "sv-paperwork-069",
    "Wo kann man sich hinsetzen?": "sv-wedding-068",
    "Können Sie mir das schriftlich bestätigen?": "sv-bank-068",
    "Können Sie mir das Protokoll schicken?": "sv-school-068",
    "Wie ist die Kündigungsfrist?": "sv-gym-068",
    "Ist das ein Anwohnerparkplatz?": "sv-car-068",
    "Wann kann ich nachfragen?": "sv-police-068",
    "Ich rufe den Kunden zurück.": "sv-office-068",
    "Wohin wende ich mich beim Hundetrainer?": "sv-vet-068",
    "Ich komme nicht in mein Konto.": "sv-online-068",
    "Ist das Wasser klar genug für Tauchen?": "sv-beach-069",
    "Besteht Lawinengefahr?": "sv-camping-068",
    "Kann ich bitte vorbei?": "sv-airport-075",
    "Wo muss ich warten?": "sv-immigration-076",
    "Die Reinigung hat nicht geklappt.": "sv-hotel-075",
    "Was ist auf der Rechnung?": "sv-restaurant-075",
    "Wann ist die Ankunft?": "sv-transport-074",
    "Kann ich am Fenster sitzen?": "sv-cafe-075",
    "Ist das Haltbarkeitsdatum gültig?": "sv-shopping-082",
    "Ich habe einen Ausschlag.": "sv-hospital-072",
    "Ich habe kein Netz.": "sv-emergency-072",
    "Trink bitte nicht so viel.": "sv-nightlife-071",
    "Bitte nur in der Originalverpackung.": "sv-post-070",
    "Ich bin vormittags zu Hause.": "sv-rent-070",
    "Bitte die Hornhaut entfernen.": "sv-salon-070",
    "Gibt es Strömung?": "sv-boat-070",
    "Gibt es eine Herberge?": "sv-temple-070",
    "Die Nachbarin wohnt gegenüber.": "sv-delivery-070",
    "Der Kotflügel ist eingedrückt.": "sv-accident-071",
    "Wo ist das Fundbüro?": "sv-paperwork-070",
    "Die Feier war unglaublich schön.": "sv-wedding-069",
    "Ich möchte mein Online-Banking freischalten.": "sv-bank-069",
    "Ich möchte einen Elternsprechtag buchen.": "sv-school-069",
    "Bitte schicken Sie mir die Kündigung schriftlich.": "sv-gym-069",
    "Ich brauche eine Anwohnerparkkarte.": "sv-car-069",
    "Ich habe das Handy verloren, nicht gestohlen.": "sv-police-069",
    "Können Sie den Kunden übernehmen?": "sv-office-069",
    "Ist die Tierarztpraxis an Sonntagen offen?": "sv-vet-069",
    "Mein Konto wurde gesperrt.": "sv-online-069",
    "Wo ist der beste Platz zum Schwimmen?": "sv-beach-070",
    "Wie wird das Wetter morgen?": "sv-camping-069",
    "Ich brauche Hilfe beim Einsteigen.": "sv-airport-076",
    "Wie lange dauert die Kontrolle?": "sv-immigration-077",
    "Kann ich noch ein Handtuch haben?": "sv-hotel-076",
    "Können wir getrennt bezahlen?": "sv-restaurant-076",
    "Ist der Zug pünktlich?": "sv-transport-075",
    "Kann ich draußen sitzen?": "sv-cafe-076",
    "Gibt es Bio-Produkte?": "sv-shopping-083",
    "Ich habe mir verbrannt.": "sv-hospital-073",
    "Wlan funktioniert nicht.": "sv-emergency-073",
    "Passt du auf meine Tasche auf?": "sv-nightlife-072",
    "Bekomme ich den Kaufpreis erstattet?": "sv-post-071",
    "Ich habe einen Schlüssel für den Handwerker hinterlegt.": "sv-rent-071",
    "Meine Füße sind sehr trocken.": "sv-salon-071",
    "Wohin darf ich fahren?": "sv-boat-071",
    "Darf ich im Kloster übernachten?": "sv-temple-071",
    "Kann ich das Essen selbst abholen?": "sv-delivery-071",
    "Die Beule lässt sich vielleicht ausbeulen.": "sv-accident-072",
    "Ich habe meinen Geldbeutel verloren.": "sv-paperwork-071",
    "Danke für die Einladung!": "sv-wedding-070",
    "Die App lässt mich nicht einloggen.": "sv-bank-070",
    "Sind noch Termine frei?": "sv-school-070",
    "Ich habe die Rechnung nicht bekommen.": "sv-gym-070",
    "Wie beantrage ich die Parkkarte?": "sv-car-070",
    "Mein Pass wurde gestern gestohlen.": "sv-police-070",
    "Ich schicke dem Kunden ein Angebot.": "sv-office-070",
    "Wer übernimmt den Notdienst?": "sv-vet-070",
    "Ich habe eine verdächtige E-Mail bekommen.": "sv-online-070",
    "Ist der Strandabschnitt bewacht?": "sv-beach-071",
    "Kommt in der Nacht ein Gewitter?": "sv-camping-070",
    "Wo ist die Taxihaltestelle?": "sv-airport-077",
    "Wo ist die Gepäckkontrolle?": "sv-immigration-078",
    "Gibt es eine Sauna?": "sv-hotel-077",
    "Nehmen Sie Bargeld?": "sv-restaurant-077",
    "Der Zug hat Verspätung.": "sv-transport-076",
    "Ist der Tisch reserviert?": "sv-cafe-077",
    "Haben Sie vegetarische Produkte?": "sv-shopping-084",
    "Ich brauche eine Salbe.": "sv-hospital-074",
    "Ich brauche die Adresse des Hotels.": "sv-emergency-074",
    "Ich habe meinen Mantel verloren.": "sv-nightlife-073",
    "Wann wird der Betrag zurückgezahlt?": "sv-post-072",
    "Muss ich die Reparatur selbst zahlen?": "sv-rent-072",
    "Bitte eine Fußmassage.": "sv-salon-072",
    "Wie lange darf ich draußen bleiben?": "sv-boat-072",
    "Wann öffnet das Kloster?": "sv-temple-072",
    "Wann kann ich das Essen abholen?": "sv-delivery-072",
    "Das Motorrad hat nur Kratzer.": "sv-accident-073",
    "Ich möchte ein verlorenes Dokument melden.": "sv-paperwork-072",
    "Die Organisation war perfekt.": "sv-wedding-071",
    "Ich habe den Sicherheitscode nicht bekommen.": "sv-bank-071",
    "Wie erreiche ich die Schule am besten?": "sv-school-071",
    "Der Betrag wurde zu früh abgebucht.": "sv-gym-071",
    "Der Automat ist außer Betrieb.": "sv-car-071",
    "Kann ich ein Ersatzdokument bekommen?": "sv-police-071",
    "Das Angebot ist gültig bis Freitag.": "sv-office-071",
    "Ich habe einen Notfall, bitte sofort helfen.": "sv-vet-071",
    "Die E-Mail verlangt meine Bankdaten.": "sv-online-071",
    "Gibt es hier eine Stranddusche?": "sv-beach-072",
    "Sollen wir das Zelt zusätzlich abspannen?": "sv-camping-071",
    "Wo hält der Bus zum Zentrum?": "sv-airport-078",
    "Muss ich das hier angeben?": "sv-immigration-079",
    "Gibt es ein Fitnessstudio?": "sv-hotel-078",
    "Haben Sie Wechselgeld?": "sv-restaurant-078",
    "Wie lange hat der Zug Verspätung?": "sv-transport-077",
    "Ich warte auf jemanden.": "sv-cafe-078",
    "Haben Sie eine Einkaufstüte?": "sv-shopping-085",
    "Ich brauche Pflaster.": "sv-hospital-075",
    "Können Sie mir ein Hotel nennen?": "sv-emergency-075",
    "Hat jemand ein Handy gefunden?": "sv-nightlife-074",
    "Ich muss ein Paket beim Zoll abholen.": "sv-post-073",
    "Der Schaden war schon vor dem Einzug da.": "sv-rent-073",
    "Tut das sehr weh?": "sv-salon-073",
    "Was passiert bei einem Unfall?": "sv-boat-073",
    "Kann man die Mönche sehen?": "sv-temple-073",
    "Ist das Essen fertig zum Abholen?": "sv-delivery-073",
    "Die Fahrradkette ist gerissen.": "sv-accident-074",
    "Mein Ausweis wurde gestohlen.": "sv-paperwork-073",
    "Ihr habt euch so viel Mühe gegeben.": "sv-wedding-072",
    "Können Sie mir einen neuen Code schicken?": "sv-bank-072",
    "Gibt es einen Schulbus?": "sv-school-072",
    "Ich möchte die Bankverbindung ändern.": "sv-gym-072",
    "Ich finde keinen Parkplatz.": "sv-car-072",
    "Ich brauche eine Verlustanzeige.": "sv-police-072",
    "Der Kunde hat den Auftrag bestätigt.": "sv-office-072",
    "Sie presst und nichts kommt.": "sv-vet-072",
    "Ich habe auf den Link geklickt, war das falsch?": "sv-online-072",
    "Kann ich mich hier umziehen?": "sv-beach-073",
    "Wie befestigen wir die Heringe im harten Boden?": "sv-camping-072",
    "Fährt dieser Bus in die Stadt?": "sv-airport-079",
    "Ich habe keine Drogen.": "sv-immigration-080",
    "Ist das Schwimmbad offen?": "sv-hotel-079",
    "Das Trinkgeld ist inklusive.": "sv-restaurant-079",
    "Ist das ein Regionalzug?": "sv-transport-078",
    "Wie viel kostet der Kaffee?": "sv-cafe-079",
    "Kann ich meine eigene Tasche nutzen?": "sv-shopping-086",
    "Ich brauche einen Verband.": "sv-hospital-076",
    "Können Sie mir helfen, ein Hotel zu finden?": "sv-emergency-076",
    "Mein Handy ist leer.": "sv-nightlife-075",
    "Wo ist die Zollstelle?": "sv-post-074",
    "Ich möchte das dem Vermieter melden.": "sv-rent-074",
    "Ich möchte eine Gesichtsbehandlung.": "sv-salon-074",
    "Gibt es einen Notruf an Bord?": "sv-boat-074",
    "Wann ist das Morgengebet?": "sv-temple-074",
    "Ich parke kurz vor dem Laden.": "sv-delivery-074",
    "Mein Rad ist gestohlen worden.": "sv-accident-075",
    "Hier ist die Verlustanzeige von der Polizei.": "sv-paperwork-074",
    "Wie lange sind Sie schon verheiratet?": "sv-wedding-073",
    "Mein Konto ist gesperrt, warum?": "sv-bank-073",
    "Wo hält der Schulbus morgens?": "sv-school-073",
    "Kann ich bar bezahlen?": "sv-gym-073",
    "Gibt es ein Parkhaus in der Nähe?": "sv-car-073",
    "Bekomme ich auf die Kopie einen Stempel?": "sv-police-073",
    "Ich brauche die Freigabe vom Vorgesetzten.": "sv-office-073",
    "Er atmet sehr schnell.": "sv-vet-073",
    "Meine Daten wurden missbraucht.": "sv-online-073",
    "Ich habe mein Handtuch liegen lassen.": "sv-beach-074",
    "Der Wind nimmt zu, ist der Platz sicher?": "sv-camping-073",
    "Wie viel kostet die Fahrt in die Stadt?": "sv-airport-080",
    "Ich habe kein Obst oder Fleisch.": "sv-immigration-081",
    "Wann schließt das Schwimmbad?": "sv-hotel-080",
    "Können Sie das einpacken?": "sv-restaurant-081",
    "Muss ich reservieren?": "sv-transport-079",
    "Haben Sie ein Kleingeld?": "sv-cafe-080",
    "Wie viel kostet die Tasche?": "sv-shopping-087",
    "Ich brauche Augentropfen.": "sv-hospital-077",
    "Es ist ein Notfall.": "sv-emergency-077",
    "Hast du eine Powerbank dabei?": "sv-nightlife-076",
    "Welche Unterlagen brauche ich beim Zoll?": "sv-post-075",
    "Der Vermieter reagiert nicht auf meine E-Mails.": "sv-rent-075",
    "Welche Maske passt zu trockener Haut?": "sv-salon-075",
    "Wo ist der Anleger für die Rückgabe?": "sv-boat-075",
    "Kann ich am Abendgebet teilnehmen?": "sv-temple-075",
    "Ich nehme das Essen hier mit.": "sv-delivery-075",
    "Der Diebstahl ist in der Nacht passiert.": "sv-accident-076",
    "Ich brauche einen Ersatz für meine Krankenkassenkarte.": "sv-paperwork-075",
    "Wie habt ihr euch kennengelernt?": "sv-wedding-074",
    "Bitte entsperren Sie mein Konto.": "sv-bank-074",
    "Mein Kind kommt mit dem Fahrrad.": "sv-school-074",
    "Gibt es Ermäßigung für die Jahreszahlung?": "sv-gym-074",
    "Ist die Tiefgarage nachts offen?": "sv-car-074",
    "Kann ich mit dem Zettel zur Bank gehen?": "sv-police-074",
    "Kann ich das Projekt allein machen?": "sv-office-074",
    "Der Bauch ist hart gespannt.": "sv-vet-074",
    "Bitte prüfen Sie die Bestellung auf meinem Konto.": "sv-online-074",
    "Hat jemand eine Tasche gefunden?": "sv-beach-075",
    "Gibt es einen Schutzraum?": "sv-camping-074",
    "Fährt dieser Zug zum Hauptbahnhof?": "sv-airport-082",
    "Wo kann ich mein Gepäck abgeben?": "sv-immigration-082",
    "Ich möchte ein Frühstück aufs Zimmer.": "sv-hotel-081",
    "Haben Sie ein Hochstuhl?": "sv-restaurant-082",
    "Ich möchte einen Platz reservieren.": "sv-transport-080",
    "Der Kuchen ist fantastisch.": "sv-cafe-081",
    "Gibt es eine Toilette?": "sv-shopping-088",
    "Ich brauche Ohrentropfen.": "sv-hospital-078",
    "Ich rufe meine Familie an.": "sv-emergency-078",
    "Lass uns gehen, ich bin müde.": "sv-nightlife-077",
    "Die Rechnung liegt im Paket.": "sv-post-076",
    "Ich schreibe eine Mängelanzeige.": "sv-rent-076",
    "Bitte keine Duftstoffe.": "sv-salon-076",
    "Was kostet die Verspätung?": "sv-boat-076",
    "Ist das Betreten der Gebetsstätte erlaubt?": "sv-temple-076",
    "Gibt es eine Mehrwegverpackung?": "sv-delivery-076",
    "Ich habe den Diebstahl angezeigt.": "sv-accident-077",
    "Ich habe die Karte verloren.": "sv-paperwork-076",
    "Wo waren Sie in den Flitterwochen?": "sv-wedding-075",
    "Ich muss eine Kontopfändung klären.": "sv-bank-075",
    "Wo kann mein Kind das Fahrrad abstellen?": "sv-school-075",
    "Ich möchte mein Trainingsgewicht dokumentieren.": "sv-gym-075",
    "Wie komme ich auf die Autobahn?": "sv-car-075",
    "Ich möchte den Täter nicht anzeigen.": "sv-police-075",
    "Wir sollten das im Team entscheiden.": "sv-office-075",
    "Ich glaube, sie ist trächtig.": "sv-vet-075",
    "Ich habe zwei Abbuchungen für eine Bestellung.": "sv-online-075",
    "Mein Handy ist im Sand verschwunden.": "sv-beach-076",
    "Wo ist der nächste Arzt?": "sv-camping-075",
    "Wo kann ich ein Ticket kaufen?": "sv-airport-083",
    "Ich reise allein.": "sv-immigration-083",
    "Haben Sie vegetarisches Frühstück?": "sv-hotel-082",
    "Können wir den Tisch wechseln?": "sv-restaurant-083",
    "Gibt es noch freie Plätze?": "sv-transport-081",
    "Kann ich ein Autogramm bekommen?": "sv-cafe-082",
    "Kann ich das hier aufbewahren?": "sv-shopping-089",
    "Haben Sie etwas gegen Reisekrankheit?": "sv-hospital-079",
    "Kann ich Ihr Telefon benutzen?": "sv-emergency-079",
    "Das war ein schöner Abend.": "sv-nightlife-078",
    "Muss ich Zoll zahlen?": "sv-post-077",
    "Bis wann muss der Vermieter antworten?": "sv-rent-077",
    "Ich bin allergisch gegen PPD.": "sv-salon-077",
    "Der Motor springt nicht an.": "sv-boat-077",
    "Wo lege ich die Schuhe ab?": "sv-temple-077",
    "Kann ich meine eigene Box mitbringen?": "sv-delivery-077",
    "Hier ist die Diebstahlsanzeige.": "sv-accident-078",
    "Kann ich telefonisch einen Termin bekommen?": "sv-paperwork-077",
    "Wohin fahren Sie in die Flitterwochen?": "sv-wedding-076",
    "Ich habe einen Brief von der Bank bekommen.": "sv-bank-076",
    "Wie ist die Aufsicht auf dem Schulhof?": "sv-school-076",
    "Gibt es eine Körperanalyse?": "sv-gym-076",
    "Ist die A acht in Richtung Süden frei?": "sv-car-076",
    "Kann ich die Anzeige zurückziehen?": "sv-police-076",
    "Ich finde die Idee gut.": "sv-office-076",
    "Wann werden die Kleinen geboren?": "sv-vet-076",
    "Die Abbuchung ist unberechtigt.": "sv-online-076",
    "Ich suche meine Sonnenbrille.": "sv-beach-077",
    "Wie komme ich ins nächste Dorf?": "sv-camping-076",
    "Ich habe mein Ticket verloren.": "sv-airport-084",
    "Ich reise mit meinem Partner.": "sv-immigration-084",
    "Ich habe eine Lebensmittelallergie.": "sv-hotel-083",
    "Es zieht hier.": "sv-restaurant-084",
    "Wo ist der Fahrkartenschalter?": "sv-transport-082",
    "Haben Sie Souvenirs?": "sv-cafe-083",
    "Haben Sie einen Schließfach?": "sv-shopping-090",
    "Haben Sie Vitamine?": "sv-hospital-080",
    "Ich brauche eine Telefonnummer.": "sv-emergency-080",
    "Danke für den tollen Abend!": "sv-nightlife-079",
    "Wie hoch sind die Zollgebühren?": "sv-post-078",
    "Ich möchte die Miete mindern.": "sv-rent-078",
    "Ich möchte die Haare lasieren.": "sv-salon-078",
    "Das Boot macht ein komisches Geräusch.": "sv-boat-078",
    "Gibt es Schließfächer?": "sv-temple-078",
    "Bitte ohne Plastikbesteck.": "sv-delivery-078",
    "Ich brauche die Fahrgestellnummer.": "sv-accident-079",
    "Gibt es einen Schalter für Ausländerangelegenheiten?": "sv-paperwork-078",
    "Was hat die Reise gekostet?": "sv-wedding-077",
    "In dem Schreiben steht eine Frist.": "sv-bank-077",
    "Mein Kind hat sich auf dem Schulhof verletzt.": "sv-school-077",
    "Was sagt der Wert für den Körperfettanteil?": "sv-gym-077",
    "Gibt es hier eine Baustelle?": "sv-car-077",
    "Wir haben uns geeinigt.": "sv-police-077",
    "Können wir einen Kompromiss finden?": "sv-office-078",
    "Wie viele Welpen sind es?": "sv-vet-077",
    "Ich möchte die Bestellung stornieren.": "sv-online-077",
    "Ist das Fundbüro in der Nähe?": "sv-beach-078",
    "Fährt ein Bus vom Platz?": "sv-camping-077",
    "Ich habe die Bordkarte auf dem Handy.": "sv-airport-085",
    "Ich reise mit Freunden.": "sv-immigration-085",
    "Ich brauche glutenfreies Brot.": "sv-hotel-084",
    "Können wir das Fenster öffnen?": "sv-restaurant-085",
    "Ich habe meine Fahrkarte verloren.": "sv-transport-083",
    "Verkaufen Sie Kaffeebohnen?": "sv-cafe-084",
    "Wie funktioniert das Schließfach?": "sv-shopping-091",
    "Haben Sie Nasenspray?": "sv-hospital-081",
    "Wie heißt das Krankenhaus?": "sv-emergency-081",
    "Wir sehen uns nächstes Wochenende.": "sv-nightlife-080",
    "Kann ich die Gebühr mit Karte zahlen?": "sv-post-079",
    "Wie hoch ist die Mietminderung?": "sv-rent-079",
    "Bitte nur Frisiercreme, kein Gel.": "sv-salon-079",
    "Wasser läuft in das Boot.": "sv-boat-079",
    "Was kostet ein Schließfach?": "sv-temple-079",
    "Bitte mit Besteck.": "sv-delivery-079",
    "Wann bekomme ich das Geld von der Versicherung?": "sv-accident-080",
    "Wo ist das Standesamt?": "sv-paperwork-079",
    "Wir bleiben noch bis Mitternacht.": "sv-wedding-078",
    "Ich möchte mit dem Kundenberater sprechen.": "sv-bank-078",
    "Wer war in der Pause dabei?": "sv-school-078",
    "Wie oft soll ich die Analyse machen?": "sv-gym-078",
    "Wie umfahre ich den Stau?": "sv-car-078",
    "Ich war ein Zeuge des Unfalls.": "sv-police-078",
    "Ich brauche mehr Zeit für die Aufgabe.": "sv-office-079",
    "Mein Hund hat sich am Bein verletzt.": "sv-vet-078",
    "Die Stornierung ist schon bestätigt, oder?": "sv-online-078",
    "Wo ist die Promenade?": "sv-beach-079",
    "Kann ich ein Fahrrad mieten?": "sv-camping-078",
    "Ich habe nur Handgepäck.": "sv-airport-086",
    "Wir sind eine Gruppe.": "sv-immigration-086",
    "Gibt es einen Kühlschrank im Zimmer?": "sv-hotel-085",
    "Können wir die Heizung anmachen?": "sv-restaurant-086",
    "Kann ich die Fahrkarte erstatten lassen?": "sv-transport-084",
    "Wie viel kosten die Bohnen?": "sv-cafe-085",
    "Ich habe meinen Schließfachschlüssel verloren.": "sv-shopping-092",
    "Haben Sie Hustensaft?": "sv-hospital-082",
    "Bitte rufen Sie meine Botschaft.": "sv-emergency-082",
    "Schreib mir, wenn du zu Hause bist.": "sv-nightlife-081",
    "Ich möchte eine Postkarte nach Korea schicken.": "sv-post-080",
    "Kann ich fristlos kündigen?": "sv-rent-080",
    "Kann ich das Ergebnis erst ansehen?": "sv-salon-080",
    "Wo ist das Schöpfgerät?": "sv-boat-080",
    "Darf ich den Tempelgarten besuchen?": "sv-temple-080",
    "Haben Sie extra Chili?": "sv-delivery-080",
    "Bitte schicken Sie mir die Schadennummer.": "sv-accident-081",
    "Ich möchte einen Termin zur Eheschließung machen.": "sv-paperwork-080",
    "Wann fährt der letzte Bus?": "sv-wedding-079",
    "Wann hat der Berater Zeit?": "sv-bank-079",
    "Gibt es einen Erste-Hilfe-Raum?": "sv-school-079",
    "Ich möchte mehr Muskeln aufbauen.": "sv-gym-079",
    "Wo ist die nächste Raststätte?": "sv-car-079",
    "Ich habe den Unfall gesehen.": "sv-police-079",
    "Die Aufgabe ist größer als gedacht.": "sv-office-080",
    "Er kann nicht auftreten.": "sv-vet-079",
    "Kann ich die Lieferung stoppen?": "sv-online-079",
    "Gibt es einen Strandspaziergang?": "sv-beach-080",
    "Gibt es eine Werkstatt für das Rad?": "sv-camping-079",
    "Wo ist die Information?": "sv-airport-087",
    "Hier ist mein Rückflug.": "sv-immigration-087",
    "Kann ich Wasser bekommen?": "sv-hotel-086",
    "Können Sie ein Foto machen?": "sv-restaurant-087",
    "Wo ist die Fundsachenstelle?": "sv-transport-085",
    "Welche Bohnen empfehlen Sie?": "sv-cafe-086",
    "Kann ich das liefern lassen?": "sv-shopping-093",
    "Vor oder nach dem Essen?": "sv-hospital-084",
    "Wo ist die Botschaft?": "sv-emergency-083",
    "Komm gut nach Hause!": "sv-nightlife-082",
    "Wie viel Porto kommt auf die Postkarte?": "sv-post-081",
    "Ich möchte die Wohnung kündigen.": "sv-rent-081",
    "Bitte noch ein wenig kürzer.": "sv-salon-081",
    "Können Sie mich abschleppen?": "sv-boat-081",
    "Wo ist der Eingang zum Tempel?": "sv-temple-081",
    "Kann ich die Soße separat bekommen?": "sv-delivery-081",
    "Wie ist der Stand meines Falls?": "sv-accident-082",
    "Welche Papiere brauchen wir zur Heirat?": "sv-paperwork-081",
    "Gibt es einen Shuttle zum Bahnhof?": "sv-wedding-080",
    "Ist der Berater heute im Haus?": "sv-bank-080",
    "Mein Kind hat seine Jacke verloren.": "sv-school-080",
    "Ich möchte vor allem abnehmen.": "sv-gym-080",
    "Ich brauche eine Toilette für die Kinder.": "sv-car-080",
    "Der andere Wagen ist weitergefahren.": "sv-police-080",
    "Was hat Priorität?": "sv-office-081",
    "Braucht er einen Verband oder Schiene?": "sv-vet-080",
    "Ich brauche eine Bestätigung der Stornierung.": "sv-online-080",
    "Wie weit ist der Leuchtturm?": "sv-beach-081",
    "Kann ich hier eine Gasflasche tauschen?": "sv-camping-080",
    "Können Sie mir mein Gate sagen?": "sv-airport-088",
    "Ich habe genug Geld für die Reise.": "sv-immigration-088",
    "Ist das Wasser trinkbar?": "sv-hotel-087",
    "Wo ist die Garderobe?": "sv-restaurant-088",
    "Ich habe meine Tasche im Bus vergessen.": "sv-transport-086",
    "Kann ich eine Tasse kaufen?": "sv-cafe-087",
    "Liefern Sie ins Hotel?": "sv-shopping-094",
    "Wie viele Tabletten pro Tag?": "sv-hospital-085",
    "Ich bin Ausländer.": "sv-emergency-084",
    "Ich nehme die letzte Bahn.": "sv-nightlife-083",
    "Kann ich hier auch einen Überseebrief aufgeben?": "sv-post-082",
    "Wie lautet die Kündigungsadresse?": "sv-rent-082",
    "Links ist es länger als rechts.": "sv-salon-082",
    "Kann ich die Reservierung stornieren?": "sv-boat-082",
    "Gibt es eine englische Broschüre?": "sv-temple-082",
    "Ich reagiere allergisch auf Milch.": "sv-delivery-082",
    "Kann ich online nachsehen?": "sv-accident-083",
    "Ich brauche eine internationale Geburtsurkunde.": "sv-paperwork-082",
    "Kann ich mein Auto hier stehen lassen?": "sv-wedding-081",
    "Ich warte schon lange in der Warteschleife.": "sv-bank-081",
    "Wo ist die Fundkiste?": "sv-school-081",
    "Welche Kombination empfehlen Sie mir?": "sv-gym-081",
    "Kann ich hier mein Handy laden?": "sv-car-081",
    "Die Fahrerin hat mir ihre Nummer gegeben.": "sv-police-081",
    "Ich kann nur eine Sache gleichzeitig machen.": "sv-office-082",
    "Würde ein Gips helfen?": "sv-vet-081",
    "Wie erreiche ich den Kundenservice telefonisch?": "sv-online-081",
    "Ist der Weg zur Steilküste offen?": "sv-beach-082",
    "Welche Größe hat die Gasflasche?": "sv-camping-081",
    "Ist dieses Flugzeug direkt?": "sv-airport-089",
    "Hier ist meine Kreditkarte.": "sv-immigration-089",
    "Wie viel kostet die Minibar?": "sv-hotel-088",
    "Haben Sie eine Bar?": "sv-restaurant-089",
    "Ich habe etwas im Taxi vergessen.": "sv-transport-087",
    "Gibt es einen Außenbereich?": "sv-cafe-088",
    "Wie viel kostet die Lieferung?": "sv-shopping-095",
    "Ich möchte einen Kaffee hier.": "pt-b-245-ex1",
    "Ich möchte ein Wasser hier.": "pt-b-245-ex2",
    "Ich fliege morgen nach Berlin.": "pt-t-264-ex1",
    "Ich fliege morgen nach Berlin. Danke.": "pt-t-264-ex2",
    "Ich habe eine Frage für Sie.": "pt-p-241-ex1",
    "Ich habe eine Frage für Sie. Danke.": "pt-p-241-ex2",
    "Mein Kollege kommt am Abend in der Innenstadt vorbei.": "pt-d-218-ex1",
    "Mein Kollege kommt am Abend in der Innenstadt vorbei. Danke.": "pt-d-218-ex2",
    "Ich möchte einen Tisch dort.": "pt-b-246-ex1",
    "Ich möchte die Rechnung dort.": "pt-b-246-ex2",
    "Ich fliege morgen nach München.": "pt-t-265-ex1",
    "Ich fliege morgen nach München. Danke.": "pt-t-265-ex2",
    "Ich habe ein Angebot für Sie.": "pt-p-242-ex1",
    "Ich habe ein Angebot für Sie. Danke.": "pt-p-242-ex2",
    "Mein Kollege kommt am Abend im Supermarkt vorbei.": "pt-d-219-ex1",
    "Mein Kollege kommt am Abend im Supermarkt vorbei. Danke.": "pt-d-219-ex2",
    "Ich möchte das Ticket zu Hause.": "pt-b-247-ex1",
    "Ich möchte einen Platz zu Hause.": "pt-b-247-ex2",
    "Ich fliege morgen nach Hamburg.": "pt-t-266-ex1",
    "Ich fliege morgen nach Hamburg. Danke.": "pt-t-266-ex2",
    "Ich habe einen Vorschlag für Sie.": "pt-p-243-ex1",
    "Ich habe einen Vorschlag für Sie. Danke.": "pt-p-243-ex2",
    "Mein Kollege kommt am Abend in der Apotheke vorbei.": "pt-d-220-ex1",
    "Mein Kollege kommt am Abend in der Apotheke vorbei. Danke.": "pt-d-220-ex2",
    "Ich möchte eine Fahrkarte im Büro.": "pt-b-248-ex1",
    "Ich möchte ein Zimmer im Büro.": "pt-b-248-ex2",
    "Ich fliege morgen nach Wien.": "pt-t-267-ex1",
    "Ich fliege morgen nach Wien. Danke.": "pt-t-267-ex2",
    "Ich habe eine Bitte für Sie.": "pt-p-244-ex1",
    "Ich habe eine Bitte für Sie. Danke.": "pt-p-244-ex2",
    "Mein Kollege kommt am Abend zu Hause vorbei.": "pt-d-221-ex1",
    "Mein Kollege kommt am Abend zu Hause vorbei. Danke.": "pt-d-221-ex2",
    "Ich möchte einen Termin in der Stadt.": "pt-b-249-ex1",
    "Ich möchte das Formular in der Stadt.": "pt-b-249-ex2",
    "Ich fliege morgen nach Zürich.": "pt-t-268-ex1",
    "Ich fliege morgen nach Zürich. Danke.": "pt-t-268-ex2",
    "Ich habe ein Dokument für Sie.": "pt-p-245-ex1",
    "Ich habe ein Dokument für Sie. Danke.": "pt-p-245-ex2",
    "Mein Kollege kommt am Abend im Büro vorbei.": "pt-d-222-ex1",
    "Mein Kollege kommt am Abend im Büro vorbei. Danke.": "pt-d-222-ex2",
    "Ich möchte eine Bestellung am Bahnhof.": "pt-b-250-ex1",
    "Ich möchte einen Apfel am Bahnhof.": "pt-b-250-ex2",
    "Ich fliege morgen nach Frankfurt.": "pt-t-269-ex1",
    "Ich fliege morgen nach Frankfurt. Danke.": "pt-t-269-ex2",
    "Ich habe einen Termin für Sie.": "pt-p-246-ex1",
    "Ich habe einen Termin für Sie. Danke.": "pt-p-246-ex2",
    "Mein Kollege kommt nach der Arbeit am Bahnhof vorbei.": "pt-d-223-ex1",
    "Mein Kollege kommt nach der Arbeit am Bahnhof vorbei. Danke.": "pt-d-223-ex2",
    "Ich möchte das Menü im Supermarkt.": "pt-b-251-ex1",
    "Ich möchte eine Quittung im Supermarkt.": "pt-b-251-ex2",
    "Ich fliege morgen nach Köln.": "pt-t-270-ex1",
    "Ich fliege morgen nach Köln. Danke.": "pt-t-270-ex2",
    "Ich habe eine Empfehlung für Sie.": "pt-p-247-ex1",
    "Ich habe eine Empfehlung für Sie. Danke.": "pt-p-247-ex2",
    "Mein Kollege kommt nach der Arbeit in der Innenstadt vorbei.": "pt-d-224-ex1",
    "Mein Kollege kommt nach der Arbeit in der Innenstadt vorbei. Danke.": "pt-d-224-ex2",
    "Ich möchte einen Schlüssel im Café.": "pt-b-252-ex1",
    "Ich möchte ein Foto im Café.": "pt-b-252-ex2",
    "Ich fliege morgen nach Busan.": "pt-t-271-ex1",
    "Ich fliege morgen nach Busan. Danke.": "pt-t-271-ex2",
    "Ich habe eine Bestätigung für Sie.": "pt-p-248-ex1",
    "Ich habe eine Bestätigung für Sie. Danke.": "pt-p-248-ex2",
    "Mein Kollege kommt nach der Arbeit im Supermarkt vorbei.": "pt-d-225-ex1",
    "Mein Kollege kommt nach der Arbeit im Supermarkt vorbei. Danke.": "pt-d-225-ex2",
    "Ich möchte eine Tasse Tee im Restaurant.": "pt-b-253-ex1",
    "Ich möchte einen Stift im Restaurant.": "pt-b-253-ex2",
    "Ich fahre mit dem Zug nach Berlin.": "pt-t-272-ex1",
    "Ich fahre mit dem Zug nach Berlin. Danke.": "pt-t-272-ex2",
    "Die Rechnung ist bezahlt.": "pt-p-249-ex1",
    "Die Rechnung ist bezahlt. Danke.": "pt-p-249-ex2",
    "Mein Kollege kommt nach der Arbeit in der Apotheke vorbei.": "pt-d-226-ex1",
    "Mein Kollege kommt nach der Arbeit in der Apotheke vorbei. Danke.": "pt-d-226-ex2",
    "Ich möchte einen Kaffee im Park.": "pt-b-254-ex1",
    "Ich möchte ein Wasser im Park.": "pt-b-254-ex2",
    "Ich fahre mit dem Zug nach München.": "pt-t-273-ex1",
    "Ich fahre mit dem Zug nach München. Danke.": "pt-t-273-ex2",
    "Die Rechnung ist unterwegs.": "pt-p-250-ex1",
    "Die Rechnung ist unterwegs. Danke.": "pt-p-250-ex2",
    "Mein Kollege kommt nach der Arbeit zu Hause vorbei.": "pt-d-227-ex1",
    "Mein Kollege kommt nach der Arbeit zu Hause vorbei. Danke.": "pt-d-227-ex2",
    "Ich möchte einen Tisch beim Arzt.": "pt-b-255-ex1",
    "Ich möchte die Rechnung beim Arzt.": "pt-b-255-ex2",
    "Ich fahre mit dem Zug nach Hamburg.": "pt-t-274-ex1",
    "Ich fahre mit dem Zug nach Hamburg. Danke.": "pt-t-274-ex2",
    "Die Rechnung ist bestätigt.": "pt-p-251-ex1",
    "Die Rechnung ist bestätigt. Danke.": "pt-p-251-ex2",
    "Mein Kollege kommt nach der Arbeit im Büro vorbei.": "pt-d-228-ex1",
    "Mein Kollege kommt nach der Arbeit im Büro vorbei. Danke.": "pt-d-228-ex2",
    "Ich möchte das Ticket am Flughafen.": "pt-b-256-ex1",
    "Ich möchte einen Platz am Flughafen.": "pt-b-256-ex2",
    "Ich fahre mit dem Zug nach Wien.": "pt-t-275-ex1",
    "Ich fahre mit dem Zug nach Wien. Danke.": "pt-t-275-ex2",
    "Die Rechnung ist fertig.": "pt-p-252-ex1",
    "Die Rechnung ist fertig. Danke.": "pt-p-252-ex2",
    "Meine Schwester kommt um acht Uhr am Bahnhof vorbei.": "pt-d-229-ex1",
    "Meine Schwester kommt um acht Uhr am Bahnhof vorbei. Danke.": "pt-d-229-ex2",
    "Ich brauche eine Fahrkarte hier.": "pt-b-257-ex1",
    "Ich brauche ein Zimmer hier.": "pt-b-257-ex2",
    "Ich fahre mit dem Zug nach Zürich.": "pt-t-276-ex1",
    "Ich fahre mit dem Zug nach Zürich. Danke.": "pt-t-276-ex2",
    "Die Rechnung ist verschickt.": "pt-p-253-ex1",
    "Die Rechnung ist verschickt. Danke.": "pt-p-253-ex2",
    "Meine Schwester kommt um acht Uhr in der Innenstadt vorbei.": "pt-d-230-ex1",
    "Meine Schwester kommt um acht Uhr in der Innenstadt vorbei. Danke.": "pt-d-230-ex2",
    "Ich brauche einen Termin dort.": "pt-b-258-ex1",
    "Ich brauche das Formular dort.": "pt-b-258-ex2",
    "Ich fahre mit dem Zug nach Frankfurt.": "pt-t-277-ex1",
    "Ich fahre mit dem Zug nach Frankfurt. Danke.": "pt-t-277-ex2",
    "Die Rechnung ist unterschrieben.": "pt-p-254-ex1",
    "Die Rechnung ist unterschrieben. Danke.": "pt-p-254-ex2",
    "Meine Schwester kommt um acht Uhr im Supermarkt vorbei.": "pt-d-231-ex1",
    "Meine Schwester kommt um acht Uhr im Supermarkt vorbei. Danke.": "pt-d-231-ex2",
    "Ich brauche eine Bestellung zu Hause.": "pt-b-259-ex1",
    "Ich brauche einen Apfel zu Hause.": "pt-b-259-ex2",
    "Ich fahre mit dem Zug nach Köln.": "pt-t-278-ex1",
    "Ich fahre mit dem Zug nach Köln. Danke.": "pt-t-278-ex2",
    "Die Rechnung ist abgeschlossen.": "pt-p-255-ex1",
    "Die Rechnung ist abgeschlossen. Danke.": "pt-p-255-ex2",
    "Meine Schwester kommt um acht Uhr in der Apotheke vorbei.": "pt-d-232-ex1",
    "Meine Schwester kommt um acht Uhr in der Apotheke vorbei. Danke.": "pt-d-232-ex2",
    "Ich brauche das Menü im Büro.": "pt-b-260-ex1",
    "Ich brauche eine Quittung im Büro.": "pt-b-260-ex2",
    "Ich fahre mit dem Zug nach Busan.": "pt-t-279-ex1",
    "Ich fahre mit dem Zug nach Busan. Danke.": "pt-t-279-ex2",
    "Die Rechnung ist in Bearbeitung.": "pt-p-256-ex1",
    "Die Rechnung ist in Bearbeitung. Danke.": "pt-p-256-ex2",
    "Meine Schwester kommt um acht Uhr zu Hause vorbei.": "pt-d-233-ex1",
    "Meine Schwester kommt um acht Uhr zu Hause vorbei. Danke.": "pt-d-233-ex2",
    "Ich brauche einen Schlüssel in der Stadt.": "pt-b-261-ex1",
    "Ich brauche ein Foto in der Stadt.": "pt-b-261-ex2",
    "Ich fliege mit dem Flugzeug nach Berlin.": "pt-t-280-ex1",
    "Ich fliege mit dem Flugzeug nach Berlin. Danke.": "pt-t-280-ex2",
    "Die Rechnung ist angekommen.": "pt-p-257-ex1",
    "Die Rechnung ist angekommen. Danke.": "pt-p-257-ex2",
    "Meine Schwester kommt um acht Uhr im Büro vorbei.": "pt-d-234-ex1",
    "Meine Schwester kommt um acht Uhr im Büro vorbei. Danke.": "pt-d-234-ex2",
    "Ich brauche eine Tasse Tee am Bahnhof.": "pt-b-262-ex1",
    "Ich brauche einen Stift am Bahnhof.": "pt-b-262-ex2",
    "Ich fliege mit dem Flugzeug nach München.": "pt-t-281-ex1",
    "Ich fliege mit dem Flugzeug nach München. Danke.": "pt-t-281-ex2",
    "Die Rechnung ist noch offen.": "pt-p-258-ex1",
    "Die Rechnung ist noch offen. Danke.": "pt-p-258-ex2",
    "Meine Schwester kommt um zehn Uhr am Bahnhof vorbei.": "pt-d-235-ex1",
    "Meine Schwester kommt um zehn Uhr am Bahnhof vorbei. Danke.": "pt-d-235-ex2",
    "Ich brauche einen Kaffee im Supermarkt.": "pt-b-263-ex1",
    "Ich brauche ein Wasser im Supermarkt.": "pt-b-263-ex2",
    "Ich fliege mit dem Flugzeug nach Hamburg.": "pt-t-282-ex1",
    "Ich fliege mit dem Flugzeug nach Hamburg. Danke.": "pt-t-282-ex2",
    "Die Rechnung ist bereit.": "pt-p-259-ex1",
    "Die Rechnung ist bereit. Danke.": "pt-p-259-ex2",
    "Meine Schwester kommt um zehn Uhr in der Innenstadt vorbei.": "pt-d-236-ex1",
    "Meine Schwester kommt um zehn Uhr in der Innenstadt vorbei. Danke.": "pt-d-236-ex2",
    "Ich brauche einen Tisch im Café.": "pt-b-264-ex1",
    "Ich brauche die Rechnung im Café.": "pt-b-264-ex2",
    "Ich fliege mit dem Flugzeug nach Wien.": "pt-t-283-ex1",
    "Ich fliege mit dem Flugzeug nach Wien. Danke.": "pt-t-283-ex2",
    "Die Rechnung ist genehmigt.": "pt-p-260-ex1",
    "Die Rechnung ist genehmigt. Danke.": "pt-p-260-ex2",
    "Meine Schwester kommt um zehn Uhr im Supermarkt vorbei.": "pt-d-237-ex1",
    "Meine Schwester kommt um zehn Uhr im Supermarkt vorbei. Danke.": "pt-d-237-ex2",
    "Ich brauche das Ticket im Restaurant.": "pt-b-265-ex1",
    "Ich brauche einen Platz im Restaurant.": "pt-b-265-ex2",
    "Ich fliege mit dem Flugzeug nach Zürich.": "pt-t-284-ex1",
    "Ich fliege mit dem Flugzeug nach Zürich. Danke.": "pt-t-284-ex2",
    "Die Bestellung ist bezahlt.": "pt-p-261-ex1",
    "Die Bestellung ist bezahlt. Danke.": "pt-p-261-ex2",
    "Meine Schwester kommt um zehn Uhr in der Apotheke vorbei.": "pt-d-238-ex1",
    "Meine Schwester kommt um zehn Uhr in der Apotheke vorbei. Danke.": "pt-d-238-ex2",
    "Ich brauche eine Fahrkarte im Park.": "pt-b-266-ex1",
    "Ich brauche ein Zimmer im Park.": "pt-b-266-ex2",
    "Ich fliege mit dem Flugzeug nach Frankfurt.": "pt-t-285-ex1",
    "Ich fliege mit dem Flugzeug nach Frankfurt. Danke.": "pt-t-285-ex2",
    "Die Bestellung ist unterwegs.": "pt-p-262-ex1",
    "Die Bestellung ist unterwegs. Danke.": "pt-p-262-ex2",
    "Meine Schwester kommt um zehn Uhr zu Hause vorbei.": "pt-d-239-ex1",
    "Meine Schwester kommt um zehn Uhr zu Hause vorbei. Danke.": "pt-d-239-ex2",
    "Ich brauche einen Termin beim Arzt.": "pt-b-267-ex1",
    "Ich brauche das Formular beim Arzt.": "pt-b-267-ex2",
    "Ich fliege mit dem Flugzeug nach Köln.": "pt-t-286-ex1",
    "Ich fliege mit dem Flugzeug nach Köln. Danke.": "pt-t-286-ex2",
    "Die Bestellung ist bestätigt.": "pt-p-263-ex1",
    "Die Bestellung ist bestätigt. Danke.": "pt-p-263-ex2",
    "Meine Schwester kommt um zehn Uhr im Büro vorbei.": "pt-d-240-ex1",
    "Meine Schwester kommt um zehn Uhr im Büro vorbei. Danke.": "pt-d-240-ex2",
    "Ich brauche eine Bestellung am Flughafen.": "pt-b-268-ex1",
    "Ich brauche einen Apfel am Flughafen.": "pt-b-268-ex2",
    "Ich fliege mit dem Flugzeug nach Busan.": "pt-t-287-ex1",
    "Ich fliege mit dem Flugzeug nach Busan. Danke.": "pt-t-287-ex2",
    "Die Bestellung ist fertig.": "pt-p-264-ex1",
    "Die Bestellung ist fertig. Danke.": "pt-p-264-ex2",
    "Meine Schwester kommt um zwölf Uhr am Bahnhof vorbei.": "pt-d-241-ex1",
    "Meine Schwester kommt um zwölf Uhr am Bahnhof vorbei. Danke.": "pt-d-241-ex2",
    "Ich kaufe das Menü hier.": "pt-b-269-ex1",
    "Ich kaufe eine Quittung hier.": "pt-b-269-ex2",
    "Ich fahre mit dem Bus nach Berlin.": "pt-t-288-ex1",
    "Ich fahre mit dem Bus nach Berlin. Danke.": "pt-t-288-ex2",
    "Die Bestellung ist verschickt.": "pt-p-265-ex1",
    "Die Bestellung ist verschickt. Danke.": "pt-p-265-ex2",
    "Meine Schwester kommt um zwölf Uhr in der Innenstadt vorbei.": "pt-d-242-ex1",
    "Meine Schwester kommt um zwölf Uhr in der Innenstadt vorbei. Danke.": "pt-d-242-ex2",
    "Ich kaufe einen Schlüssel dort.": "pt-b-270-ex1",
    "Ich kaufe ein Foto dort.": "pt-b-270-ex2",
    "Ich fahre mit dem Bus nach München.": "pt-t-289-ex1",
    "Ich fahre mit dem Bus nach München. Danke.": "pt-t-289-ex2",
    "Die Bestellung ist unterschrieben.": "pt-p-266-ex1",
    "Die Bestellung ist unterschrieben. Danke.": "pt-p-266-ex2",
    "Meine Schwester kommt um zwölf Uhr im Supermarkt vorbei.": "pt-d-243-ex1",
    "Meine Schwester kommt um zwölf Uhr im Supermarkt vorbei. Danke.": "pt-d-243-ex2",
    "Ich kaufe eine Tasse Tee zu Hause.": "pt-b-271-ex1",
    "Ich kaufe einen Stift zu Hause.": "pt-b-271-ex2",
    "Ich fahre mit dem Bus nach Hamburg.": "pt-t-290-ex1",
    "Ich fahre mit dem Bus nach Hamburg. Danke.": "pt-t-290-ex2",
    "Die Bestellung ist abgeschlossen.": "pt-p-267-ex1",
    "Die Bestellung ist abgeschlossen. Danke.": "pt-p-267-ex2",
    "Meine Schwester kommt um zwölf Uhr in der Apotheke vorbei.": "pt-d-244-ex1",
    "Meine Schwester kommt um zwölf Uhr in der Apotheke vorbei. Danke.": "pt-d-244-ex2",
    "Ich kaufe einen Kaffee im Büro.": "pt-b-272-ex1",
    "Ich kaufe ein Wasser im Büro.": "pt-b-272-ex2",
    "Ich fahre mit dem Bus nach Wien.": "pt-t-291-ex1",
    "Ich fahre mit dem Bus nach Wien. Danke.": "pt-t-291-ex2",
    "Die Bestellung ist in Bearbeitung.": "pt-p-268-ex1",
    "Die Bestellung ist in Bearbeitung. Danke.": "pt-p-268-ex2",
    "Meine Schwester kommt um zwölf Uhr zu Hause vorbei.": "pt-d-245-ex1",
    "Meine Schwester kommt um zwölf Uhr zu Hause vorbei. Danke.": "pt-d-245-ex2",
    "Ich kaufe einen Tisch in der Stadt.": "pt-b-273-ex1",
    "Ich kaufe die Rechnung in der Stadt.": "pt-b-273-ex2",
    "Ich fahre mit dem Bus nach Zürich.": "pt-t-292-ex1",
    "Ich fahre mit dem Bus nach Zürich. Danke.": "pt-t-292-ex2",
    "Die Bestellung ist angekommen.": "pt-p-269-ex1",
    "Die Bestellung ist angekommen. Danke.": "pt-p-269-ex2",
    "Meine Schwester kommt um zwölf Uhr im Büro vorbei.": "pt-d-246-ex1",
    "Meine Schwester kommt um zwölf Uhr im Büro vorbei. Danke.": "pt-d-246-ex2",
    "Ich kaufe das Ticket am Bahnhof.": "pt-b-274-ex1",
    "Ich kaufe einen Platz am Bahnhof.": "pt-b-274-ex2",
    "Ich fahre mit dem Bus nach Frankfurt.": "pt-t-293-ex1",
    "Ich fahre mit dem Bus nach Frankfurt. Danke.": "pt-t-293-ex2",
    "Die Bestellung ist noch offen.": "pt-p-270-ex1",
    "Die Bestellung ist noch offen. Danke.": "pt-p-270-ex2",
    "Meine Schwester kommt am Nachmittag am Bahnhof vorbei.": "pt-d-247-ex1",
    "Meine Schwester kommt am Nachmittag am Bahnhof vorbei. Danke.": "pt-d-247-ex2",
    "Ich kaufe eine Fahrkarte im Supermarkt.": "pt-b-275-ex1",
    "Ich kaufe ein Zimmer im Supermarkt.": "pt-b-275-ex2",
    "Ich fahre mit dem Bus nach Köln.": "pt-t-294-ex1",
    "Ich fahre mit dem Bus nach Köln. Danke.": "pt-t-294-ex2",
    "Die Bestellung ist bereit.": "pt-p-271-ex1",
    "Die Bestellung ist bereit. Danke.": "pt-p-271-ex2",
    "Meine Schwester kommt am Nachmittag in der Innenstadt vorbei.": "pt-d-248-ex1",
    "Meine Schwester kommt am Nachmittag in der Innenstadt vorbei. Danke.": "pt-d-248-ex2",
    "Ich kaufe einen Termin im Café.": "pt-b-276-ex1",
    "Ich kaufe das Formular im Café.": "pt-b-276-ex2",
    "Ich fahre mit dem Bus nach Busan.": "pt-t-295-ex1",
    "Ich fahre mit dem Bus nach Busan. Danke.": "pt-t-295-ex2",
    "Die Bestellung ist genehmigt.": "pt-p-272-ex1",
    "Die Bestellung ist genehmigt. Danke.": "pt-p-272-ex2",
    "Meine Schwester kommt am Nachmittag im Supermarkt vorbei.": "pt-d-249-ex1",
    "Meine Schwester kommt am Nachmittag im Supermarkt vorbei. Danke.": "pt-d-249-ex2",
    "Ich kaufe eine Bestellung im Restaurant.": "pt-b-277-ex1",
    "Ich kaufe einen Apfel im Restaurant.": "pt-b-277-ex2",
    "Das Ticket kostet fünf Euro.": "pt-t-296-ex1",
    "Das Ticket kostet fünf Euro. Danke.": "pt-t-296-ex2",
    "Das Angebot ist bezahlt.": "pt-p-273-ex1",
    "Das Angebot ist bezahlt. Danke.": "pt-p-273-ex2",
    "Meine Schwester kommt am Nachmittag in der Apotheke vorbei.": "pt-d-250-ex1",
    "Meine Schwester kommt am Nachmittag in der Apotheke vorbei. Danke.": "pt-d-250-ex2",
    "Ich kaufe das Menü im Park.": "pt-b-278-ex1",
    "Ich kaufe eine Quittung im Park.": "pt-b-278-ex2",
    "Das Ticket kostet acht Euro.": "pt-t-297-ex1",
    "Das Ticket kostet acht Euro. Danke.": "pt-t-297-ex2",
    "Das Angebot ist unterwegs.": "pt-p-274-ex1",
    "Das Angebot ist unterwegs. Danke.": "pt-p-274-ex2",
    "Meine Schwester kommt am Nachmittag zu Hause vorbei.": "pt-d-251-ex1",
    "Meine Schwester kommt am Nachmittag zu Hause vorbei. Danke.": "pt-d-251-ex2",
    "Ich kaufe einen Schlüssel beim Arzt.": "pt-b-279-ex1",
    "Ich kaufe ein Foto beim Arzt.": "pt-b-279-ex2",
    "Das Ticket kostet zehn Euro.": "pt-t-298-ex1",
    "Das Ticket kostet zehn Euro. Danke.": "pt-t-298-ex2",
    "Das Angebot ist bestätigt.": "pt-p-275-ex1",
    "Das Angebot ist bestätigt. Danke.": "pt-p-275-ex2",
    "Meine Schwester kommt am Nachmittag im Büro vorbei.": "pt-d-252-ex1",
    "Meine Schwester kommt am Nachmittag im Büro vorbei. Danke.": "pt-d-252-ex2",
    "Ich kaufe eine Tasse Tee am Flughafen.": "pt-b-280-ex1",
    "Ich kaufe einen Stift am Flughafen.": "pt-b-280-ex2",
    "Das Ticket kostet zwölf Euro.": "pt-t-299-ex1",
    "Das Ticket kostet zwölf Euro. Danke.": "pt-t-299-ex2",
    "Das Angebot ist fertig.": "pt-p-276-ex1",
    "Das Angebot ist fertig. Danke.": "pt-p-276-ex2",
    "Meine Schwester kommt am Abend am Bahnhof vorbei.": "pt-d-253-ex1",
    "Meine Schwester kommt am Abend am Bahnhof vorbei. Danke.": "pt-d-253-ex2",
    "Ich suche einen Kaffee hier.": "pt-b-281-ex1",
    "Ich suche ein Wasser hier.": "pt-b-281-ex2",
    "Das Ticket kostet fünfzehn Euro.": "pt-t-300-ex1",
    "Das Ticket kostet fünfzehn Euro. Danke.": "pt-t-300-ex2",
    "Das Angebot ist verschickt.": "pt-p-277-ex1",
    "Das Angebot ist verschickt. Danke.": "pt-p-277-ex2",
    "Meine Schwester kommt am Abend in der Innenstadt vorbei.": "pt-d-254-ex1",
    "Meine Schwester kommt am Abend in der Innenstadt vorbei. Danke.": "pt-d-254-ex2",
    "Ich suche einen Tisch dort.": "pt-b-282-ex1",
    "Ich suche die Rechnung dort.": "pt-b-282-ex2",
    "Das Ticket kostet zwanzig Euro.": "pt-t-301-ex1",
    "Das Ticket kostet zwanzig Euro. Danke.": "pt-t-301-ex2",
    "Das Angebot ist unterschrieben.": "pt-p-278-ex1",
    "Das Angebot ist unterschrieben. Danke.": "pt-p-278-ex2",
    "Meine Schwester kommt am Abend im Supermarkt vorbei.": "pt-d-255-ex1",
    "Meine Schwester kommt am Abend im Supermarkt vorbei. Danke.": "pt-d-255-ex2",
    "Ich suche das Ticket zu Hause.": "pt-b-283-ex1",
    "Ich suche einen Platz zu Hause.": "pt-b-283-ex2",
    "Das Ticket kostet dreißig Euro.": "pt-t-302-ex1",
    "Das Ticket kostet dreißig Euro. Danke.": "pt-t-302-ex2",
    "Das Angebot ist abgeschlossen.": "pt-p-279-ex1",
    "Das Angebot ist abgeschlossen. Danke.": "pt-p-279-ex2",
    "Meine Schwester kommt am Abend in der Apotheke vorbei.": "pt-d-256-ex1",
    "Meine Schwester kommt am Abend in der Apotheke vorbei. Danke.": "pt-d-256-ex2",
    "Ich suche eine Fahrkarte im Büro.": "pt-b-284-ex1",
    "Ich suche ein Zimmer im Büro.": "pt-b-284-ex2",
    "Das Ticket kostet fünfzig Euro.": "pt-t-303-ex1",
    "Das Ticket kostet fünfzig Euro. Danke.": "pt-t-303-ex2",
    "Das Angebot ist in Bearbeitung.": "pt-p-280-ex1",
    "Das Angebot ist in Bearbeitung. Danke.": "pt-p-280-ex2",
    "Meine Schwester kommt am Abend zu Hause vorbei.": "pt-d-257-ex1",
    "Meine Schwester kommt am Abend zu Hause vorbei. Danke.": "pt-d-257-ex2",
    "Ich suche einen Termin in der Stadt.": "pt-b-285-ex1",
    "Ich suche das Formular in der Stadt.": "pt-b-285-ex2",
    "Ein Kaffee kostet fünf Euro.": "pt-t-304-ex1",
    "Ein Kaffee kostet fünf Euro. Danke.": "pt-t-304-ex2",
    "Das Angebot ist angekommen.": "pt-p-281-ex1",
    "Das Angebot ist angekommen. Danke.": "pt-p-281-ex2",
    "Meine Schwester kommt am Abend im Büro vorbei.": "pt-d-258-ex1",
    "Meine Schwester kommt am Abend im Büro vorbei. Danke.": "pt-d-258-ex2",
    "Ich suche eine Bestellung am Bahnhof.": "pt-b-286-ex1",
    "Ich suche einen Apfel am Bahnhof.": "pt-b-286-ex2",
    "Ein Kaffee kostet acht Euro.": "pt-t-305-ex1",
    "Ein Kaffee kostet acht Euro. Danke.": "pt-t-305-ex2",
    "Das Angebot ist noch offen.": "pt-p-282-ex1",
    "Das Angebot ist noch offen. Danke.": "pt-p-282-ex2",
    "Meine Schwester kommt nach der Arbeit am Bahnhof vorbei.": "pt-d-259-ex1",
    "Meine Schwester kommt nach der Arbeit am Bahnhof vorbei. Danke.": "pt-d-259-ex2",
    "Ich suche das Menü im Supermarkt.": "pt-b-287-ex1",
    "Ich suche eine Quittung im Supermarkt.": "pt-b-287-ex2",
    "Ein Kaffee kostet zehn Euro.": "pt-t-306-ex1",
    "Ein Kaffee kostet zehn Euro. Danke.": "pt-t-306-ex2",
    "Das Angebot ist bereit.": "pt-p-283-ex1",
    "Das Angebot ist bereit. Danke.": "pt-p-283-ex2",
    "Meine Schwester kommt nach der Arbeit in der Innenstadt vorbei.": "pt-d-260-ex1",
    "Meine Schwester kommt nach der Arbeit in der Innenstadt vorbei. Danke.": "pt-d-260-ex2",
    "Ich suche einen Schlüssel im Café.": "pt-b-288-ex1",
    "Ich suche ein Foto im Café.": "pt-b-288-ex2",
    "Ein Kaffee kostet zwölf Euro.": "pt-t-307-ex1",
    "Ein Kaffee kostet zwölf Euro. Danke.": "pt-t-307-ex2",
    "Das Angebot ist genehmigt.": "pt-p-284-ex1",
    "Das Angebot ist genehmigt. Danke.": "pt-p-284-ex2",
    "Meine Schwester kommt nach der Arbeit im Supermarkt vorbei.": "pt-d-261-ex1",
    "Meine Schwester kommt nach der Arbeit im Supermarkt vorbei. Danke.": "pt-d-261-ex2",
    "Ich suche eine Tasse Tee im Restaurant.": "pt-b-289-ex1",
    "Ich suche einen Stift im Restaurant.": "pt-b-289-ex2",
    "Ein Kaffee kostet fünfzehn Euro.": "pt-t-308-ex1",
    "Ein Kaffee kostet fünfzehn Euro. Danke.": "pt-t-308-ex2",
    "Der Vertrag ist bezahlt.": "pt-p-285-ex1",
    "Der Vertrag ist bezahlt. Danke.": "pt-p-285-ex2",
    "Meine Schwester kommt nach der Arbeit in der Apotheke vorbei.": "pt-d-262-ex1",
    "Meine Schwester kommt nach der Arbeit in der Apotheke vorbei. Danke.": "pt-d-262-ex2",
    "Ich suche einen Kaffee im Park.": "pt-b-290-ex1",
    "Ich suche ein Wasser im Park.": "pt-b-290-ex2",
    "Ein Kaffee kostet zwanzig Euro.": "pt-t-309-ex1",
    "Ein Kaffee kostet zwanzig Euro. Danke.": "pt-t-309-ex2",
    "Der Vertrag ist unterwegs.": "pt-p-286-ex1",
    "Der Vertrag ist unterwegs. Danke.": "pt-p-286-ex2",
    "Meine Schwester kommt nach der Arbeit zu Hause vorbei.": "pt-d-263-ex1",
    "Meine Schwester kommt nach der Arbeit zu Hause vorbei. Danke.": "pt-d-263-ex2",
    "Ich suche einen Tisch beim Arzt.": "pt-b-291-ex1",
    "Ich suche die Rechnung beim Arzt.": "pt-b-291-ex2",
    "Ein Kaffee kostet dreißig Euro.": "pt-t-310-ex1",
    "Ein Kaffee kostet dreißig Euro. Danke.": "pt-t-310-ex2",
    "Der Vertrag ist bestätigt.": "pt-p-287-ex1",
    "Der Vertrag ist bestätigt. Danke.": "pt-p-287-ex2",
    "Meine Schwester kommt nach der Arbeit im Büro vorbei.": "pt-d-264-ex1",
    "Meine Schwester kommt nach der Arbeit im Büro vorbei. Danke.": "pt-d-264-ex2",
    "Ich suche das Ticket am Flughafen.": "pt-b-292-ex1",
    "Ich suche einen Platz am Flughafen.": "pt-b-292-ex2",
    "Ein Kaffee kostet fünfzig Euro.": "pt-t-311-ex1",
    "Ein Kaffee kostet fünfzig Euro. Danke.": "pt-t-311-ex2",
    "Der Vertrag ist fertig.": "pt-p-288-ex1",
    "Der Vertrag ist fertig. Danke.": "pt-p-288-ex2",
    "Mein Vater kommt um acht Uhr am Bahnhof vorbei.": "pt-d-265-ex1",
    "Mein Vater kommt um acht Uhr am Bahnhof vorbei. Danke.": "pt-d-265-ex2",
    "Ich nehme eine Fahrkarte hier.": "pt-b-293-ex1",
    "Ich nehme ein Zimmer hier.": "pt-b-293-ex2",
    "Das Zimmer kostet fünf Euro.": "pt-t-312-ex1",
    "Das Zimmer kostet fünf Euro. Danke.": "pt-t-312-ex2",
    "Der Vertrag ist verschickt.": "pt-p-289-ex1",
    "Der Vertrag ist verschickt. Danke.": "pt-p-289-ex2",
    "Mein Vater kommt um acht Uhr in der Innenstadt vorbei.": "pt-d-266-ex1",
    "Mein Vater kommt um acht Uhr in der Innenstadt vorbei. Danke.": "pt-d-266-ex2",
    "Ich nehme einen Termin dort.": "pt-b-294-ex1",
    "Ich nehme das Formular dort.": "pt-b-294-ex2",
    "Das Zimmer kostet acht Euro.": "pt-t-313-ex1",
    "Das Zimmer kostet acht Euro. Danke.": "pt-t-313-ex2",
    "Der Vertrag ist unterschrieben.": "pt-p-290-ex1",
    "Der Vertrag ist unterschrieben. Danke.": "pt-p-290-ex2",
    "Mein Vater kommt um acht Uhr im Supermarkt vorbei.": "pt-d-267-ex1",
    "Mein Vater kommt um acht Uhr im Supermarkt vorbei. Danke.": "pt-d-267-ex2",
    "Ich nehme eine Bestellung zu Hause.": "pt-b-295-ex1",
    "Ich nehme einen Apfel zu Hause.": "pt-b-295-ex2",
    "Das Zimmer kostet zehn Euro.": "pt-t-314-ex1",
    "Das Zimmer kostet zehn Euro. Danke.": "pt-t-314-ex2",
    "Der Vertrag ist abgeschlossen.": "pt-p-291-ex1",
    "Der Vertrag ist abgeschlossen. Danke.": "pt-p-291-ex2",
    "Mein Vater kommt um acht Uhr in der Apotheke vorbei.": "pt-d-268-ex1",
    "Mein Vater kommt um acht Uhr in der Apotheke vorbei. Danke.": "pt-d-268-ex2",
    "Ich nehme das Menü im Büro.": "pt-b-296-ex1",
    "Ich nehme eine Quittung im Büro.": "pt-b-296-ex2",
    "Das Zimmer kostet zwölf Euro.": "pt-t-315-ex1",
    "Das Zimmer kostet zwölf Euro. Danke.": "pt-t-315-ex2",
    "Der Vertrag ist in Bearbeitung.": "pt-p-292-ex1",
    "Der Vertrag ist in Bearbeitung. Danke.": "pt-p-292-ex2",
    "Mein Vater kommt um acht Uhr zu Hause vorbei.": "pt-d-269-ex1",
    "Mein Vater kommt um acht Uhr zu Hause vorbei. Danke.": "pt-d-269-ex2",
    "Ich nehme einen Schlüssel in der Stadt.": "pt-b-297-ex1",
    "Ich nehme ein Foto in der Stadt.": "pt-b-297-ex2",
    "Das Zimmer kostet fünfzehn Euro.": "pt-t-316-ex1",
    "Das Zimmer kostet fünfzehn Euro. Danke.": "pt-t-316-ex2",
    "Der Vertrag ist angekommen.": "pt-p-293-ex1",
    "Der Vertrag ist angekommen. Danke.": "pt-p-293-ex2",
    "Mein Vater kommt um acht Uhr im Büro vorbei.": "pt-d-270-ex1",
    "Mein Vater kommt um acht Uhr im Büro vorbei. Danke.": "pt-d-270-ex2",
    "Ich nehme eine Tasse Tee am Bahnhof.": "pt-b-298-ex1",
    "Ich nehme einen Stift am Bahnhof.": "pt-b-298-ex2",
    "Das Zimmer kostet zwanzig Euro.": "pt-t-317-ex1",
    "Das Zimmer kostet zwanzig Euro. Danke.": "pt-t-317-ex2",
    "Der Vertrag ist noch offen.": "pt-p-294-ex1",
    "Der Vertrag ist noch offen. Danke.": "pt-p-294-ex2",
    "Mein Vater kommt um zehn Uhr am Bahnhof vorbei.": "pt-d-271-ex1",
    "Mein Vater kommt um zehn Uhr am Bahnhof vorbei. Danke.": "pt-d-271-ex2",
    "Ich nehme einen Kaffee im Supermarkt.": "pt-b-299-ex1",
    "Ich nehme ein Wasser im Supermarkt.": "pt-b-299-ex2",
    "Das Zimmer kostet dreißig Euro.": "pt-t-318-ex1",
    "Das Zimmer kostet dreißig Euro. Danke.": "pt-t-318-ex2",
    "Der Vertrag ist bereit.": "pt-p-295-ex1",
    "Der Vertrag ist bereit. Danke.": "pt-p-295-ex2",
    "Mein Vater kommt um zehn Uhr in der Innenstadt vorbei.": "pt-d-272-ex1",
    "Mein Vater kommt um zehn Uhr in der Innenstadt vorbei. Danke.": "pt-d-272-ex2",
    "Ich nehme einen Tisch im Café.": "pt-b-300-ex1",
    "Ich nehme die Rechnung im Café.": "pt-b-300-ex2",
    "Das Zimmer kostet fünfzig Euro.": "pt-t-319-ex1",
    "Das Zimmer kostet fünfzig Euro. Danke.": "pt-t-319-ex2",
    "Der Vertrag ist genehmigt.": "pt-p-296-ex1",
    "Der Vertrag ist genehmigt. Danke.": "pt-p-296-ex2",
    "Mein Vater kommt um zehn Uhr im Supermarkt vorbei.": "pt-d-273-ex1",
    "Mein Vater kommt um zehn Uhr im Supermarkt vorbei. Danke.": "pt-d-273-ex2",
    "Ich nehme das Ticket im Restaurant.": "pt-b-301-ex1",
    "Ich nehme einen Platz im Restaurant.": "pt-b-301-ex2",
    "Die Fahrt kostet fünf Euro.": "pt-t-320-ex1",
    "Die Fahrt kostet fünf Euro. Danke.": "pt-t-320-ex2",
    "Die Zahlung ist bezahlt.": "pt-p-297-ex1",
    "Die Zahlung ist bezahlt. Danke.": "pt-p-297-ex2",
    "Mein Vater kommt um zehn Uhr in der Apotheke vorbei.": "pt-d-274-ex1",
    "Mein Vater kommt um zehn Uhr in der Apotheke vorbei. Danke.": "pt-d-274-ex2",
    "Ich nehme eine Fahrkarte im Park.": "pt-b-302-ex1",
    "Ich nehme ein Zimmer im Park.": "pt-b-302-ex2",
    "Die Fahrt kostet acht Euro.": "pt-t-321-ex1",
    "Die Fahrt kostet acht Euro. Danke.": "pt-t-321-ex2",
    "Die Zahlung ist bestätigt.": "pt-p-298-ex1",
    "Die Zahlung ist bestätigt. Danke.": "pt-p-298-ex2",
    "Mein Vater kommt um zehn Uhr zu Hause vorbei.": "pt-d-275-ex1",
    "Mein Vater kommt um zehn Uhr zu Hause vorbei. Danke.": "pt-d-275-ex2",
    "Ich nehme einen Termin beim Arzt.": "pt-b-303-ex1",
    "Ich nehme das Formular beim Arzt.": "pt-b-303-ex2",
    "Die Fahrt kostet zehn Euro.": "pt-t-322-ex1",
    "Die Fahrt kostet zehn Euro. Danke.": "pt-t-322-ex2",
    "Die Zahlung ist fertig.": "pt-p-299-ex1",
    "Die Zahlung ist fertig. Danke.": "pt-p-299-ex2",
    "Mein Vater kommt um zehn Uhr im Büro vorbei.": "pt-d-276-ex1",
    "Mein Vater kommt um zehn Uhr im Büro vorbei. Danke.": "pt-d-276-ex2",
    "Ich nehme eine Bestellung am Flughafen.": "pt-b-304-ex1",
    "Ich nehme einen Apfel am Flughafen.": "pt-b-304-ex2",
    "Die Fahrt kostet zwölf Euro.": "pt-t-323-ex1",
    "Die Fahrt kostet zwölf Euro. Danke.": "pt-t-323-ex2",
    "Die Zahlung ist verschickt.": "pt-p-300-ex1",
    "Die Zahlung ist verschickt. Danke.": "pt-p-300-ex2",
    "Mein Vater kommt um zwölf Uhr am Bahnhof vorbei.": "pt-d-277-ex1",
    "Mein Vater kommt um zwölf Uhr am Bahnhof vorbei. Danke.": "pt-d-277-ex2",
    "Ich habe das Menü hier.": "pt-b-305-ex1",
    "Ich habe eine Quittung hier.": "pt-b-305-ex2",
    "Die Fahrt kostet fünfzehn Euro.": "pt-t-324-ex1",
    "Die Fahrt kostet fünfzehn Euro. Danke.": "pt-t-324-ex2",
    "Die Zahlung ist unterschrieben.": "pt-p-301-ex1",
    "Die Zahlung ist unterschrieben. Danke.": "pt-p-301-ex2",
    "Mein Vater kommt um zwölf Uhr in der Innenstadt vorbei.": "pt-d-278-ex1",
    "Mein Vater kommt um zwölf Uhr in der Innenstadt vorbei. Danke.": "pt-d-278-ex2",
    "Ich habe einen Schlüssel dort.": "pt-b-306-ex1",
    "Ich habe ein Foto dort.": "pt-b-306-ex2",
    "Die Fahrt kostet zwanzig Euro.": "pt-t-325-ex1",
    "Die Fahrt kostet zwanzig Euro. Danke.": "pt-t-325-ex2",
    "Die Zahlung ist abgeschlossen.": "pt-p-302-ex1",
    "Die Zahlung ist abgeschlossen. Danke.": "pt-p-302-ex2",
    "Mein Vater kommt um zwölf Uhr im Supermarkt vorbei.": "pt-d-279-ex1",
    "Mein Vater kommt um zwölf Uhr im Supermarkt vorbei. Danke.": "pt-d-279-ex2",
    "Ich habe eine Tasse Tee zu Hause.": "pt-b-307-ex1",
    "Ich habe einen Stift zu Hause.": "pt-b-307-ex2",
    "Die Fahrt kostet dreißig Euro.": "pt-t-326-ex1",
    "Die Fahrt kostet dreißig Euro. Danke.": "pt-t-326-ex2",
    "Habe ich einen Zwischenstopp?": "sv-airport-090",
    "Ich bin Student.": "sv-immigration-090",
    "Ich habe nichts aus der Minibar genommen.": "sv-hotel-089",
    "Was ist Ihr Spezialität?": "sv-restaurant-090",
    "Fährt diese Straßenbahn zum Markt?": "sv-transport-088",
    "Kann ich mein Handy laden?": "sv-cafe-089",
    "Wie lange dauert die Lieferung?": "sv-shopping-096",
    "Ist das rezeptpflichtig?": "sv-hospital-086",
    "Hier ist mein Ausweis.": "sv-emergency-085",
    "Die nächste U-Bahn kommt in zehn Minuten.": "sv-nightlife-084",
    "Wie lange braucht ein Brief nach Asien?": "sv-post-083",
    "Bitte bestätigen Sie die Kündigung schriftlich.": "sv-rent-083",
    "Das gefällt mir so, danke.": "sv-salon-083",
    "Bekomme ich das Geld zurück?": "sv-boat-083",
    "Wer war der Gründer des Tempels?": "sv-temple-083",
    "Enthält das Gericht Nüsse?": "sv-delivery-083",
    "Ich möchte einen Widerspruch einlegen.": "sv-accident-084",
    "Kann ich die Unterlagen übersetzen lassen?": "sv-paperwork-083",
    "Wo ist der Parkplatz für Gäste?": "sv-wedding-082",
    "Können Sie mich zurückrufen?": "sv-bank-082",
    "Mein Kind hat die Hausaufgaben nicht verstanden.": "sv-school-082",
    "Wie viel Cardio und Kraft ist sinnvoll?": "sv-gym-082",
    "Für die Maut brauche ich eine Vignette.": "sv-car-082",
    "Wir haben den Unfallbericht ausgefüllt.": "sv-police-082",
    "Kann jemand kurz mitdenken?": "sv-office-083",
    "Soll ich kühlen?": "sv-vet-082",
    "Ich warte schon zwanzig Minuten in der Leitung.": "sv-online-082",
    "Darf man auf den Felsen klettern?": "sv-beach-083",
    "Wo ist der nächste Baumarkt?": "sv-camping-082",
    "Wo ist der Duty-Free-Laden?": "sv-airport-091",
    "Ich habe einen Studentenausweis.": "sv-immigration-091",
    "Kann ich später bezahlen?": "sv-hotel-090",
    "Gibt es ein Mittagsmenü?": "sv-restaurant-091",
    "Wo ist die nächste Haltestelle?": "sv-transport-089",
    "Haben Sie eine Steckdose?": "sv-cafe-090",
    "Kann ich online bestellen?": "sv-shopping-097",
    "Kann ich das ohne Rezept kaufen?": "sv-hospital-087",
    "Ich habe keine Papiere.": "sv-emergency-086",
    "Gibt es hier einen Dönerladen, der noch offen ist?": "sv-nightlife-085",
    "Ich brauche einen großen Umschlag.": "sv-post-084",
    "Die Wohnung ist zu klein für uns.": "sv-rent-084",
    "Wie bezahle ich am besten?": "sv-salon-084",
    "Wir möchten eine Hafenrundfahrt machen.": "sv-boat-084",
    "Wie alt ist die Kirche?": "sv-temple-084",
    "Enthält das Gericht Milchprodukte?": "sv-delivery-084",
    "Die Versicherung hat abgelehnt.": "sv-accident-085",
    "Gibt es einen Dolmetscher?": "sv-paperwork-084",
    "Ich habe mein Handy liegen gelassen.": "sv-wedding-083",
    "Ich möchte eine Beschwerde einreichen.": "sv-bank-083",
    "Wie viel Hausaufgaben sind üblich?": "sv-school-083",
    "Kann ich einen Ernährungsplan bekommen?": "sv-gym-083",
    "Wo kaufe ich die Vignette?": "sv-car-083",
    "Bitte rufen Sie mich an, wenn Sie mehr wissen.": "sv-police-083",
    "Ich habe einen Fehler gemacht, entschuldigen Sie.": "sv-office-084",
    "Kann er mit dem Verband laufen?": "sv-vet-083",
    "Würden Sie mich bitte zurückrufen?": "sv-online-083",
    "Ist das Baden an der Steilküste verboten?": "sv-beach-084",
    "Ich brauche einen Ersatzhering.": "sv-camping-083",
    "Ich möchte mein Ticket stornieren.": "sv-airport-092",
    "Ich bin Rentner.": "sv-immigration-092",
    "Ich brauche eine Quittung.": "sv-hotel-091",
    "Ab wann gibt es Mittagessen?": "sv-restaurant-092",
    "Wie kommt man zum Hafen?": "sv-transport-090",
    "Ist hier ein Hund erlaubt?": "sv-cafe-091",
    "Haben Sie eine Webseite?": "sv-shopping-098",
    "Wo kann ich das Rezept einlösen?": "sv-hospital-088",
    "Hilfe, mein Kind ist weg!": "sv-emergency-087",
    "Ich habe Hunger auf etwas Fettiges.": "sv-nightlife-086",
    "Haben Sie Luftpolsterumschläge?": "sv-post-085",
    "Wir suchen etwas Größeres.": "sv-rent-085",
    "Kann ich kontaktlos bezahlen?": "sv-salon-085",
    "Wann beginnt die Hafenrundfahrt?": "sv-boat-085",
    "Wann wurde der Dom gebaut?": "sv-temple-085",
    "In meinem Gericht darf keine Nuss sein.": "sv-delivery-085",
    "Ich schalte einen Anwalt ein.": "sv-accident-086",
    "Ich brauche einen Dolmetscher für Koreanisch.": "sv-paperwork-085",
    "Hat jemand meinen Schal gefunden?": "sv-wedding-084",
    "Der Berater hat mir etwas anderes gesagt.": "sv-bank-084",
    "Kann mein Kind die Hausaufgaben in der Schule machen?": "sv-school-084",
    "Soll ich vor oder nach dem Training essen?": "sv-gym-084",
    "Gilt die Vignette für einen Monat?": "sv-car-084",
    "Ich bin heute nur mit dem Rad unterwegs.": "sv-police-084",
    "Ich habe es korrigiert und neu geschickt.": "sv-office-085",
    "Darf er Treppen steigen?": "sv-vet-084",
    "Ich möchte mit einem Menschen sprechen.": "sv-online-084",
    "Wann ist der Sonnenuntergang?": "sv-beach-085",
    "Haben Sie ein Pflaster für Blasen?": "sv-camping-084",
    "Kann ich das Gepäck durchchecken?": "sv-airport-093",
    "Ich bin Angestellter.": "sv-immigration-093",
    "Können Sie mir die Quittung ausdrucken?": "sv-hotel-092",
    "Ich möchte ein Dessert.": "sv-restaurant-093",
    "Gibt es eine Fähre?": "sv-transport-091",
    "Kann ich Wasser für meinen Hund bekommen?": "sv-cafe-092",
    "Können Sie mir das aufschreiben?": "sv-shopping-099",
    "Wann wirkt das Medikament?": "sv-hospital-089",
    "Haben Sie mein Kind gesehen?": "sv-emergency-088",
    "Lass uns noch eine Runde tanzen.": "sv-nightlife-087",
    "Der Brief ist zu schwer für ein Standardporto.": "sv-post-086",
    "Ich möchte die Wohnung weitervermieten.": "sv-rent-086",
    "Muss ich bar zahlen?": "sv-salon-086",
    "Wie lange dauert die Rundfahrt?": "sv-boat-086",
    "Gibt es eine Krypta?": "sv-temple-086",
    "Ist das Essen halal?": "sv-delivery-086",
    "Der Abschleppdienst kommt in zehn Minuten.": "sv-accident-087",
    "Ich verstehe das nicht ganz.": "sv-paperwork-086",
    "Ich suche meine Jacke.": "sv-wedding-085",
    "Ich möchte das schriftlich haben.": "sv-bank-085",
    "Wir sprechen zu Hause Koreanisch.": "sv-school-085",
    "Wie viel Wasser soll ich trinken?": "sv-gym-085",
    "Das Elektroauto braucht Strom.": "sv-car-085",
    "Der Radweg war versperrt.": "sv-police-085",
    "Wie können wir das nächstes Mal vermeiden?": "sv-office-086",
    "Ist Spazieren erlaubt?": "sv-vet-085",
    "Der Chatbot hilft mir nicht weiter.": "sv-online-085",
    "Sieht man heute Abend den Sonnenuntergang am Meer?": "sv-beach-086",
    "Gibt es eine Waschmaschine?": "sv-camping-085",
    "Wo ist der Check-in für meinen Flug?": "sv-airport-094",
    "Ich arbeite für eine Firma in Korea.": "sv-immigration-094",
    "Ich möchte verlängern.": "sv-hotel-093",
    "Was für Kuchen haben Sie?": "sv-restaurant-094",
    "Wie viel kostet eine Fähre?": "sv-transport-092",
    "Ich komme gleich wieder.": "sv-cafe-093",
    "Sind Sie offen?": "sv-shopping-100",
    "Kann ich eine Kopie der Unterlagen bekommen?": "sv-hospital-090",
    "Ich brauche einen Arzt, schnell!": "sv-emergency-089",
    "Das Lied kenne ich!": "sv-nightlife-088",
    "Ich möchte einen Nachforschungsauftrag einleiten.": "sv-post-087",
    "Ist eine Untervermietung erlaubt?": "sv-rent-087",
    "Trinkgeld ist inklusive, oder?": "sv-salon-087",
    "Gibt es eine Erklärung auf Deutsch?": "sv-boat-087",
    "Darf ich die Krypta besichtigen?": "sv-temple-087",
    "Ist das Gericht mild?": "sv-delivery-087",
    "Was kostet der Abschleppdienst?": "sv-accident-088",
    "Können Sie es bitte erklären?": "sv-paperwork-087",
    "Das ist nicht meine Jacke.": "sv-wedding-086",
    "Bitte schicken Sie mir die Unterlagen per Post.": "sv-bank-086",
    "Ist Zweisprachigkeit ein Problem?": "sv-school-086",
    "Ich fühle mich nach dem Training schwindelig.": "sv-gym-086",
    "Wo ist die nächste Ladesäule?": "sv-car-086",
    "Ich bin auf dem Gehweg gefahren, das war falsch.": "sv-police-086",
    "Können wir eine kurze Rückmeldung machen?": "sv-office-087",
    "Wie lange bleibt die Narbe?": "sv-vet-086",
    "Kann ich eine Beschwerde schriftlich einreichen?": "sv-online-086",
    "Kann ich hier ein Foto machen?": "sv-beach-087",
    "Was kostet eine Ladung Wäsche?": "sv-camping-086",
    "Ich bin für den Flug nach Wien eingecheckt.": "sv-airport-095",
    "Ich bin selbständig.": "sv-immigration-095",
    "Kann ich eine Nacht länger bleiben?": "sv-hotel-094",
    "Einen Kaffee und einen Kuchen, bitte.": "sv-restaurant-095",
    "Wann fährt die Fähre?": "sv-transport-093",
    "Ich möchte bestellen.": "sv-cafe-094",
    "Wann schließen Sie?": "sv-shopping-101",
    "Ich möchte einen Arzt sprechen.": "sv-hospital-091",
    "Rufen Sie bitte den Notarzt.": "sv-emergency-090",
    "Die Musik ist hier viel zu laut.": "sv-nightlife-089",
    "Das Paket wurde an der Haustür abgegeben.": "sv-post-088",
    "Darf mein Freund bei mir wohnen?": "sv-rent-088",
    "Stimmt der Preis von der Karte?": "sv-salon-088",
    "Gibt es Kopfhörer für die Übersetzung?": "sv-boat-088",
    "Wo ist die Marienstatue?": "sv-temple-088",
    "Ich bezahle mit Trinkgeld für den Fahrer.": "sv-delivery-088",
    "Kann ich das Auto selbst abschleppen?": "sv-accident-089",
    "Können Sie das aufschreiben?": "sv-paperwork-089",
    "Vielen Dank für den schönen Abend!": "sv-wedding-087",
    "Ich brauche die Unterlagen für die Steuererklärung.": "sv-bank-087",
    "Gibt es Deutschförderung für mein Kind?": "sv-school-087",
    "Ich hatte Kreislaufprobleme.": "sv-gym-087",
    "Wie funktioniert der Ladestecker?": "sv-car-087",
    "Es tut mir leid, ich wusste es nicht.": "sv-police-087",
    "Danke für das ehrliche Feedback.": "sv-office-088",
    "Muss ich die Naht entfernen lassen?": "sv-vet-087",
    "Wo finde ich die Widerrufsbelehrung?": "sv-online-087",
    "Fotografieren Sie bitte uns beide.": "sv-beach-088",
    "Wo kann ich Wäsche aufhängen?": "sv-camping-087",
    "Ist der Flug nach Zürich pünktlich?": "sv-airport-096",
    "Ich habe eine Geschäftseinladung.": "sv-immigration-096",
    "Ist das Zimmer für eine weitere Nacht frei?": "sv-hotel-095",
    "Kann ich die Speisekarte sehen?": "sv-restaurant-096",
    "Wo kann ich parken?": "sv-transport-094",
    "Entschuldigung, ich hätte gern einen Kaffee.": "sv-cafe-095",
    "Haben Sie ein Sonderangebot?": "sv-shopping-102",
    "Ich brauche eine Krankenhausüberweisung.": "sv-hospital-092",
    "Bitte helfen Sie mir!": "sv-emergency-091",
    "Können Sie die Musik etwas leiser machen?": "sv-nightlife-090",
    "Ich habe eine Unterschrift nicht geleistet.": "sv-post-089",
    "Bei der Wohnungsabnahme war alles in Ordnung.": "sv-rent-089",
    "Kann ich einen Termin für in vier Wochen machen?": "sv-salon-089",
    "Darf ich Fotos machen?": "sv-boat-089",
    "Kann ich ein Opfer darbringen?": "sv-temple-089",
    "Kann ich Trinkgeld in der App geben?": "sv-delivery-089",
    "Der Unfall war auf dem Parkplatz.": "sv-accident-090",
    "Wo muss ich das hinschicken?": "sv-paperwork-090",
    "Ich muss allmählich gehen.": "sv-wedding-088",
    "Kann ich den Kontoauszug am Automaten drucken?": "sv-bank-088",
    "Mein Kind spricht noch wenig Deutsch.": "sv-school-088",
    "Ich nehme Medikamente, ist das ein Problem?": "sv-gym-088",
    "Wie lange dauert das Schnellladen?": "sv-car-088",
    "Ich werde es nicht wieder tun.": "sv-police-088",
    "Ich fühle mich im Team sehr wohl.": "sv-office-089",
    "Mein Hund ist versichert, was muss ich tun?": "sv-vet-088",
    "Gilt das Widerrufsrecht auch für Angebote?": "sv-online-088",
    "Wo ist der beste Platz für ein Foto?": "sv-beach-089",
    "Gibt es warmes Wasser am Abend?": "sv-camping-088",
    "Ich habe eine Frage zu meinem Flug.": "sv-airport-097",
    "Das ist mein erstes Mal in Europa.": "sv-immigration-097",
    "Ich habe meinen Ausweis vergessen.": "sv-hotel-096",
    "Wo ist die Küche?": "sv-restaurant-097",
    "Ist hier Parken erlaubt?": "sv-transport-095",
    "Kann ich eine Rechnung bekommen?": "sv-cafe-096",
    "Gibt es eine Aktion?": "sv-shopping-103",
    "Ich habe eine Frage zur Krankenversicherung.": "sv-hospital-093",
    "Es ist ein Notfall, kommen Sie schnell!": "sv-emergency-092",
    "Die Bar ist heute echt voll.": "sv-nightlife-091",
    "Der Bote hat mein Paket nicht gefunden.": "sv-post-090",
    "Wir machen ein Übergabeprotokoll.": "sv-rent-090",
    "Bitte rufen Sie mich an, wenn etwas frei wird.": "sv-salon-090",
    "Wo sind die besten Plätze?": "sv-boat-090",
    "Was ist bei der Opfergabe üblich?": "sv-temple-090",
    "Der Bote bekommt ein Trinkgeld.": "sv-delivery-090",
    "Auf dem Parkplatz gibt es keine Zeugen.": "sv-accident-091",
    "An welche Adresse schicke ich das?": "sv-paperwork-091",
    "Es war so schön bei euch!": "sv-wedding-089",
    "Der Drucker am Automaten funktioniert nicht.": "sv-bank-089",
    "Wie können wir zu Hause Deutsch üben?": "sv-school-089",
    "Mein Blutdruck ist hoch.": "sv-gym-089",
    "Der Wagen ist zu groß für diese Straße.": "sv-car-089",
    "Kann ich nächste Woche auf das Revier kommen?": "sv-police-089",
    "Das Betriebsklima ist wirklich angenehm.": "sv-office-090",
    "Bitte schicken Sie die Rechnung per E-Mail.": "sv-vet-089",
    "Der Artikel ist personalisiert, gilt das noch?": "sv-online-089",
    "Ist das Baden bei Dunkelheit erlaubt?": "sv-beach-090",
    "Wie hoch ist die Kurtaxe?": "sv-camping-089",
    "Ich verstehe die Durchsage nicht.": "sv-airport-098",
    "Ich möchte das Land besuchen.": "sv-immigration-098",
    "Hier ist mein Reisepass.": "sv-hotel-097",
    "Kann ich den Koch sprechen?": "sv-restaurant-098",
    "Gibt es einen Parkautomaten?": "sv-transport-096",
    "Kann ich den Kuchen probieren?": "sv-cafe-097",
    "Kann ich zwei zum Preis von einem kaufen?": "sv-shopping-104",
    "Gilt meine Versicherung hier?": "sv-hospital-094",
    "Mein Freund ist bewusstlos.": "sv-emergency-093",
    "Wir warten draußen auf dich.": "sv-nightlife-092",
    "Bitte klingeln Sie beim Nachbarn.": "sv-post-091",
    "Die Zählerstände habe ich fotografiert.": "sv-rent-091",
    "Haben Sie auch Kinderhaarschnitt?": "sv-salon-091",
    "Ist das Schiff ohne Stufen zugänglich?": "sv-boat-091",
    "Darf ich Früchte mitbringen?": "sv-temple-091",
    "Vielen Dank, guten Appetit!": "sv-delivery-091",
    "Die Kamera im Laden hat alles gefilmt.": "sv-accident-092",
    "Was ist die Postleitzahl von der Behörde?": "sv-paperwork-092",
    "Wir sehen uns bald wieder.": "sv-wedding-090",
    "Ich habe kein Geld für die Miete, was kann ich tun?": "sv-bank-090",
    "Mein Kind ist vor kurzem eingewandert.": "sv-school-090",
    "Kann der Trainer darauf Rücksicht nehmen?": "sv-gym-090",
    "Ich darf hier nicht wenden, richtig?": "sv-car-090",
    "Wann haben Sie Dienstzeit?": "sv-police-090",
    "Wie ist das üblich bei euch?": "sv-office-091",
    "Kann ich in Raten zahlen?": "sv-vet-090",
    "Ich habe die AGB nicht gelesen, gilt das trotzdem?": "sv-online-090",
    "Bis wann darf man am Strand sein?": "sv-beach-091",
    "Muss ich die Abgabe sofort zahlen?": "sv-camping-090",
    "Wo ist der Notausgang?": "sv-airport-099",
    "Darauf freue ich mich schon.": "sv-immigration-099",
    "Muss ich eine Kaution bezahlen?": "sv-hotel-098",
    "Ist das Fleisch frisch?": "sv-restaurant-099",
    "Wie viel kostet der Parkplatz pro Stunde?": "sv-transport-097",
    "Wie groß ist der Kaffee?": "sv-cafe-098",
    "Wo ist die Damenabteilung?": "sv-shopping-105",
    "Ich brauche eine Zweitmeinung.": "sv-hospital-095",
    "Er atmet nicht.": "sv-emergency-094",
    "Wie lange dauert die Wartezeit?": "sv-nightlife-093",
    "Die Hausnummer ist 2101.": "sv-post-092",
    "Die Wohnung ist frisch gestrichen.": "sv-rent-092",
    "Mein Sohn braucht nur einen Kurzhaarschnitt.": "sv-salon-092",
    "Gibt es einen Aufzug an Bord?": "sv-boat-092",
    "Ist Räucherstäbchenrauch hier erlaubt?": "sv-temple-092",
    "Die App funktioniert gerade nicht.": "sv-delivery-092",
    "Kann ich das Video als Beweis bekommen?": "sv-accident-093",
    "Bitte geben Sie mir meine Unterlagen zurück.": "sv-paperwork-093",
    "Bitte richte der Braut unsere Grüße aus.": "sv-wedding-091",
    "Gibt es eine Schuldnerberatung bei Ihnen?": "sv-bank-091",
    "Welche Impfungen sind für die Anmeldung nötig?": "sv-school-091",
    "Ich möchte den Kurs wechseln.": "sv-gym-091",
    "Wie komme ich zum Bahnhof mit dem Auto?": "sv-car-091",
    "Muss ich einen Anwalt mitbringen?": "sv-police-091",
    "Ich frage lieber nach, bevor ich etwas falsch mache.": "sv-office-092",
    "Ich brauche eine Kopie des Befunds.": "sv-vet-091",
    "Schicken Sie mir das bitte schriftlich.": "sv-online-091",
    "Wird der Strand nachts abgeschlossen?": "sv-beach-092",
    "Zahle ich am Empfang mit Karte?": "sv-camping-091",
    "Wo ist der Informationsschalter?": "sv-airport-100",
    "Darf ich jetzt gehen?": "sv-immigration-100",
    "Wann bekomme ich die Kaution zurück?": "sv-hotel-099",
    "Ist die Lieferung schnell?": "sv-restaurant-100",
    "Wo ist ein Fahrradverleih?": "sv-transport-098",
    "Gibt es einen großen Becher?": "sv-cafe-099",
    "Wo ist die Herrenabteilung?": "sv-shopping-106",
    "Ich brauche ein Rezept.": "sv-hospital-096",
    "Sie blutet stark.": "sv-emergency-095",
    "Der Einlass ist erst ab zweiundzwanzig Uhr.": "sv-nightlife-094",
    "Bitte geben Sie mir die Filialnummer.": "sv-post-093",
    "Bitte geben Sie mir die Kaution zurück.": "sv-rent-093",
    "Wie viel für Kinder?": "sv-salon-093",
    "Wo kann ich mein Gepäck abstellen?": "sv-boat-093",
    "Mir ist vom Weihrauch etwas schwindelig.": "sv-temple-093",
    "Ich kann mich nicht einloggen.": "sv-delivery-093",
    "Ich habe eine Rechtsschutzversicherung.": "sv-accident-094",
    "Habe ich alles dabei?": "sv-paperwork-094",
    "Kommt gut nach Hause!": "sv-wedding-092",
    "Ich möchte einen Bausparvertrag abschließen.": "sv-bank-092",
    "Ich habe den Impfpass dabei.": "sv-school-092",
    "Der Kurs ist mir zu anstrengend.": "sv-gym-092",
    "Wo ist die nächste Tankstelle?": "sv-car-092",
    "Ich verstehe die Frage nicht ganz.": "sv-police-092",
    "Ich arbeite heute von zu Hause.": "sv-office-093",
    "Können Sie das Ergebnis an die Klinik schicken?": "sv-vet-092",
    "Bitte schicken Sie alles per E-Mail.": "sv-online-092",
    "Gibt es Mücken am Abend?": "sv-beach-093",
    "Bekomme ich eine Rechnung für das Amt?": "sv-camping-092",
    "Ich möchte eine Bordkarte ausdrucken.": "sv-airport-101",
    "Entschuldigung, ich habe eine Frage.": "sv-immigration-102",
    "Ich möchte mich beschweren.": "sv-hotel-100",
    "Kann ich hier reservieren?": "sv-restaurant-101",
    "Ich möchte ein Fahrrad mieten.": "sv-transport-099",
    "Ich möchte ein Glas Leitungswasser.": "sv-cafe-100",
    "Wo ist die Schuhabteilung?": "sv-shopping-107",
    "Kann ich das Rezept per E-Mail bekommen?": "sv-hospital-097",
    "Ich habe Angst.": "sv-emergency-096",
    "Der Türsteher hat unsere Ausweise kontrolliert.": "sv-nightlife-095",
    "Kann ich die Sendung für jemanden anderen abholen?": "sv-post-094",
    "Nach welcher Frist wird die Kaution ausgezahlt?": "sv-rent-094",
    "Gibt es Studentenrabatt?": "sv-salon-094",
    "Wird das Gepäck kontrolliert?": "sv-boat-094",
    "Kann ich kurz nach draußen gehen?": "sv-temple-094",
    "Ich habe mein Passwort vergessen.": "sv-delivery-094",
    "Wer ist der Schuldige?": "sv-accident-095",
    "Vielen Dank für Ihre Geduld!": "sv-paperwork-095",
    "Das war eine Feier, die wir nie vergessen.": "sv-wedding-093",
    "Wie lange muss ich einzahlen?": "sv-bank-093",
    "Muss mein Kind eine Untersuchung machen?": "sv-school-093",
    "Gibt es einen leichteren Kurs?": "sv-gym-093",
    "Hat die Werkstatt heute geöffnet?": "sv-car-093",
    "Können Sie das langsam wiederholen?": "sv-police-093",
    "Bis wann bist du heute erreichbar?": "sv-office-094",
    "Die Klinik hat die Werte angefordert.": "sv-vet-093",
    "Ich brauche die Antwort heute noch.": "sv-online-093",
    "Ich brauche ein Insektenspray.": "sv-beach-094",
    "Vielen Dank, wir haben uns sehr wohlgefühlt.": "sv-camping-093",
    "Kann ich mein Ticket am Automaten drucken?": "sv-airport-102",
    "Ich habe das nicht verstanden.": "sv-immigration-103",
    "Wer ist der Manager?": "sv-hotel-101",
    "Für heute Abend, um acht Uhr.": "sv-restaurant-102",
    "Was kostet ein Leihrad pro Tag?": "sv-transport-100",
    "Haben Sie Haferkekse?": "sv-cafe-101",
    "Wo ist die Kosmetikabteilung?": "sv-shopping-108",
    "Ich habe eine Wunde am Fuß.": "sv-hospital-098",
    "Kann ich einen Krankenwagen rufen?": "sv-emergency-097",
    "Wir kommen morgen wieder.": "sv-nightlife-096",
    "Mein Ausweis ist abgelaufen.": "sv-post-095",
    "Ein Teil der Kaution wurde einbehalten.": "sv-rent-095",
    "Kann ich Ihnen ein Foto zeigen?": "sv-salon-095",
    "Wie spät ist es an Bord?": "sv-boat-095",
    "Darf ich mich kurz an die Bank setzen?": "sv-temple-095",
    "Meine Lieferadresse hat sich geändert.": "sv-delivery-095",
    "Ich möchte die Schuldfrage klären.": "sv-accident-096",
    "Bitte geben Sie mir eine Wartenummer.": "sv-paperwork-096",
    "Wann ist die nächste Familienfeier?": "sv-wedding-094",
    "Ich möchte das Bankschließfach mieten.": "sv-bank-094",
    "Wann ist der Termin beim Gesundheitsamt?": "sv-school-094",
    "Wann ist der Kurs für Fortgeschrittene?": "sv-gym-094",
    "Können Sie das Auto heute noch ansehen?": "sv-car-094",
    "Verstehen Sie Englisch, sonst brauche ich Hilfe.": "sv-police-094",
    "Ich gehe in die Mittagspause.": "sv-office-095",
    "Ich fühle mich hier sehr gut aufgehoben.": "sv-vet-094",
    "Danke, das ging wirklich schnell.": "sv-online-094",
    "Bleibt das Wetter morgen so?": "sv-beach-095",
    "Ist der Platz im Winter geöffnet?": "sv-camping-094",
    "Wo sind die Selbstbedienungsautomaten?": "sv-airport-103",
    "Können Sie mir das zeigen?": "sv-immigration-104",
    "Kann ich mit dem Manager sprechen?": "sv-hotel-102",
    "Ich muss stornieren.": "sv-restaurant-103",
    "Wo ist der Schalter für Erstattungen?": "sv-transport-101",
    "Ist der Kuchen hausgemacht?": "sv-cafe-102",
    "Wo ist die Lebensmittelabteilung?": "sv-shopping-109",
    "Ich kann meinen Fuß nicht belasten.": "sv-hospital-099",
    "Rufen Sie bitte die Feuerwehr.": "sv-emergency-098",
    "Reserviert ihr auch Tische für Gruppen?": "sv-nightlife-097",
    "Hier ist meine Meldebescheinigung als Ersatz.": "sv-post-096",
    "Wofür behalten Sie das Geld ein?": "sv-rent-096",
    "Genau so bitte.": "sv-salon-096",
    "Wann öffnet die Autoverladung?": "sv-boat-096",
    "Ist die Kirche rollstuhlgerecht?": "sv-temple-096",
    "Ich möchte einen Gutscheincode einlösen.": "sv-delivery-096",
    "Bitte rufen Sie mich zurück.": "sv-accident-097",
    "Wo ziehe ich eine Nummer?": "sv-paperwork-097",
    "Du bist als Nächstes dran!": "sv-wedding-095",
    "Was kostet das Schließfach im Jahr?": "sv-bank-095",
    "Mein Kind braucht einen Schulranzen, welcher ist gut?": "sv-school-095",
    "Ich bin heute das erste Mal hier.": "sv-gym-095",
    "Ich hole das Auto morgen ab.": "sv-car-095",
    "Ich bräuchte jemanden, der übersetzt.": "sv-police-095",
    "Bis morgen, schönen Feierabend!": "sv-office-097",
    "Vielen Dank, dass Sie ihm geholfen haben.": "sv-vet-095",
    "Die Lösung passt für mich.": "sv-online-095",
    "Soll ich morgen früher kommen?": "sv-beach-096",
    "Gibt es einen Winterstellplatz?": "sv-camping-095",
    "Ich habe meinen Flug verpasst.": "sv-airport-104",
    "Wo ist mein Koffer?": "sv-immigration-105",
    "Das Zimmer ist nicht sauber.": "sv-hotel-103",
    "Ich komme etwas später.": "sv-restaurant-104",
    "Kann ich ein Ticket online kaufen?": "sv-transport-102",
    "Gibt es belegte Brötchen?": "sv-cafe-103",
    "Kann ich einen Einkaufswagen bekommen?": "sv-shopping-110",
    "Ich habe eine Prellung.": "sv-hospital-100",
    "Ich habe meinen Parkausweis verloren.": "sv-emergency-099",
    "Gibt es eine Happy Hour?": "sv-nightlife-098",
    "Vielen Dank für die Hilfe!": "sv-post-097",
    "Die alte Wohnung ist gekündigt.": "sv-rent-097",
    "Ich komme nächstes Mal wieder.": "sv-salon-097",
    "Bitte langsam den Gang entlang.": "sv-boat-097",
    "Gibt es eine Toilette im Gemeindehaus?": "sv-temple-097",
    "Wie lange gilt der Gutschein?": "sv-delivery-097",
    "Vielen Dank für die schnelle Hilfe.": "sv-accident-098",
    "Meine Nummer wird aufgerufen.": "sv-paperwork-098",
    "Irgendwann sind wir auch dran.": "sv-wedding-096",
    "Ich möchte die Vollmacht widerrufen.": "sv-bank-096",
    "Wie viel Taschengeld ist in dem Alter üblich?": "sv-school-096",
    "Wo melde ich mich an der Rezeption?": "sv-gym-096",
    "Bitte rufen Sie mich an, wenn es fertig ist.": "sv-car-096",
    "Ich unterschreibe nur, was ich verstehe.": "sv-police-096",
    "Vielen Dank für die Einarbeitung, das war sehr hilfreich.": "sv-office-098",
    "Wie oft soll ich vorbeikommen?": "sv-vet-096",
    "Ich bin mit der Lösung zufrieden.": "sv-online-096",
    "Gibt es einen Wochenmarkt am Strand?": "sv-beach-097",
    "Können wir das Zelt unter dem Baum aufbauen?": "sv-camping-096",
    "Kann ich auf den nächsten Flug?": "sv-airport-105",
    "Hier ist meine Bordkarte.": "sv-immigration-106",
    "Die Bettwäsche ist schmutzig.": "sv-hotel-104",
    "Kann ich das stornieren?": "sv-restaurant-105",
    "Gilt das Ticket für die U-Bahn?": "sv-transport-103",
    "Haben Sie Suppe?": "sv-cafe-104",
    "Brauche ich eine Münze für den Wagen?": "sv-shopping-111",
    "Ich habe mir den Finger geschnitten.": "sv-hospital-101",
    "Mein Fahrrad ist gestohlen.": "sv-emergency-100",
    "Das letzte Getränk nehme ich ohne Alkohol.": "sv-nightlife-099",
    "Kann ich das Paket auch in einer anderen Filiale abholen?": "sv-post-098",
    "Ich brauche eine Wohnungsgeberbestätigung.": "sv-rent-098",
    "Kann ich die Haare auch nur trocken schneiden lassen?": "sv-salon-098",
    "Ich habe meinen Hut auf See verloren.": "sv-boat-098",
    "Wo kommt man wieder hinaus?": "sv-temple-098",
    "Ich bin Mitglied im Abo.": "sv-delivery-098",
    "Bitte halten Sie den Kopf ruhig.": "sv-accident-099",
    "Kann ich den Antrag per Post schicken?": "sv-paperwork-099",
    "Herzlichen Dank, wir haben uns sehr gefreut.": "sv-wedding-097",
    "Bitte bestätigen Sie mir die Kündigung.": "sv-bank-097",
    "Ich möchte mich für die Schulbibliothek anmelden.": "sv-school-097",
    "Kann ich die Dusche nach acht Uhr nutzen?": "sv-gym-097",
    "Bekomme ich die Rechnung per E-Mail?": "sv-car-097",
    "Haben Sie meine Erklärung richtig aufgenommen?": "sv-police-097",
    "Wie ist die Nummer des Konferenzraums?": "sv-office-099",
    "Soll ich das Futter wechseln?": "sv-vet-097",
    "Ich melde mich, falls es weiter Probleme gibt.": "sv-online-097",
    "Feiern sie hier ein Strandfest?": "sv-beach-098",
    "Sind die Stellplätze nummeriert?": "sv-camping-097",
    "Wann geht der nächste Flug nach Seoul?": "sv-airport-106",
    "Ich habe die Einreisekarte ausgefüllt.": "sv-immigration-107",
    "Es gibt kein warmes Wasser.": "sv-hotel-105",
    "Haben Sie eine Kinderkarte?": "sv-restaurant-106",
    "Gilt das Deutschlandticket hier?": "sv-transport-104",
    "Gibt es ein Mittagsangebot?": "sv-cafe-105",
    "Haben Sie einen Korb?": "sv-shopping-112",
    "Ich brauche eine Tetanusspritze.": "sv-hospital-102",
    "Gibt es einen Tisch mit Blick auf die Straße?": "sv-nightlife-100",
    "Wie viele Pakete kann ich auf einmal schicken?": "sv-post-099",
    "Können Sie die Wohnungsgeberbestätigung unterschreiben?": "sv-rent-099",
    "Wie viel kostet Waschen und Föhnen?": "sv-salon-099",
    "Gibt es einen Fahrplan zum Mitnehmen?": "sv-boat-099",
    "Vielen Dank, das waren schöne Einblicke.": "sv-temple-099",
    "Kann ich die Bestellung für später vormerken?": "sv-delivery-099",
    "Wo ist das nächste Krankenhaus?": "sv-accident-100",
    "Gilt mein alter Bescheid noch?": "sv-paperwork-100",
    "Wann schneidet das Brautpaar die Torte an?": "sv-wedding-098",
    "Vielen Dank, das war alles.": "sv-bank-098",
    "Gibt es eine Arbeitsgemeinschaft für Musik?": "sv-school-098",
    "Ich habe meinen Schlüssel im Schließfach gelassen.": "sv-gym-098",
    "Danke, dass Sie so schnell geholfen haben.": "sv-car-098",
    "Kann ich eine Kopie der Aussage bekommen?": "sv-police-098",
    "Kann ich die Rufnummer weiterleiten?": "sv-office-100",
    "Kann ich die Wunde fotografieren?": "sv-vet-098",
    "Gibt es einen Gutschein für die nächste Bestellung?": "sv-online-098",
    "Vielen Dank, der Strand ist wunderschön.": "sv-beach-099",
    "Wie weit ist die nächste Tankstelle?": "sv-camping-098",
    "Wie lange dauert die Sicherheitskontrolle?": "sv-airport-107",
    "Brauche ich eine Einreisekarte?": "sv-immigration-108",
    "Das Bad ist sehr klein.": "sv-hotel-106",
    "Kann ich den Tisch reservieren?": "sv-restaurant-107",
    "Wo ist die Schranke?": "sv-transport-105",
    "Kann ich die Zeitung lesen?": "sv-cafe-106",
    "Wie viel kostet das Pfand?": "sv-shopping-113",
    "Ich habe Ohrenschmerzen.": "sv-hospital-103",
    "Ich habe einen Kaffee im Büro.": "pt-b-308-ex1",
    "Ich habe ein Wasser im Büro.": "pt-b-308-ex2",
    "Die Fahrt kostet fünfzig Euro.": "pt-t-327-ex1",
    "Die Fahrt kostet fünfzig Euro. Danke.": "pt-t-327-ex2",
    "Die Zahlung ist in Bearbeitung.": "pt-p-303-ex1",
    "Die Zahlung ist in Bearbeitung. Danke.": "pt-p-303-ex2",
    "Mein Vater kommt um zwölf Uhr in der Apotheke vorbei.": "pt-d-280-ex1",
    "Mein Vater kommt um zwölf Uhr in der Apotheke vorbei. Danke.": "pt-d-280-ex2",
    "Ich habe einen Tisch in der Stadt.": "pt-b-309-ex1",
    "Ich habe die Rechnung in der Stadt.": "pt-b-309-ex2",
    "Die Mahlzeit kostet fünf Euro.": "pt-t-328-ex1",
    "Die Mahlzeit kostet fünf Euro. Danke.": "pt-t-328-ex2",
    "Die Zahlung ist angekommen.": "pt-p-304-ex1",
    "Die Zahlung ist angekommen. Danke.": "pt-p-304-ex2",
    "Mein Vater kommt um zwölf Uhr zu Hause vorbei.": "pt-d-281-ex1",
    "Mein Vater kommt um zwölf Uhr zu Hause vorbei. Danke.": "pt-d-281-ex2",
    "Ich habe das Ticket am Bahnhof.": "pt-b-310-ex1",
    "Ich habe einen Platz am Bahnhof.": "pt-b-310-ex2",
    "Die Mahlzeit kostet acht Euro.": "pt-t-329-ex1",
    "Die Mahlzeit kostet acht Euro. Danke.": "pt-t-329-ex2",
    "Die Zahlung ist noch offen.": "pt-p-305-ex1",
    "Die Zahlung ist noch offen. Danke.": "pt-p-305-ex2",
    "Mein Vater kommt um zwölf Uhr im Büro vorbei.": "pt-d-282-ex1",
    "Mein Vater kommt um zwölf Uhr im Büro vorbei. Danke.": "pt-d-282-ex2",
    "Ich habe eine Fahrkarte im Supermarkt.": "pt-b-311-ex1",
    "Ich habe ein Zimmer im Supermarkt.": "pt-b-311-ex2",
    "Die Mahlzeit kostet zehn Euro.": "pt-t-330-ex1",
    "Die Mahlzeit kostet zehn Euro. Danke.": "pt-t-330-ex2",
    "Die Zahlung ist bereit.": "pt-p-306-ex1",
    "Die Zahlung ist bereit. Danke.": "pt-p-306-ex2",
    "Mein Vater kommt am Nachmittag am Bahnhof vorbei.": "pt-d-283-ex1",
    "Mein Vater kommt am Nachmittag am Bahnhof vorbei. Danke.": "pt-d-283-ex2",
    "Ich habe einen Termin im Café.": "pt-b-312-ex1",
    "Ich habe das Formular im Café.": "pt-b-312-ex2",
    "Die Mahlzeit kostet zwölf Euro.": "pt-t-331-ex1",
    "Die Mahlzeit kostet zwölf Euro. Danke.": "pt-t-331-ex2",
    "Die Zahlung ist genehmigt.": "pt-p-307-ex1",
    "Die Zahlung ist genehmigt. Danke.": "pt-p-307-ex2",
    "Mein Vater kommt am Nachmittag in der Innenstadt vorbei.": "pt-d-284-ex1",
    "Mein Vater kommt am Nachmittag in der Innenstadt vorbei. Danke.": "pt-d-284-ex2",
    "Ich habe eine Bestellung im Restaurant.": "pt-b-313-ex1",
    "Ich habe einen Apfel im Restaurant.": "pt-b-313-ex2",
    "Die Mahlzeit kostet fünfzehn Euro.": "pt-t-332-ex1",
    "Die Mahlzeit kostet fünfzehn Euro. Danke.": "pt-t-332-ex2",
    "Die Lieferung ist bezahlt.": "pt-p-308-ex1",
    "Die Lieferung ist bezahlt. Danke.": "pt-p-308-ex2",
    "Mein Vater kommt am Nachmittag im Supermarkt vorbei.": "pt-d-285-ex1",
    "Mein Vater kommt am Nachmittag im Supermarkt vorbei. Danke.": "pt-d-285-ex2",
    "Ich habe das Menü im Park.": "pt-b-314-ex1",
    "Ich habe eine Quittung im Park.": "pt-b-314-ex2",
    "Die Mahlzeit kostet zwanzig Euro.": "pt-t-333-ex1",
    "Die Mahlzeit kostet zwanzig Euro. Danke.": "pt-t-333-ex2",
    "Die Lieferung ist unterwegs.": "pt-p-309-ex1",
    "Die Lieferung ist unterwegs. Danke.": "pt-p-309-ex2",
    "Mein Vater kommt am Nachmittag in der Apotheke vorbei.": "pt-d-286-ex1",
    "Mein Vater kommt am Nachmittag in der Apotheke vorbei. Danke.": "pt-d-286-ex2",
    "Ich habe einen Schlüssel beim Arzt.": "pt-b-315-ex1",
    "Ich habe ein Foto beim Arzt.": "pt-b-315-ex2",
    "Die Mahlzeit kostet dreißig Euro.": "pt-t-334-ex1",
    "Die Mahlzeit kostet dreißig Euro. Danke.": "pt-t-334-ex2",
    "Die Lieferung ist bestätigt.": "pt-p-310-ex1",
    "Die Lieferung ist bestätigt. Danke.": "pt-p-310-ex2",
    "Mein Vater kommt am Nachmittag zu Hause vorbei.": "pt-d-287-ex1",
    "Mein Vater kommt am Nachmittag zu Hause vorbei. Danke.": "pt-d-287-ex2",
    "Ich habe eine Tasse Tee am Flughafen.": "pt-b-316-ex1",
    "Ich habe einen Stift am Flughafen.": "pt-b-316-ex2",
    "Die Mahlzeit kostet fünfzig Euro.": "pt-t-335-ex1",
    "Die Mahlzeit kostet fünfzig Euro. Danke.": "pt-t-335-ex2",
    "Die Lieferung ist fertig.": "pt-p-311-ex1",
    "Die Lieferung ist fertig. Danke.": "pt-p-311-ex2",
    "Mein Vater kommt am Nachmittag im Büro vorbei.": "pt-d-288-ex1",
    "Mein Vater kommt am Nachmittag im Büro vorbei. Danke.": "pt-d-288-ex2",
    "Mein Bruder ist groß.": "pt-b-317-ex1",
    "Wirklich? mein Bruder ist groß?": "pt-b-317-ex2",
    "Das Bier kostet fünf Euro.": "pt-t-336-ex1",
    "Das Bier kostet fünf Euro. Danke.": "pt-t-336-ex2",
    "Die Lieferung ist verschickt.": "pt-p-312-ex1",
    "Die Lieferung ist verschickt. Danke.": "pt-p-312-ex2",
    "Mein Vater kommt am Abend am Bahnhof vorbei.": "pt-d-289-ex1",
    "Mein Vater kommt am Abend am Bahnhof vorbei. Danke.": "pt-d-289-ex2",
    "Mein Bruder ist klein.": "pt-b-318-ex1",
    "Wirklich? mein Bruder ist klein?": "pt-b-318-ex2",
    "Das Bier kostet acht Euro.": "pt-t-337-ex1",
    "Das Bier kostet acht Euro. Danke.": "pt-t-337-ex2",
    "Die Lieferung ist unterschrieben.": "pt-p-313-ex1",
    "Die Lieferung ist unterschrieben. Danke.": "pt-p-313-ex2",
    "Mein Vater kommt am Abend in der Innenstadt vorbei.": "pt-d-290-ex1",
    "Mein Vater kommt am Abend in der Innenstadt vorbei. Danke.": "pt-d-290-ex2",
    "Mein Bruder ist neu.": "pt-b-319-ex1",
    "Wirklich? mein Bruder ist neu?": "pt-b-319-ex2",
    "Das Bier kostet zehn Euro.": "pt-t-338-ex1",
    "Das Bier kostet zehn Euro. Danke.": "pt-t-338-ex2",
    "Die Lieferung ist abgeschlossen.": "pt-p-314-ex1",
    "Die Lieferung ist abgeschlossen. Danke.": "pt-p-314-ex2",
    "Mein Vater kommt am Abend im Supermarkt vorbei.": "pt-d-291-ex1",
    "Mein Vater kommt am Abend im Supermarkt vorbei. Danke.": "pt-d-291-ex2",
    "Mein Bruder ist alt.": "pt-b-320-ex1",
    "Wirklich? mein Bruder ist alt?": "pt-b-320-ex2",
    "Das Bier kostet zwölf Euro.": "pt-t-339-ex1",
    "Das Bier kostet zwölf Euro. Danke.": "pt-t-339-ex2",
    "Die Lieferung ist in Bearbeitung.": "pt-p-315-ex1",
    "Die Lieferung ist in Bearbeitung. Danke.": "pt-p-315-ex2",
    "Mein Vater kommt am Abend in der Apotheke vorbei.": "pt-d-292-ex1",
    "Mein Vater kommt am Abend in der Apotheke vorbei. Danke.": "pt-d-292-ex2",
    "Mein Bruder ist teuer.": "pt-b-321-ex1",
    "Wirklich? mein Bruder ist teuer?": "pt-b-321-ex2",
    "Das Bier kostet fünfzehn Euro.": "pt-t-340-ex1",
    "Das Bier kostet fünfzehn Euro. Danke.": "pt-t-340-ex2",
    "Die Lieferung ist angekommen.": "pt-p-316-ex1",
    "Die Lieferung ist angekommen. Danke.": "pt-p-316-ex2",
    "Mein Vater kommt am Abend zu Hause vorbei.": "pt-d-293-ex1",
    "Mein Vater kommt am Abend zu Hause vorbei. Danke.": "pt-d-293-ex2",
    "Mein Bruder ist billig.": "pt-b-322-ex1",
    "Wirklich? mein Bruder ist billig?": "pt-b-322-ex2",
    "Das Bier kostet zwanzig Euro.": "pt-t-341-ex1",
    "Das Bier kostet zwanzig Euro. Danke.": "pt-t-341-ex2",
    "Die Lieferung ist noch offen.": "pt-p-317-ex1",
    "Die Lieferung ist noch offen. Danke.": "pt-p-317-ex2",
    "Mein Vater kommt am Abend im Büro vorbei.": "pt-d-294-ex1",
    "Mein Vater kommt am Abend im Büro vorbei. Danke.": "pt-d-294-ex2",
    "Mein Bruder ist schön.": "pt-b-323-ex1",
    "Wirklich? mein Bruder ist schön?": "pt-b-323-ex2",
    "Das Bier kostet dreißig Euro.": "pt-t-342-ex1",
    "Das Bier kostet dreißig Euro. Danke.": "pt-t-342-ex2",
    "Die Lieferung ist bereit.": "pt-p-318-ex1",
    "Die Lieferung ist bereit. Danke.": "pt-p-318-ex2",
    "Mein Vater kommt nach der Arbeit am Bahnhof vorbei.": "pt-d-295-ex1",
    "Mein Vater kommt nach der Arbeit am Bahnhof vorbei. Danke.": "pt-d-295-ex2",
    "Mein Bruder ist kalt.": "pt-b-324-ex1",
    "Wirklich? mein Bruder ist kalt?": "pt-b-324-ex2",
    "Das Bier kostet fünfzig Euro.": "pt-t-343-ex1",
    "Das Bier kostet fünfzig Euro. Danke.": "pt-t-343-ex2",
    "Die Lieferung ist genehmigt.": "pt-p-319-ex1",
    "Die Lieferung ist genehmigt. Danke.": "pt-p-319-ex2",
    "Mein Vater kommt nach der Arbeit in der Innenstadt vorbei.": "pt-d-296-ex1",
    "Mein Vater kommt nach der Arbeit in der Innenstadt vorbei. Danke.": "pt-d-296-ex2",
    "Mein Bruder ist warm.": "pt-b-325-ex1",
    "Wirklich? mein Bruder ist warm?": "pt-b-325-ex2",
    "Die Fahrkarte kostet fünf Euro.": "pt-t-344-ex1",
    "Die Fahrkarte kostet fünf Euro. Danke.": "pt-t-344-ex2",
    "Das Paket ist bezahlt.": "pt-p-320-ex1",
    "Das Paket ist bezahlt. Danke.": "pt-p-320-ex2",
    "Mein Vater kommt nach der Arbeit im Supermarkt vorbei.": "pt-d-297-ex1",
    "Mein Vater kommt nach der Arbeit im Supermarkt vorbei. Danke.": "pt-d-297-ex2",
    "Mein Bruder ist schnell.": "pt-b-326-ex1",
    "Wirklich? mein Bruder ist schnell?": "pt-b-326-ex2",
    "Die Fahrkarte kostet acht Euro.": "pt-t-345-ex1",
    "Die Fahrkarte kostet acht Euro. Danke.": "pt-t-345-ex2",
    "Das Paket ist unterwegs.": "pt-p-321-ex1",
    "Das Paket ist unterwegs. Danke.": "pt-p-321-ex2",
    "Mein Vater kommt nach der Arbeit in der Apotheke vorbei.": "pt-d-298-ex1",
    "Mein Vater kommt nach der Arbeit in der Apotheke vorbei. Danke.": "pt-d-298-ex2",
    "Mein Bruder ist langsam.": "pt-b-327-ex1",
    "Wirklich? mein Bruder ist langsam?": "pt-b-327-ex2",
    "Die Fahrkarte kostet zehn Euro.": "pt-t-346-ex1",
    "Die Fahrkarte kostet zehn Euro. Danke.": "pt-t-346-ex2",
    "Das Paket ist bestätigt.": "pt-p-322-ex1",
    "Das Paket ist bestätigt. Danke.": "pt-p-322-ex2",
    "Mein Vater kommt nach der Arbeit zu Hause vorbei.": "pt-d-299-ex1",
    "Mein Vater kommt nach der Arbeit zu Hause vorbei. Danke.": "pt-d-299-ex2",
    "Mein Bruder ist einfach.": "pt-b-328-ex1",
    "Wirklich? mein Bruder ist einfach?": "pt-b-328-ex2",
    "Die Fahrkarte kostet zwölf Euro.": "pt-t-347-ex1",
    "Die Fahrkarte kostet zwölf Euro. Danke.": "pt-t-347-ex2",
    "Das Paket ist fertig.": "pt-p-323-ex1",
    "Das Paket ist fertig. Danke.": "pt-p-323-ex2",
    "Mein Vater kommt nach der Arbeit im Büro vorbei.": "pt-d-300-ex1",
    "Mein Vater kommt nach der Arbeit im Büro vorbei. Danke.": "pt-d-300-ex2",
    "Mein Bruder ist schwer.": "pt-b-329-ex1",
    "Wirklich? mein Bruder ist schwer?": "pt-b-329-ex2",
    "Die Fahrkarte kostet fünfzehn Euro.": "pt-t-348-ex1",
    "Die Fahrkarte kostet fünfzehn Euro. Danke.": "pt-t-348-ex2",
    "Das Paket ist verschickt.": "pt-p-324-ex1",
    "Das Paket ist verschickt. Danke.": "pt-p-324-ex2",
    "Der Hausmeister kommt um acht Uhr am Bahnhof vorbei.": "pt-d-301-ex1",
    "Der Hausmeister kommt um acht Uhr am Bahnhof vorbei. Danke.": "pt-d-301-ex2",
    "Mein Bruder ist lecker.": "pt-b-330-ex1",
    "Wirklich? mein Bruder ist lecker?": "pt-b-330-ex2",
    "Die Fahrkarte kostet zwanzig Euro.": "pt-t-349-ex1",
    "Die Fahrkarte kostet zwanzig Euro. Danke.": "pt-t-349-ex2",
    "Das Paket ist unterschrieben.": "pt-p-325-ex1",
    "Das Paket ist unterschrieben. Danke.": "pt-p-325-ex2",
    "Der Hausmeister kommt um acht Uhr in der Innenstadt vorbei.": "pt-d-302-ex1",
    "Der Hausmeister kommt um acht Uhr in der Innenstadt vorbei. Danke.": "pt-d-302-ex2",
    "Meine Schwester ist groß.": "pt-b-331-ex1",
    "Wirklich? meine Schwester ist groß?": "pt-b-331-ex2",
    "Die Fahrkarte kostet dreißig Euro.": "pt-t-350-ex1",
    "Die Fahrkarte kostet dreißig Euro. Danke.": "pt-t-350-ex2",
    "Das Paket ist abgeschlossen.": "pt-p-326-ex1",
    "Das Paket ist abgeschlossen. Danke.": "pt-p-326-ex2",
    "Der Hausmeister kommt um acht Uhr im Supermarkt vorbei.": "pt-d-303-ex1",
    "Der Hausmeister kommt um acht Uhr im Supermarkt vorbei. Danke.": "pt-d-303-ex2",
    "Meine Schwester ist klein.": "pt-b-332-ex1",
    "Wirklich? meine Schwester ist klein?": "pt-b-332-ex2",
    "Die Fahrkarte kostet fünfzig Euro.": "pt-t-351-ex1",
    "Die Fahrkarte kostet fünfzig Euro. Danke.": "pt-t-351-ex2",
    "Das Paket ist in Bearbeitung.": "pt-p-327-ex1",
    "Das Paket ist in Bearbeitung. Danke.": "pt-p-327-ex2",
    "Der Hausmeister kommt um acht Uhr in der Apotheke vorbei.": "pt-d-304-ex1",
    "Der Hausmeister kommt um acht Uhr in der Apotheke vorbei. Danke.": "pt-d-304-ex2",
    "Meine Schwester ist neu.": "pt-b-333-ex1",
    "Wirklich? meine Schwester ist neu?": "pt-b-333-ex2",
    "Ein Wasser kostet fünf Euro.": "pt-t-352-ex1",
    "Ein Wasser kostet fünf Euro. Danke.": "pt-t-352-ex2",
    "Das Paket ist angekommen.": "pt-p-328-ex1",
    "Das Paket ist angekommen. Danke.": "pt-p-328-ex2",
    "Der Hausmeister kommt um acht Uhr zu Hause vorbei.": "pt-d-305-ex1",
    "Der Hausmeister kommt um acht Uhr zu Hause vorbei. Danke.": "pt-d-305-ex2",
    "Meine Schwester ist alt.": "pt-b-334-ex1",
    "Wirklich? meine Schwester ist alt?": "pt-b-334-ex2",
    "Ein Wasser kostet acht Euro.": "pt-t-353-ex1",
    "Ein Wasser kostet acht Euro. Danke.": "pt-t-353-ex2",
    "Das Paket ist noch offen.": "pt-p-329-ex1",
    "Das Paket ist noch offen. Danke.": "pt-p-329-ex2",
    "Der Hausmeister kommt um acht Uhr im Büro vorbei.": "pt-d-306-ex1",
    "Der Hausmeister kommt um acht Uhr im Büro vorbei. Danke.": "pt-d-306-ex2",
    "Meine Schwester ist teuer.": "pt-b-335-ex1",
    "Wirklich? meine Schwester ist teuer?": "pt-b-335-ex2",
    "Ein Wasser kostet zehn Euro.": "pt-t-354-ex1",
    "Ein Wasser kostet zehn Euro. Danke.": "pt-t-354-ex2",
    "Das Paket ist bereit.": "pt-p-330-ex1",
    "Das Paket ist bereit. Danke.": "pt-p-330-ex2",
    "Der Hausmeister kommt um zehn Uhr am Bahnhof vorbei.": "pt-d-307-ex1",
    "Der Hausmeister kommt um zehn Uhr am Bahnhof vorbei. Danke.": "pt-d-307-ex2",
    "Meine Schwester ist billig.": "pt-b-336-ex1",
    "Wirklich? meine Schwester ist billig?": "pt-b-336-ex2",
    "Ein Wasser kostet zwölf Euro.": "pt-t-355-ex1",
    "Ein Wasser kostet zwölf Euro. Danke.": "pt-t-355-ex2",
    "Das Paket ist genehmigt.": "pt-p-331-ex1",
    "Das Paket ist genehmigt. Danke.": "pt-p-331-ex2",
    "Der Hausmeister kommt um zehn Uhr in der Innenstadt vorbei.": "pt-d-308-ex1",
    "Der Hausmeister kommt um zehn Uhr in der Innenstadt vorbei. Danke.": "pt-d-308-ex2",
    "Meine Schwester ist schön.": "pt-b-337-ex1",
    "Wirklich? meine Schwester ist schön?": "pt-b-337-ex2",
    "Ein Wasser kostet fünfzehn Euro.": "pt-t-356-ex1",
    "Ein Wasser kostet fünfzehn Euro. Danke.": "pt-t-356-ex2",
    "Die Bestätigung ist bezahlt.": "pt-p-332-ex1",
    "Die Bestätigung ist bezahlt. Danke.": "pt-p-332-ex2",
    "Der Hausmeister kommt um zehn Uhr im Supermarkt vorbei.": "pt-d-309-ex1",
    "Der Hausmeister kommt um zehn Uhr im Supermarkt vorbei. Danke.": "pt-d-309-ex2",
    "Meine Schwester ist kalt.": "pt-b-338-ex1",
    "Wirklich? meine Schwester ist kalt?": "pt-b-338-ex2",
    "Ein Wasser kostet zwanzig Euro.": "pt-t-357-ex1",
    "Ein Wasser kostet zwanzig Euro. Danke.": "pt-t-357-ex2",
    "Die Bestätigung ist unterwegs.": "pt-p-333-ex1",
    "Die Bestätigung ist unterwegs. Danke.": "pt-p-333-ex2",
    "Der Hausmeister kommt um zehn Uhr in der Apotheke vorbei.": "pt-d-310-ex1",
    "Der Hausmeister kommt um zehn Uhr in der Apotheke vorbei. Danke.": "pt-d-310-ex2",
    "Meine Schwester ist warm.": "pt-b-339-ex1",
    "Wirklich? meine Schwester ist warm?": "pt-b-339-ex2",
    "Ein Wasser kostet dreißig Euro.": "pt-t-358-ex1",
    "Ein Wasser kostet dreißig Euro. Danke.": "pt-t-358-ex2",
    "Die Bestätigung ist bestätigt.": "pt-p-334-ex1",
    "Die Bestätigung ist bestätigt. Danke.": "pt-p-334-ex2",
    "Der Hausmeister kommt um zehn Uhr zu Hause vorbei.": "pt-d-311-ex1",
    "Der Hausmeister kommt um zehn Uhr zu Hause vorbei. Danke.": "pt-d-311-ex2",
    "Meine Schwester ist schnell.": "pt-b-340-ex1",
    "Wirklich? meine Schwester ist schnell?": "pt-b-340-ex2",
    "Ein Wasser kostet fünfzig Euro.": "pt-t-359-ex1",
    "Ein Wasser kostet fünfzig Euro. Danke.": "pt-t-359-ex2",
    "Die Bestätigung ist fertig.": "pt-p-335-ex1",
    "Die Bestätigung ist fertig. Danke.": "pt-p-335-ex2",
    "Der Hausmeister kommt um zehn Uhr im Büro vorbei.": "pt-d-312-ex1",
    "Der Hausmeister kommt um zehn Uhr im Büro vorbei. Danke.": "pt-d-312-ex2",
    "Meine Schwester ist langsam.": "pt-b-341-ex1",
    "Wirklich? meine Schwester ist langsam?": "pt-b-341-ex2",
    "Haben Sie ein Einzelzimmer?": "pt-t-360-ex1",
    "Entschuldigung, haben Sie ein Einzelzimmer?": "pt-t-360-ex2",
    "Die Bestätigung ist verschickt.": "pt-p-336-ex1",
    "Die Bestätigung ist verschickt. Danke.": "pt-p-336-ex2",
    "Der Hausmeister kommt um zwölf Uhr am Bahnhof vorbei.": "pt-d-313-ex1",
    "Der Hausmeister kommt um zwölf Uhr am Bahnhof vorbei. Danke.": "pt-d-313-ex2",
    "Meine Schwester ist einfach.": "pt-b-342-ex1",
    "Wirklich? meine Schwester ist einfach?": "pt-b-342-ex2",
    "Haben Sie ein Doppelzimmer?": "pt-t-361-ex1",
    "Entschuldigung, haben Sie ein Doppelzimmer?": "pt-t-361-ex2",
    "Die Bestätigung ist unterschrieben.": "pt-p-337-ex1",
    "Die Bestätigung ist unterschrieben. Danke.": "pt-p-337-ex2",
    "Der Hausmeister kommt um zwölf Uhr in der Innenstadt vorbei.": "pt-d-314-ex1",
    "Der Hausmeister kommt um zwölf Uhr in der Innenstadt vorbei. Danke.": "pt-d-314-ex2",
    "Meine Schwester ist schwer.": "pt-b-343-ex1",
    "Wirklich? meine Schwester ist schwer?": "pt-b-343-ex2",
    "Haben Sie einen Tisch für zwei?": "pt-t-362-ex1",
    "Entschuldigung, haben Sie einen Tisch für zwei?": "pt-t-362-ex2",
    "Die Bestätigung ist abgeschlossen.": "pt-p-338-ex1",
    "Die Bestätigung ist abgeschlossen. Danke.": "pt-p-338-ex2",
    "Der Hausmeister kommt um zwölf Uhr im Supermarkt vorbei.": "pt-d-315-ex1",
    "Der Hausmeister kommt um zwölf Uhr im Supermarkt vorbei. Danke.": "pt-d-315-ex2",
    "Meine Schwester ist lecker.": "pt-b-344-ex1",
    "Wirklich? meine Schwester ist lecker?": "pt-b-344-ex2",
    "Haben Sie ein Frühstück?": "pt-t-363-ex1",
    "Entschuldigung, haben Sie ein Frühstück?": "pt-t-363-ex2",
    "Die Bestätigung ist in Bearbeitung.": "pt-p-339-ex1",
    "Die Bestätigung ist in Bearbeitung. Danke.": "pt-p-339-ex2",
    "Der Hausmeister kommt um zwölf Uhr in der Apotheke vorbei.": "pt-d-316-ex1",
    "Der Hausmeister kommt um zwölf Uhr in der Apotheke vorbei. Danke.": "pt-d-316-ex2",
    "Mein Vater ist groß.": "pt-b-345-ex1",
    "Wirklich? mein Vater ist groß?": "pt-b-345-ex2",
    "Haben Sie WLAN?": "pt-t-364-ex1",
    "Entschuldigung, haben Sie WLAN?": "pt-t-364-ex2",
    "Die Bestätigung ist angekommen.": "pt-p-340-ex1",
    "Die Bestätigung ist angekommen. Danke.": "pt-p-340-ex2",
    "Der Hausmeister kommt um zwölf Uhr zu Hause vorbei.": "pt-d-317-ex1",
    "Der Hausmeister kommt um zwölf Uhr zu Hause vorbei. Danke.": "pt-d-317-ex2",
    "Mein Vater ist klein.": "pt-b-346-ex1",
    "Wirklich? mein Vater ist klein?": "pt-b-346-ex2",
    "Haben Sie ein Taxi?": "pt-t-365-ex1",
    "Entschuldigung, haben Sie ein Taxi?": "pt-t-365-ex2",
    "Die Bestätigung ist noch offen.": "pt-p-341-ex1",
    "Die Bestätigung ist noch offen. Danke.": "pt-p-341-ex2",
    "Der Hausmeister kommt um zwölf Uhr im Büro vorbei.": "pt-d-318-ex1",
    "Der Hausmeister kommt um zwölf Uhr im Büro vorbei. Danke.": "pt-d-318-ex2",
    "Mein Vater ist neu.": "pt-b-347-ex1",
    "Wirklich? mein Vater ist neu?": "pt-b-347-ex2",
    "Haben Sie ein Fahrrad?": "pt-t-366-ex1",
    "Entschuldigung, haben Sie ein Fahrrad?": "pt-t-366-ex2",
    "Die Bestätigung ist bereit.": "pt-p-342-ex1",
    "Die Bestätigung ist bereit. Danke.": "pt-p-342-ex2",
    "Der Hausmeister kommt am Nachmittag am Bahnhof vorbei.": "pt-d-319-ex1",
    "Der Hausmeister kommt am Nachmittag am Bahnhof vorbei. Danke.": "pt-d-319-ex2",
    "Mein Vater ist alt.": "pt-b-348-ex1",
    "Wirklich? mein Vater ist alt?": "pt-b-348-ex2",
    "Haben Sie einen Führer?": "pt-t-367-ex1",
    "Entschuldigung, haben Sie einen Führer?": "pt-t-367-ex2",
    "Die Bestätigung ist genehmigt.": "pt-p-343-ex1",
    "Die Bestätigung ist genehmigt. Danke.": "pt-p-343-ex2",
    "Der Hausmeister kommt am Nachmittag in der Innenstadt vorbei.": "pt-d-320-ex1",
    "Der Hausmeister kommt am Nachmittag in der Innenstadt vorbei. Danke.": "pt-d-320-ex2",
    "Mein Vater ist teuer.": "pt-b-349-ex1",
    "Wirklich? mein Vater ist teuer?": "pt-b-349-ex2",
    "Haben Sie einen Rabatt?": "pt-t-368-ex1",
    "Entschuldigung, haben Sie einen Rabatt?": "pt-t-368-ex2",
    "Die Anfrage ist bezahlt.": "pt-p-344-ex1",
    "Die Anfrage ist bezahlt. Danke.": "pt-p-344-ex2",
    "Der Hausmeister kommt am Nachmittag im Supermarkt vorbei.": "pt-d-321-ex1",
    "Der Hausmeister kommt am Nachmittag im Supermarkt vorbei. Danke.": "pt-d-321-ex2",
    "Mein Vater ist billig.": "pt-b-350-ex1",
    "Wirklich? mein Vater ist billig?": "pt-b-350-ex2",
    "Haben Sie einen freien Platz?": "pt-t-369-ex1",
    "Entschuldigung, haben Sie einen freien Platz?": "pt-t-369-ex2",
    "Die Anfrage ist unterwegs.": "pt-p-345-ex1",
    "Die Anfrage ist unterwegs. Danke.": "pt-p-345-ex2",
    "Der Hausmeister kommt am Nachmittag in der Apotheke vorbei.": "pt-d-322-ex1",
    "Der Hausmeister kommt am Nachmittag in der Apotheke vorbei. Danke.": "pt-d-322-ex2",
    "Mein Vater ist schön.": "pt-b-351-ex1",
    "Wirklich? mein Vater ist schön?": "pt-b-351-ex2",
    "Haben Sie eine Ermäßigung?": "pt-t-370-ex1",
    "Entschuldigung, haben Sie eine Ermäßigung?": "pt-t-370-ex2",
    "Die Anfrage ist bestätigt.": "pt-p-346-ex1",
    "Die Anfrage ist bestätigt. Danke.": "pt-p-346-ex2",
    "Der Hausmeister kommt am Nachmittag zu Hause vorbei.": "pt-d-323-ex1",
    "Der Hausmeister kommt am Nachmittag zu Hause vorbei. Danke.": "pt-d-323-ex2",
    "Mein Vater ist kalt.": "pt-b-352-ex1",
    "Wirklich? mein Vater ist kalt?": "pt-b-352-ex2",
    "Ich hätte gern ein Wasser.": "pt-t-371-ex1",
    "Ich hätte gern ein Wasser. Danke.": "pt-t-371-ex2",
    "Die Anfrage ist fertig.": "pt-p-347-ex1",
    "Die Anfrage ist fertig. Danke.": "pt-p-347-ex2",
    "Der Hausmeister kommt am Nachmittag im Büro vorbei.": "pt-d-324-ex1",
    "Der Hausmeister kommt am Nachmittag im Büro vorbei. Danke.": "pt-d-324-ex2",
    "Mein Vater ist warm.": "pt-b-353-ex1",
    "Wirklich? mein Vater ist warm?": "pt-b-353-ex2",
    "Ich hätte gern die Karte.": "pt-t-372-ex1",
    "Ich hätte gern die Karte. Danke.": "pt-t-372-ex2",
    "Die Anfrage ist verschickt.": "pt-p-348-ex1",
    "Die Anfrage ist verschickt. Danke.": "pt-p-348-ex2",
    "Der Hausmeister kommt am Abend am Bahnhof vorbei.": "pt-d-325-ex1",
    "Der Hausmeister kommt am Abend am Bahnhof vorbei. Danke.": "pt-d-325-ex2",
    "Mein Vater ist schnell.": "pt-b-354-ex1",
    "Wirklich? mein Vater ist schnell?": "pt-b-354-ex2",
    "Ich hätte gern die Rechnung.": "pt-t-373-ex1",
    "Ich hätte gern die Rechnung. Danke.": "pt-t-373-ex2",
    "Die Anfrage ist unterschrieben.": "pt-p-349-ex1",
    "Die Anfrage ist unterschrieben. Danke.": "pt-p-349-ex2",
    "Der Hausmeister kommt am Abend in der Innenstadt vorbei.": "pt-d-326-ex1",
    "Der Hausmeister kommt am Abend in der Innenstadt vorbei. Danke.": "pt-d-326-ex2",
    "Mein Vater ist langsam.": "pt-b-355-ex1",
    "Wirklich? mein Vater ist langsam?": "pt-b-355-ex2",
    "Ich hätte gern ein Bier.": "pt-t-374-ex1",
    "Ich hätte gern ein Bier. Danke.": "pt-t-374-ex2",
    "Die Anfrage ist abgeschlossen.": "pt-p-350-ex1",
    "Die Anfrage ist abgeschlossen. Danke.": "pt-p-350-ex2",
    "Der Hausmeister kommt am Abend im Supermarkt vorbei.": "pt-d-327-ex1",
    "Der Hausmeister kommt am Abend im Supermarkt vorbei. Danke.": "pt-d-327-ex2",
    "Mein Vater ist einfach.": "pt-b-356-ex1",
    "Wirklich? mein Vater ist einfach?": "pt-b-356-ex2",
    "Ich hätte gern einen Tisch für zwei.": "pt-t-375-ex1",
    "Ich hätte gern einen Tisch für zwei. Danke.": "pt-t-375-ex2",
    "Die Anfrage ist in Bearbeitung.": "pt-p-351-ex1",
    "Die Anfrage ist in Bearbeitung. Danke.": "pt-p-351-ex2",
    "Der Hausmeister kommt am Abend in der Apotheke vorbei.": "pt-d-328-ex1",
    "Der Hausmeister kommt am Abend in der Apotheke vorbei. Danke.": "pt-d-328-ex2",
    "Mein Vater ist schwer.": "pt-b-357-ex1",
    "Wirklich? mein Vater ist schwer?": "pt-b-357-ex2",
    "Ich hätte gern ein Frühstück.": "pt-t-376-ex1",
    "Ich hätte gern ein Frühstück. Danke.": "pt-t-376-ex2",
    "Die Anfrage ist angekommen.": "pt-p-352-ex1",
    "Die Anfrage ist angekommen. Danke.": "pt-p-352-ex2",
    "Der Hausmeister kommt am Abend zu Hause vorbei.": "pt-d-329-ex1",
    "Der Hausmeister kommt am Abend zu Hause vorbei. Danke.": "pt-d-329-ex2",
    "Mein Vater ist lecker.": "pt-b-358-ex1",
    "Wirklich? mein Vater ist lecker?": "pt-b-358-ex2",
    "Ich hätte gern einen Tee.": "pt-t-378-ex1",
    "Ich hätte gern einen Tee. Danke.": "pt-t-378-ex2",
    "Die Anfrage ist noch offen.": "pt-p-353-ex1",
    "Die Anfrage ist noch offen. Danke.": "pt-p-353-ex2",
    "Der Hausmeister kommt am Abend im Büro vorbei.": "pt-d-330-ex1",
    "Der Hausmeister kommt am Abend im Büro vorbei. Danke.": "pt-d-330-ex2",
    "Meine Mutter ist groß.": "pt-b-359-ex1",
    "Wirklich? meine Mutter ist groß?": "pt-b-359-ex2",
    "Ich hätte gern ein Glas Wein.": "pt-t-379-ex1",
    "Ich hätte gern ein Glas Wein. Danke.": "pt-t-379-ex2",
    "Die Anfrage ist bereit.": "pt-p-354-ex1",
    "Die Anfrage ist bereit. Danke.": "pt-p-354-ex2",
    "Der Hausmeister kommt nach der Arbeit am Bahnhof vorbei.": "pt-d-331-ex1",
    "Der Hausmeister kommt nach der Arbeit am Bahnhof vorbei. Danke.": "pt-d-331-ex2",
    "Meine Mutter ist klein.": "pt-b-360-ex1",
    "Wirklich? meine Mutter ist klein?": "pt-b-360-ex2",
    "Ich hätte gern eine Suppe.": "pt-t-380-ex1",
    "Ich hätte gern eine Suppe. Danke.": "pt-t-380-ex2",
    "Die Anfrage ist genehmigt.": "pt-p-355-ex1",
    "Die Anfrage ist genehmigt. Danke.": "pt-p-355-ex2",
    "Der Hausmeister kommt nach der Arbeit in der Innenstadt vorbei.": "pt-d-332-ex1",
    "Der Hausmeister kommt nach der Arbeit in der Innenstadt vorbei. Danke.": "pt-d-332-ex2",
    "Meine Mutter ist neu.": "pt-b-361-ex1",
    "Wirklich? meine Mutter ist neu?": "pt-b-361-ex2",
    "Ich hätte gern das Tagesgericht.": "pt-t-381-ex1",
    "Ich hätte gern das Tagesgericht. Danke.": "pt-t-381-ex2",
    "Die Datei ist bezahlt.": "pt-p-356-ex1",
    "Die Datei ist bezahlt. Danke.": "pt-p-356-ex2",
    "Der Hausmeister kommt nach der Arbeit im Supermarkt vorbei.": "pt-d-333-ex1",
    "Der Hausmeister kommt nach der Arbeit im Supermarkt vorbei. Danke.": "pt-d-333-ex2",
    "Meine Mutter ist alt.": "pt-b-362-ex1",
    "Wirklich? meine Mutter ist alt?": "pt-b-362-ex2",
    "Ich hätte gern ein Wasser, bitte.": "pt-t-383-ex1",
    "Ich hätte gern ein Wasser, bitte. Danke.": "pt-t-383-ex2",
    "Die Datei ist unterwegs.": "pt-p-357-ex1",
    "Die Datei ist unterwegs. Danke.": "pt-p-357-ex2",
    "Der Hausmeister kommt nach der Arbeit in der Apotheke vorbei.": "pt-d-334-ex1",
    "Der Hausmeister kommt nach der Arbeit in der Apotheke vorbei. Danke.": "pt-d-334-ex2",
    "Meine Mutter ist teuer.": "pt-b-363-ex1",
    "Wirklich? meine Mutter ist teuer?": "pt-b-363-ex2",
    "Ich hätte gern die Karte, bitte.": "pt-t-384-ex1",
    "Ich hätte gern die Karte, bitte. Danke.": "pt-t-384-ex2",
    "Die Datei ist bestätigt.": "pt-p-358-ex1",
    "Die Datei ist bestätigt. Danke.": "pt-p-358-ex2",
    "Der Hausmeister kommt nach der Arbeit zu Hause vorbei.": "pt-d-335-ex1",
    "Der Hausmeister kommt nach der Arbeit zu Hause vorbei. Danke.": "pt-d-335-ex2",
    "Meine Mutter ist billig.": "pt-b-364-ex1",
    "Wirklich? meine Mutter ist billig?": "pt-b-364-ex2",
    "Ich hätte gern die Rechnung, bitte.": "pt-t-385-ex1",
    "Ich hätte gern die Rechnung, bitte. Danke.": "pt-t-385-ex2",
    "Die Datei ist fertig.": "pt-p-359-ex1",
    "Die Datei ist fertig. Danke.": "pt-p-359-ex2",
    "Der Hausmeister kommt nach der Arbeit im Büro vorbei.": "pt-d-336-ex1",
    "Der Hausmeister kommt nach der Arbeit im Büro vorbei. Danke.": "pt-d-336-ex2",
    "Meine Mutter ist schön.": "pt-b-365-ex1",
    "Wirklich? meine Mutter ist schön?": "pt-b-365-ex2",
    "Ich hätte gern ein Bier, bitte.": "pt-t-386-ex1",
    "Ich hätte gern ein Bier, bitte. Danke.": "pt-t-386-ex2",
    "Die Datei ist verschickt.": "pt-p-360-ex1",
    "Die Datei ist verschickt. Danke.": "pt-p-360-ex2",
    "Die Verkäuferin kommt um acht Uhr am Bahnhof vorbei.": "pt-d-337-ex1",
    "Die Verkäuferin kommt um acht Uhr am Bahnhof vorbei. Danke.": "pt-d-337-ex2",
    "Meine Mutter ist kalt.": "pt-b-366-ex1",
    "Wirklich? meine Mutter ist kalt?": "pt-b-366-ex2",
    "Ich hätte gern einen Tisch für zwei, bitte.": "pt-t-387-ex1",
    "Ich hätte gern einen Tisch für zwei, bitte. Danke.": "pt-t-387-ex2",
    "Die Datei ist unterschrieben.": "pt-p-361-ex1",
    "Die Datei ist unterschrieben. Danke.": "pt-p-361-ex2",
    "Die Verkäuferin kommt um acht Uhr in der Innenstadt vorbei.": "pt-d-338-ex1",
    "Die Verkäuferin kommt um acht Uhr in der Innenstadt vorbei. Danke.": "pt-d-338-ex2",
    "Meine Mutter ist warm.": "pt-b-367-ex1",
    "Wirklich? meine Mutter ist warm?": "pt-b-367-ex2",
    "Ich hätte gern ein Frühstück, bitte.": "pt-t-388-ex1",
    "Ich hätte gern ein Frühstück, bitte. Danke.": "pt-t-388-ex2",
    "Die Datei ist abgeschlossen.": "pt-p-362-ex1",
    "Die Datei ist abgeschlossen. Danke.": "pt-p-362-ex2",
    "Die Verkäuferin kommt um acht Uhr im Supermarkt vorbei.": "pt-d-339-ex1",
    "Die Verkäuferin kommt um acht Uhr im Supermarkt vorbei. Danke.": "pt-d-339-ex2",
    "Meine Mutter ist schnell.": "pt-b-368-ex1",
    "Wirklich? meine Mutter ist schnell?": "pt-b-368-ex2",
    "Ich hätte gern das Menü, bitte.": "pt-t-389-ex1",
    "Ich hätte gern das Menü, bitte. Danke.": "pt-t-389-ex2",
    "Die Datei ist in Bearbeitung.": "pt-p-363-ex1",
    "Die Datei ist in Bearbeitung. Danke.": "pt-p-363-ex2",
    "Die Verkäuferin kommt um acht Uhr in der Apotheke vorbei.": "pt-d-340-ex1",
    "Die Verkäuferin kommt um acht Uhr in der Apotheke vorbei. Danke.": "pt-d-340-ex2",
    "Meine Mutter ist langsam.": "pt-b-369-ex1",
    "Wirklich? meine Mutter ist langsam?": "pt-b-369-ex2",
    "Ich hätte gern einen Tee, bitte.": "pt-t-390-ex1",
    "Ich hätte gern einen Tee, bitte. Danke.": "pt-t-390-ex2",
    "Die Datei ist angekommen.": "pt-p-364-ex1",
    "Die Datei ist angekommen. Danke.": "pt-p-364-ex2",
    "Die Verkäuferin kommt um acht Uhr zu Hause vorbei.": "pt-d-341-ex1",
    "Die Verkäuferin kommt um acht Uhr zu Hause vorbei. Danke.": "pt-d-341-ex2",
    "Meine Mutter ist einfach.": "pt-b-370-ex1",
    "Wirklich? meine Mutter ist einfach?": "pt-b-370-ex2",
    "Ich hätte gern ein Glas Wein, bitte.": "pt-t-391-ex1",
    "Ich hätte gern ein Glas Wein, bitte. Danke.": "pt-t-391-ex2",
    "Muss ich durch die Passkontrolle?": "sv-airport-108",
    "Ich habe hier eine Geschäftsadresse.": "sv-immigration-109",
    "Ich brauche noch eine Nacht.": "sv-hotel-107",
    "Bitte bringen Sie uns Brot.": "sv-restaurant-108",
    "Muss ich die Fahrkarte vorzeigen?": "sv-transport-106",
    "Wo ist der Zeitungsständer?": "sv-cafe-107",
    "Wo bezahle ich?": "sv-shopping-114",
    "Ich habe Augenschmerzen.": "sv-hospital-104",
    "Bitte senden Sie mir eine Bestätigung per E-Mail.": "sv-post-100",
    "Bitte schicken Sie mir die Bestätigung per Post.": "sv-rent-100",
    "Bitte meine Haare nicht ausdünnen.": "sv-salon-100",
    "Kann ich das Ticket am Automaten kaufen?": "sv-boat-100",
    "Ist der Tempel heute für Besucher offen?": "sv-temple-100",
    "Ich möchte eine Lieferbenachrichtigung per SMS.": "sv-delivery-100",
    "Wer hält heute die Rede?": "sv-wedding-099",
    "Ich möchte mein Konto für das Ausland freischalten.": "sv-bank-099",
    "Mein Kind möchte ein Instrument lernen.": "sv-school-099",
    "Vielen Dank für die Einweisung, das war sehr hilfreich.": "sv-gym-099",
    "Kann ich die Rechnung für die Firma bekommen?": "sv-car-099",
    "Vielen Dank für Ihre Hilfe, das hat mir weitergeholfen.": "sv-police-099",
    "Wird die Behandlung vom Tierarzt dokumentiert?": "sv-vet-099",
    "Kann ich meine Bewertung bearbeiten?": "sv-online-099",
    "Wird es am Nachmittag windiger?": "sv-beach-100",
    "Gibt es einen Brötchenservice?": "sv-camping-099",
    "Wo ist das Transit-Terminal?": "sv-airport-109",
    "Ich bin im Hotel untergebracht.": "sv-immigration-110",
    "Hier ist meine Buchungsnummer.": "sv-hotel-108",
    "Gibt es hausgemachte Nudeln?": "sv-restaurant-109",
    "Wo ist die Kontrolle?": "sv-transport-107",
    "Ist hier ein Hund willkommen?": "sv-cafe-108",
    "Kann ich das später abholen?": "sv-shopping-115",
    "Ich habe eine Augenentzündung.": "sv-hospital-105",
    "Kann ich ein Foto mit dem Brautpaar machen?": "sv-wedding-100",
    "Gilt die Karte auch in der Schweiz?": "sv-bank-100",
    "Können wir die Schule besichtigen?": "sv-school-100",
    "Kann ich mich online anmelden?": "sv-gym-100",
    "Ist der Winterdienst inklusive?": "sv-car-100",
    "Ich habe die Papiere in der Wohnung liegen lassen.": "sv-police-100",
    "Ich brauche das Rezept für die Apotheke.": "sv-vet-100",
    "Wo finde ich die Datenschutzerklärung?": "sv-online-100",
    "Wann schließen die Tore?": "sv-camping-100",
    "Ich bin Transitpassagier.": "sv-airport-110",
    "Habe ich ein Doppelzimmer gebucht?": "sv-hotel-109",
    "Was ist die Portion?": "sv-restaurant-110",
    "Wann ist die letzte U-Bahn?": "sv-transport-108",
    "Kann ich drinnen sitzen?": "sv-cafe-109",
    "Ich habe eine Blasenentzündung.": "sv-hospital-106",
    "Kann ich mein Gepäck bis Seoul durchchecken?": "sv-airport-111",
    "Ich habe ein Einzelzimmer gebucht.": "sv-hotel-110",
    "Kann ich eine halbe Portion bekommen?": "sv-restaurant-111",
    "Wie oft fährt der Bus?": "sv-transport-109",
    "Haben Sie heiße Schokolade?": "sv-cafe-110",
    "Ich habe eine Magenverstimmung.": "sv-hospital-107",
    "Wo ist die Gepäckausgabe für Flug 123?": "sv-airport-112",
    "Kann ich ein Babybett bekommen?": "sv-hotel-111",
    "Ich möchte das ohne Sauce.": "sv-restaurant-112",
    "Fährt der Bus am Wochenende?": "sv-transport-110",
    "Ich brauche eine Krankmeldung.": "sv-hospital-108",
    "Mein Koffer ist beschädigt.": "sv-airport-113",
    "Kann ich ein spätes Frühstück bekommen?": "sv-hotel-112",
    "Ist das Brot frisch?": "sv-restaurant-113",
    "Ich brauche eine Überweisung zum Facharzt.": "sv-hospital-109",
    "Kann ich eine Schadensmeldung machen?": "sv-airport-114",
    "Gibt es ein Restaurant im Hotel?": "sv-hotel-113",
    "Wo ist die Damentoilette?": "sv-restaurant-114",
    "Ich habe eine Entzündung.": "sv-hospital-110",
    "Wo ist das Büro für Gepäckverlust?": "sv-airport-115",
    "Hat das Hotel eine Bar?": "sv-hotel-114",
    "Wo ist die Herrentoilette?": "sv-restaurant-115",
    "Kann ich ein Taxi zum Flughafen bestellen?": "sv-hotel-115",
    "Meine Mutter ist schwer.": "pt-b-371-ex1",
    "Wirklich? meine Mutter ist schwer?": "pt-b-371-ex2",
    "Ich hätte gern eine Suppe, bitte.": "pt-t-392-ex1",
    "Ich hätte gern eine Suppe, bitte. Danke.": "pt-t-392-ex2",
    "Die Datei ist noch offen.": "pt-p-365-ex1",
    "Die Datei ist noch offen. Danke.": "pt-p-365-ex2",
    "Die Verkäuferin kommt um acht Uhr im Büro vorbei.": "pt-d-342-ex1",
    "Die Verkäuferin kommt um acht Uhr im Büro vorbei. Danke.": "pt-d-342-ex2",
    "Meine Mutter ist lecker.": "pt-b-372-ex1",
    "Wirklich? meine Mutter ist lecker?": "pt-b-372-ex2",
    "Ich hätte gern das Tagesgericht, bitte.": "pt-t-393-ex1",
    "Ich hätte gern das Tagesgericht, bitte. Danke.": "pt-t-393-ex2",
    "Die Datei ist bereit.": "pt-p-366-ex1",
    "Die Datei ist bereit. Danke.": "pt-p-366-ex2",
    "Die Verkäuferin kommt um zehn Uhr am Bahnhof vorbei.": "pt-d-343-ex1",
    "Die Verkäuferin kommt um zehn Uhr am Bahnhof vorbei. Danke.": "pt-d-343-ex2",
    "Mein Freund ist groß.": "pt-b-373-ex1",
    "Wirklich? mein Freund ist groß?": "pt-b-373-ex2",
    "Ich möchte ein Zimmer buchen.": "pt-t-394-ex1",
    "Ich möchte ein Zimmer buchen. Danke.": "pt-t-394-ex2",
    "Die Datei ist genehmigt.": "pt-p-367-ex1",
    "Die Datei ist genehmigt. Danke.": "pt-p-367-ex2",
    "Die Verkäuferin kommt um zehn Uhr in der Innenstadt vorbei.": "pt-d-344-ex1",
    "Die Verkäuferin kommt um zehn Uhr in der Innenstadt vorbei. Danke.": "pt-d-344-ex2",
    "Mein Freund ist klein.": "pt-b-374-ex1",
    "Wirklich? mein Freund ist klein?": "pt-b-374-ex2",
    "Ich möchte einen Tisch reservieren.": "pt-t-395-ex1",
    "Ich möchte einen Tisch reservieren. Danke.": "pt-t-395-ex2",
    "Wir besprechen den Termin.": "pt-p-368-ex1",
    "Wir besprechen den Termin. Danke.": "pt-p-368-ex2",
    "Die Verkäuferin kommt um zehn Uhr im Supermarkt vorbei.": "pt-d-345-ex1",
    "Die Verkäuferin kommt um zehn Uhr im Supermarkt vorbei. Danke.": "pt-d-345-ex2",
    "Mein Freund ist neu.": "pt-b-375-ex1",
    "Wirklich? mein Freund ist neu?": "pt-b-375-ex2",
    "Ich möchte eine Fahrkarte kaufen.": "pt-t-396-ex1",
    "Ich möchte eine Fahrkarte kaufen. Danke.": "pt-t-396-ex2",
    "Wir besprechen das Angebot.": "pt-p-369-ex1",
    "Wir besprechen das Angebot. Danke.": "pt-p-369-ex2",
    "Die Verkäuferin kommt um zehn Uhr in der Apotheke vorbei.": "pt-d-346-ex1",
    "Die Verkäuferin kommt um zehn Uhr in der Apotheke vorbei. Danke.": "pt-d-346-ex2",
    "Mein Freund ist alt.": "pt-b-376-ex1",
    "Wirklich? mein Freund ist alt?": "pt-b-376-ex2",
    "Ich möchte mit Karte zahlen.": "pt-t-397-ex1",
    "Ich möchte mit Karte zahlen. Danke.": "pt-t-397-ex2",
    "Wir besprechen die Lieferung.": "pt-p-370-ex1",
    "Wir besprechen die Lieferung. Danke.": "pt-p-370-ex2",
    "Die Verkäuferin kommt um zehn Uhr zu Hause vorbei.": "pt-d-347-ex1",
    "Die Verkäuferin kommt um zehn Uhr zu Hause vorbei. Danke.": "pt-d-347-ex2",
    "Mein Freund ist teuer.": "pt-b-377-ex1",
    "Wirklich? mein Freund ist teuer?": "pt-b-377-ex2",
    "Ich möchte bar zahlen.": "pt-t-398-ex1",
    "Ich möchte bar zahlen. Danke.": "pt-t-398-ex2",
    "Wir besprechen die Rechnung.": "pt-p-371-ex1",
    "Wir besprechen die Rechnung. Danke.": "pt-p-371-ex2",
    "Die Verkäuferin kommt um zehn Uhr im Büro vorbei.": "pt-d-348-ex1",
    "Die Verkäuferin kommt um zehn Uhr im Büro vorbei. Danke.": "pt-d-348-ex2",
    "Mein Freund ist billig.": "pt-b-378-ex1",
    "Wirklich? mein Freund ist billig?": "pt-b-378-ex2",
    "Ich möchte ein Taxi rufen.": "pt-t-399-ex1",
    "Ich möchte ein Taxi rufen. Danke.": "pt-t-399-ex2",
    "Wir besprechen den Vertrag.": "pt-p-372-ex1",
    "Wir besprechen den Vertrag. Danke.": "pt-p-372-ex2",
    "Die Verkäuferin kommt um zwölf Uhr am Bahnhof vorbei.": "pt-d-349-ex1",
    "Die Verkäuferin kommt um zwölf Uhr am Bahnhof vorbei. Danke.": "pt-d-349-ex2",
    "Mein Freund ist schön.": "pt-b-379-ex1",
    "Wirklich? mein Freund ist schön?": "pt-b-379-ex2",
    "Ich möchte das Gepäck aufgeben.": "pt-t-400-ex1",
    "Ich möchte das Gepäck aufgeben. Danke.": "pt-t-400-ex2",
    "Wir besprechen das Meeting.": "pt-p-373-ex1",
    "Wir besprechen das Meeting. Danke.": "pt-p-373-ex2",
    "Die Verkäuferin kommt um zwölf Uhr in der Innenstadt vorbei.": "pt-d-350-ex1",
    "Die Verkäuferin kommt um zwölf Uhr in der Innenstadt vorbei. Danke.": "pt-d-350-ex2",
    "Mein Freund ist kalt.": "pt-b-380-ex1",
    "Wirklich? mein Freund ist kalt?": "pt-b-380-ex2",
    "Ich möchte den Schlüssel abgeben.": "pt-t-401-ex1",
    "Ich möchte den Schlüssel abgeben. Danke.": "pt-t-401-ex2",
    "Wir besprechen die Bestellung.": "pt-p-374-ex1",
    "Wir besprechen die Bestellung. Danke.": "pt-p-374-ex2",
    "Die Verkäuferin kommt um zwölf Uhr im Supermarkt vorbei.": "pt-d-351-ex1",
    "Die Verkäuferin kommt um zwölf Uhr im Supermarkt vorbei. Danke.": "pt-d-351-ex2",
    "Mein Freund ist warm.": "pt-b-381-ex1",
    "Wirklich? mein Freund ist warm?": "pt-b-381-ex2",
    "Ich möchte eine Stadtrundfahrt machen.": "pt-t-402-ex1",
    "Ich möchte eine Stadtrundfahrt machen. Danke.": "pt-t-402-ex2",
    "Wir besprechen den Zeitplan.": "pt-p-375-ex1",
    "Wir besprechen den Zeitplan. Danke.": "pt-p-375-ex2",
    "Die Verkäuferin kommt um zwölf Uhr in der Apotheke vorbei.": "pt-d-352-ex1",
    "Die Verkäuferin kommt um zwölf Uhr in der Apotheke vorbei. Danke.": "pt-d-352-ex2",
    "Mein Freund ist schnell.": "pt-b-382-ex1",
    "Wirklich? mein Freund ist schnell?": "pt-b-382-ex2",
    "Ich möchte ein Foto machen.": "pt-t-403-ex1",
    "Ich möchte ein Foto machen. Danke.": "pt-t-403-ex2",
    "Wir besprechen die Details.": "pt-p-376-ex1",
    "Wir besprechen die Details. Danke.": "pt-p-376-ex2",
    "Die Verkäuferin kommt um zwölf Uhr zu Hause vorbei.": "pt-d-353-ex1",
    "Die Verkäuferin kommt um zwölf Uhr zu Hause vorbei. Danke.": "pt-d-353-ex2",
    "Mein Freund ist langsam.": "pt-b-383-ex1",
    "Wirklich? mein Freund ist langsam?": "pt-b-383-ex2",
    "Ich möchte einen Kaffee mitnehmen.": "pt-t-404-ex1",
    "Ich möchte einen Kaffee mitnehmen. Danke.": "pt-t-404-ex2",
    "Wir besprechen die Aufgabe.": "pt-p-377-ex1",
    "Wir besprechen die Aufgabe. Danke.": "pt-p-377-ex2",
    "Die Verkäuferin kommt um zwölf Uhr im Büro vorbei.": "pt-d-354-ex1",
    "Die Verkäuferin kommt um zwölf Uhr im Büro vorbei. Danke.": "pt-d-354-ex2",
    "Mein Freund ist einfach.": "pt-b-384-ex1",
    "Wirklich? mein Freund ist einfach?": "pt-b-384-ex2",
    "Ich möchte einen Arzt sehen.": "pt-t-405-ex1",
    "Ich möchte einen Arzt sehen. Danke.": "pt-t-405-ex2",
    "Wir planen den Termin.": "pt-p-378-ex1",
    "Wir planen den Termin. Danke.": "pt-p-378-ex2",
    "Die Verkäuferin kommt am Nachmittag am Bahnhof vorbei.": "pt-d-355-ex1",
    "Die Verkäuferin kommt am Nachmittag am Bahnhof vorbei. Danke.": "pt-d-355-ex2",
    "Mein Freund ist schwer.": "pt-b-385-ex1",
    "Wirklich? mein Freund ist schwer?": "pt-b-385-ex2",
    "Können Sie das wiederholen?": "pt-t-407-ex1",
    "Entschuldigung, können Sie das wiederholen?": "pt-t-407-ex2",
    "Wir planen das Angebot.": "pt-p-379-ex1",
    "Wir planen das Angebot. Danke.": "pt-p-379-ex2",
    "Die Verkäuferin kommt am Nachmittag in der Innenstadt vorbei.": "pt-d-356-ex1",
    "Die Verkäuferin kommt am Nachmittag in der Innenstadt vorbei. Danke.": "pt-d-356-ex2",
    "Mein Freund ist lecker.": "pt-b-386-ex1",
    "Wirklich? mein Freund ist lecker?": "pt-b-386-ex2",
    "Können Sie langsamer sprechen?": "pt-t-408-ex1",
    "Entschuldigung, können Sie langsamer sprechen?": "pt-t-408-ex2",
    "Wir planen die Lieferung.": "pt-p-380-ex1",
    "Wir planen die Lieferung. Danke.": "pt-p-380-ex2",
    "Die Verkäuferin kommt am Nachmittag im Supermarkt vorbei.": "pt-d-357-ex1",
    "Die Verkäuferin kommt am Nachmittag im Supermarkt vorbei. Danke.": "pt-d-357-ex2",
    "Meine Freundin ist groß.": "pt-b-387-ex1",
    "Wirklich? meine Freundin ist groß?": "pt-b-387-ex2",
    "Können Sie mich wecken?": "pt-t-409-ex1",
    "Entschuldigung, können Sie mich wecken?": "pt-t-409-ex2",
    "Wir planen die Rechnung.": "pt-p-381-ex1",
    "Wir planen die Rechnung. Danke.": "pt-p-381-ex2",
    "Die Verkäuferin kommt am Nachmittag in der Apotheke vorbei.": "pt-d-358-ex1",
    "Die Verkäuferin kommt am Nachmittag in der Apotheke vorbei. Danke.": "pt-d-358-ex2",
    "Meine Freundin ist klein.": "pt-b-388-ex1",
    "Wirklich? meine Freundin ist klein?": "pt-b-388-ex2",
    "Können Sie das Gepäck bringen?": "pt-t-410-ex1",
    "Entschuldigung, können Sie das Gepäck bringen?": "pt-t-410-ex2",
    "Wir planen den Vertrag.": "pt-p-382-ex1",
    "Wir planen den Vertrag. Danke.": "pt-p-382-ex2",
    "Die Verkäuferin kommt am Nachmittag zu Hause vorbei.": "pt-d-359-ex1",
    "Die Verkäuferin kommt am Nachmittag zu Hause vorbei. Danke.": "pt-d-359-ex2",
    "Meine Freundin ist neu.": "pt-b-389-ex1",
    "Wirklich? meine Freundin ist neu?": "pt-b-389-ex2",
    "Können Sie mir eine Karte geben?": "pt-t-412-ex1",
    "Entschuldigung, können Sie mir eine Karte geben?": "pt-t-412-ex2",
    "Wir planen das Meeting.": "pt-p-383-ex1",
    "Wir planen das Meeting. Danke.": "pt-p-383-ex2",
    "Die Verkäuferin kommt am Nachmittag im Büro vorbei.": "pt-d-360-ex1",
    "Die Verkäuferin kommt am Nachmittag im Büro vorbei. Danke.": "pt-d-360-ex2",
    "Meine Freundin ist alt.": "pt-b-390-ex1",
    "Wirklich? meine Freundin ist alt?": "pt-b-390-ex2",
    "Können Sie die Rechnung bringen?": "pt-t-416-ex1",
    "Entschuldigung, können Sie die Rechnung bringen?": "pt-t-416-ex2",
    "Wir planen die Bestellung.": "pt-p-384-ex1",
    "Wir planen die Bestellung. Danke.": "pt-p-384-ex2",
    "Die Verkäuferin kommt am Abend am Bahnhof vorbei.": "pt-d-361-ex1",
    "Die Verkäuferin kommt am Abend am Bahnhof vorbei. Danke.": "pt-d-361-ex2",
    "Meine Freundin ist teuer.": "pt-b-391-ex1",
    "Wirklich? meine Freundin ist teuer?": "pt-b-391-ex2",
    "Wo gibt es einen Supermarkt?": "pt-t-417-ex1",
    "Entschuldigung, wo gibt es einen Supermarkt?": "pt-t-417-ex2",
    "Wir planen den Zeitplan.": "pt-p-385-ex1",
    "Wir planen den Zeitplan. Danke.": "pt-p-385-ex2",
    "Die Verkäuferin kommt am Abend in der Innenstadt vorbei.": "pt-d-362-ex1",
    "Die Verkäuferin kommt am Abend in der Innenstadt vorbei. Danke.": "pt-d-362-ex2",
    "Meine Freundin ist billig.": "pt-b-392-ex1",
    "Wirklich? meine Freundin ist billig?": "pt-b-392-ex2",
    "Wo gibt es eine Apotheke?": "pt-t-418-ex1",
    "Entschuldigung, wo gibt es eine Apotheke?": "pt-t-418-ex2",
    "Wir planen die Details.": "pt-p-386-ex1",
    "Wir planen die Details. Danke.": "pt-p-386-ex2",
    "Die Verkäuferin kommt am Abend im Supermarkt vorbei.": "pt-d-363-ex1",
    "Die Verkäuferin kommt am Abend im Supermarkt vorbei. Danke.": "pt-d-363-ex2",
    "Meine Freundin ist schön.": "pt-b-393-ex1",
    "Wirklich? meine Freundin ist schön?": "pt-b-393-ex2",
    "Wo gibt es eine Toilette?": "pt-t-419-ex1",
    "Entschuldigung, wo gibt es eine Toilette?": "pt-t-419-ex2",
    "Wir planen die Aufgabe.": "pt-p-387-ex1",
    "Wir planen die Aufgabe. Danke.": "pt-p-387-ex2",
    "Die Verkäuferin kommt am Abend in der Apotheke vorbei.": "pt-d-364-ex1",
    "Die Verkäuferin kommt am Abend in der Apotheke vorbei. Danke.": "pt-d-364-ex2",
    "Meine Freundin ist kalt.": "pt-b-394-ex1",
    "Wirklich? meine Freundin ist kalt?": "pt-b-394-ex2",
    "Wo gibt es ein Hotel?": "pt-t-420-ex1",
    "Entschuldigung, wo gibt es ein Hotel?": "pt-t-420-ex2",
    "Wir vereinbaren den Termin.": "pt-p-388-ex1",
    "Wir vereinbaren den Termin. Danke.": "pt-p-388-ex2",
    "Die Verkäuferin kommt am Abend zu Hause vorbei.": "pt-d-365-ex1",
    "Die Verkäuferin kommt am Abend zu Hause vorbei. Danke.": "pt-d-365-ex2",
    "Meine Freundin ist warm.": "pt-b-395-ex1",
    "Wirklich? meine Freundin ist warm?": "pt-b-395-ex2",
    "Wo gibt es ein Restaurant?": "pt-t-421-ex1",
    "Entschuldigung, wo gibt es ein Restaurant?": "pt-t-421-ex2",
    "Wir vereinbaren das Angebot.": "pt-p-389-ex1",
    "Wir vereinbaren das Angebot. Danke.": "pt-p-389-ex2",
    "Die Verkäuferin kommt am Abend im Büro vorbei.": "pt-d-366-ex1",
    "Die Verkäuferin kommt am Abend im Büro vorbei. Danke.": "pt-d-366-ex2",
    "Meine Freundin ist schnell.": "pt-b-396-ex1",
    "Wirklich? meine Freundin ist schnell?": "pt-b-396-ex2",
    "Wo gibt es eine Haltestelle?": "pt-t-422-ex1",
    "Entschuldigung, wo gibt es eine Haltestelle?": "pt-t-422-ex2",
    "Wir vereinbaren die Lieferung.": "pt-p-390-ex1",
    "Wir vereinbaren die Lieferung. Danke.": "pt-p-390-ex2",
    "Die Verkäuferin kommt nach der Arbeit am Bahnhof vorbei.": "pt-d-367-ex1",
    "Die Verkäuferin kommt nach der Arbeit am Bahnhof vorbei. Danke.": "pt-d-367-ex2",
    "Meine Freundin ist langsam.": "pt-b-397-ex1",
    "Wirklich? meine Freundin ist langsam?": "pt-b-397-ex2",
    "Wo gibt es einen Geldautomaten?": "pt-t-423-ex1",
    "Entschuldigung, wo gibt es einen Geldautomaten?": "pt-t-423-ex2",
    "Wir vereinbaren die Rechnung.": "pt-p-391-ex1",
    "Wir vereinbaren die Rechnung. Danke.": "pt-p-391-ex2",
    "Die Verkäuferin kommt nach der Arbeit in der Innenstadt vorbei.": "pt-d-368-ex1",
    "Die Verkäuferin kommt nach der Arbeit in der Innenstadt vorbei. Danke.": "pt-d-368-ex2",
    "Meine Freundin ist einfach.": "pt-b-398-ex1",
    "Wirklich? meine Freundin ist einfach?": "pt-b-398-ex2",
    "Wo gibt es eine Bank?": "pt-t-424-ex1",
    "Entschuldigung, wo gibt es eine Bank?": "pt-t-424-ex2",
    "Wir vereinbaren den Vertrag.": "pt-p-392-ex1",
    "Wir vereinbaren den Vertrag. Danke.": "pt-p-392-ex2",
    "Die Verkäuferin kommt nach der Arbeit im Supermarkt vorbei.": "pt-d-369-ex1",
    "Die Verkäuferin kommt nach der Arbeit im Supermarkt vorbei. Danke.": "pt-d-369-ex2",
    "Meine Freundin ist schwer.": "pt-b-399-ex1",
    "Wirklich? meine Freundin ist schwer?": "pt-b-399-ex2",
    "Wo gibt es einen Kiosk?": "pt-t-425-ex1",
    "Entschuldigung, wo gibt es einen Kiosk?": "pt-t-425-ex2",
    "Wir vereinbaren das Meeting.": "pt-p-393-ex1",
    "Wir vereinbaren das Meeting. Danke.": "pt-p-393-ex2",
    "Die Verkäuferin kommt nach der Arbeit in der Apotheke vorbei.": "pt-d-370-ex1",
    "Die Verkäuferin kommt nach der Arbeit in der Apotheke vorbei. Danke.": "pt-d-370-ex2",
    "Meine Freundin ist lecker.": "pt-b-400-ex1",
    "Wirklich? meine Freundin ist lecker?": "pt-b-400-ex2",
    "Wo gibt es ein Taxi?": "pt-t-426-ex1",
    "Entschuldigung, wo gibt es ein Taxi?": "pt-t-426-ex2",
    "Wir vereinbaren die Bestellung.": "pt-p-394-ex1",
    "Wir vereinbaren die Bestellung. Danke.": "pt-p-394-ex2",
    "Die Verkäuferin kommt nach der Arbeit zu Hause vorbei.": "pt-d-371-ex1",
    "Die Verkäuferin kommt nach der Arbeit zu Hause vorbei. Danke.": "pt-d-371-ex2",
    "Mein Kollege ist groß.": "pt-b-401-ex1",
    "Wirklich? mein Kollege ist groß?": "pt-b-401-ex2",
    "Wo gibt es einen Bäcker?": "pt-t-427-ex1",
    "Entschuldigung, wo gibt es einen Bäcker?": "pt-t-427-ex2",
    "Wir vereinbaren den Zeitplan.": "pt-p-395-ex1",
    "Wir vereinbaren den Zeitplan. Danke.": "pt-p-395-ex2",
    "Die Verkäuferin kommt nach der Arbeit im Büro vorbei.": "pt-d-372-ex1",
    "Die Verkäuferin kommt nach der Arbeit im Büro vorbei. Danke.": "pt-d-372-ex2",
    "Mein Kollege ist klein.": "pt-b-402-ex1",
    "Wirklich? mein Kollege ist klein?": "pt-b-402-ex2",
    "Wo gibt es einen Parkplatz?": "pt-t-428-ex1",
    "Entschuldigung, wo gibt es einen Parkplatz?": "pt-t-428-ex2",
    "Wir vereinbaren die Details.": "pt-p-396-ex1",
    "Wir vereinbaren die Details. Danke.": "pt-p-396-ex2",
    "Wir treffen uns um acht Uhr am Bahnhof und bringen das Paket mit.": "pt-d-373-ex1",
    "Wir treffen uns um acht Uhr am Bahnhof und bringen die Rechnung mit.": "pt-d-373-ex2",
    "Mein Kollege ist neu.": "pt-b-403-ex1",
    "Wirklich? mein Kollege ist neu?": "pt-b-403-ex2",
    "Wo gibt es hier einen Supermarkt?": "pt-t-429-ex1",
    "Entschuldigung, wo gibt es hier einen Supermarkt?": "pt-t-429-ex2",
    "Wir vereinbaren die Aufgabe.": "pt-p-397-ex1",
    "Wir vereinbaren die Aufgabe. Danke.": "pt-p-397-ex2",
    "Wir treffen uns um acht Uhr in der Innenstadt und bringen die Schlüssel mit.": "pt-d-374-ex1",
    "Wir treffen uns um acht Uhr in der Innenstadt und bringen das Formular mit.": "pt-d-374-ex2",
    "Mein Kollege ist alt.": "pt-b-404-ex1",
    "Wirklich? mein Kollege ist alt?": "pt-b-404-ex2",
    "Wo gibt es hier eine Apotheke?": "pt-t-430-ex1",
    "Entschuldigung, wo gibt es hier eine Apotheke?": "pt-t-430-ex2",
    "Wir prüfen den Termin.": "pt-p-398-ex1",
    "Wir prüfen den Termin. Danke.": "pt-p-398-ex2",
    "Wir treffen uns um acht Uhr im Supermarkt und bringen die Bestätigung mit.": "pt-d-375-ex1",
    "Wir treffen uns um acht Uhr im Supermarkt und bringen die Karte mit.": "pt-d-375-ex2",
    "Mein Kollege ist teuer.": "pt-b-405-ex1",
    "Wirklich? mein Kollege ist teuer?": "pt-b-405-ex2",
    "Wo gibt es hier eine Toilette?": "pt-t-431-ex1",
    "Entschuldigung, wo gibt es hier eine Toilette?": "pt-t-431-ex2",
    "Wir prüfen das Angebot.": "pt-p-399-ex1",
    "Wir prüfen das Angebot. Danke.": "pt-p-399-ex2",
    "Wir treffen uns um acht Uhr in der Apotheke und bringen das Paket mit.": "pt-d-376-ex1",
    "Wir treffen uns um acht Uhr in der Apotheke und bringen die Rechnung mit.": "pt-d-376-ex2",
    "Mein Kollege ist billig.": "pt-b-406-ex1",
    "Wirklich? mein Kollege ist billig?": "pt-b-406-ex2",
    "Wo gibt es hier ein Hotel?": "pt-t-432-ex1",
    "Entschuldigung, wo gibt es hier ein Hotel?": "pt-t-432-ex2",
    "Wir prüfen die Lieferung.": "pt-p-400-ex1",
    "Wir prüfen die Lieferung. Danke.": "pt-p-400-ex2",
    "Wir treffen uns um acht Uhr zu Hause und bringen die Schlüssel mit.": "pt-d-377-ex1",
    "Wir treffen uns um acht Uhr zu Hause und bringen das Formular mit.": "pt-d-377-ex2",
    "Mein Kollege ist schön.": "pt-b-407-ex1",
    "Wirklich? mein Kollege ist schön?": "pt-b-407-ex2",
    "Wo gibt es hier ein Restaurant?": "pt-t-433-ex1",
    "Entschuldigung, wo gibt es hier ein Restaurant?": "pt-t-433-ex2",
    "Wir prüfen die Rechnung.": "pt-p-401-ex1",
    "Wir prüfen die Rechnung. Danke.": "pt-p-401-ex2",
    "Wir treffen uns um acht Uhr im Büro und bringen die Bestätigung mit.": "pt-d-378-ex1",
    "Wir treffen uns um acht Uhr im Büro und bringen die Karte mit.": "pt-d-378-ex2",
    "Mein Kollege ist kalt.": "pt-b-408-ex1",
    "Wirklich? mein Kollege ist kalt?": "pt-b-408-ex2",
    "Wo gibt es hier eine Haltestelle?": "pt-t-434-ex1",
    "Entschuldigung, wo gibt es hier eine Haltestelle?": "pt-t-434-ex2",
    "Wir prüfen den Vertrag.": "pt-p-402-ex1",
    "Wir prüfen den Vertrag. Danke.": "pt-p-402-ex2",
    "Wir treffen uns um zehn Uhr am Bahnhof und bringen das Paket mit.": "pt-d-379-ex1",
    "Wir treffen uns um zehn Uhr am Bahnhof und bringen die Rechnung mit.": "pt-d-379-ex2",
    "Mein Kollege ist warm.": "pt-b-409-ex1",
    "Wirklich? mein Kollege ist warm?": "pt-b-409-ex2",
    "Wo gibt es hier einen Geldautomaten?": "pt-t-435-ex1",
    "Entschuldigung, wo gibt es hier einen Geldautomaten?": "pt-t-435-ex2",
    "Wir prüfen das Meeting.": "pt-p-403-ex1",
    "Wir prüfen das Meeting. Danke.": "pt-p-403-ex2",
    "Wir treffen uns um zehn Uhr in der Innenstadt und bringen die Schlüssel mit.": "pt-d-380-ex1",
    "Wir treffen uns um zehn Uhr in der Innenstadt und bringen das Formular mit.": "pt-d-380-ex2",
    "Mein Kollege ist schnell.": "pt-b-410-ex1",
    "Wirklich? mein Kollege ist schnell?": "pt-b-410-ex2",
    "Wo gibt es hier eine Bank?": "pt-t-436-ex1",
    "Entschuldigung, wo gibt es hier eine Bank?": "pt-t-436-ex2",
    "Wir prüfen die Bestellung.": "pt-p-404-ex1",
    "Wir prüfen die Bestellung. Danke.": "pt-p-404-ex2",
    "Wir treffen uns um zehn Uhr im Supermarkt und bringen die Bestätigung mit.": "pt-d-381-ex1",
    "Wir treffen uns um zehn Uhr im Supermarkt und bringen die Karte mit.": "pt-d-381-ex2",
    "Mein Kollege ist langsam.": "pt-b-411-ex1",
    "Wirklich? mein Kollege ist langsam?": "pt-b-411-ex2",
    "Wo gibt es hier einen Kiosk?": "pt-t-437-ex1",
    "Entschuldigung, wo gibt es hier einen Kiosk?": "pt-t-437-ex2",
    "Wir prüfen den Zeitplan.": "pt-p-405-ex1",
    "Wir prüfen den Zeitplan. Danke.": "pt-p-405-ex2",
    "Wir treffen uns um zehn Uhr in der Apotheke und bringen das Paket mit.": "pt-d-382-ex1",
    "Wir treffen uns um zehn Uhr in der Apotheke und bringen die Rechnung mit.": "pt-d-382-ex2",
    "Mein Kollege ist einfach.": "pt-b-412-ex1",
    "Wirklich? mein Kollege ist einfach?": "pt-b-412-ex2",
    "Wo gibt es hier ein Taxi?": "pt-t-438-ex1",
    "Entschuldigung, wo gibt es hier ein Taxi?": "pt-t-438-ex2",
    "Wir prüfen die Details.": "pt-p-406-ex1",
    "Wir prüfen die Details. Danke.": "pt-p-406-ex2",
    "Wir treffen uns um zehn Uhr zu Hause und bringen die Schlüssel mit.": "pt-d-383-ex1",
    "Wir treffen uns um zehn Uhr zu Hause und bringen das Formular mit.": "pt-d-383-ex2",
    "Mein Kollege ist schwer.": "pt-b-413-ex1",
    "Wirklich? mein Kollege ist schwer?": "pt-b-413-ex2",
    "Wo gibt es hier einen Bäcker?": "pt-t-439-ex1",
    "Entschuldigung, wo gibt es hier einen Bäcker?": "pt-t-439-ex2",
    "Wir prüfen die Aufgabe.": "pt-p-407-ex1",
    "Wir prüfen die Aufgabe. Danke.": "pt-p-407-ex2",
    "Wir treffen uns um zehn Uhr im Büro und bringen die Bestätigung mit.": "pt-d-384-ex1",
    "Wir treffen uns um zehn Uhr im Büro und bringen die Karte mit.": "pt-d-384-ex2",
    "Mein Kollege ist lecker.": "pt-b-414-ex1",
    "Wirklich? mein Kollege ist lecker?": "pt-b-414-ex2",
    "Wo gibt es hier einen Parkplatz?": "pt-t-440-ex1",
    "Entschuldigung, wo gibt es hier einen Parkplatz?": "pt-t-440-ex2",
    "Wir bestätigen den Termin.": "pt-p-408-ex1",
    "Wir bestätigen den Termin. Danke.": "pt-p-408-ex2",
    "Wir treffen uns um zwölf Uhr am Bahnhof und bringen das Paket mit.": "pt-d-385-ex1",
    "Wir treffen uns um zwölf Uhr am Bahnhof und bringen die Rechnung mit.": "pt-d-385-ex2",
    "Meine Nachbarin ist groß.": "pt-b-415-ex1",
    "Wirklich? meine Nachbarin ist groß?": "pt-b-415-ex2",
    "Ich suche mein Hotel.": "pt-t-441-ex1",
    "Ich suche mein Hotel. Danke.": "pt-t-441-ex2",
    "Wir bestätigen das Angebot.": "pt-p-409-ex1",
    "Wir bestätigen das Angebot. Danke.": "pt-p-409-ex2",
    "Wir treffen uns um zwölf Uhr in der Innenstadt und bringen die Schlüssel mit.": "pt-d-386-ex1",
    "Wir treffen uns um zwölf Uhr in der Innenstadt und bringen das Formular mit.": "pt-d-386-ex2",
    "Meine Nachbarin ist klein.": "pt-b-416-ex1",
    "Wirklich? meine Nachbarin ist klein?": "pt-b-416-ex2",
    "Ich suche mein Gepäck.": "pt-t-442-ex1",
    "Ich suche mein Gepäck. Danke.": "pt-t-442-ex2",
    "Wir bestätigen die Lieferung.": "pt-p-410-ex1",
    "Wir bestätigen die Lieferung. Danke.": "pt-p-410-ex2",
    "Wir treffen uns um zwölf Uhr im Supermarkt und bringen die Bestätigung mit.": "pt-d-387-ex1",
    "Wir treffen uns um zwölf Uhr im Supermarkt und bringen die Karte mit.": "pt-d-387-ex2",
    "Meine Nachbarin ist neu.": "pt-b-417-ex1",
    "Wirklich? meine Nachbarin ist neu?": "pt-b-417-ex2",
    "Ich suche meine Gruppe.": "pt-t-443-ex1",
    "Ich suche meine Gruppe. Danke.": "pt-t-443-ex2",
    "Wir bestätigen die Rechnung.": "pt-p-411-ex1",
    "Wir bestätigen die Rechnung. Danke.": "pt-p-411-ex2",
    "Wir treffen uns um zwölf Uhr in der Apotheke und bringen das Paket mit.": "pt-d-388-ex1",
    "Wir treffen uns um zwölf Uhr in der Apotheke und bringen die Rechnung mit.": "pt-d-388-ex2",
    "Meine Nachbarin ist alt.": "pt-b-418-ex1",
    "Wirklich? meine Nachbarin ist alt?": "pt-b-418-ex2",
    "Ich suche die Toilette.": "pt-t-444-ex1",
    "Ich suche die Toilette. Danke.": "pt-t-444-ex2",
    "Wir bestätigen den Vertrag.": "pt-p-412-ex1",
    "Wir bestätigen den Vertrag. Danke.": "pt-p-412-ex2",
    "Wir treffen uns um zwölf Uhr zu Hause und bringen die Schlüssel mit.": "pt-d-389-ex1",
    "Wir treffen uns um zwölf Uhr zu Hause und bringen das Formular mit.": "pt-d-389-ex2",
    "Meine Nachbarin ist teuer.": "pt-b-419-ex1",
    "Wirklich? meine Nachbarin ist teuer?": "pt-b-419-ex2",
    "Ich suche den Ausgang.": "pt-t-445-ex1",
    "Ich suche den Ausgang. Danke.": "pt-t-445-ex2",
    "Wir bestätigen das Meeting.": "pt-p-413-ex1",
    "Wir bestätigen das Meeting. Danke.": "pt-p-413-ex2",
    "Wir treffen uns um zwölf Uhr im Büro und bringen die Bestätigung mit.": "pt-d-390-ex1",
    "Wir treffen uns um zwölf Uhr im Büro und bringen die Karte mit.": "pt-d-390-ex2",
    "Meine Nachbarin ist billig.": "pt-b-420-ex1",
    "Wirklich? meine Nachbarin ist billig?": "pt-b-420-ex2",
    "Ich suche die Haltestelle.": "pt-t-446-ex1",
    "Ich suche die Haltestelle. Danke.": "pt-t-446-ex2",
    "Wir bestätigen die Bestellung.": "pt-p-414-ex1",
    "Wir bestätigen die Bestellung. Danke.": "pt-p-414-ex2",
    "Wir treffen uns am Nachmittag am Bahnhof und bringen das Paket mit.": "pt-d-391-ex1",
    "Wir treffen uns am Nachmittag am Bahnhof und bringen die Rechnung mit.": "pt-d-391-ex2",
    "Meine Nachbarin ist schön.": "pt-b-421-ex1",
    "Wirklich? meine Nachbarin ist schön?": "pt-b-421-ex2",
    "Ich suche ein Taxi.": "pt-t-447-ex1",
    "Ich suche ein Taxi. Danke.": "pt-t-447-ex2",
    "Wir bestätigen den Zeitplan.": "pt-p-415-ex1",
    "Wir bestätigen den Zeitplan. Danke.": "pt-p-415-ex2",
    "Wir treffen uns am Nachmittag in der Innenstadt und bringen die Schlüssel mit.": "pt-d-392-ex1",
    "Wir treffen uns am Nachmittag in der Innenstadt und bringen das Formular mit.": "pt-d-392-ex2",
    "Meine Nachbarin ist kalt.": "pt-b-422-ex1",
    "Wirklich? meine Nachbarin ist kalt?": "pt-b-422-ex2",
    "Ich suche die Rezeption.": "pt-t-448-ex1",
    "Ich suche die Rezeption. Danke.": "pt-t-448-ex2",
    "Wir bestätigen die Details.": "pt-p-416-ex1",
    "Wir bestätigen die Details. Danke.": "pt-p-416-ex2",
    "Wir treffen uns am Nachmittag im Supermarkt und bringen die Bestätigung mit.": "pt-d-393-ex1",
    "Wir treffen uns am Nachmittag im Supermarkt und bringen die Karte mit.": "pt-d-393-ex2",
    "Meine Nachbarin ist warm.": "pt-b-423-ex1",
    "Wirklich? meine Nachbarin ist warm?": "pt-b-423-ex2",
    "Ich suche meinen Pass.": "pt-t-449-ex1",
    "Ich suche meinen Pass. Danke.": "pt-t-449-ex2",
    "Wir bestätigen die Aufgabe.": "pt-p-417-ex1",
    "Wir bestätigen die Aufgabe. Danke.": "pt-p-417-ex2",
    "Wir treffen uns am Nachmittag in der Apotheke und bringen das Paket mit.": "pt-d-394-ex1",
    "Wir treffen uns am Nachmittag in der Apotheke und bringen die Rechnung mit.": "pt-d-394-ex2",
    "Meine Nachbarin ist schnell.": "pt-b-424-ex1",
    "Wirklich? meine Nachbarin ist schnell?": "pt-b-424-ex2",
    "Ich suche mein Handy.": "pt-t-450-ex1",
    "Ich suche mein Handy. Danke.": "pt-t-450-ex2",
    "Wir verschieben den Termin.": "pt-p-418-ex1",
    "Wir verschieben den Termin. Danke.": "pt-p-418-ex2",
    "Wir treffen uns am Nachmittag zu Hause und bringen die Schlüssel mit.": "pt-d-395-ex1",
    "Wir treffen uns am Nachmittag zu Hause und bringen das Formular mit.": "pt-d-395-ex2",
    "Meine Nachbarin ist langsam.": "pt-b-425-ex1",
    "Wirklich? meine Nachbarin ist langsam?": "pt-b-425-ex2",
    "Ich suche meine Freunde.": "pt-t-451-ex1",
    "Ich suche meine Freunde. Danke.": "pt-t-451-ex2",
    "Wir verschieben das Angebot.": "pt-p-419-ex1",
    "Wir verschieben das Angebot. Danke.": "pt-p-419-ex2",
    "Wir treffen uns am Nachmittag im Büro und bringen die Bestätigung mit.": "pt-d-396-ex1",
    "Wir treffen uns am Nachmittag im Büro und bringen die Karte mit.": "pt-d-396-ex2",
    "Meine Nachbarin ist einfach.": "pt-b-426-ex1",
    "Wirklich? meine Nachbarin ist einfach?": "pt-b-426-ex2",
    "Ich habe meine Kamera verloren.": "pt-t-457-ex1",
    "Ich habe meine Kamera verloren. Danke.": "pt-t-457-ex2",
    "Wir verschieben die Lieferung.": "pt-p-420-ex1",
    "Wir verschieben die Lieferung. Danke.": "pt-p-420-ex2",
    "Wir treffen uns am Abend am Bahnhof und bringen das Paket mit.": "pt-d-397-ex1",
    "Wir treffen uns am Abend am Bahnhof und bringen die Rechnung mit.": "pt-d-397-ex2",
    "Meine Nachbarin ist schwer.": "pt-b-427-ex1",
    "Wirklich? meine Nachbarin ist schwer?": "pt-b-427-ex2",
    "Ich habe meinen Rucksack verloren.": "pt-t-458-ex1",
    "Ich habe meinen Rucksack verloren. Danke.": "pt-t-458-ex2",
    "Wir verschieben die Rechnung.": "pt-p-421-ex1",
    "Wir verschieben die Rechnung. Danke.": "pt-p-421-ex2",
    "Wir treffen uns am Abend in der Innenstadt und bringen die Schlüssel mit.": "pt-d-398-ex1",
    "Wir treffen uns am Abend in der Innenstadt und bringen das Formular mit.": "pt-d-398-ex2",
    "Meine Nachbarin ist lecker.": "pt-b-428-ex1",
    "Wirklich? meine Nachbarin ist lecker?": "pt-b-428-ex2",
    "Ich habe meine Jacke verloren.": "pt-t-459-ex1",
    "Ich habe meine Jacke verloren. Danke.": "pt-t-459-ex2",
    "Wir verschieben den Vertrag.": "pt-p-422-ex1",
    "Wir verschieben den Vertrag. Danke.": "pt-p-422-ex2",
    "Wir treffen uns am Abend im Supermarkt und bringen die Bestätigung mit.": "pt-d-399-ex1",
    "Wir treffen uns am Abend im Supermarkt und bringen die Karte mit.": "pt-d-399-ex2",
    "Der Lehrer ist groß.": "pt-b-429-ex1",
    "Wirklich? der Lehrer ist groß?": "pt-b-429-ex2",
    "Ich muss zum Flughafen.": "pt-t-460-ex1",
    "Ich muss zum Flughafen. Danke.": "pt-t-460-ex2",
    "Wir verschieben das Meeting.": "pt-p-423-ex1",
    "Wir verschieben das Meeting. Danke.": "pt-p-423-ex2",
    "Wir treffen uns am Abend in der Apotheke und bringen das Paket mit.": "pt-d-400-ex1",
    "Wir treffen uns am Abend in der Apotheke und bringen die Rechnung mit.": "pt-d-400-ex2",
    "Der Lehrer ist klein.": "pt-b-430-ex1",
    "Wirklich? der Lehrer ist klein?": "pt-b-430-ex2",
    "Ich muss zum Bahnhof.": "pt-t-461-ex1",
    "Ich muss zum Bahnhof. Danke.": "pt-t-461-ex2",
    "Wir verschieben die Bestellung.": "pt-p-424-ex1",
    "Wir verschieben die Bestellung. Danke.": "pt-p-424-ex2",
    "Wir treffen uns am Abend zu Hause und bringen die Schlüssel mit.": "pt-d-401-ex1",
    "Wir treffen uns am Abend zu Hause und bringen das Formular mit.": "pt-d-401-ex2",
    "Der Lehrer ist neu.": "pt-b-431-ex1",
    "Wirklich? der Lehrer ist neu?": "pt-b-431-ex2",
    "Ich muss zur Toilette.": "pt-t-462-ex1",
    "Ich muss zur Toilette. Danke.": "pt-t-462-ex2",
    "Wir verschieben den Zeitplan.": "pt-p-425-ex1",
    "Wir verschieben den Zeitplan. Danke.": "pt-p-425-ex2",
    "Wir treffen uns am Abend im Büro und bringen die Bestätigung mit.": "pt-d-402-ex1",
    "Wir treffen uns am Abend im Büro und bringen die Karte mit.": "pt-d-402-ex2",
    "Der Lehrer ist alt.": "pt-b-432-ex1",
    "Wirklich? der Lehrer ist alt?": "pt-b-432-ex2",
    "Ich muss zum Hotel.": "pt-t-463-ex1",
    "Ich muss zum Hotel. Danke.": "pt-t-463-ex2",
    "Wir verschieben die Details.": "pt-p-426-ex1",
    "Wir verschieben die Details. Danke.": "pt-p-426-ex2",
    "Wir treffen uns nach der Arbeit am Bahnhof und bringen das Paket mit.": "pt-d-403-ex1",
    "Wir treffen uns nach der Arbeit am Bahnhof und bringen die Rechnung mit.": "pt-d-403-ex2",
    "Der Lehrer ist teuer.": "pt-b-433-ex1",
    "Wirklich? der Lehrer ist teuer?": "pt-b-433-ex2",
    "Ich muss zur Apotheke.": "pt-t-464-ex1",
    "Ich muss zur Apotheke. Danke.": "pt-t-464-ex2",
    "Wir verschieben die Aufgabe.": "pt-p-427-ex1",
    "Wir verschieben die Aufgabe. Danke.": "pt-p-427-ex2",
    "Wir treffen uns nach der Arbeit in der Innenstadt und bringen die Schlüssel mit.": "pt-d-404-ex1",
    "Wir treffen uns nach der Arbeit in der Innenstadt und bringen das Formular mit.": "pt-d-404-ex2",
    "Der Lehrer ist billig.": "pt-b-434-ex1",
    "Wirklich? der Lehrer ist billig?": "pt-b-434-ex2",
    "Ich muss zum Arzt.": "pt-t-465-ex1",
    "Ich muss zum Arzt. Danke.": "pt-t-465-ex2",
    "Wir organisieren den Termin.": "pt-p-428-ex1",
    "Wir organisieren den Termin. Danke.": "pt-p-428-ex2",
    "Wir treffen uns nach der Arbeit im Supermarkt und bringen die Bestätigung mit.": "pt-d-405-ex1",
    "Wir treffen uns nach der Arbeit im Supermarkt und bringen die Karte mit.": "pt-d-405-ex2",
    "Der Lehrer ist schön.": "pt-b-435-ex1",
    "Wirklich? der Lehrer ist schön?": "pt-b-435-ex2",
    "Ich muss nach Hause.": "pt-t-466-ex1",
    "Ich muss nach Hause. Danke.": "pt-t-466-ex2",
    "Wir organisieren das Angebot.": "pt-p-429-ex1",
    "Wir organisieren das Angebot. Danke.": "pt-p-429-ex2",
    "Wir treffen uns nach der Arbeit in der Apotheke und bringen das Paket mit.": "pt-d-406-ex1",
    "Wir treffen uns nach der Arbeit in der Apotheke und bringen die Rechnung mit.": "pt-d-406-ex2",
    "Der Lehrer ist kalt.": "pt-b-436-ex1",
    "Wirklich? der Lehrer ist kalt?": "pt-b-436-ex2",
    "Ich muss zur Arbeit.": "pt-t-467-ex1",
    "Ich muss zur Arbeit. Danke.": "pt-t-467-ex2",
    "Wir organisieren die Lieferung.": "pt-p-430-ex1",
    "Wir organisieren die Lieferung. Danke.": "pt-p-430-ex2",
    "Wir treffen uns nach der Arbeit zu Hause und bringen die Schlüssel mit.": "pt-d-407-ex1",
    "Wir treffen uns nach der Arbeit zu Hause und bringen das Formular mit.": "pt-d-407-ex2",
    "Der Lehrer ist warm.": "pt-b-437-ex1",
    "Wirklich? der Lehrer ist warm?": "pt-b-437-ex2",
    "Ich muss zu meiner Gruppe.": "pt-t-468-ex1",
    "Ich muss zu meiner Gruppe. Danke.": "pt-t-468-ex2",
    "Wir organisieren die Rechnung.": "pt-p-431-ex1",
    "Wir organisieren die Rechnung. Danke.": "pt-p-431-ex2",
    "Wir treffen uns nach der Arbeit im Büro und bringen die Bestätigung mit.": "pt-d-408-ex1",
    "Wir treffen uns nach der Arbeit im Büro und bringen die Karte mit.": "pt-d-408-ex2",
    "Der Lehrer ist schnell.": "pt-b-438-ex1",
    "Wirklich? der Lehrer ist schnell?": "pt-b-438-ex2",
    "Ich muss zur Rezeption.": "pt-t-469-ex1",
    "Ich muss zur Rezeption. Danke.": "pt-t-469-ex2",
    "Wir organisieren den Vertrag.": "pt-p-432-ex1",
    "Wir organisieren den Vertrag. Danke.": "pt-p-432-ex2",
    "Ich fahre heute mit dem Rad zum Bahnhof.": "pt-d-409-ex1",
    "Ich fahre heute mit dem Rad zum Bahnhof. Danke.": "pt-d-409-ex2",
    "Der Lehrer ist langsam.": "pt-b-439-ex1",
    "Wirklich? der Lehrer ist langsam?": "pt-b-439-ex2",
    "Wann öffnet die Apotheke?": "pt-t-470-ex1",
    "Entschuldigung, wann öffnet die Apotheke?": "pt-t-470-ex2",
    "Wir organisieren das Meeting.": "pt-p-433-ex1",
    "Wir organisieren das Meeting. Danke.": "pt-p-433-ex2",
    "Ich fahre heute mit dem Rad in die Innenstadt.": "pt-d-410-ex1",
    "Ich fahre heute mit dem Rad in die Innenstadt. Danke.": "pt-d-410-ex2",
    "Der Lehrer ist einfach.": "pt-b-440-ex1",
    "Wirklich? der Lehrer ist einfach?": "pt-b-440-ex2",
    "Wann kommt der Bus?": "pt-t-471-ex1",
    "Entschuldigung, wann kommt der Bus?": "pt-t-471-ex2",
    "Wir organisieren die Bestellung.": "pt-p-434-ex1",
    "Wir organisieren die Bestellung. Danke.": "pt-p-434-ex2",
    "Ich fahre heute mit dem Rad zum Supermarkt.": "pt-d-411-ex1",
    "Ich fahre heute mit dem Rad zum Supermarkt. Danke.": "pt-d-411-ex2",
    "Der Lehrer ist schwer.": "pt-b-441-ex1",
    "Wirklich? der Lehrer ist schwer?": "pt-b-441-ex2",
    "Wann beginnt das Frühstück?": "pt-t-472-ex1",
    "Entschuldigung, wann beginnt das Frühstück?": "pt-t-472-ex2",
    "Wir organisieren den Zeitplan.": "pt-p-435-ex1",
    "Wir organisieren den Zeitplan. Danke.": "pt-p-435-ex2",
    "Ich fahre heute mit dem Rad zur Apotheke.": "pt-d-412-ex1",
    "Ich fahre heute mit dem Rad zur Apotheke. Danke.": "pt-d-412-ex2",
    "Der Lehrer ist lecker.": "pt-b-442-ex1",
    "Wirklich? der Lehrer ist lecker?": "pt-b-442-ex2",
    "Wann endet die Tour?": "pt-t-473-ex1",
    "Entschuldigung, wann endet die Tour?": "pt-t-473-ex2",
    "Wir organisieren die Details.": "pt-p-436-ex1",
    "Wir organisieren die Details. Danke.": "pt-p-436-ex2",
    "Ich fahre heute mit dem Rad nach Hause.": "pt-d-413-ex1",
    "Ich fahre heute mit dem Rad nach Hause. Danke.": "pt-d-413-ex2",
    "Die Verkäuferin ist groß.": "pt-b-443-ex1",
    "Wirklich? die Verkäuferin ist groß?": "pt-b-443-ex2",
    "Wann schließt das Restaurant?": "pt-t-474-ex1",
    "Entschuldigung, wann schließt das Restaurant?": "pt-t-474-ex2",
    "Wir organisieren die Aufgabe.": "pt-p-437-ex1",
    "Wir organisieren die Aufgabe. Danke.": "pt-p-437-ex2",
    "Ich fahre heute mit dem Rad ins Büro.": "pt-d-414-ex1",
    "Ich fahre heute mit dem Rad ins Büro. Danke.": "pt-d-414-ex2",
    "Die Verkäuferin ist klein.": "pt-b-444-ex1",
    "Wirklich? die Verkäuferin ist klein?": "pt-b-444-ex2",
    "Wie viel kostet das Ticket?": "pt-t-475-ex1",
    "Entschuldigung, wie viel kostet das Ticket?": "pt-t-475-ex2",
    "Wir vorbereiten den Termin.": "pt-p-438-ex1",
    "Wir vorbereiten den Termin. Danke.": "pt-p-438-ex2",
    "Ich fahre heute mit dem Bus zum Bahnhof.": "pt-d-415-ex1",
    "Ich fahre heute mit dem Bus zum Bahnhof. Danke.": "pt-d-415-ex2",
    "Die Verkäuferin ist neu.": "pt-b-445-ex1",
    "Wirklich? die Verkäuferin ist neu?": "pt-b-445-ex2",
    "Wie viel kostet das Zimmer pro Nacht?": "pt-t-477-ex1",
    "Entschuldigung, wie viel kostet das Zimmer pro Nacht?": "pt-t-477-ex2",
    "Wir vorbereiten das Angebot.": "pt-p-439-ex1",
    "Wir vorbereiten das Angebot. Danke.": "pt-p-439-ex2",
    "Ich fahre heute mit dem Bus in die Innenstadt.": "pt-d-416-ex1",
    "Ich fahre heute mit dem Bus in die Innenstadt. Danke.": "pt-d-416-ex2",
    "Die Verkäuferin ist alt.": "pt-b-446-ex1",
    "Wirklich? die Verkäuferin ist alt?": "pt-b-446-ex2",
    "Wie viel kostet das Frühstück?": "pt-t-478-ex1",
    "Entschuldigung, wie viel kostet das Frühstück?": "pt-t-478-ex2",
    "Wir vorbereiten die Lieferung.": "pt-p-440-ex1",
    "Wir vorbereiten die Lieferung. Danke.": "pt-p-440-ex2",
    "Ich fahre heute mit dem Bus zum Supermarkt.": "pt-d-417-ex1",
    "Ich fahre heute mit dem Bus zum Supermarkt. Danke.": "pt-d-417-ex2",
    "Die Verkäuferin ist teuer.": "pt-b-447-ex1",
    "Wirklich? die Verkäuferin ist teuer?": "pt-b-447-ex2",
    "Wie viel kostet ein Kaffee?": "pt-t-479-ex1",
    "Entschuldigung, wie viel kostet ein Kaffee?": "pt-t-479-ex2",
    "Wir vorbereiten die Rechnung.": "pt-p-441-ex1",
    "Wir vorbereiten die Rechnung. Danke.": "pt-p-441-ex2",
    "Ich fahre heute mit dem Bus zur Apotheke.": "pt-d-418-ex1",
    "Ich fahre heute mit dem Bus zur Apotheke. Danke.": "pt-d-418-ex2",
    "Die Verkäuferin ist billig.": "pt-b-448-ex1",
    "Wirklich? die Verkäuferin ist billig?": "pt-b-448-ex2",
    "Wie viel kostet das Bier?": "pt-t-480-ex1",
    "Entschuldigung, wie viel kostet das Bier?": "pt-t-480-ex2",
    "Wir vorbereiten den Vertrag.": "pt-p-442-ex1",
    "Wir vorbereiten den Vertrag. Danke.": "pt-p-442-ex2",
    "Ich fahre heute mit dem Bus nach Hause.": "pt-d-419-ex1",
    "Ich fahre heute mit dem Bus nach Hause. Danke.": "pt-d-419-ex2",
    "Die Verkäuferin ist schön.": "pt-b-449-ex1",
    "Wirklich? die Verkäuferin ist schön?": "pt-b-449-ex2",
    "Wie viel kostet die Eintrittskarte?": "pt-t-481-ex1",
    "Entschuldigung, wie viel kostet die Eintrittskarte?": "pt-t-481-ex2",
    "Wir vorbereiten das Meeting.": "pt-p-443-ex1",
    "Wir vorbereiten das Meeting. Danke.": "pt-p-443-ex2",
    "Ich fahre heute mit dem Bus ins Büro.": "pt-d-420-ex1",
    "Ich fahre heute mit dem Bus ins Büro. Danke.": "pt-d-420-ex2",
    "Die Verkäuferin ist kalt.": "pt-b-450-ex1",
    "Wirklich? die Verkäuferin ist kalt?": "pt-b-450-ex2",
    "Wie viel kostet ein Taxi zum Bahnhof?": "pt-t-482-ex1",
    "Entschuldigung, wie viel kostet ein Taxi zum Bahnhof?": "pt-t-482-ex2",
    "Wir vorbereiten die Bestellung.": "pt-p-444-ex1",
    "Wir vorbereiten die Bestellung. Danke.": "pt-p-444-ex2",
    "Ich fahre heute mit dem Auto zum Bahnhof.": "pt-d-421-ex1",
    "Ich fahre heute mit dem Auto zum Bahnhof. Danke.": "pt-d-421-ex2",
    "Die Verkäuferin ist warm.": "pt-b-451-ex1",
    "Wirklich? die Verkäuferin ist warm?": "pt-b-451-ex2",
    "Wie viel kostet die Stadtrundfahrt?": "pt-t-483-ex1",
    "Entschuldigung, wie viel kostet die Stadtrundfahrt?": "pt-t-483-ex2",
    "Wir vorbereiten den Zeitplan.": "pt-p-445-ex1",
    "Wir vorbereiten den Zeitplan. Danke.": "pt-p-445-ex2",
    "Ich fahre heute mit dem Auto in die Innenstadt.": "pt-d-422-ex1",
    "Ich fahre heute mit dem Auto in die Innenstadt. Danke.": "pt-d-422-ex2",
    "Die Verkäuferin ist schnell.": "pt-b-452-ex1",
    "Wirklich? die Verkäuferin ist schnell?": "pt-b-452-ex2",
    "Wie viel kostet ein Fahrrad für einen Tag?": "pt-t-484-ex1",
    "Entschuldigung, wie viel kostet ein Fahrrad für einen Tag?": "pt-t-484-ex2",
    "Wir vorbereiten die Details.": "pt-p-446-ex1",
    "Wir vorbereiten die Details. Danke.": "pt-p-446-ex2",
    "Ich fahre heute mit dem Auto zum Supermarkt.": "pt-d-423-ex1",
    "Ich fahre heute mit dem Auto zum Supermarkt. Danke.": "pt-d-423-ex2",
    "Die Verkäuferin ist langsam.": "pt-b-453-ex1",
    "Wirklich? die Verkäuferin ist langsam?": "pt-b-453-ex2",
    "Wie lange dauert die Tour?": "pt-t-486-ex1",
    "Entschuldigung, wie lange dauert die Tour?": "pt-t-486-ex2",
    "Wir vorbereiten die Aufgabe.": "pt-p-447-ex1",
    "Wir vorbereiten die Aufgabe. Danke.": "pt-p-447-ex2",
    "Ich fahre heute mit dem Auto zur Apotheke.": "pt-d-424-ex1",
    "Ich fahre heute mit dem Auto zur Apotheke. Danke.": "pt-d-424-ex2",
    "Die Verkäuferin ist einfach.": "pt-b-454-ex1",
    "Wirklich? die Verkäuferin ist einfach?": "pt-b-454-ex2",
    "Wie lange dauert das Frühstück?": "pt-t-487-ex1",
    "Entschuldigung, wie lange dauert das Frühstück?": "pt-t-487-ex2",
    "Wir erledigen den Termin.": "pt-p-448-ex1",
    "Wir erledigen den Termin. Danke.": "pt-p-448-ex2",
    "Ich fahre heute mit dem Auto nach Hause.": "pt-d-425-ex1",
    "Ich fahre heute mit dem Auto nach Hause. Danke.": "pt-d-425-ex2",
    "Die Verkäuferin ist schwer.": "pt-b-455-ex1",
    "Wirklich? die Verkäuferin ist schwer?": "pt-b-455-ex2",
    "Wie lange dauert der Aufenthalt?": "pt-t-489-ex1",
    "Entschuldigung, wie lange dauert der Aufenthalt?": "pt-t-489-ex2",
    "Wir erledigen das Angebot.": "pt-p-449-ex1",
    "Wir erledigen das Angebot. Danke.": "pt-p-449-ex2",
    "Ich fahre heute mit dem Auto ins Büro.": "pt-d-426-ex1",
    "Ich fahre heute mit dem Auto ins Büro. Danke.": "pt-d-426-ex2",
    "Die Verkäuferin ist lecker.": "pt-b-456-ex1",
    "Wirklich? die Verkäuferin ist lecker?": "pt-b-456-ex2",
    "Wie lange dauert das Mittagessen?": "pt-t-492-ex1",
    "Entschuldigung, wie lange dauert das Mittagessen?": "pt-t-492-ex2",
    "Wir erledigen die Lieferung.": "pt-p-450-ex1",
    "Wir erledigen die Lieferung. Danke.": "pt-p-450-ex2",
    "Ich fahre heute zu Fuß zum Bahnhof.": "pt-d-427-ex1",
    "Ich fahre heute zu Fuß zum Bahnhof. Danke.": "pt-d-427-ex2",
    "Mein Bruder arbeitet.": "pt-b-457-ex1",
    "Mein Bruder arbeitet jeden Tag.": "pt-b-457-ex2",
    "Ich bin im Urlaub.": "pt-t-493-ex1",
    "Ich bin im Urlaub. Danke.": "pt-t-493-ex2",
    "Wir erledigen die Rechnung.": "pt-p-451-ex1",
    "Wir erledigen die Rechnung. Danke.": "pt-p-451-ex2",
    "Ich fahre heute zu Fuß in die Innenstadt.": "pt-d-428-ex1",
    "Ich fahre heute zu Fuß in die Innenstadt. Danke.": "pt-d-428-ex2",
    "Mein Bruder wohnt.": "pt-b-458-ex1",
    "Mein Bruder wohnt jeden Tag.": "pt-b-458-ex2",
    "Ich bin auf Geschäftsreise.": "pt-t-494-ex1",
    "Ich bin auf Geschäftsreise. Danke.": "pt-t-494-ex2",
    "Wir erledigen den Vertrag.": "pt-p-452-ex1",
    "Wir erledigen den Vertrag. Danke.": "pt-p-452-ex2",
    "Ich fahre heute zu Fuß zum Supermarkt.": "pt-d-429-ex1",
    "Ich fahre heute zu Fuß zum Supermarkt. Danke.": "pt-d-429-ex2",
    "Mein Bruder spielt.": "pt-b-459-ex1",
    "Mein Bruder spielt jeden Tag.": "pt-b-459-ex2",
    "Ich bin mit meiner Familie hier.": "pt-t-497-ex1",
    "Ich bin mit meiner Familie hier. Danke.": "pt-t-497-ex2",
    "Wir erledigen das Meeting.": "pt-p-453-ex1",
    "Wir erledigen das Meeting. Danke.": "pt-p-453-ex2",
    "Ich fahre heute zu Fuß zur Apotheke.": "pt-d-430-ex1",
    "Ich fahre heute zu Fuß zur Apotheke. Danke.": "pt-d-430-ex2",
    "Mein Bruder lernt.": "pt-b-460-ex1",
    "Mein Bruder lernt jeden Tag.": "pt-b-460-ex2",
    "Ich bin in einem Hotel.": "pt-t-498-ex1",
    "Ich bin in einem Hotel. Danke.": "pt-t-498-ex2",
    "Wir erledigen die Bestellung.": "pt-p-454-ex1",
    "Wir erledigen die Bestellung. Danke.": "pt-p-454-ex2",
    "Ich fahre heute zu Fuß nach Hause.": "pt-d-431-ex1",
    "Ich fahre heute zu Fuß nach Hause. Danke.": "pt-d-431-ex2",
    "Mein Bruder kocht.": "pt-b-461-ex1",
    "Mein Bruder kocht jeden Tag.": "pt-b-461-ex2",
    "Ich bin bei Freunden.": "pt-t-499-ex1",
    "Ich bin bei Freunden. Danke.": "pt-t-499-ex2",
    "Wir erledigen den Zeitplan.": "pt-p-455-ex1",
    "Wir erledigen den Zeitplan. Danke.": "pt-p-455-ex2",
    "Ich fahre heute zu Fuß ins Büro.": "pt-d-432-ex1",
    "Ich fahre heute zu Fuß ins Büro. Danke.": "pt-d-432-ex2",
    "Mein Bruder tanzt.": "pt-b-462-ex1",
    "Mein Bruder tanzt jeden Tag.": "pt-b-462-ex2",
    "Ich bin müde von der Reise.": "pt-t-500-ex1",
    "Ich bin müde von der Reise. Danke.": "pt-t-500-ex2",
    "Wir erledigen die Details.": "pt-p-456-ex1",
    "Wir erledigen die Details. Danke.": "pt-p-456-ex2",
    "Ich fahre morgen mit dem Rad zum Bahnhof.": "pt-d-433-ex1",
    "Ich fahre morgen mit dem Rad zum Bahnhof. Danke.": "pt-d-433-ex2",
    "Mein Bruder singt.": "pt-b-463-ex1",
    "Mein Bruder singt jeden Tag.": "pt-b-463-ex2",
    "Ich bin bereit zum Einchecken.": "pt-t-501-ex1",
    "Ich bin bereit zum Einchecken. Danke.": "pt-t-501-ex2",
    "Wir erledigen die Aufgabe.": "pt-p-457-ex1",
    "Wir erledigen die Aufgabe. Danke.": "pt-p-457-ex2",
    "Ich fahre morgen mit dem Rad in die Innenstadt.": "pt-d-434-ex1",
    "Ich fahre morgen mit dem Rad in die Innenstadt. Danke.": "pt-d-434-ex2",
    "Mein Bruder schläft.": "pt-b-464-ex1",
    "Mein Bruder schläft jeden Tag.": "pt-b-464-ex2",
    "Ich bin noch nicht sicher.": "pt-t-502-ex1",
    "Ich bin noch nicht sicher. Danke.": "pt-t-502-ex2",
    "Wir klären den Termin.": "pt-p-458-ex1",
    "Wir klären den Termin. Danke.": "pt-p-458-ex2",
    "Ich fahre morgen mit dem Rad zum Supermarkt.": "pt-d-435-ex1",
    "Ich fahre morgen mit dem Rad zum Supermarkt. Danke.": "pt-d-435-ex2",
    "Mein Bruder liest.": "pt-b-465-ex1",
    "Mein Bruder liest jeden Tag.": "pt-b-465-ex2",
    "Ich bin aus Korea.": "pt-t-503-ex1",
    "Ich bin aus Korea. Danke.": "pt-t-503-ex2",
    "Wir klären das Angebot.": "pt-p-459-ex1",
    "Wir klären das Angebot. Danke.": "pt-p-459-ex2",
    "Ich fahre morgen mit dem Rad zur Apotheke.": "pt-d-436-ex1",
    "Ich fahre morgen mit dem Rad zur Apotheke. Danke.": "pt-d-436-ex2",
    "Mein Bruder fährt.": "pt-b-466-ex1",
    "Mein Bruder fährt jeden Tag.": "pt-b-466-ex2",
    "Ich bin aus Deutschland.": "pt-t-504-ex1",
    "Ich bin aus Deutschland. Danke.": "pt-t-504-ex2",
    "Wir klären die Lieferung.": "pt-p-460-ex1",
    "Wir klären die Lieferung. Danke.": "pt-p-460-ex2",
    "Ich fahre morgen mit dem Rad nach Hause.": "pt-d-437-ex1",
    "Ich fahre morgen mit dem Rad nach Hause. Danke.": "pt-d-437-ex2",
    "Mein Bruder kommt.": "pt-b-467-ex1",
    "Mein Bruder kommt jeden Tag.": "pt-b-467-ex2",
    "Ist eine Apotheke in der Nähe?": "pt-t-505-ex1",
    "Entschuldigung, ist eine Apotheke in der Nähe?": "pt-t-505-ex2",
    "Wir klären die Rechnung.": "pt-p-461-ex1",
    "Wir klären die Rechnung. Danke.": "pt-p-461-ex2",
    "Ich fahre morgen mit dem Rad ins Büro.": "pt-d-438-ex1",
    "Ich fahre morgen mit dem Rad ins Büro. Danke.": "pt-d-438-ex2",
    "Mein Bruder geht.": "pt-b-468-ex1",
    "Mein Bruder geht jeden Tag.": "pt-b-468-ex2",
    "Ist eine Toilette in der Nähe?": "pt-t-506-ex1",
    "Entschuldigung, ist eine Toilette in der Nähe?": "pt-t-506-ex2",
    "Wir klären den Vertrag.": "pt-p-462-ex1",
    "Wir klären den Vertrag. Danke.": "pt-p-462-ex2",
    "Ich fahre morgen mit dem Bus zum Bahnhof.": "pt-d-439-ex1",
    "Ich fahre morgen mit dem Bus zum Bahnhof. Danke.": "pt-d-439-ex2",
    "Meine Schwester arbeitet.": "pt-b-469-ex1",
    "Meine Schwester arbeitet jeden Tag.": "pt-b-469-ex2",
    "Ist ein Supermarkt in der Nähe?": "pt-t-507-ex1",
    "Entschuldigung, ist ein Supermarkt in der Nähe?": "pt-t-507-ex2",
    "Wir klären das Meeting.": "pt-p-463-ex1",
    "Wir klären das Meeting. Danke.": "pt-p-463-ex2",
    "Ich fahre morgen mit dem Bus in die Innenstadt.": "pt-d-440-ex1",
    "Ich fahre morgen mit dem Bus in die Innenstadt. Danke.": "pt-d-440-ex2",
    "Meine Schwester wohnt.": "pt-b-470-ex1",
    "Meine Schwester wohnt jeden Tag.": "pt-b-470-ex2",
    "Ist eine Haltestelle in der Nähe?": "pt-t-508-ex1",
    "Entschuldigung, ist eine Haltestelle in der Nähe?": "pt-t-508-ex2",
    "Wir klären die Bestellung.": "pt-p-464-ex1",
    "Wir klären die Bestellung. Danke.": "pt-p-464-ex2",
    "Ich fahre morgen mit dem Bus zum Supermarkt.": "pt-d-441-ex1",
    "Ich fahre morgen mit dem Bus zum Supermarkt. Danke.": "pt-d-441-ex2",
    "Meine Schwester spielt.": "pt-b-471-ex1",
    "Meine Schwester spielt jeden Tag.": "pt-b-471-ex2",
    "Ist ein Geldautomat in der Nähe?": "pt-t-509-ex1",
    "Entschuldigung, ist ein Geldautomat in der Nähe?": "pt-t-509-ex2",
    "Wir klären den Zeitplan.": "pt-p-465-ex1",
    "Wir klären den Zeitplan. Danke.": "pt-p-465-ex2",
    "Ich fahre morgen mit dem Bus zur Apotheke.": "pt-d-442-ex1",
    "Ich fahre morgen mit dem Bus zur Apotheke. Danke.": "pt-d-442-ex2",
    "Meine Schwester lernt.": "pt-b-472-ex1",
    "Meine Schwester lernt jeden Tag.": "pt-b-472-ex2",
    "Ist ein Restaurant in der Nähe?": "pt-t-510-ex1",
    "Entschuldigung, ist ein Restaurant in der Nähe?": "pt-t-510-ex2",
    "Wir klären die Details.": "pt-p-466-ex1",
    "Wir klären die Details. Danke.": "pt-p-466-ex2",
    "Ich fahre morgen mit dem Bus nach Hause.": "pt-d-443-ex1",
    "Ich fahre morgen mit dem Bus nach Hause. Danke.": "pt-d-443-ex2",
    "Meine Schwester kocht.": "pt-b-473-ex1",
    "Meine Schwester kocht jeden Tag.": "pt-b-473-ex2",
    "Ist ein Hotel in der Nähe?": "pt-t-511-ex1",
    "Entschuldigung, ist ein Hotel in der Nähe?": "pt-t-511-ex2",
    "Wir klären die Aufgabe.": "pt-p-467-ex1",
    "Wir klären die Aufgabe. Danke.": "pt-p-467-ex2",
    "Ich fahre morgen mit dem Bus ins Büro.": "pt-d-444-ex1",
    "Ich fahre morgen mit dem Bus ins Büro. Danke.": "pt-d-444-ex2",
    "Meine Schwester tanzt.": "pt-b-474-ex1",
    "Meine Schwester tanzt jeden Tag.": "pt-b-474-ex2",
    "Ist ein Taxi in der Nähe?": "pt-t-512-ex1",
    "Entschuldigung, ist ein Taxi in der Nähe?": "pt-t-512-ex2",
    "Könnten wir den Termin besprechen?": "pt-p-468-ex1",
    "Entschuldigung, könnten wir den Termin besprechen?": "pt-p-468-ex2",
    "Ich fahre morgen mit dem Auto zum Bahnhof.": "pt-d-445-ex1",
    "Ich fahre morgen mit dem Auto zum Bahnhof. Danke.": "pt-d-445-ex2",
    "Meine Schwester singt.": "pt-b-475-ex1",
    "Meine Schwester singt jeden Tag.": "pt-b-475-ex2",
    "Ist eine Bank in der Nähe?": "pt-t-513-ex1",
    "Entschuldigung, ist eine Bank in der Nähe?": "pt-t-513-ex2",
    "Könnten wir den Termin planen?": "pt-p-469-ex1",
    "Entschuldigung, könnten wir den Termin planen?": "pt-p-469-ex2",
    "Ich fahre morgen mit dem Auto in die Innenstadt.": "pt-d-446-ex1",
    "Ich fahre morgen mit dem Auto in die Innenstadt. Danke.": "pt-d-446-ex2",
    "Meine Schwester schläft.": "pt-b-476-ex1",
    "Meine Schwester schläft jeden Tag.": "pt-b-476-ex2",
    "Ist ein Kiosk in der Nähe?": "pt-t-514-ex1",
    "Entschuldigung, ist ein Kiosk in der Nähe?": "pt-t-514-ex2",
    "Könnten wir den Termin vereinbaren?": "pt-p-470-ex1",
    "Entschuldigung, könnten wir den Termin vereinbaren?": "pt-p-470-ex2",
    "Ich fahre morgen mit dem Auto zum Supermarkt.": "pt-d-447-ex1",
    "Ich fahre morgen mit dem Auto zum Supermarkt. Danke.": "pt-d-447-ex2",
    "Meine Schwester liest.": "pt-b-477-ex1",
    "Meine Schwester liest jeden Tag.": "pt-b-477-ex2",
    "Ist ein Parkhaus in der Nähe?": "pt-t-515-ex1",
    "Entschuldigung, ist ein Parkhaus in der Nähe?": "pt-t-515-ex2",
    "Könnten wir den Termin prüfen?": "pt-p-471-ex1",
    "Entschuldigung, könnten wir den Termin prüfen?": "pt-p-471-ex2",
    "Ich fahre morgen mit dem Auto zur Apotheke.": "pt-d-448-ex1",
    "Ich fahre morgen mit dem Auto zur Apotheke. Danke.": "pt-d-448-ex2",
    "Meine Schwester fährt.": "pt-b-478-ex1",
    "Meine Schwester fährt jeden Tag.": "pt-b-478-ex2",
    "Ist ein Bäcker in der Nähe?": "pt-t-516-ex1",
    "Entschuldigung, ist ein Bäcker in der Nähe?": "pt-t-516-ex2",
    "Könnten wir den Termin bestätigen?": "pt-p-472-ex1",
    "Entschuldigung, könnten wir den Termin bestätigen?": "pt-p-472-ex2",
    "Ich fahre morgen mit dem Auto nach Hause.": "pt-d-449-ex1",
    "Ich fahre morgen mit dem Auto nach Hause. Danke.": "pt-d-449-ex2",
    "Meine Schwester kommt.": "pt-b-479-ex1",
    "Meine Schwester kommt jeden Tag.": "pt-b-479-ex2",
    "Ich fahre mit dem Zug nach Hause.": "pt-t-517-ex1",
    "Ich fahre mit dem Zug nach Hause. Danke.": "pt-t-517-ex2",
    "Könnten wir den Termin verschieben?": "pt-p-473-ex1",
    "Entschuldigung, könnten wir den Termin verschieben?": "pt-p-473-ex2",
    "Ich fahre morgen mit dem Auto ins Büro.": "pt-d-450-ex1",
    "Ich fahre morgen mit dem Auto ins Büro. Danke.": "pt-d-450-ex2",
    "Meine Schwester geht.": "pt-b-480-ex1",
    "Meine Schwester geht jeden Tag.": "pt-b-480-ex2",
    "Ich fahre mit dem Zug in die Stadt.": "pt-t-518-ex1",
    "Ich fahre mit dem Zug in die Stadt. Danke.": "pt-t-518-ex2",
    "Könnten wir den Termin organisieren?": "pt-p-474-ex1",
    "Entschuldigung, könnten wir den Termin organisieren?": "pt-p-474-ex2",
    "Ich fahre morgen zu Fuß zum Bahnhof.": "pt-d-451-ex1",
    "Ich fahre morgen zu Fuß zum Bahnhof. Danke.": "pt-d-451-ex2",
    "Mein Vater arbeitet.": "pt-b-481-ex1",
    "Mein Vater arbeitet jeden Tag.": "pt-b-481-ex2",
    "Ich fahre mit dem Zug zum Hotel.": "pt-t-519-ex1",
    "Ich fahre mit dem Zug zum Hotel. Danke.": "pt-t-519-ex2",
    "Könnten wir den Termin vorbereiten?": "pt-p-475-ex1",
    "Entschuldigung, könnten wir den Termin vorbereiten?": "pt-p-475-ex2",
    "Ich fahre morgen zu Fuß in die Innenstadt.": "pt-d-452-ex1",
    "Ich fahre morgen zu Fuß in die Innenstadt. Danke.": "pt-d-452-ex2",
    "Mein Vater wohnt.": "pt-b-482-ex1",
    "Mein Vater wohnt jeden Tag.": "pt-b-482-ex2",
    "Ich fahre mit dem Zug zum Flughafen.": "pt-t-520-ex1",
    "Ich fahre mit dem Zug zum Flughafen. Danke.": "pt-t-520-ex2",
    "Könnten wir den Termin erledigen?": "pt-p-476-ex1",
    "Entschuldigung, könnten wir den Termin erledigen?": "pt-p-476-ex2",
    "Ich fahre morgen zu Fuß zum Supermarkt.": "pt-d-453-ex1",
    "Ich fahre morgen zu Fuß zum Supermarkt. Danke.": "pt-d-453-ex2",
    "Mein Vater spielt.": "pt-b-483-ex1",
    "Mein Vater spielt jeden Tag.": "pt-b-483-ex2",
    "Ich fahre mit dem Zug zum Bahnhof.": "pt-t-521-ex1",
    "Ich fahre mit dem Zug zum Bahnhof. Danke.": "pt-t-521-ex2",
    "Könnten wir den Termin klären?": "pt-p-477-ex1",
    "Entschuldigung, könnten wir den Termin klären?": "pt-p-477-ex2",
    "Ich fahre morgen zu Fuß zur Apotheke.": "pt-d-454-ex1",
    "Ich fahre morgen zu Fuß zur Apotheke. Danke.": "pt-d-454-ex2",
    "Mein Vater lernt.": "pt-b-484-ex1",
    "Mein Vater lernt jeden Tag.": "pt-b-484-ex2",
    "Ich fahre mit dem Bus nach Hause.": "pt-t-522-ex1",
    "Ich fahre mit dem Bus nach Hause. Danke.": "pt-t-522-ex2",
    "Könnten wir das Angebot besprechen?": "pt-p-478-ex1",
    "Entschuldigung, könnten wir das Angebot besprechen?": "pt-p-478-ex2",
    "Ich fahre morgen zu Fuß nach Hause.": "pt-d-455-ex1",
    "Ich fahre morgen zu Fuß nach Hause. Danke.": "pt-d-455-ex2",
    "Mein Vater kocht.": "pt-b-485-ex1",
    "Mein Vater kocht jeden Tag.": "pt-b-485-ex2",
    "Ich fahre mit dem Bus in die Stadt.": "pt-t-523-ex1",
    "Ich fahre mit dem Bus in die Stadt. Danke.": "pt-t-523-ex2",
    "Könnten wir das Angebot planen?": "pt-p-479-ex1",
    "Entschuldigung, könnten wir das Angebot planen?": "pt-p-479-ex2",
    "Ich fahre morgen zu Fuß ins Büro.": "pt-d-456-ex1",
    "Ich fahre morgen zu Fuß ins Büro. Danke.": "pt-d-456-ex2",
    "Mein Vater tanzt.": "pt-b-486-ex1",
    "Mein Vater tanzt jeden Tag.": "pt-b-486-ex2",
    "Ich fahre mit dem Bus zum Hotel.": "pt-t-524-ex1",
    "Ich fahre mit dem Bus zum Hotel. Danke.": "pt-t-524-ex2",
    "Könnten wir das Angebot vereinbaren?": "pt-p-480-ex1",
    "Entschuldigung, könnten wir das Angebot vereinbaren?": "pt-p-480-ex2",
    "Ich fahre am Montag mit dem Rad zum Bahnhof.": "pt-d-457-ex1",
    "Ich fahre am Montag mit dem Rad zum Bahnhof. Danke.": "pt-d-457-ex2",
    "Mein Vater singt.": "pt-b-487-ex1",
    "Mein Vater singt jeden Tag.": "pt-b-487-ex2",
    "Mein Vater schläft.": "pt-b-488-ex1",
    "Mein Vater schläft jeden Tag.": "pt-b-488-ex2",
    "Ich fahre mit dem Bus zum Flughafen.": "pt-t-525-ex1",
    "Ich fahre mit dem Bus zum Flughafen. Danke.": "pt-t-525-ex2",
    "Könnten wir das Angebot prüfen?": "pt-p-481-ex1",
    "Entschuldigung, könnten wir das Angebot prüfen?": "pt-p-481-ex2",
    "Ich fahre am Montag mit dem Rad in die Innenstadt.": "pt-d-458-ex1",
    "Ich fahre am Montag mit dem Rad in die Innenstadt. Danke.": "pt-d-458-ex2",
    "Mein Vater liest.": "pt-b-489-ex1",
    "Mein Vater liest jeden Tag.": "pt-b-489-ex2",
    "Ich fahre mit dem Bus zum Bahnhof.": "pt-t-526-ex1",
    "Ich fahre mit dem Bus zum Bahnhof. Danke.": "pt-t-526-ex2",
    "Könnten wir das Angebot bestätigen?": "pt-p-482-ex1",
    "Entschuldigung, könnten wir das Angebot bestätigen?": "pt-p-482-ex2",
    "Ich fahre am Montag mit dem Rad zum Supermarkt.": "pt-d-459-ex1",
    "Ich fahre am Montag mit dem Rad zum Supermarkt. Danke.": "pt-d-459-ex2",
    "Mein Vater fährt.": "pt-b-490-ex1",
    "Mein Vater fährt jeden Tag.": "pt-b-490-ex2",
    "Ich fahre mit der U-Bahn nach Berlin.": "pt-t-527-ex1",
    "Ich fahre mit der U-Bahn nach Berlin. Danke.": "pt-t-527-ex2",
    "Könnten wir das Angebot verschieben?": "pt-p-483-ex1",
    "Entschuldigung, könnten wir das Angebot verschieben?": "pt-p-483-ex2",
    "Ich fahre am Montag mit dem Rad zur Apotheke.": "pt-d-460-ex1",
    "Ich fahre am Montag mit dem Rad zur Apotheke. Danke.": "pt-d-460-ex2",
    "Mein Vater kommt.": "pt-b-491-ex1",
    "Mein Vater kommt jeden Tag.": "pt-b-491-ex2",
    "Ich fahre mit der U-Bahn nach München.": "pt-t-528-ex1",
    "Ich fahre mit der U-Bahn nach München. Danke.": "pt-t-528-ex2",
    "Könnten wir das Angebot organisieren?": "pt-p-484-ex1",
    "Entschuldigung, könnten wir das Angebot organisieren?": "pt-p-484-ex2",
    "Ich fahre am Montag mit dem Rad nach Hause.": "pt-d-461-ex1",
    "Ich fahre am Montag mit dem Rad nach Hause. Danke.": "pt-d-461-ex2",
    "Mein Vater geht.": "pt-b-492-ex1",
    "Mein Vater geht jeden Tag.": "pt-b-492-ex2",
    "Ich fahre mit der U-Bahn nach Wien.": "pt-t-529-ex1",
    "Ich fahre mit der U-Bahn nach Wien. Danke.": "pt-t-529-ex2",
    "Könnten wir das Angebot vorbereiten?": "pt-p-485-ex1",
    "Entschuldigung, könnten wir das Angebot vorbereiten?": "pt-p-485-ex2",
    "Ich fahre am Montag mit dem Rad ins Büro.": "pt-d-462-ex1",
    "Ich fahre am Montag mit dem Rad ins Büro. Danke.": "pt-d-462-ex2",
    "Meine Mutter arbeitet.": "pt-b-493-ex1",
    "Meine Mutter arbeitet jeden Tag.": "pt-b-493-ex2",
    "Ich fahre mit der U-Bahn nach Hause.": "pt-t-530-ex1",
    "Ich fahre mit der U-Bahn nach Hause. Danke.": "pt-t-530-ex2",
    "Könnten wir das Angebot erledigen?": "pt-p-486-ex1",
    "Entschuldigung, könnten wir das Angebot erledigen?": "pt-p-486-ex2",
    "Ich fahre am Montag mit dem Bus zum Bahnhof.": "pt-d-463-ex1",
    "Ich fahre am Montag mit dem Bus zum Bahnhof. Danke.": "pt-d-463-ex2",
    "Meine Mutter wohnt.": "pt-b-494-ex1",
    "Meine Mutter wohnt jeden Tag.": "pt-b-494-ex2",
    "Ich fahre mit der U-Bahn in die Stadt.": "pt-t-531-ex1",
    "Ich fahre mit der U-Bahn in die Stadt. Danke.": "pt-t-531-ex2",
    "Könnten wir das Angebot klären?": "pt-p-487-ex1",
    "Entschuldigung, könnten wir das Angebot klären?": "pt-p-487-ex2",
    "Ich fahre am Montag mit dem Bus in die Innenstadt.": "pt-d-464-ex1",
    "Ich fahre am Montag mit dem Bus in die Innenstadt. Danke.": "pt-d-464-ex2",
    "Meine Mutter spielt.": "pt-b-495-ex1",
    "Meine Mutter spielt jeden Tag.": "pt-b-495-ex2",
    "Ich fahre mit der U-Bahn zum Hotel.": "pt-t-532-ex1",
    "Ich fahre mit der U-Bahn zum Hotel. Danke.": "pt-t-532-ex2",
    "Könnten wir die Lieferung besprechen?": "pt-p-488-ex1",
    "Entschuldigung, könnten wir die Lieferung besprechen?": "pt-p-488-ex2",
    "Ich fahre am Montag mit dem Bus zum Supermarkt.": "pt-d-465-ex1",
    "Ich fahre am Montag mit dem Bus zum Supermarkt. Danke.": "pt-d-465-ex2",
    "Meine Mutter lernt.": "pt-b-496-ex1",
    "Meine Mutter lernt jeden Tag.": "pt-b-496-ex2",
    "Ich fahre mit der U-Bahn zum Flughafen.": "pt-t-533-ex1",
    "Ich fahre mit der U-Bahn zum Flughafen. Danke.": "pt-t-533-ex2",
    "Könnten wir die Lieferung planen?": "pt-p-489-ex1",
    "Entschuldigung, könnten wir die Lieferung planen?": "pt-p-489-ex2",
    "Ich fahre am Montag mit dem Bus zur Apotheke.": "pt-d-466-ex1",
    "Ich fahre am Montag mit dem Bus zur Apotheke. Danke.": "pt-d-466-ex2",
    "Meine Mutter kocht.": "pt-b-497-ex1",
    "Meine Mutter kocht jeden Tag.": "pt-b-497-ex2",
    "Ich fahre mit der U-Bahn zum Bahnhof.": "pt-t-534-ex1",
    "Ich fahre mit der U-Bahn zum Bahnhof. Danke.": "pt-t-534-ex2",
    "Könnten wir die Lieferung vereinbaren?": "pt-p-490-ex1",
    "Entschuldigung, könnten wir die Lieferung vereinbaren?": "pt-p-490-ex2",
    "Ich fahre am Montag mit dem Bus nach Hause.": "pt-d-467-ex1",
    "Ich fahre am Montag mit dem Bus nach Hause. Danke.": "pt-d-467-ex2",
    "Meine Mutter tanzt.": "pt-b-498-ex1",
    "Meine Mutter tanzt jeden Tag.": "pt-b-498-ex2",
    "Ich fahre mit dem Taxi nach Berlin.": "pt-t-535-ex1",
    "Ich fahre mit dem Taxi nach Berlin. Danke.": "pt-t-535-ex2",
    "Könnten wir die Lieferung prüfen?": "pt-p-491-ex1",
    "Entschuldigung, könnten wir die Lieferung prüfen?": "pt-p-491-ex2",
    "Ich fahre am Montag mit dem Bus ins Büro.": "pt-d-468-ex1",
    "Ich fahre am Montag mit dem Bus ins Büro. Danke.": "pt-d-468-ex2",
    "Meine Mutter singt.": "pt-b-499-ex1",
    "Meine Mutter singt jeden Tag.": "pt-b-499-ex2",
    "Ich fahre mit dem Taxi nach München.": "pt-t-536-ex1",
    "Ich fahre mit dem Taxi nach München. Danke.": "pt-t-536-ex2",
    "Könnten wir die Lieferung bestätigen?": "pt-p-492-ex1",
    "Entschuldigung, könnten wir die Lieferung bestätigen?": "pt-p-492-ex2",
    "Ich fahre am Montag mit dem Auto zum Bahnhof.": "pt-d-469-ex1",
    "Ich fahre am Montag mit dem Auto zum Bahnhof. Danke.": "pt-d-469-ex2",
    "Meine Mutter schläft.": "pt-b-500-ex1",
    "Meine Mutter schläft jeden Tag.": "pt-b-500-ex2",
    "Ich fahre mit dem Taxi nach Wien.": "pt-t-537-ex1",
    "Ich fahre mit dem Taxi nach Wien. Danke.": "pt-t-537-ex2",
    "Könnten wir die Lieferung verschieben?": "pt-p-493-ex1",
    "Entschuldigung, könnten wir die Lieferung verschieben?": "pt-p-493-ex2",
    "Ich fahre am Montag mit dem Auto in die Innenstadt.": "pt-d-470-ex1",
    "Ich fahre am Montag mit dem Auto in die Innenstadt. Danke.": "pt-d-470-ex2",
    "Meine Mutter liest.": "pt-b-501-ex1",
    "Meine Mutter liest jeden Tag.": "pt-b-501-ex2",
    "Ich fahre mit dem Taxi nach Hause.": "pt-t-538-ex1",
    "Ich fahre mit dem Taxi nach Hause. Danke.": "pt-t-538-ex2",
    "Könnten wir die Lieferung organisieren?": "pt-p-494-ex1",
    "Entschuldigung, könnten wir die Lieferung organisieren?": "pt-p-494-ex2",
    "Ich fahre am Montag mit dem Auto zum Supermarkt.": "pt-d-471-ex1",
    "Ich fahre am Montag mit dem Auto zum Supermarkt. Danke.": "pt-d-471-ex2",
    "Meine Mutter fährt.": "pt-b-502-ex1",
    "Meine Mutter fährt jeden Tag.": "pt-b-502-ex2",
    "Ich fahre mit dem Taxi in die Stadt.": "pt-t-539-ex1",
    "Ich fahre mit dem Taxi in die Stadt. Danke.": "pt-t-539-ex2",
    "Könnten wir die Lieferung vorbereiten?": "pt-p-495-ex1",
    "Entschuldigung, könnten wir die Lieferung vorbereiten?": "pt-p-495-ex2",
    "Ich fahre am Montag mit dem Auto zur Apotheke.": "pt-d-472-ex1",
    "Ich fahre am Montag mit dem Auto zur Apotheke. Danke.": "pt-d-472-ex2",
    "Meine Mutter kommt.": "pt-b-503-ex1",
    "Meine Mutter kommt jeden Tag.": "pt-b-503-ex2",
    "Ich fahre mit dem Taxi zum Hotel.": "pt-t-540-ex1",
    "Ich fahre mit dem Taxi zum Hotel. Danke.": "pt-t-540-ex2",
    "Könnten wir die Lieferung erledigen?": "pt-p-496-ex1",
    "Entschuldigung, könnten wir die Lieferung erledigen?": "pt-p-496-ex2",
    "Ich fahre am Montag mit dem Auto nach Hause.": "pt-d-473-ex1",
    "Ich fahre am Montag mit dem Auto nach Hause. Danke.": "pt-d-473-ex2",
    "Meine Mutter geht.": "pt-b-504-ex1",
    "Meine Mutter geht jeden Tag.": "pt-b-504-ex2",
    "Ich fahre mit dem Taxi zum Flughafen.": "pt-t-541-ex1",
    "Ich fahre mit dem Taxi zum Flughafen. Danke.": "pt-t-541-ex2",
    "Könnten wir die Lieferung klären?": "pt-p-497-ex1",
    "Entschuldigung, könnten wir die Lieferung klären?": "pt-p-497-ex2",
    "Ich fahre am Montag mit dem Auto ins Büro.": "pt-d-474-ex1",
    "Ich fahre am Montag mit dem Auto ins Büro. Danke.": "pt-d-474-ex2",
    "Mein Freund arbeitet.": "pt-b-505-ex1",
    "Mein Freund arbeitet jeden Tag.": "pt-b-505-ex2",
    "Ich fahre mit dem Taxi zum Bahnhof.": "pt-t-542-ex1",
    "Ich fahre mit dem Taxi zum Bahnhof. Danke.": "pt-t-542-ex2",
    "Könnten wir die Rechnung besprechen?": "pt-p-498-ex1",
    "Entschuldigung, könnten wir die Rechnung besprechen?": "pt-p-498-ex2",
    "Ich fahre am Montag zu Fuß zum Bahnhof.": "pt-d-475-ex1",
    "Ich fahre am Montag zu Fuß zum Bahnhof. Danke.": "pt-d-475-ex2",
    "Mein Freund wohnt.": "pt-b-506-ex1",
    "Mein Freund wohnt jeden Tag.": "pt-b-506-ex2",
    "Ich fahre mit dem Auto nach Berlin.": "pt-t-543-ex1",
    "Ich fahre mit dem Auto nach Berlin. Danke.": "pt-t-543-ex2",
    "Könnten wir die Rechnung planen?": "pt-p-499-ex1",
    "Entschuldigung, könnten wir die Rechnung planen?": "pt-p-499-ex2",
    "Ich fahre am Montag zu Fuß in die Innenstadt.": "pt-d-476-ex1",
    "Ich fahre am Montag zu Fuß in die Innenstadt. Danke.": "pt-d-476-ex2",
    "Mein Freund spielt.": "pt-b-507-ex1",
    "Mein Freund spielt jeden Tag.": "pt-b-507-ex2",
    "Ich fahre mit dem Auto nach München.": "pt-t-544-ex1",
    "Ich fahre mit dem Auto nach München. Danke.": "pt-t-544-ex2",
    "Könnten wir die Rechnung vereinbaren?": "pt-p-500-ex1",
    "Entschuldigung, könnten wir die Rechnung vereinbaren?": "pt-p-500-ex2",
    "Ich fahre am Montag zu Fuß zum Supermarkt.": "pt-d-477-ex1",
    "Ich fahre am Montag zu Fuß zum Supermarkt. Danke.": "pt-d-477-ex2",
    "Mein Freund lernt.": "pt-b-508-ex1",
    "Mein Freund lernt jeden Tag.": "pt-b-508-ex2",
    "Ich fahre mit dem Auto nach Wien.": "pt-t-545-ex1",
    "Ich fahre mit dem Auto nach Wien. Danke.": "pt-t-545-ex2",
    "Könnten wir die Rechnung prüfen?": "pt-p-501-ex1",
    "Entschuldigung, könnten wir die Rechnung prüfen?": "pt-p-501-ex2",
    "Ich fahre am Montag zu Fuß zur Apotheke.": "pt-d-478-ex1",
    "Ich fahre am Montag zu Fuß zur Apotheke. Danke.": "pt-d-478-ex2",
    "Mein Freund kocht.": "pt-b-509-ex1",
    "Mein Freund kocht jeden Tag.": "pt-b-509-ex2",
    "Ich fahre mit dem Auto nach Hause.": "pt-t-546-ex1",
    "Ich fahre mit dem Auto nach Hause. Danke.": "pt-t-546-ex2",
    "Könnten wir die Rechnung bestätigen?": "pt-p-502-ex1",
    "Entschuldigung, könnten wir die Rechnung bestätigen?": "pt-p-502-ex2",
    "Ich fahre am Montag zu Fuß nach Hause.": "pt-d-479-ex1",
    "Ich fahre am Montag zu Fuß nach Hause. Danke.": "pt-d-479-ex2",
    "Mein Freund tanzt.": "pt-b-510-ex1",
    "Mein Freund tanzt jeden Tag.": "pt-b-510-ex2",
    "Ich fahre mit dem Auto in die Stadt.": "pt-t-547-ex1",
    "Ich fahre mit dem Auto in die Stadt. Danke.": "pt-t-547-ex2",
    "Könnten wir die Rechnung verschieben?": "pt-p-503-ex1",
    "Entschuldigung, könnten wir die Rechnung verschieben?": "pt-p-503-ex2",
    "Ich fahre am Montag zu Fuß ins Büro.": "pt-d-480-ex1",
    "Ich fahre am Montag zu Fuß ins Büro. Danke.": "pt-d-480-ex2",
    "Mein Freund singt.": "pt-b-511-ex1",
    "Mein Freund singt jeden Tag.": "pt-b-511-ex2",
    "Ich fahre mit dem Auto zum Hotel.": "pt-t-548-ex1",
    "Ich fahre mit dem Auto zum Hotel. Danke.": "pt-t-548-ex2",
    "Könnten wir die Rechnung organisieren?": "pt-p-504-ex1",
    "Entschuldigung, könnten wir die Rechnung organisieren?": "pt-p-504-ex2",
    "Ich fahre am Freitag mit dem Rad zum Bahnhof.": "pt-d-481-ex1",
    "Ich fahre am Freitag mit dem Rad zum Bahnhof. Danke.": "pt-d-481-ex2",
    "Mein Freund schläft.": "pt-b-512-ex1",
    "Mein Freund schläft jeden Tag.": "pt-b-512-ex2",
    "Ich fahre mit dem Auto zum Flughafen.": "pt-t-549-ex1",
    "Ich fahre mit dem Auto zum Flughafen. Danke.": "pt-t-549-ex2",
    "Könnten wir die Rechnung vorbereiten?": "pt-p-505-ex1",
    "Entschuldigung, könnten wir die Rechnung vorbereiten?": "pt-p-505-ex2",
    "Ich fahre am Freitag mit dem Rad in die Innenstadt.": "pt-d-482-ex1",
    "Ich fahre am Freitag mit dem Rad in die Innenstadt. Danke.": "pt-d-482-ex2",
    "Mein Freund liest.": "pt-b-513-ex1",
    "Mein Freund liest jeden Tag.": "pt-b-513-ex2",
    "Ich fahre mit dem Auto zum Bahnhof.": "pt-t-550-ex1",
    "Ich fahre mit dem Auto zum Bahnhof. Danke.": "pt-t-550-ex2",
    "Könnten wir die Rechnung erledigen?": "pt-p-506-ex1",
    "Entschuldigung, könnten wir die Rechnung erledigen?": "pt-p-506-ex2",
    "Ich fahre am Freitag mit dem Rad zum Supermarkt.": "pt-d-483-ex1",
    "Ich fahre am Freitag mit dem Rad zum Supermarkt. Danke.": "pt-d-483-ex2",
    "Mein Freund fährt.": "pt-b-514-ex1",
    "Mein Freund fährt jeden Tag.": "pt-b-514-ex2",
    "Ich fahre mit dem Fahrrad nach Berlin.": "pt-t-551-ex1",
    "Ich fahre mit dem Fahrrad nach Berlin. Danke.": "pt-t-551-ex2",
    "Könnten wir die Rechnung klären?": "pt-p-507-ex1",
    "Entschuldigung, könnten wir die Rechnung klären?": "pt-p-507-ex2",
    "Ich fahre am Freitag mit dem Rad zur Apotheke.": "pt-d-484-ex1",
    "Ich fahre am Freitag mit dem Rad zur Apotheke. Danke.": "pt-d-484-ex2",
    "Mein Freund kommt.": "pt-b-515-ex1",
    "Mein Freund kommt jeden Tag.": "pt-b-515-ex2",
    "Ich fahre mit dem Fahrrad nach München.": "pt-t-552-ex1",
    "Ich fahre mit dem Fahrrad nach München. Danke.": "pt-t-552-ex2",
    "Könnten wir den Vertrag besprechen?": "pt-p-508-ex1",
    "Entschuldigung, könnten wir den Vertrag besprechen?": "pt-p-508-ex2",
    "Ich fahre am Freitag mit dem Rad nach Hause.": "pt-d-485-ex1",
    "Ich fahre am Freitag mit dem Rad nach Hause. Danke.": "pt-d-485-ex2",
    "Mein Freund geht.": "pt-b-516-ex1",
    "Mein Freund geht jeden Tag.": "pt-b-516-ex2",
    "Ich fahre mit dem Fahrrad nach Wien.": "pt-t-553-ex1",
    "Ich fahre mit dem Fahrrad nach Wien. Danke.": "pt-t-553-ex2",
    "Könnten wir den Vertrag planen?": "pt-p-509-ex1",
    "Entschuldigung, könnten wir den Vertrag planen?": "pt-p-509-ex2",
    "Ich fahre am Freitag mit dem Rad ins Büro.": "pt-d-486-ex1",
    "Ich fahre am Freitag mit dem Rad ins Büro. Danke.": "pt-d-486-ex2",
    "Meine Freundin arbeitet.": "pt-b-517-ex1",
    "Meine Freundin arbeitet jeden Tag.": "pt-b-517-ex2",
    "Ich fahre mit dem Fahrrad nach Hause.": "pt-t-554-ex1",
    "Ich fahre mit dem Fahrrad nach Hause. Danke.": "pt-t-554-ex2",
    "Könnten wir den Vertrag vereinbaren?": "pt-p-510-ex1",
    "Entschuldigung, könnten wir den Vertrag vereinbaren?": "pt-p-510-ex2",
    "Ich fahre am Freitag mit dem Bus zum Bahnhof.": "pt-d-487-ex1",
    "Ich fahre am Freitag mit dem Bus zum Bahnhof. Danke.": "pt-d-487-ex2",
    "Meine Freundin wohnt.": "pt-b-518-ex1",
    "Meine Freundin wohnt jeden Tag.": "pt-b-518-ex2",
    "Ich fahre mit dem Fahrrad in die Stadt.": "pt-t-555-ex1",
    "Ich fahre mit dem Fahrrad in die Stadt. Danke.": "pt-t-555-ex2",
    "Könnten wir den Vertrag prüfen?": "pt-p-511-ex1",
    "Entschuldigung, könnten wir den Vertrag prüfen?": "pt-p-511-ex2",
    "Ich fahre am Freitag mit dem Bus in die Innenstadt.": "pt-d-488-ex1",
    "Ich fahre am Freitag mit dem Bus in die Innenstadt. Danke.": "pt-d-488-ex2",
    "Meine Freundin spielt.": "pt-b-519-ex1",
    "Meine Freundin spielt jeden Tag.": "pt-b-519-ex2",
    "Ich fahre mit dem Fahrrad zum Hotel.": "pt-t-556-ex1",
    "Ich fahre mit dem Fahrrad zum Hotel. Danke.": "pt-t-556-ex2",
    "Könnten wir den Vertrag bestätigen?": "pt-p-512-ex1",
    "Entschuldigung, könnten wir den Vertrag bestätigen?": "pt-p-512-ex2",
    "Ich fahre am Freitag mit dem Bus zum Supermarkt.": "pt-d-489-ex1",
    "Ich fahre am Freitag mit dem Bus zum Supermarkt. Danke.": "pt-d-489-ex2",
    "Meine Freundin lernt.": "pt-b-520-ex1",
    "Meine Freundin lernt jeden Tag.": "pt-b-520-ex2",
    "Ich fahre mit dem Fahrrad zum Flughafen.": "pt-t-557-ex1",
    "Ich fahre mit dem Fahrrad zum Flughafen. Danke.": "pt-t-557-ex2",
    "Könnten wir den Vertrag verschieben?": "pt-p-513-ex1",
    "Entschuldigung, könnten wir den Vertrag verschieben?": "pt-p-513-ex2",
    "Ich fahre am Freitag mit dem Bus zur Apotheke.": "pt-d-490-ex1",
    "Ich fahre am Freitag mit dem Bus zur Apotheke. Danke.": "pt-d-490-ex2",
    "Meine Freundin kocht.": "pt-b-521-ex1",
    "Meine Freundin kocht jeden Tag.": "pt-b-521-ex2",
    "Ich fahre mit dem Fahrrad zum Bahnhof.": "pt-t-558-ex1",
    "Ich fahre mit dem Fahrrad zum Bahnhof. Danke.": "pt-t-558-ex2",
    "Könnten wir den Vertrag organisieren?": "pt-p-514-ex1",
    "Entschuldigung, könnten wir den Vertrag organisieren?": "pt-p-514-ex2",
    "Ich fahre am Freitag mit dem Bus nach Hause.": "pt-d-491-ex1",
    "Ich fahre am Freitag mit dem Bus nach Hause. Danke.": "pt-d-491-ex2",
    "Meine Freundin tanzt.": "pt-b-522-ex1",
    "Meine Freundin tanzt jeden Tag.": "pt-b-522-ex2",
    "Ich fahre mit dem Flugzeug nach Berlin.": "pt-t-559-ex1",
    "Ich fahre mit dem Flugzeug nach Berlin. Danke.": "pt-t-559-ex2",
    "Könnten wir den Vertrag vorbereiten?": "pt-p-515-ex1",
    "Entschuldigung, könnten wir den Vertrag vorbereiten?": "pt-p-515-ex2",
    "Ich fahre am Freitag mit dem Bus ins Büro.": "pt-d-492-ex1",
    "Ich fahre am Freitag mit dem Bus ins Büro. Danke.": "pt-d-492-ex2",
    "Meine Freundin singt.": "pt-b-523-ex1",
    "Meine Freundin singt jeden Tag.": "pt-b-523-ex2",
    "Ich fahre mit dem Flugzeug nach München.": "pt-t-560-ex1",
    "Ich fahre mit dem Flugzeug nach München. Danke.": "pt-t-560-ex2",
    "Könnten wir den Vertrag erledigen?": "pt-p-516-ex1",
    "Entschuldigung, könnten wir den Vertrag erledigen?": "pt-p-516-ex2",
    "Ich fahre am Freitag mit dem Auto zum Bahnhof.": "pt-d-493-ex1",
    "Ich fahre am Freitag mit dem Auto zum Bahnhof. Danke.": "pt-d-493-ex2",
    "Meine Freundin schläft.": "pt-b-524-ex1",
    "Meine Freundin schläft jeden Tag.": "pt-b-524-ex2",
    "Ich fahre mit dem Flugzeug nach Wien.": "pt-t-561-ex1",
    "Ich fahre mit dem Flugzeug nach Wien. Danke.": "pt-t-561-ex2",
    "Könnten wir den Vertrag klären?": "pt-p-517-ex1",
    "Entschuldigung, könnten wir den Vertrag klären?": "pt-p-517-ex2",
    "Ich fahre am Freitag mit dem Auto in die Innenstadt.": "pt-d-494-ex1",
    "Ich fahre am Freitag mit dem Auto in die Innenstadt. Danke.": "pt-d-494-ex2",
    "Meine Freundin liest.": "pt-b-525-ex1",
    "Meine Freundin liest jeden Tag.": "pt-b-525-ex2",
    "Ich fahre mit dem Flugzeug nach Hause.": "pt-t-562-ex1",
    "Ich fahre mit dem Flugzeug nach Hause. Danke.": "pt-t-562-ex2",
    "Könnten wir das Meeting besprechen?": "pt-p-518-ex1",
    "Entschuldigung, könnten wir das Meeting besprechen?": "pt-p-518-ex2",
    "Ich fahre am Freitag mit dem Auto zum Supermarkt.": "pt-d-495-ex1",
    "Ich fahre am Freitag mit dem Auto zum Supermarkt. Danke.": "pt-d-495-ex2",
    "Meine Freundin fährt.": "pt-b-526-ex1",
    "Meine Freundin fährt jeden Tag.": "pt-b-526-ex2",
    "Ich fahre mit dem Flugzeug in die Stadt.": "pt-t-563-ex1",
    "Ich fahre mit dem Flugzeug in die Stadt. Danke.": "pt-t-563-ex2",
    "Könnten wir das Meeting planen?": "pt-p-519-ex1",
    "Entschuldigung, könnten wir das Meeting planen?": "pt-p-519-ex2",
    "Ich fahre am Freitag mit dem Auto zur Apotheke.": "pt-d-496-ex1",
    "Ich fahre am Freitag mit dem Auto zur Apotheke. Danke.": "pt-d-496-ex2",
    "Meine Freundin kommt.": "pt-b-527-ex1",
    "Meine Freundin kommt jeden Tag.": "pt-b-527-ex2",
    "Ich fahre mit dem Flugzeug zum Hotel.": "pt-t-564-ex1",
    "Ich fahre mit dem Flugzeug zum Hotel. Danke.": "pt-t-564-ex2",
    "Könnten wir das Meeting vereinbaren?": "pt-p-520-ex1",
    "Entschuldigung, könnten wir das Meeting vereinbaren?": "pt-p-520-ex2",
    "Ich fahre am Freitag mit dem Auto nach Hause.": "pt-d-497-ex1",
    "Ich fahre am Freitag mit dem Auto nach Hause. Danke.": "pt-d-497-ex2",
    "Meine Freundin geht.": "pt-b-528-ex1",
    "Meine Freundin geht jeden Tag.": "pt-b-528-ex2",
    "Ich fahre mit dem Flugzeug zum Flughafen.": "pt-t-565-ex1",
    "Ich fahre mit dem Flugzeug zum Flughafen. Danke.": "pt-t-565-ex2",
    "Könnten wir das Meeting prüfen?": "pt-p-521-ex1",
    "Entschuldigung, könnten wir das Meeting prüfen?": "pt-p-521-ex2",
    "Ich fahre am Freitag mit dem Auto ins Büro.": "pt-d-498-ex1",
    "Ich fahre am Freitag mit dem Auto ins Büro. Danke.": "pt-d-498-ex2",
    "Mein Kollege arbeitet.": "pt-b-529-ex1",
    "Mein Kollege arbeitet jeden Tag.": "pt-b-529-ex2",
    "Ich fahre mit dem Flugzeug zum Bahnhof.": "pt-t-566-ex1",
    "Ich fahre mit dem Flugzeug zum Bahnhof. Danke.": "pt-t-566-ex2",
    "Könnten wir das Meeting bestätigen?": "pt-p-522-ex1",
    "Entschuldigung, könnten wir das Meeting bestätigen?": "pt-p-522-ex2",
    "Ich fahre am Freitag zu Fuß zum Bahnhof.": "pt-d-499-ex1",
    "Ich fahre am Freitag zu Fuß zum Bahnhof. Danke.": "pt-d-499-ex2",
    "Mein Kollege wohnt.": "pt-b-530-ex1",
    "Mein Kollege wohnt jeden Tag.": "pt-b-530-ex2",
    "Ich fahre mit der Straßenbahn nach Berlin.": "pt-t-567-ex1",
    "Ich fahre mit der Straßenbahn nach Berlin. Danke.": "pt-t-567-ex2",
    "Könnten wir das Meeting verschieben?": "pt-p-523-ex1",
    "Entschuldigung, könnten wir das Meeting verschieben?": "pt-p-523-ex2",
    "Ich fahre am Freitag zu Fuß in die Innenstadt.": "pt-d-500-ex1",
    "Ich fahre am Freitag zu Fuß in die Innenstadt. Danke.": "pt-d-500-ex2",
    "Mein Kollege spielt.": "pt-b-531-ex1",
    "Mein Kollege spielt jeden Tag.": "pt-b-531-ex2",
    "Ich fahre mit der Straßenbahn nach München.": "pt-t-568-ex1",
    "Ich fahre mit der Straßenbahn nach München. Danke.": "pt-t-568-ex2",
    "Könnten wir das Meeting organisieren?": "pt-p-524-ex1",
    "Entschuldigung, könnten wir das Meeting organisieren?": "pt-p-524-ex2",
    "Ich fahre am Freitag zu Fuß zum Supermarkt.": "pt-d-501-ex1",
    "Ich fahre am Freitag zu Fuß zum Supermarkt. Danke.": "pt-d-501-ex2",
    "Mein Kollege lernt.": "pt-b-532-ex1",
    "Mein Kollege lernt jeden Tag.": "pt-b-532-ex2",
    "Ich fahre mit der Straßenbahn nach Wien.": "pt-t-569-ex1",
    "Ich fahre mit der Straßenbahn nach Wien. Danke.": "pt-t-569-ex2",
    "Könnten wir das Meeting vorbereiten?": "pt-p-525-ex1",
    "Entschuldigung, könnten wir das Meeting vorbereiten?": "pt-p-525-ex2",
    "Ich fahre am Freitag zu Fuß zur Apotheke.": "pt-d-502-ex1",
    "Ich fahre am Freitag zu Fuß zur Apotheke. Danke.": "pt-d-502-ex2",
    "Mein Kollege kocht.": "pt-b-533-ex1",
    "Mein Kollege kocht jeden Tag.": "pt-b-533-ex2",
    "Ich fahre mit der Straßenbahn nach Hause.": "pt-t-570-ex1",
    "Ich fahre mit der Straßenbahn nach Hause. Danke.": "pt-t-570-ex2",
    "Könnten wir das Meeting erledigen?": "pt-p-526-ex1",
    "Entschuldigung, könnten wir das Meeting erledigen?": "pt-p-526-ex2",
    "Ich fahre am Freitag zu Fuß nach Hause.": "pt-d-503-ex1",
    "Ich fahre am Freitag zu Fuß nach Hause. Danke.": "pt-d-503-ex2",
    "Mein Kollege tanzt.": "pt-b-534-ex1",
    "Mein Kollege tanzt jeden Tag.": "pt-b-534-ex2",
    "Ich fahre mit der Straßenbahn in die Stadt.": "pt-t-571-ex1",
    "Ich fahre mit der Straßenbahn in die Stadt. Danke.": "pt-t-571-ex2",
    "Könnten wir das Meeting klären?": "pt-p-527-ex1",
    "Entschuldigung, könnten wir das Meeting klären?": "pt-p-527-ex2",
    "Ich fahre am Freitag zu Fuß ins Büro.": "pt-d-504-ex1",
    "Ich fahre am Freitag zu Fuß ins Büro. Danke.": "pt-d-504-ex2",
    "Mein Kollege singt.": "pt-b-535-ex1",
    "Mein Kollege singt jeden Tag.": "pt-b-535-ex2",
    "Ich fahre mit der Straßenbahn zum Hotel.": "pt-t-572-ex1",
    "Ich fahre mit der Straßenbahn zum Hotel. Danke.": "pt-t-572-ex2",
    "Könnten wir die Bestellung besprechen?": "pt-p-528-ex1",
    "Entschuldigung, könnten wir die Bestellung besprechen?": "pt-p-528-ex2",
    "Ich fahre am Wochenende mit dem Rad zum Bahnhof.": "pt-d-505-ex1",
    "Ich fahre am Wochenende mit dem Rad zum Bahnhof. Danke.": "pt-d-505-ex2",
    "Mein Kollege schläft.": "pt-b-536-ex1",
    "Mein Kollege schläft jeden Tag.": "pt-b-536-ex2",
    "Ich fahre mit der Straßenbahn zum Flughafen.": "pt-t-573-ex1",
    "Ich fahre mit der Straßenbahn zum Flughafen. Danke.": "pt-t-573-ex2",
    "Könnten wir die Bestellung planen?": "pt-p-529-ex1",
    "Entschuldigung, könnten wir die Bestellung planen?": "pt-p-529-ex2",
    "Ich fahre am Wochenende mit dem Rad in die Innenstadt.": "pt-d-506-ex1",
    "Ich fahre am Wochenende mit dem Rad in die Innenstadt. Danke.": "pt-d-506-ex2",
    "Mein Kollege liest.": "pt-b-537-ex1",
    "Mein Kollege liest jeden Tag.": "pt-b-537-ex2",
    "Ich fahre mit der Straßenbahn zum Bahnhof.": "pt-t-574-ex1",
    "Ich fahre mit der Straßenbahn zum Bahnhof. Danke.": "pt-t-574-ex2",
    "Könnten wir die Bestellung vereinbaren?": "pt-p-530-ex1",
    "Entschuldigung, könnten wir die Bestellung vereinbaren?": "pt-p-530-ex2",
    "Ich fahre am Wochenende mit dem Rad zum Supermarkt.": "pt-d-507-ex1",
    "Ich fahre am Wochenende mit dem Rad zum Supermarkt. Danke.": "pt-d-507-ex2",
    "Mein Kollege fährt.": "pt-b-538-ex1",
    "Mein Kollege fährt jeden Tag.": "pt-b-538-ex2",
    "Ich fahre mit dem Schiff nach Berlin.": "pt-t-575-ex1",
    "Ich fahre mit dem Schiff nach Berlin. Danke.": "pt-t-575-ex2",
    "Könnten wir die Bestellung prüfen?": "pt-p-531-ex1",
    "Entschuldigung, könnten wir die Bestellung prüfen?": "pt-p-531-ex2",
    "Ich fahre am Wochenende mit dem Rad zur Apotheke.": "pt-d-508-ex1",
    "Ich fahre am Wochenende mit dem Rad zur Apotheke. Danke.": "pt-d-508-ex2",
    "Mein Kollege kommt.": "pt-b-539-ex1",
    "Mein Kollege kommt jeden Tag.": "pt-b-539-ex2",
    "Ich fahre mit dem Schiff nach München.": "pt-t-576-ex1",
    "Ich fahre mit dem Schiff nach München. Danke.": "pt-t-576-ex2",
    "Könnten wir die Bestellung bestätigen?": "pt-p-532-ex1",
    "Entschuldigung, könnten wir die Bestellung bestätigen?": "pt-p-532-ex2",
    "Ich fahre am Wochenende mit dem Rad nach Hause.": "pt-d-509-ex1",
    "Ich fahre am Wochenende mit dem Rad nach Hause. Danke.": "pt-d-509-ex2",
    "Mein Kollege geht.": "pt-b-540-ex1",
    "Mein Kollege geht jeden Tag.": "pt-b-540-ex2",
    "Ich fahre mit dem Schiff nach Wien.": "pt-t-577-ex1",
    "Ich fahre mit dem Schiff nach Wien. Danke.": "pt-t-577-ex2",
    "Könnten wir die Bestellung verschieben?": "pt-p-533-ex1",
    "Entschuldigung, könnten wir die Bestellung verschieben?": "pt-p-533-ex2",
    "Ich fahre am Wochenende mit dem Rad ins Büro.": "pt-d-510-ex1",
    "Ich fahre am Wochenende mit dem Rad ins Büro. Danke.": "pt-d-510-ex2",
    "Meine Nachbarin arbeitet.": "pt-b-541-ex1",
    "Meine Nachbarin arbeitet jeden Tag.": "pt-b-541-ex2",
    "Ich fahre mit dem Schiff nach Hause.": "pt-t-578-ex1",
    "Ich fahre mit dem Schiff nach Hause. Danke.": "pt-t-578-ex2",
    "Könnten wir die Bestellung organisieren?": "pt-p-534-ex1",
    "Entschuldigung, könnten wir die Bestellung organisieren?": "pt-p-534-ex2",
    "Ich fahre am Wochenende mit dem Bus zum Bahnhof.": "pt-d-511-ex1",
    "Ich fahre am Wochenende mit dem Bus zum Bahnhof. Danke.": "pt-d-511-ex2",
    "Meine Nachbarin wohnt.": "pt-b-542-ex1",
    "Meine Nachbarin wohnt jeden Tag.": "pt-b-542-ex2",
    "Ich fahre mit dem Schiff in die Stadt.": "pt-t-579-ex1",
    "Ich fahre mit dem Schiff in die Stadt. Danke.": "pt-t-579-ex2",
    "Könnten wir die Bestellung vorbereiten?": "pt-p-535-ex1",
    "Entschuldigung, könnten wir die Bestellung vorbereiten?": "pt-p-535-ex2",
    "Ich fahre am Wochenende mit dem Bus in die Innenstadt.": "pt-d-512-ex1",
    "Ich fahre am Wochenende mit dem Bus in die Innenstadt. Danke.": "pt-d-512-ex2",
    "Meine Nachbarin spielt.": "pt-b-543-ex1",
    "Meine Nachbarin spielt jeden Tag.": "pt-b-543-ex2",
    "Ich fahre mit dem Schiff zum Hotel.": "pt-t-580-ex1",
    "Ich fahre mit dem Schiff zum Hotel. Danke.": "pt-t-580-ex2",
    "Könnten wir die Bestellung erledigen?": "pt-p-536-ex1",
    "Entschuldigung, könnten wir die Bestellung erledigen?": "pt-p-536-ex2",
    "Ich fahre am Wochenende mit dem Bus zum Supermarkt.": "pt-d-513-ex1",
    "Ich fahre am Wochenende mit dem Bus zum Supermarkt. Danke.": "pt-d-513-ex2",
    "Meine Nachbarin lernt.": "pt-b-544-ex1",
    "Meine Nachbarin lernt jeden Tag.": "pt-b-544-ex2",
    "Ich fahre mit dem Schiff zum Flughafen.": "pt-t-581-ex1",
    "Ich fahre mit dem Schiff zum Flughafen. Danke.": "pt-t-581-ex2",
    "Könnten wir die Bestellung klären?": "pt-p-537-ex1",
    "Entschuldigung, könnten wir die Bestellung klären?": "pt-p-537-ex2",
    "Ich fahre am Wochenende mit dem Bus zur Apotheke.": "pt-d-514-ex1",
    "Ich fahre am Wochenende mit dem Bus zur Apotheke. Danke.": "pt-d-514-ex2",
    "Meine Nachbarin kocht.": "pt-b-545-ex1",
    "Meine Nachbarin kocht jeden Tag.": "pt-b-545-ex2",
    "Ich fahre mit dem Schiff zum Bahnhof.": "pt-t-582-ex1",
    "Ich fahre mit dem Schiff zum Bahnhof. Danke.": "pt-t-582-ex2",
    "Könnten wir den Zeitplan besprechen?": "pt-p-538-ex1",
    "Entschuldigung, könnten wir den Zeitplan besprechen?": "pt-p-538-ex2",
    "Ich fahre am Wochenende mit dem Bus nach Hause.": "pt-d-515-ex1",
    "Ich fahre am Wochenende mit dem Bus nach Hause. Danke.": "pt-d-515-ex2",
    "Meine Nachbarin tanzt.": "pt-b-546-ex1",
    "Meine Nachbarin tanzt jeden Tag.": "pt-b-546-ex2",
    "Ich fahre zu Fuß nach Berlin.": "pt-t-583-ex1",
    "Ich fahre zu Fuß nach Berlin. Danke.": "pt-t-583-ex2",
    "Könnten wir den Zeitplan planen?": "pt-p-539-ex1",
    "Entschuldigung, könnten wir den Zeitplan planen?": "pt-p-539-ex2",
    "Ich fahre am Wochenende mit dem Bus ins Büro.": "pt-d-516-ex1",
    "Ich fahre am Wochenende mit dem Bus ins Büro. Danke.": "pt-d-516-ex2",
    "Meine Nachbarin singt.": "pt-b-547-ex1",
    "Meine Nachbarin singt jeden Tag.": "pt-b-547-ex2",
    "Ich fahre zu Fuß nach München.": "pt-t-584-ex1",
    "Ich fahre zu Fuß nach München. Danke.": "pt-t-584-ex2",
    "Könnten wir den Zeitplan vereinbaren?": "pt-p-540-ex1",
    "Entschuldigung, könnten wir den Zeitplan vereinbaren?": "pt-p-540-ex2",
    "Ich fahre am Wochenende mit dem Auto zum Bahnhof.": "pt-d-517-ex1",
    "Ich fahre am Wochenende mit dem Auto zum Bahnhof. Danke.": "pt-d-517-ex2",
    "Meine Nachbarin schläft.": "pt-b-548-ex1",
    "Meine Nachbarin schläft jeden Tag.": "pt-b-548-ex2",
    "Ich fahre zu Fuß nach Wien.": "pt-t-585-ex1",
    "Ich fahre zu Fuß nach Wien. Danke.": "pt-t-585-ex2",
    "Könnten wir den Zeitplan prüfen?": "pt-p-541-ex1",
    "Entschuldigung, könnten wir den Zeitplan prüfen?": "pt-p-541-ex2",
    "Ich fahre am Wochenende mit dem Auto in die Innenstadt.": "pt-d-518-ex1",
    "Ich fahre am Wochenende mit dem Auto in die Innenstadt. Danke.": "pt-d-518-ex2",
    "Meine Nachbarin liest.": "pt-b-549-ex1",
    "Meine Nachbarin liest jeden Tag.": "pt-b-549-ex2",
    "Ich fahre zu Fuß nach Hause.": "pt-t-586-ex1",
    "Ich fahre zu Fuß nach Hause. Danke.": "pt-t-586-ex2",
    "Könnten wir den Zeitplan bestätigen?": "pt-p-542-ex1",
    "Entschuldigung, könnten wir den Zeitplan bestätigen?": "pt-p-542-ex2",
    "Ich fahre am Wochenende mit dem Auto zum Supermarkt.": "pt-d-519-ex1",
    "Ich fahre am Wochenende mit dem Auto zum Supermarkt. Danke.": "pt-d-519-ex2",
    "Meine Nachbarin fährt.": "pt-b-550-ex1",
    "Meine Nachbarin fährt jeden Tag.": "pt-b-550-ex2",
    "Ich fahre zu Fuß in die Stadt.": "pt-t-587-ex1",
    "Ich fahre zu Fuß in die Stadt. Danke.": "pt-t-587-ex2",
    "Könnten wir den Zeitplan verschieben?": "pt-p-543-ex1",
    "Entschuldigung, könnten wir den Zeitplan verschieben?": "pt-p-543-ex2",
    "Ich fahre am Wochenende mit dem Auto zur Apotheke.": "pt-d-520-ex1",
    "Ich fahre am Wochenende mit dem Auto zur Apotheke. Danke.": "pt-d-520-ex2",
    "Meine Nachbarin kommt.": "pt-b-551-ex1",
    "Meine Nachbarin kommt jeden Tag.": "pt-b-551-ex2",
    "Ich fahre zu Fuß zum Hotel.": "pt-t-588-ex1",
    "Ich fahre zu Fuß zum Hotel. Danke.": "pt-t-588-ex2",
    "Könnten wir den Zeitplan organisieren?": "pt-p-544-ex1",
    "Entschuldigung, könnten wir den Zeitplan organisieren?": "pt-p-544-ex2",
    "Ich fahre am Wochenende mit dem Auto nach Hause.": "pt-d-521-ex1",
    "Ich fahre am Wochenende mit dem Auto nach Hause. Danke.": "pt-d-521-ex2",
    "Meine Nachbarin geht.": "pt-b-552-ex1",
    "Meine Nachbarin geht jeden Tag.": "pt-b-552-ex2",
    "Ich fahre zu Fuß zum Flughafen.": "pt-t-589-ex1",
    "Ich fahre zu Fuß zum Flughafen. Danke.": "pt-t-589-ex2",
    "Könnten wir den Zeitplan vorbereiten?": "pt-p-545-ex1",
    "Entschuldigung, könnten wir den Zeitplan vorbereiten?": "pt-p-545-ex2",
    "Ich fahre am Wochenende mit dem Auto ins Büro.": "pt-d-522-ex1",
    "Ich fahre am Wochenende mit dem Auto ins Büro. Danke.": "pt-d-522-ex2",
    "Der Lehrer arbeitet.": "pt-b-553-ex1",
    "Der Lehrer arbeitet jeden Tag.": "pt-b-553-ex2",
    "Ich fahre zu Fuß zum Bahnhof.": "pt-t-590-ex1",
    "Ich fahre zu Fuß zum Bahnhof. Danke.": "pt-t-590-ex2",
    "Könnten wir den Zeitplan erledigen?": "pt-p-546-ex1",
    "Entschuldigung, könnten wir den Zeitplan erledigen?": "pt-p-546-ex2",
    "Ich fahre am Wochenende zu Fuß zum Bahnhof.": "pt-d-523-ex1",
    "Ich fahre am Wochenende zu Fuß zum Bahnhof. Danke.": "pt-d-523-ex2",
    "Der Lehrer wohnt.": "pt-b-554-ex1",
    "Der Lehrer wohnt jeden Tag.": "pt-b-554-ex2",
    "Wie viel kostet ein Ticket nach Berlin?": "pt-t-591-ex1",
    "Entschuldigung, wie viel kostet ein Ticket nach Berlin?": "pt-t-591-ex2",
    "Könnten wir den Zeitplan klären?": "pt-p-547-ex1",
    "Entschuldigung, könnten wir den Zeitplan klären?": "pt-p-547-ex2",
    "Ich fahre am Wochenende zu Fuß in die Innenstadt.": "pt-d-524-ex1",
    "Ich fahre am Wochenende zu Fuß in die Innenstadt. Danke.": "pt-d-524-ex2",
    "Der Lehrer spielt.": "pt-b-555-ex1",
    "Der Lehrer spielt jeden Tag.": "pt-b-555-ex2",
    "Wie viel kostet ein Ticket nach München?": "pt-t-592-ex1",
    "Entschuldigung, wie viel kostet ein Ticket nach München?": "pt-t-592-ex2",
    "Könnten wir die Details besprechen?": "pt-p-548-ex1",
    "Entschuldigung, könnten wir die Details besprechen?": "pt-p-548-ex2",
    "Ich fahre am Wochenende zu Fuß zum Supermarkt.": "pt-d-525-ex1",
    "Ich fahre am Wochenende zu Fuß zum Supermarkt. Danke.": "pt-d-525-ex2",
    "Der Lehrer lernt.": "pt-b-556-ex1",
    "Der Lehrer lernt jeden Tag.": "pt-b-556-ex2",
    "Wie viel kostet ein Ticket nach Hamburg?": "pt-t-593-ex1",
    "Entschuldigung, wie viel kostet ein Ticket nach Hamburg?": "pt-t-593-ex2",
    "Könnten wir die Details planen?": "pt-p-549-ex1",
    "Entschuldigung, könnten wir die Details planen?": "pt-p-549-ex2",
    "Ich fahre am Wochenende zu Fuß zur Apotheke.": "pt-d-526-ex1",
    "Ich fahre am Wochenende zu Fuß zur Apotheke. Danke.": "pt-d-526-ex2",
    "Der Lehrer kocht.": "pt-b-557-ex1",
    "Der Lehrer kocht jeden Tag.": "pt-b-557-ex2",
    "Wie viel kostet ein Ticket nach Wien?": "pt-t-594-ex1",
    "Entschuldigung, wie viel kostet ein Ticket nach Wien?": "pt-t-594-ex2",
    "Könnten wir die Details vereinbaren?": "pt-p-550-ex1",
    "Entschuldigung, könnten wir die Details vereinbaren?": "pt-p-550-ex2",
    "Ich fahre am Wochenende zu Fuß nach Hause.": "pt-d-527-ex1",
    "Ich fahre am Wochenende zu Fuß nach Hause. Danke.": "pt-d-527-ex2",
    "Der Lehrer tanzt.": "pt-b-558-ex1",
    "Der Lehrer tanzt jeden Tag.": "pt-b-558-ex2",
    "Wie viel kostet ein Ticket nach Zürich?": "pt-t-595-ex1",
    "Entschuldigung, wie viel kostet ein Ticket nach Zürich?": "pt-t-595-ex2",
    "Könnten wir die Details prüfen?": "pt-p-551-ex1",
    "Entschuldigung, könnten wir die Details prüfen?": "pt-p-551-ex2",
    "Ich fahre am Wochenende zu Fuß ins Büro.": "pt-d-528-ex1",
    "Ich fahre am Wochenende zu Fuß ins Büro. Danke.": "pt-d-528-ex2",
    "Der Lehrer singt.": "pt-b-559-ex1",
    "Der Lehrer singt jeden Tag.": "pt-b-559-ex2",
    "Wie viel kostet ein Ticket nach Frankfurt?": "pt-t-596-ex1",
    "Entschuldigung, wie viel kostet ein Ticket nach Frankfurt?": "pt-t-596-ex2",
    "Könnten wir die Details bestätigen?": "pt-p-552-ex1",
    "Entschuldigung, könnten wir die Details bestätigen?": "pt-p-552-ex2",
    "Ich fahre nächste Woche mit dem Rad zum Bahnhof.": "pt-d-529-ex1",
    "Ich fahre nächste Woche mit dem Rad zum Bahnhof. Danke.": "pt-d-529-ex2",
    "Der Lehrer schläft.": "pt-b-560-ex1",
    "Der Lehrer schläft jeden Tag.": "pt-b-560-ex2",
    "Wie viel kostet ein Ticket nach Köln?": "pt-t-597-ex1",
    "Entschuldigung, wie viel kostet ein Ticket nach Köln?": "pt-t-597-ex2",
    "Könnten wir die Details verschieben?": "pt-p-553-ex1",
    "Entschuldigung, könnten wir die Details verschieben?": "pt-p-553-ex2",
    "Ich fahre nächste Woche mit dem Rad in die Innenstadt.": "pt-d-530-ex1",
    "Ich fahre nächste Woche mit dem Rad in die Innenstadt. Danke.": "pt-d-530-ex2",
    "Der Lehrer liest.": "pt-b-561-ex1",
    "Der Lehrer liest jeden Tag.": "pt-b-561-ex2",
    "Wie viel kostet ein Ticket nach Busan?": "pt-t-598-ex1",
    "Entschuldigung, wie viel kostet ein Ticket nach Busan?": "pt-t-598-ex2",
    "Könnten wir die Details organisieren?": "pt-p-554-ex1",
    "Entschuldigung, könnten wir die Details organisieren?": "pt-p-554-ex2",
    "Ich fahre nächste Woche mit dem Rad zum Supermarkt.": "pt-d-531-ex1",
    "Ich fahre nächste Woche mit dem Rad zum Supermarkt. Danke.": "pt-d-531-ex2",
    "Der Lehrer fährt.": "pt-b-562-ex1",
    "Der Lehrer fährt jeden Tag.": "pt-b-562-ex2",
    "Wie viel kostet die Fahrkarte nach Berlin?": "pt-t-599-ex1",
    "Entschuldigung, wie viel kostet die Fahrkarte nach Berlin?": "pt-t-599-ex2",
    "Könnten wir die Details vorbereiten?": "pt-p-555-ex1",
    "Entschuldigung, könnten wir die Details vorbereiten?": "pt-p-555-ex2",
    "Ich fahre nächste Woche mit dem Rad zur Apotheke.": "pt-d-532-ex1",
    "Ich fahre nächste Woche mit dem Rad zur Apotheke. Danke.": "pt-d-532-ex2",
    "Der Lehrer kommt.": "pt-b-563-ex1",
    "Der Lehrer kommt jeden Tag.": "pt-b-563-ex2",
    "Wie viel kostet die Fahrkarte nach München?": "pt-t-600-ex1",
    "Entschuldigung, wie viel kostet die Fahrkarte nach München?": "pt-t-600-ex2",
    "Könnten wir die Details erledigen?": "pt-p-556-ex1",
    "Entschuldigung, könnten wir die Details erledigen?": "pt-p-556-ex2",
    "Ich fahre nächste Woche mit dem Rad nach Hause.": "pt-d-533-ex1",
    "Ich fahre nächste Woche mit dem Rad nach Hause. Danke.": "pt-d-533-ex2",
    "Der Lehrer geht.": "pt-b-564-ex1",
    "Der Lehrer geht jeden Tag.": "pt-b-564-ex2",
    "Wie viel kostet die Fahrkarte nach Hamburg?": "pt-t-601-ex1",
    "Entschuldigung, wie viel kostet die Fahrkarte nach Hamburg?": "pt-t-601-ex2",
    "Könnten wir die Details klären?": "pt-p-557-ex1",
    "Entschuldigung, könnten wir die Details klären?": "pt-p-557-ex2",
    "Ich fahre nächste Woche mit dem Rad ins Büro.": "pt-d-534-ex1",
    "Ich fahre nächste Woche mit dem Rad ins Büro. Danke.": "pt-d-534-ex2",
    "Die Verkäuferin arbeitet.": "pt-b-565-ex1",
    "Die Verkäuferin arbeitet jeden Tag.": "pt-b-565-ex2",
    "Wie viel kostet die Fahrkarte nach Wien?": "pt-t-602-ex1",
    "Entschuldigung, wie viel kostet die Fahrkarte nach Wien?": "pt-t-602-ex2",
    "Könnten wir die Aufgabe besprechen?": "pt-p-558-ex1",
    "Entschuldigung, könnten wir die Aufgabe besprechen?": "pt-p-558-ex2",
    "Ich fahre nächste Woche mit dem Bus zum Bahnhof.": "pt-d-535-ex1",
    "Ich fahre nächste Woche mit dem Bus zum Bahnhof. Danke.": "pt-d-535-ex2",
    "Die Verkäuferin wohnt.": "pt-b-566-ex1",
    "Die Verkäuferin wohnt jeden Tag.": "pt-b-566-ex2",
    "Wie viel kostet die Fahrkarte nach Zürich?": "pt-t-603-ex1",
    "Entschuldigung, wie viel kostet die Fahrkarte nach Zürich?": "pt-t-603-ex2",
    "Könnten wir die Aufgabe planen?": "pt-p-559-ex1",
    "Entschuldigung, könnten wir die Aufgabe planen?": "pt-p-559-ex2",
    "Ich fahre nächste Woche mit dem Bus in die Innenstadt.": "pt-d-536-ex1",
    "Ich fahre nächste Woche mit dem Bus in die Innenstadt. Danke.": "pt-d-536-ex2",
    "Die Verkäuferin spielt.": "pt-b-567-ex1",
    "Die Verkäuferin spielt jeden Tag.": "pt-b-567-ex2",
    "Wie viel kostet die Fahrkarte nach Frankfurt?": "pt-t-604-ex1",
    "Entschuldigung, wie viel kostet die Fahrkarte nach Frankfurt?": "pt-t-604-ex2",
    "Könnten wir die Aufgabe vereinbaren?": "pt-p-560-ex1",
    "Entschuldigung, könnten wir die Aufgabe vereinbaren?": "pt-p-560-ex2",
    "Ich fahre nächste Woche mit dem Bus zum Supermarkt.": "pt-d-537-ex1",
    "Ich fahre nächste Woche mit dem Bus zum Supermarkt. Danke.": "pt-d-537-ex2",
    "Die Verkäuferin lernt.": "pt-b-568-ex1",
    "Die Verkäuferin lernt jeden Tag.": "pt-b-568-ex2",
    "Wie viel kostet die Fahrkarte nach Köln?": "pt-t-605-ex1",
    "Entschuldigung, wie viel kostet die Fahrkarte nach Köln?": "pt-t-605-ex2",
    "Könnten wir die Aufgabe prüfen?": "pt-p-561-ex1",
    "Entschuldigung, könnten wir die Aufgabe prüfen?": "pt-p-561-ex2",
    "Ich fahre nächste Woche mit dem Bus zur Apotheke.": "pt-d-538-ex1",
    "Ich fahre nächste Woche mit dem Bus zur Apotheke. Danke.": "pt-d-538-ex2",
    "Die Verkäuferin kocht.": "pt-b-569-ex1",
    "Die Verkäuferin kocht jeden Tag.": "pt-b-569-ex2",
    "Wie viel kostet die Fahrkarte nach Busan?": "pt-t-606-ex1",
    "Entschuldigung, wie viel kostet die Fahrkarte nach Busan?": "pt-t-606-ex2",
    "Könnten wir die Aufgabe bestätigen?": "pt-p-562-ex1",
    "Entschuldigung, könnten wir die Aufgabe bestätigen?": "pt-p-562-ex2",
    "Ich fahre nächste Woche mit dem Bus nach Hause.": "pt-d-539-ex1",
    "Ich fahre nächste Woche mit dem Bus nach Hause. Danke.": "pt-d-539-ex2",
    "Die Verkäuferin tanzt.": "pt-b-570-ex1",
    "Die Verkäuferin tanzt jeden Tag.": "pt-b-570-ex2",
    "Wie viel kostet ein Taxi nach Berlin?": "pt-t-607-ex1",
    "Entschuldigung, wie viel kostet ein Taxi nach Berlin?": "pt-t-607-ex2",
    "Könnten wir die Aufgabe verschieben?": "pt-p-563-ex1",
    "Entschuldigung, könnten wir die Aufgabe verschieben?": "pt-p-563-ex2",
    "Ich fahre nächste Woche mit dem Bus ins Büro.": "pt-d-540-ex1",
    "Ich fahre nächste Woche mit dem Bus ins Büro. Danke.": "pt-d-540-ex2",
    "Die Verkäuferin singt.": "pt-b-571-ex1",
    "Die Verkäuferin singt jeden Tag.": "pt-b-571-ex2",
    "Wie viel kostet ein Taxi nach München?": "pt-t-608-ex1",
    "Entschuldigung, wie viel kostet ein Taxi nach München?": "pt-t-608-ex2",
    "Könnten wir die Aufgabe organisieren?": "pt-p-564-ex1",
    "Entschuldigung, könnten wir die Aufgabe organisieren?": "pt-p-564-ex2",
    "Ich fahre nächste Woche mit dem Auto zum Bahnhof.": "pt-d-541-ex1",
    "Ich fahre nächste Woche mit dem Auto zum Bahnhof. Danke.": "pt-d-541-ex2",
    "Die Verkäuferin schläft.": "pt-b-572-ex1",
    "Die Verkäuferin schläft jeden Tag.": "pt-b-572-ex2",
    "Wie viel kostet ein Taxi nach Hamburg?": "pt-t-609-ex1",
    "Entschuldigung, wie viel kostet ein Taxi nach Hamburg?": "pt-t-609-ex2",
    "Könnten wir die Aufgabe vorbereiten?": "pt-p-565-ex1",
    "Entschuldigung, könnten wir die Aufgabe vorbereiten?": "pt-p-565-ex2",
    "Ich fahre nächste Woche mit dem Auto in die Innenstadt.": "pt-d-542-ex1",
    "Ich fahre nächste Woche mit dem Auto in die Innenstadt. Danke.": "pt-d-542-ex2",
    "Die Verkäuferin liest.": "pt-b-573-ex1",
    "Die Verkäuferin liest jeden Tag.": "pt-b-573-ex2",
    "Wie viel kostet ein Taxi nach Wien?": "pt-t-610-ex1",
    "Entschuldigung, wie viel kostet ein Taxi nach Wien?": "pt-t-610-ex2",
    "Könnten wir die Aufgabe erledigen?": "pt-p-566-ex1",
    "Entschuldigung, könnten wir die Aufgabe erledigen?": "pt-p-566-ex2",
    "Ich fahre nächste Woche mit dem Auto zum Supermarkt.": "pt-d-543-ex1",
    "Ich fahre nächste Woche mit dem Auto zum Supermarkt. Danke.": "pt-d-543-ex2",
    "Die Verkäuferin fährt.": "pt-b-574-ex1",
    "Die Verkäuferin fährt jeden Tag.": "pt-b-574-ex2",
    "Wie viel kostet ein Taxi nach Zürich?": "pt-t-611-ex1",
    "Entschuldigung, wie viel kostet ein Taxi nach Zürich?": "pt-t-611-ex2",
    "Könnten wir die Aufgabe klären?": "pt-p-567-ex1",
    "Entschuldigung, könnten wir die Aufgabe klären?": "pt-p-567-ex2",
    "Ich fahre nächste Woche mit dem Auto zur Apotheke.": "pt-d-544-ex1",
    "Ich fahre nächste Woche mit dem Auto zur Apotheke. Danke.": "pt-d-544-ex2",
    "Die Verkäuferin kommt.": "pt-b-575-ex1",
    "Die Verkäuferin kommt jeden Tag.": "pt-b-575-ex2",
    "Wie viel kostet ein Taxi nach Frankfurt?": "pt-t-612-ex1",
    "Entschuldigung, wie viel kostet ein Taxi nach Frankfurt?": "pt-t-612-ex2",
    "Ich schicke die Rechnung heute.": "pt-p-568-ex1",
    "Ich schicke die Rechnung heute. Danke.": "pt-p-568-ex2",
    "Ich fahre nächste Woche mit dem Auto nach Hause.": "pt-d-545-ex1",
    "Ich fahre nächste Woche mit dem Auto nach Hause. Danke.": "pt-d-545-ex2",
    "Die Verkäuferin geht.": "pt-b-576-ex1",
    "Die Verkäuferin geht jeden Tag.": "pt-b-576-ex2",
    "Wie viel kostet ein Taxi nach Köln?": "pt-t-613-ex1",
    "Entschuldigung, wie viel kostet ein Taxi nach Köln?": "pt-t-613-ex2",
    "Ich schicke die Rechnung morgen.": "pt-p-569-ex1",
    "Ich schicke die Rechnung morgen. Danke.": "pt-p-569-ex2",
    "Ich fahre nächste Woche mit dem Auto ins Büro.": "pt-d-546-ex1",
    "Ich fahre nächste Woche mit dem Auto ins Büro. Danke.": "pt-d-546-ex2",
    "Ich arbeite am Morgen.": "pt-b-577-ex1",
    "Ich arbeite am Morgen, wenn ich kann.": "pt-b-577-ex2",
    "Wie viel kostet ein Taxi nach Busan?": "pt-t-614-ex1",
    "Entschuldigung, wie viel kostet ein Taxi nach Busan?": "pt-t-614-ex2",
    "Ich schicke die Rechnung diese Woche.": "pt-p-570-ex1",
    "Ich schicke die Rechnung diese Woche. Danke.": "pt-p-570-ex2",
    "Ich fahre nächste Woche zu Fuß zum Bahnhof.": "pt-d-547-ex1",
    "Ich fahre nächste Woche zu Fuß zum Bahnhof. Danke.": "pt-d-547-ex2",
    "Ich arbeite am Nachmittag.": "pt-b-578-ex1",
    "Ich arbeite am Nachmittag, wenn ich kann.": "pt-b-578-ex2",
    "Wie viel kostet der Bus nach Berlin?": "pt-t-615-ex1",
    "Entschuldigung, wie viel kostet der Bus nach Berlin?": "pt-t-615-ex2",
    "Ich schicke die Rechnung bis Freitag.": "pt-p-571-ex1",
    "Ich schicke die Rechnung bis Freitag. Danke.": "pt-p-571-ex2",
    "Ich fahre nächste Woche zu Fuß in die Innenstadt.": "pt-d-548-ex1",
    "Ich fahre nächste Woche zu Fuß in die Innenstadt. Danke.": "pt-d-548-ex2",
    "Ich arbeite am Abend.": "pt-b-579-ex1",
    "Ich arbeite am Abend, wenn ich kann.": "pt-b-579-ex2",
    "Wie viel kostet der Bus nach München?": "pt-t-616-ex1",
    "Entschuldigung, wie viel kostet der Bus nach München?": "pt-t-616-ex2",
    "Ich schicke das Angebot heute.": "pt-p-572-ex1",
    "Ich schicke das Angebot heute. Danke.": "pt-p-572-ex2",
    "Ich fahre nächste Woche zu Fuß zum Supermarkt.": "pt-d-549-ex1",
    "Ich fahre nächste Woche zu Fuß zum Supermarkt. Danke.": "pt-d-549-ex2",
    "Ich arbeite in der Nacht.": "pt-b-580-ex1",
    "Ich arbeite in der Nacht, wenn ich kann.": "pt-b-580-ex2",
    "Wie viel kostet der Bus nach Hamburg?": "pt-t-617-ex1",
    "Entschuldigung, wie viel kostet der Bus nach Hamburg?": "pt-t-617-ex2",
    "Ich schicke das Angebot morgen.": "pt-p-573-ex1",
    "Ich schicke das Angebot morgen. Danke.": "pt-p-573-ex2",
    "Ich fahre nächste Woche zu Fuß zur Apotheke.": "pt-d-550-ex1",
    "Ich fahre nächste Woche zu Fuß zur Apotheke. Danke.": "pt-d-550-ex2",
    "Ich arbeite nachmittags.": "pt-b-581-ex1",
    "Ich arbeite nachmittags, wenn ich kann.": "pt-b-581-ex2",
    "Wie viel kostet der Bus nach Wien?": "pt-t-618-ex1",
    "Entschuldigung, wie viel kostet der Bus nach Wien?": "pt-t-618-ex2",
    "Ich schicke das Angebot diese Woche.": "pt-p-574-ex1",
    "Ich schicke das Angebot diese Woche. Danke.": "pt-p-574-ex2",
    "Ich fahre nächste Woche zu Fuß nach Hause.": "pt-d-551-ex1",
    "Ich fahre nächste Woche zu Fuß nach Hause. Danke.": "pt-d-551-ex2",
    "Ich arbeite vormittags.": "pt-b-582-ex1",
    "Ich arbeite vormittags, wenn ich kann.": "pt-b-582-ex2",
    "Wie viel kostet der Bus nach Zürich?": "pt-t-619-ex1",
    "Entschuldigung, wie viel kostet der Bus nach Zürich?": "pt-t-619-ex2",
    "Ich schicke das Angebot bis Freitag.": "pt-p-575-ex1",
    "Ich schicke das Angebot bis Freitag. Danke.": "pt-p-575-ex2",
    "Ich fahre nächste Woche zu Fuß ins Büro.": "pt-d-552-ex1",
    "Ich fahre nächste Woche zu Fuß ins Büro. Danke.": "pt-d-552-ex2",
    "Ich arbeite samstags.": "pt-b-583-ex1",
    "Ich arbeite samstags, wenn ich kann.": "pt-b-583-ex2",
    "Wie viel kostet der Bus nach Frankfurt?": "pt-t-620-ex1",
    "Entschuldigung, wie viel kostet der Bus nach Frankfurt?": "pt-t-620-ex2",
    "Ich schicke den Vertrag heute.": "pt-p-576-ex1",
    "Ich schicke den Vertrag heute. Danke.": "pt-p-576-ex2",
    "Ich bin heute um acht Uhr am Bahnhof verabredet.": "pt-d-553-ex1",
    "Ich bin heute um acht Uhr am Bahnhof verabredet. Danke.": "pt-d-553-ex2",
    "Ich arbeite sonntags.": "pt-b-584-ex1",
    "Ich arbeite sonntags, wenn ich kann.": "pt-b-584-ex2",
    "Wie viel kostet der Bus nach Köln?": "pt-t-621-ex1",
    "Entschuldigung, wie viel kostet der Bus nach Köln?": "pt-t-621-ex2",
    "Ich schicke den Vertrag morgen.": "pt-p-577-ex1",
    "Ich schicke den Vertrag morgen. Danke.": "pt-p-577-ex2",
    "Ich bin heute um acht Uhr in der Innenstadt verabredet.": "pt-d-554-ex1",
    "Ich bin heute um acht Uhr in der Innenstadt verabredet. Danke.": "pt-d-554-ex2",
    "Ich wohne am Morgen.": "pt-b-585-ex1",
    "Ich wohne am Morgen, wenn ich kann.": "pt-b-585-ex2",
    "Wie viel kostet der Bus nach Busan?": "pt-t-622-ex1",
    "Entschuldigung, wie viel kostet der Bus nach Busan?": "pt-t-622-ex2",
    "Ich schicke den Vertrag diese Woche.": "pt-p-578-ex1",
    "Ich schicke den Vertrag diese Woche. Danke.": "pt-p-578-ex2",
    "Ich bin heute um acht Uhr im Supermarkt verabredet.": "pt-d-555-ex1",
    "Ich bin heute um acht Uhr im Supermarkt verabredet. Danke.": "pt-d-555-ex2",
    "Ich wohne am Nachmittag.": "pt-b-586-ex1",
    "Ich wohne am Nachmittag, wenn ich kann.": "pt-b-586-ex2",
    "Wie viel kostet die U-Bahn nach Berlin?": "pt-t-623-ex1",
    "Entschuldigung, wie viel kostet die U-Bahn nach Berlin?": "pt-t-623-ex2",
    "Ich schicke den Vertrag bis Freitag.": "pt-p-579-ex1",
    "Ich schicke den Vertrag bis Freitag. Danke.": "pt-p-579-ex2",
    "Ich bin heute um acht Uhr in der Apotheke verabredet.": "pt-d-556-ex1",
    "Ich bin heute um acht Uhr in der Apotheke verabredet. Danke.": "pt-d-556-ex2",
    "Ich wohne am Abend.": "pt-b-587-ex1",
    "Ich wohne am Abend, wenn ich kann.": "pt-b-587-ex2",
    "Wie viel kostet die U-Bahn nach München?": "pt-t-624-ex1",
    "Entschuldigung, wie viel kostet die U-Bahn nach München?": "pt-t-624-ex2",
    "Ich schicke die Bestellung heute.": "pt-p-580-ex1",
    "Ich schicke die Bestellung heute. Danke.": "pt-p-580-ex2",
    "Ich bin heute um acht Uhr zu Hause verabredet.": "pt-d-557-ex1",
    "Ich bin heute um acht Uhr zu Hause verabredet. Danke.": "pt-d-557-ex2",
    "Ich wohne in der Nacht.": "pt-b-588-ex1",
    "Ich wohne in der Nacht, wenn ich kann.": "pt-b-588-ex2",
    "Wie viel kostet die U-Bahn nach Hamburg?": "pt-t-625-ex1",
    "Entschuldigung, wie viel kostet die U-Bahn nach Hamburg?": "pt-t-625-ex2",
    "Ich schicke die Bestellung morgen.": "pt-p-581-ex1",
    "Ich schicke die Bestellung morgen. Danke.": "pt-p-581-ex2",
    "Ich bin heute um acht Uhr im Büro verabredet.": "pt-d-558-ex1",
    "Ich bin heute um acht Uhr im Büro verabredet. Danke.": "pt-d-558-ex2",
    "Ich wohne nachmittags.": "pt-b-589-ex1",
    "Ich wohne nachmittags, wenn ich kann.": "pt-b-589-ex2",
    "Wie viel kostet die U-Bahn nach Wien?": "pt-t-626-ex1",
    "Entschuldigung, wie viel kostet die U-Bahn nach Wien?": "pt-t-626-ex2",
    "Ich schicke die Bestellung diese Woche.": "pt-p-582-ex1",
    "Ich schicke die Bestellung diese Woche. Danke.": "pt-p-582-ex2",
    "Ich bin heute um zehn Uhr am Bahnhof verabredet.": "pt-d-559-ex1",
    "Ich bin heute um zehn Uhr am Bahnhof verabredet. Danke.": "pt-d-559-ex2",
    "Ich wohne vormittags.": "pt-b-590-ex1",
    "Ich wohne vormittags, wenn ich kann.": "pt-b-590-ex2",
    "Wie viel kostet die U-Bahn nach Zürich?": "pt-t-627-ex1",
    "Entschuldigung, wie viel kostet die U-Bahn nach Zürich?": "pt-t-627-ex2",
    "Ich schicke die Bestellung bis Freitag.": "pt-p-583-ex1",
    "Ich schicke die Bestellung bis Freitag. Danke.": "pt-p-583-ex2",
    "Ich bin heute um zehn Uhr in der Innenstadt verabredet.": "pt-d-560-ex1",
    "Ich bin heute um zehn Uhr in der Innenstadt verabredet. Danke.": "pt-d-560-ex2",
    "Ich wohne samstags.": "pt-b-591-ex1",
    "Ich wohne samstags, wenn ich kann.": "pt-b-591-ex2",
    "Wie viel kostet die U-Bahn nach Frankfurt?": "pt-t-628-ex1",
    "Entschuldigung, wie viel kostet die U-Bahn nach Frankfurt?": "pt-t-628-ex2",
    "Ich schicke den Termin heute.": "pt-p-584-ex1",
    "Ich schicke den Termin heute. Danke.": "pt-p-584-ex2",
    "Ich bin heute um zehn Uhr im Supermarkt verabredet.": "pt-d-561-ex1",
    "Ich bin heute um zehn Uhr im Supermarkt verabredet. Danke.": "pt-d-561-ex2",
    "Ich wohne sonntags.": "pt-b-592-ex1",
    "Ich wohne sonntags, wenn ich kann.": "pt-b-592-ex2",
    "Wie viel kostet die U-Bahn nach Köln?": "pt-t-629-ex1",
    "Entschuldigung, wie viel kostet die U-Bahn nach Köln?": "pt-t-629-ex2",
    "Ich schicke den Termin morgen.": "pt-p-585-ex1",
    "Ich schicke den Termin morgen. Danke.": "pt-p-585-ex2",
    "Ich bin heute um zehn Uhr in der Apotheke verabredet.": "pt-d-562-ex1",
    "Ich bin heute um zehn Uhr in der Apotheke verabredet. Danke.": "pt-d-562-ex2",
    "Ich spiele am Morgen.": "pt-b-593-ex1",
    "Ich spiele am Morgen, wenn ich kann.": "pt-b-593-ex2",
    "Wie viel kostet die U-Bahn nach Busan?": "pt-t-630-ex1",
    "Entschuldigung, wie viel kostet die U-Bahn nach Busan?": "pt-t-630-ex2",
    "Ich schicke den Termin diese Woche.": "pt-p-586-ex1",
    "Ich schicke den Termin diese Woche. Danke.": "pt-p-586-ex2",
    "Ich bin heute um zehn Uhr zu Hause verabredet.": "pt-d-563-ex1",
    "Ich bin heute um zehn Uhr zu Hause verabredet. Danke.": "pt-d-563-ex2",
    "Ich spiele am Nachmittag.": "pt-b-594-ex1",
    "Ich spiele am Nachmittag, wenn ich kann.": "pt-b-594-ex2",
    "Wie viel kostet ein Platz nach Berlin?": "pt-t-631-ex1",
    "Entschuldigung, wie viel kostet ein Platz nach Berlin?": "pt-t-631-ex2",
    "Ich schicke den Termin bis Freitag.": "pt-p-587-ex1",
    "Ich schicke den Termin bis Freitag. Danke.": "pt-p-587-ex2",
    "Ich bin heute um zehn Uhr im Büro verabredet.": "pt-d-564-ex1",
    "Ich bin heute um zehn Uhr im Büro verabredet. Danke.": "pt-d-564-ex2",
    "Ich spiele am Abend.": "pt-b-595-ex1",
    "Ich spiele am Abend, wenn ich kann.": "pt-b-595-ex2",
    "Wie viel kostet ein Platz nach München?": "pt-t-632-ex1",
    "Entschuldigung, wie viel kostet ein Platz nach München?": "pt-t-632-ex2",
    "Ich schicke die Lieferung heute.": "pt-p-588-ex1",
    "Ich schicke die Lieferung heute. Danke.": "pt-p-588-ex2",
    "Ich bin heute um zwölf Uhr am Bahnhof verabredet.": "pt-d-565-ex1",
    "Ich bin heute um zwölf Uhr am Bahnhof verabredet. Danke.": "pt-d-565-ex2",
    "Ich spiele in der Nacht.": "pt-b-596-ex1",
    "Ich spiele in der Nacht, wenn ich kann.": "pt-b-596-ex2",
    "Wie viel kostet ein Platz nach Hamburg?": "pt-t-633-ex1",
    "Entschuldigung, wie viel kostet ein Platz nach Hamburg?": "pt-t-633-ex2",
    "Ich schicke die Lieferung morgen.": "pt-p-589-ex1",
    "Ich schicke die Lieferung morgen. Danke.": "pt-p-589-ex2",
    "Ich bin heute um zwölf Uhr in der Innenstadt verabredet.": "pt-d-566-ex1",
    "Ich bin heute um zwölf Uhr in der Innenstadt verabredet. Danke.": "pt-d-566-ex2",
    "Ich spiele nachmittags.": "pt-b-597-ex1",
    "Ich spiele nachmittags, wenn ich kann.": "pt-b-597-ex2",
    "Wie viel kostet ein Platz nach Wien?": "pt-t-634-ex1",
    "Entschuldigung, wie viel kostet ein Platz nach Wien?": "pt-t-634-ex2",
    "Ich schicke die Lieferung diese Woche.": "pt-p-590-ex1",
    "Ich schicke die Lieferung diese Woche. Danke.": "pt-p-590-ex2",
    "Ich bin heute um zwölf Uhr im Supermarkt verabredet.": "pt-d-567-ex1",
    "Ich bin heute um zwölf Uhr im Supermarkt verabredet. Danke.": "pt-d-567-ex2",
    "Ich spiele vormittags.": "pt-b-598-ex1",
    "Ich spiele vormittags, wenn ich kann.": "pt-b-598-ex2",
    "Wie viel kostet ein Platz nach Zürich?": "pt-t-635-ex1",
    "Entschuldigung, wie viel kostet ein Platz nach Zürich?": "pt-t-635-ex2",
    "Ich schicke die Lieferung bis Freitag.": "pt-p-591-ex1",
    "Ich schicke die Lieferung bis Freitag. Danke.": "pt-p-591-ex2",
    "Ich bin heute um zwölf Uhr in der Apotheke verabredet.": "pt-d-568-ex1",
    "Ich bin heute um zwölf Uhr in der Apotheke verabredet. Danke.": "pt-d-568-ex2",
    "Ich spiele samstags.": "pt-b-599-ex1",
    "Ich spiele samstags, wenn ich kann.": "pt-b-599-ex2",
    "Wie viel kostet ein Platz nach Frankfurt?": "pt-t-636-ex1",
    "Entschuldigung, wie viel kostet ein Platz nach Frankfurt?": "pt-t-636-ex2",
    "Ich prüfe die Rechnung heute.": "pt-p-592-ex1",
    "Ich prüfe die Rechnung heute. Danke.": "pt-p-592-ex2",
    "Ich bin heute um zwölf Uhr zu Hause verabredet.": "pt-d-569-ex1",
    "Ich bin heute um zwölf Uhr zu Hause verabredet. Danke.": "pt-d-569-ex2",
    "Ich spiele sonntags.": "pt-b-600-ex1",
    "Ich spiele sonntags, wenn ich kann.": "pt-b-600-ex2",
    "Wie viel kostet ein Platz nach Köln?": "pt-t-637-ex1",
    "Entschuldigung, wie viel kostet ein Platz nach Köln?": "pt-t-637-ex2",
    "Ich prüfe die Rechnung morgen.": "pt-p-593-ex1",
    "Ich prüfe die Rechnung morgen. Danke.": "pt-p-593-ex2",
    "Ich bin heute um zwölf Uhr im Büro verabredet.": "pt-d-570-ex1",
    "Ich bin heute um zwölf Uhr im Büro verabredet. Danke.": "pt-d-570-ex2",
    "Ich lerne am Morgen.": "pt-b-601-ex1",
    "Ich lerne am Morgen, wenn ich kann.": "pt-b-601-ex2",
    "Wie viel kostet ein Platz nach Busan?": "pt-t-638-ex1",
    "Entschuldigung, wie viel kostet ein Platz nach Busan?": "pt-t-638-ex2",
    "Ich prüfe die Rechnung diese Woche.": "pt-p-594-ex1",
    "Ich prüfe die Rechnung diese Woche. Danke.": "pt-p-594-ex2",
    "Ich bin heute am Nachmittag am Bahnhof verabredet.": "pt-d-571-ex1",
    "Ich bin heute am Nachmittag am Bahnhof verabredet. Danke.": "pt-d-571-ex2",
    "Ich lerne am Nachmittag.": "pt-b-602-ex1",
    "Ich lerne am Nachmittag, wenn ich kann.": "pt-b-602-ex2",
    "Wie viel kostet das Gepäck nach Berlin?": "pt-t-639-ex1",
    "Entschuldigung, wie viel kostet das Gepäck nach Berlin?": "pt-t-639-ex2",
    "Ich prüfe die Rechnung bis Freitag.": "pt-p-595-ex1",
    "Ich prüfe die Rechnung bis Freitag. Danke.": "pt-p-595-ex2",
    "Ich bin heute am Nachmittag in der Innenstadt verabredet.": "pt-d-572-ex1",
    "Ich bin heute am Nachmittag in der Innenstadt verabredet. Danke.": "pt-d-572-ex2",
    "Ich lerne am Abend.": "pt-b-603-ex1",
    "Ich lerne am Abend, wenn ich kann.": "pt-b-603-ex2",
    "Wie viel kostet das Gepäck nach München?": "pt-t-640-ex1",
    "Entschuldigung, wie viel kostet das Gepäck nach München?": "pt-t-640-ex2",
    "Ich prüfe das Angebot heute.": "pt-p-596-ex1",
    "Ich prüfe das Angebot heute. Danke.": "pt-p-596-ex2",
    "Ich bin heute am Nachmittag im Supermarkt verabredet.": "pt-d-573-ex1",
    "Ich bin heute am Nachmittag im Supermarkt verabredet. Danke.": "pt-d-573-ex2",
    "Ich lerne in der Nacht.": "pt-b-604-ex1",
    "Ich lerne in der Nacht, wenn ich kann.": "pt-b-604-ex2",
    "Wie viel kostet das Gepäck nach Hamburg?": "pt-t-641-ex1",
    "Entschuldigung, wie viel kostet das Gepäck nach Hamburg?": "pt-t-641-ex2",
    "Ich prüfe das Angebot morgen.": "pt-p-597-ex1",
    "Ich prüfe das Angebot morgen. Danke.": "pt-p-597-ex2",
    "Ich bin heute am Nachmittag in der Apotheke verabredet.": "pt-d-574-ex1",
    "Ich bin heute am Nachmittag in der Apotheke verabredet. Danke.": "pt-d-574-ex2",
    "Ich lerne nachmittags.": "pt-b-605-ex1",
    "Ich lerne nachmittags, wenn ich kann.": "pt-b-605-ex2",
    "Wie viel kostet das Gepäck nach Wien?": "pt-t-642-ex1",
    "Entschuldigung, wie viel kostet das Gepäck nach Wien?": "pt-t-642-ex2",
    "Ich prüfe das Angebot diese Woche.": "pt-p-598-ex1",
    "Ich prüfe das Angebot diese Woche. Danke.": "pt-p-598-ex2",
    "Ich bin heute am Nachmittag zu Hause verabredet.": "pt-d-575-ex1",
    "Ich bin heute am Nachmittag zu Hause verabredet. Danke.": "pt-d-575-ex2",
    "Ich lerne vormittags.": "pt-b-606-ex1",
    "Ich lerne vormittags, wenn ich kann.": "pt-b-606-ex2",
    "Wie viel kostet das Gepäck nach Zürich?": "pt-t-643-ex1",
    "Entschuldigung, wie viel kostet das Gepäck nach Zürich?": "pt-t-643-ex2",
    "Ich prüfe das Angebot bis Freitag.": "pt-p-599-ex1",
    "Ich prüfe das Angebot bis Freitag. Danke.": "pt-p-599-ex2",
    "Ich bin heute am Nachmittag im Büro verabredet.": "pt-d-576-ex1",
    "Ich bin heute am Nachmittag im Büro verabredet. Danke.": "pt-d-576-ex2",
    "Ich lerne samstags.": "pt-b-607-ex1",
    "Ich lerne samstags, wenn ich kann.": "pt-b-607-ex2",
    "Wie viel kostet das Gepäck nach Frankfurt?": "pt-t-644-ex1",
    "Entschuldigung, wie viel kostet das Gepäck nach Frankfurt?": "pt-t-644-ex2",
    "Ich prüfe den Vertrag heute.": "pt-p-600-ex1",
    "Ich prüfe den Vertrag heute. Danke.": "pt-p-600-ex2",
    "Ich bin heute am Abend am Bahnhof verabredet.": "pt-d-577-ex1",
    "Ich bin heute am Abend am Bahnhof verabredet. Danke.": "pt-d-577-ex2",
    "Ich lerne sonntags.": "pt-b-608-ex1",
    "Ich lerne sonntags, wenn ich kann.": "pt-b-608-ex2",
    "Wie viel kostet das Gepäck nach Köln?": "pt-t-645-ex1",
    "Entschuldigung, wie viel kostet das Gepäck nach Köln?": "pt-t-645-ex2",
    "Ich prüfe den Vertrag morgen.": "pt-p-601-ex1",
    "Ich prüfe den Vertrag morgen. Danke.": "pt-p-601-ex2",
    "Ich bin heute am Abend in der Innenstadt verabredet.": "pt-d-578-ex1",
    "Ich bin heute am Abend in der Innenstadt verabredet. Danke.": "pt-d-578-ex2",
    "Ich koche am Morgen.": "pt-b-609-ex1",
    "Ich koche am Morgen, wenn ich kann.": "pt-b-609-ex2",
    "Wie viel kostet das Gepäck nach Busan?": "pt-t-646-ex1",
    "Entschuldigung, wie viel kostet das Gepäck nach Busan?": "pt-t-646-ex2",
    "Ich prüfe den Vertrag diese Woche.": "pt-p-602-ex1",
    "Ich prüfe den Vertrag diese Woche. Danke.": "pt-p-602-ex2",
    "Ich bin heute am Abend im Supermarkt verabredet.": "pt-d-579-ex1",
    "Ich bin heute am Abend im Supermarkt verabredet. Danke.": "pt-d-579-ex2",
    "Ich koche am Nachmittag.": "pt-b-610-ex1",
    "Ich koche am Nachmittag, wenn ich kann.": "pt-b-610-ex2",
    "Wie viel kostet ein Einzelticket nach Berlin?": "pt-t-647-ex1",
    "Entschuldigung, wie viel kostet ein Einzelticket nach Berlin?": "pt-t-647-ex2",
    "Ich prüfe den Vertrag bis Freitag.": "pt-p-603-ex1",
    "Ich prüfe den Vertrag bis Freitag. Danke.": "pt-p-603-ex2",
    "Ich bin heute am Abend in der Apotheke verabredet.": "pt-d-580-ex1",
    "Ich bin heute am Abend in der Apotheke verabredet. Danke.": "pt-d-580-ex2",
    "Ich koche am Abend.": "pt-b-611-ex1",
    "Ich koche am Abend, wenn ich kann.": "pt-b-611-ex2",
    "Wie viel kostet ein Einzelticket nach München?": "pt-t-648-ex1",
    "Entschuldigung, wie viel kostet ein Einzelticket nach München?": "pt-t-648-ex2",
    "Ich prüfe die Bestellung heute.": "pt-p-604-ex1",
    "Ich prüfe die Bestellung heute. Danke.": "pt-p-604-ex2",
    "Ich bin heute am Abend zu Hause verabredet.": "pt-d-581-ex1",
    "Ich bin heute am Abend zu Hause verabredet. Danke.": "pt-d-581-ex2",
    "Ich koche in der Nacht.": "pt-b-612-ex1",
    "Ich koche in der Nacht, wenn ich kann.": "pt-b-612-ex2",
    "Wie viel kostet ein Einzelticket nach Hamburg?": "pt-t-649-ex1",
    "Entschuldigung, wie viel kostet ein Einzelticket nach Hamburg?": "pt-t-649-ex2",
    "Ich prüfe die Bestellung morgen.": "pt-p-605-ex1",
    "Ich prüfe die Bestellung morgen. Danke.": "pt-p-605-ex2",
    "Ich bin heute am Abend im Büro verabredet.": "pt-d-582-ex1",
    "Ich bin heute am Abend im Büro verabredet. Danke.": "pt-d-582-ex2",
    "Ich koche nachmittags.": "pt-b-613-ex1",
    "Ich koche nachmittags, wenn ich kann.": "pt-b-613-ex2",
    "Wie viel kostet ein Einzelticket nach Wien?": "pt-t-650-ex1",
    "Entschuldigung, wie viel kostet ein Einzelticket nach Wien?": "pt-t-650-ex2",
    "Ich prüfe die Bestellung diese Woche.": "pt-p-606-ex1",
    "Ich prüfe die Bestellung diese Woche. Danke.": "pt-p-606-ex2",
    "Ich bin heute nach der Arbeit am Bahnhof verabredet.": "pt-d-583-ex1",
    "Ich bin heute nach der Arbeit am Bahnhof verabredet. Danke.": "pt-d-583-ex2",
    "Ich koche vormittags.": "pt-b-614-ex1",
    "Ich koche vormittags, wenn ich kann.": "pt-b-614-ex2",
    "Wie viel kostet ein Einzelticket nach Zürich?": "pt-t-651-ex1",
    "Entschuldigung, wie viel kostet ein Einzelticket nach Zürich?": "pt-t-651-ex2",
    "Ich prüfe die Bestellung bis Freitag.": "pt-p-607-ex1",
    "Ich prüfe die Bestellung bis Freitag. Danke.": "pt-p-607-ex2",
    "Ich bin heute nach der Arbeit in der Innenstadt verabredet.": "pt-d-584-ex1",
    "Ich bin heute nach der Arbeit in der Innenstadt verabredet. Danke.": "pt-d-584-ex2",
    "Ich koche samstags.": "pt-b-615-ex1",
    "Ich koche samstags, wenn ich kann.": "pt-b-615-ex2",
    "Wie viel kostet ein Einzelticket nach Frankfurt?": "pt-t-652-ex1",
    "Entschuldigung, wie viel kostet ein Einzelticket nach Frankfurt?": "pt-t-652-ex2",
    "Ich prüfe den Termin heute.": "pt-p-608-ex1",
    "Ich prüfe den Termin heute. Danke.": "pt-p-608-ex2",
    "Ich bin heute nach der Arbeit im Supermarkt verabredet.": "pt-d-585-ex1",
    "Ich bin heute nach der Arbeit im Supermarkt verabredet. Danke.": "pt-d-585-ex2",
    "Ich koche sonntags.": "pt-b-616-ex1",
    "Ich koche sonntags, wenn ich kann.": "pt-b-616-ex2",
    "Wie viel kostet ein Einzelticket nach Köln?": "pt-t-653-ex1",
    "Entschuldigung, wie viel kostet ein Einzelticket nach Köln?": "pt-t-653-ex2",
    "Ich prüfe den Termin morgen.": "pt-p-609-ex1",
    "Ich prüfe den Termin morgen. Danke.": "pt-p-609-ex2",
    "Ich bin heute nach der Arbeit in der Apotheke verabredet.": "pt-d-586-ex1",
    "Ich bin heute nach der Arbeit in der Apotheke verabredet. Danke.": "pt-d-586-ex2",
    "Ich tanze am Morgen.": "pt-b-617-ex1",
    "Ich tanze am Morgen, wenn ich kann.": "pt-b-617-ex2",
    "Wie viel kostet ein Einzelticket nach Busan?": "pt-t-654-ex1",
    "Entschuldigung, wie viel kostet ein Einzelticket nach Busan?": "pt-t-654-ex2",
    "Ich prüfe den Termin diese Woche.": "pt-p-610-ex1",
    "Ich prüfe den Termin diese Woche. Danke.": "pt-p-610-ex2",
    "Ich bin heute nach der Arbeit zu Hause verabredet.": "pt-d-587-ex1",
    "Ich bin heute nach der Arbeit zu Hause verabredet. Danke.": "pt-d-587-ex2",
    "Ich tanze am Nachmittag.": "pt-b-618-ex1",
    "Ich tanze am Nachmittag, wenn ich kann.": "pt-b-618-ex2",
    "Ich bleibe eine Nacht am Bahnhof.": "pt-t-655-ex1",
    "Ich bleibe eine Nacht am Bahnhof. Danke.": "pt-t-655-ex2",
    "Ich prüfe den Termin bis Freitag.": "pt-p-611-ex1",
    "Ich prüfe den Termin bis Freitag. Danke.": "pt-p-611-ex2",
    "Ich bin heute nach der Arbeit im Büro verabredet.": "pt-d-588-ex1",
    "Ich bin heute nach der Arbeit im Büro verabredet. Danke.": "pt-d-588-ex2",
    "Ich tanze am Abend.": "pt-b-619-ex1",
    "Ich tanze am Abend, wenn ich kann.": "pt-b-619-ex2",
    "Ich bleibe eine Nacht am Flughafen.": "pt-t-656-ex1",
    "Ich bleibe eine Nacht am Flughafen. Danke.": "pt-t-656-ex2",
    "Ich prüfe die Lieferung heute.": "pt-p-612-ex1",
    "Ich prüfe die Lieferung heute. Danke.": "pt-p-612-ex2",
    "Ich bin morgen um acht Uhr am Bahnhof verabredet.": "pt-d-589-ex1",
    "Ich bin morgen um acht Uhr am Bahnhof verabredet. Danke.": "pt-d-589-ex2",
    "Ich tanze in der Nacht.": "pt-b-620-ex1",
    "Ich tanze in der Nacht, wenn ich kann.": "pt-b-620-ex2",
    "Ich bleibe eine Nacht im Supermarkt.": "pt-t-657-ex1",
    "Ich bleibe eine Nacht im Supermarkt. Danke.": "pt-t-657-ex2",
    "Ich prüfe die Lieferung morgen.": "pt-p-613-ex1",
    "Ich prüfe die Lieferung morgen. Danke.": "pt-p-613-ex2",
    "Ich bin morgen um acht Uhr in der Innenstadt verabredet.": "pt-d-590-ex1",
    "Ich bin morgen um acht Uhr in der Innenstadt verabredet. Danke.": "pt-d-590-ex2",
    "Ich tanze nachmittags.": "pt-b-621-ex1",
    "Ich tanze nachmittags, wenn ich kann.": "pt-b-621-ex2",
    "Ich bleibe eine Nacht in der Apotheke.": "pt-t-658-ex1",
    "Ich bleibe eine Nacht in der Apotheke. Danke.": "pt-t-658-ex2",
    "Ich prüfe die Lieferung diese Woche.": "pt-p-614-ex1",
    "Ich prüfe die Lieferung diese Woche. Danke.": "pt-p-614-ex2",
    "Ich bin morgen um acht Uhr im Supermarkt verabredet.": "pt-d-591-ex1",
    "Ich bin morgen um acht Uhr im Supermarkt verabredet. Danke.": "pt-d-591-ex2",
    "Ich tanze vormittags.": "pt-b-622-ex1",
    "Ich tanze vormittags, wenn ich kann.": "pt-b-622-ex2",
    "Ich bleibe eine Nacht bei der Arbeit.": "pt-t-659-ex1",
    "Ich bleibe eine Nacht bei der Arbeit. Danke.": "pt-t-659-ex2",
    "Ich prüfe die Lieferung bis Freitag.": "pt-p-615-ex1",
    "Ich prüfe die Lieferung bis Freitag. Danke.": "pt-p-615-ex2",
    "Ich bin morgen um acht Uhr in der Apotheke verabredet.": "pt-d-592-ex1",
    "Ich bin morgen um acht Uhr in der Apotheke verabredet. Danke.": "pt-d-592-ex2",
    "Ich tanze samstags.": "pt-b-623-ex1",
    "Ich tanze samstags, wenn ich kann.": "pt-b-623-ex2",
    "Ich bleibe eine Nacht zu Hause.": "pt-t-660-ex1",
    "Ich bleibe eine Nacht zu Hause. Danke.": "pt-t-660-ex2",
    "Ich bestätige die Rechnung heute.": "pt-p-616-ex1",
    "Ich bestätige die Rechnung heute. Danke.": "pt-p-616-ex2",
    "Ich bin morgen um acht Uhr zu Hause verabredet.": "pt-d-593-ex1",
    "Ich bin morgen um acht Uhr zu Hause verabredet. Danke.": "pt-d-593-ex2",
    "Ich tanze sonntags.": "pt-b-624-ex1",
    "Ich tanze sonntags, wenn ich kann.": "pt-b-624-ex2",
    "Ich bleibe eine Nacht in der Stadt.": "pt-t-661-ex1",
    "Ich bleibe eine Nacht in der Stadt. Danke.": "pt-t-661-ex2",
    "Ich bestätige die Rechnung morgen.": "pt-p-617-ex1",
    "Ich bestätige die Rechnung morgen. Danke.": "pt-p-617-ex2",
    "Ich bin morgen um acht Uhr im Büro verabredet.": "pt-d-594-ex1",
    "Ich bin morgen um acht Uhr im Büro verabredet. Danke.": "pt-d-594-ex2",
    "Ich singe am Morgen.": "pt-b-625-ex1",
    "Ich singe am Morgen, wenn ich kann.": "pt-b-625-ex2",
    "Ich bleibe eine Nacht im Park.": "pt-t-662-ex1",
    "Ich bleibe eine Nacht im Park. Danke.": "pt-t-662-ex2",
    "Ich bestätige die Rechnung diese Woche.": "pt-p-618-ex1",
    "Ich bestätige die Rechnung diese Woche. Danke.": "pt-p-618-ex2",
    "Ich bin morgen um zehn Uhr am Bahnhof verabredet.": "pt-d-595-ex1",
    "Ich bin morgen um zehn Uhr am Bahnhof verabredet. Danke.": "pt-d-595-ex2",
    "Ich singe am Nachmittag.": "pt-b-626-ex1",
    "Ich singe am Nachmittag, wenn ich kann.": "pt-b-626-ex2",
    "Ich bleibe eine Nacht im Restaurant.": "pt-t-663-ex1",
    "Ich bleibe eine Nacht im Restaurant. Danke.": "pt-t-663-ex2",
    "Ich bestätige die Rechnung bis Freitag.": "pt-p-619-ex1",
    "Ich bestätige die Rechnung bis Freitag. Danke.": "pt-p-619-ex2",
    "Ich bin morgen um zehn Uhr in der Innenstadt verabredet.": "pt-d-596-ex1",
    "Ich bin morgen um zehn Uhr in der Innenstadt verabredet. Danke.": "pt-d-596-ex2",
    "Ich singe am Abend.": "pt-b-627-ex1",
    "Ich singe am Abend, wenn ich kann.": "pt-b-627-ex2",
    "Ich bleibe eine Nacht im Kino.": "pt-t-664-ex1",
    "Ich bleibe eine Nacht im Kino. Danke.": "pt-t-664-ex2",
    "Ich bestätige das Angebot heute.": "pt-p-620-ex1",
    "Ich bestätige das Angebot heute. Danke.": "pt-p-620-ex2",
    "Ich bin morgen um zehn Uhr im Supermarkt verabredet.": "pt-d-597-ex1",
    "Ich bin morgen um zehn Uhr im Supermarkt verabredet. Danke.": "pt-d-597-ex2",
    "Ich singe in der Nacht.": "pt-b-628-ex1",
    "Ich singe in der Nacht, wenn ich kann.": "pt-b-628-ex2",
    "Ich bleibe eine Nacht beim Arzt.": "pt-t-665-ex1",
    "Ich bleibe eine Nacht beim Arzt. Danke.": "pt-t-665-ex2",
    "Ich bestätige das Angebot morgen.": "pt-p-621-ex1",
    "Ich bestätige das Angebot morgen. Danke.": "pt-p-621-ex2",
    "Ich bin morgen um zehn Uhr in der Apotheke verabredet.": "pt-d-598-ex1",
    "Ich bin morgen um zehn Uhr in der Apotheke verabredet. Danke.": "pt-d-598-ex2",
    "Ich singe nachmittags.": "pt-b-629-ex1",
    "Ich singe nachmittags, wenn ich kann.": "pt-b-629-ex2",
    "Ich bleibe eine Nacht im Hotel.": "pt-t-666-ex1",
    "Ich bleibe eine Nacht im Hotel. Danke.": "pt-t-666-ex2",
    "Ich bestätige das Angebot diese Woche.": "pt-p-622-ex1",
    "Ich bestätige das Angebot diese Woche. Danke.": "pt-p-622-ex2",
    "Ich bin morgen um zehn Uhr zu Hause verabredet.": "pt-d-599-ex1",
    "Ich bin morgen um zehn Uhr zu Hause verabredet. Danke.": "pt-d-599-ex2",
    "Ich singe vormittags.": "pt-b-630-ex1",
    "Ich singe vormittags, wenn ich kann.": "pt-b-630-ex2",
    "Ich bleibe zwei Nächte am Bahnhof.": "pt-t-667-ex1",
    "Ich bleibe zwei Nächte am Bahnhof. Danke.": "pt-t-667-ex2",
    "Ich bestätige das Angebot bis Freitag.": "pt-p-623-ex1",
    "Ich bestätige das Angebot bis Freitag. Danke.": "pt-p-623-ex2",
    "Ich bin morgen um zehn Uhr im Büro verabredet.": "pt-d-600-ex1",
    "Ich bin morgen um zehn Uhr im Büro verabredet. Danke.": "pt-d-600-ex2",
    "Ich singe samstags.": "pt-b-631-ex1",
    "Ich singe samstags, wenn ich kann.": "pt-b-631-ex2",
    "Ich bleibe zwei Nächte am Flughafen.": "pt-t-668-ex1",
    "Ich bleibe zwei Nächte am Flughafen. Danke.": "pt-t-668-ex2",
    "Ich bestätige den Vertrag heute.": "pt-p-624-ex1",
    "Ich bestätige den Vertrag heute. Danke.": "pt-p-624-ex2",
    "Ich bin morgen um zwölf Uhr am Bahnhof verabredet.": "pt-d-601-ex1",
    "Ich bin morgen um zwölf Uhr am Bahnhof verabredet. Danke.": "pt-d-601-ex2",
    "Ich singe sonntags.": "pt-b-632-ex1",
    "Ich singe sonntags, wenn ich kann.": "pt-b-632-ex2",
    "Ich bleibe zwei Nächte im Supermarkt.": "pt-t-669-ex1",
    "Ich bleibe zwei Nächte im Supermarkt. Danke.": "pt-t-669-ex2",
    "Ich bestätige den Vertrag morgen.": "pt-p-625-ex1",
    "Ich bestätige den Vertrag morgen. Danke.": "pt-p-625-ex2",
    "Ich bin morgen um zwölf Uhr in der Innenstadt verabredet.": "pt-d-602-ex1",
    "Ich bin morgen um zwölf Uhr in der Innenstadt verabredet. Danke.": "pt-d-602-ex2",
    "Ich schlafe am Morgen.": "pt-b-633-ex1",
    "Ich schlafe am Morgen, wenn ich kann.": "pt-b-633-ex2",
    "Ich bleibe zwei Nächte in der Apotheke.": "pt-t-670-ex1",
    "Ich bleibe zwei Nächte in der Apotheke. Danke.": "pt-t-670-ex2",
    "Ich bestätige den Vertrag diese Woche.": "pt-p-626-ex1",
    "Ich bestätige den Vertrag diese Woche. Danke.": "pt-p-626-ex2",
    "Ich bin morgen um zwölf Uhr im Supermarkt verabredet.": "pt-d-603-ex1",
    "Ich bin morgen um zwölf Uhr im Supermarkt verabredet. Danke.": "pt-d-603-ex2",
    "Ich schlafe am Nachmittag.": "pt-b-634-ex1",
    "Ich schlafe am Nachmittag, wenn ich kann.": "pt-b-634-ex2",
    "Ich bleibe zwei Nächte bei der Arbeit.": "pt-t-671-ex1",
    "Ich bleibe zwei Nächte bei der Arbeit. Danke.": "pt-t-671-ex2",
    "Ich bestätige den Vertrag bis Freitag.": "pt-p-627-ex1",
    "Ich bestätige den Vertrag bis Freitag. Danke.": "pt-p-627-ex2",
    "Ich bin morgen um zwölf Uhr in der Apotheke verabredet.": "pt-d-604-ex1",
    "Ich bin morgen um zwölf Uhr in der Apotheke verabredet. Danke.": "pt-d-604-ex2",
    "Ich schlafe am Abend.": "pt-b-635-ex1",
    "Ich schlafe am Abend, wenn ich kann.": "pt-b-635-ex2",
    "Ich bleibe zwei Nächte zu Hause.": "pt-t-672-ex1",
    "Ich bleibe zwei Nächte zu Hause. Danke.": "pt-t-672-ex2",
    "Ich bestätige die Bestellung heute.": "pt-p-628-ex1",
    "Ich bestätige die Bestellung heute. Danke.": "pt-p-628-ex2",
    "Ich bin morgen um zwölf Uhr zu Hause verabredet.": "pt-d-605-ex1",
    "Ich bin morgen um zwölf Uhr zu Hause verabredet. Danke.": "pt-d-605-ex2",
    "Ich schlafe in der Nacht.": "pt-b-636-ex1",
    "Ich schlafe in der Nacht, wenn ich kann.": "pt-b-636-ex2",
    "Ich bleibe zwei Nächte in der Stadt.": "pt-t-673-ex1",
    "Ich bleibe zwei Nächte in der Stadt. Danke.": "pt-t-673-ex2",
    "Ich bestätige die Bestellung morgen.": "pt-p-629-ex1",
    "Ich bestätige die Bestellung morgen. Danke.": "pt-p-629-ex2",
    "Ich bin morgen um zwölf Uhr im Büro verabredet.": "pt-d-606-ex1",
    "Ich bin morgen um zwölf Uhr im Büro verabredet. Danke.": "pt-d-606-ex2",
    "Ich schlafe nachmittags.": "pt-b-637-ex1",
    "Ich schlafe nachmittags, wenn ich kann.": "pt-b-637-ex2",
    "Ich bleibe zwei Nächte im Park.": "pt-t-674-ex1",
    "Ich bleibe zwei Nächte im Park. Danke.": "pt-t-674-ex2",
    "Ich bestätige die Bestellung diese Woche.": "pt-p-630-ex1",
    "Ich bestätige die Bestellung diese Woche. Danke.": "pt-p-630-ex2",
    "Ich bin morgen am Nachmittag am Bahnhof verabredet.": "pt-d-607-ex1",
    "Ich bin morgen am Nachmittag am Bahnhof verabredet. Danke.": "pt-d-607-ex2",
    "Ich schlafe vormittags.": "pt-b-638-ex1",
    "Ich schlafe vormittags, wenn ich kann.": "pt-b-638-ex2",
    "Ich bleibe zwei Nächte im Restaurant.": "pt-t-675-ex1",
    "Ich bleibe zwei Nächte im Restaurant. Danke.": "pt-t-675-ex2",
    "Ich bestätige die Bestellung bis Freitag.": "pt-p-631-ex1",
    "Ich bestätige die Bestellung bis Freitag. Danke.": "pt-p-631-ex2",
    "Ich bin morgen am Nachmittag in der Innenstadt verabredet.": "pt-d-608-ex1",
    "Ich bin morgen am Nachmittag in der Innenstadt verabredet. Danke.": "pt-d-608-ex2",
    "Ich schlafe samstags.": "pt-b-639-ex1",
    "Ich schlafe samstags, wenn ich kann.": "pt-b-639-ex2",
    "Ich bleibe zwei Nächte im Kino.": "pt-t-676-ex1",
    "Ich bleibe zwei Nächte im Kino. Danke.": "pt-t-676-ex2",
    "Ich bestätige den Termin heute.": "pt-p-632-ex1",
    "Ich bestätige den Termin heute. Danke.": "pt-p-632-ex2",
    "Ich bin morgen am Nachmittag im Supermarkt verabredet.": "pt-d-609-ex1",
    "Ich bin morgen am Nachmittag im Supermarkt verabredet. Danke.": "pt-d-609-ex2",
    "Ich schlafe sonntags.": "pt-b-640-ex1",
    "Ich schlafe sonntags, wenn ich kann.": "pt-b-640-ex2",
    "Ich bleibe zwei Nächte beim Arzt.": "pt-t-677-ex1",
    "Ich bleibe zwei Nächte beim Arzt. Danke.": "pt-t-677-ex2",
    "Ich bestätige den Termin morgen.": "pt-p-633-ex1",
    "Ich bestätige den Termin morgen. Danke.": "pt-p-633-ex2",
    "Ich bin morgen am Nachmittag in der Apotheke verabredet.": "pt-d-610-ex1",
    "Ich bin morgen am Nachmittag in der Apotheke verabredet. Danke.": "pt-d-610-ex2",
    "Ich lese am Morgen.": "pt-b-641-ex1",
    "Ich lese am Morgen, wenn ich kann.": "pt-b-641-ex2",
    "Ich bleibe zwei Nächte im Hotel.": "pt-t-678-ex1",
    "Ich bleibe zwei Nächte im Hotel. Danke.": "pt-t-678-ex2",
    "Ich bestätige den Termin diese Woche.": "pt-p-634-ex1",
    "Ich bestätige den Termin diese Woche. Danke.": "pt-p-634-ex2",
    "Ich bin morgen am Nachmittag zu Hause verabredet.": "pt-d-611-ex1",
    "Ich bin morgen am Nachmittag zu Hause verabredet. Danke.": "pt-d-611-ex2",
    "Ich lese am Nachmittag.": "pt-b-642-ex1",
    "Ich lese am Nachmittag, wenn ich kann.": "pt-b-642-ex2",
    "Ich bleibe drei Tage am Bahnhof.": "pt-t-679-ex1",
    "Ich bleibe drei Tage am Bahnhof. Danke.": "pt-t-679-ex2",
    "Ich bestätige den Termin bis Freitag.": "pt-p-635-ex1",
    "Ich bestätige den Termin bis Freitag. Danke.": "pt-p-635-ex2",
    "Ich bin morgen am Nachmittag im Büro verabredet.": "pt-d-612-ex1",
    "Ich bin morgen am Nachmittag im Büro verabredet. Danke.": "pt-d-612-ex2",
    "Ich lese am Abend.": "pt-b-643-ex1",
    "Ich lese am Abend, wenn ich kann.": "pt-b-643-ex2",
    "Ich bleibe drei Tage am Flughafen.": "pt-t-680-ex1",
    "Ich bleibe drei Tage am Flughafen. Danke.": "pt-t-680-ex2",
    "Ich bestätige die Lieferung heute.": "pt-p-636-ex1",
    "Ich bestätige die Lieferung heute. Danke.": "pt-p-636-ex2",
    "Ich bin morgen am Abend am Bahnhof verabredet.": "pt-d-613-ex1",
    "Ich bin morgen am Abend am Bahnhof verabredet. Danke.": "pt-d-613-ex2",
    "Ich lese in der Nacht.": "pt-b-644-ex1",
    "Ich lese in der Nacht, wenn ich kann.": "pt-b-644-ex2",
    "Ich bleibe drei Tage im Supermarkt.": "pt-t-681-ex1",
    "Ich bleibe drei Tage im Supermarkt. Danke.": "pt-t-681-ex2",
    "Ich bestätige die Lieferung morgen.": "pt-p-637-ex1",
    "Ich bestätige die Lieferung morgen. Danke.": "pt-p-637-ex2",
    "Ich bin morgen am Abend in der Innenstadt verabredet.": "pt-d-614-ex1",
    "Ich bin morgen am Abend in der Innenstadt verabredet. Danke.": "pt-d-614-ex2",
    "Ich lese nachmittags.": "pt-b-645-ex1",
    "Ich lese nachmittags, wenn ich kann.": "pt-b-645-ex2",
    "Ich bleibe drei Tage in der Apotheke.": "pt-t-682-ex1",
    "Ich bleibe drei Tage in der Apotheke. Danke.": "pt-t-682-ex2",
    "Ich bestätige die Lieferung diese Woche.": "pt-p-638-ex1",
    "Ich bestätige die Lieferung diese Woche. Danke.": "pt-p-638-ex2",
    "Ich bin morgen am Abend im Supermarkt verabredet.": "pt-d-615-ex1",
    "Ich bin morgen am Abend im Supermarkt verabredet. Danke.": "pt-d-615-ex2",
    "Ich lese vormittags.": "pt-b-646-ex1",
    "Ich lese vormittags, wenn ich kann.": "pt-b-646-ex2",
    "Ich bleibe drei Tage bei der Arbeit.": "pt-t-683-ex1",
    "Ich bleibe drei Tage bei der Arbeit. Danke.": "pt-t-683-ex2",
    "Ich bestätige die Lieferung bis Freitag.": "pt-p-639-ex1",
    "Ich bestätige die Lieferung bis Freitag. Danke.": "pt-p-639-ex2",
    "Ich bin morgen am Abend in der Apotheke verabredet.": "pt-d-616-ex1",
    "Ich bin morgen am Abend in der Apotheke verabredet. Danke.": "pt-d-616-ex2",
    "Ich lese samstags.": "pt-b-647-ex1",
    "Ich lese samstags, wenn ich kann.": "pt-b-647-ex2",
    "Ich bleibe drei Tage zu Hause.": "pt-t-684-ex1",
    "Ich bleibe drei Tage zu Hause. Danke.": "pt-t-684-ex2",
    "Ich bezahle die Rechnung heute.": "pt-p-640-ex1",
    "Ich bezahle die Rechnung heute. Danke.": "pt-p-640-ex2",
    "Ich bin morgen am Abend zu Hause verabredet.": "pt-d-617-ex1",
    "Ich bin morgen am Abend zu Hause verabredet. Danke.": "pt-d-617-ex2",
    "Ich lese sonntags.": "pt-b-648-ex1",
    "Ich lese sonntags, wenn ich kann.": "pt-b-648-ex2",
    "Ich bleibe drei Tage in der Stadt.": "pt-t-685-ex1",
    "Ich bleibe drei Tage in der Stadt. Danke.": "pt-t-685-ex2",
    "Ich bezahle die Rechnung morgen.": "pt-p-641-ex1",
    "Ich bezahle die Rechnung morgen. Danke.": "pt-p-641-ex2",
    "Ich bin morgen am Abend im Büro verabredet.": "pt-d-618-ex1",
    "Ich bin morgen am Abend im Büro verabredet. Danke.": "pt-d-618-ex2",
    "Ich fahre am Morgen.": "pt-b-649-ex1",
    "Ich fahre am Morgen, wenn ich kann.": "pt-b-649-ex2",
    "Ich bleibe drei Tage im Park.": "pt-t-686-ex1",
    "Ich bleibe drei Tage im Park. Danke.": "pt-t-686-ex2",
    "Ich bezahle die Rechnung diese Woche.": "pt-p-642-ex1",
    "Ich bezahle die Rechnung diese Woche. Danke.": "pt-p-642-ex2",
    "Ich bin morgen nach der Arbeit am Bahnhof verabredet.": "pt-d-619-ex1",
    "Ich bin morgen nach der Arbeit am Bahnhof verabredet. Danke.": "pt-d-619-ex2",
    "Ich fahre am Nachmittag.": "pt-b-650-ex1",
    "Ich fahre am Nachmittag, wenn ich kann.": "pt-b-650-ex2",
    "Ich bleibe drei Tage im Restaurant.": "pt-t-687-ex1",
    "Ich bleibe drei Tage im Restaurant. Danke.": "pt-t-687-ex2",
    "Ich bezahle die Rechnung bis Freitag.": "pt-p-643-ex1",
    "Ich bezahle die Rechnung bis Freitag. Danke.": "pt-p-643-ex2",
    "Ich bin morgen nach der Arbeit in der Innenstadt verabredet.": "pt-d-620-ex1",
    "Ich bin morgen nach der Arbeit in der Innenstadt verabredet. Danke.": "pt-d-620-ex2",
    "Ich fahre am Abend.": "pt-b-651-ex1",
    "Ich fahre am Abend, wenn ich kann.": "pt-b-651-ex2",
    "Ich bleibe drei Tage im Kino.": "pt-t-688-ex1",
    "Ich bleibe drei Tage im Kino. Danke.": "pt-t-688-ex2",
    "Ich bezahle das Angebot heute.": "pt-p-644-ex1",
    "Ich bezahle das Angebot heute. Danke.": "pt-p-644-ex2",
    "Ich bin morgen nach der Arbeit im Supermarkt verabredet.": "pt-d-621-ex1",
    "Ich bin morgen nach der Arbeit im Supermarkt verabredet. Danke.": "pt-d-621-ex2",
    "Ich fahre in der Nacht.": "pt-b-652-ex1",
    "Ich fahre in der Nacht, wenn ich kann.": "pt-b-652-ex2",
    "Ich bleibe drei Tage beim Arzt.": "pt-t-689-ex1",
    "Ich bleibe drei Tage beim Arzt. Danke.": "pt-t-689-ex2",
    "Ich bezahle das Angebot morgen.": "pt-p-645-ex1",
    "Ich bezahle das Angebot morgen. Danke.": "pt-p-645-ex2",
    "Ich bin morgen nach der Arbeit in der Apotheke verabredet.": "pt-d-622-ex1",
    "Ich bin morgen nach der Arbeit in der Apotheke verabredet. Danke.": "pt-d-622-ex2",
    "Ich fahre nachmittags.": "pt-b-653-ex1",
    "Ich fahre nachmittags, wenn ich kann.": "pt-b-653-ex2",
    "Ich bleibe drei Tage im Hotel.": "pt-t-690-ex1",
    "Ich bleibe drei Tage im Hotel. Danke.": "pt-t-690-ex2",
    "Ich bezahle das Angebot diese Woche.": "pt-p-646-ex1",
    "Ich bezahle das Angebot diese Woche. Danke.": "pt-p-646-ex2",
    "Ich bin morgen nach der Arbeit zu Hause verabredet.": "pt-d-623-ex1",
    "Ich bin morgen nach der Arbeit zu Hause verabredet. Danke.": "pt-d-623-ex2",
    "Ich fahre vormittags.": "pt-b-654-ex1",
    "Ich fahre vormittags, wenn ich kann.": "pt-b-654-ex2",
    "Ich bleibe eine Woche am Bahnhof.": "pt-t-691-ex1",
    "Ich bleibe eine Woche am Bahnhof. Danke.": "pt-t-691-ex2",
    "Ich bezahle das Angebot bis Freitag.": "pt-p-647-ex1",
    "Ich bezahle das Angebot bis Freitag. Danke.": "pt-p-647-ex2",
    "Ich bin morgen nach der Arbeit im Büro verabredet.": "pt-d-624-ex1",
    "Ich bin morgen nach der Arbeit im Büro verabredet. Danke.": "pt-d-624-ex2",
    "Ich fahre samstags.": "pt-b-655-ex1",
    "Ich fahre samstags, wenn ich kann.": "pt-b-655-ex2",
    "Ich bleibe eine Woche am Flughafen.": "pt-t-692-ex1",
    "Ich bleibe eine Woche am Flughafen. Danke.": "pt-t-692-ex2",
    "Ich bezahle den Vertrag heute.": "pt-p-648-ex1",
    "Ich bezahle den Vertrag heute. Danke.": "pt-p-648-ex2",
    "Ich bin am Montag um acht Uhr am Bahnhof verabredet.": "pt-d-625-ex1",
    "Ich bin am Montag um acht Uhr am Bahnhof verabredet. Danke.": "pt-d-625-ex2",
    "Ich fahre sonntags.": "pt-b-656-ex1",
    "Ich fahre sonntags, wenn ich kann.": "pt-b-656-ex2",
    "Ich bleibe eine Woche im Supermarkt.": "pt-t-693-ex1",
    "Ich bleibe eine Woche im Supermarkt. Danke.": "pt-t-693-ex2",
    "Ich bezahle den Vertrag morgen.": "pt-p-649-ex1",
    "Ich bezahle den Vertrag morgen. Danke.": "pt-p-649-ex2",
    "Ich bin am Montag um acht Uhr in der Innenstadt verabredet.": "pt-d-626-ex1",
    "Ich bin am Montag um acht Uhr in der Innenstadt verabredet. Danke.": "pt-d-626-ex2",
    "Ich komme am Morgen.": "pt-b-657-ex1",
    "Ich komme am Morgen, wenn ich kann.": "pt-b-657-ex2",
    "Ich bleibe eine Woche in der Apotheke.": "pt-t-694-ex1",
    "Ich bleibe eine Woche in der Apotheke. Danke.": "pt-t-694-ex2",
    "Ich bezahle den Vertrag diese Woche.": "pt-p-650-ex1",
    "Ich bezahle den Vertrag diese Woche. Danke.": "pt-p-650-ex2",
    "Ich bin am Montag um acht Uhr im Supermarkt verabredet.": "pt-d-627-ex1",
    "Ich bin am Montag um acht Uhr im Supermarkt verabredet. Danke.": "pt-d-627-ex2",
    "Ich komme am Nachmittag.": "pt-b-658-ex1",
    "Ich komme am Nachmittag, wenn ich kann.": "pt-b-658-ex2",
    "Ich bleibe eine Woche bei der Arbeit.": "pt-t-695-ex1",
    "Ich bleibe eine Woche bei der Arbeit. Danke.": "pt-t-695-ex2",
    "Ich bezahle den Vertrag bis Freitag.": "pt-p-651-ex1",
    "Ich bezahle den Vertrag bis Freitag. Danke.": "pt-p-651-ex2",
    "Ich bin am Montag um acht Uhr in der Apotheke verabredet.": "pt-d-628-ex1",
    "Ich bin am Montag um acht Uhr in der Apotheke verabredet. Danke.": "pt-d-628-ex2",
    "Ich komme am Abend.": "pt-b-659-ex1",
    "Ich komme am Abend, wenn ich kann.": "pt-b-659-ex2",
    "Ich bleibe eine Woche zu Hause.": "pt-t-696-ex1",
    "Ich bleibe eine Woche zu Hause. Danke.": "pt-t-696-ex2",
    "Ich bezahle die Bestellung heute.": "pt-p-652-ex1",
    "Ich bezahle die Bestellung heute. Danke.": "pt-p-652-ex2",
    "Ich bin am Montag um acht Uhr zu Hause verabredet.": "pt-d-629-ex1",
    "Ich bin am Montag um acht Uhr zu Hause verabredet. Danke.": "pt-d-629-ex2",
    "Ich komme in der Nacht.": "pt-b-660-ex1",
    "Ich komme in der Nacht, wenn ich kann.": "pt-b-660-ex2",
    "Ich bleibe eine Woche in der Stadt.": "pt-t-697-ex1",
    "Ich bleibe eine Woche in der Stadt. Danke.": "pt-t-697-ex2",
    "Ich bezahle die Bestellung morgen.": "pt-p-653-ex1",
    "Ich bezahle die Bestellung morgen. Danke.": "pt-p-653-ex2",
    "Ich bin am Montag um acht Uhr im Büro verabredet.": "pt-d-630-ex1",
    "Ich bin am Montag um acht Uhr im Büro verabredet. Danke.": "pt-d-630-ex2",
    "Ich komme nachmittags.": "pt-b-661-ex1",
    "Ich komme nachmittags, wenn ich kann.": "pt-b-661-ex2",
    "Ich bleibe eine Woche im Park.": "pt-t-698-ex1",
    "Ich bleibe eine Woche im Park. Danke.": "pt-t-698-ex2",
    "Ich bezahle die Bestellung diese Woche.": "pt-p-654-ex1",
    "Ich bezahle die Bestellung diese Woche. Danke.": "pt-p-654-ex2",
    "Ich bin am Montag um zehn Uhr am Bahnhof verabredet.": "pt-d-631-ex1",
    "Ich bin am Montag um zehn Uhr am Bahnhof verabredet. Danke.": "pt-d-631-ex2",
    "Ich komme vormittags.": "pt-b-662-ex1",
    "Ich komme vormittags, wenn ich kann.": "pt-b-662-ex2",
    "Ich bleibe eine Woche im Restaurant.": "pt-t-699-ex1",
    "Ich bleibe eine Woche im Restaurant. Danke.": "pt-t-699-ex2",
    "Ich bezahle die Bestellung bis Freitag.": "pt-p-655-ex1",
    "Ich bezahle die Bestellung bis Freitag. Danke.": "pt-p-655-ex2",
    "Ich bin am Montag um zehn Uhr in der Innenstadt verabredet.": "pt-d-632-ex1",
    "Ich bin am Montag um zehn Uhr in der Innenstadt verabredet. Danke.": "pt-d-632-ex2",
    "Ich komme samstags.": "pt-b-663-ex1",
    "Ich komme samstags, wenn ich kann.": "pt-b-663-ex2",
    "Ich bleibe eine Woche im Kino.": "pt-t-700-ex1",
    "Ich bleibe eine Woche im Kino. Danke.": "pt-t-700-ex2",
    "Ich bezahle den Termin heute.": "pt-p-656-ex1",
    "Ich bezahle den Termin heute. Danke.": "pt-p-656-ex2",
    "Ich bin am Montag um zehn Uhr im Supermarkt verabredet.": "pt-d-633-ex1",
    "Ich bin am Montag um zehn Uhr im Supermarkt verabredet. Danke.": "pt-d-633-ex2",
    "Ich komme sonntags.": "pt-b-664-ex1",
    "Ich komme sonntags, wenn ich kann.": "pt-b-664-ex2",
    "Ich bleibe eine Woche beim Arzt.": "pt-t-701-ex1",
    "Ich bleibe eine Woche beim Arzt. Danke.": "pt-t-701-ex2",
    "Ich bezahle den Termin morgen.": "pt-p-657-ex1",
    "Ich bezahle den Termin morgen. Danke.": "pt-p-657-ex2",
    "Ich bin am Montag um zehn Uhr in der Apotheke verabredet.": "pt-d-634-ex1",
    "Ich bin am Montag um zehn Uhr in der Apotheke verabredet. Danke.": "pt-d-634-ex2",
    "Ich gehe am Morgen.": "pt-b-665-ex1",
    "Ich gehe am Morgen, wenn ich kann.": "pt-b-665-ex2",
    "Ich bleibe eine Woche im Hotel.": "pt-t-702-ex1",
    "Ich bleibe eine Woche im Hotel. Danke.": "pt-t-702-ex2",
    "Ich bezahle den Termin diese Woche.": "pt-p-658-ex1",
    "Ich bezahle den Termin diese Woche. Danke.": "pt-p-658-ex2",
    "Ich bin am Montag um zehn Uhr zu Hause verabredet.": "pt-d-635-ex1",
    "Ich bin am Montag um zehn Uhr zu Hause verabredet. Danke.": "pt-d-635-ex2",
    "Ich gehe am Nachmittag.": "pt-b-666-ex1",
    "Ich gehe am Nachmittag, wenn ich kann.": "pt-b-666-ex2",
    "Ich bleibe bis Freitag am Bahnhof.": "pt-t-703-ex1",
    "Ich bleibe bis Freitag am Bahnhof. Danke.": "pt-t-703-ex2",
    "Ich bezahle den Termin bis Freitag.": "pt-p-659-ex1",
    "Ich bezahle den Termin bis Freitag. Danke.": "pt-p-659-ex2",
    "Ich bin am Montag um zehn Uhr im Büro verabredet.": "pt-d-636-ex1",
    "Ich bin am Montag um zehn Uhr im Büro verabredet. Danke.": "pt-d-636-ex2",
    "Ich gehe am Abend.": "pt-b-667-ex1",
    "Ich gehe am Abend, wenn ich kann.": "pt-b-667-ex2",
    "Ich bleibe bis Freitag am Flughafen.": "pt-t-704-ex1",
    "Ich bleibe bis Freitag am Flughafen. Danke.": "pt-t-704-ex2",
    "Ich bezahle die Lieferung heute.": "pt-p-660-ex1",
    "Ich bezahle die Lieferung heute. Danke.": "pt-p-660-ex2",
    "Ich bin am Montag um zwölf Uhr am Bahnhof verabredet.": "pt-d-637-ex1",
    "Ich bin am Montag um zwölf Uhr am Bahnhof verabredet. Danke.": "pt-d-637-ex2",
    "Ich gehe in der Nacht.": "pt-b-668-ex1",
    "Ich gehe in der Nacht, wenn ich kann.": "pt-b-668-ex2",
    "Ich bleibe bis Freitag im Supermarkt.": "pt-t-705-ex1",
    "Ich bleibe bis Freitag im Supermarkt. Danke.": "pt-t-705-ex2",
    "Ich bezahle die Lieferung morgen.": "pt-p-661-ex1",
    "Ich bezahle die Lieferung morgen. Danke.": "pt-p-661-ex2",
    "Ich bin am Montag um zwölf Uhr in der Innenstadt verabredet.": "pt-d-638-ex1",
    "Ich bin am Montag um zwölf Uhr in der Innenstadt verabredet. Danke.": "pt-d-638-ex2",
    "Ich gehe nachmittags.": "pt-b-669-ex1",
    "Ich gehe nachmittags, wenn ich kann.": "pt-b-669-ex2",
    "Ich bleibe bis Freitag in der Apotheke.": "pt-t-706-ex1",
    "Ich bleibe bis Freitag in der Apotheke. Danke.": "pt-t-706-ex2",
    "Ich bezahle die Lieferung diese Woche.": "pt-p-662-ex1",
    "Ich bezahle die Lieferung diese Woche. Danke.": "pt-p-662-ex2",
    "Ich bin am Montag um zwölf Uhr im Supermarkt verabredet.": "pt-d-639-ex1",
    "Ich bin am Montag um zwölf Uhr im Supermarkt verabredet. Danke.": "pt-d-639-ex2",
    "Ich gehe vormittags.": "pt-b-670-ex1",
    "Ich gehe vormittags, wenn ich kann.": "pt-b-670-ex2",
    "Ich bleibe bis Freitag bei der Arbeit.": "pt-t-707-ex1",
    "Ich bleibe bis Freitag bei der Arbeit. Danke.": "pt-t-707-ex2",
    "Ich bezahle die Lieferung bis Freitag.": "pt-p-663-ex1",
    "Ich bezahle die Lieferung bis Freitag. Danke.": "pt-p-663-ex2",
    "Ich bin am Montag um zwölf Uhr in der Apotheke verabredet.": "pt-d-640-ex1",
    "Ich bin am Montag um zwölf Uhr in der Apotheke verabredet. Danke.": "pt-d-640-ex2",
    "Ich gehe samstags.": "pt-b-671-ex1",
    "Ich gehe samstags, wenn ich kann.": "pt-b-671-ex2",
    "Ich bleibe bis Freitag zu Hause.": "pt-t-708-ex1",
    "Ich bleibe bis Freitag zu Hause. Danke.": "pt-t-708-ex2",
    "Ich ändere die Rechnung heute.": "pt-p-664-ex1",
    "Ich ändere die Rechnung heute. Danke.": "pt-p-664-ex2",
    "Ich bin am Montag um zwölf Uhr zu Hause verabredet.": "pt-d-641-ex1",
    "Ich bin am Montag um zwölf Uhr zu Hause verabredet. Danke.": "pt-d-641-ex2",
    "Ich gehe sonntags.": "pt-b-672-ex1",
    "Ich gehe sonntags, wenn ich kann.": "pt-b-672-ex2",
    "Ich bleibe bis Freitag in der Stadt.": "pt-t-709-ex1",
    "Ich bleibe bis Freitag in der Stadt. Danke.": "pt-t-709-ex2",
    "Ich ändere die Rechnung morgen.": "pt-p-665-ex1",
    "Ich ändere die Rechnung morgen. Danke.": "pt-p-665-ex2",
    "Ich bin am Montag um zwölf Uhr im Büro verabredet.": "pt-d-642-ex1",
    "Ich bin am Montag um zwölf Uhr im Büro verabredet. Danke.": "pt-d-642-ex2",
    "Ich arbeite dort.": "pt-b-674-ex1",
    "Ich arbeite gern dort.": "pt-b-674-ex2",
    "Ich bleibe bis Freitag im Park.": "pt-t-710-ex1",
    "Ich bleibe bis Freitag im Park. Danke.": "pt-t-710-ex2",
    "Ich ändere die Rechnung diese Woche.": "pt-p-666-ex1",
    "Ich ändere die Rechnung diese Woche. Danke.": "pt-p-666-ex2",
    "Ich bin am Montag am Nachmittag am Bahnhof verabredet.": "pt-d-643-ex1",
    "Ich bin am Montag am Nachmittag am Bahnhof verabredet. Danke.": "pt-d-643-ex2",
    "Ich arbeite zu Hause.": "pt-b-675-ex1",
    "Ich arbeite gern zu Hause.": "pt-b-675-ex2",
    "Ich bleibe bis Freitag im Restaurant.": "pt-t-711-ex1",
    "Ich bleibe bis Freitag im Restaurant. Danke.": "pt-t-711-ex2",
    "Ich ändere die Rechnung bis Freitag.": "pt-p-667-ex1",
    "Ich ändere die Rechnung bis Freitag. Danke.": "pt-p-667-ex2",
    "Ich bin am Montag am Nachmittag in der Innenstadt verabredet.": "pt-d-644-ex1",
    "Ich bin am Montag am Nachmittag in der Innenstadt verabredet. Danke.": "pt-d-644-ex2",
    "Ich arbeite im Büro.": "pt-b-676-ex1",
    "Ich arbeite gern im Büro.": "pt-b-676-ex2",
    "Ich bleibe bis Freitag im Kino.": "pt-t-712-ex1",
    "Ich bleibe bis Freitag im Kino. Danke.": "pt-t-712-ex2",
    "Ich ändere das Angebot heute.": "pt-p-668-ex1",
    "Ich ändere das Angebot heute. Danke.": "pt-p-668-ex2",
    "Ich bin am Montag am Nachmittag im Supermarkt verabredet.": "pt-d-645-ex1",
    "Ich bin am Montag am Nachmittag im Supermarkt verabredet. Danke.": "pt-d-645-ex2",
    "Ich arbeite in der Stadt.": "pt-b-677-ex1",
    "Ich arbeite gern in der Stadt.": "pt-b-677-ex2",
    "Ich bleibe bis Freitag beim Arzt.": "pt-t-713-ex1",
    "Ich bleibe bis Freitag beim Arzt. Danke.": "pt-t-713-ex2",
    "Ich ändere das Angebot morgen.": "pt-p-669-ex1",
    "Ich ändere das Angebot morgen. Danke.": "pt-p-669-ex2",
    "Ich bin am Montag am Nachmittag in der Apotheke verabredet.": "pt-d-646-ex1",
    "Ich bin am Montag am Nachmittag in der Apotheke verabredet. Danke.": "pt-d-646-ex2",
    "Ich arbeite am Bahnhof.": "pt-b-678-ex1",
    "Ich arbeite gern am Bahnhof.": "pt-b-678-ex2",
    "Ich bleibe bis Freitag im Hotel.": "pt-t-714-ex1",
    "Ich bleibe bis Freitag im Hotel. Danke.": "pt-t-714-ex2",
    "Ich ändere das Angebot diese Woche.": "pt-p-670-ex1",
    "Ich ändere das Angebot diese Woche. Danke.": "pt-p-670-ex2",
    "Ich bin am Montag am Nachmittag zu Hause verabredet.": "pt-d-647-ex1",
    "Ich bin am Montag am Nachmittag zu Hause verabredet. Danke.": "pt-d-647-ex2",
    "Ich arbeite im Supermarkt.": "pt-b-679-ex1",
    "Ich arbeite gern im Supermarkt.": "pt-b-679-ex2",
    "Ich bleibe bis Sonntag am Bahnhof.": "pt-t-715-ex1",
    "Ich bleibe bis Sonntag am Bahnhof. Danke.": "pt-t-715-ex2",
    "Ich ändere das Angebot bis Freitag.": "pt-p-671-ex1",
    "Ich ändere das Angebot bis Freitag. Danke.": "pt-p-671-ex2",
    "Ich bin am Montag am Nachmittag im Büro verabredet.": "pt-d-648-ex1",
    "Ich bin am Montag am Nachmittag im Büro verabredet. Danke.": "pt-d-648-ex2",
    "Ich arbeite im Café.": "pt-b-680-ex1",
    "Ich arbeite gern im Café.": "pt-b-680-ex2",
    "Ich bleibe bis Sonntag am Flughafen.": "pt-t-716-ex1",
    "Ich bleibe bis Sonntag am Flughafen. Danke.": "pt-t-716-ex2",
    "Ich ändere den Vertrag heute.": "pt-p-672-ex1",
    "Ich ändere den Vertrag heute. Danke.": "pt-p-672-ex2",
    "Ich bin am Montag am Abend am Bahnhof verabredet.": "pt-d-649-ex1",
    "Ich bin am Montag am Abend am Bahnhof verabredet. Danke.": "pt-d-649-ex2",
    "Ich arbeite im Restaurant.": "pt-b-681-ex1",
    "Ich arbeite gern im Restaurant.": "pt-b-681-ex2",
    "Ich bleibe bis Sonntag im Supermarkt.": "pt-t-717-ex1",
    "Ich bleibe bis Sonntag im Supermarkt. Danke.": "pt-t-717-ex2",
    "Ich ändere den Vertrag morgen.": "pt-p-673-ex1",
    "Ich ändere den Vertrag morgen. Danke.": "pt-p-673-ex2",
    "Ich bin am Montag am Abend in der Innenstadt verabredet.": "pt-d-650-ex1",
    "Ich bin am Montag am Abend in der Innenstadt verabredet. Danke.": "pt-d-650-ex2",
    "Ich arbeite im Park.": "pt-b-682-ex1",
    "Ich arbeite gern im Park.": "pt-b-682-ex2",
    "Ich bleibe bis Sonntag in der Apotheke.": "pt-t-718-ex1",
    "Ich bleibe bis Sonntag in der Apotheke. Danke.": "pt-t-718-ex2",
    "Ich ändere den Vertrag diese Woche.": "pt-p-674-ex1",
    "Ich ändere den Vertrag diese Woche. Danke.": "pt-p-674-ex2",
    "Ich bin am Montag am Abend im Supermarkt verabredet.": "pt-d-651-ex1",
    "Ich bin am Montag am Abend im Supermarkt verabredet. Danke.": "pt-d-651-ex2",
    "Ich arbeite beim Arzt.": "pt-b-683-ex1",
    "Ich arbeite gern beim Arzt.": "pt-b-683-ex2",
    "Ich bleibe bis Sonntag bei der Arbeit.": "pt-t-719-ex1",
    "Ich bleibe bis Sonntag bei der Arbeit. Danke.": "pt-t-719-ex2",
    "Ich ändere den Vertrag bis Freitag.": "pt-p-675-ex1",
    "Ich ändere den Vertrag bis Freitag. Danke.": "pt-p-675-ex2",
    "Ich bin am Montag am Abend in der Apotheke verabredet.": "pt-d-652-ex1",
    "Ich bin am Montag am Abend in der Apotheke verabredet. Danke.": "pt-d-652-ex2",
    "Ich arbeite am Flughafen.": "pt-b-684-ex1",
    "Ich arbeite gern am Flughafen.": "pt-b-684-ex2",
    "Ich bleibe bis Sonntag zu Hause.": "pt-t-720-ex1",
    "Ich bleibe bis Sonntag zu Hause. Danke.": "pt-t-720-ex2",
    "Ich ändere die Bestellung heute.": "pt-p-676-ex1",
    "Ich ändere die Bestellung heute. Danke.": "pt-p-676-ex2",
    "Ich bin am Montag am Abend zu Hause verabredet.": "pt-d-653-ex1",
    "Ich bin am Montag am Abend zu Hause verabredet. Danke.": "pt-d-653-ex2",
    "Ich wohne hier.": "pt-b-685-ex1",
    "Ich wohne gern hier.": "pt-b-685-ex2",
    "Ich bleibe bis Sonntag in der Stadt.": "pt-t-721-ex1",
    "Ich bleibe bis Sonntag in der Stadt. Danke.": "pt-t-721-ex2",
    "Ich ändere die Bestellung morgen.": "pt-p-677-ex1",
    "Ich ändere die Bestellung morgen. Danke.": "pt-p-677-ex2",
    "Ich bin am Montag am Abend im Büro verabredet.": "pt-d-654-ex1",
    "Ich bin am Montag am Abend im Büro verabredet. Danke.": "pt-d-654-ex2",
    "Ich wohne dort.": "pt-b-686-ex1",
    "Ich wohne gern dort.": "pt-b-686-ex2",
    "Ich bleibe bis Sonntag im Park.": "pt-t-722-ex1",
    "Ich bleibe bis Sonntag im Park. Danke.": "pt-t-722-ex2",
    "Ich ändere die Bestellung diese Woche.": "pt-p-678-ex1",
    "Ich ändere die Bestellung diese Woche. Danke.": "pt-p-678-ex2",
    "Ich bin am Montag nach der Arbeit am Bahnhof verabredet.": "pt-d-655-ex1",
    "Ich bin am Montag nach der Arbeit am Bahnhof verabredet. Danke.": "pt-d-655-ex2",
    "Ich wohne zu Hause.": "pt-b-687-ex1",
    "Ich wohne gern zu Hause.": "pt-b-687-ex2",
    "Ich bleibe bis Sonntag im Restaurant.": "pt-t-723-ex1",
    "Ich bleibe bis Sonntag im Restaurant. Danke.": "pt-t-723-ex2",
    "Ich ändere die Bestellung bis Freitag.": "pt-p-679-ex1",
    "Ich ändere die Bestellung bis Freitag. Danke.": "pt-p-679-ex2",
    "Ich bin am Montag nach der Arbeit in der Innenstadt verabredet.": "pt-d-656-ex1",
    "Ich bin am Montag nach der Arbeit in der Innenstadt verabredet. Danke.": "pt-d-656-ex2",
    "Ich wohne im Büro.": "pt-b-688-ex1",
    "Ich wohne gern im Büro.": "pt-b-688-ex2",
    "Ich bleibe bis Sonntag im Kino.": "pt-t-724-ex1",
    "Ich bleibe bis Sonntag im Kino. Danke.": "pt-t-724-ex2",
    "Ich ändere den Termin heute.": "pt-p-680-ex1",
    "Ich ändere den Termin heute. Danke.": "pt-p-680-ex2",
    "Ich bin am Montag nach der Arbeit im Supermarkt verabredet.": "pt-d-657-ex1",
    "Ich bin am Montag nach der Arbeit im Supermarkt verabredet. Danke.": "pt-d-657-ex2",
    "Ich wohne in der Stadt.": "pt-b-689-ex1",
    "Ich wohne gern in der Stadt.": "pt-b-689-ex2",
    "Ich bleibe bis Sonntag beim Arzt.": "pt-t-725-ex1",
    "Ich bleibe bis Sonntag beim Arzt. Danke.": "pt-t-725-ex2",
    "Ich ändere den Termin morgen.": "pt-p-681-ex1",
    "Ich ändere den Termin morgen. Danke.": "pt-p-681-ex2",
    "Ich bin am Montag nach der Arbeit in der Apotheke verabredet.": "pt-d-658-ex1",
    "Ich bin am Montag nach der Arbeit in der Apotheke verabredet. Danke.": "pt-d-658-ex2",
    "Ich wohne am Bahnhof.": "pt-b-690-ex1",
    "Ich wohne gern am Bahnhof.": "pt-b-690-ex2",
    "Ich bleibe bis Sonntag im Hotel.": "pt-t-726-ex1",
    "Ich bleibe bis Sonntag im Hotel. Danke.": "pt-t-726-ex2",
    "Ich ändere den Termin diese Woche.": "pt-p-682-ex1",
    "Ich ändere den Termin diese Woche. Danke.": "pt-p-682-ex2",
    "Ich bin am Montag nach der Arbeit zu Hause verabredet.": "pt-d-659-ex1",
    "Ich bin am Montag nach der Arbeit zu Hause verabredet. Danke.": "pt-d-659-ex2",
    "Ich wohne im Supermarkt.": "pt-b-691-ex1",
    "Ich wohne gern im Supermarkt.": "pt-b-691-ex2",
    "Ich bleibe nur kurz am Bahnhof.": "pt-t-727-ex1",
    "Ich bleibe nur kurz am Bahnhof. Danke.": "pt-t-727-ex2",
    "Ich ändere den Termin bis Freitag.": "pt-p-683-ex1",
    "Ich ändere den Termin bis Freitag. Danke.": "pt-p-683-ex2",
    "Ich bin am Montag nach der Arbeit im Büro verabredet.": "pt-d-660-ex1",
    "Ich bin am Montag nach der Arbeit im Büro verabredet. Danke.": "pt-d-660-ex2",
    "Ich wohne im Café.": "pt-b-692-ex1",
    "Ich wohne gern im Café.": "pt-b-692-ex2",
    "Ich bleibe nur kurz am Flughafen.": "pt-t-728-ex1",
    "Ich bleibe nur kurz am Flughafen. Danke.": "pt-t-728-ex2",
    "Ich ändere die Lieferung heute.": "pt-p-684-ex1",
    "Ich ändere die Lieferung heute. Danke.": "pt-p-684-ex2",
    "Ich bin am Freitag um acht Uhr am Bahnhof verabredet.": "pt-d-661-ex1",
    "Ich bin am Freitag um acht Uhr am Bahnhof verabredet. Danke.": "pt-d-661-ex2",
    "Ich wohne im Restaurant.": "pt-b-693-ex1",
    "Ich wohne gern im Restaurant.": "pt-b-693-ex2",
    "Ich bleibe nur kurz im Supermarkt.": "pt-t-729-ex1",
    "Ich bleibe nur kurz im Supermarkt. Danke.": "pt-t-729-ex2",
    "Ich ändere die Lieferung morgen.": "pt-p-685-ex1",
    "Ich ändere die Lieferung morgen. Danke.": "pt-p-685-ex2",
    "Ich bin am Freitag um acht Uhr in der Innenstadt verabredet.": "pt-d-662-ex1",
    "Ich bin am Freitag um acht Uhr in der Innenstadt verabredet. Danke.": "pt-d-662-ex2",
    "Ich wohne im Park.": "pt-b-694-ex1",
    "Ich wohne gern im Park.": "pt-b-694-ex2",
    "Ich bleibe nur kurz in der Apotheke.": "pt-t-730-ex1",
    "Ich bleibe nur kurz in der Apotheke. Danke.": "pt-t-730-ex2",
    "Ich ändere die Lieferung diese Woche.": "pt-p-686-ex1",
    "Ich ändere die Lieferung diese Woche. Danke.": "pt-p-686-ex2",
    "Ich bin am Freitag um acht Uhr im Supermarkt verabredet.": "pt-d-663-ex1",
    "Ich bin am Freitag um acht Uhr im Supermarkt verabredet. Danke.": "pt-d-663-ex2",
    "Ich wohne beim Arzt.": "pt-b-695-ex1",
    "Ich wohne gern beim Arzt.": "pt-b-695-ex2",
    "Ich bleibe nur kurz bei der Arbeit.": "pt-t-731-ex1",
    "Ich bleibe nur kurz bei der Arbeit. Danke.": "pt-t-731-ex2",
    "Ich ändere die Lieferung bis Freitag.": "pt-p-687-ex1",
    "Ich ändere die Lieferung bis Freitag. Danke.": "pt-p-687-ex2",
    "Ich bin am Freitag um acht Uhr in der Apotheke verabredet.": "pt-d-664-ex1",
    "Ich bin am Freitag um acht Uhr in der Apotheke verabredet. Danke.": "pt-d-664-ex2",
    "Ich wohne am Flughafen.": "pt-b-696-ex1",
    "Ich wohne gern am Flughafen.": "pt-b-696-ex2",
    "Ich bleibe nur kurz zu Hause.": "pt-t-732-ex1",
    "Ich bleibe nur kurz zu Hause. Danke.": "pt-t-732-ex2",
    "Ich storniere die Rechnung heute.": "pt-p-688-ex1",
    "Ich storniere die Rechnung heute. Danke.": "pt-p-688-ex2",
    "Ich bin am Freitag um acht Uhr zu Hause verabredet.": "pt-d-665-ex1",
    "Ich bin am Freitag um acht Uhr zu Hause verabredet. Danke.": "pt-d-665-ex2",
    "Ich spiele hier.": "pt-b-697-ex1",
    "Ich spiele gern hier.": "pt-b-697-ex2",
    "Ich bleibe nur kurz in der Stadt.": "pt-t-733-ex1",
    "Ich bleibe nur kurz in der Stadt. Danke.": "pt-t-733-ex2",
    "Ich storniere die Rechnung morgen.": "pt-p-689-ex1",
    "Ich storniere die Rechnung morgen. Danke.": "pt-p-689-ex2",
    "Ich bin am Freitag um acht Uhr im Büro verabredet.": "pt-d-666-ex1",
    "Ich bin am Freitag um acht Uhr im Büro verabredet. Danke.": "pt-d-666-ex2",
    "Ich spiele dort.": "pt-b-698-ex1",
    "Ich spiele gern dort.": "pt-b-698-ex2",
    "Ich bleibe nur kurz im Park.": "pt-t-734-ex1",
    "Ich bleibe nur kurz im Park. Danke.": "pt-t-734-ex2",
    "Ich storniere die Rechnung diese Woche.": "pt-p-690-ex1",
    "Ich storniere die Rechnung diese Woche. Danke.": "pt-p-690-ex2",
    "Ich bin am Freitag um zehn Uhr am Bahnhof verabredet.": "pt-d-667-ex1",
    "Ich bin am Freitag um zehn Uhr am Bahnhof verabredet. Danke.": "pt-d-667-ex2",
    "Ich spiele zu Hause.": "pt-b-699-ex1",
    "Ich spiele gern zu Hause.": "pt-b-699-ex2",
    "Ich bleibe nur kurz im Restaurant.": "pt-t-735-ex1",
    "Ich bleibe nur kurz im Restaurant. Danke.": "pt-t-735-ex2",
    "Ich storniere die Rechnung bis Freitag.": "pt-p-691-ex1",
    "Ich storniere die Rechnung bis Freitag. Danke.": "pt-p-691-ex2",
    "Ich bin am Freitag um zehn Uhr in der Innenstadt verabredet.": "pt-d-668-ex1",
    "Ich bin am Freitag um zehn Uhr in der Innenstadt verabredet. Danke.": "pt-d-668-ex2",
    "Ich spiele im Büro.": "pt-b-700-ex1",
    "Ich spiele gern im Büro.": "pt-b-700-ex2",
    "Ich bleibe nur kurz im Kino.": "pt-t-736-ex1",
    "Ich bleibe nur kurz im Kino. Danke.": "pt-t-736-ex2",
    "Ich storniere das Angebot heute.": "pt-p-692-ex1",
    "Ich storniere das Angebot heute. Danke.": "pt-p-692-ex2",
    "Ich bin am Freitag um zehn Uhr im Supermarkt verabredet.": "pt-d-669-ex1",
    "Ich bin am Freitag um zehn Uhr im Supermarkt verabredet. Danke.": "pt-d-669-ex2",
    "Ich spiele in der Stadt.": "pt-b-701-ex1",
    "Ich spiele gern in der Stadt.": "pt-b-701-ex2",
    "Ich bleibe nur kurz beim Arzt.": "pt-t-737-ex1",
    "Ich bleibe nur kurz beim Arzt. Danke.": "pt-t-737-ex2",
    "Ich storniere das Angebot morgen.": "pt-p-693-ex1",
    "Ich storniere das Angebot morgen. Danke.": "pt-p-693-ex2",
    "Ich bin am Freitag um zehn Uhr in der Apotheke verabredet.": "pt-d-670-ex1",
    "Ich bin am Freitag um zehn Uhr in der Apotheke verabredet. Danke.": "pt-d-670-ex2",
    "Ich spiele am Bahnhof.": "pt-b-702-ex1",
    "Ich spiele gern am Bahnhof.": "pt-b-702-ex2",
    "Ich bleibe nur kurz im Hotel.": "pt-t-738-ex1",
    "Ich bleibe nur kurz im Hotel. Danke.": "pt-t-738-ex2",
    "Ich storniere das Angebot diese Woche.": "pt-p-694-ex1",
    "Ich storniere das Angebot diese Woche. Danke.": "pt-p-694-ex2",
    "Ich bin am Freitag um zehn Uhr zu Hause verabredet.": "pt-d-671-ex1",
    "Ich bin am Freitag um zehn Uhr zu Hause verabredet. Danke.": "pt-d-671-ex2",
    "Ich spiele im Supermarkt.": "pt-b-703-ex1",
    "Ich spiele gern im Supermarkt.": "pt-b-703-ex2",
    "Ich bleibe zwei Wochen am Bahnhof.": "pt-t-739-ex1",
    "Ich bleibe zwei Wochen am Bahnhof. Danke.": "pt-t-739-ex2",
    "Ich storniere das Angebot bis Freitag.": "pt-p-695-ex1",
    "Ich storniere das Angebot bis Freitag. Danke.": "pt-p-695-ex2",
    "Ich bin am Freitag um zehn Uhr im Büro verabredet.": "pt-d-672-ex1",
    "Ich bin am Freitag um zehn Uhr im Büro verabredet. Danke.": "pt-d-672-ex2",
    "Ich spiele im Café.": "pt-b-704-ex1",
    "Ich spiele gern im Café.": "pt-b-704-ex2",
    "Ich bleibe zwei Wochen am Flughafen.": "pt-t-740-ex1",
    "Ich bleibe zwei Wochen am Flughafen. Danke.": "pt-t-740-ex2",
    "Ich storniere den Vertrag heute.": "pt-p-696-ex1",
    "Ich storniere den Vertrag heute. Danke.": "pt-p-696-ex2",
    "Ich bin am Freitag um zwölf Uhr am Bahnhof verabredet.": "pt-d-673-ex1",
    "Ich bin am Freitag um zwölf Uhr am Bahnhof verabredet. Danke.": "pt-d-673-ex2",
    "Ich spiele im Restaurant.": "pt-b-705-ex1",
    "Ich spiele gern im Restaurant.": "pt-b-705-ex2",
    "Ich bleibe zwei Wochen im Supermarkt.": "pt-t-741-ex1",
    "Ich bleibe zwei Wochen im Supermarkt. Danke.": "pt-t-741-ex2",
    "Ich storniere den Vertrag morgen.": "pt-p-697-ex1",
    "Ich storniere den Vertrag morgen. Danke.": "pt-p-697-ex2",
    "Ich bin am Freitag um zwölf Uhr in der Innenstadt verabredet.": "pt-d-674-ex1",
    "Ich bin am Freitag um zwölf Uhr in der Innenstadt verabredet. Danke.": "pt-d-674-ex2",
    "Ich spiele im Park.": "pt-b-706-ex1",
    "Ich spiele gern im Park.": "pt-b-706-ex2",
    "Ich bleibe zwei Wochen in der Apotheke.": "pt-t-742-ex1",
    "Ich bleibe zwei Wochen in der Apotheke. Danke.": "pt-t-742-ex2",
    "Ich storniere den Vertrag diese Woche.": "pt-p-698-ex1",
    "Ich storniere den Vertrag diese Woche. Danke.": "pt-p-698-ex2",
    "Ich bin am Freitag um zwölf Uhr im Supermarkt verabredet.": "pt-d-675-ex1",
    "Ich bin am Freitag um zwölf Uhr im Supermarkt verabredet. Danke.": "pt-d-675-ex2",
    "Ich spiele beim Arzt.": "pt-b-707-ex1",
    "Ich spiele gern beim Arzt.": "pt-b-707-ex2",
    "Ich bleibe zwei Wochen bei der Arbeit.": "pt-t-743-ex1",
    "Ich bleibe zwei Wochen bei der Arbeit. Danke.": "pt-t-743-ex2",
    "Ich storniere den Vertrag bis Freitag.": "pt-p-699-ex1",
    "Ich storniere den Vertrag bis Freitag. Danke.": "pt-p-699-ex2",
    "Ich bin am Freitag um zwölf Uhr in der Apotheke verabredet.": "pt-d-676-ex1",
    "Ich bin am Freitag um zwölf Uhr in der Apotheke verabredet. Danke.": "pt-d-676-ex2",
    "Ich spiele am Flughafen.": "pt-b-708-ex1",
    "Ich spiele gern am Flughafen.": "pt-b-708-ex2",
    "Ich bleibe zwei Wochen zu Hause.": "pt-t-744-ex1",
    "Ich bleibe zwei Wochen zu Hause. Danke.": "pt-t-744-ex2",
    "Ich storniere die Bestellung heute.": "pt-p-700-ex1",
    "Ich storniere die Bestellung heute. Danke.": "pt-p-700-ex2",
    "Ich bin am Freitag um zwölf Uhr zu Hause verabredet.": "pt-d-677-ex1",
    "Ich bin am Freitag um zwölf Uhr zu Hause verabredet. Danke.": "pt-d-677-ex2",
    "Ich lerne hier.": "pt-b-709-ex1",
    "Ich lerne gern hier.": "pt-b-709-ex2",
    "Ich bleibe zwei Wochen in der Stadt.": "pt-t-745-ex1",
    "Ich bleibe zwei Wochen in der Stadt. Danke.": "pt-t-745-ex2",
    "Ich storniere die Bestellung morgen.": "pt-p-701-ex1",
    "Ich storniere die Bestellung morgen. Danke.": "pt-p-701-ex2",
    "Ich bin am Freitag um zwölf Uhr im Büro verabredet.": "pt-d-678-ex1",
    "Ich bin am Freitag um zwölf Uhr im Büro verabredet. Danke.": "pt-d-678-ex2",
    "Ich lerne dort.": "pt-b-710-ex1",
    "Ich lerne gern dort.": "pt-b-710-ex2",
    "Ich bleibe zwei Wochen im Park.": "pt-t-746-ex1",
    "Ich bleibe zwei Wochen im Park. Danke.": "pt-t-746-ex2",
    "Ich storniere die Bestellung diese Woche.": "pt-p-702-ex1",
    "Ich storniere die Bestellung diese Woche. Danke.": "pt-p-702-ex2",
    "Ich bin am Freitag am Nachmittag am Bahnhof verabredet.": "pt-d-679-ex1",
    "Ich bin am Freitag am Nachmittag am Bahnhof verabredet. Danke.": "pt-d-679-ex2",
    "Ich lerne zu Hause.": "pt-b-711-ex1",
    "Ich lerne gern zu Hause.": "pt-b-711-ex2",
    "Ich bleibe zwei Wochen im Restaurant.": "pt-t-747-ex1",
    "Ich bleibe zwei Wochen im Restaurant. Danke.": "pt-t-747-ex2",
    "Ich storniere die Bestellung bis Freitag.": "pt-p-703-ex1",
    "Ich storniere die Bestellung bis Freitag. Danke.": "pt-p-703-ex2",
    "Ich bin am Freitag am Nachmittag in der Innenstadt verabredet.": "pt-d-680-ex1",
    "Ich bin am Freitag am Nachmittag in der Innenstadt verabredet. Danke.": "pt-d-680-ex2",
    "Ich lerne im Büro.": "pt-b-712-ex1",
    "Ich lerne gern im Büro.": "pt-b-712-ex2",
    "Ich bleibe zwei Wochen im Kino.": "pt-t-748-ex1",
    "Ich bleibe zwei Wochen im Kino. Danke.": "pt-t-748-ex2",
    "Ich storniere den Termin heute.": "pt-p-704-ex1",
    "Ich storniere den Termin heute. Danke.": "pt-p-704-ex2",
    "Ich bin am Freitag am Nachmittag im Supermarkt verabredet.": "pt-d-681-ex1",
    "Ich bin am Freitag am Nachmittag im Supermarkt verabredet. Danke.": "pt-d-681-ex2",
    "Ich lerne in der Stadt.": "pt-b-713-ex1",
    "Ich lerne gern in der Stadt.": "pt-b-713-ex2",
    "Ich bleibe zwei Wochen beim Arzt.": "pt-t-749-ex1",
    "Ich bleibe zwei Wochen beim Arzt. Danke.": "pt-t-749-ex2",
    "Ich storniere den Termin morgen.": "pt-p-705-ex1",
    "Ich storniere den Termin morgen. Danke.": "pt-p-705-ex2",
    "Ich bin am Freitag am Nachmittag in der Apotheke verabredet.": "pt-d-682-ex1",
    "Ich bin am Freitag am Nachmittag in der Apotheke verabredet. Danke.": "pt-d-682-ex2",
    "Ich lerne am Bahnhof.": "pt-b-714-ex1",
    "Ich lerne gern am Bahnhof.": "pt-b-714-ex2",
    "Ich bleibe zwei Wochen im Hotel.": "pt-t-750-ex1",
    "Ich bleibe zwei Wochen im Hotel. Danke.": "pt-t-750-ex2",
    "Ich storniere den Termin diese Woche.": "pt-p-706-ex1",
    "Ich storniere den Termin diese Woche. Danke.": "pt-p-706-ex2",
    "Ich bin am Freitag am Nachmittag zu Hause verabredet.": "pt-d-683-ex1",
    "Ich bin am Freitag am Nachmittag zu Hause verabredet. Danke.": "pt-d-683-ex2",
    "Ich lerne im Supermarkt.": "pt-b-715-ex1",
    "Ich lerne gern im Supermarkt.": "pt-b-715-ex2",
    "Ich möchte bezahlen.": "pt-t-751-ex1",
    "Ich möchte bezahlen. Danke.": "pt-t-751-ex2",
    "Ich storniere den Termin bis Freitag.": "pt-p-707-ex1",
    "Ich storniere den Termin bis Freitag. Danke.": "pt-p-707-ex2",
    "Ich bin am Freitag am Nachmittag im Büro verabredet.": "pt-d-684-ex1",
    "Ich bin am Freitag am Nachmittag im Büro verabredet. Danke.": "pt-d-684-ex2",
    "Ich lerne im Café.": "pt-b-716-ex1",
    "Ich lerne gern im Café.": "pt-b-716-ex2",
    "Ich möchte fragen.": "pt-t-753-ex1",
    "Ich möchte fragen. Danke.": "pt-t-753-ex2",
    "Ich storniere die Lieferung heute.": "pt-p-708-ex1",
    "Ich storniere die Lieferung heute. Danke.": "pt-p-708-ex2",
    "Ich bin am Freitag am Abend am Bahnhof verabredet.": "pt-d-685-ex1",
    "Ich bin am Freitag am Abend am Bahnhof verabredet. Danke.": "pt-d-685-ex2",
    "Ich lerne im Restaurant.": "pt-b-717-ex1",
    "Ich lerne gern im Restaurant.": "pt-b-717-ex2",
    "Ich möchte telefonieren.": "pt-t-754-ex1",
    "Ich möchte telefonieren. Danke.": "pt-t-754-ex2",
    "Ich storniere die Lieferung morgen.": "pt-p-709-ex1",
    "Ich storniere die Lieferung morgen. Danke.": "pt-p-709-ex2",
    "Ich bin am Freitag am Abend in der Innenstadt verabredet.": "pt-d-686-ex1",
    "Ich bin am Freitag am Abend in der Innenstadt verabredet. Danke.": "pt-d-686-ex2",
    "Ich lerne im Park.": "pt-b-718-ex1",
    "Ich lerne gern im Park.": "pt-b-718-ex2",
    "Ich möchte mein Gepäck holen.": "pt-t-755-ex1",
    "Ich möchte mein Gepäck holen. Danke.": "pt-t-755-ex2",
    "Ich storniere die Lieferung diese Woche.": "pt-p-710-ex1",
    "Ich storniere die Lieferung diese Woche. Danke.": "pt-p-710-ex2",
    "Ich bin am Freitag am Abend im Supermarkt verabredet.": "pt-d-687-ex1",
    "Ich bin am Freitag am Abend im Supermarkt verabredet. Danke.": "pt-d-687-ex2",
    "Ich lerne beim Arzt.": "pt-b-719-ex1",
    "Ich lerne gern beim Arzt.": "pt-b-719-ex2",
    "Ich möchte das Zimmer wechseln.": "pt-t-756-ex1",
    "Ich möchte das Zimmer wechseln. Danke.": "pt-t-756-ex2",
    "Ich storniere die Lieferung bis Freitag.": "pt-p-711-ex1",
    "Ich storniere die Lieferung bis Freitag. Danke.": "pt-p-711-ex2",
    "Ich bin am Freitag am Abend in der Apotheke verabredet.": "pt-d-688-ex1",
    "Ich bin am Freitag am Abend in der Apotheke verabredet. Danke.": "pt-d-688-ex2",
    "Ich lerne am Flughafen.": "pt-b-720-ex1",
    "Ich lerne gern am Flughafen.": "pt-b-720-ex2",
    "Ich möchte frühstücken.": "pt-t-757-ex1",
    "Ich möchte frühstücken. Danke.": "pt-t-757-ex2",
    "Ich freue mich auf Ihre Antwort.": "pt-p-712-ex1",
    "Ich freue mich auf Ihre Antwort. Danke.": "pt-p-712-ex2",
    "Ich bin am Freitag am Abend zu Hause verabredet.": "pt-d-689-ex1",
    "Ich bin am Freitag am Abend zu Hause verabredet. Danke.": "pt-d-689-ex2",
    "Ich koche hier.": "pt-b-721-ex1",
    "Ich koche gern hier.": "pt-b-721-ex2",
    "Ich möchte die Rechnung bekommen.": "pt-t-758-ex1",
    "Ich möchte die Rechnung bekommen. Danke.": "pt-t-758-ex2",
    "Ich freue mich auf das Treffen.": "pt-p-713-ex1",
    "Ich freue mich auf das Treffen. Danke.": "pt-p-713-ex2",
    "Ich bin am Freitag am Abend im Büro verabredet.": "pt-d-690-ex1",
    "Ich bin am Freitag am Abend im Büro verabredet. Danke.": "pt-d-690-ex2",
    "Ich koche dort.": "pt-b-722-ex1",
    "Ich koche gern dort.": "pt-b-722-ex2",
    "Ich möchte auschecken, bitte.": "pt-t-759-ex1",
    "Ich möchte auschecken, bitte. Danke.": "pt-t-759-ex2",
    "Ich freue mich auf die Zusammenarbeit.": "pt-p-714-ex1",
    "Ich freue mich auf die Zusammenarbeit. Danke.": "pt-p-714-ex2",
    "Ich bin am Freitag nach der Arbeit am Bahnhof verabredet.": "pt-d-691-ex1",
    "Ich bin am Freitag nach der Arbeit am Bahnhof verabredet. Danke.": "pt-d-691-ex2",
    "Ich koche zu Hause.": "pt-b-723-ex1",
    "Ich koche gern zu Hause.": "pt-b-723-ex2",
    "Ich möchte bezahlen, bitte.": "pt-t-760-ex1",
    "Ich möchte bezahlen, bitte. Danke.": "pt-t-760-ex2",
    "Ich freue mich auf Ihren Besuch.": "pt-p-715-ex1",
    "Ich freue mich auf Ihren Besuch. Danke.": "pt-p-715-ex2",
    "Ich bin am Freitag nach der Arbeit in der Innenstadt verabredet.": "pt-d-692-ex1",
    "Ich bin am Freitag nach der Arbeit in der Innenstadt verabredet. Danke.": "pt-d-692-ex2",
    "Ich koche im Büro.": "pt-b-724-ex1",
    "Ich koche gern im Büro.": "pt-b-724-ex2",
    "Ich möchte reservieren, bitte.": "pt-t-761-ex1",
    "Ich möchte reservieren, bitte. Danke.": "pt-t-761-ex2",
    "Ich freue mich auf das Gespräch.": "pt-p-716-ex1",
    "Ich freue mich auf das Gespräch. Danke.": "pt-p-716-ex2",
    "Ich bin am Freitag nach der Arbeit im Supermarkt verabredet.": "pt-d-693-ex1",
    "Ich bin am Freitag nach der Arbeit im Supermarkt verabredet. Danke.": "pt-d-693-ex2",
    "Ich koche in der Stadt.": "pt-b-725-ex1",
    "Ich koche gern in der Stadt.": "pt-b-725-ex2",
    "Ich möchte bestellen, bitte.": "pt-t-762-ex1",
    "Ich möchte bestellen, bitte. Danke.": "pt-t-762-ex2",
    "Ich freue mich auf die Lieferung.": "pt-p-717-ex1",
    "Ich freue mich auf die Lieferung. Danke.": "pt-p-717-ex2",
    "Ich bin am Freitag nach der Arbeit in der Apotheke verabredet.": "pt-d-694-ex1",
    "Ich bin am Freitag nach der Arbeit in der Apotheke verabredet. Danke.": "pt-d-694-ex2",
    "Ich koche am Bahnhof.": "pt-b-726-ex1",
    "Ich koche gern am Bahnhof.": "pt-b-726-ex2",
    "Ich möchte fragen, bitte.": "pt-t-763-ex1",
    "Ich möchte fragen, bitte. Danke.": "pt-t-763-ex2",
    "Ich freue mich auf Ihr Angebot.": "pt-p-718-ex1",
    "Ich freue mich auf Ihr Angebot. Danke.": "pt-p-718-ex2",
    "Ich bin am Freitag nach der Arbeit zu Hause verabredet.": "pt-d-695-ex1",
    "Ich bin am Freitag nach der Arbeit zu Hause verabredet. Danke.": "pt-d-695-ex2",
    "Ich koche im Supermarkt.": "pt-b-727-ex1",
    "Ich koche gern im Supermarkt.": "pt-b-727-ex2",
    "Ich möchte telefonieren, bitte.": "pt-t-764-ex1",
    "Ich möchte telefonieren, bitte. Danke.": "pt-t-764-ex2",
    "Ich freue mich auf die Rückmeldung.": "pt-p-719-ex1",
    "Ich freue mich auf die Rückmeldung. Danke.": "pt-p-719-ex2",
    "Ich bin am Freitag nach der Arbeit im Büro verabredet.": "pt-d-696-ex1",
    "Ich bin am Freitag nach der Arbeit im Büro verabredet. Danke.": "pt-d-696-ex2",
    "Ich koche im Café.": "pt-b-728-ex1",
    "Ich koche gern im Café.": "pt-b-728-ex2",
    "Ich möchte mein Gepäck holen, bitte.": "pt-t-765-ex1",
    "Ich möchte mein Gepäck holen, bitte. Danke.": "pt-t-765-ex2",
    "Ich freue mich auf den Termin.": "pt-p-720-ex1",
    "Ich freue mich auf den Termin. Danke.": "pt-p-720-ex2",
    "Ich bin am Wochenende um acht Uhr am Bahnhof verabredet.": "pt-d-697-ex1",
    "Ich bin am Wochenende um acht Uhr am Bahnhof verabredet. Danke.": "pt-d-697-ex2",
    "Ich koche im Restaurant.": "pt-b-729-ex1",
    "Ich koche gern im Restaurant.": "pt-b-729-ex2",
    "Ich möchte das Zimmer wechseln, bitte.": "pt-t-766-ex1",
    "Ich möchte das Zimmer wechseln, bitte. Danke.": "pt-t-766-ex2",
    "Ich freue mich auf das Projekt.": "pt-p-721-ex1",
    "Ich freue mich auf das Projekt. Danke.": "pt-p-721-ex2",
    "Ich bin am Wochenende um acht Uhr in der Innenstadt verabredet.": "pt-d-698-ex1",
    "Ich bin am Wochenende um acht Uhr in der Innenstadt verabredet. Danke.": "pt-d-698-ex2",
    "Ich koche im Park.": "pt-b-730-ex1",
    "Ich koche gern im Park.": "pt-b-730-ex2",
    "Ich möchte frühstücken, bitte.": "pt-t-767-ex1",
    "Ich möchte frühstücken, bitte. Danke.": "pt-t-767-ex2",
    "Ich freue mich auf Ihre Nachricht.": "pt-p-722-ex1",
    "Ich freue mich auf Ihre Nachricht. Danke.": "pt-p-722-ex2",
    "Ich bin am Wochenende um acht Uhr im Supermarkt verabredet.": "pt-d-699-ex1",
    "Ich bin am Wochenende um acht Uhr im Supermarkt verabredet. Danke.": "pt-d-699-ex2",
    "Ich koche beim Arzt.": "pt-b-731-ex1",
    "Ich koche gern beim Arzt.": "pt-b-731-ex2",
    "Ich möchte die Rechnung bekommen, bitte.": "pt-t-768-ex1",
    "Ich möchte die Rechnung bekommen, bitte. Danke.": "pt-t-768-ex2",
    "Ich freue mich auf die Einladung.": "pt-p-723-ex1",
    "Ich freue mich auf die Einladung. Danke.": "pt-p-723-ex2",
    "Ich bin am Wochenende um acht Uhr in der Apotheke verabredet.": "pt-d-700-ex1",
    "Ich bin am Wochenende um acht Uhr in der Apotheke verabredet. Danke.": "pt-d-700-ex2",
    "Ich koche am Flughafen.": "pt-b-732-ex1",
    "Ich koche gern am Flughafen.": "pt-b-732-ex2",
    "Ich möchte einen Tisch reservieren, bitte.": "pt-t-769-ex1",
    "Ich möchte einen Tisch reservieren, bitte. Danke.": "pt-t-769-ex2",
    "Ich freue mich über das Angebot.": "pt-p-724-ex1",
    "Ich freue mich über das Angebot. Danke.": "pt-p-724-ex2",
    "Ich bin am Wochenende um acht Uhr zu Hause verabredet.": "pt-d-701-ex1",
    "Ich bin am Wochenende um acht Uhr zu Hause verabredet. Danke.": "pt-d-701-ex2",
    "Ich tanze hier.": "pt-b-733-ex1",
    "Ich tanze gern hier.": "pt-b-733-ex2",
    "Wo finde ich den Ausgang?": "pt-t-770-ex1",
    "Entschuldigung, wo finde ich den Ausgang?": "pt-t-770-ex2",
    "Ich freue mich über die Nachricht.": "pt-p-725-ex1",
    "Ich freue mich über die Nachricht. Danke.": "pt-p-725-ex2",
    "Ich bin am Wochenende um acht Uhr im Büro verabredet.": "pt-d-702-ex1",
    "Ich bin am Wochenende um acht Uhr im Büro verabredet. Danke.": "pt-d-702-ex2",
    "Ich tanze dort.": "pt-b-734-ex1",
    "Ich tanze gern dort.": "pt-b-734-ex2",
    "Wo finde ich die Toilette?": "pt-t-771-ex1",
    "Entschuldigung, wo finde ich die Toilette?": "pt-t-771-ex2",
    "Ich freue mich über Ihre Hilfe.": "pt-p-726-ex1",
    "Ich freue mich über Ihre Hilfe. Danke.": "pt-p-726-ex2",
    "Ich bin am Wochenende um zehn Uhr am Bahnhof verabredet.": "pt-d-703-ex1",
    "Ich bin am Wochenende um zehn Uhr am Bahnhof verabredet. Danke.": "pt-d-703-ex2",
    "Ich tanze zu Hause.": "pt-b-735-ex1",
    "Ich tanze gern zu Hause.": "pt-b-735-ex2",
    "Wo finde ich die Haltestelle?": "pt-t-772-ex1",
    "Entschuldigung, wo finde ich die Haltestelle?": "pt-t-772-ex2",
    "Ich freue mich über das Geschenk.": "pt-p-727-ex1",
    "Ich freue mich über das Geschenk. Danke.": "pt-p-727-ex2",
    "Ich bin am Wochenende um zehn Uhr in der Innenstadt verabredet.": "pt-d-704-ex1",
    "Ich bin am Wochenende um zehn Uhr in der Innenstadt verabredet. Danke.": "pt-d-704-ex2",
    "Ich tanze im Büro.": "pt-b-736-ex1",
    "Ich tanze gern im Büro.": "pt-b-736-ex2",
    "Wo finde ich die Gepäckausgabe?": "pt-t-773-ex1",
    "Entschuldigung, wo finde ich die Gepäckausgabe?": "pt-t-773-ex2",
    "Ich freue mich über Ihre Antwort.": "pt-p-728-ex1",
    "Ich freue mich über Ihre Antwort. Danke.": "pt-p-728-ex2",
    "Ich bin am Wochenende um zehn Uhr im Supermarkt verabredet.": "pt-d-705-ex1",
    "Ich bin am Wochenende um zehn Uhr im Supermarkt verabredet. Danke.": "pt-d-705-ex2",
    "Ich tanze in der Stadt.": "pt-b-737-ex1",
    "Ich tanze gern in der Stadt.": "pt-b-737-ex2",
    "Wo finde ich den Check-in?": "pt-t-774-ex1",
    "Entschuldigung, wo finde ich den Check-in?": "pt-t-774-ex2",
    "Ich freue mich über die Bestätigung.": "pt-p-729-ex1",
    "Ich freue mich über die Bestätigung. Danke.": "pt-p-729-ex2",
    "Ich bin am Wochenende um zehn Uhr in der Apotheke verabredet.": "pt-d-706-ex1",
    "Ich bin am Wochenende um zehn Uhr in der Apotheke verabredet. Danke.": "pt-d-706-ex2",
    "Ich tanze am Bahnhof.": "pt-b-738-ex1",
    "Ich tanze gern am Bahnhof.": "pt-b-738-ex2",
    "Wo finde ich die Information?": "pt-t-775-ex1",
    "Entschuldigung, wo finde ich die Information?": "pt-t-775-ex2",
    "Ich freue mich über die Einladung.": "pt-p-730-ex1",
    "Ich freue mich über die Einladung. Danke.": "pt-p-730-ex2",
    "Ich bin am Wochenende um zehn Uhr zu Hause verabredet.": "pt-d-707-ex1",
    "Ich bin am Wochenende um zehn Uhr zu Hause verabredet. Danke.": "pt-d-707-ex2"
  };
  function b2AudioFor(text) {
    var k = String(text == null ? '' : text).replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');
    return B2_AUDIO_MAP[k] ? B2_AUDIO_BASE + B2_AUDIO_DIR + B2_AUDIO_MAP[k] + '.mp3' : null;
  }
  function sampleAudioFile(text) {
    var s = String(text == null ? '' : text);
    if (SAMPLE_AUDIO_MAP[s]) return SAMPLE_AUDIO_MAP[s];
    var k = s.replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');
    if (SAMPLE_AUDIO_MAP[k]) return SAMPLE_AUDIO_MAP[k];
    return b2AudioFor(s) || b2AudioFor(k);
  }
  function stopSampleAudio() {
    sampleAudio.token++;
    sampleAudio.playing = null;
    if (sampleAudio.el) {
      try { sampleAudio.el.onended = null; sampleAudio.el.onerror = null; sampleAudio.el.pause(); } catch (e) {}
      try { sampleAudio.el.currentTime = 0; } catch (e) {}
    }
  }
  function sampleAudioPlay(text, rate, onEnd, onFail, keepLoop) {
    var file = sampleAudioFile(text);
    if (!file) return false;
    rate = rate || 1;
    try {
      if (loop.active && !keepLoop) stopLoop(true);
      try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
      if (!sampleAudio.el) {
        var a = new window.Audio();
        a.preload = 'auto';
        sampleAudio.el = a;
      }
      var el = sampleAudio.el;
      var tok = ++sampleAudio.token;
      var done = false;
      el.onended = function () { if (done || tok !== sampleAudio.token) return; done = true; sampleAudio.playing = null; if (onEnd) onEnd('done'); };
      el.onerror = function () { if (done || tok !== sampleAudio.token) return; done = true; sampleAudio.playing = null; if (onFail) onFail('error'); };
      try { el.pause(); } catch (e) {}
      el.src = file;
      try {
        el.playbackRate = rate; el.defaultPlaybackRate = rate;
        el.preservesPitch = true; el.mozPreservesPitch = true; el.webkitPreservesPitch = true;
      } catch (e) {}
      el.onloadedmetadata = function () { try { el.playbackRate = rate; } catch (e) {} };
      sampleAudio.playing = { text: String(text), file: file, rate: rate };
      sampleAudio.last = { text: String(text), file: file, rate: rate, t: Date.now() };
      var p = el.play();
      if (p && typeof p.then === 'function') {
        p.catch(function () {
          if (done || tok !== sampleAudio.token) return;
          done = true; sampleAudio.playing = null;
          if (onFail) onFail('error');
        });
      }
      return true;
    } catch (e) { return false; }
  }
  function speakTTS(text, rate, lang) {
    if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance !== 'function') {
      showToast(t('ttsUnsupported'));
      return false;
    }
    try {
      if (loop.active) stopLoop(true);
      window.speechSynthesis.cancel();
      var u = new window.SpeechSynthesisUtterance(String(text));
      u.lang = lang;
      u.rate = rate;
      u.pitch = 1;
      applyVoice(u, lang);
      u.onerror = function () {};
      window.speechSynthesis.speak(u);
      questStep('listen');
      return true;
    } catch (e) { return false; }
  }
  function speakOnce(text, rate, lang, onEnd) {
    if (sampleAudioFile(text)) {
      if (sampleAudioPlay(text, rate, onEnd, function () { speakRaw(text, rate, lang, onEnd); }, true)) return true;
    }
    speakRaw(text, rate, lang, onEnd);
    return false;
  }
  function speak(text, rate, lang) {
    rate = rate || 1;
    lang = lang || 'de-DE';
    if (sampleAudioFile(text) && sampleAudioPlay(text, rate, null, function () { speakTTS(text, rate, lang); })) {
      questStep('listen');
      return true;
    }
    return speakTTS(text, rate, lang);
  }
  /* ── /Native sample MP3 ── */
  function pulse(btn) {
    if (!btn) return;
    btn.classList.add('is-playing');
    window.setTimeout(function () { btn.classList.remove('is-playing'); }, 650);
  }

  /* ═══════════════ 🔁 3x loop (1.0x → 0.8x → 1.0x) ═══════════════ */
  var loop = { active: false, btn: null, timers: [], token: 0, lang: 'de-DE' };
  function loopSupported() {
    return ('speechSynthesis' in window) && typeof window.SpeechSynthesisUtterance === 'function';
  }
  function clearLoopTimers() {
    for (var i = 0; i < loop.timers.length; i++) window.clearTimeout(loop.timers[i]);
    loop.timers = [];
  }
  function resetLoopBtn() {
    if (!loop.btn) return;
    loop.btn.classList.remove('is-looping');
    loop.btn.classList.remove('is-playing');
    loop.btn.setAttribute('aria-label', t('loop3Aria'));
    loop.btn = null;
  }
  function stopLoop(silent) {
    loop.token++;
    loop.active = false;
    clearLoopTimers();
    resetLoopBtn();
    stopSampleAudio();
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
  }
  function speakRaw(text, rate, lang, onEnd) {
    var u = new window.SpeechSynthesisUtterance(String(text));
    u.lang = lang || 'de-DE'; u.rate = rate; u.pitch = 1;
    applyVoice(u, u.lang);
    var done = false;
    function fin() { if (done) return; done = true; if (onEnd) onEnd(); }
    u.onend = fin;
    u.onerror = fin;
    try { window.speechSynthesis.speak(u); } catch (e) { window.setTimeout(fin, 60); }
  }
  function speakLoop3(text, btn) {
    if (loop.active && loop.btn === btn) { stopLoop(); return; }
    stopLoop(true);
    if (!loopSupported() && !sampleAudioFile(text)) { showToast(t('ttsUnsupported')); return; }
    var my = ++loop.token;
    loop.active = true; loop.btn = btn;
    btn.classList.add('is-looping');
    btn.setAttribute('aria-label', t('loopStopAria'));
    questStep('listen');
    var rates = [1, 0.8, 1], i = 0;
    function step() {
      if (loop.token !== my) return;
      if (i >= rates.length) {
        loop.active = false;
        btn.classList.remove('is-looping');
        btn.classList.remove('is-playing');
        btn.setAttribute('aria-label', t('loop3Aria'));
        if (loop.btn === btn) loop.btn = null;
        return;
      }
      var rate = rates[i++];
      btn.classList.add('is-playing');
      var adv = false, fb = null;
      function next() {
        if (adv || loop.token !== my) return;
        adv = true;
        if (fb) window.clearTimeout(fb);
        btn.classList.remove('is-playing');
        var wait = window.setTimeout(function () { if (loop.token === my) step(); }, 280);
        loop.timers.push(wait);
      }
      speakOnce(text, rate, 'de-DE', next);
      var est = Math.min(12000, 900 + String(text).length * 230 / rate);
      fb = window.setTimeout(next, est);
      loop.timers.push(fb);
    }
    try { window.speechSynthesis.cancel(); } catch (e) {}
    step();
  }

  /* ═══════════════ dates ═══════════════ */
  function dayStr(d) {
    var y = d.getFullYear(), m = ('0' + (d.getMonth() + 1)).slice(-2), dd = ('0' + d.getDate()).slice(-2);
    return y + '-' + m + '-' + dd;
  }
  function todayStr() { return dayStr(new Date()); }

  /* ═══════════════ Streak ═══════════════ */
  function updateStreakBadge() {
    var q = questState || questLoad();
    var badge = $('#streakBadge');
    if (badge) badge.textContent = q.streak > 0 ? fmt('streakMany', { n: q.streak }) : t('streakOne');
  }
  function updateStreak() { updateStreakBadge(); }

  /* ═══════════════ Pro entitlement ═══════════════ */
  function isPro() {
    try { var p = JSON.parse(store.get(LS.pro) || 'null'); return !!(p && p.pro); } catch (e) { return false; }
  }
  function updateProPill() {
    var on = isPro();
    var pill = $('#proTopBtn');
    if (pill) { pill.classList.toggle('is-on', on); pill.setAttribute('aria-pressed', on ? 'true' : 'false'); }
    var qa = $('#qaToggleBtn');
    if (qa) qa.textContent = on ? t('qaLock') : t('qaUnlock');
  }
  function setPro(on) {
    if (on) store.set(LS.pro, JSON.stringify({ pro: true, plan: 'qa', checkedAt: Date.now() }));
    else store.remove(LS.pro);
    updateProPill();
    renderPron();
    renderPatterns();
    renderSurv();
    renderRegional();
    renderTextbook();
    renderVocab();
    renderVibe();
    if (!$('#proModal').hidden) updateProView();
    refreshSrsButtons();
    updateMicUI();
  }

  /* ═══════════════ Static i18n ═══════════════ */
  function applyStaticI18n() {
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-html]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i18n-html')); });
    $$('[data-i18n-ph]').forEach(function (el) { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'))); });
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });
    $$('[data-i18n-title]').forEach(function (el) { el.setAttribute('title', t(el.getAttribute('data-i18n-title'))); });
    $$('[data-i18n-alt]').forEach(function (el) { el.setAttribute('alt', t(el.getAttribute('data-i18n-alt'))); });
  }
  function setLang(l) {
    if (LANGS.indexOf(l) === -1) l = 'en';
    state.lang = l;
    store.set(LS.lang, l);
    document.documentElement.lang = l;
    $$('#langSwitch .lang-btn').forEach(function (b) {
      var on = b.getAttribute('data-lang') === l;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    applyStaticI18n();
    updateStreakBadge();
    updateMicUI();
    if (hf.active) hfUpdateBar();
    if (state.quiz.view !== 'levels') { state.quiz.view = 'levels'; state.quiz.level = null; }
    renderTab(state.tab);
    renderQuiz();
    renderQuest();
    if ($('#gSearchModal') && !$('#gSearchModal').hidden) gsRender();
    if ($('#srsModal') && !$('#srsModal').hidden && srsSession) renderSrs();
    if ($('#vibeLabModal') && !$('#vibeLabModal').hidden && tqState) renderTq();
  }

  /* ═══════════════ Tabs ═══════════════ */
  var TAB_IDS = ['pron', 'vocab', 'vibe', 'patterns', 'survival', 'regional', 'textbook', 'connectors', 'quiz'];
  function renderTab(tab) {
    if (tab === 'pron') renderPron();
    else if (tab === 'vocab') renderVocab();
    else if (tab === 'vibe') renderVibe();
    else if (tab === 'patterns') { ensureData('patx', function () { if (state.tab === 'patterns') renderPatterns(); }); renderPatterns(); }
    else if (tab === 'survival') { ensureData('surv', function () { ensureData('surv2', function () { if (state.tab === 'survival') renderSurv(); }); if (state.tab === 'survival') renderSurv(); }); renderSurv(); }
    else if (tab === 'regional') renderRegional();
    else if (tab === 'textbook') renderTextbook();
    else if (tab === 'connectors') { ensureData('con', function () { if (state.tab === 'connectors') renderConnectors(); }); renderConnectors(); }
    else if (tab === 'quiz') renderQuiz();
  }
  function selectTab(tab) {
    if (TAB_IDS.indexOf(tab) === -1) tab = 'pron';
    state.tab = tab;
    $$('.mode-tab').forEach(function (b) {
      var on = b.getAttribute('data-tab') === tab;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    TAB_IDS.forEach(function (id) {
      var p = document.getElementById('panel-' + id);
      if (p) p.hidden = (id !== tab);
    });
    renderTab(tab);
  }

  /* ═══════════════ PRONUNCIATION CHEAT SHEET (45) ═══════════════ */
  function prFiltered() {
    var items = pronData().items;
    if (state.prFilter === 'all') return items;
    return items.filter(function (x) { return x.g === state.prFilter; });
  }
  function renderPron() {
    if (!$('#panel-pron')) return;
    var pills = $('#prPills');
    if (pills) {
      var items = pronData().items;
      var html = '<button class="pill' + (state.prFilter === 'all' ? ' is-active' : '') + '" type="button" data-pr-filter="all">' + esc(fmt('pronAll', { n: items.length })) + '</button>';
      pronData().groups.forEach(function (g) {
        var n = items.filter(function (x) { return x.g === g.id; }).length;
        html += '<button class="pill pr-g-' + esc(g.id) + (state.prFilter === g.id ? ' is-active' : '') + '" type="button" data-pr-filter="' + esc(g.id) + '">' + esc(g.icon + ' ' + pickL(g, 'name')) + ' · ' + n + '</button>';
      });
      pills.innerHTML = html;
    }
    var list = prFiltered();
    if (!list.some(function (x) { return x.id === state.prSel; })) state.prSel = list.length ? list[0].id : null;
    renderPrDetail();
    var grid = $('#prGrid');
    if (grid) {
      grid.innerHTML = list.map(function (it) {
        var on = state.prSel === it.id;
        var g = pronGroup(it.g);
        return '<button class="py-tile pr-tile' + (on ? ' is-sel' : '') + '" type="button" data-pr="' + esc(it.id) + '" aria-pressed="' + on + '">' +
          '<span class="pt-char pr-tile-head notranslate" lang="de" translate="no">' + esc(it.head.split(' · ')[0]) + '</span>' +
          '<span class="pt-rom notranslate" translate="no">' + esc(g ? g.icon : '') + ' ' + esc(it.say.split(' · ')[0]) + '</span></button>';
      }).join('');
    }
    var count = $('#prCount');
    if (count) count.textContent = list.length === 1 ? t('pronCountOne') : fmt('pronCount', { n: list.length });
  }
  function renderPrDetail() {
    var box = $('#prDetail');
    if (!box) return;
    var it = pronById(state.prSel);
    if (!it) { box.innerHTML = ''; return; }
    var g = pronGroup(it.g);
    var ex = it.ex || [];
    box.innerHTML =
      '<div class="kd-main">' +
        '<div class="kd-char kd-pr-ico" aria-hidden="true">' + esc(g ? g.icon : '🔤') + '</div>' +
        '<div class="kd-info">' +
          '<span class="kd-script">' + esc(g ? pickL(g, 'name') : '') + '</span>' +
          '<div class="kd-rom notranslate" lang="de" translate="no">' + esc(it.head) + '</div>' +
          '<div class="kd-pr-ipa notranslate" translate="no"><span class="kd-word-lbl">' + esc(t('pronIpa')) + '</span> ' + esc(it.ipa) + '</div>' +
          '<div class="kd-word"><span class="kd-word-lbl">' + esc(t('pronSay')) + '</span> <b class="notranslate" translate="no">' + esc(it.say) + '</b></div>' +
          '<div class="kd-acts">' +
            '<button class="act act-primary" type="button" data-speak="' + esc(it.head.split(' · ')[0]) + '" data-lang="de-DE" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
            '<button class="act act-soft" type="button" data-speak="' + esc(it.head.split(' · ')[0]) + '" data-lang="de-DE" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
            '<button class="act act-loop" type="button" data-loop3="' + esc(it.head.split(' · ')[0]) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('pronTip')) + '</span><p class="notranslate" lang="de" translate="no">' + esc(it.tip) + '</p></div>' +
      '<div class="pr-ex-wrap"><div class="voc-ex-lbl">' + esc(t('pronEx')) + '</div>' +
        ex.map(function (s) {
          return '<div class="pr-ex-row">' +
            '<span class="pr-ex-t notranslate" lang="de" translate="no">' + esc(s) + '</span>' +
            '<button class="act act-primary pr-ex-act" type="button" data-speak="' + esc(s) + '" data-lang="de-DE" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen')) + '">🔊</button>' +
            '<button class="act act-soft pr-ex-act" type="button" data-speak="' + esc(s) + '" data-lang="de-DE" data-rate="0.8" data-pulse="1" aria-label="' + esc(t('slow')) + '">🐢</button>' +
          '</div>';
        }).join('') +
      '</div>';
  }

  /* ═══════════════ Text normalization for search ═══════════════ */
  function norm(s) {
    s = String(s || '').toLowerCase();
    try { s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) {}
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      if (/[\s、。・，,.!?！？「」『』（）()\-—–~〜:：;；"'“”‘’…·]/.test(ch)) continue;
      out += ch;
    }
    return out;
  }

  /* ═══════════════ SURVIVAL (240) ═══════════════ */
  function loadSaved() {
    var arr = [];
    try { arr = JSON.parse(store.get(LS.saved) || '[]') || []; } catch (e) {}
    state.saved = {};
    arr.forEach(function (id) { state.saved[id] = true; });
  }
  function saveSaved() {
    var arr = [];
    for (var k in state.saved) if (state.saved[k]) arr.push(k);
    store.set(LS.saved, JSON.stringify(arr));
  }
  function savedCount() { var n = 0; for (var k in state.saved) if (state.saved[k]) n++; return n; }

  function survFiltered() {
    var items = survival().items;
    var q = norm(state.survQuery);
    return items.filter(function (it) {
      if (state.survCat === 'saved') { if (!state.saved[it.id]) return false; }
      else if (state.survCat !== 'all' && it.cat !== state.survCat) return false;
      if (!q) return true;
      var c = survCat(it.cat);
      var hay = [it.en, it.tip, c ? pickL(c, 'name') : ''].join(' ');
      return norm(hay).indexOf(q) !== -1 || norm(it.en).indexOf(q) !== -1;
    });
  }
  function renderSurvPills() {
    var box = $('#survPills');
    if (!box) return;
    var items = survival().items;
    var html = '<button class="pill' + (state.survCat === 'all' ? ' is-active' : '') + '" type="button" data-surv-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    survival().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.survCat === c.id ? ' is-active' : '') + '" type="button" data-surv-cat="' + esc(c.id) + '">' + esc(c.icon) + ' ' + esc(pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    html += '<button class="pill pill-saved' + (state.survCat === 'saved' ? ' is-active' : '') + '" type="button" data-surv-cat="saved">' + esc(fmt('survSaved', { n: savedCount() })) + '</button>';
    box.innerHTML = html;
  }
  function renderSurvBanner() {
    var el = $('#survBanner');
    if (!el) return;
    if (state.survCat === 'all' || state.survCat === 'saved') {
      var txt = state.survCat === 'all' ? t('catAllDesc') : t('catSavedDesc');
      el.hidden = false;
      el.innerHTML = '<span class="cat-ico tint-sky">' + (state.survCat === 'all' ? '🧳' : '⭐') + '</span><div class="cat-txt"><b>' + esc(state.survCat === 'all' ? t('survTitle') : fmt('survSaved', { n: savedCount() })) + '</b><small>' + esc(txt) + '</small></div>';
      el.className = 'cat-banner';
      return;
    }
    var c = survCat(state.survCat);
    if (!c) { el.hidden = true; return; }
    var rows = survival().items.filter(function (it) { return it.cat === c.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false;
    el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'sand') + '">' + esc(c.icon) + '</span>' +
      '<div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(c.desc_en || '') + '</small></div>' +
      '<span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function survCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = survCat(it.cat);
    var on = !!state.saved[it.id];
    return '<article class="card surv-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip cat-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : '') + '</span>' +
        (it.tier === 'sample'
          ? '<span class="sample-badge">' + esc(t('sample')) + '</span>'
          : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
        '<button class="star-btn' + (on ? ' is-on' : '') + '" type="button" data-star="' + esc(it.id) + '" aria-pressed="' + on + '" aria-label="' + esc(on ? t('starAriaOn') : t('starAria')) + '">' + (on ? '★' : '☆') + '</button>' +
      '</div>' +
      '<div class="jp-row">' +
        '<div class="jp-main">' +
          '<div class="jp-big notranslate" lang="de" translate="no">' + esc(it.en) + '</div>' +
        '</div>' +
        '<button class="speak-big" type="button" data-speak="' + esc(it.en) + '" data-lang="de-DE" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
      '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('tipTag')) + '</span><p class="notranslate" lang="de" translate="no">' + esc(it.tip) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.en) + '" data-lang="de-DE" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.en) + '" data-lang="de-DE" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.en) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('s:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="survival">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderSurv() {
    if (!$('#survList')) return;
    renderSurvPills();
    renderSurvBanner();
    var list = survFiltered();
    var box = $('#survList');
    var empty = $('#survEmpty');
    var more = $('#survMore');
    var count = $('#survCount');
    var hint = $('#survHint');
    var all = survival().items;
    var sCount = all.filter(function (x) { return x.tier === 'sample'; }).length;
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    if (count) count.textContent = list.length === 1 ? t('survCountOne') : fmt('survCount', { n: list.length });
    var inp = $('#survSearch');
    if (inp && inp.value !== state.survQuery) inp.value = state.survQuery;
    var clr = $('#survSearchClear');
    if (clr) clr.hidden = !state.survQuery;
    var show = list.slice(0, state.survPage * PAGE);
    box.innerHTML = show.map(survCard).join('');
    if (!list.length) {
      empty.hidden = false;
      empty.textContent = state.survCat === 'saved' && !state.survQuery.trim() ? t('survEmptySaved') : (state.survQuery.trim() ? t('survEmptySearch') : t('survEmptyCat'));
    } else { empty.hidden = true; }
    if (more) {
      var left = list.length - show.length;
      if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); }
      else more.hidden = true;
    }
  }

  /* ═══════════════ STANDARD GERMAN (Hochdeutsch) vs REGIONAL (400) ═══════════════ */
  function dialFiltered() {
    var items = regionalData().items;
    if (state.dialRegion === 'all') return items;
    return items.filter(function (it) { return it.region === state.dialRegion; });
  }
  function regionShort(id) {
    var r = regionalRegion(id);
    if (!r) return id;
    return pickL(r, 'name');
  }
  function renderDialPills() {
    var box = $('#dialPills');
    if (!box) return;
    var items = regionalData().items;
    var html = '<button class="pill' + (state.dialRegion === 'all' ? ' is-active' : '') + '" type="button" data-dial-region="all">' + esc(fmt('dialAll', { n: items.length })) + '</button>';
    regionalData().regions.forEach(function (r) {
      var n = items.filter(function (it) { return it.region === r.id; }).length;
      html += '<button class="pill reg r-' + esc(r.id) + (state.dialRegion === r.id ? ' is-active' : '') + '" type="button" data-dial-region="' + esc(r.id) + '">' + esc(r.flag) + ' ' + esc(regionShort(r.id)) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderDialBanner() {
    var el = $('#dialBanner');
    if (!el) return;
    if (state.dialRegion === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">🌍</span><div class="cat-txt"><b>' + esc(t('dialTitle')) + '</b><small>' + esc(t('dialSub')) + '</small></div>';
      return;
    }
    var r = regionalRegion(state.dialRegion);
    if (!r) { el.hidden = true; return; }
    var n = regionalData().items.filter(function (it) { return it.region === r.id; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(r.tint || 'coral') + '">' + esc(r.flag) + '</span><div class="cat-txt"><b>' + esc(pickL(r, 'name')) + '</b><small>' + esc(r.desc_en || '') + '</small></div><span class="cat-free">' + n + '</span>';
  }
  function dialCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var open = state.dialOpen === it.id;
    var reg = regionalRegion(it.region);
    var rname = reg ? regionShort(it.region) : it.region;
    var flag = reg ? reg.flag : '';
    var la = '🇩🇪 Hochdeutsch';
    var lb = flag + ' ' + (reg ? pickL(reg, 'name') : rname);
    var num = it.id.split('-').pop();
    var lang = regionLang(it.region);
    return '<article class="cmp-card dl-' + esc(it.region) + (open ? ' is-open' : '') + (locked ? ' is-locked' : '') + '" data-dial="' + esc(it.id) + '">' +
      '<button class="cmp-head" type="button" data-dial-toggle="' + esc(it.id) + '" aria-expanded="' + open + '">' +
        '<span class="cmp-head-main">' +
          '<span class="cmp-tags"><span class="chip region-chip">' + esc(flag + ' ' + rname) + '</span><span class="cmp-num">#' + esc(num) + '</span>' +
          (it.tier === 'sample' ? '<span class="sample-badge">' + esc(t('sample')) + '</span>' : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') + '</span>' +
          '<span class="cmp-title">' + esc(it.scene) + '</span>' +
          '<span class="cmp-preview notranslate" lang="de" translate="no">' + esc(it.other) + '</span>' +
        '</span>' +
        '<span class="cmp-chev" aria-hidden="true">▾</span>' +
      '</button>' +
      '<div class="cmp-body"' + (open ? '' : ' hidden') + '>' +
        '<div class="cmp-row cmpr-a">' +
          '<span class="cmp-region">' + esc(la) + '</span>' +
          '<span class="cmp-phrase"><span class="cmp-jp notranslate" lang="de" translate="no">' + esc(it.us) + '</span></span>' +
          '<button class="cmp-listen" type="button" data-speak="' + esc(it.us) + '" data-lang="de-DE" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
        '</div>' +
        '<div class="cmp-row cmpr-dial">' +
          '<span class="cmp-region">' + esc(lb) + '</span>' +
          '<span class="cmp-phrase"><span class="cmp-jp notranslate" lang="de" translate="no">' + esc(it.other) + '</span></span>' +
          '<button class="cmp-listen" type="button" data-speak="' + esc(it.other) + '" data-lang="' + esc(lang) + '" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
        '</div>' +
        '<div class="cmp-meaning"><span class="cmp-mean-lbl">' + esc(t('dialMeaning')) + '</span> <span class="notranslate" lang="de" translate="no">' + esc(it.note) + '</span></div>' +
        '<div class="actions cmp-acts">' +
          '<button class="act act-soft" type="button" data-speak="' + esc(it.us) + '" data-lang="de-DE" data-rate="0.8" data-pulse="1">🐢 🇩🇪 DE 0.8x</button>' +
          '<button class="act act-soft" type="button" data-speak="' + esc(it.other) + '" data-lang="' + esc(lang) + '" data-rate="0.8" data-pulse="1">🐢 ' + esc(flag) + ' 0.8x</button>' +
          srsBtnHTML('rg:' + it.id) +
        '</div>' +
        (locked ? '<button class="lock-row cmp-lock" type="button" data-pro="regional">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
      '</div>' +
    '</article>';
  }
  function renderRegional() {
    if (!$('#dialList')) return;
    renderDialPills();
    renderDialBanner();
    var list = dialFiltered();
    if (!state.dialOpen || !list.some(function (x) { return x.id === state.dialOpen; })) {
      state.dialOpen = list.length ? list[0].id : null;
    }
    $('#dialList').innerHTML = list.map(dialCard).join('');
    var empty = $('#dialEmpty');
    if (empty) empty.hidden = list.length > 0;
    var all = regionalData().items;
    var s = all.filter(function (x) { return x.tier === 'sample'; }).length;
    var count = $('#dialCount');
    if (count) count.textContent = fmt('survCount', { n: list.length });
    var hint = $('#dialHint');
    if (hint) hint.textContent = fmt('metaHint', { s: s, p: all.length - s });
  }

  /* ═══════════════ TEXTBOOK VS REAL (60) ═══════════════ */
  function tbCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    return '<article class="card tb-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip tb-num">#' + esc(it.id.split('-').pop()) + '</span>' +
        '<span class="chip tb-scene">' + esc(it.scene) + '</span>' +
        (it.tier === 'sample' ? '<span class="sample-badge">' + esc(t('sample')) + '</span>' : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
      '</div>' +
      '<div class="tb-row tb-textbook">' +
        '<span class="tb-tag">📖 ' + esc(t('textbookTextbook')) + '</span>' +
        '<div class="tb-phrase"><div class="tb-jp notranslate" lang="de" translate="no">' + esc(it.textbook) + '</div></div>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.textbook) + '" data-lang="de-DE" data-rate="1" data-pulse="1" aria-label="Listen textbook line">🔊</button>' +
      '</div>' +
      '<div class="tb-row tb-real">' +
        '<span class="tb-tag">🧑 ' + esc(t('textbookReal')) + '</span>' +
        '<div class="tb-phrase"><div class="tb-jp notranslate" lang="de" translate="no">' + esc(it.real) + '</div></div>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.real) + '" data-lang="de-DE" data-rate="1" data-pulse="1" aria-label="Listen real line">🔊</button>' +
      '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('noteTag')) + '</span><p class="notranslate" lang="de" translate="no">' + esc(it.note) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.real) + '" data-lang="de-DE" data-rate="0.8" data-pulse="1">🐢 0.8x</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.real) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('tb:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="textbook">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderTextbook() {
    if (!$('#textbookList')) return;
    var list = textbookData().items;
    $('#textbookList').innerHTML = list.map(tbCard).join('');
    var s = list.filter(function (x) { return x.tier === 'sample'; }).length;
    var hint = $('#textbookHint');
    if (hint) hint.textContent = fmt('metaHint', { s: s, p: list.length - s });
    var count = $('#textbookCount');
    if (count) count.textContent = fmt('survCount', { n: list.length });
  }

  /* ═══════════════ CORE PATTERNS (300) ═══════════════ */
  function formulaHtml(f) {
    return esc(f).replace(/\[([^\]]+)\]/g, '<span class="slot">[$1]</span>');
  }
  function patFiltered() {
    var items = patternsData().items;
    var q = norm(state.patQuery);
    return items.filter(function (it) {
      if (state.patLevel !== 'all' && it.level !== state.patLevel) return false;
      if (!q) return true;
      var lv = patLevel(it.level);
      var parts = [it.formula, it.slot, it.nuance, lv ? pickL(lv, 'name') : ''];
      (it.ex || []).forEach(function (e) { parts.push(e.h, e.n); });
      return norm(parts.join(' ')).indexOf(q) !== -1;
    });
  }
  function renderPatPills() {
    var box = $('#patPills');
    if (!box) return;
    var items = patternsData().items;
    var html = '<button class="pill' + (state.patLevel === 'all' ? ' is-active' : '') + '" type="button" data-pat-level="all">' + esc(fmt('patPillAll', { n: items.length })) + '</button>';
    patternsData().levels.forEach(function (lv) {
      var n = items.filter(function (it) { return it.level === lv.id; }).length;
      html += '<button class="pill' + (state.patLevel === lv.id ? ' is-active' : '') + '" type="button" data-pat-level="' + esc(lv.id) + '">' + esc(lv.icon) + ' ' + esc(pickL(lv, 'name')) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderPatBanner() {
    var el = $('#patBanner');
    if (!el) return;
    if (state.patLevel === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">🧩</span><div class="cat-txt"><b>' + esc(t('patTitle')) + '</b><small>' + esc(t('patAllDesc')) + '</small></div>';
      return;
    }
    var lv = patLevel(state.patLevel);
    if (!lv) { el.hidden = true; return; }
    var rows = patternsData().items.filter(function (it) { return it.level === lv.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(lv.tint || 'sand') + '">' + esc(lv.icon) + '</span>' +
      '<div class="cat-txt"><b>' + esc(pickL(lv, 'name')) + '</b><small>' + esc(lv.desc_en || '') + '</small></div>' +
      '<span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function patExHtml(ex, idx, pid) {
    return '<div class="pat-ex">' +
      '<div class="pat-ex-h notranslate" lang="de" translate="no">' + esc(ex.h) + '</div>' +
      '<div class="pat-ex-t"><span class="notranslate" lang="de" translate="no">' + esc(ex.n) + '</span></div>' +
      '<div class="pat-ex-acts">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(ex.h) + '" data-lang="de-DE" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(ex.h) + '" data-lang="de-DE" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(ex.h) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('p:' + pid + ':' + idx) +
      '</div>' +
    '</div>';
  }
  function patCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var lv = patLevel(it.level);
    var num = it.id.split('-').pop();
    return '<article class="card pat-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="pat-top">' +
        '<span class="chip pat-lv">' + esc(lv ? lv.icon + ' ' + pickL(lv, 'name') : it.level) + '</span>' +
        '<span class="chip pat-num">#' + esc(num) + '</span>' +
        (it.tier === 'sample' ? '<span class="sample-badge">' + esc(t('sample')) + '</span>' : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
      '</div>' +
      '<div class="pat-formula notranslate" lang="de" translate="no">' + formulaHtml(it.formula) + '</div>' +
      '<div class="pat-slot"><span class="pat-slot-lbl">' + esc(t('patSlotTag')) + '</span><p class="notranslate" lang="de" translate="no">' + esc(it.slot) + '</p></div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('patNuanceTag')) + '</span><p class="notranslate" lang="de" translate="no">' + esc(it.nuance) + '</p></div>' +
      '<div class="pat-exs">' + (it.ex || []).map(function (e, i) { return patExHtml(e, i, it.id); }).join('') + '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="patterns">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderPatterns() {
    if (!$('#patList')) return;
    renderPatPills();
    renderPatBanner();
    var list = patFiltered();
    var all = patternsData().items;
    var sCount = all.filter(function (x) { return x.tier === 'sample'; }).length;
    var count = $('#patCount');
    if (count) count.textContent = list.length === 1 ? t('patCountOne') : fmt('patCount', { n: list.length });
    var hint = $('#patHint');
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    var inp = $('#patSearch');
    if (inp && inp.value !== state.patQuery) inp.value = state.patQuery;
    var clr = $('#patSearchClear');
    if (clr) clr.hidden = !state.patQuery;
    var show = list.slice(0, state.patPage * PAT_PAGE);
    $('#patList').innerHTML = show.map(patCard).join('');
    var pm = $('#patMore');
    if (pm) {
      var left = list.length - show.length;
      if (left > 0) { pm.hidden = false; pm.textContent = fmt('survMore', { n: left }); }
      else pm.hidden = true;
    }
    var empty = $('#patEmpty');
    if (empty) { empty.hidden = list.length > 0; empty.textContent = t('patEmptySearch'); }
  }

  /* ═══════════════ v2.0 — 💼 Business 140 · 😂 Humor 300 · 🔄 Literal vs Natural 200 · 🔗 Glue Words 100 ═══════════════ */
  function packBadge(it) {
    return it.tier === 'sample' ? '<span class="sample-badge">' + esc(t('sample')) + '</span>' : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>';
  }
  function packMore(list, show, btn, page) {
    if (!btn) return;
    var left = list.length - show.length;
    if (left > 0) { btn.hidden = false; btn.textContent = fmt('survMore', { n: left }); }
    else btn.hidden = true;
  }
  /* ── 💼 Business German ── */
  function bizFiltered() {
    var items = businessData().items;
    if (state.bzCat === 'all') return items;
    return items.filter(function (it) { return it.cat === state.bzCat; });
  }
  function renderBizPills() {
    var box = $('#bizPills'); if (!box) return;
    var items = businessData().items;
    var html = '<button class="pill' + (state.bzCat === 'all' ? ' is-active' : '') + '" type="button" data-bz-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    businessData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.bzCat === c.id ? ' is-active' : '') + '" type="button" data-bz-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderBizBanner() {
    var el = $('#bizBanner'); if (!el) return;
    if (state.bzCat === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">💼</span><div class="cat-txt"><b>' + esc(t('bizTitle')) + '</b><small>' + esc(t('bizSub')) + '</small></div>';
      return;
    }
    var c = bizCat(state.bzCat);
    if (!c) { el.hidden = true; return; }
    var n = businessData().items.filter(function (it) { return it.cat === c.id; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'sky') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(c.desc_en || '') + '</small></div><span class="cat-free">' + n + '</span>';
  }
  function bizCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = bizCat(it.cat);
    return '<article class="card bz-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip bz-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : it.cat) + '</span>' +
        '<span class="chip bz-num">#' + esc(it.id.split('-').pop()) + '</span>' +
        packBadge(it) +
      '</div>' +
      '<div class="bz-en notranslate" lang="de" translate="no">' + esc(it.en) + '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('bizTipTag')) + '</span><p class="notranslate" lang="de" translate="no">' + esc(it.tip) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.en) + '" data-lang="de-DE" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.en) + '" data-lang="de-DE" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.en) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('bz:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="business">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderBusiness() {
    if (!$('#bizList')) return;
    renderBizPills(); renderBizBanner();
    var list = bizFiltered(), all = businessData().items;
    var c = $('#bizCount'); if (c) c.textContent = list.length === 1 ? t('survCountOne') : fmt('survCount', { n: list.length });
    var h = $('#bizHint'); if (h) h.textContent = fmt('metaHint', { s: tierCount(all), p: all.length - tierCount(all) });
    var show = list.slice(0, state.bzPage * BZ_PAGE);
    $('#bizList').innerHTML = show.map(bizCard).join('');
    packMore(list, show, $('#bizMore'));
    var e = $('#bizEmpty'); if (e) e.hidden = list.length > 0;
  }
  /* ── 😂 Humor & Hidden Meaning ── */
  function humFiltered() {
    var items = humorData().items;
    if (state.hmCat === 'all') return items;
    return items.filter(function (it) { return it.cat === state.hmCat; });
  }
  function renderHumPills() {
    var box = $('#humPills'); if (!box) return;
    var items = humorData().items;
    var html = '<button class="pill' + (state.hmCat === 'all' ? ' is-active' : '') + '" type="button" data-hm-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    humorData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.hmCat === c.id ? ' is-active' : '') + '" type="button" data-hm-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderHumBanner() {
    var el = $('#humBanner'); if (!el) return;
    if (state.hmCat === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-violet">😂</span><div class="cat-txt"><b>' + esc(t('humTitle')) + '</b><small>' + esc(t('humSub')) + '</small></div>';
      return;
    }
    var c = humCat(state.hmCat);
    if (!c) { el.hidden = true; return; }
    var n = humorData().items.filter(function (it) { return it.cat === c.id; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'violet') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(c.desc_en || '') + '</small></div><span class="cat-free">' + n + '</span>';
  }
  function humCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = humCat(it.cat);
    return '<article class="card hm-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip hm-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : it.cat) + '</span>' +
        '<span class="chip hm-num">#' + esc(it.id.split('-').pop()) + '</span>' +
        packBadge(it) +
      '</div>' +
      '<div class="hm-said-row">' +
        '<div class="hm-said notranslate" lang="de" translate="no">' + esc(it.en) + '</div>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.en) + '" data-lang="de-DE" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen')) + '">🔊</button>' +
      '</div>' +
      '<div class="hm-rows">' +
        '<div class="hm-row hm-literal"><span class="hm-lbl">' + esc(t('humLiteral')) + '</span><p class="notranslate" lang="de" translate="no">' + esc(it.literal) + '</p></div>' +
        '<div class="hm-row hm-real"><span class="hm-lbl">' + esc(t('humReal')) + '</span><p class="notranslate" lang="de" translate="no">' + esc(it.real) + '</p></div>' +
      '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('humNunchi')) + '</span><p class="notranslate" lang="de" translate="no">' + esc(it.nunchi) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.en) + '" data-lang="de-DE" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.en) + '" data-lang="de-DE" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.en) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('hm:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="humor">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderHumor() {
    if (!$('#humList')) return;
    renderHumPills(); renderHumBanner();
    var list = humFiltered(), all = humorData().items;
    var c = $('#humCount'); if (c) c.textContent = list.length === 1 ? t('survCountOne') : fmt('survCount', { n: list.length });
    var h = $('#humHint'); if (h) h.textContent = fmt('metaHint', { s: tierCount(all), p: all.length - tierCount(all) });
    var show = list.slice(0, state.hmPage * HM_PAGE);
    $('#humList').innerHTML = show.map(humCard).join('');
    packMore(list, show, $('#humMore'));
    var e = $('#humEmpty'); if (e) e.hidden = list.length > 0;
  }
  /* ── 🔄 Literal vs Natural ── */
  function litFiltered() {
    var items = literalData().items;
    if (state.ltCat === 'all') return items;
    return items.filter(function (it) { return it.cat === state.ltCat; });
  }
  function renderLitPills() {
    var box = $('#litPills'); if (!box) return;
    var items = literalData().items;
    var html = '<button class="pill' + (state.ltCat === 'all' ? ' is-active' : '') + '" type="button" data-lt-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    literalData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.ltCat === c.id ? ' is-active' : '') + '" type="button" data-lt-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderLitBanner() {
    var el = $('#litBanner'); if (!el) return;
    if (state.ltCat === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-sky">🔄</span><div class="cat-txt"><b>' + esc(t('litTitle')) + '</b><small>' + esc(t('litSub')) + '</small></div>';
      return;
    }
    var c = litCat(state.ltCat);
    if (!c) { el.hidden = true; return; }
    var n = literalData().items.filter(function (it) { return it.cat === c.id; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'sky') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(c.desc_en || '') + '</small></div><span class="cat-free">' + n + '</span>';
  }
  function litCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = litCat(it.cat);
    return '<article class="card lt-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip lt-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : it.cat) + '</span>' +
        '<span class="chip lt-num">#' + esc(it.id.split('-').pop()) + '</span>' +
        packBadge(it) +
      '</div>' +
      '<div class="lt-row lt-wrong"><span class="lt-lbl">❌ ' + esc(t('litWrong')) + '</span><p class="notranslate" lang="de" translate="no">' + esc(it.wrong) + '</p></div>' +
      '<div class="lt-row lt-right"><span class="lt-lbl">✅ ' + esc(t('litRight')) + '</span><p class="notranslate" lang="de" translate="no">' + esc(it.right) + '</p>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.right) + '" data-lang="de-DE" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen')) + '">🔊</button></div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('litWhy')) + '</span><p class="notranslate" lang="de" translate="no">' + esc(it.why) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.right) + '" data-lang="de-DE" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.right) + '" data-lang="de-DE" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.right) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('lt:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="literal">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderLiteral() {
    if (!$('#litList')) return;
    renderLitPills(); renderLitBanner();
    var list = litFiltered(), all = literalData().items;
    var c = $('#litCount'); if (c) c.textContent = list.length === 1 ? t('litCountOne') : fmt('litCount', { n: list.length });
    var h = $('#litHint'); if (h) h.textContent = fmt('metaHint', { s: tierCount(all), p: all.length - tierCount(all) });
    var show = list.slice(0, state.ltPage * LT_PAGE);
    $('#litList').innerHTML = show.map(litCard).join('');
    packMore(list, show, $('#litMore'));
    var e = $('#litEmpty'); if (e) e.hidden = list.length > 0;
  }
  /* ── 🔗 Glue Words 100 ── */
  function connFiltered() {
    var items = connectorsData().items;
    if (state.gwCat === 'all') return items;
    return items.filter(function (it) { return it.cat === state.gwCat; });
  }
  function renderConnPills() {
    var box = $('#connPills'); if (!box) return;
    var items = connectorsData().items;
    var html = '<button class="pill' + (state.gwCat === 'all' ? ' is-active' : '') + '" type="button" data-gw-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    connectorsData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.gwCat === c.id ? ' is-active' : '') + '" type="button" data-gw-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderConnGuide() {
    var el = $('#connGuide'); if (!el) return;
    var cats = connectorsData().categories;
    if (!cats.length) { el.hidden = true; return; }
    el.hidden = false;
    var html = '<div class="conn-guide-head"><b>' + esc(t('connGuideTitle')) + '</b><small>' + esc(t('connGuideBody')) + '</small></div><ul class="conn-guide-list">';
    cats.forEach(function (c) {
      html += '<li><span class="conn-guide-ico">' + esc(c.icon) + '</span><span class="conn-guide-txt"><b>' + esc(pickL(c, 'name')) + '</b><small class="notranslate" lang="de" translate="no">' + esc(c.guide_en || '') + '</small></span></li>';
    });
    el.innerHTML = html + '</ul>';
  }
  function renderConnBanner() {
    var el = $('#connBanner'); if (!el) return;
    if (state.gwCat === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">🔗</span><div class="cat-txt"><b>' + esc(t('connTitle')) + '</b><small>' + esc(t('connSub')) + '</small></div>';
      return;
    }
    var c = connCat(state.gwCat);
    if (!c) { el.hidden = true; return; }
    var n = connectorsData().items.filter(function (it) { return it.cat === c.id; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'coral') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small class="notranslate" lang="de" translate="no">' + esc(c.guide_en || '') + '</small></div><span class="cat-free">' + n + '</span>';
  }
  function connCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = connCat(it.cat);
    var isKo = state.lang === 'ko';
    return '<article class="card gw-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip gw-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : it.cat) + '</span>' +
        '<span class="chip gw-num">#' + esc(it.id.split('-').pop()) + '</span>' +
        packBadge(it) +
      '</div>' +
      '<div class="gw-word-row">' +
        '<div class="gw-word notranslate" lang="de" translate="no">' + esc(it.en) + '</div>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.en) + '" data-lang="de-DE" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen')) + '">🔊</button>' +
      '</div>' +
      '<div class="gw-easy"><span class="gw-lbl">' + esc(t('connEasy')) + '</span><p' + (isKo ? '' : ' class="notranslate" lang="de" translate="no"') + '>' + esc(connEasyText(it)) + '</p></div>' +
      '<div class="gw-ex"><span class="gw-lbl">' + esc(t('connExample')) + '</span><p class="notranslate" lang="de" translate="no">' + esc(it.ex) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.ex) + '" data-lang="de-DE" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.ex) + '" data-lang="de-DE" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.ex) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('gw:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="connectors">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderConnectors() {
    if (!$('#connList')) return;
    renderConnGuide(); renderConnPills(); renderConnBanner();
    var list = connFiltered(), all = connectorsData().items;
    var c = $('#connCount'); if (c) c.textContent = list.length === 1 ? t('gwCountOne') : fmt('gwCount', { n: list.length });
    var h = $('#connHint'); if (h) h.textContent = fmt('metaHint', { s: tierCount(all), p: all.length - tierCount(all) });
    var show = list.slice(0, state.gwPage * GW_PAGE);
    $('#connList').innerHTML = show.map(connCard).join('');
    packMore(list, show, $('#connMore'));
    var e = $('#connEmpty'); if (e) e.hidden = list.length > 0;
  }

  /* ═══════════════ VOCAB (500) ═══════════════ */
  function loadVocSaved() {
    var arr = [];
    try { arr = JSON.parse(store.get(LS.vocSaved) || '[]') || []; } catch (e) {}
    state.vocSaved = {};
    arr.forEach(function (id) { state.vocSaved[id] = true; });
  }
  function saveVocSaved() {
    var arr = [];
    for (var k in state.vocSaved) if (state.vocSaved[k]) arr.push(k);
    store.set(LS.vocSaved, JSON.stringify(arr));
  }
  function vocSavedCount() { var n = 0; for (var k in state.vocSaved) if (state.vocSaved[k]) n++; return n; }
  function loadVbSaved() {
    var arr = [];
    try { arr = JSON.parse(store.get(LS.vibeSaved) || '[]') || []; } catch (e) {}
    state.vbSaved = {};
    arr.forEach(function (id) { state.vbSaved[id] = true; });
  }
  function saveVbSaved() {
    var arr = [];
    for (var k in state.vbSaved) if (state.vbSaved[k]) arr.push(k);
    store.set(LS.vibeSaved, JSON.stringify(arr));
  }
  function vbSavedCount() { var n = 0; for (var k in state.vbSaved) if (state.vbSaved[k]) n++; return n; }

  function vocMeaning(it) { return pickL(it, 'm'); }
  function vocExText(it) {
    if (!it) return '';
    var v = it['ex_' + state.lang];
    if (v != null && String(v).trim()) return v;
    var e = it['ex_en'];
    return e != null ? e : '';
  }
  function vocFiltered() {
    var items = vocabData().items, q = norm(state.vocQuery);
    return items.filter(function (it) {
      if (state.vocCat === 'saved') { if (!state.vocSaved[it.id]) return false; }
      else if (state.vocCat !== 'all' && it.cat !== state.vocCat) return false;
      if (!q) return true;
      var c = vocCat(it.cat);
      var hay = [it.w, it.say, it.tip, it.ex, vocMeaning(it), c ? pickL(c, 'name') : ''].join(' ');
      return norm(hay).indexOf(q) !== -1;
    });
  }
  function renderVocPills() {
    var box = $('#vocPills');
    if (!box) return;
    var items = vocabData().items;
    var html = '<button class="pill' + (state.vocCat === 'all' ? ' is-active' : '') + '" type="button" data-voc-cat="all">' + esc(fmt('vocAll', { n: items.length })) + '</button>';
    vocabData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.vocCat === c.id ? ' is-active' : '') + '" type="button" data-voc-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    html += '<button class="pill pill-saved' + (state.vocCat === 'saved' ? ' is-active' : '') + '" type="button" data-voc-cat="saved">' + esc(fmt('vocSaved', { n: vocSavedCount() })) + '</button>';
    box.innerHTML = html;
  }
  function renderVocBanner() {
    var el = $('#vocBanner');
    if (!el) return;
    if (state.vocCat === 'all' || state.vocCat === 'saved') {
      var txt = state.vocCat === 'all' ? t('vocSub') : t('catSavedDesc');
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">' + (state.vocCat === 'all' ? '📚' : '⭐') + '</span><div class="cat-txt"><b>' + esc(state.vocCat === 'all' ? t('vocTitle') : t('vocSaved').replace('{n}', vocSavedCount())) + '</b><small>' + esc(txt) + '</small></div>';
      return;
    }
    var c = vocCat(state.vocCat);
    if (!c) { el.hidden = true; return; }
    var rows = vocabData().items.filter(function (it) { return it.cat === c.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'sand') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(c.desc_en || '') + '</small></div><span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function vocCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = vocCat(it.cat);
    var on = !!state.vocSaved[it.id];
    return '<article class="card voc-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip cat-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : '') + '</span>' +
        (it.tier === 'sample'
          ? '<span class="sample-badge">' + esc(t('sample')) + '</span>'
          : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
        '<button class="star-btn' + (on ? ' is-on' : '') + '" type="button" data-voc-star="' + esc(it.id) + '" aria-pressed="' + on + '" aria-label="' + esc(on ? t('starAriaOn') : t('starAria')) + '">' + (on ? '★' : '☆') + '</button>' +
      '</div>' +
      '<div class="jp-row">' +
        '<div class="jp-main">' +
          '<div class="jp-big notranslate" lang="de" translate="no">' + esc(it.w) + ' <span class="voc-pos">' + esc(it.pos) + '</span></div>' +
          '<div class="phonetic notranslate" translate="no">' + esc(it.say) + '</div>' +
        '</div>' +
        '<button class="speak-big" type="button" data-speak="' + esc(it.w) + '" data-lang="de-DE" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
      '</div>' +
      '<div class="meaning notranslate" translate="no">' + esc(vocMeaning(it)) + '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('tipTag')) + '</span><p class="notranslate" lang="de" translate="no">' + esc(it.tip) + '</p></div>' +
      '<div class="voc-ex">' +
        '<div class="voc-ex-lbl">' + esc(t('vocExLabel')) + '</div>' +
        '<div class="pat-ex-h notranslate" lang="de" translate="no">' + esc(it.ex) + '</div>' +
        '<div class="voc-ex-t notranslate" translate="no">' + esc(vocExText(it)) + '</div>' +
        '<div class="actions">' +
          '<button class="act act-primary" type="button" data-speak="' + esc(it.ex) + '" data-lang="de-DE" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
          '<button class="act act-soft" type="button" data-speak="' + esc(it.ex) + '" data-lang="de-DE" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
          '<button class="act act-loop" type="button" data-loop3="' + esc(it.ex) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="actions">' + srsBtnHTML('v:' + it.id) + '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="vocab">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderVocab() {
    if (!$('#vocList')) return;
    if (!vocabReady()) loadVocabChunks(function () { if (state.tab === 'vocab') renderVocab(); });
    renderVocPills();
    renderVocBanner();
    if (!vocabReady()) {
      var lbox = $('#vocList'), lcount = $('#vocCount'), lhint = $('#vocHint'), lmore = $('#vocMore'), lempty = $('#vocEmpty');
      lbox.innerHTML = '<p class="empty voc-loading">' + esc(t('vocLoading')) + '</p>';
      if (lmore) lmore.hidden = true;
      if (lempty) lempty.hidden = true;
      if (lcount) lcount.textContent = t('vocLoading');
      if (lhint) lhint.textContent = '';
      return;
    }
    var list = vocFiltered();
    var box = $('#vocList'), empty = $('#vocEmpty'), more = $('#vocMore'), count = $('#vocCount'), hint = $('#vocHint');
    var all = vocabData().items, sCount = tierCount(all);
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    if (count) count.textContent = list.length === 1 ? t('vocCountOne') : fmt('vocCount', { n: list.length });
    var clr = $('#vocSearchClear');
    if (state.vocQuery.trim()) {
      var inp = $('#vocSearch');
      if (inp && inp.value !== state.vocQuery) inp.value = state.vocQuery;
      if (clr) clr.hidden = false;
    } else if (clr && document.activeElement !== $('#vocSearch')) { clr.hidden = true; }
    var show = list.slice(0, state.vocPage * VOC_PAGE);
    box.innerHTML = show.map(vocCard).join('');
    if (!list.length) {
      empty.hidden = false;
      empty.textContent = state.vocCat === 'saved' && !state.vocQuery.trim() ? t('vocEmptySaved') : state.vocQuery.trim() ? t('vocEmptySearch') : t('vocEmptyCat');
    } else { empty.hidden = true; }
    if (more) {
      var left = list.length - show.length;
      if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); }
      else more.hidden = true;
    }
  }

  /* ═══════════════ VIBE SLIDER (100) + RIZZ (100) ═══════════════ */
  function vbFiltered() {
    var items = vibeData().items;
    if (state.vibeCat === 'all') return items;
    if (state.vibeCat === 'saved') return items.filter(function (it) { return !!state.vbSaved[it.id]; });
    return items.filter(function (it) { return it.cat === state.vibeCat; });
  }
  function renderVibe() {
    if (!$('#panel-vibe')) return;
    var isRizz = state.vibeMode === 'rizz';
    $$('#vibeSeg .seg-btn').forEach(function (b) {
      var on = b.getAttribute('data-vibe-mode') === state.vibeMode;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var titleEl = $('#vibeTitleEl'), subEl = $('#vibeSubEl');
    if (titleEl) titleEl.textContent = isRizz ? t('rizzTitle') : t('vibeTitle');
    if (subEl) subEl.textContent = isRizz ? t('rizzSub') : t('vibeSub');
    var sw = $('#vibeSliderWrap'), rw = $('#rizzWrap');
    if (sw) sw.hidden = isRizz;
    if (rw) rw.hidden = !isRizz;
    if (isRizz) renderRizz(); else renderVibeSlider();
  }
  function renderVibePills() {
    var box = $('#vibePills');
    if (!box) return;
    var items = vibeData().items;
    var html = '<button class="pill' + (state.vibeCat === 'all' ? ' is-active' : '') + '" type="button" data-vb-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    vibeData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.vibeCat === c.id ? ' is-active' : '') + '" type="button" data-vb-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    html += '<button class="pill pill-saved' + (state.vibeCat === 'saved' ? ' is-active' : '') + '" type="button" data-vb-cat="saved">' + esc(fmt('survSaved', { n: vbSavedCount() })) + '</button>';
    box.innerHTML = html;
  }
  function renderVibeBanner() {
    var el = $('#vibeBanner');
    if (!el) return;
    if (state.vibeCat === 'all' || state.vibeCat === 'saved') {
      var txt = state.vibeCat === 'all' ? t('vibeSub') : t('catSavedDesc');
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">' + (state.vibeCat === 'all' ? '🌡️' : '⭐') + '</span><div class="cat-txt"><b>' + esc(state.vibeCat === 'all' ? t('vibeTitle') : t('survSaved').replace('{n}', vbSavedCount())) + '</b><small>' + esc(txt) + '</small></div>';
      return;
    }
    var c = vibeCat(state.vibeCat);
    if (!c) { el.hidden = true; return; }
    var rows = vibeData().items.filter(function (it) { return it.cat === c.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'coral') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(t('vibeSub')) + '</small></div><span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function vbLvKey(lv) { return lv === 0 ? 'vibeLvCasual' : lv === 1 ? 'vibeLvPolite' : 'vibeLvFormal'; }
  function vbStage(it, lv) {
    var L = it.levels[lv] || it.levels[1];
    return '<div class="vb-lv-tag">' + esc(t(vbLvKey(lv))) + '</div>' +
      '<div class="vb-jp notranslate" lang="de" translate="no">' + esc(L.t) + '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('vibeTag')) + '</span><p class="notranslate" lang="de" translate="no">' + esc(L.note) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(L.t) + '" data-lang="de-DE" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(L.t) + '" data-lang="de-DE" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(L.t) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
      '</div>';
  }
  function vibeCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = vibeCat(it.cat);
    var lv = state.vibeSel[it.id];
    if (lv !== 0 && lv !== 1 && lv !== 2) lv = 1;
    var on = !!state.vbSaved[it.id];
    var num = it.id.split('-').pop();
    var stops = [0, 1, 2].map(function (i) {
      var onLv = i === lv;
      return '<button class="vb-stop vb-s' + i + (onLv ? ' is-active' : '') + '" type="button" data-vb-set="' + esc(it.id) + '" data-vb-lv="' + i + '" aria-pressed="' + onLv + '">' +
        '<span class="vbs-name">' + esc(t(vbLvKey(i))) + '</span>' +
        '<span class="vbs-sub">' + esc(t(i === 0 ? 'vibeLvCasualSub' : i === 1 ? 'vibeLvPoliteSub' : 'vibeLvFormalSub')) + '</span></button>';
    }).join('');
    return '<article class="card vb-card vb-lv' + lv + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip cat-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : '') + '</span>' +
        '<span class="chip pat-num">#' + esc(num) + '</span>' +
        (it.tier === 'sample'
          ? '<span class="sample-badge">' + esc(t('sample')) + '</span>'
          : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
        '<button class="star-btn' + (on ? ' is-on' : '') + '" type="button" data-vb-star="' + esc(it.id) + '" aria-pressed="' + on + '" aria-label="' + esc(on ? t('starAriaOn') : t('starAria')) + '">' + (on ? '★' : '☆') + '</button>' +
      '</div>' +
      '<div class="vb-scene notranslate" lang="de" translate="no">' + esc(it.scene) + '</div>' +
      '<div class="vb-slider-row"><input class="vb-range" type="range" min="0" max="2" step="1" value="' + lv + '" data-vb-range="' + esc(it.id) + '" aria-label="' + esc(t('vibeSliderAria')) + '" aria-valuetext="' + esc(t(vbLvKey(lv))) + '"></div>' +
      '<div class="vb-stops">' + stops + '</div>' +
      '<div class="vb-stage">' + vbStage(it, lv) + '</div>' +
      '<div class="actions">' + srsBtnHTML('vb:' + it.id) + '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="vibe">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function updateVibeCard(id) {
    var card = document.querySelector('.vb-card[data-id="' + id + '"]');
    if (!card) return;
    var it = vbById(id);
    if (!it) return;
    var lv = state.vibeSel[id];
    if (lv !== 0 && lv !== 1 && lv !== 2) lv = 1;
    card.classList.remove('vb-lv0', 'vb-lv1', 'vb-lv2');
    card.classList.add('vb-lv' + lv);
    $$('.vb-stop', card).forEach(function (b) {
      var on = parseInt(b.getAttribute('data-vb-lv'), 10) === lv;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var rng = $('.vb-range', card);
    if (rng) { rng.value = lv; rng.setAttribute('aria-valuetext', t(vbLvKey(lv))); }
    var stage = $('.vb-stage', card);
    if (stage) stage.innerHTML = vbStage(it, lv);
  }
  function renderVibeSlider() {
    if (!$('#vibeList')) return;
    renderVibePills();
    renderVibeBanner();
    var list = vbFiltered();
    var box = $('#vibeList'), empty = $('#vibeEmpty'), more = $('#vibeMore'), count = $('#vibeCount'), hint = $('#vibeHint');
    var all = vibeData().items, sCount = tierCount(all);
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    if (count) count.textContent = list.length === 1 ? t('vibeCountOne') : fmt('vibeCount', { n: list.length });
    var show = list.slice(0, state.vibePage * VB_PAGE);
    box.innerHTML = show.map(vibeCard).join('');
    if (!list.length) { empty.hidden = false; empty.textContent = state.vibeCat === 'saved' ? t('survEmptySaved') : t('vibeEmpty'); }
    else empty.hidden = true;
    if (more) {
      var left = list.length - show.length;
      if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); }
      else more.hidden = true;
    }
  }
  function rizzFiltered() {
    var items = rizzData().items;
    if (state.rizzGroup === 'all') return items;
    if (state.rizzGroup === 'saved') return items.filter(function (it) { return !!state.vbSaved[it.id]; });
    return items.filter(function (it) { return it.group === state.rizzGroup; });
  }
  function renderRizzPills() {
    var box = $('#rizzPills');
    if (!box) return;
    var items = rizzData().items;
    var html = '<button class="pill' + (state.rizzGroup === 'all' ? ' is-active' : '') + '" type="button" data-rizz-group="all">' + esc(fmt('rizzAll', { n: items.length })) + '</button>';
    rizzData().groups.forEach(function (g) {
      var n = items.filter(function (it) { return it.group === g.id; }).length;
      html += '<button class="pill' + (state.rizzGroup === g.id ? ' is-active' : '') + '" type="button" data-rizz-group="' + esc(g.id) + '">' + esc(g.icon + ' ' + pickL(g, 'name')) + ' · ' + n + '</button>';
    });
    html += '<button class="pill pill-saved' + (state.rizzGroup === 'saved' ? ' is-active' : '') + '" type="button" data-rizz-group="saved">' + esc(fmt('rizzSaved', { n: vbSavedCount() })) + '</button>';
    box.innerHTML = html;
  }
  function renderRizzBanner() {
    var el = $('#rizzBanner');
    if (!el) return;
    if (state.rizzGroup === 'all' || state.rizzGroup === 'saved') {
      var txt = state.rizzGroup === 'all' ? t('rizzSub') : t('catSavedDesc');
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-pink">' + (state.rizzGroup === 'all' ? '💘' : '⭐') + '</span><div class="cat-txt"><b>' + esc(state.rizzGroup === 'all' ? t('rizzTitle') : t('rizzSaved').replace('{n}', vbSavedCount())) + '</b><small>' + esc(txt) + '</small></div>';
      return;
    }
    var g = rizzGroup(state.rizzGroup);
    if (!g) { el.hidden = true; return; }
    var rows = rizzData().items.filter(function (it) { return it.group === g.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(g.tint || 'pink') + '">' + esc(g.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(g, 'name')) + '</b><small>' + esc(g.desc_en || '') + '</small></div><span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function rizzCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var g = rizzGroup(it.group);
    var on = !!state.vbSaved[it.id];
    var num = it.id.split('-').pop();
    return '<article class="card rz-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip rz-group-chip">' + esc(g ? g.icon + ' ' + pickL(g, 'name') : '') + '</span>' +
        '<span class="chip pat-num">#' + esc(num) + '</span>' +
        (it.tier === 'sample'
          ? '<span class="sample-badge">' + esc(t('sample')) + '</span>'
          : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
        '<button class="star-btn' + (on ? ' is-on' : '') + '" type="button" data-vb-star="' + esc(it.id) + '" aria-pressed="' + on + '" aria-label="' + esc(on ? t('starAriaOn') : t('starAria')) + '">' + (on ? '★' : '☆') + '</button>' +
      '</div>' +
      '<div class="jp-row">' +
        '<div class="jp-main">' +
          '<div class="jp-big rz-jp notranslate" lang="de" translate="no">' + esc(it.line) + '</div>' +
        '</div>' +
        '<button class="speak-big" type="button" data-speak="' + esc(it.line) + '" data-lang="de-DE" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
      '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('rizzTip')) + '</span><p class="notranslate" lang="de" translate="no">' + esc(it.use) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.line) + '" data-lang="de-DE" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.line) + '" data-lang="de-DE" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.line) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('rz:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="rizz">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderRizz() {
    if (!$('#rizzList')) return;
    renderRizzPills();
    renderRizzBanner();
    var list = rizzFiltered();
    var box = $('#rizzList'), empty = $('#rizzEmpty'), more = $('#rizzMore'), count = $('#rizzCount'), hint = $('#rizzHint');
    var all = rizzData().items, sCount = tierCount(all);
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    if (count) count.textContent = list.length === 1 ? t('rizzCountOne') : fmt('rizzCount', { n: list.length });
    var show = list.slice(0, state.rizzPage * RZ_PAGE);
    box.innerHTML = show.map(rizzCard).join('');
    if (!list.length) { empty.hidden = false; empty.textContent = state.rizzGroup === 'saved' ? t('survEmptySaved') : t('rizzEmpty'); }
    else empty.hidden = true;
    if (more) {
      var left = list.length - show.length;
      if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); }
      else more.hidden = true;
    }
  }

  /* ═════════════ 🔥 Daily 3-Min Quest + Flame Calendar · 🔁 Review Notebook (SRS 1·3·7·14) · 🌡️ Vibe Lab Quiz — 100% original MalPop UI ═════════════
     · Quest: localStorage malpop_de_quest_v2 {date, listen, save, quiz, done[], streak, best, calendar:{YYYY-MM-DD:1|2}, freezes, freezeWeek}
       Missions: listen 3× · bookmark/review 1 · finish 1 quiz. Missing ONE day is bridged automatically by the weekly
       "flame freeze" (1 per week, refilled every Monday); otherwise the streak simply starts again — no punishment, no energy.
     · Review Notebook: localStorage malpop_de_srs_v1 {items:{id:{box,due,wrong,right,seen,ko,rom,meaning,src}}, day:{date,count}}
       Spacing 1 → 3 → 7 → 14 days. Correct → next stage; wrong → back to 1 day. Free 10 reviews a day, unlimited with Pro.
     · Vibe Lab Quiz: 🌡️ active quiz built from the 100 Vibe sets (data-vibe.js + data-vibe-2.js).
       5 questions a day → 3 choices (temperature or sentence) → wrong answer explains why, 1.0x / 0.8x listen,
       3-temperature comparison, ⭐ save this set, and the missed sentence lands in the Review Notebook.
       Pro unlocks unlimited rounds across all 50 situations. */
  var LS_QUEST = LS.quest;
  var LS_SRS = LS.srs;
  var LS_TQ = LS.tq;
  var SRS_DAYS = [1, 3, 7, 14];
  var SRS_FREE_PER_DAY = 10;
  var TQ_DAILY = 5;
  var TONE_LEVELS = ['casual', 'polite', 'formal'];
  var TONE_ICONS = ['😎', '🙂', '🎩'];
  var TONE_KO = ['casual', 'polite', 'formal'];
  var questState = null;
  var srsState = null;
  var srsSession = null;
  var tqState = null;

  /* ── date helpers (local calendar days, YYYY-MM-DD) ── */
  function ymdShift(s, n) {
    var p = String(s).split('-');
    var d = new Date(+p[0], (+p[1]) - 1, +p[2]);
    d.setDate(d.getDate() + n);
    return dayStr(d);
  }
  function weekStartStr(d) {
    var x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); /* Monday = 0 */
    return dayStr(x);
  }

  /* ───────── 🔥 Daily 3-Min Quest + Flame Calendar ───────── */
  function readQuest() {
    var q = null;
    try { q = JSON.parse(store.get(LS_QUEST) || 'null'); } catch (e) { q = null; }
    if (!q || typeof q !== 'object') q = {};
    q.date = typeof q.date === 'string' ? q.date : todayStr();
    q.listen = Math.max(0, Number(q.listen) || 0);
    q.save = Number(q.save) ? 1 : 0;
    q.quiz = Number(q.quiz) ? 1 : 0;
    q.calendar = (q.calendar && typeof q.calendar === 'object') ? q.calendar : {};
    q.freezes = (q.freezes === 0) ? 0 : 1;
    q.freezeWeek = typeof q.freezeWeek === 'string' ? q.freezeWeek : '';
    q.streak = Math.max(0, Number(q.streak) || 0);
    q.best = Math.max(0, Number(q.best) || 0);
    return q;
  }
  function questDoneList(q) {
    var a = [];
    if (q.listen >= 3) a.push('listen');
    if (q.save >= 1) a.push('save');
    if (q.quiz >= 1) a.push('quiz');
    return a;
  }
  function questCalcStreak(cal, today) {
    var count = 0, cur = today, guard = 0;
    if (cal[today] !== 1) cur = ymdShift(today, -1); /* today not finished yet → count the chain ending yesterday */
    while (guard++ < 400) {
      var v = cal[cur];
      if (v === 1) count += 1;
      else if (v === 2) { /* frozen day — bridges the chain without adding a day */ }
      else break;
      cur = ymdShift(cur, -1);
    }
    return count;
  }
  function questSettle(q) {
    var now = new Date(), today = todayStr(), wk = weekStartStr(now);
    if (q.freezeWeek !== wk) { q.freezes = 1; q.freezeWeek = wk; } /* weekly automatic refill (every Monday) */
    if (q.date !== today) { q.date = today; q.listen = 0; q.save = 0; q.quiz = 0; }
    /* one missed day (yesterday) is protected automatically when a freeze is available and a streak is alive */
    var yest = ymdShift(today, -1);
    if (q.calendar[today] !== 1 && q.calendar[yest] !== 1 && q.calendar[yest] !== 2) {
      var before = q.calendar[ymdShift(today, -2)];
      if ((before === 1 || before === 2) && q.freezes > 0) { q.calendar[yest] = 2; q.freezes = 0; }
    }
    q.streak = questCalcStreak(q.calendar, today);
    q.best = Math.max(q.best || 0, q.streak);
    return q;
  }
  function questLoad() { questState = questSettle(readQuest()); return questState; }
  function questPersist() { store.set(LS_QUEST, JSON.stringify(questState)); }
  function questStep(kind) {
    if (kind !== 'listen' && kind !== 'save' && kind !== 'quiz') return;
    var q = questLoad();
    var changed = false;
    if (kind === 'listen') { if (q.listen < 3) { q.listen += 1; changed = true; } }
    else if (kind === 'save') { if (q.save < 1) { q.save = 1; changed = true; } }
    else if (kind === 'quiz') { if (q.quiz < 1) { q.quiz = 1; changed = true; } }
    if (!changed) return;
    var today = todayStr();
    var justDone = false;
    if (questDoneList(q).length >= 3 && q.calendar[today] !== 1) {
      q.calendar[today] = 1;
      q.streak = questCalcStreak(q.calendar, today);
      q.best = Math.max(q.best || 0, q.streak);
      justDone = true;
    } else if (q.calendar[today] !== 1) {
      q.streak = questCalcStreak(q.calendar, today);
    }
    questState = q;
    questPersist();
    renderQuest();
    updateStreakBadge();
    if (justDone) { showToast(t('questDoneMsg')); launchConfetti(); }
  }
  function questStepHTML(ico, label, num, ok, goTab) {
    /* NBSP-bind the trailing "word + number" unit so it never splits mid-unit ("복습 1회" → never "복습 1" / "회") */
    var kept = String(label).replace(/ (\S+)$/, '\u00a0$1');
    return '<button class="quest-step' + (ok ? ' is-done' : '') + '" type="button" data-quest-go="' + esc(goTab) + '" aria-pressed="' + (ok ? 'true' : 'false') + '">' +
      '<span class="qs-ico" aria-hidden="true">' + (ok ? '✅' : ico) + '</span>' +
      '<span class="qs-txt">' + esc(kept) + '</span>' +
      '<span class="qs-num">' + esc(num) + '</span>' +
    '</button>';
  }
  function renderQuest() {
    var box = $('#questBar');
    if (!box) return;
    var q = questLoad();
    questPersist();
    box.setAttribute('aria-label', t('questAria'));
    var done = questDoneList(q).length;
    var complete = done >= 3;
    var pct = Math.round((done / 3) * 100);
    var today = todayStr();
    var streakTxt = q.streak > 0 ? fmt(t('questStreak'), { n: q.streak }) : t('questStreakZero');
    var dueN = srsDueList().length;
    var dueTxt = dueN > 0 ? fmt(t('questSrsDue'), { n: dueN }) : t('questNoDue');
    var week = t('questDays').split(',');
    var mon = weekStartStr(new Date());
    var daysHTML = '';
    for (var i = 0; i < 7; i++) {
      var ds = ymdShift(mon, i);
      var v = q.calendar[ds];
      var isToday = ds === today;
      var future = ds > today;
      var cls = 'quest-day' + (isToday ? ' is-today' : '') + (v === 1 ? ' is-done' : '') + (v === 2 ? ' is-frozen' : '') + (future ? ' is-future' : '');
      var ico = v === 1 ? '🔥' : v === 2 ? '🧊' : isToday ? '✨' : '·';
      daysHTML += '<div class="' + cls + '" data-date="' + ds + '">' +
        '<span class="qd-w">' + esc(week[i] || '') + '</span>' +
        '<span class="qd-n">' + esc(String(Number(ds.slice(8)))) + '</span>' +
        '<span class="qd-ico" aria-hidden="true">' + ico + '</span>' +
      '</div>';
    }
    box.classList.toggle('is-complete', complete);
    box.innerHTML =
      '<div class="quest-top">' +
        '<span class="quest-title">' + esc(t('questTitle')) + '</span>' +
        '<span class="quest-badges">' +
          '<span class="quest-streak" id="questStreak">' + esc(streakTxt) + '</span>' +
          '<span class="quest-freeze" id="questFreeze" title="' + esc(t('questFreezeTitle')) + '" aria-label="' + esc(t('questFreezeTitle')) + '">🧊 ' + q.freezes + '</span>' +
          '<span class="quest-prog' + (complete ? ' is-done' : '') + '" id="questProgress">' + esc(fmt(t('questProgress'), { n: done })) + '</span>' +
        '</span>' +
      '</div>' +
      '<div class="quest-bar" role="progressbar" aria-valuemin="0" aria-valuemax="3" aria-valuenow="' + done + '" aria-label="' + esc(t('questTitle')) + '"><span style="width:' + pct + '%"></span></div>' +
      '<div class="quest-steps">' +
        questStepHTML('🔊', t('questListen'), Math.min(q.listen, 3) + '/3', q.listen >= 3, 'pron') +
        questStepHTML('🔖', t('questSave'), q.save >= 1 ? '1/1' : '0/1', q.save >= 1, 'vocab') +
        questStepHTML('🎮', t('questQuiz'), q.quiz >= 1 ? '1/1' : '0/1', q.quiz >= 1, 'quiz') +
      '</div>' +
      '<div class="quest-actions">' +
        '<button class="quest-act quest-act-tone" type="button" data-open-vibelab="1">' + esc(t('questToneBtn')) + '</button>' +
        '<button class="quest-act quest-act-srs" type="button" data-open-srs="1">' + esc(t('questSrsBtn')) +
          '<span class="quest-srs-badge' + (dueN ? ' is-on' : '') + '" id="questSrsBadge">' + esc(dueTxt) + '</span></button>' +
      '</div>' +
      '<div class="quest-week" id="questWeek" role="group" aria-label="' + esc(t('questWeekAria')) + '">' + daysHTML + '</div>' +
      (complete ? '<p class="quest-done" id="questDoneMsg">🎉 ' + esc(t('questDoneMsg').replace(/^🎉\s*/, '')) + '</p>' : '');
  }

  /* ───────── 🔁 Review Notebook — spaced repetition (1 · 3 · 7 · 14 days) ───────── */
  function readSrs() {
    var raw = null;
    try { raw = JSON.parse(store.get(LS_SRS) || 'null'); } catch (e) { raw = null; }
    var out = { items: {}, day: { date: todayStr(), count: 0 } };
    if (raw && raw.items && typeof raw.items === 'object') out.items = raw.items;
    if (raw && raw.day && raw.day.date === todayStr()) out.day = { date: raw.day.date, count: Math.max(0, Number(raw.day.count) || 0) };
    return out;
  }
  function srsLoad() { srsState = readSrs(); return srsState; }
  function srsPersist() { store.set(LS_SRS, JSON.stringify(srsState)); }
  function srsHas(id) {
    if (!srsState) srsLoad();
    return !!(srsState.items && srsState.items[id]);
  }
  function srsDueList() {
    if (!srsState) srsLoad();
    var today = todayStr();
    var out = [];
    Object.keys(srsState.items).forEach(function (id) {
      var it = srsState.items[id];
      if (it && it.due && it.due <= today) {
        var o = {};
        for (var k in it) o[k] = it[k];
        o.id = id;
        out.push(o);
      }
    });
    out.sort(function (a, b) {
      if (a.due !== b.due) return a.due < b.due ? -1 : 1;
      return (Number(a.added) || 0) - (Number(b.added) || 0);
    });
    return out;
  }
  function srsSrcLabel(src) {
    var map = { pron: 'srcPron', vocab: 'srcVocab', survival: 'srcSurvival', patterns: 'srcPatterns', vibe: 'srcVibe', rizz: 'srcRizz', regional: 'srcRegional', textbook: 'srcTextbook', quiz: 'srcQuiz', business: 'srcBusiness', humor: 'srcHumor', literal: 'srcLiteral', connectors: 'srcConnectors' };
    return t(map[src] || 'srcQuiz');
  }
  /* resolve a card / example / vibe set into a Review Notebook snapshot ({id, ko: front, rom, meaning, src}) */
  function srsSnapshot(key) {
    var p = String(key || '').split(':');
    var kind = p[0];
    if (kind === 's') {
      var sit = null; survival().items.forEach(function (x) { if (x.id === p[1]) sit = x; });
      if (!sit) return null;
      return { id: key, ko: sit.en, rom: '', meaning: sit.tip, src: 'survival' };
    }
    if (kind === 'p') {
      var pit = patById(p[1]);
      var pex = pit && pit.ex ? (pit.ex[Number(p[2]) || 0] || pit.ex[0]) : null;
      if (!pex) return null;
      return { id: key, ko: pex.h, rom: '', meaning: pex.n, src: 'patterns' };
    }
    if (kind === 'v') {
      var vit = vocById(p[1]);
      if (!vit) return null;
      return { id: key, ko: vit.w, rom: vit.say, meaning: vocMeaning(vit), src: 'vocab' };
    }
    if (kind === 'vb') {
      var vbit = vbById(p[1]);
      if (!vbit) return null;
      var lv = vbit.levels[1] || vbit.levels[0];
      return { id: key, ko: lv.t, rom: '', meaning: lv.note, src: 'vibe' };
    }
    if (kind === 'rg') {
      var rit = null; regionalData().items.forEach(function (x) { if (x.id === p[1]) rit = x; });
      if (!rit) return null;
      return { id: key, ko: rit.other, rom: '', meaning: rit.us + ' — ' + rit.note, src: 'regional' };
    }
    if (kind === 'tb') {
      var tit = null; textbookData().items.forEach(function (x) { if (x.id === p[1]) tit = x; });
      if (!tit) return null;
      return { id: key, ko: tit.real, rom: '', meaning: tit.textbook + ' (textbook) — ' + tit.note, src: 'textbook' };
    }
    if (kind === 'rz') {
      var zit = rzById(p[1]);
      if (!zit) return null;
      return { id: key, ko: zit.line, rom: '', meaning: zit.use, src: 'rizz' };
    }
    if (kind === 'pr') {
      var prit = pronById(p[1]);
      if (!prit) return null;
      return { id: key, ko: prit.head, rom: prit.say, meaning: prit.tip + ' (' + prit.ipa + ')', src: 'pron' };
    }
    if (kind === 'bz') {
      var bit = null; businessData().items.forEach(function (x) { if (x.id === p[1]) bit = x; });
      if (!bit) return null;
      return { id: key, ko: bit.en, rom: '', meaning: bit.tip, src: 'business' };
    }
    if (kind === 'hm') {
      var hit = null; humorData().items.forEach(function (x) { if (x.id === p[1]) hit = x; });
      if (!hit) return null;
      return { id: key, ko: hit.en, rom: '', meaning: hit.real + ' (' + hit.literal + ')', src: 'humor' };
    }
    if (kind === 'lt') {
      var lit = null; literalData().items.forEach(function (x) { if (x.id === p[1]) lit = x; });
      if (!lit) return null;
      return { id: key, ko: lit.right, rom: '', meaning: '❌ ' + lit.wrong + ' — ' + lit.why, src: 'literal' };
    }
    if (kind === 'gw') {
      var gwen = null; connectorsData().items.forEach(function (x) { if (x.id === p[1]) gwen = x; });
      if (!gwen) return null;
      return { id: key, ko: gwen.ex, rom: '', meaning: gwen.en + ' — ' + connEasyText(gwen), src: 'connectors' };
    }
    return null;
  }
  function srsDisplay(item) {
    if (!item) return item;
    var fresh = srsSnapshot(item.id);
    if (fresh && fresh.ko) return fresh;
    return item;
  }
  function refreshSrsButtons() {
    $$('[data-srs-add]').forEach(function (b) {
      var on = srsHas(b.getAttribute('data-srs-add'));
      b.classList.toggle('is-added', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.textContent = on ? t('srsAdded') : t('srsAdd');
    });
  }
  function srsAdd(snap, opts) {
    opts = opts || {};
    if (!snap || !snap.id || !snap.ko) return false;
    var s = srsLoad();
    var today = todayStr();
    var cur = s.items[snap.id];
    if (cur) {
      if (opts.wrong) {
        cur.box = 0;
        cur.due = ymdShift(today, SRS_DAYS[0]);
        cur.wrong = (Number(cur.wrong) || 0) + 1;
        cur.ko = snap.ko; cur.rom = snap.rom || ''; cur.meaning = snap.meaning || ''; cur.src = snap.src || cur.src;
        srsPersist();
        refreshSrsButtons();
        renderQuest();
        if (opts.toast !== false) showToast(opts.toast || t('srsToast'));
        questStep('save');
        return true;
      }
      if (opts.toast !== false) showToast(t('srsAlready'));
      return false;
    }
    s.items[snap.id] = {
      ko: snap.ko, rom: snap.rom || '', meaning: snap.meaning || '', src: snap.src || 'quiz',
      box: 0, due: ymdShift(today, SRS_DAYS[0]),
      wrong: opts.wrong ? 1 : 0, right: 0, seen: 0, added: Date.now()
    };
    srsPersist();
    refreshSrsButtons();
    renderQuest();
    if (opts.toast !== false) showToast(opts.toast || t('srsToast'));
    questStep('save');
    return true;
  }
  function srsAddFromKey(key) {
    var snap = srsSnapshot(key);
    if (!snap) return;
    srsAdd(snap, {});
  }
  function openSrs() {
    if (!$('#proModal').hidden) closeModal('proModal');
    if (!$('#vibeLabModal').hidden) closeModal('vibeLabModal');
    stopLoop(true);
    var s = srsLoad();
    var due = srsDueList();
    var pro = isPro();
    var left = pro ? due.length : Math.max(0, SRS_FREE_PER_DAY - (s.day.count || 0));
    srsSession = {
      queue: due.slice(0, left), idx: 0, revealed: false, rated: null, nextDays: 0,
      reviewed: 0, correct: 0, totalDue: due.length, limited: !pro && due.length > left,
      limitHit: due.length > 0 && left === 0, done: false
    };
    $('#srsModal').hidden = false;
    document.body.classList.add('modal-open');
    renderSrs();
    if (!vocabReady()) loadVocabChunks(function () { if (!$('#srsModal').hidden) renderSrs(); });
    var c = $('#srsModal .sheet-close');
    if (c) { try { c.focus({ preventScroll: true }); } catch (e) {} }
  }
  function srsRate(ok) {
    if (!srsSession || srsSession.rated !== null) return;
    var cur = srsSession.queue[srsSession.idx];
    if (!cur) return;
    var s = srsLoad();
    var it = s.items[cur.id];
    if (!it) return;
    var today = todayStr();
    it.seen = (Number(it.seen) || 0) + 1;
    if (ok) {
      it.right = (Number(it.right) || 0) + 1;
      it.box = Math.min((Number(it.box) || 0) + 1, SRS_DAYS.length - 1);
      it.due = ymdShift(today, SRS_DAYS[it.box]);
    } else {
      it.wrong = (Number(it.wrong) || 0) + 1;
      it.box = 0;
      it.due = ymdShift(today, SRS_DAYS[0]);
    }
    s.day = { date: today, count: (s.day.count || 0) + 1 };
    srsPersist();
    srsSession.rated = ok ? 'good' : 'bad';
    srsSession.nextDays = SRS_DAYS[it.box];
    srsSession.reviewed += 1;
    if (ok) srsSession.correct += 1;
    renderSrs();
    refreshSrsButtons();
    renderQuest();
    questStep('save');
  }
  function srsNext() {
    if (!srsSession || srsSession.rated === null) return;
    if (srsSession.idx + 1 < srsSession.queue.length) {
      srsSession.idx += 1; srsSession.revealed = false; srsSession.rated = null;
      renderSrs();
      return;
    }
    srsSession.done = true;
    renderSrs();
  }
  function renderSrs() {
    var host = $('#srsStage');
    if (!host || !srsSession) return;
    var ss = srsSession;
    if (ss.queue.length === 0 && !ss.done) {
      if (ss.limitHit) {
        host.innerHTML = '<div class="srs-empty">' +
          '<div class="srs-empty-ico" aria-hidden="true">🧊</div>' +
          '<h3>' + esc(fmt(t('srsDue'), { n: ss.totalDue })) + '</h3>' +
          '<p>' + esc(fmt(t('srsLimit'), { n: SRS_FREE_PER_DAY })) + '</p>' +
          '<button class="btn-primary" type="button" data-pro-open="srs"><span aria-hidden="true">👑</span> MalPop Pro</button>' +
          '<button class="btn-secondary" type="button" data-close="srsModal">' + esc(t('srsClose')) + '</button>' +
        '</div>';
      } else {
        host.innerHTML = '<div class="srs-empty">' +
          '<div class="srs-empty-ico" aria-hidden="true">🔁</div>' +
          '<h3>' + esc(t('srsEmptyTitle')) + '</h3>' +
          '<p>' + esc(t('srsEmptyBody')) + '</p>' +
          '<button class="btn-secondary" type="button" data-close="srsModal">' + esc(t('srsClose')) + '</button>' +
        '</div>';
      }
      return;
    }
    if (ss.done) {
      var extra = ss.totalDue > ss.queue.length && !isPro()
        ? '<p class="srs-limit-note">' + esc(fmt(t('srsLimit'), { n: ss.reviewed })) + '</p>' +
          '<button class="btn-primary" type="button" data-pro-open="srs"><span aria-hidden="true">👑</span> MalPop Pro</button>'
        : '<button class="btn-secondary" type="button" data-srs-reopen="1">' + esc(t('srsMore')) + '</button>';
      host.innerHTML = '<div class="srs-done">' +
        '<div class="srs-done-emoji" aria-hidden="true">🎉</div>' +
        '<h3>' + esc(t('srsDoneTitle')) + '</h3>' +
        '<p>' + esc(fmt(t('srsDoneBody'), { n: ss.reviewed })) + '</p>' +
        '<div class="srs-done-actions">' + extra + '</div>' +
        '<button class="btn-ink" type="button" data-close="srsModal">' + esc(t('srsClose')) + '</button>' +
      '</div>';
      return;
    }
    var cur = ss.queue[ss.idx];
    var d = srsDisplay(cur);
    var front = esc(d.ko || '');
    var totalNote = fmt(t('srsTotal'), { n: Object.keys(srsState.items).length });
    var top = '<div class="srs-top">' +
        '<span class="srs-prog" id="srsProgress">' + esc(fmt(t('srsProgress'), { i: ss.idx + 1, n: ss.queue.length })) + '</span>' +
        '<span class="srs-total">' + esc(totalNote) + '</span>' +
      '</div>' +
      '<div class="srs-card">' +
        '<div class="srs-card-top">' +
          '<span class="chip srs-src">' + esc(srsSrcLabel(d.src)) + '</span>' +
          '<span class="chip pat-num">' + esc(fmt(t('srsStep'), { b: Math.min((Number(cur.box) || 0) + 1, SRS_DAYS.length), d: SRS_DAYS[Math.min((Number(cur.box) || 0) + 1, SRS_DAYS.length - 1)] })) + '</span>' +
        '</div>' +
        '<h3 class="srs-ko notranslate" lang="de" translate="no">' + front + '</h3>' +
        '<div class="srs-listen">' +
          '<button class="act act-primary" type="button" data-speak="' + front + '" data-rate="1">' + esc(t('listen')) + '</button>' +
          '<button class="act act-soft" type="button" data-speak="' + front + '" data-rate="0.8">' + esc(t('slow')) + '</button>' +
        '</div>';
    if (!ss.revealed) {
      top += '<p class="srs-hint">' + esc(t('srsFront')) + '</p>' +
        '<button class="btn-primary big" type="button" data-srs-show="1">' + esc(t('srsShow')) + '</button>';
    } else {
      top += (d.rom ? '<p class="srs-rom phonetic notranslate" translate="no">' + esc(d.rom) + '</p>' : '') +
        '<p class="srs-mean notranslate" translate="no">' + esc(d.meaning || '') + '</p>';
      if (ss.rated === null) {
        top += '<div class="srs-rate">' +
          '<button class="btn-primary" type="button" data-srs-good="1">' + esc(t('srsGood')) + '</button>' +
          '<button class="btn-secondary" type="button" data-srs-bad="1">' + esc(t('srsForgot')) + '</button>' +
        '</div>';
      } else {
        top += '<p class="srs-fb ' + (ss.rated === 'good' ? 'is-good' : 'is-bad') + '" id="srsFb">' +
          esc(ss.rated === 'good' ? fmt(t('srsNext'), { n: ss.nextDays }) : t('srsWrongNote')) + '</p>' +
          '<button class="btn-primary big" type="button" data-srs-next="1">' + esc(t('tqNext')) + '</button>';
      }
    }
    top += '</div>';
    host.innerHTML = top;
  }

  /* ───────── 🌡️ Vibe Lab Quiz — active quiz on the 100 Vibe sets ───────── */
  function toneSets() { return vibeData().items; }
  function toneById(id) { return vbById(id); }
  function ensureTone(cb) { if (cb) cb(); }
  function toneLvName(lv) { return t(lv === 0 ? 'vibeLvCasual' : lv === 1 ? 'vibeLvPolite' : 'vibeLvFormal'); }
  function toneLvSub(lv) { return t(lv === 0 ? 'vibeLvCasualSub' : lv === 1 ? 'vibeLvPoliteSub' : 'vibeLvFormalSub'); }
  function toneCatLabel(cid) { var c = vibeCat(cid); return (c ? c.icon : '🌡️') + ' ' + (c ? pickL(c, 'name') : cid); }
  function tqHash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function tqRng(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function tqShuffle(arr, rng) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1));
      var x = a[i]; a[i] = a[j]; a[j] = x;
    }
    return a;
  }
  function readTqDay() {
    var d = null;
    try { d = JSON.parse(store.get(LS_TQ) || 'null'); } catch (e) { d = null; }
    if (d && d.date === todayStr()) {
      return { date: d.date, count: Math.max(0, Number(d.count) || 0), correct: Math.max(0, Number(d.correct) || 0), best: Math.max(0, Number(d.best) || 0) };
    }
    return { date: todayStr(), count: 0, correct: 0, best: 0 };
  }
  function writeTqDay(d) { store.set(LS_TQ, JSON.stringify(d)); }
  function tqBuildQueue(practice) {
    var sets = toneSets();
    if (!sets.length) return [];
    var seedStr = todayStr() + (practice ? ':p' + Date.now() + Math.floor(Math.random() * 1e6) : '');
    var rng = tqRng(tqHash(seedStr));
    var idxs = [];
    for (var i = 0; i < sets.length; i++) idxs.push(i);
    idxs = tqShuffle(idxs, rng);
    var out = [];
    for (var k = 0; k < TQ_DAILY; k++) {
      var set = sets[idxs[k % idxs.length]];
      var mode = (k % 2 === 0) ? 'temp' : 'say';
      var target = Math.floor(rng() * 3) % 3;
      var opts = mode === 'say' ? tqShuffle([0, 1, 2], rng) : [0, 1, 2];
      out.push({ set: set, mode: mode, target: target, opts: opts, key: set.id + ':' + target });
    }
    return out;
  }
  function tqOptionLevel(q, i) { return q.mode === 'say' ? q.opts[i] : i; }
  function tqIsCorrect(q, i) { return tqOptionLevel(q, i) === q.target; }
  function tqSnapshot(q) {
    var part = (q.set.levels || [])[q.target] || {};
    return { id: 'vb:' + q.set.id + ':' + TONE_LEVELS[q.target], ko: part.t || '', rom: '', meaning: part.note || '', src: 'vibe' };
  }
  function openVibeLab() {
    ensureTone(function () { tqStart(false); });
  }
  function tqStart(practice) {
    if (!$('#srsModal').hidden) closeModal('srsModal');
    if (!$('#proModal').hidden) closeModal('proModal');
    stopLoop(true);
    var day = readTqDay();
    var pro = isPro();
    if (!pro && !practice && day.count >= TQ_DAILY) {
      tqState = { gated: true, practice: false, day: day };
    } else {
      var isPractice = !!practice || (pro && day.count >= TQ_DAILY);
      var queue = tqBuildQueue(isPractice);
      var startIdx = (!isPractice && day.count < TQ_DAILY) ? Math.min(day.count, Math.max(0, queue.length - 1)) : 0;
      tqState = {
        gated: false, practice: isPractice, queue: queue, idx: startIdx, picked: -1, answered: false,
        correct: (!isPractice ? day.correct : 0), saved: {}, done: false, day: day
      };
    }
    $('#vibeLabModal').hidden = false;
    document.body.classList.add('modal-open');
    renderTq();
    var c = $('#vibeLabModal .sheet-close');
    if (c) { try { c.focus({ preventScroll: true }); } catch (e) {} }
  }
  function tqPick(i) {
    if (!tqState || tqState.gated || tqState.done || tqState.answered) return;
    var q = tqState.queue[tqState.idx];
    if (!q || i < 0 || i > 2) return;
    var ok = tqIsCorrect(q, i);
    tqState.picked = i;
    tqState.answered = true;
    if (ok) tqState.correct += 1;
    if (!tqState.practice) {
      var day = readTqDay();
      day.count += 1;
      if (ok) day.correct += 1;
      writeTqDay(day);
      tqState.day = day;
    }
    if (!ok) srsAdd(tqSnapshot(q), { wrong: true, toast: t('tqWrongAdded') });
    renderTq();
  }
  function tqSaveSet() {
    if (!tqState || tqState.gated || tqState.done) return;
    var q = tqState.queue[tqState.idx];
    if (!q) return;
    srsAdd(tqSnapshot(q), { toast: t('tqSaveToast') });
    tqState.saved[q.key] = true;
    renderTq();
  }
  function tqNext() {
    if (!tqState || tqState.gated || tqState.done || !tqState.answered) return;
    if (tqState.idx + 1 < tqState.queue.length) {
      tqState.idx += 1; tqState.picked = -1; tqState.answered = false;
      renderTq();
      return;
    }
    tqState.done = true;
    if (!tqState.practice) {
      var day = readTqDay();
      day.best = Math.max(day.best, tqState.correct);
      writeTqDay(day);
      tqState.day = day;
    }
    if (tqState.correct >= tqState.queue.length) launchConfetti();
    questStep('quiz');
    renderTq();
  }
  function tqPracticeMore() {
    if (!isPro()) { openPro('tonequiz'); return; }
    tqStart(true);
  }
  function tqLevelBadge(lv) {
    return '<span class="tq-lv lv' + lv + '"><span aria-hidden="true">' + TONE_ICONS[lv] + '</span> ' + esc(toneLvName(lv)) +
      ' · <span class="notranslate" lang="de" translate="no">' + TONE_KO[lv] + '</span></span>';
  }
  function tqCompareRow(q, lv) {
    var cur = (q.set.levels || [])[lv] || {};
    var sent = esc(cur.t || '');
    var on = lv === q.target;
    return '<div class="tq-cmp-row lv' + lv + (on ? ' is-target' : '') + '">' +
      '<div class="tq-cmp-head">' + tqLevelBadge(lv) +
        '<span class="tq-mini-acts">' +
          '<button class="tone-mini-play" type="button" data-speak="' + sent + '" data-rate="1" aria-label="' + esc(t('listen') + ': ' + sent) + '">▶ 1.0x</button>' +
          '<button class="tone-mini-play" type="button" data-speak="' + sent + '" data-rate="0.8" aria-label="' + esc(t('slow') + ': ' + sent) + '">🐢 0.8x</button>' +
        '</span>' +
      '</div>' +
      '<p class="tq-cmp-ko notranslate" lang="de" translate="no">' + sent + '</p>' +
      '<p class="tq-cmp-en notranslate" lang="de" translate="no">' + esc(cur.note || '') + '</p>' +
    '</div>';
  }
  function renderTq() {
    var host = $('#tqStage');
    if (!host || !tqState) return;
    var st = tqState;
    if (st.gated) {
      host.innerHTML = '<div class="tq-gate">' +
        '<div class="tq-done-emoji" aria-hidden="true">🌡️</div>' +
        '<h3>' + esc(t('tqLimitTitle')) + '</h3>' +
        '<p>' + esc(t('tqLimitBody')) + '</p>' +
        '<button class="btn-primary" type="button" data-pro-open="tonequiz"><span aria-hidden="true">👑</span> MalPop Pro</button>' +
        '<button class="btn-secondary" type="button" data-close="vibeLabModal">' + esc(t('tqClose')) + '</button>' +
      '</div>';
      return;
    }
    if (st.done) {
      var total = st.queue.length;
      var pracLabel = t('tqPractice').replace(/\s*[（(]Pro[)）]\s*/, '');
      host.innerHTML = '<div class="tq-done">' +
        '<div class="tq-done-emoji" aria-hidden="true">🎉</div>' +
        '<h3>' + esc(t('tqDoneTitle')) + '</h3>' +
        '<p class="tq-score">' + esc(fmt(t('tqDoneScore'), { s: st.correct, n: total })) + '</p>' +
        '<p class="tq-best">' + esc(fmt(t('tqDoneBest'), { n: st.practice ? st.correct : (st.day.best || st.correct) })) + '</p>' +
        '<div class="tq-done-actions">' +
          '<button class="btn-primary" type="button" data-tq-practice="1">' + esc(pracLabel) + '</button>' +
          '<button class="btn-secondary" type="button" data-close="vibeLabModal">' + esc(t('tqClose')) + '</button>' +
        '</div>' +
      '</div>';
      return;
    }
    var q = st.queue[st.idx];
    if (!q) return;
    var set = q.set;
    var num = '#' + String(parseInt(String(set.id).split('-')[1], 10) || 0).padStart(3, '0');
    var sitEn = esc(set.scene || '');
    var html = '<div class="tq-top">' +
        '<span class="tq-prog" id="tqProgress">' + esc(fmt(t('tqProgress'), { i: st.idx + 1, n: st.queue.length })) + '</span>' +
        '<span class="tq-daily">' + esc(st.practice ? '👑 Pro' : fmt(t('tqDaily'), { n: st.day.count })) + '</span>' +
      '</div>' +
      '<div class="tq-sit">' +
        '<div class="tq-chips"><span class="chip pat-num">' + esc(num) + '</span><span class="chip sit-chip">' + esc(toneCatLabel(set.cat)) + '</span></div>' +
        '<p class="tq-sit-en tq-sit-main notranslate" lang="de" translate="no">' + sitEn + '</p>' +
      '</div>';
    var optsHTML = '';
    if (q.mode === 'temp') {
      var sent = (set.levels || [])[q.target] || {};
      var sentT = esc(sent.t || '');
      html += '<div class="tq-q">' +
        '<p class="tq-q-ask">' + esc(t('tqQTemp')) + '</p>' +
        '<p class="tq-q-ko notranslate" lang="de" translate="no">' + sentT + '</p>' +
        '<div class="tq-q-listen">' +
          '<button class="act act-primary" type="button" data-speak="' + sentT + '" data-rate="1">' + esc(t('listen')) + '</button>' +
          '<button class="act act-soft" type="button" data-speak="' + sentT + '" data-rate="0.8" aria-label="' + esc(t('slow')) + '">🐢 0.8x</button>' +
        '</div>' +
      '</div>';
      for (var i = 0; i < 3; i++) {
        var cls = 'tq-opt lv' + i;
        var mark = '';
        if (st.answered) {
          if (i === q.target) { cls += ' is-correct'; mark = '✓'; }
          else if (i === st.picked) { cls += ' is-wrong'; mark = '✕'; }
          else cls += ' is-dim';
        }
        optsHTML += '<button class="' + cls + '" type="button" data-tq-pick="' + i + '"' + (st.answered ? ' disabled' : '') + '>' +
          '<span class="tq-opt-ico" aria-hidden="true">' + TONE_ICONS[i] + '</span>' +
          '<span class="tq-opt-txt"><b>' + esc(toneLvName(i)) + '</b><small>' + esc(toneLvSub(i)) + '</small></span>' +
          '<span class="tq-opt-mark" aria-hidden="true">' + mark + '</span>' +
        '</button>';
      }
    } else {
      html += '<div class="tq-q">' +
        '<p class="tq-q-ask">' + esc(t('tqQPick')) + '</p>' +
        '<p class="tq-q-target">' + tqLevelBadge(q.target) + '</p>' +
      '</div>';
      for (var j = 0; j < 3; j++) {
        var lv = q.opts[j];
        var part = (set.levels || [])[lv] || {};
        var ocls = 'tq-opt tq-opt-say lv' + lv;
        var omark = '';
        if (st.answered) {
          if (lv === q.target) { ocls += ' is-correct'; omark = '✓'; }
          else if (j === st.picked) { ocls += ' is-wrong'; omark = '✕'; }
          else ocls += ' is-dim';
        }
        optsHTML += '<button class="' + ocls + '" type="button" data-tq-pick="' + j + '"' + (st.answered ? ' disabled' : '') + '>' +
          '<span class="tq-opt-ko notranslate" lang="de" translate="no">' + esc(part.t || '') + '</span>' +
          '<span class="tq-opt-mark" aria-hidden="true">' + omark + '</span>' +
        '</button>';
      }
    }
    html += '<div class="tq-opts" role="group" aria-label="' + esc(t('tqTitle')) + '">' + optsHTML + '</div>';
    if (st.answered) {
      var wasOk = st.picked >= 0 && tqIsCorrect(q, st.picked);
      var targetPart = (set.levels || [])[q.target] || {};
      var savedOn = !!st.saved[q.key] || srsHas(tqSnapshot(q).id);
      html += '<div class="tq-fb ' + (wasOk ? 'is-good' : 'is-bad') + '" id="tqFb" aria-live="polite">' +
        '<p class="tq-fb-head">' + esc(wasOk ? ('✅ ' + t('tqCorrect')) : ('💡 ' + t('tqWrong'))) + '</p>' +
        (wasOk ? '' : '<p class="tq-fb-answer"><b>' + esc(toneLvName(q.target)) + ' · ' + esc(TONE_KO[q.target]) + '</b> — <span class="notranslate" lang="de" translate="no">' + esc(targetPart.t || '') + '</span></p>') +
        '<div class="tq-why">' +
          '<span class="tq-why-tag">' + esc(t('tqWhy')) + '</span>' +
          '<p class="tq-why-line">' + esc(toneLvName(q.target)) + ' (' + esc(TONE_KO[q.target]) + ') — ' + esc(toneLvSub(q.target)) + '</p>' +
          '<p class="tq-why-note notranslate" lang="de" translate="no">' + esc(targetPart.note || '') + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="tq-cmp">' + [0, 1, 2].map(function (lv) { return tqCompareRow(q, lv); }).join('') + '</div>' +
      '<div class="tq-actions">' +
        '<button class="act act-srs tq-save' + (savedOn ? ' is-added' : '') + '" type="button" data-tq-save="1" aria-pressed="' + (savedOn ? 'true' : 'false') + '">' + esc(savedOn ? t('tqSavedSet') : t('tqSaveSet')) + '</button>' +
        '<button class="btn-primary tq-next" type="button" data-tq-next="1">' + esc(st.idx + 1 >= st.queue.length ? t('tqSeeResult') : t('tqNext')) + '</button>' +
      '</div>';
    }
    host.innerHTML = html;
  }

  /* ── "+ Review" button markup reused on cards ── */
  function srsBtnHTML(id, cls) {
    var on = srsHas(id);
    return '<button class="' + (cls || 'act act-srs') + ' srs-add' + (on ? ' is-added' : '') + '" type="button" data-srs-add="' + esc(id) + '" aria-pressed="' + (on ? 'true' : 'false') + '" aria-label="' + esc(t('srsAddAria')) + '">' + esc(on ? t('srsAdded') : t('srsAdd')) + '</button>';
  }

  /* ═══════════════ QUIZ ═══════════════ */
  var LEVELS = [
    { id: 'lv1', n: 1, icon: '📚', tint: 'sky', nameKey: 'quizLv1Name', descKey: 'quizLv1Desc', kind: 'vocab' },
    { id: 'lv2', n: 2, icon: '☕', tint: 'coral', nameKey: 'quizLv2Name', descKey: 'quizLv2Desc', kind: 'cafe' },
    { id: 'lv3', n: 3, icon: '🧳', tint: 'sand', nameKey: 'quizLv3Name', descKey: 'quizLv3Desc', kind: 'travel' },
    { id: 'lv4', n: 4, icon: '🌍', tint: 'pink', nameKey: 'quizLv4Name', descKey: 'quizLv4Desc', kind: 'regional' },
    { id: 'lv5', n: 5, icon: '📖', tint: 'violet', nameKey: 'quizLv5Name', descKey: 'quizLv5Desc', kind: 'textbook' }
  ];
  var QN = 8;

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }
  function sample(arr, n) { return shuffle(arr).slice(0, n); }
  function loadQuizBest() {
    try { return JSON.parse(store.get(LS.quiz) || '{}') || {}; } catch (e) { return {}; }
  }
  function saveQuizBest(id, score, total) {
    var b = loadQuizBest();
    if (!b[id] || score > b[id].s) b[id] = { s: score, n: total };
    store.set(LS.quiz, JSON.stringify(b));
  }

  function phraseQuiz(pool) {
    var qs = [];
    var picks = sample(pool, QN);
    picks.forEach(function (it) {
      var cat = survCat(it.cat);
      var others = sample(pool.filter(function (x) { return x.id !== it.id && x.en !== it.en; }), 3);
      var opts = shuffle([it.en].concat(others.map(function (x) { return x.en; })));
      qs.push({
        big: '', bigSub: '', bigLang: '',
        prompt: t('quizPromptPhrase'),
        promptSub: (cat ? cat.icon + ' ' + pickL(cat, 'name') : '') + ' · ' + it.tip,
        options: opts.map(function (o) { return { main: o, sub: '', lang: 'en' }; }),
        correct: opts.indexOf(it.en),
        explain: it.en + ' — ' + it.tip,
        snap: { id: 's:' + it.id, ko: it.en, rom: '', meaning: it.tip, src: 'survival' }
      });
    });
    return qs;
  }

  function buildQuiz(level) {
    var kind = level.kind;
    var qs = [];
    if (kind === 'vocab') {
      var all = vocabData().items;
      var picks = sample(all, QN);
      picks.forEach(function (it, i) {
        if (i % 2 === 0) {
          var others = sample(all.filter(function (x) { return x.id !== it.id && vocMeaning(x) !== vocMeaning(it); }), 3);
          var mOpts = shuffle([vocMeaning(it)].concat(others.map(vocMeaning)));
          qs.push({
            big: it.w, bigSub: it.say, bigLang: 'en',
            prompt: t('quizPromptMeaning'), promptSub: it.tip,
            options: mOpts.map(function (o) { return { main: o, sub: '' }; }),
            correct: mOpts.indexOf(vocMeaning(it)),
            explain: it.w + ' (' + it.say + ') = ' + vocMeaning(it),
            snap: { id: 'v:' + it.id, ko: it.w, rom: it.say, meaning: vocMeaning(it), src: 'vocab' }
          });
        } else {
          var wOthers = sample(all.filter(function (x) { return x.id !== it.id && x.w !== it.w; }), 3);
          var wOpts = shuffle([it.w].concat(wOthers.map(function (x) { return x.w; })));
          qs.push({
            big: '', bigSub: '', bigLang: '',
            prompt: fmt('quizPromptWord', { m: vocMeaning(it) }), promptSub: '',
            options: wOpts.map(function (o) { return { main: o, sub: '', lang: 'en' }; }),
            correct: wOpts.indexOf(it.w),
            explain: it.w + ' (' + it.say + ') = ' + vocMeaning(it),
            snap: { id: 'v:' + it.id, ko: it.w, rom: it.say, meaning: vocMeaning(it), src: 'vocab' }
          });
        }
      });
      return qs;
    }
    if (kind === 'cafe' || kind === 'travel') {
      var catIds = kind === 'cafe' ? ['cafe', 'restaurant', 'shopping'] : ['airport', 'immigration', 'hotel', 'transport', 'emergency'];
      var pool = survival().items.filter(function (x) { return catIds.indexOf(x.cat) !== -1; });
      return phraseQuiz(pool);
    }
    if (kind === 'regional') {
      var rItems = regionalData().items;
      var rPicks = sample(rItems, QN);
      rPicks.forEach(function (it) {
        var reg = regionalRegion(it.region);
        var same = rItems.filter(function (x) { return x.region === it.region && x.id !== it.id && x.other !== it.other; });
        var others = sample(same, 3);
        var rOpts = shuffle([it.other].concat(others.map(function (x) { return x.other; })));
        qs.push({
          big: it.us, bigSub: it.scene, bigLang: 'en',
          prompt: fmt('quizPromptRegional', { r: reg ? pickL(reg, 'name') : it.region }), promptSub: '',
          options: rOpts.map(function (o) { return { main: o, sub: '', lang: 'en' }; }),
          correct: rOpts.indexOf(it.other),
          explain: it.other + ' — ' + it.note,
          snap: { id: 'rg:' + it.id, ko: it.other, rom: '', meaning: it.us + ' — ' + it.note, src: 'regional' }
        });
      });
      return qs;
    }
    if (kind === 'textbook') {
      var aItems = textbookData().items;
      var aPicks = sample(aItems, QN);
      aPicks.forEach(function (it) {
        var others = sample(aItems.filter(function (x) { return x.id !== it.id && x.real !== it.real; }), 3);
        var tOpts = shuffle([it.real].concat(others.map(function (x) { return x.real; })));
        qs.push({
          big: it.textbook, bigSub: it.scene, bigLang: 'en',
          prompt: t('quizPromptTextbook'), promptSub: '',
          options: tOpts.map(function (o) { return { main: o, sub: '', lang: 'en' }; }),
          correct: tOpts.indexOf(it.real),
          explain: it.real + ' — ' + it.note,
          snap: { id: 'tb:' + it.id, ko: it.real, rom: '', meaning: it.textbook + ' (textbook) — ' + it.note, src: 'textbook' }
        });
      });
      return qs;
    }
    return qs;
  }

  function renderQuiz() {
    if (!$('#panel-quiz')) return;
    var view = state.quiz.view;
    var lvBox = $('#quizLevels'), playBox = $('#quizPlay'), resBox = $('#quizResult');
    if (lvBox) lvBox.hidden = view !== 'levels';
    if (playBox) playBox.hidden = view !== 'play';
    if (resBox) resBox.hidden = view !== 'result';
    if (view === 'levels') renderQuizLevels();
    else if (view === 'play') renderQuizQuestion();
    else renderQuizResult();
  }
  function renderQuizLevels() {
    var box = $('#quizLevels');
    if (!box) return;
    var best = loadQuizBest();
    var html = '<div class="panel-head"><h2>' + esc(t('quizTitle')) + '</h2><p>' + esc(t('quizSub')) + '</p></div><div class="quiz-levels">';
    LEVELS.forEach(function (lv) {
      var b = best[lv.id];
      html += '<button class="quiz-lv ql-' + lv.tint + '" type="button" data-quiz-start="' + lv.id + '">' +
        '<span class="ql-ico">' + lv.icon + '</span>' +
        '<span class="ql-main">' +
          '<span class="ql-top"><span class="ql-badge">' + esc(fmt('quizLvBadge', { n: lv.n })) + '</span>' +
          '<span class="ql-best' + (b ? ' is-done' : '') + '">' + (b ? esc(fmt('quizBest', { s: b.s, n: b.n })) : esc(t('quizNoBest'))) + '</span></span>' +
          '<b class="ql-name">' + esc(t(lv.nameKey)) + '</b>' +
          '<small class="ql-desc">' + esc(t(lv.descKey)) + '</small>' +
        '</span>' +
        '<span class="ql-go" aria-hidden="true">›</span>' +
      '</button>';
    });
    html += '</div>';
    box.innerHTML = html;
  }

  function startQuiz(levelId) {
    if (!vocabReady()) { loadVocabChunks(function () { startQuiz(levelId); }); return; }
    var lv = null;
    LEVELS.forEach(function (x) { if (x.id === levelId) lv = x; });
    if (!lv) return;
    state.quiz.view = 'play';
    state.quiz.level = lv.id;
    state.quiz.qs = buildQuiz(lv);
    state.quiz.idx = 0;
    state.quiz.score = 0;
    state.quiz.answered = false;
    state.quiz.chosen = -1;
    renderQuiz();
  }

  function renderQuizQuestion() {
    var box = $('#quizPlay');
    if (!box) return;
    var lv = null;
    LEVELS.forEach(function (x) { if (x.id === state.quiz.level) lv = x; });
    var q = state.quiz.qs[state.quiz.idx];
    if (!lv || !q) { state.quiz.view = 'levels'; renderQuiz(); return; }
    var total = state.quiz.qs.length;
    var pct = Math.round((state.quiz.idx / total) * 100);
    var keys = ['A', 'B', 'C', 'D'];
    var html = '<div class="qz-top">' +
      '<button class="qz-back" type="button" data-quiz-back aria-label="Back">←</button>' +
      '<span class="qz-badge ql-' + lv.tint + '">' + lv.icon + ' ' + esc(fmt('quizLvBadge', { n: lv.n })) + ' · ' + esc(t(lv.nameKey)) + '</span>' +
      '<span class="qz-score">' + esc(fmt('quizScore', { s: state.quiz.score })) + '</span>' +
    '</div>' +
    '<div class="qz-progress"><span style="width:' + pct + '%"></span></div>' +
    '<div class="qz-meta"><span>' + esc(fmt('quizQof', { i: state.quiz.idx + 1, n: total })) + '</span></div>' +
    '<section class="qz-card">' +
      (q.big ? '<div class="qz-big notranslate" lang="de" translate="no">' + esc(q.big) + '</div>' : '') +
      (q.bigSub ? (q.bigLang === 'en'
          ? '<div class="qz-bigsub notranslate" lang="de" translate="no">' + esc(q.bigSub) + '</div>'
          : '<div class="qz-bigsub" lang="' + esc(state.lang) + '">' + esc(q.bigSub) + '</div>') : '') +
      '<p class="qz-prompt">' + esc(q.prompt) + '</p>' +
      (q.promptSub ? '<p class="qz-promptsub">' + esc(q.promptSub) + '</p>' : '') +
      '<div class="qz-opts">' +
        q.options.map(function (o, i) {
          var cls = 'qz-opt';
          if (state.quiz.answered) {
            if (i === q.correct) cls += ' is-correct';
            else if (i === state.quiz.chosen) cls += ' is-wrong';
            else cls += ' is-dim';
          }
          return '<button class="' + cls + '" type="button" data-qz-opt="' + i + '"' + (state.quiz.answered ? ' disabled' : '') + '>' +
            '<span class="qz-key">' + keys[i] + '</span>' +
            '<span class="qz-opt-main' + (o.lang ? ' notranslate" lang="de" translate="no' : '') + '">' + esc(o.main) + '</span>' +
            (o.sub ? '<span class="qz-opt-sub">' + esc(o.sub) + '</span>' : '') +
          '</button>';
        }).join('') +
      '</div>' +
    '</section>';
    if (state.quiz.answered) {
      var ok = state.quiz.chosen === q.correct;
      html += '<div class="qz-feedback ' + (ok ? 'is-ok' : 'is-no') + '">' +
        '<b>' + esc(ok ? t('quizCorrect') : t('quizWrong')) + '</b>' +
        '<p class="notranslate" lang="de" translate="no">' + esc(q.explain) + '</p>' +
        '<button class="btn-primary qz-next" type="button" data-quiz-next>' + esc(state.quiz.idx + 1 >= total ? t('quizSeeResult') : t('quizNext')) + '</button>' +
      '</div>';
    } else {
      html += '<div class="qz-feedback qz-feedback-empty" aria-hidden="true"></div>';
    }
    box.innerHTML = html;
  }

  function quizRank(ratio) {
    if (ratio >= 1) return { emoji: '🏆', text: t('quizRankPerfect') };
    if (ratio >= 0.75) return { emoji: '🌟', text: t('quizRankGreat') };
    if (ratio >= 0.5) return { emoji: '🧳', text: t('quizRankGood') };
    return { emoji: '🌱', text: t('quizRankLow') };
  }
  function quizMsg(ratio) {
    if (ratio >= 1) return t('quizResultPerfect');
    if (ratio >= 0.75) return t('quizResultGreat');
    if (ratio >= 0.5) return t('quizResultGood');
    return t('quizResultTry');
  }

  function renderQuizResult() {
    var box = $('#quizResult');
    if (!box) return;
    var lv = null;
    LEVELS.forEach(function (x) { if (x.id === state.quiz.level) lv = x; });
    if (!lv) return;
    var total = state.quiz.qs.length;
    var score = state.quiz.score;
    var ratio = total ? score / total : 0;
    var rank = quizRank(ratio);
    var idx = LEVELS.indexOf(lv);
    var next = idx < LEVELS.length - 1 ? LEVELS[idx + 1] : null;
    var dots = '';
    for (var i = 0; i < total; i++) dots += '<span class="qz-dot' + (i < score ? ' is-on' : '') + '"></span>';
    box.innerHTML = '<div class="panel-head"><h2>' + esc(t('quizResultTitle')) + '</h2></div>' +
      '<section class="qz-rescard ql-' + lv.tint + '">' +
        '<div class="qz-res-emoji">' + rank.emoji + '</div>' +
        '<div class="qz-res-rank">' + esc(rank.text) + '</div>' +
        '<div class="qz-res-level">' + lv.icon + ' ' + esc(fmt('quizLvBadge', { n: lv.n })) + ' · ' + esc(t(lv.nameKey)) + '</div>' +
        '<div class="qz-res-score">' + esc(fmt('quizResultScore', { s: score, n: total })) + '</div>' +
        '<div class="qz-dots">' + dots + '</div>' +
        '<p class="qz-res-msg">' + esc(quizMsg(ratio)) + '</p>' +
      '</section>' +
      '<div class="qz-res-acts">' +
        '<button class="btn-primary big" type="button" data-quiz-share>📤 ' + esc(t('quizShare')) + '</button>' +
        '<button class="btn-ghost big" type="button" data-quiz-start="' + lv.id + '">🔄 ' + esc(t('quizPlayAgain')) + '</button>' +
        (next ? '<button class="btn-ghost big" type="button" data-quiz-start="' + next.id + '">' + esc(t('quizNextLevel')) + '</button>' : '') +
        '<button class="btn-ghost big" type="button" data-quiz-back>' + esc(t('quizAllLevels')) + '</button>' +
      '</div>';
  }

  function shareResult() {
    var lv = null;
    LEVELS.forEach(function (x) { if (x.id === state.quiz.level) lv = x; });
    if (!lv) return;
    var total = state.quiz.qs.length;
    var score = state.quiz.score;
    var ratio = total ? score / total : 0;
    var rank = quizRank(ratio);
    var text = '🇩🇪 ' + t('quizShareTitle') + '\n' +
      fmt('quizShareLine', { lv: fmt('quizLvBadge', { n: lv.n }), name: t(lv.nameKey), s: score, n: total }) + '\n' +
      rank.emoji + ' ' + rank.text;
    function copied() { showToast(t('quizShareCopied')); }
    try {
      if (navigator.share) {
        navigator.share({ title: t('quizShareTitle'), text: text }).catch(function () {});
        return;
      }
    } catch (e) {}
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(copied, function () { fallbackCopy(text); });
        return;
      }
    } catch (e) {}
    fallbackCopy(text);
  }
  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.top = '-1000px';
      document.body.appendChild(ta); ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast(t('quizShareCopied'));
    } catch (e) {}
  }

  /* ═══════════════ 🔍 GLOBAL INSTANT SEARCH (all tabs at once) ═══════════════ */
  var GS_ORDER = ['pron', 'vocab', 'vibe', 'rizz', 'patterns', 'survival', 'regional', 'textbook', 'business', 'humor', 'literal', 'connectors'];
  var GS_BADGE = { pron: 'gsPron', vocab: 'gsVocab', vibe: 'gsVibe', rizz: 'gsRizz', patterns: 'gsPatterns', survival: 'gsSurvival', regional: 'gsRegional', textbook: 'gsTextbook', business: 'gsBusiness', humor: 'gsHumor', literal: 'gsLiteral', connectors: 'gsConnectors' };
  var GS_TAB = { pron: 'pron', vocab: 'vocab', vibe: 'vibe', rizz: 'vibe', patterns: 'patterns', survival: 'survival', regional: 'regional', textbook: 'textbook', business: 'business', humor: 'humor', literal: 'literal', connectors: 'connectors' };
  var gsCache = null, gsFp = '';
  function gsFingerprint() {
    function n(fn) { try { var d = fn(); return d && d.items ? d.items.length : 0; } catch (e) { return 0; } }
    var V = window.MALPOP_DE_VOCAB || {};
    return [n(pronData), n(vocabData), (V.counts && V.counts.total) || 0, n(vibeData), n(rizzData), n(patternsData), n(survival), n(regionalData), n(textbookData), n(businessData), n(humorData), n(literalData), n(connectorsData)].join('|');
  }
  function gsRefresh() { gsCache = null; gsFp = ''; return gsIndex(); }
  function gsL(obj, base) {
    if (!obj) return '';
    var out = [];
    for (var i = 0; i < LANGS.length; i++) { var v = obj[base + '_' + LANGS[i]]; if (v) out.push(v); }
    return out.join(' ');
  }
  function gsIndex() {
    var fp = gsFingerprint();
    if (gsCache && gsFp === fp) return gsCache;
    var idx = [];
    function add(key, id, main, py, meaning, speak, lang, extra) {
      idx.push({ key: key, id: id, main: main || '', pinyin: py || '', meaning: meaning || '', speak: speak || main || '', lang: lang || 'de-DE',
                 hay: norm([main || '', py || '', meaning || '', extra || ''].join(' ')) });
    }
    pronData().items.forEach(function (it) {
      var g = pronGroup(it.g);
      add('pron', it.id, it.head, it.say, it.tip, it.head.split(' · ')[0], 'de-DE', it.ipa + ' ' + it.tip + ' ' + it.ex.join(' ') + ' ' + (g ? gsL(g, 'name') : ''));
    });
    vocabData().items.forEach(function (it) {
      var c = vocCat(it.cat);
      add('vocab', it.id, it.w, it.say, vocMeaning(it), it.w, 'de-DE',
          gsL(it, 'm') + ' ' + it.ex + ' ' + vocExText(it) + ' ' + it.tip + ' ' + it.pos + ' ' + (c ? gsL(c, 'name') : ''));
    });
    vibeData().items.forEach(function (it) {
      var c = vibeCat(it.cat), L = it.levels[1] || it.levels[0];
      var extra = it.scene + ' ' + (c ? gsL(c, 'name') : '') + ' ' + it.levels.map(function (x) { return x.t + ' ' + x.note; }).join(' ');
      add('vibe', it.id, L.t, '', L.note, L.t, 'de-DE', extra);
    });
    rizzData().items.forEach(function (it) {
      var g = rizzGroup(it.group);
      add('rizz', it.id, it.line, '', it.use, it.line, 'de-DE', it.use + ' ' + (g ? gsL(g, 'name') : ''));
    });
    patternsData().items.forEach(function (it) {
      var lv = patLevel(it.level), e0 = (it.ex && it.ex[0]) || { h: it.formula, n: it.nuance };
      var extra = it.formula + ' ' + it.slot + ' ' + it.nuance + ' ' + (lv ? gsL(lv, 'name') : '') + ' ' +
        (it.ex || []).map(function (e) { return e.h + ' ' + e.n; }).join(' ');
      add('patterns', it.id, e0.h, '', e0.n, e0.h, 'de-DE', extra);
    });
    survival().items.forEach(function (it) {
      var c = survCat(it.cat);
      add('survival', it.id, it.en, '', it.tip, it.en, 'de-DE', it.tip + ' ' + (c ? gsL(c, 'name') : ''));
    });
    regionalData().items.forEach(function (it) {
      var r = regionalRegion(it.region);
      add('regional', it.id, it.us, '', it.other, it.us, 'de-DE',
          it.other + ' ' + it.scene + ' ' + it.note + ' ' + (r ? gsL(r, 'name') : ''));
    });
    textbookData().items.forEach(function (it) {
      add('textbook', it.id, it.real, '', it.textbook, it.real, 'de-DE', it.textbook + ' ' + it.scene + ' ' + it.note);
    });
    businessData().items.forEach(function (it) {
      var c = bizCat(it.cat);
      add('business', it.id, it.en, '', it.tip, it.en, 'de-DE', it.tip + ' ' + (c ? gsL(c, 'name') : ''));
    });
    humorData().items.forEach(function (it) {
      var c = humCat(it.cat);
      add('humor', it.id, it.en, '', it.real, it.en, 'de-DE', it.literal + ' ' + it.real + ' ' + it.nunchi + ' ' + (c ? gsL(c, 'name') : ''));
    });
    literalData().items.forEach(function (it) {
      var c = litCat(it.cat);
      add('literal', it.id, it.right, '', it.wrong + ' → ' + it.why, it.right, 'de-DE', it.wrong + ' ' + it.meaning + ' ' + it.why + ' ' + (c ? gsL(c, 'name') : ''));
    });
    connectorsData().items.forEach(function (it) {
      var c = connCat(it.cat);
      add('connectors', it.id, it.en, '', connEasyText(it), it.ex, 'de-DE', it.ex + ' ' + it.easy + ' ' + (it.ko || '') + ' ' + (c ? gsL(c, 'name') : ''));
    });
    gsCache = idx; gsFp = fp;
    return idx;
  }
  function gsRender() {
    var box = $('#gsResults'), meta = $('#gsMeta');
    if (!box) return;
    var q = norm(state.gsQuery);
    if (!q) {
      box.innerHTML = '<p class="gs-empty">' + esc(t('gsearchStart')) + '</p>';
      if (meta) meta.textContent = fmt('gsearchTotal', { n: gsIndex().length });
      return;
    }
    var idx = gsIndex(), hits = [];
    for (var i = 0; i < idx.length; i++) if (idx[i].hay.indexOf(q) !== -1) hits.push(idx[i]);
    if (meta) meta.textContent = hits.length ? fmt('gsearchHint', { n: hits.length }) : '';
    if (!hits.length) { box.innerHTML = '<p class="gs-empty">' + esc(t('gsearchEmpty')) + '</p>'; return; }
    box.innerHTML = GS_ORDER.map(function (key) {
      var items = hits.filter(function (h) { return h.key === key; });
      if (!items.length) return '';
      var show = items.slice(0, 10);
      return '<section class="gs-group" data-gs-group="' + esc(key) + '">' +
        '<div class="gs-ghead"><span class="gs-badge gs-' + esc(key) + '">' + esc(t(GS_BADGE[key])) + '</span><span class="gs-gcount">' + items.length + '</span></div>' +
        show.map(function (h) {
          return '<div class="gs-item" data-id="' + esc(h.id) + '" data-gs-key="' + esc(h.key) + '">' +
            '<div class="gs-main">' +
              '<div class="gs-zh notranslate" lang="de" translate="no">' + esc(h.main) + '</div>' +
              (h.pinyin ? '<div class="gs-py notranslate" translate="no">' + esc(h.pinyin) + '</div>' : '') +
              '<div class="gs-mean notranslate" translate="no">' + esc(h.meaning) + '</div>' +
            '</div>' +
            '<div class="gs-acts">' +
              '<button class="gs-act" type="button" data-speak="' + esc(h.speak) + '" data-lang="' + esc(h.lang) + '" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen')) + '">🔊</button>' +
              '<button class="gs-act gs-slow" type="button" data-speak="' + esc(h.speak) + '" data-lang="' + esc(h.lang) + '" data-rate="0.8" data-pulse="1" aria-label="' + esc(t('slow')) + '">🐢</button>' +
              '<button class="gs-go" type="button" data-gsearch-go="' + esc(h.key) + '">' + esc(t('gsearchGo')) + ' ›</button>' +
            '</div>' +
          '</div>';
        }).join('') +
        (items.length > show.length ? '<p class="gs-more">+' + (items.length - show.length) + ' …</p>' : '') +
      '</section>';
    }).join('');
  }
  function openGSearch() {
    var m = $('#gSearchModal');
    if (!m) return;
    m.hidden = false;
    document.body.classList.add('modal-open');
    updateMicUI();
    gsRender();
    loadVocabChunks(function () { gsRender(); });
    ['patx', 'surv', 'surv2', 'con'].forEach(function (k) {
      ensureData(k, function () { if ($('#gSearchModal') && !$('#gSearchModal').hidden) gsRender(); });
    });
    var inp = $('#gSearchInput');
    if (inp) { try { inp.focus(); } catch (e) {} }
  }
  function closeGSearch() {
    var m = $('#gSearchModal');
    if (!m || m.hidden) return;
    m.hidden = true;
    if ($('#proModal').hidden && ($('#srsModal') ? $('#srsModal').hidden : true) && ($('#vibeLabModal') ? $('#vibeLabModal').hidden : true)) document.body.classList.remove('modal-open');
  }
  function gsJump(key) {
    closeGSearch();
    if (key === 'rizz') state.vibeMode = 'rizz';
    if (key === 'vocab') { state.vocCat = 'all'; state.vocQuery = ''; state.vocPage = 1; }
    else if (key === 'survival') { state.survCat = 'all'; state.survQuery = ''; state.survPage = 1; }
    else if (key === 'patterns') { state.patLevel = 'all'; state.patQuery = ''; state.patPage = 1; }
    else if (key === 'regional') { state.dialRegion = 'all'; state.dialOpen = null; }
    else if (key === 'pron') { state.prFilter = 'all'; }
    else if (key === 'vibe' || key === 'rizz') { state.vibeCat = 'all'; state.vibePage = 1; state.rizzGroup = 'all'; state.rizzPage = 1; }
    else if (key === 'business') { state.bzCat = 'all'; state.bzPage = 1; }
    else if (key === 'humor') { state.hmCat = 'all'; state.hmPage = 1; }
    else if (key === 'literal') { state.ltCat = 'all'; state.ltPage = 1; }
    else if (key === 'connectors') { state.gwCat = 'all'; state.gwPage = 1; }
    selectTab(GS_TAB[key] || key);
    window.scrollTo(0, 0);
  }


  /* ═══════════════ v1.1 · 🎙️ Pro mic voice search + 🎧 Hands-free audio loop ═══════════════ */
  var MIC_LOCALES = { en: 'en-US', ko: 'ko-KR', ja: 'ja-JP', zh: 'zh-CN', es: 'es-ES', vi: 'vi-VN', th: 'th-TH', fr: 'fr-FR', id: 'id-ID', pt: 'pt-BR' };
  var micState = { rec: null, active: false };
  function micLocale() { return MIC_LOCALES[state.lang] || 'en-US'; }
  function micSupported() { return !!(window.SpeechRecognition || window.webkitSpeechRecognition); }
  function updateMicUI() {
    var b = $('#micBtn');
    if (!b) return;
    var pro = isPro();
    b.classList.toggle('is-on', micState.active);
    b.classList.toggle('is-pro', pro);
    b.setAttribute('aria-pressed', micState.active ? 'true' : 'false');
    b.setAttribute('aria-label', micState.active ? t('micStopAria') : t('micAria'));
    var lock = $('#micLock');
    if (lock) lock.hidden = pro;
    var st = $('#micStatus');
    if (st) {
      st.textContent = micState.active ? t('micListening') : t('micHint');
      st.classList.toggle('is-live', micState.active);
    }
  }
  function stopMic() {
    try { if (micState.rec) micState.rec.stop(); } catch (e) {}
    micState.active = false; micState.rec = null; updateMicUI();
  }
  function toggleMic() {
    if (!isPro()) { openPro('mic'); return; }
    if (micState.active) { stopMic(); return; }
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { showToast(t('micUnsupported')); return; }
    var rec;
    try { rec = new SR(); } catch (e) { showToast(t('micUnsupported')); return; }
    rec.lang = micLocale();
    rec.interimResults = false;
    rec.continuous = false;
    rec.maxAlternatives = 1;
    rec.onresult = function (ev) {
      var txt = '';
      try { txt = String(ev.results[0][0].transcript || '').trim(); } catch (e) {}
      if (!txt) { showToast(t('micNoSpeech')); return; }
      var inp = $('#gSearchInput');
      if (inp) inp.value = txt;
      state.gsQuery = txt;
      gsRender();
      showToast(fmt('micResultToast', { q: txt }));
    };
    rec.onerror = function (ev) {
      var err = ev && ev.error;
      if (err === 'not-allowed' || err === 'service-not-allowed') showToast(t('micDenied'));
      else if (err === 'no-speech') showToast(t('micNoSpeech'));
      else if (err === 'aborted') {}
      else showToast(t('micError'));
      micState.active = false; micState.rec = null; updateMicUI();
    };
    rec.onend = function () { micState.active = false; micState.rec = null; updateMicUI(); };
    micState.rec = rec; micState.active = true; updateMicUI();
    try { rec.start(); } catch (e) { showToast(t('micError')); micState.active = false; micState.rec = null; updateMicUI(); }
  }

  /* 🎧 Hands-free audio loop — EN 1.0x → 0.8s → meaning → 0.8s → EN 0.8x → next …
     Free: 3-item taste, then the Pro sheet opens. Pro: unlimited. Bottom mini player bar. */
  var HF_GAP = 800;
  var HF_TRIAL = 3;
  var hf = { active: false, token: 0, timer: 0, list: [], idx: 0, kind: '', trial: false };
  function hfList(kind) {
    if (kind === 'vocab') {
      return vocFiltered().map(function (it) { return { main: it.w, en: it.ex, mean: vocMeaning(it), meaningLang: micLocale() }; });
    }
    if (kind === 'survival') {
      return survFiltered().map(function (it) { return { main: it.en, en: it.en, mean: it.tip, meaningLang: 'en-US' }; });
    }
    if (kind === 'patterns') {
      return patFiltered().map(function (it) {
        var e = (it.ex && it.ex[0]) ? it.ex[0].h : it.formula;
        return { main: e, en: e, mean: it.nuance, meaningLang: 'en-US' };
      });
    }
    if (kind === 'business') {
      return bizFiltered().map(function (it) { return { main: it.en, en: it.en, mean: it.tip, meaningLang: 'en-US' }; });
    }
    if (kind === 'humor') {
      return humFiltered().map(function (it) { return { main: it.en, en: it.en, mean: it.literal + ' → ' + it.real, meaningLang: 'en-US' }; });
    }
    if (kind === 'literal') {
      return litFiltered().map(function (it) { return { main: it.right, en: it.right, mean: it.why, meaningLang: 'en-US' }; });
    }
    if (kind === 'connectors') {
      return connFiltered().map(function (it) { return { main: it.ex, en: it.ex, mean: it.en + '. ' + it.easy, meaningLang: 'en-US' }; });
    }
    return [];
  }
  function hfUpdateBar() {
    var bar = $('#hfBar');
    if (!bar) return;
    if (!hf.active) { bar.hidden = true; return; }
    bar.hidden = false;
    var cur = hf.list[hf.idx];
    var now = $('#hfNow'), meta = $('#hfMeta');
    if (now) now.textContent = cur ? cur.en : '';
    if (meta) meta.textContent = fmt('handsfreeNow', { i: Math.min(hf.idx + 1, hf.list.length), n: hf.list.length }) + (hf.trial ? ' · ' + HF_TRIAL + ' ' + t('sample') : '');
    var nb = $('#hfNextBtn'), sb2 = $('#hfStopBtn');
    if (nb) nb.setAttribute('aria-label', t('handsfreeNextAria'));
    if (sb2) sb2.setAttribute('aria-label', t('handsfreeCloseAria'));
  }
  function stopHandsfree(silent) {
    hf.token++;
    hf.active = false;
    if (hf.timer) { window.clearTimeout(hf.timer); hf.timer = 0; }
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
    hfUpdateBar();
    $$('[data-handsfree]').forEach(function (b) { b.classList.remove('is-on'); b.setAttribute('aria-pressed', 'false'); });
  }
  function hfSpeak(text, rate, lang, token) {
    if (hf.token !== token || !text) return;
    if (!loopSupported()) return;
    try {
      var u = new window.SpeechSynthesisUtterance(String(text));
      u.lang = lang || 'de-DE'; u.rate = rate; u.pitch = 1;
      applyVoice(u, u.lang);
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }
  function hfStep(token) {
    if (hf.token !== token || !hf.active) return;
    var cur = hf.list[hf.idx];
    if (!cur) { hfFinish(); return; }
    hfUpdateBar();
    var wait = function (ms, fn) { hf.timer = window.setTimeout(function () { if (hf.token === token && hf.active) fn(); }, ms); };
    var dur = function (text, rate) { return Math.max(900, Math.min(9000, String(text).length * 55 / rate)); };
    hfSpeak(cur.en, 1, 'de-DE', token);
    wait(dur(cur.en, 1) + HF_GAP, function () {
      hfSpeak(cur.mean, 1, cur.meaningLang || 'en-US', token);
      wait(dur(cur.mean, 1) + HF_GAP, function () {
        hfSpeak(cur.en, 0.8, 'de-DE', token);
        wait(dur(cur.en, 0.8) + 250, function () {
          hf.idx++;
          hfNext(token);
        });
      });
    });
  }
  function hfNext(token) {
    if (hf.token !== token || !hf.active) return;
    if (hf.idx >= hf.list.length) { hfFinish(); return; }
    if (hf.trial && hf.idx >= HF_TRIAL) { hfTrialEnd(); return; }
    hfStep(token);
  }
  function hfFinish() {
    stopHandsfree(true);
    showToast(t('handsfreeDone'));
  }
  function hfTrialEnd() {
    stopHandsfree(true);
    showToast(t('handsfreeTrialToast'));
    openPro('handsfree');
  }
  function startHandsfree(kind) {
    if (hf.active && hf.kind === kind) { stopHandsfree(); return; }
    if (kind === 'vocab' && !vocabReady()) {
      loadVocabChunks(function () { startHandsfree(kind); });
      return;
    }
    var hfNeed = { patterns: 'patx', survival: 'surv', connectors: 'con' }[kind];
    if (hfNeed && !lazyReady(hfNeed)) { ensureData(hfNeed, function () { startHandsfree(kind); }); return; }
    stopLoop(true);
    stopHandsfree(true);
    var list = hfList(kind);
    if (!list.length) { showToast(t('handsfreeEmpty')); return; }
    if (!loopSupported()) { showToast(t('ttsUnsupported')); return; }
    var token = ++hf.token;
    hf.active = true; hf.kind = kind; hf.list = list; hf.idx = 0; hf.trial = !isPro();
    $$('[data-handsfree]').forEach(function (b) { b.classList.remove('is-on'); b.setAttribute('aria-pressed', 'false'); });
    var btn = $('[data-handsfree="' + kind + '"]');
    if (btn) { btn.classList.add('is-on'); btn.setAttribute('aria-pressed', 'true'); }
    questStep('listen');
    hfStep(token);
  }
  function hfSkip() {
    if (!hf.active) return;
    var token = hf.token;
    if (hf.timer) { window.clearTimeout(hf.timer); hf.timer = 0; }
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
    hf.idx++;
    hfNext(token);
  }
  function handsfreeState() { return { active: hf.active, kind: hf.kind, idx: hf.idx, total: hf.list.length, trial: hf.trial }; }

  /* ═══════════════ Modals, Pro & toast ═══════════════ */
  var proReason = null;
  var REASON_KEY = { survival: 'proNoteSurvival', regional: 'proNoteRegional', textbook: 'proNoteTextbook', patterns: 'proNotePatterns', vocab: 'proNoteVocab', vibe: 'proNoteVibe', rizz: 'proNoteRizz', generic: 'proNoteGeneric', srs: 'proNoteSrs', tonequiz: 'proNoteToneQuiz', mic: 'proNoteMic', handsfree: 'proNoteHandsfree', business: 'proNoteBusiness', humor: 'proNoteHumor', literal: 'proNoteLiteral', connectors: 'proNoteConnectors' };
  function syncModalOpen() {
    var any = false;
    ['#proModal', '#gSearchModal', '#srsModal', '#vibeLabModal'].forEach(function (sel) {
      var m = $(sel);
      if (m && !m.hidden) any = true;
    });
    document.body.classList.toggle('modal-open', any);
  }
  function closeModal(id) {
    var m = document.getElementById(id);
    if (!m || m.hidden) return;
    m.hidden = true;
    syncModalOpen();
  }
  function updateProView() {
    var note = $('#proNote');
    if (note) note.textContent = t(REASON_KEY[proReason] || 'proNoteGeneric');
    updateProPill();
  }
  function openPro(reason) {
    proReason = reason || null;
    $('#proModal').hidden = false;
    document.body.classList.add('modal-open');
    updateProView();
    var c = $('#proModal .sheet-close');
    if (c) { try { c.focus({ preventScroll: true }); } catch (e) {} }
  }
  function closePro() { closeModal('proModal'); }

  var toastTimer = null;
  function showToast(msg) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { el.classList.remove('show'); }, 2400);
  }
  function launchConfetti() {
    try {
      var layer = document.createElement('div');
      layer.className = 'confetti-layer';
      layer.setAttribute('aria-hidden', 'true');
      var em = ['🎉', '✨', '🔥', '⭐', '🎊'];
      var h = '';
      for (var i = 0; i < 18; i++) {
        h += '<span style="left:' + (Math.random() * 100).toFixed(1) + '%;animation-delay:' + (Math.random() * 0.35).toFixed(2) + 's">' + em[i % em.length] + '</span>';
      }
      layer.innerHTML = h;
      document.body.appendChild(layer);
      window.setTimeout(function () { if (layer.parentNode) layer.parentNode.removeChild(layer); }, 1700);
    } catch (e) {}
  }

  /* ═══════════════ 🖼️ 9:16 TRAVEL EMERGENCY WALLPAPER (client-side canvas 1080×1920) ═══════════════ */
  var EW_PHRASES = {
    peanut: 'Ich bin allergisch gegen Erdnüsse.',
    pork: 'Ich esse kein Schweinefleisch.',
    shellfish: 'Ich bin allergisch gegen Meeresfrüchte.',
    mild: 'Bitte nicht so scharf.',
    veg: 'Ich bin Vegetarier.'
  };
  var EW_FONT = '"Pretendard", "Noto Sans CJK KR", "Noto Sans", "Helvetica Neue", Arial, sans-serif';
  var ewCanvasEl = null, ewLogoImg = null;
  function ewLoadLogo(cb) {
    if (ewLogoImg && ewLogoImg.complete && ewLogoImg.naturalWidth) { cb(); return; }
    var img = new Image();
    img.onload = function () { ewLogoImg = img; cb(); };
    img.onerror = function () { ewLogoImg = null; cb(); };
    img.src = 'assets/malpop-3d-handflag-german-256.webp';
  }
  function ewRR(g, x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
  }
  function ewFit(g, text, weight, size, maxW) {
    var s = size;
    while (s > 22) { g.font = weight + ' ' + s + 'px ' + EW_FONT; if (g.measureText(text).width <= maxW) break; s -= 2; }
    return s;
  }
  function ewDraw() {
    var c = ewCanvasEl || (ewCanvasEl = document.createElement('canvas'));
    c.width = 1080; c.height = 1920; c.style.display = 'none';
    if (!c.parentNode) document.body.appendChild(c);
    var g = c.getContext('2d');
    var W = 1080, H = 1920, PAD = 64, TOP = Math.round(H * 0.28); /* top 28% left empty for the lock-screen clock */
    g.fillStyle = '#FBF5EA'; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(255,94,26,0.10)';
    g.beginPath(); g.arc(W - 20, 0, 230, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(10, H, 260, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#FF5E1A'; g.fillRect(0, TOP, 14, H - TOP);
    g.textBaseline = 'top'; g.textAlign = 'left';
    var y = TOP + 22;
    g.fillStyle = '#A6380B'; g.font = '800 32px ' + EW_FONT; g.fillText('NOTFALL REISE', PAD, y); y += 44;
    g.fillStyle = '#15243F'; g.font = '800 68px ' + EW_FONT; g.fillText('Notrufnummern', PAD, y); y += 86;
    var nums = [['112', 'Europa · Notruf (alle Dienste)'], ['110', 'Polizei']];
    nums.forEach(function (n) {
      ewRR(g, PAD, y, W - 2 * PAD, 104, 26); g.fillStyle = '#FFFFFF'; g.fill();
      g.lineWidth = 3; g.strokeStyle = '#EFE5D3'; g.stroke();
      g.fillStyle = '#FF5E1A'; g.font = '800 78px ' + EW_FONT; g.fillText(n[0], PAD + 26, y + 9);
      var lx = PAD + 272, maxW = W - PAD - 24 - lx;
      g.fillStyle = '#15243F'; g.font = '800 34px ' + EW_FONT;
      var words = n[1].split(' '), line1 = '', line2 = '';
      words.forEach(function (w) {
        var cand = line1 ? line1 + ' ' + w : w;
        if (g.measureText(cand).width <= maxW || !line1) line1 = cand; else line2 = line2 ? line2 + ' ' + w : w;
      });
      if (line2) { g.fillText(line1, lx, y + 12); g.fillText(line2, lx, y + 54); }
      else g.fillText(line1, lx, y + 32);
      y += 116;
    });
    /* selected food / allergy phrases — big German text the learner can simply show */
    var picks = [];
    $$('[data-ew]').forEach(function (b) { if (b.checked && EW_PHRASES[b.getAttribute('data-ew')]) picks.push(EW_PHRASES[b.getAttribute('data-ew')]); });
    if (picks.length) {
      y += 12;
      g.fillStyle = '#A6380B'; g.font = '800 32px ' + EW_FONT; g.fillText('ICH DARF DAS NICHT ESSEN', PAD, y); y += 46;
      picks.forEach(function (ph) {
        ewRR(g, PAD, y, W - 2 * PAD, 84, 22); g.fillStyle = '#FFFFFF'; g.fill();
        g.lineWidth = 3; g.strokeStyle = '#FFCBB4'; g.stroke();
        g.fillStyle = '#FF5E1A'; g.beginPath(); g.arc(PAD + 40, y + 42, 10, 0, Math.PI * 2); g.fill();
        var fs = ewFit(g, ph, '800', 44, W - 2 * PAD - 96);
        g.fillStyle = '#15243F'; g.font = '800 ' + fs + 'px ' + EW_FONT; g.fillText(ph, PAD + 70, y + (84 - fs) / 2 - 1);
        y += 96;
      });
    }
    var placeEl = document.getElementById('ewPlace');
    var place = placeEl ? String(placeEl.value || '').trim().slice(0, 60) : '';
    if (place) {
      y += 8;
      ewRR(g, PAD, y, W - 2 * PAD, 112, 24); g.fillStyle = '#FFE9DE'; g.fill();
      g.lineWidth = 3; g.strokeStyle = '#FFCBB4'; g.stroke();
      g.fillStyle = '#A6380B'; g.font = '800 30px ' + EW_FONT; g.fillText('Bitte bringen Sie mich hierhin:', PAD + 28, y + 14);
      var ps = ewFit(g, place, '800', 46, W - 2 * PAD - 56);
      g.fillStyle = '#15243F'; g.font = '800 ' + ps + 'px ' + EW_FONT; g.fillText(place, PAD + 28, y + 54);
      y += 122;
    }
    /* bottom watermark: 3D German-flag Malpopi + MalPop German + de.malpop.com + share line */
    var by = H - 206;
    if (ewLogoImg) {
      try {
        g.save(); ewRR(g, PAD, by, 136, 136, 30); g.clip();
        g.drawImage(ewLogoImg, PAD, by, 136, 136); g.restore();
      } catch (e) {}
    }
    var tx = PAD + 156;
    g.font = '800 44px ' + EW_FONT;
    var ww = g.measureText('Mal').width;
    g.fillStyle = '#15243F'; g.fillText('Mal', tx, by + 8);
    g.fillStyle = '#FF5E1A'; g.fillText('Pop', tx + ww, by + 8);
    g.fillStyle = '#15243F'; g.font = '800 34px ' + EW_FONT; g.fillText('de.malpop.com', tx, by + 64);
    g.fillStyle = '#5C6577'; g.font = '600 26px ' + EW_FONT; g.fillText('Mit deinem Reisebuddy teilen · de.malpop.com', PAD, by + 152);
  }
  function ewShowPreview() {
    var c = ewCanvasEl;
    if (!c) return '';
    var url = c.toDataURL('image/png');
    var img = $('#ewImg'); if (img) img.src = url;
    var pv = $('#ewPreview'); if (pv) pv.hidden = false;
    var dl = $('#ewDownload'); if (dl) dl.href = url;
    return url;
  }
  function ewDownload(url) {
    try {
      var a = document.createElement('a');
      a.href = url; a.download = 'malpop-german-emergency-wallpaper.png';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
    } catch (e) {}
  }
  function ewGenerate(autoDownload) {
    ewLoadLogo(function () {
      ewDraw();
      var url = ewShowPreview();
      if (autoDownload) { ewDownload(url); showToast(t('ewSavedToast')); }
    });
  }
  function ewShare() {
    ewLoadLogo(function () {
      ewDraw();
      var c = ewCanvasEl;
      function fallback() { var url = ewShowPreview(); ewDownload(url); showToast(t('ewSavedToast')); }
      try {
        if (c.toBlob) {
          c.toBlob(function (blob) {
            if (!blob) { fallback(); return; }
            try {
              var file = new File([blob], 'malpop-german-emergency-wallpaper.png', { type: 'image/png' });
              if (navigator.canShare && navigator.canShare({ files: [file] }) && navigator.share) {
                navigator.share({ files: [file], title: t('ewShareTitle'), text: 'MalPop German · ' + t('ewShareTitle') + ' · de.malpop.com' }).catch(function () {});
              } else fallback();
            } catch (e) { fallback(); }
          }, 'image/png');
        } else fallback();
      } catch (e) { fallback(); }
    });
  }

  /* ═══════════════ Events ═══════════════ */
  function prSelect(id) {
    state.prSel = id;
    renderPron();
    var it = pronById(id);
    if (it) speak(it.head.split(' · ')[0], 1, 'de-DE');
  }

  function onDocClick(e) {
    var tgt = e.target;
    if (!tgt || !tgt.closest) return;

    // language switch
    var lb = tgt.closest('#langSwitch .lang-btn');
    if (lb) { setLang(lb.getAttribute('data-lang')); return; }

    // tabs
    var tb = tgt.closest('.mode-tab');
    if (tb) { selectTab(tb.getAttribute('data-tab')); return; }

    // 💘 Rizz quick-jump chip (home → Vibe tab · Rizz mode)
    if (tgt.closest('#rizzChip')) { gsJump('rizz'); return; }

    // global search button + sheet
    if (tgt.closest('#gSearchBtn')) { openGSearch(); return; }
    if (tgt.closest('#micBtn')) { toggleMic(); return; }
    var hfb = tgt.closest('[data-handsfree]');
    if (hfb) { startHandsfree(hfb.getAttribute('data-handsfree')); return; }
    if (tgt.closest('[data-hf-stop]')) { stopHandsfree(); return; }
    if (tgt.closest('[data-hf-next]')) { hfSkip(); return; }
    if (tgt.closest('#gSearchClose') || tgt.closest('#gSearchBackdrop')) { closeGSearch(); return; }
    var ggo = tgt.closest('[data-gsearch-go]');
    if (ggo) { gsJump(ggo.getAttribute('data-gsearch-go')); return; }

    // modal generic close ([data-close="id"])
    var dc = tgt.closest('[data-close]');
    if (dc) { closeModal(dc.getAttribute('data-close')); return; }

    // pro modal
    if (tgt.closest('#proTopBtn')) { openPro('generic'); return; }
    if (tgt.closest('#proCloseBtn') || tgt.closest('#proBackdrop')) { closePro(); return; }
    if (tgt.closest('#proCtaBtn')) { showToast(t('soonToast')); return; }
    if (tgt.closest('#qaToggleBtn')) {
      var on = !isPro();
      setPro(on);
      showToast(on ? t('proUnlockedToast') : t('proLockedToast'));
      return;
    }
    var po = tgt.closest('[data-pro-open]');
    if (po) { openPro(po.getAttribute('data-pro-open')); return; }

    // 🖼️ 9:16 emergency wallpaper
    if (tgt.closest('#ewGenerate')) { ewGenerate(true); return; }
    if (tgt.closest('#ewShare')) { ewShare(); return; }
    if (tgt.closest('#ewDownload')) { if (!ewCanvasEl || $('#ewDownload').getAttribute('href') === '#') { ewGenerate(false); return false; } return; }

    // 🔥 quest actions
    var qg = tgt.closest('[data-quest-go]');
    if (qg) { selectTab(qg.getAttribute('data-quest-go')); window.scrollTo(0, 0); return; }
    if (tgt.closest('[data-open-srs]')) { openSrs(); return; }
    if (tgt.closest('[data-open-vibelab]')) { openVibeLab(); return; }

    // 🔁 SRS controls
    if (tgt.closest('[data-srs-show]')) { if (srsSession) { srsSession.revealed = true; renderSrs(); } return; }
    if (tgt.closest('[data-srs-good]')) { srsRate(true); return; }
    if (tgt.closest('[data-srs-bad]')) { srsRate(false); return; }
    if (tgt.closest('[data-srs-next]')) { srsNext(); return; }
    if (tgt.closest('[data-srs-reopen]')) { openSrs(); return; }
    var srsb = tgt.closest('[data-srs-add]');
    if (srsb) { srsAddFromKey(srsb.getAttribute('data-srs-add')); return; }

    // 🌡️ Vibe Lab controls
    var tqp = tgt.closest('[data-tq-pick]');
    if (tqp) { tqPick(parseInt(tqp.getAttribute('data-tq-pick'), 10)); return; }
    if (tgt.closest('[data-tq-next]')) { tqNext(); return; }
    if (tgt.closest('[data-tq-save]')) { tqSaveSet(); return; }
    if (tgt.closest('[data-tq-practice]')) { tqPracticeMore(); return; }

    // 🔁 3x loop buttons
    var lb3 = tgt.closest('[data-loop3]');
    if (lb3) { speakLoop3(lb3.getAttribute('data-loop3'), lb3); return; }

    // static speak buttons (data-speak)
    var sb = tgt.closest('[data-speak]');
    if (sb) {
      var text = sb.getAttribute('data-speak');
      var rate = parseFloat(sb.getAttribute('data-rate') || '1');
      var slang = sb.getAttribute('data-lang') || 'de-DE';
      speak(text, rate, slang);
      if (sb.getAttribute('data-pulse')) pulse(sb);
      return;
    }

    // Pron filter pills & tiles
    var pp = tgt.closest('[data-pr-filter]');
    if (pp) { state.prFilter = pp.getAttribute('data-pr-filter'); renderPron(); return; }
    var pt = tgt.closest('[data-pr]');
    if (pt) { prSelect(pt.getAttribute('data-pr')); pulse($('.pr-tile.is-sel')); return; }

    // Survival category pills
    var sp = tgt.closest('[data-surv-cat]');
    if (sp) { state.survCat = sp.getAttribute('data-surv-cat'); state.survPage = 1; renderSurv(); return; }
    if (tgt.closest('#survMore')) { state.survPage++; renderSurv(); return; }
    if (tgt.closest('#survSearchClear')) {
      state.survQuery = ''; state.survPage = 1;
      var inp = $('#survSearch'); if (inp) { inp.value = ''; inp.focus(); }
      renderSurv();
      return;
    }
    var star = tgt.closest('[data-star]');
    if (star) {
      var sid = star.getAttribute('data-star');
      if (state.saved[sid]) { delete state.saved[sid]; showToast(t('survSavedOff')); }
      else { state.saved[sid] = true; questStep('save'); showToast(t('survSavedOn')); }
      saveSaved();
      renderSurv();
      return;
    }
    var lcard = tgt.closest('.surv-card.is-locked');
    if (lcard && !tgt.closest('button')) { openPro('survival'); return; }

    // Vocab pills / search clear / show more / bookmark / locked card
    var vcp = tgt.closest('[data-voc-cat]');
    if (vcp) { state.vocCat = vcp.getAttribute('data-voc-cat'); state.vocPage = 1; renderVocab(); return; }
    if (tgt.closest('#vocMore')) { state.vocPage++; renderVocab(); return; }
    if (tgt.closest('#vocSearchClear')) {
      state.vocQuery = ''; state.vocPage = 1;
      var vinp = $('#vocSearch'); if (vinp) { vinp.value = ''; vinp.focus(); }
      renderVocab();
      var vclr = $('#vocSearchClear'); if (vclr) vclr.hidden = true;
      return;
    }
    var vsb = tgt.closest('[data-voc-star]');
    if (vsb) {
      var vsid = vsb.getAttribute('data-voc-star');
      if (state.vocSaved[vsid]) { delete state.vocSaved[vsid]; showToast(t('survSavedOff')); }
      else { state.vocSaved[vsid] = true; questStep('save'); showToast(t('survSavedOn')); }
      saveVocSaved();
      renderVocab();
      return;
    }
    var vlock = tgt.closest('.voc-card.is-locked');
    if (vlock && !tgt.closest('button')) { openPro('vocab'); return; }

    // Vibe / Rizz mode switch and filters
    var vmode = tgt.closest('[data-vibe-mode]');
    if (vmode) { state.vibeMode = vmode.getAttribute('data-vibe-mode'); renderVibe(); return; }
    var vbc = tgt.closest('[data-vb-cat]');
    if (vbc) { state.vibeCat = vbc.getAttribute('data-vb-cat'); state.vibePage = 1; renderVibeSlider(); return; }
    if (tgt.closest('#vibeMore')) { state.vibePage++; renderVibeSlider(); return; }
    var rgr = tgt.closest('[data-rizz-group]');
    if (rgr) { state.rizzGroup = rgr.getAttribute('data-rizz-group'); state.rizzPage = 1; renderRizz(); return; }
    if (tgt.closest('#rizzMore')) { state.rizzPage++; renderRizz(); return; }
    var vset = tgt.closest('[data-vb-set]');
    if (vset) {
      var vsetId = vset.getAttribute('data-vb-set');
      var vsetLv = parseInt(vset.getAttribute('data-vb-lv'), 10);
      if (vsetLv === 0 || vsetLv === 1 || vsetLv === 2) { state.vibeSel[vsetId] = vsetLv; updateVibeCard(vsetId); }
      return;
    }
    var vbs = tgt.closest('[data-vb-star]');
    if (vbs) {
      var vbid = vbs.getAttribute('data-vb-star');
      if (state.vbSaved[vbid]) { delete state.vbSaved[vbid]; showToast(t('survSavedOff')); }
      else { state.vbSaved[vbid] = true; questStep('save'); showToast(t('survSavedOn')); }
      saveVbSaved();
      renderVibe();
      return;
    }
    var vbl = tgt.closest('.vb-card.is-locked');
    if (vbl && !tgt.closest('button') && !tgt.closest('input')) { openPro('vibe'); return; }
    var rzl = tgt.closest('.rz-card.is-locked');
    if (rzl && !tgt.closest('button')) { openPro('rizz'); return; }

    // Patterns level pills
    var pl = tgt.closest('[data-pat-level]');
    if (pl) { state.patLevel = pl.getAttribute('data-pat-level'); state.patPage = 1; renderPatterns(); return; }
    if (tgt.closest('#patMore')) { state.patPage++; renderPatterns(); return; }
    if (tgt.closest('#patSearchClear')) {
      state.patQuery = '';
      var pinp = $('#patSearch'); if (pinp) { pinp.value = ''; pinp.focus(); }
      renderPatterns();
      return;
    }
    var lpcard = tgt.closest('.pat-card.is-locked');
    if (lpcard && !tgt.closest('button')) { openPro('patterns'); return; }

    // v2.0 packs — category pills, show more, locked cards
    var bzp = tgt.closest('[data-bz-cat]');
    if (bzp) { state.bzCat = bzp.getAttribute('data-bz-cat'); state.bzPage = 1; renderBusiness(); return; }
    if (tgt.closest('#bizMore')) { state.bzPage++; renderBusiness(); return; }
    var bzl = tgt.closest('.bz-card.is-locked');
    if (bzl && !tgt.closest('button')) { openPro('business'); return; }
    var hmp = tgt.closest('[data-hm-cat]');
    if (hmp) { state.hmCat = hmp.getAttribute('data-hm-cat'); state.hmPage = 1; renderHumor(); return; }
    if (tgt.closest('#humMore')) { state.hmPage++; renderHumor(); return; }
    var hml = tgt.closest('.hm-card.is-locked');
    if (hml && !tgt.closest('button')) { openPro('humor'); return; }
    var ltp = tgt.closest('[data-lt-cat]');
    if (ltp) { state.ltCat = ltp.getAttribute('data-lt-cat'); state.ltPage = 1; renderLiteral(); return; }
    if (tgt.closest('#litMore')) { state.ltPage++; renderLiteral(); return; }
    var ltl = tgt.closest('.lt-card.is-locked');
    if (ltl && !tgt.closest('button')) { openPro('literal'); return; }
    var gwp = tgt.closest('[data-gw-cat]');
    if (gwp) { state.gwCat = gwp.getAttribute('data-gw-cat'); state.gwPage = 1; renderConnectors(); return; }
    if (tgt.closest('#connMore')) { state.gwPage++; renderConnectors(); return; }
    var gwl = tgt.closest('.gw-card.is-locked');
    if (gwl && !tgt.closest('button')) { openPro('connectors'); return; }

    // Pro lock rows
    var lr = tgt.closest('[data-pro]');
    if (lr) { openPro(lr.getAttribute('data-pro')); return; }

    // Regional pills & accordion
    var dp = tgt.closest('[data-dial-region]');
    if (dp) { state.dialRegion = dp.getAttribute('data-dial-region'); state.dialOpen = null; renderRegional(); return; }
    var dt = tgt.closest('[data-dial-toggle]');
    if (dt) {
      var did = dt.getAttribute('data-dial-toggle');
      state.dialOpen = (state.dialOpen === did) ? null : did;
      renderRegional();
      return;
    }

    // Quiz
    if (tgt.closest('[data-quiz-back]')) { state.quiz.view = 'levels'; state.quiz.level = null; renderQuiz(); return; }
    var qs = tgt.closest('[data-quiz-start]');
    if (qs) { startQuiz(qs.getAttribute('data-quiz-start')); return; }
    var qo = tgt.closest('[data-qz-opt]');
    if (qo) {
      if (state.quiz.answered) return;
      var i = parseInt(qo.getAttribute('data-qz-opt'), 10);
      state.quiz.chosen = i;
      state.quiz.answered = true;
      var curq = state.quiz.qs[state.quiz.idx];
      if (i === curq.correct) state.quiz.score++;
      else if (curq.snap) srsAdd(curq.snap, { wrong: true, toast: t('tqWrongAdded') });
      renderQuizQuestion();
      return;
    }
    if (tgt.closest('[data-quiz-next]')) {
      state.quiz.idx++;
      state.quiz.answered = false;
      state.quiz.chosen = -1;
      if (state.quiz.idx >= state.quiz.qs.length) {
        var lv = null;
        LEVELS.forEach(function (x) { if (x.id === state.quiz.level) lv = x; });
        if (lv) saveQuizBest(lv.id, state.quiz.score, state.quiz.qs.length);
        state.quiz.view = 'result';
        questStep('quiz');
      }
      renderQuiz();
      return;
    }
    if (tgt.closest('[data-quiz-share]')) { shareResult(); return; }
  }

  function onDocInput(e) {
    var tgt = e.target;
    if (!tgt) return;
    if (tgt.id === 'survSearch') { state.survQuery = tgt.value || ''; state.survPage = 1; renderSurv(); }
    else if (tgt.id === 'patSearch') { state.patQuery = tgt.value || ''; state.patPage = 1; renderPatterns(); }
    else if (tgt.id === 'vocSearch') { state.vocQuery = tgt.value || ''; state.vocPage = 1; renderVocab(); }
    else if (tgt.id === 'gSearchInput') { state.gsQuery = tgt.value || ''; gsRender(); }
    if (tgt.getAttribute && tgt.getAttribute('data-vb-range')) {
      var rid = tgt.getAttribute('data-vb-range');
      var lv = parseInt(tgt.value, 10);
      if (lv === 0 || lv === 1 || lv === 2) { state.vibeSel[rid] = lv; updateVibeCard(rid); }
    }
  }
  function onDocKey(e) {
    if (e.key === 'Escape') {
      if (loop.active) stopLoop();
      if (hf.active) stopHandsfree();
      if (micState.active) stopMic();
      closeGSearch(); closePro();
      if ($('#srsModal') && !$('#srsModal').hidden) closeModal('srsModal');
      if ($('#vibeLabModal') && !$('#vibeLabModal').hidden) closeModal('vibeLabModal');
    }
  }
  function onPhon() {
    var cb = $('#phonToggle');
    state.phon = cb ? !!cb.checked : true;
    store.set(LS.phon, state.phon ? '1' : '0');
    document.body.classList.toggle('phon-off', !state.phon);
  }

  /* ═══════════════ Init ═══════════════ */
  function detectLang() {
    var saved = store.get(LS.lang);
    if (saved && LANGS.indexOf(saved) !== -1) return saved;
    try {
      var nav = String(navigator.language || navigator.userLanguage || '').toLowerCase();
      var code = nav.split('-')[0];
      if (code === 'zh') return 'zh';
      if (LANGS.indexOf(code) !== -1) return code;
    } catch (e) {}
    return 'en';
  }
  function init() {
    state.lang = detectLang();
    var ph = store.get(LS.phon);
    state.phon = ph !== '0';
    var cb = $('#phonToggle');
    if (cb) { cb.checked = state.phon; }
    document.body.classList.toggle('phon-off', !state.phon);
    loadSaved();
    loadVocSaved();
    loadVbSaved();
    srsLoad();

    document.documentElement.lang = state.lang;
    $$('#langSwitch .lang-btn').forEach(function (b) {
      var on = b.getAttribute('data-lang') === state.lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    applyStaticI18n();
    questLoad();
    renderQuest();
    updateStreakBadge();
    updateProPill();
    updateMicUI();
    window.addEventListener('load', function () { if (!vocabReady()) loadVocabChunks(); });

    document.addEventListener('click', onDocClick);
    document.addEventListener('input', onDocInput);
    document.addEventListener('keydown', onDocKey);
    if (cb) cb.addEventListener('change', onPhon);

    selectTab(state.tab);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  /* QA hook (used by the verification script) */
  window.MalPopDE = {
    state: state,
    setLang: setLang,
    selectTab: selectTab,
    isPro: isPro,
    _setPro: setPro,
    speak: speak,
    speakLoop3: speakLoop3,
    sampleAudioMap: SAMPLE_AUDIO_MAP,
    sampleAudioFile: sampleAudioFile,
    sampleAudioPlay: sampleAudioPlay,
    stopSampleAudio: stopSampleAudio,
    sampleAudioState: function () { return { last: sampleAudio.last, playing: sampleAudio.playing }; },
    b2AudioFor: b2AudioFor,
    b2AudioMap: B2_AUDIO_MAP,
    b2AudioBase: B2_AUDIO_BASE,
    b2AudioDir: B2_AUDIO_DIR,
    stopLoop: stopLoop,
    openPro: openPro,
    startQuiz: startQuiz,
    vocabData: vocabData,
    vibeData: vibeData,
    rizzData: rizzData,
    pronData: pronData,
    survival: survival,
    regionalData: regionalData,
    textbookData: textbookData,
    patternsData: patternsData,
    businessData: businessData,
    humorData: humorData,
    literalData: literalData,
    connectorsData: connectorsData,
    ensureData: ensureData,
    lazyReady: lazyReady,
    renderBusiness: renderBusiness,
    renderHumor: renderHumor,
    renderLiteral: renderLiteral,
    renderConnectors: renderConnectors,
    afterDataLoaded: afterDataLoaded,
    questStep: questStep,
    renderQuest: renderQuest,
    openGSearch: openGSearch,
    closeGSearch: closeGSearch,
    gsIndex: gsIndex,
    gsRefresh: gsRefresh,
    vocExText: vocExText,
    survTotal: survTotal,
    vocabReady: vocabReady,
    loadVocabChunks: loadVocabChunks,
    micLocales: MIC_LOCALES,
    micSupported: micSupported,
    toggleMic: toggleMic,
    stopMic: stopMic,
    micState: function () { return { active: micState.active }; },
    startHandsfree: startHandsfree,
    stopHandsfree: stopHandsfree,
    handsfreeSkip: hfSkip,
    handsfreeState: handsfreeState,
    openSrs: openSrs,
    openVibeLab: openVibeLab,
    srsDueList: srsDueList,
    srsAdd: srsAdd,
    srsLoad: srsLoad,
    tqState: function () { return tqState; },
    srsSession: function () { return srsSession; },
    questState: function () { return questState; },
    ewGenerate: ewGenerate,
    ewDraw: ewDraw,
    ewCanvas: function () { return ewCanvasEl; }
  };
})();
