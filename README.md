# Shaxmat ustozi

Shaxmatni noldan kuchli darajagacha o‘rgatadigan o‘yin, to‘liq o‘zbek tilida. O‘yinning o‘zi bitta `index.html` faylda; qolgan fayllar uni telefonga ilova qilib o‘rnatish uchun.

## Nimalar bor

- **Bugungi mashg‘ulot.** Har kuni tayyor tartib: dars, masalalar, partiya va xatolar tahlili (30–40 daqiqa). Vaqt kam kunda 5 ta masala. Raqib darajasi va murabbiy yordami o‘zi moslashadi: 10 partiyadan 7 tasini yutsangiz, daraja oshadi, ketma-ket 3 marta yutqazsangiz, vaqtincha yengillashadi.
- **Zaxira nusxa.** «Natijam» bo‘limida natijani faylga olib, boshqa telefonda tiklash mumkin.
- **Darslar.** 144 ta interaktiv dars: taxta bilan tanishuvdan strategiya, endshpil va 12 ta mashhur partiyagacha.
- **Masalalar.** 1951 ta masala, qiyinligi sizga moslashadi. Xato qilinganlari 1, 3, 7 va 21 kundan keyin takrorlanadi.
- **Mashq pozitsiyalari.** 43 ta pozitsiya: yutuqni oxiriga yetkazish, durangni saqlash, debyutdan keyingi o‘yin.
- **O‘yin va murabbiy.** 10 darajali raqib. Stockfish asosidagi murabbiy har yurishni baholaydi, raqib tahdidini ko‘rsatadi («Xavflar») va pozitsiya rejasini aytadi («Reja»).
- **Do‘st bilan duel.** «O‘yin → Do‘st bilan» bo‘limida xona oching, 6 belgili kodni do‘stingizga ayting yoki yuboring. U shu bo‘limda kodni yozib kiradi. Duel tugagach, murabbiy xatolaringizni ko‘rsatadi.
- **Debyutlar.** Oq va qora uchun 12 ta debyut, izohli va yoddan mashq qilish rejimida.
- **Natijam.** Bosqichlar, mavzular bo‘yicha kuch, aniqlik va takrorlash kerak bo‘lgan darslar.

## O‘ynash

https://habibullayevmurod73-beep.github.io/shaxmat/

Telefonga o‘rnatish: «Natijam → Telefonga o‘rnatish» yoki brauzer menyusidagi «Bosh ekranga qo‘shish».

Yangi versiyani qo‘yish uchun **Add file → Upload files** orqali yangi `index.html` ni yuklang: eskisi almashadi.

## Bilib qo‘ying

- Natijalar faqat o‘sha brauzerda (localStorage) saqlanadi.
- Duel yurishlari bepul ochiq MQTT serverlari (EMQX, HiveMQ, Mosquitto) orqali uzatiladi va xona kodi bilan shifrlanadi. Bu serverlar vaqti-vaqti bilan ishlamay qolishi mumkin.
- Yurishlarni brauzer ichida ishlaydigan Stockfish baholaydi. U birinchi ochilishda yuklanadi (taxminan 2 MB). Yuklanmasa, o‘yinning o‘z dvigateli ishlaydi.
- Yurishlar so‘z bilan aytiladi («ot g1 dan f3 ga»). Xalqaro yozuvga (Nf3) o‘tish: «Natijam» bo‘limidagi sozlamalar.
- Shriftlar: El Messiri va Golos Text (SIL Open Font License).

## Litsenziyalar

- `stockfish-19-lite-single.js` va `.wasm`: Stockfish.js 19, o‘zgartirilmagan, GNU GPL v3 (`STOCKFISH-COPYING.txt`). Manba kodi: https://github.com/nmrugg/stockfish.js va https://github.com/official-stockfish/Stockfish
- Masalalar shu loyiha uchun yaratilgan va Stockfish bilan tekshirilgan.
