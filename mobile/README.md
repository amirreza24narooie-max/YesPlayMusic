# 📱 اپ اندروید موزیک‌لند (APK واقعی)

این پوشه، اپ وب موزیک‌لند (`../music-land`) رو با **Capacitor** به یه اپ اندروید واقعی تبدیل می‌کنه.
پروژه اندروید و آیکون‌ها از قبل آماده‌ست — فقط کافیه APK بسازی.

## پیش‌نیاز (روی کامپیوتر تو)

- **Android Studio** (شامل JDK و Android SDK) — دانلود از developer.android.com
- یا فقط JDK 17 + ابزارهای خط فرمان اندروید

## ساخت APK (۳ قدم)

```bash
cd mobile
npm install
npm run build:debug
```

فایل خروجی:
`android/app/build/outputs/apk/debug/app-debug.apk`

این فایل رو روی گوشی خودت نصب کن و برای بقیه هم بفرست (تلگرام/واتساپ) — روشون نصب می‌شه. 🎉

## نسخه نهایی (برای انتشار)

```bash
npx cap open android   # باز کردن در Android Studio
```

بعد در Android Studio: **Build → Build Bundle(s) / APK(s) → Build APK(s)**
برای گوگل‌پلی: **Build → Build App Bundle(s)** (فایل `.aab`) + امضای دیجیتال (Signing).

## نکته‌های مهم

- داخل APK، اپ **آفلاین** کار می‌کنه (حالت لوکال: حساب‌ها و داده‌ها روی خود گوشی).
- برای اینکه APK به سرور وصل بشه و سینک بین دستگاه‌ها فعال بشه: بعد از انتشار سرور (`server/`)،
  توی `music-land/index.html` قبل از تگ اسکریپت اپ این خط رو اضافه کن و دوباره `npm run sync` بزن:
  ```html
  <script>window.ML_API_BASE='https://your-server.example.com';</script>
  ```
- آیکون‌های اپ از قبل ساخته و توی `android/app/src/main/res/` آماده‌ست. برای عوض‌کردن آیکون: در Android Studio روی `app` راست‌کلیک → New → Image Asset و تصویرت رو انتخاب کن.
- بعد از هر تغییر در `../music-land`، فقط `npm run sync` کافیه تا توی APK اعمال بشه.
