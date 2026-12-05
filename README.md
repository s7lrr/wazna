# وزنة (Wazna) — موقع ثابت

موقع ثابت بلا Build ولا اعتماديات ولا متغيرات بيئة ولا Backend.

## النشر على Vercel
1. ارفع هذا المجلد إلى مستودع GitHub، ثم Import Project في Vercel (Framework: Other، بلا Build Command، Output Directory: `.`).
   أو من الطرفية: `npx vercel --prod`.
2. بعد معرفة رابط الموقع النهائي (دومين أو رابط vercel.app) شغّل مرة واحدة:
   `node scripts/set-site-url.mjs https://رابط-موقعك`
   يضيف canonical وروابط OG المطلقة ويكتب sitemap.xml وrobots.txt، ثم أعد النشر.

## تحديث البيانات
- بيانات القبول (المواعيد والروابط والأسئلة): كتلة `#data` في index.html.
- بيانات التخصصات (34 تخصصاً): كتلة `#majors-data` في index.html.
