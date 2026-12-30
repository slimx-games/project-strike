import {words} from 'v8/client/words.mjs'
export {words}
for(const line of `
tag|v8 browser edition|v8 in je browser|الإصدار الثامن في المتصفح
title|Squad up|Vorm je team|شكّل فريقك
intro|Play solo, or fill the squad with more windows on this computer. The mission keeps running if the leader closes a window.|Speel alleen of vul je team aan met extra vensters op deze computer. De missie gaat door als de leider een venster sluit.|العب منفرداً أو أكمل فريقك بنوافذ أخرى على هذا الجهاز. تستمر المهمة إذا أغلق القائد نافذته.
localInfo|Choose 1 player for solo. For a squad, open each invitation in another window of this browser.|Kies 1 speler om alleen te spelen. Open voor een team elke uitnodiging in een ander venster van deze browser.|اختر لاعباً واحداً للعب المنفرد. للفريق، افتح كل دعوة في نافذة أخرى من هذا المتصفح.
privacy|Preview build. Progress stays in this browser, separate from your live saves. To play with friends on other devices, use the live game.|Proefversie. Voortgang blijft in deze browser, los van je gewone spel. Gebruik de huidige versie om met vrienden op andere apparaten te spelen.|نسخة تجريبية. يبقى التقدم في هذا المتصفح منفصلاً عن حفظك المعتاد. للعب مع أصدقاء على أجهزة أخرى استخدم النسخة الحالية.
saveCode|Recovery code. Leave empty for your last campaign.|Herstelcode. Laat leeg voor je laatste campagne.|رمز الاستعادة. اتركه فارغاً لاستئناف آخر حملة.
helpSave|This browser remembers your last campaign. Keep the code to return to an earlier one.|Deze browser onthoudt je laatste campagne. Bewaar de code om een eerdere te hervatten.|يتذكر هذا المتصفح آخر حملة. احتفظ بالرمز للعودة إلى حملة سابقة.
recovery|No saved campaign found.|Geen opgeslagen campagne gevonden.|لم يُعثر على حملة محفوظة.
busy|A room is already open in this browser. Leave it first, or ask for an invitation.|Er is al een kamer open in deze browser. Verlaat die eerst of vraag een uitnodiging.|توجد غرفة مفتوحة في هذا المتصفح. غادرها أولاً أو اطلب دعوة.
disconnected|The room has closed. Choose Continue saved campaign to carry on.|De kamer is gesloten. Kies Campagne hervatten om door te gaan.|أُغلقت الغرفة. اختر استئناف الحملة للمتابعة.
closed|This browser cannot run the preview.|Deze browser kan de proefversie niet draaien.|لا يمكن لهذا المتصفح تشغيل المعاينة.
version|Update required. Close every Team 313 window and open the page again.|Update nodig. Sluit alle vensters van Team 313 en open de pagina opnieuw.|يلزم التحديث. أغلق كل نوافذ Team 313 وافتح الصفحة من جديد.
error|Saving stopped. Keep the recovery code, leave the room and continue the saved campaign.|Opslaan is gestopt. Bewaar de herstelcode, verlaat de kamer en hervat de campagne.|توقف الحفظ. احتفظ برمز الاستعادة وغادر الغرفة ثم استأنف الحملة.
`.trim().split('\n')){const [key,...v]=line.split('|');words[key]=v}
