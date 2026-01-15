# X Handle Checker

A Chrome extension that identifies and highlights X.com (Twitter) accounts associated with known influence networks.

یک افزونه کروم که حساب‌های X.com (توییتر) مرتبط با شبکه‌های نفوذ شناخته شده را شناسایی و برجسته می‌کند.

---

## English

### How It Works

This extension automatically scans X.com pages and identifies accounts that are flagged in public databases of known influence networks. When you visit a profile or see a tweet from a flagged account, a colored badge appears next to their @username:

- **Red badge "Islamic Republic Supporter"** - Accounts associated with Iranian state influence operations
- **Orange badge "MEK"** - Accounts associated with MEK (Mujahedin-e Khalq) networks

The extension fetches the latest data from GitHub and caches it locally for 24 hours.

### Installation

1. Download or clone this repository:
   ```bash
   git clone https://github.com/ArzeshiDigital/x-handle-checker.git
   ```

2. Open Chrome and go to `chrome://extensions/`

3. Enable **Developer mode** (toggle in top-right corner)

4. Click **Load unpacked**

5. Select the `x-handle-checker` folder

6. The extension icon will appear in your toolbar

### Data Source

This extension uses publicly available data from the **Golden Owl OSINT** project:

- Repository: [github.com/goldenowlosint/Islamic-Republic-Influence-Networks](https://github.com/goldenowlosint/Islamic-Republic-Influence-Networks)
- IR-Network data: [IR-Network.json](https://github.com/goldenowlosint/Islamic-Republic-Influence-Networks/blob/main/Data/IR-Network.json)
- MEK data: [MEK.json](https://github.com/goldenowlosint/Islamic-Republic-Influence-Networks/blob/main/Data/MEK.json)

### Privacy

- No user data is collected
- All processing happens locally in your browser
- The extension only fetches handle lists from public GitHub repositories

---

## فارسی

### نحوه کار

این افزونه به صورت خودکار صفحات X.com را اسکن کرده و حساب‌هایی که در پایگاه داده‌های عمومی شبکه‌های نفوذ شناخته شده علامت‌گذاری شده‌اند را شناسایی می‌کند. هنگامی که از پروفایل یک حساب علامت‌گذاری شده بازدید می‌کنید یا توییت آن را می‌بینید، یک نشان رنگی در کنار @نام‌کاربری آن ظاهر می‌شود:

- **نشان قرمز "Islamic Republic Supporter"** - حساب‌های مرتبط با عملیات نفوذ جمهوری اسلامی
- **نشان نارنجی "MEK"** - حساب‌های مرتبط با شبکه‌های سازمان مجاهدین خلق

این افزونه آخرین داده‌ها را از گیت‌هاب دریافت کرده و به مدت ۲۴ ساعت در مرورگر شما ذخیره می‌کند.

### نصب

۱. این مخزن را دانلود یا کلون کنید:
   ```bash
   git clone https://github.com/ArzeshiDigital/x-handle-checker.git
   ```

۲. کروم را باز کنید و به آدرس `chrome://extensions/` بروید

۳. **Developer mode** را فعال کنید (دکمه در گوشه بالا سمت راست)

۴. روی **Load unpacked** کلیک کنید

۵. پوشه `x-handle-checker` را انتخاب کنید

۶. آیکون افزونه در نوار ابزار شما ظاهر می‌شود

### منبع داده

این افزونه از داده‌های عمومی پروژه **Golden Owl OSINT** استفاده می‌کند:

- مخزن: [github.com/goldenowlosint/Islamic-Republic-Influence-Networks](https://github.com/goldenowlosint/Islamic-Republic-Influence-Networks)
- داده‌های شبکه جمهوری اسلامی: [IR-Network.json](https://github.com/goldenowlosint/Islamic-Republic-Influence-Networks/blob/main/Data/IR-Network.json)
- داده‌های مجاهدین خلق: [MEK.json](https://github.com/goldenowlosint/Islamic-Republic-Influence-Networks/blob/main/Data/MEK.json)

### حریم خصوصی

- هیچ اطلاعات کاربری جمع‌آوری نمی‌شود
- تمام پردازش‌ها به صورت محلی در مرورگر شما انجام می‌شود
- افزونه فقط لیست حساب‌ها را از مخازن عمومی گیت‌هاب دریافت می‌کند

---

## License

MIT License

## Disclaimer

This extension is provided for informational purposes only. The accuracy of the flagged accounts depends on the data sources. Users should exercise their own judgment when interpreting the results.

این افزونه فقط برای اهداف اطلاع‌رسانی ارائه شده است. دقت حساب‌های علامت‌گذاری شده به منابع داده بستگی دارد. کاربران باید در تفسیر نتایج از قضاوت شخصی خود استفاده کنند.
# x-handle-checker
