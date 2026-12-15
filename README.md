# Судалгааны сэдэв сонголтын портал

Энэ нь GitHub Pages дээр байршуулж болох статик вебийн эхний хувилбар. 64 сэдэв, 8 чиглэл, хайлт, шүүлтүүр, дэлгэрэнгүй цонхтой.

## 1. Google Form үүсгэх
1. https://forms.google.com нээнэ.
2. Blank form сонгоно.
3. Гарчиг: `Төгсөлтийн ажлын судалгааны сэдэв сонгох хүсэлт`
4. `Settings` хэсэгт `Restrict to users in ...` болон `Limit to 1 response` сонголтыг унтраана. Ингэснээр Google-ээр нэвтрэхийг албадахгүй. Байгууллагын Google Workspace бодлого эдгээр тохиргоог хязгаарлаж болзошгүй.
5. Асуултуудыг `docs/google-form-questions.md` файлаас хуулж оруулна.
6. `Responses` -> `Link to Sheets` ашиглан хариултыг Google Sheets-тэй холбоно.
7. `Send` -> холбоосын дүрс -> URL-ийг хуулна.

Анхаарах нь: Имэйл асуултыг `Short answer` хэлбэрээр оруулж, response validation-ийг email болгон тохируулж болно. Google account шаардахгүй, гэхдээ имэйл хаягийг оюутан өөрөө зөв бичих шаардлагатай.

## 2. Веб сайтдаа Form холбоос оруулах
`app.js` файлын эхэнд:
`googleFormUrl: "PASTE_GOOGLE_FORM_URL_HERE"`
гэсэн хэсэгт Google Form-ийн public responder URL-ийг оруулна. Хашилтыг хэвээр үлдээнэ.

## 3. GitHub Pages байршуулалт
1. GitHub-д шинэ repository үүсгэнэ. Жишээ: `research-topic-portal`.
2. Энэ хавтасны бүх файлыг repository-ийн үндсэн түвшинд upload хийнэ.
3. Repository -> Settings -> Pages.
4. Build and deployment: `Deploy from a branch`.
5. Branch: `main`, folder: `/ (root)` -> Save.
6. Хэсэг хугацааны дараа `https://USERNAME.github.io/research-topic-portal/` хаягаар нээгдэнэ.

## 4. Сэдвийн зураг, видео нэмэх
`topics.json` файлд тухайн сэдвийн `image` болон `video` талбар байна. Одоогийн загвар картуудад өнгөт дүрслэлийн placeholder ашиглаж байгаа. Өөрийн зураг нэмэхдээ `assets` хавтсанд зураг байрлуулаад `image` талбарт файлын зам бичнэ. Одоогийн UI-г бодит зураг харуулдаг болгохын тулд `app.js` дахь card template-д `t.image`-ийг ашиглан шинэчилнэ. Видео талбарт YouTube-ийн share URL оруулна.

## 5. Google Sheets загвар
`Research_Topic_Portal_Template.xlsx` файлын `Applications` sheet-ийг Form-ийн хариултын Sheet-тэй шууд орлуулахгүй. Google Form өөрийн response sheet үүсгэнэ. Энэ загварыг тусдаа багшийн хяналт, сэдвийн каталог, тайлангийн загвар болгон Google Drive-д upload хийж ашиглана.
2. GitHub Pages deployment test.
3. Commit changes

## 6. Нууцлал
- Оюутны хариултын Google Sheet-ийг нийтэд share хийхгүй.
- Зөвхөн эрх бүхий багш, зохицуулагч нэвтрэх эрхтэй байна.
- GitHub repository-д оюутны хувийн мэдээлэл байрлуулахгүй.
- Сургуулийн мэдээллийн бодлого болон холбогдох хуульд нийцүүлж мэдээлэл цуглуулна.
