---
title: Google مشکل نوشتن بیش ازحد Antigravity روی SSD را برطرف کرد
description: برخی کاربران گزارش دادند Antigravity در پس زمینه حجم زیادی داده روی SSD می نوشت. نسخه های تازه ابزار ظاهراً این رفتار را اصلاح کرده اند.
category: tools
tags:
  - Google
  - Antigravity
  - SSD
  - ابزارهای توسعه
pubDate: "2026-12-15T14:49:39.566Z"
importance: 6
keyPoints:
  - Antigravity با بازنویسی فایل های گزارش، نوشتن های غیرضروری روی SSD ایجاد می کرد.
  - یک گزارش از نوشتن ۲۸۷ گیگابایت داده در حدود سه ساعت ونیم خبر داد.
  - نسخه های Antigravity App 2.40.1 و CLI 1.5.31 ظاهراً مشکل را برطرف کرده اند.
  - این رفتار در ویندوز، لینوکس و macOS گزارش شده است.
coverText: Antigravity
sources:
  - name: Tom's Hardware
    url: https://tomshardware.com/tech-industry/artificial-intelligence/googles-antigravity-ai-tool-patched-after-it-was-caught-writing-287gb-to-an-ssd-in-3-5-hours-ate-20-percent-of-a-drives-lifespan-excessive-writes-and-rewrites-attributed-to-background-task-tracking
    title: Google’s Antigravity AI tool patched after it was caught writing 287GB to an SSD in 3.5 hours, ate 20% of a drive's lifespan — excessive writes and rewrites att
originalTitle: Google’s Antigravity AI tool patched after it was caught writing 287GB to an SSD in 3.5 hours, ate 20% of a drive's lifespan — excessive writes and rewrites attributed to background task tracking
model: gpt-6-luna
---

گزارش هایی از نوشتن و بازنویسی بیش ازحد داده روی SSD توسط ابزار برنامه نویسی هوش مصنوعی Antigravity منتشر شده است. این مشکل در ویندوز، لینوکس و macOS گزارش شده و به شیوه ثبت خروجی کارهای پس زمینه مربوط می شود. به گزارش Tom’s Hardware، به روزرسانی های Antigravity App نسخه 2.40.1 و Antigravity CLI نسخه 1.5.31 ظاهراً این رفتار را اصلاح کرده اند.

## علت نوشتن های زیاد Antigravity

بر اساس گزارش ها، Antigravity هنگام دریافت خروجی تازه از یک کار پس زمینه، فایل های گزارش را از نو می نویسد؛ به جای آنکه اطلاعات جدید را به محتوای موجود اضافه کند. تکرار این کار می تواند در طول اجرای وظایف طولانی، حجم زیادی نوشتن روی حافظه ایجاد کند.

نخستین گزارش این مشکل را کاربری با نام FaridSafi در GitHub منتشر کرد. در آن گزارش آمده بود که Antigravity طی حدود سه ساعت ونیم ۲۸۷ گیگابایت داده روی SSD نوشته است. کاربر دیگری نیز مدعی شد این نوشتن ها ۲۰ درصد از عمر SSD او را مصرف کرده اند.

## نسخه های تازه Antigravity

کاربر دیگری در GitHub، با نام levinhen، تخمین زده است که ابزار ممکن است طی یک وظیفه هشت ساعته حدود ۴۰۰ گیگابایت داده بنویسد. به گفته او، با ادامه اجرای وظیفه، حجم کل نوشتن ها با سرعت فزاینده ای بالا می رود؛ زیرا فایل ها بارها بازنویسی می شوند.

گزارش Tom’s Hardware می گوید این رفتار ظاهراً در نسخه های Antigravity App 2.40.1 و Antigravity CLI 1.5.31 اصلاح شده است. کاربران باید نسخه نصب شده خود را بررسی کنند و در صورت نیاز، ابزار را دستی به روزرسانی کنند.

## چرا این خبر مهم است؟

نوشتن مکرر حجم زیادی از داده می تواند به فرسودگی زودتر حافظه SSD منجر شود؛ بنابراین این مشکل فقط به عملکرد خود ابزار برنامه نویسی محدود نمی شود و ممکن است بر سخت افزار کاربران هم اثر بگذارد. اهمیت به روزرسانی برای کسانی بیشتر است که Antigravity را برای اجرای کارهای پس زمینه طولانی به کار می گیرند.
