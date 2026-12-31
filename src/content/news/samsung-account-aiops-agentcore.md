---
title: Samsung Account عملیات هوش مصنوعی را با AgentCore خودکار می کند
description: سامانه چندعاملی Samsung Account با Amazon Bedrock AgentCore تحلیل رخدادها و بررسی تغییرات را خودکار می کند، اما تغییرات محیط تولید را زیر نظر انسان نگه می دارد.
category: tools
tags:
  - Samsung Account
  - Amazon Bedrock AgentCore
  - AWS
  - عامل های هوش مصنوعی
  - AIOps
pubDate: "2026-12-31T18:47:32.836Z"
importance: 6
keyPoints:
  - سامانه AIOps تیم SRE سرویس Samsung Account بر پایه Amazon Bedrock AgentCore ساخته شده است.
  - عامل ها هشدارهای رخداد را به صورت موازی تحلیل می کنند و یافته ها را در Slack به اشتراک می گذارند.
  - برنامه ریزی و اجرای عملیات به تأیید اپراتور نیاز دارد.
  - عامل بررسی کد، تغییرات زیرساخت را با وضعیت منابع در محیط عملیاتی مقایسه می کند.
coverText: AgentCore
sources:
  - name: AWS Machine Learning
    url: https://aws.amazon.com/blogs/machine-learning/samsung-account-aiops-practical-use-cases-and-expanding-autonomy-with-amazon-bedrock-agentcore
    title: "Samsung Account AIOps: Practical use cases and expanding autonomy with Amazon Bedrock AgentCore | Amazon Web Services"
  - name: AWS Machine Learning
    url: https://aws.amazon.com/blogs/machine-learning/samsung-account-aiops-multiagent-operations-automation-journey-with-amazon-bedrock-agentcore
    title: "Samsung Account AIOps: Multiagent operations automation journey with Amazon Bedrock AgentCore | Amazon Web Services"
originalTitle: "Samsung Account AIOps: Practical use cases and expanding autonomy with Amazon Bedrock AgentCore | Amazon Web Services"
model: gpt-6-luna
---

تیم مهندسی قابلیت اطمینان سایت (SRE) سرویس Samsung Account سامسونگ، سامانه چندعاملی AIOps خود را بر پایه Amazon Bedrock AgentCore به کار گرفته است. این سامانه تحلیل رخدادها، بررسی تغییرات زیرساخت و بخشی از کارهای عملیاتی را پشتیبانی می کند. سیستم از تحلیل صرف به برنامه ریزی و اجرای عملیاتِ تأییدشده رسیده است، اما تغییر در محیط تولید همچنان با کنترل انسانی انجام می شود.

## سامانه چندعاملی Samsung Account

Samsung Account سامانه احراز هویت یکپارچه ای است که حدود ۲٫۱ میلیارد کاربر را به دستگاه ها و خدمات سامسونگ وصل می کند. تیم SRE این سرویس را به صورت شبانه روزی اداره می کند و با زیرساختی شامل چندین منطقه AWS و ریزخدمت های متعدد سروکار دارد. در این ساختار، عامل های تخصصی وظایف مختلف را انجام می دهند و یک Orchestrator درخواست ها را میان آن ها هدایت می کند.

اپراتورها از طریق کنسول وب یا Slack با سامانه کار می کنند. درخواست های هر دو مسیر به Orchestrator می رسند، اما کنسول وب علاوه بر گفت وگو، نماهایی برای مشاهده وضعیت عامل ها، سابقه تحلیل ها و تغییرات منابع دارد. نمای TRACE TRAIL رویدادهای AWS CloudTrail را کنار سابقه استقرار برنامه ها قرار می دهد تا اپراتورها بتوانند تغییرات اخیر سرویس ها و منابع را بررسی کنند.

## تحلیل رخدادها و تغییرات زیرساخت

در یکی از نمونه های عملیاتی، افزایش خطاهای API مربوط به Amazon DynamoDB هشداری را در Slack فعال کرد. سامانه بدون انتظار برای تأیید اپراتور، هشدار را هم زمان به عامل های تحلیل رخداد و پایگاه داده فرستاد. بررسی موازی آن ها نشان داد که مشکل به یک اختلال گذرای DynamoDB مربوط بوده، نه یک سرویس کاربردی خاص؛ یافته هایی که به تیم کمک کرد برای پیگیری سریع تر با AWS تماس بگیرد.

سامانه همچنین در بررسی درخواست های تغییر زیرساخت مبتنی بر Terraform به کار می رود. عامل code-reviewer تغییرات کد را بررسی می کند و وضعیت منابع فعال را هم می سنجد؛ سپس ارزیابی اثر عملیاتی را در درخواست تغییر می نویسد. برای نمونه، در تغییر یک قانون گروه امنیتی، عامل می تواند با بررسی گزارش های ترافیک VPC مشخص کند آیا ترافیک زنده از آن قانون استفاده می کند یا نه. در تغییر پارامترهای Amazon RDS نیز تعداد اتصال های فعلی و اثر احتمالی راه اندازی مجدد را گزارش می کند.

## تأیید انسانی در اجرای عملیات

در بخش BLACKBOARD، درخواست اپراتور به برنامه ای برای انجام کار تبدیل می شود. اپراتور ابتدا برنامه تهیه شده را بررسی و تأیید می کند؛ سپس عامل اجرایی کار را از مسیر کنترل شده پیش می برد و اپراتور نتیجه را نیز تأیید می کند تا کار کامل شود. دستورالعمل های ثبت شده یا Skillها به عامل ها کمک می کنند مراحل کار را مطابق رویه های تأییدشده دنبال کنند.

## چرا این خبر مهم است؟

این نمونه نشان می دهد عامل ها می توانند بخشی از گردآوری شواهد و تحلیل اولیه عملیات پیچیده را بر عهده بگیرند و زمان رسیدن به یک ارزیابی قابل استفاده را کاهش دهند. بااین حال، متن AWS تأکید می کند که مدل های زبانی ممکن است پاسخ نادرست بدهند و یک اقدام اشتباه در محیط تولید پیامد جدی داشته باشد. نگه داشتن تأیید انسانی برای تغییرات پرریسک، راهی است که تیم Samsung Account برای گسترش تدریجی خودکارسازی انتخاب کرده است.
