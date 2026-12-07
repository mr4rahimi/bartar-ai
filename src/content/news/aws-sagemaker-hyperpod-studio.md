---
title: AWS مدیریت آموزش و استقرار مدل ها را در SageMaker Studio یکپارچه کرد
description: AWS ابزارهای ارسال کارهای آموزشی، استقرار مدل و پایش سلامت را به SageMaker Studio آورده است تا تیم ها بتوانند از یک محیط واحد با HyperPod کار کنند.
category: tools
tags:
  - AWS
  - Amazon SageMaker
  - SageMaker HyperPod
  - یادگیری ماشین
pubDate: "2026-12-07T22:51:04.654Z"
importance: 5
keyPoints:
  - ارسال کارهای آموزشی PyTorch و Ray از طریق فرم های SageMaker Studio
  - استقرار مدل ها بدون نوشتن مانیفست Kubernetes یا اجرای kubectl
  - نمایش معیارها، رویدادها و گزارش ها در صفحه جزئیات هر کار
  - مشاهده صف مشترک و تغییر اولویت کارها با HyperPod task governance
coverText: AWS
sources:
  - name: AWS Machine Learning
    url: https://aws.amazon.com/blogs/machine-learning/introducing-training-model-deployment-and-observability-capabilities-for-sagemaker-hyperpod-eks-in-sagemaker-studio
    title: Introducing training, model deployment, and observability capabilities for SageMaker HyperPod EKS in SageMaker Studio | Amazon Web Services
originalTitle: Introducing training, model deployment, and observability capabilities for SageMaker HyperPod EKS in SageMaker Studio | Amazon Web Services
model: gpt-6-luna
---

AWS قابلیت های تازه ای را به Amazon SageMaker Studio افزوده است تا کاربران بتوانند کارهای آموزشی را ارسال کنند، مدل ها را مستقر کنند و وضعیت بارهای کاری را در همان محیط ببینند. این امکانات برای خوشه های Amazon SageMaker HyperPod با ارکستراسیون Amazon EKS در نظر گرفته شده اند و نیاز به جابه جایی میان ابزارهای مختلف یا اجرای برخی فرمان های Kubernetes را کاهش می دهند.

## آموزش و استقرار مدل در SageMaker Studio

کاربران اکنون می توانند کارهای توزیع شده PyTorch و Ray را از طریق فرم های SageMaker Studio روی HyperPod اجرا کنند. فرم ها تنظیماتی مانند فضای نام، منابع محاسباتی، محیط اجرا و فضای ذخیره سازی را پوشش می دهند و هم زمان پیش نمایشی زنده از YAML ارائه می کنند. کاربران می توانند از تنظیمات محاسباتی ذخیره شده استفاده کنند یا مقادیری مانند نوع نمونه، تعداد GPU، پردازنده و حافظه را خودشان تعیین کنند.

برای استقرار مدل نیز Studio فرم جداگانه ای دارد. منابع قابل انتخاب شامل مدل های SageMaker JumpStart، مدل های ثبت شده یا قابل استقرار، مسیرهای Amazon S3 و Amazon FSx می شوند. پس از استقرار، وضعیت سرویس استنتاج در فهرست بارهای کاری نمایش داده می شود و کاربران می توانند آن را مقیاس دهی، متوقف یا حذف کنند.

## پایش و مدیریت صف کارها

صفحه جزئیات هر کار، اطلاعات مربوط به پادها، معیارها، فعالیت ها، تنظیمات و مشخصات بار کاری را کنار هم قرار می دهد. این صفحه معیارهای جمع آوری شده با افزونه HyperPod Observability را نمایش می دهد و رویدادهای Kubernetes و گزارش های CloudWatch را نیز در دسترس می گذارد. به این ترتیب، کاربران می توانند وضعیت بار کاری را بدون رفتن به کنسول های جداگانه Grafana و CloudWatch بررسی کنند.

در خوشه های مشترک، نمای صف HyperPod task governance کارهای آموزشی و استقرارهای در انتظار را نشان می دهد. کاربران دارای مجوز می توانند کلاس اولویت هر کار را از همین نما تغییر دهند؛ این قابلیت با هدف مدیریت تخصیص منابع و اولویت بندی بارهای کاری ارائه شده است.

## چرا این خبر مهم است؟

یکپارچه شدن ارسال کار، استقرار مدل و بررسی خطاها در SageMaker Studio می تواند فرایند کار تیم های یادگیری ماشین را ساده تر کند. کاربران به جای ساخت مانیفست ها یا رفت وآمد میان چند کنسول، بخشی از مدیریت بارهای کاری HyperPod را از یک محیط انجام می دهند. این تغییر به ویژه برای تیم هایی اهمیت دارد که روی خوشه های مشترک کار می کنند و باید وضعیت و اولویت کارهای مختلف را پیگیری کنند.
