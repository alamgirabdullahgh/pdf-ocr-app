# PDF to OCR (নিয়ম)
- টোকেন/পাসওয়ার্ড/সাইনিং কী কোনো ফাইল, কমিট, লগ বা remote URL-এ লিখবে না (রিপো পাবলিক)।
- পাতার চেহারা বদলালে ব্রাউজারে (playwright) মোবাইল মাপে স্ক্রিনশট নিয়ে দেখে যাচাই করবে।
- নোট/PDF OCR-এর কোড (`note.js`, `pdfocr.js`, `*.css`) আগে Daily Ruqyah-র সাথে হুবহু ছিল; বদলালে এখানেই বদলাও।
- আপডেট ও মেনুর কোড Daily Ruqyah-র মতোই রাখো।
- বিজ্ঞাপন: AdMob ব্যানার (`ads.js`, প্লাগিন `@capacitor-community/admob@6`)। App ID `build-apk.yml`-এর AndroidManifest অংশে, ব্যানার ইউনিট আইডি `ads.js`-এ (দুটোই পাবলিক, গোপন নয়)। ব্যানার নেভ-বারের ওপরে ভাসে; থাকলে `html.has-ad` ও `--ad-h` বসে (pdfocr.css-এ নিচের ফাঁকা)। মালিকের নিজের অ্যাপে বিজ্ঞাপনে ক্লিক নিষেধ।
- Note-এর সাইডবারে (ড্রয়ার) "Text to speech" আছে: `tts.js` ও `ttstok.enc.js` Daily Ruqyah থেকে হুবহু কপি; পাতা `#tts` (`#drTts`)। টোকেন মালিকের লগইন-চাবি (`drBk`) ছাড়া খোলে না।
- "AI assistant" এখন চ্যাট-এজেন্ট (`note.js`-এর `agPanel`): চ্যাট বক্স, API key বোতাম চ্যাটের ভেতরেই; নোট পড়া/লেখা/এডিট/নতুন/ট্র্যাশ ও অনলাইন সার্চ-ফেচ (r.jina.ai, ব্যর্থ হলে Wikipedia)। এডিটে "Undo edit" আছে।
- "AI assistant"-এর চেহারা Daily Browser-এর `agent-hub.html` (Daily Agent) থেকে নেওয়া: হেডারে "🧭 Daily Agent" ও "🗑 চ্যাট সাফ"; নিচে "Give instructions" বক্স, ＋ (টেক্সট ফাইল সংযুক্ত), এজেন্ট বাছাই বোতাম (মেনুতে "＋ API key দিয়ে এজেন্ট যোগ করুন") ও পাঠানোর তীর। মালিক হুবহু কপি চান: Daily Browser/Daily Ruqyah-র কোনো অংশ আনতে বললে নিজে নতুন করে বানিও না, আগে মূল কোড কপি করো।
