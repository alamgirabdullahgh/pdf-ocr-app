# PDF to OCR

আলাদা অ্যাপ (APK): PDF/ছবি থেকে লেখা বের করে **Daily Note**-এ জমা। Daily Ruqyah অ্যাপ থেকে নোট ও PDF to OCR এখানে সরানো হয়েছে।

- হোম = PDF to OCR; নিচের **মেনু** (বার্গার) চেপে **Daily Note** খুলে জমা-হওয়া নোট দেখা যায়।
- আপডেট: Daily Ruqyah-র আপডেট-কোড হুবহু একই (`native/UpdaterPlugin.java`, `BgUpdater.java`, `app.js`-এর `updater`); রিলিজ আসে এই রিপোর `releases/latest` থেকে।
- বিল্ড: `.github/workflows/build-apk.yml` (main-এ পুশ = নতুন APK)। নিজস্ব সাইনিং কী লাগে: রিপোর Actions secrets-এ `KEYSTORE_B64`, `KS_PASS`, `KEY_ALIAS`, `KEY_PASS`।
- appId: `com.dailyruqyah.pdfocr` (Daily Ruqyah-র থেকে আলাদা অ্যাপ)।
- নোট ফোনের IndexedDB-তে থাকে; এক অ্যাপ থেকে আরেক অ্যাপে নিতে Daily Note মেনু › Backup / Restore।
