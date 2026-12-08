---
title: Alibaba مدل Qwen4-35B-A3B را برای اجرای محلی سبک تر عرضه کرد
description: مدل Qwen4-35B-A3B شرکت Alibaba بخشی از پارامترهایش را به RAM یا SSD منتقل می کند تا اجرای محلی آن به حافظه گرافیکی کمتری نیاز داشته باشد.
category: llm
tags:
  - Alibaba
  - Qwen4-35B-A3B
  - مدل های زبانی
  - اجرای محلی
pubDate: "2026-12-08T14:45:59.861Z"
importance: 6
keyPoints:
  - Qwen4-35B-A3B در مجموع ۵۷ میلیارد پارامتر دارد.
  - ۲۰ میلیارد پارامتر به جدول جست وجوی n-gram اختصاص یافته است.
  - جدول n-gram را می توان در RAM یا SSD نگه داشت.
  - در هر مرحله، ۳ میلیارد پارامتر مدل فعال است.
coverText: Alibaba
sources:
  - name: Tom's Hardware
    url: https://tomshardware.com/tech-industry/artificial-intelligence/alibabas-latest-qwen-4-model-lowers-the-barrier-for-local-ai-by-offloading-20-billion-parameters-to-an-ssd-or-ram-n-gram-lookup-table-allows-57-billion-parameter-model-to-fit-on-modest-hardware
    title: Alibaba’s latest Qwen 4 model lowers the barrier for local AI by offloading 20 billion parameters to an SSD or RAM — n-gram lookup table allows 57 billion param
originalTitle: Alibaba’s latest Qwen 4 model lowers the barrier for local AI by offloading 20 billion parameters to an SSD or RAM — n-gram lookup table allows 57 billion parameter model to fit on modest hardware
model: gpt-6-luna
---

Alibaba مدل باز Qwen4-35B-A3B را عرضه کرده است؛ مدلی با ۵۷ میلیارد پارامتر که بخشی از داده هایش را می توان به RAM یا SSD منتقل کرد. این روش مصرف حافظه گرافیکی را کاهش می دهد و اجرای نسخه های کم حجم شده مدل را روی سخت افزارهای ضعیف تر ممکن می کند.

## سازوکار حافظه در Qwen4-35B-A3B

بیش از یک سوم پارامترهای مدل، یعنی ۲۰ میلیارد پارامتر، به جدول جست وجوی n-gram اختصاص دارد. این جدول بردارهای آموخته شده برای توالی های توکن را ذخیره می کند و می تواند به جای حافظه گرافیکی، در حافظه سیستم یا حتی SSD قرار بگیرد.

Qwen4-35B-A3B از معماری ترکیبی متخصصان (MoE) استفاده می کند. در این معماری، مدل برای هر توکن فقط متخصصان موردنیاز را به کار می گیرد و در هر مرحله ۳ میلیارد پارامتر فعال دارد. Alibaba پیش تر نیز در مدل Qwen3.8-Flash-Next از انتقال بخشی از داده ها به حافظه های کندتر استفاده کرده بود.

## چرا این خبر مهم است؟

در مدل های متراکم، همه پارامترها باید هم زمان در حافظه سیستم بارگذاری شوند. مدل های MoE این نیاز را کاهش می دهند و سازوکار انتقال پارامترهای Qwen4-35B-A3B می تواند فشار بر حافظه گرافیکی را کمتر کند. در نتیجه، اجرای محلی نسخه های کم حجم شده این مدل برای کاربرانی با سخت افزار محدودتر دسترس پذیرتر می شود.

در مقایسه، مدل متراکم Qwen 3.8 27B به بارگذاری هم زمان تمام پارامترهایش در حافظه سیستم نیاز دارد؛ تفاوتی که نشان می دهد معماری MoE و انتقال داده به حافظه های دیگر چگونه می توانند اجرای مدل های بزرگ تر را روی سخت افزارهای معمولی آسان تر کنند.
