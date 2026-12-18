---
title: Infinity کامپایلر Ignition را برای تراشه های هوش مصنوعی معرفی کرد
description: Infinity ابزار Ignition را معرفی کرده است؛ کامپایلری که به گفته شرکت، مدل های Hugging Face را برای اجرا روی چندین شتاب دهنده آماده و بهینه می کند.
category: tools
tags:
  - Infinity
  - Ignition
  - کامپایلر هوش مصنوعی
  - شتاب دهنده ها
pubDate: "2026-12-18T02:50:55.599Z"
importance: 6
keyPoints:
  - Ignition مدل های Hugging Face را برای اجرا روی ۹ تراشه آماده می کند.
  - Infinity می گوید آماده سازی مدل روی سخت افزار تازه از ماه ها به چند ساعت می رسد.
  - این کامپایلر تا ۱۹۰ مدل را برای AMD MI300X کامپایل کرده است.
  - شرکت از افزایش سرعت اجرای توکن در چند آزمون خبر داده است.
coverText: Infinity
sources:
  - name: SiliconANGLE
    url: https://siliconangle.com/2026/12/17/infinity-announces-ignition-a-universal-model-compiler-for-any-ai-chip
    title: "Infinity announces Ignition: a universal model compiler for any AI chip - SiliconANGLE"
originalTitle: "Infinity announces Ignition: a universal model compiler for any AI chip - SiliconANGLE"
model: gpt-6-luna
---

شرکت Infinity در ۱۷ دسامبر از Ignition رونمایی کرد؛ کامپایلری که به گفته این شرکت، مدل های هوش مصنوعی موجود در Hugging Face را برای اجرا روی انواع شتاب دهنده آماده و بهینه می کند. هدف ابزار، کاهش زمان مهندسی لازم برای پشتیبانی از مدل ها روی تراشه های گوناگون است؛ مسئله ای که می تواند انتخاب سخت افزار را کمتر به اکوسیستم نرم افزاری یک سازنده وابسته کند.

## Ignition چه کاری انجام می دهد؟

Infinity می گوید Ignition می تواند یک مدل را برای تراشه ای تازه در چند ساعت آماده کند؛ فرایندی که به طور معمول ماه ها کار مهندسی می طلبد. این ابزار برای هر تراشه، کامپایلری متناسب با معماری و مشخصات سخت افزاری آن می سازد و کد سطح پایین را تولید، آزمایش و بهینه می کند.

به گفته شرکت، روش Ignition به جای تکیه بر لایه های نرم افزاری سطح بالای سازندگان، مستقیماً کد را برای رابط های عمومی و سطح پایین هر تراشه بهینه می کند. Infinity این رویکرد را راهی برای اجرای مدل ها روی سخت افزارهای متنوع تر می داند.

## تراشه های پشتیبانی شده و نتایج اعلام شده

Infinity می گوید Ignition از ۹ تراشه با معماری های مختلف پشتیبانی می کند: d-Matrix Corsair، Google TPU v6e، AWS Trainium2، NVIDIA Blackwell B300، AMD MI300X، Tenstorrent Blackhole، Axelera Metis، Qualcomm Snapdragon و Kneron KL730. این شرکت اعلام کرده است که آماده سازی NVIDIA Blackwell B300 با Ignition سه ساعت و ۱۲ دقیقه زمان برده است.

بر اساس آمار منتشرشده از سوی Infinity، این کامپایلر ۱۷۴ مدل را برای B300، ۱۹۰ مدل را برای AMD MI300X، ۱۷۳ مدل را برای AWS Trainium2 و ۸۱ مدل را برای Google TPU v6e کامپایل کرده است. شرکت همچنین از افزایش ۳٫۹ برابری سرعت تولید توکن برای Nemotron 3.5 Super VL روی NVIDIA GB300، افزایش ۲۰ برابری برای Qwen 3 روی کارت های D-Matrix Corsair و دوبرابر شدن درخواست های هم زمان روی HP ZGX Fury خبر داده است.

## چرا این خبر مهم است؟

اگر ادعاهای Infinity در عمل محقق شوند، سازندگان سخت افزار می توانند مدل های بیشتری را با زمان و نیروی مهندسی کمتر روی تراشه های خود اجرا کنند. چنین ابزاری همچنین می تواند به شرکت های استفاده کننده از هوش مصنوعی امکان دهد گزینه های بیشتری برای انتخاب شتاب دهنده داشته باشند و رقابت میان سازندگان تراشه را تقویت کند. ارقام عملکرد و سرعتی که شرکت اعلام کرده، نتایج منتشرشده از سوی خود Infinity هستند.
