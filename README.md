# Shaxmat ustozi

Shaxmatni noldan kuchli darajagacha o‘rgatadigan o‘yin, to‘liq o‘zbek tilida. O‘yinning o‘zi bitta `index.html` faylda; qolgan fayllar uni telefonga ilova qilib o‘rnatish uchun.

## Nimalar bor

- **Yo‘l.** 8 bosqich: tanishuv, mot qilish, taktika, debyut, strategiya, endshpil, ustoz odatlari, ustalik. Har bosqichda darslar, masalalar va yutish kerak bo‘lgan raqib bor.
- **Darslar.** 72 ta interaktiv dars. Birinchisi taxta va donalar bilan tanishtiradi, oxirgilari Morfi, Fisher va Kasparov partiyalarida kuchli yurishlarni o‘zingizga toptiradi.
- **O‘yin va murabbiy.** 8 darajali kompyuter raqib. Donani bossangiz, u qanday yurishi aytiladi, yaxshi yurishlar yashil, xatolari qizil ko‘rinadi. Xato qilsangiz, murabbiy to‘xtatib, sababini tushuntiradi.
- **Masalalar.** Mot va taktika masalalari. Partiyalardagi xatolaringiz ham «Xatolarim» bo‘limiga yig‘iladi.
- **Debyutlar.** Oq va qora uchun 12 ta debyut, izohli va yoddan mashq qilish rejimida.
- **Do‘st bilan duel.** «O‘yin → Do‘st bilan» bo‘limida xona oching, 6 belgili kodni do‘stingizga ayting yoki yuboring. U shu bo‘limda kodni yozib kiradi. Ro‘yxatdan o‘tish shart emas. Duel tugagach, murabbiy xatolaringizni ko‘rsatadi.
- **Natijam.** Bosqichlar, kunlik mashq, aniqlik va qaysi mavzuni takrorlash kerakligi.

## O‘ynash

https://habibullayevmurod73-beep.github.io/shaxmat/

Telefonga o‘rnatish: «Natijam → Telefonga o‘rnatish» yoki brauzer menyusidagi «Bosh ekranga qo‘shish».

Yangi versiyani qo‘yish uchun **Add file → Upload files** orqali yangi `index.html` ni yuklang: eskisi almashadi.

## Bilib qo‘ying

- Natijalar faqat o‘sha brauzerda (localStorage) saqlanadi.
- Duel yurishlari bepul ochiq MQTT serverlari (EMQX, HiveMQ, Mosquitto) orqali uzatiladi va xona kodi bilan shifrlanadi. Bu serverlar vaqti-vaqti bilan ishlamay qolishi mumkin.
- Yurishlarni brauzer ichida ishlaydigan shaxmat dvigateli baholaydi. U kuchli, lekin chuqur pozitsiyalarda adashishi mumkin.
- Yurishlar so‘z bilan aytiladi («ot g1 dan f3 ga»). Xalqaro yozuvga (Nf3) o‘tish: «Natijam» bo‘limidagi sozlamalar.
- Shriftlar: El Messiri va Golos Text (SIL Open Font License).
