<div dir="rtl">

# הקמה (פעם אחת)
1. צרו ב-GitHub מאגר **ציבורי** (Buffer צריך קישור ציבורי לסרטון) והעלו את כל התיקייה, כולל `.github`.
2. העלו את הלוגו בשם `public/logo.png` (רקע שקוף).
3. ב-Buffer (חינם): חברו אינסטגרם (חשבון עסקי או יוצר), יוטיוב וטיקטוק, וצרו מפתח API.
4. צרו מפתחות: Gemini (ב-Google AI Studio), משאב Speech ב-Azure, ו-Pexels לתמונות.
5. ב-Settings → Secrets and variables → Actions הוסיפו Secrets:
`GEMINI_API_KEY`, `AZURE_SPEECH_KEY`, `AZURE_SPEECH_REGION`, `BUFFER_API_KEY`, `PEXELS_API_KEY`, `CONTACT_EMAIL`

# בדיקת ניסיון
Actions → daily → Run workflow, בלי לסמן "לפרסם". הורידו את `videos` ובדקו קול, כתוביות, לוגו, עובדות ומקורות.

# בדיקת פרסום והפעלה
- הריצו פעם אחת עם "לפרסם" ובדקו ב-Buffer שהפוסטים תוזמנו (אפשר למחוק שם לפני שעת הפרסום).
- להפעלה יומית: ב-Variables הוסיפו `PUBLISH_ENABLED` = `true`. לעצירה: מחקו אותו.

שעות, קול ומקורות משנים ב-`config.json`.
</div>
