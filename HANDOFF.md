# MusicLand — سند تحویل پروژه (HANDOFF)

- **نسخه فعلی:** v51 (`SHELL_VER='51'`) — کامیت `39064a0`
- **تاریخ:** ۲۷ دسامبر ۲۰۲۶
- **ریپو:** https://github.com/amirreza24narooie-max/YesPlayMusic (برنچ توسعه: `arena/73dea27a-yesplaymusic`)
- **APK آماده نصب:** https://github.com/amirreza24narooie-max/YesPlayMusic/releases/download/v1.0.0/MusicLand.apk

> این سند برای این است که یک چت/توسعه‌دهنده‌ی دیگر بدون گشتن در تاریخچه، دقیقاً بداند برنامه چیست، چطور کار می‌کند و قدم بعدی چیست. **مرجع نهایی همیشه خود کد است.**

---

## ۱) برنامه چیست؟

**موزیک‌لند (Music Land)** — اپ موزیک فارسی‌محور: PWA (قابل نصب روی گوشی) + اپ اندروید Capacitor.

مدل کاری پروژه (تصمیم صاحب پروژه):
1. **اسم بهترین آهنگ‌ها** از چارت‌های Spotify / Apple Music و… پیدا می‌شود (نام آهنگ = منبع حقیقت).
2. **فایل کامل** از سایت‌های دانلود (موزیک‌دل، والاموزیک، به‌ملودی و پشتیبان‌هایی مثل یوتیوب/آرشیو) پیدا و به آهنگ وصل می‌شود.
3. آهنگ هرگز نباید فقط ۳۰ ثانیه باشد — زنجیره‌ی کاملِ منبع‌ها قبل از پریویو امتحان می‌شود و بج منبع همیشه صادق است.

## ۲) نقشه فایل‌ها

```
music-land/            ← کل فرانت (یک SPA)
  index.html           ویوها: home/browse/results/countries/country/world/chart/
                       venues/venue/artist/library/fusion/quiz/admin/stats
                       + آیکون‌های SVG داخلی + #yt-holder + پلیر + پنل Now Playing
  app.js               همه منطق برنامه (~۳۴۰۰ خط): پخش، چارت، پلی‌لیست، احراز، UI
  style.css            دیزاین سیستم + همه CSSهای موبایل/Now Playing
  data.js              کاتالوگ: COUNTRIES (۳۰ کشور)، هر کشور ۵ ترک + لیست خواننده‌ها
  sw.js                Service Worker (کش شل با نام نسخه‌ای ml-shell-vNN)
server/
  server.js            بک‌اند صفر-وابستگی Node≥18: API احراز هویت/OTP، سینک کاربر،
                       پروکسی منبع‌ها (/api/src-proxy)، سرو استاتیک با فرار از کش /vNN/
  package.json, Dockerfile, .env.example, README.md
mobile/                پروژه Capacitor 6 اندروید (com.musicland.app، SDK 34/22، webDir=../music-land)
.github/workflows/
  build-apk.yml        روی پوشِ تغییر در music-land/** یا mobile/** → بیلد APK و آپلود روی Release v1.0.0
  pages.yml            دیپلوی GitHub Pages (تا فعال‌سازی دستی Pages در تنظیمات ریپو fail می‌شود — عادی است)
render.yaml, LAUNCH.md, .dockerignore   کیت لانچ/دیپلوی
tests/                 سوئیت‌های jsdom (داخل همین بسته؛ در ریپوی گیت‌هاب نیستند)
```

## ۳) موتور پخش — مهم‌ترین قسمت

جریان `playKey(key, ctx, opts)` در `app.js`:

1. آهنگ جاری و صف ساخته می‌شود؛ اگر پریویو کش‌شده هست فوراً پخش می‌شود، وگرنه `enqueueMedia` → `fetchMedia`.
2. هم‌زمان همه‌ی «شکارچی‌های منبع کامل» اجرا می‌شوند (پایین). هر کدام که زودتر رسید، `mediaCache[key]={preview:<mp3 کامل>, full:true, srcLabel:'...'}` را پر می‌کند و اگر آهنگ جاری باشد (و یوتیوبِ در حال پخشِ واقعی نباشد) با `upgradeToFullIfCurrent` به آن سوییچ می‌کند.
3. واچ‌داگ (`armSourceWatchdog`): اگر تا ۸ ثانیه هیچ صدایی نیامد ریکاوری، تا ۱۵٫۵ ثانیه اسکیپ. یوتیوبِ تأییدنشده بعد از ۴٫۵ ثانیه مرده فرض می‌شود (`state.ytOk`).
4. بج `#p-src` همیشه صادق: `FULL SONG • YOUTUBE|MUSICDEL|VALAMUSIC|BEHMELODY|AUDIUS|ARCHIVE.ORG` فقط وقتی منبع کامل واقعاً در حال پخش است و مدت واقعی ≥۴۵ ثانیه؛ وگرنه `PREVIEW 30s` یا `OFFLINE`.

### شکارچی‌ها (به ترتیبِ فراخوانی در playKey)

| شکارچی | روش | نکته |
|---|---|---|
| YouTube embed | IFrame API + نمای مستقیم (direct facade)؛ `ytResolveList` با ۱۵ اینستنس Invidious و ۳تا Piped، جست‌وجوی ۴ کوئری موازی، ترجیح مدت ≥۴۵s | `kickYT`؛ اگر آماده نشد `parkPendingYT` بعد از ۴s |
| Cobalt tunnel | `POST https://api.cobalt.tools/` با `{url: youtube watch, downloadMode:'audio', audioFormat:'mp3'}`؛ قبول `tunnel\|redirect` | مسیر نجات وقتی googlevideo مستقیم بلاک است |
| Direct audio | `{instance}/latest_version?id={id}&itag=140` چرخشی روی هر ۱۵ اینستنس | `tryDirectAudio` |
| **MusicDel** | `GET musicdel.ir/wp-json/wp/v2/search?search=…&per_page=8` ← `posts/{id}?_fields=acf,featured_media,_embedded` ← `acf.music320\|128\|64` + `acf.sduration` | امتیاز تطبیق عنوان+خواننده ≥۰٫۵ و مدت ≥۴۵s؛ لیبل `MUSICDEL` |
| **ValaMusic** | `GET vmusic.ir/api/search?q=…` ← `tracks.data[].quality320kUrl\|128kUrl\|Flac` (هاست‌های `dl/db/dc.vmusic.ir`) | عمدتاً بی‌کلام؛ کلید `live:vm:<slug>`؛ لیبل `VALAMUSIC` |
| **BeMelody** | `GET behmelody.in/wp-json/wp/v2/posts?search=…&_embed=1` ← regex روی content برای لینک `.mp3` (ترجیحاً `(320)`)، تایتل از روی «دانلود آهنگ X از Y»، مدت از «مدت زمان : m:ss» | سایت از محیط‌های خارجی بلاک است؛ آداپتور best-effort است |
| Audius | جست‌وجوی discoveryprovider، فقط `duration>=60` | آرشیو بی‌کلام/مستقل |
| Archive.org | `advancedsearch.php` + `metadata/{id}` بهترین فایل mp3/ogg/m4a | آخرین سنگر |

`tryMusicDelPlay` / `tryValaPlay` / `tryBehPlay` فقط wrapperهای `trySiteHunter(key, g, searchFn, label)` هستند.

### لایه‌های دسترسی به API سایت‌ها — `srcFetchJSON(url)`
1. `fetch` مستقیم
2. برای مسیرهای `/wp-json/`: **JSONP** با پارامتر `_jsonp=<cb>` و تگ `<script>` (در برابر CORS مصون است — برای APK/WebView حیاتی)
3. پروکسی خود سرور: `/api/src-proxy?u=<url>` (فقط هاست‌های مجاز: musicdel.ir، behmelody.in، vmusic.ir، songsara.net و زیرشاخه‌ها)
4. پروکسی عمومی `api.allorigins.win/raw?url=…`
> در APK (Capacitor origin) لایه ۳ معمولاً 404 می‌شود و بی‌صدا رد می‌شود؛ لایه‌های ۱/۲/۴ کار می‌کنند.

### توابع کلیدیِ ضد-باگ (v51)
- `upgradeToFullIfCurrent(key, force)`: اگر MP3 کاملِ کش‌شده برای آهنگ جاری هست → پخشش کن؛ مگر اینکه یوتیوب واقعاً در حال پخش باشد (`state.ytOk`) و force نباشد. `handleYtError` با force صدا می‌زند (قبل از حلقه‌ی تلاش مجدد یوتیوب).
- `kickYT`: اگر MP3 کامل از قبل در حال پخش است (`srcKind==='fullfile'`)، رسیدن دیرهنگام embed نباید آن را بکشد.
- `fetchMedia` **هرگز** ورودی `full:true` کش را با پریویو overwrite نمی‌کند (باگ مسابقه‌ی v51).
- `warmSiteSources(keys, n)`: پس‌زمینه (۲ worker، dedupe با `siteWarmInflight`، هرگز آهنگ در حال پخش) — در پایان `buildLivePeriods` برای تاپ‌های چارت روز/هفته و در `playKey` برای آهنگ‌های بعدی صف اجرا می‌شود.
- `fetchMedia`: آی‌تونز (limit=6 بهترین ≥0.34) وگرنه Deezer برای کاور+پریویو. پریویوهای اپل/دیزر **واقعاً ۳۰ ثانیه‌اند**؛ کامل نیستند.
- `state.srcKind`: `'yt' | 'yt-audio' | 'cobalt' | 'fullfile' | 'preview' | 'dl'`.
- دانلود آفلاین: Cache API با نام `ml-songs-v1` + متادیتا در `ml_downloads` (توجه: دانلودِ پریویو هم ممکن است ذخیره شود → بج صادقانه‌ی `OFFLINE`).

### کانال‌های کلید آهنگ
- کاتالوگ: `"<countryId>|<title>"`
- زنده (`liveRegistry` در `ml_live_reg`): `live:dz:<id>` دیزر، `live:it:<id>` آی‌تونز، `live:md:<postId>` موزیک‌دل، `live:vm:<slug>` والاموزیک، `live:bm:<postId>` به‌ملودی
- شخصی (در `ml_customs`): `custom:<id>` — از `getByKey` عبور می‌کند و مثل ترک زنده رندر/پخش می‌شود.
- رندر ردیف‌ها: `trackRow` (کاتالوگ)، `liveRow` (زنده)، `customRowHTML` (شخصی) و `keyRowHTML` انتخاب‌گر.

## ۴) چارت‌ها و کاتالوگ

- `data.js`: ۳۰ کشور، ۱۵۰ ترک با شکل `{t,a,al,y,d,p,s:{sp,ap,sc,bc},story}`؛ امتیاز `mlScore = sp*.35+ap*.30+sc*.20+bc*.15`. لیست خواننده‌ها از ترک‌ها مشتق می‌شود.
- چارت زنده (`buildLivePeriods`، کش `ml_live_data2`، TTL=۱۵ دقیقه):
  - **روز:** Apple US تاپ‌۱۰۰ (وزن ۱٫۱۵) + Deezer سراسری (۰٫۹)
  - **هفته:** Apple GB (۰٫۸۵) + US (۰٫۷) + Deezer (۰٫۸)
  - **ماه:** Apple US/GB/DE/FR/JP + ژانرهای Deezer (۰٫۵۵)
  - خروجی `blendCharts` تاپ ۵۰؛ روندها با `computeTrends` در مقایسه با `ml_prev_ranks`.
- ⚠️ **صداقت:** Spotify/SoundCloud/BandCamp API عمومی رایگانِ چارت ندارند. اسم‌ها عملاً از Apple/iTunes RSS + Deezer + کاتالوگ امتیازی می‌آیند. ادعای «داده زنده از هر ۴ پلتفرم» نکن مگر اینکه خودت API واقعی وصل کنی.
- ⚠️ رندررها **هرگز** نباید دیتای چارت fetch کنند (حلقه‌ی فریز v36)؛ فقط پس‌زمینه‌ی warming مجاز است. رفرش چارت حداکثر هر ۶۰ ثانیه در `refreshLive`.

## ۵) فیچرهای کاربر (همه پیاده شده‌اند)

- **ورود اجباری:** گیت `#auth-gate`؛ ثبت‌نام با نام+تماس+رمز (≥۶ کاراکتر)؛ OTP شش‌رقمی گوشی (۱۲۰ ثانیه، ۵ تلاش، کول‌داون ۳۰ ثانیه). روی فرانتِ خالص کد OTP نمایشی است؛ پیامک واقعی نیازمند دیپلوی بک‌اند + `KAVENEGAR_API_KEY` + `NODE_ENV=production` است.
- **ادمین:** موبایل `09104644171` یا ایمیل `amirrezanarooie@gmail.com` + پسورد ادمین (پیش‌فرض `Amirreza24n` — هش در کد؛ با env سرور `ADMIN_PASSWORD` یا کلید لوکال `ml_admin_pass` override می‌شود). پنل ادمین شامل مدیریت کاربرها و کارت «بررسی منبع‌ها» (`runSourceHealth`).
- **مدیریت آهنگ توسط خود کاربر:** حذف از پلی‌لیست (×)، جابه‌جایی ↑↓، بخش «آهنگ‌های من» — افزودن با لینک یوتیوب (آیدی استخراج و کش می‌شود، عنوان/خواننده از اینودِیوس پر می‌شود) یا با اسم+خواننده؛ حذف کامل آهنگ شخصی با سطل زباله.
- **بخش‌های کامل MusicDel/ValaMusic/BeMelody در Browse:** جست‌وجو (هر سه منبع ادغام می‌شود) + دکمه جدیدترین‌های موزیک‌دل؛ نتایج `live:md/vm/bm` هستند، پخش و افزودن به پلی‌لیست/علاقه‌مندی مثل بقیه.
- **Venues (مکان‌ها):** ۳۰ نوع مکان دسته‌بندی‌شده؛ موتور `flavorOf`/`venueRawScore`/`buildVenuePlaylists` — هر مکان لیست متمایز خودش را دارد؛ فیلتر حس‌وحال/زبان/ژانر + «پخش همه»؛ آهنگ جدید خودکار وارد همه جا می‌شود.
- بقیه: رادیو، کوییز، Wrapped، اشتراک، لیریک همگام (`lyrics.ovh`، کش `ml_lyrics_cache`)، کاور جنریتیو، Daily Mix، Mix Lab، Jump back in، تایمر خواب، پخش خودکار مشابه، تم‌ها، آمار کاربر، خروج از حساب (چیپ کاربر).
- بک‌اند: `POST /api/auth/{otp/request,register,login,login/verify,admin/login}`، `GET /api/me`، `GET|POST /api/me/data` (سینک `{favorites,visited,playlists,history,following,xp,plays,listenSec,quizBest}` با دیبانس ۸۰۰ms)، `GET|DELETE /api/admin/users[/:id]`، `GET /api/src-proxy`، `GET /api/health`. پسوردها PBKDF2، OTP هش‌شده، توکن HMAC.
- سرو استاتیک: پاسخ `/` ریدایرکت ۳۰۲ به `/vNN/` با `no-store` و حذف پیشوند `/vNN/` — ترفند فرار از شلِ قدیمی نصب‌شده روی گوشی. هدرها: HTML/SW بدون کش، assetهای `?v=` با `immutable`، ETag/IMS.

## ۶) اجرا و بیلد

```bash
# اجرای کامل (프론트 + API) — Node ≥ 18
cd server
ADMIN_PASSWORD='Amirreza24n' ALLOW_DEV_OTP=1 PORT=8000 node server.js
# → http://localhost:8000   (به /v51/ ریدایرکت می‌شود)

# فقط فرانت (بدون API/پروکسی): هر استاتیک‌سروری روی پوشه music-land
```

APK:
- **خودکار:** پوش روی هر برنچ با تغییر در `music-land/**` یا `mobile/**` → workflow اجرا و `MusicLand.apk` روی Release با تگ `v1.0.0` جایگزین می‌شود (debug-signed).
- **لوکال:** Java 17 + Android SDK 34 لازم است:
  ```bash
  cd mobile && npm install && npx cap sync android
  cd android && ./gradlew assembleDebug   # خروجی: android/app/build/outputs/apk/debug/app-debug.apk
  ```

## ۷) تست‌ها — پوشه `tests/`

۴۲ سوئیت jsdom (`test3.js` … `test51.js`، `testapi.js`، `testprod.js`) که رفتار DOM و منطق را بدون شبکه‌ی واقعی تست می‌کنند.

```bash
cd tests && npm install jsdom   # یا مسیر require را به node_modules خودت اشاره بده
node test51.js                  # خروجی: N passed, 0 failed و exit code
```

نکته‌های مهم برای اجرا:
- ثابت `root` در هر تست مسیر مطلق `/home/user/YesPlayMusic/music-land/` است — برای ماشین خودت اصلاحش کن.
- هر تست `data.js + app.js` را concat و eval می‌کند، `fetch` را stub می‌کند (**ترتیب برنچ‌های stub مهم است**: برنچ عمومی `/api/` باید تقریباً آخر باشد، وگرنه جست‌وجوی یوتیوب می‌میرد)، و در پایان `process.exit(fail?1:0)`.
- jsdom صدای واقعی پخش نمی‌کند؛ این سوئیت‌ها منطق را تأیید می‌کنند، تأیید نهایی همیشه روی گوشی واقعی است.
- هنگام بامپ نسخه، لیترال‌های داخل تست‌ها (`MusicLand vNN`، `?v=NN`، `ml-shell-vNN`) هم باید عوض شوند.

## ۸) چک‌لیست بامپ نسخه — حیاتی، هر ۵ جا با هم

1. `music-land/app.js`: `SHELL_VER='NN'`
2. `music-land/index.html`: ارجاع `?v=NN` (۳ جا)
3. `music-land/sw.js`: نام کش `ml-shell-vNN`
4. `server/server.js`: `SHELL_PATH='/vNN'`
5. فایل‌های تست: لیترال‌های بالا

بعد از بامپ: پروسه‌ی سرورِ در حال اجرا را ری‌استارت کن (وگرنه `/vNN/` قدیمی سرو می‌شود)، با curl روی `/`، `/vNN/app.js` و `/vNN/sw.js` تأیید کن، و `node --check` روی app.js/server.js بگیر.

## ۹) قانون‌های طلایی (از باگ‌های واقعی یاد گرفته شده‌اند)

1. **بج همیشه صادق:** فقط وقتی منبع کامل واقعاً در حال پخش است `FULL SONG • <label>`؛ هرگز پریویو را کامل جا نزن. (گِیت مدت ≥۴۵ ثانیه در رویداد `loadedmetadata` هم هست.)
2. `fetchMedia` هرگز ورودی کامل کش را با پریویو بازنویسی نکند.
3. رندررها دیتای چارت fetch نمی‌کنند؛ warming پس‌زمینه (`warmResolve`/`warmSiteSources`) مجاز است. رفرش چارت کول‌داون ۶۰ثانیه‌ای دارد.
4. ⚠️ **CSS صفحه Now Playing:** هرگز قانون `position` برای `.np-panel` را بدون media-query بعد از بلاک‌های موبایل نگذار — علت ریشه‌ای له‌شدن صفحه در v44 همین بود. نسخه‌ی درست: `@media(min-width:1181px){.np-panel{position:relative}}` + تقویت fixed در ≤1180px.
5. هر دو بایندینگ ناوبری (inline `onclick` و delegated) نگه داشته شوند؛ dedupe در سطح اکشن (`_lastShow`).
6. هر تغییر نسخه = بامپ همزمان SW + همه `?v=`ها (بند ۸).
7. پچ‌ها کوچک و asserted باشند؛ بعد از هر پچ `node --check` و compile‌چک هندلرهای inline (نشتی backslash در regex جاهای بدی می‌سازد).
8. `stop`/pause باید **همه** موتورها را ساکت کند (audio element + یوتیوب) بدون قید «فقط اگر یوتیوب فعال است».

## ۹+) Jamendo و پرچم منبع‌های غیررسمی (v52)

- مسیر سرور `GET /api/jamendo/search?q=&limit=&offset=` — کلید `JAMENDO_CLIENT_ID` فقط از env خوانده می‌شود (در کد/لاگ/پاسخ نیست؛ روی Render یک sync:false در render.yaml دارد). خروجی: `id:"jamendo:<n>"`، title/artist/cover/duration/streamUrl/license و downloadUrl فقط اگر `audiodownload_allowed===true`. هدر `headers.status` جمِندو هم بررسی می‌شود (نه فقط HTTP).
- فرانت: نتایج Jamendo با چیپ Jamendo و لینک مجوز CC در ردیف نمایش داده می‌شوند، مستقیم از streamUrl پخش می‌شوند و وارد مسیر شکار منبع کامل (kickYT/hunters/warming) نمی‌شوند — کلیدها `live:jam:<id>` هستند.
- پرچم `ml_site_sources` (پیش‌فرض **خاموش**): شکارچی‌های MusicDel/ValaMusic/BeMelody، گرم‌کردن پس‌زمینه، بخش «جدیدترین‌ها» و کارت SongSara پشت همین تنظیم‌اند (تاگل در Browse، زیر بخش آهنگ کامل). وقتی خاموش است آهنگ‌های بدون منبع مجاز همان مسیر پریویو ۳۰ثانیه‌ای آی‌تونز/دیزر را می‌گیرند و بج هم صادقانه PREVIEW می‌ماند.
- منابع وردپرسی Musicfa و UpMusic (v53) با همان آداپتور عمومی `wpRawPosts`/`wpItemFromPost` وصل‌اند (کلیدهای `live:mf:` و `live:up:`، لیبل‌های MUSICFA/UPMUSIC) و پشت همان پرچم‌اند. کارت‌های MelodiBox، iromusic و Radio Javan فقط لینک‌اند (پلتفرم‌های اپ‌محور با API عمومیِ قابل‌تأیید ندارند).

## ۱۰) مسائل باز و قدم‌های بعدی پیشنهادی

1. **تأیید روی گوشی واقعی برای v44 تا v51 هنوز از کاربر نیامده.** مخصوصاً: BeMelody روی شبکه‌ی ایران (لایه‌های JSONP/proxy)، و آهنگ‌های خارجی کاتالوگ روی شبکه‌های فیلترشده. ابزار تشخیص داخلی: Admin → «بررسی منبع‌ها» (ردیف‌های MusicDel/ValaMusic/BeMelody از مسیر tiered می‌روند و دسترسی مؤثر اپ را نشان می‌دهند). اگر چیزی برگشت ۳۰ثانیه بود: اسم دقیق آهنگ + متن بج + اسکرین‌شات همین پنل را بگیر.
2. **سانگ‌سرا (songsara.net):** دسترسی خودکار و fetch خارجی را کامل بسته (geo/IP) — فعلاً فقط کارت لینک در Browse است. اگر API عمومی‌اش پیدا شد، آداپتورش را مثل ValaMusic بساز.
3. **دیپلوی واقعی بک‌اند:** `render.yaml` آماده است (روی Render). برای SMS واقعی: `KAVENEGAR_API_KEY` + `NODE_ENV=production` + حتماً `JWT_SECRET` ثابت. بدون این‌ها OTP فقط demo است.
4. **GitHub Pages** را دستی از تنظیمات ریپو فعال کن اگر لینک وب رایگان می‌خواهی (workflow آن الان fail می‌شود و عادی است).
5. اگر کلید API تهیه شد: Spotify Web API می‌تواند نام‌های چارت را کامل‌تر کند (مدل پروژه: نام از اسپاتیفای، صدا از سایت‌های دانلود).
6. برای هر فیچر پخش جدید یک `testNN.js` با همان الگوی stub بنویس و رگرسیون سوئیت‌های قبلی (به‌خصوص test25/test45/test46/test48/test49/test50/test51) را سبز نگه دار.

## ۱۱) کلیدهای localStorage (مرجع سریع)

`ml_session` ورود · `ml_favs` علاقه‌مندی‌ها · `ml_history` · `ml_playlists` · `ml_customs` آهنگ‌های شخصی · `ml_yt_cache` و `ml_yt_alt` کش یوتیوب · `ml_media_v3` کاور/پریویو/منبع کامل هر آهنگ · `ml_live_reg` رجیستری ترک‌های زنده · `ml_live_data2` کش چارت‌ها · `ml_prev_ranks` روندها · `ml_downloads` دانلودهای آفلاین · `ml_lyrics_cache` · `ml_autoplay` · `ml_admin_pass` (override اختیاری پسورد ادمین روی همان دستگاه) · `ml_stats*` آمار پخش.
(مرجع نهایی: توابع `load`/`save`/`persist*` در app.js.)

## ۱۲) هویت‌ها و ثابت‌های مهم

- ادمین: موبایل `09104644171`، ایمیل `amirrezanarooie@gmail.com` (ورود ادمین با **پسورد ادمین** هم لازم است؛ پیش‌فرض `Amirreza24n`، هش در کد).
- پکیج اندروید: `com.musicland.app`
- آدرس‌های دانلود مستقیم نمونه:
  - MusicDel: `https://dl.musicdel.ir/Music/{jy}/{jm}/{Artist} {Title}-musicdel.ir.mp3`
  - ValaMusic: `https://dl.vmusic.ir/{y}/{m}/{Artist} - {Title} ({y})/320k/{Artist} - {Title}.mp3`
  - BeMelody: `https://dl.behmelody.in/{jy}/{monthName}/…/(320).mp3`

---
*نوشته‌شده در دسامبر ۲۰۲۶، روی v51. موفق باشید 🎵*

- v54: سوییچ «منابع سایت‌های دانلود» به منوی کناری (بالای ناوبری، زیر کارت کاربر) هم اضافه شد تا پیدا کردنش راحت باشه؛ هر دو سوییچ (منوی کناری + صفحه مرور) سینک می‌شن. استایل سوییچ واقعی (pill) شد.

- v55: رفع باگ واقعی sw.js — لیست ASSETS روی ?v=53 گیر کرده بود (فقط اسم کش عوض می‌شد). الان ASSETS با نسخه فعلی سینک می‌شه + خودترمیمی هنگام بوت: اگر نسخه ذخیره‌شده با فعلی فرق داشت، کش‌های قدیمی و SW قبلی پاک و صفحه یک‌بار ریلود می‌شه. برای اطمینان روی گوشی: حذف کامل اپ + نصب دوباره.
