(() => {
  'use strict';

  const I18N = {
    tr: {
      eyebrow: 'JAVA GÜVENLİK ANALİZİ',
      subtitle: 'JAR, ZIP veya CLASS dosyasını bırak. Şüpheli webhook\'ları, ağ çağrılarını, dosya işlemlerini ve tehlikeli Java API\'lerini tarayıcında raporla.',
      heroProof: 'Sunucuya yükleme yok • Statik analiz • Paylaşılabilir rapor',
      apiEyebrow: 'API',
      apiTitle: 'JARANY API',
      apiDesc: 'Statik endpoint üzerinden API bilgisini al, entegrasyon akışını gör. Hesap açma yok.',
      navAnalyzer: 'Analiz',
      navLua: 'Lua',
      navApi: 'API',
      navAbout: 'Hakkımızda',
      aboutEyebrow: 'HAKKIMIZDA',
      aboutTitle: 'Tarayıcıda çalışan, dosyanı yüklemeyen analiz.',
      aboutDesc: 'JARANY; JAR, ZIP, EXE, Lua ve her türlü dosyayı statik olarak inceler. Hiçbir dosya sunucuya gitmez; tüm analiz senin tarayıcında tamamlanır.',
      about1Title: 'Gizlilik önce',
      about1Desc: 'Dosyalar cihazından ayrılmaz; ağa hiçbir içerik gönderilmez.',
      about2Title: 'Statik ve güvenli',
      about2Desc: 'Kod çalıştırılmaz; yalnızca desenler, stringler ve yapılar incelenir.',
      about3Title: 'Tek tıkla rapor',
      about3Desc: 'Bulguları JSON olarak indir, özeti kopyala veya bağlantıyla paylaş.',
      faqEyebrow: 'SSS',
      faqTitle: 'JARANY hakkında sık sorulanlar',
      faq1Q: 'JARANY nedir?',
      faq1A: 'JARANY, tarayıcıda çalışan ücretsiz statik güvenlik analiz aracıdır. JAR, ZIP, EXE, Lua ve diğer dosyaları inceler; şüpheli davranışları raporlar.',
      faq2Q: 'Dosyalarım sunucuya yükleniyor mu?',
      faq2A: 'Hayır. Tüm analiz tarayıcında yerel olarak yapılır; hiçbir dosya veya içerik sunucuya gönderilmez.',
      faq3Q: 'Hangi dosya türleri destekleniyor?',
      faq3A: 'JAR, ZIP, CLASS, EXE, DLL, MSI, BIN, Lua, TXT ve diğerleri. ZIP/JAR içindeki tüm girdiler tek tek taranır.',
      faq4Q: 'Lua deobfuscator kodu çalıştırır mı?',
      faq4A: 'Hayır. Yalnızca string.char, string.reverse, sayı tabloları ve kaçışları statik olarak çözer; kodu asla çalıştırmaz.',
      faq5Q: 'API ve limitler nasıl çalışır?',
      faq5A: 'Statik API endpoint\'i ve istemci tarafı limitler kullanılır. Saatlik tarama, dakikalık API ve dosya boyutu limitleri admin panelinden düzenlenebilir.',
      faq6Q: 'Sonuçlar paylaşılabilir mi?',
      faq6A: 'Evet. Analiz bağlantısını kopyalayabilir, JSON raporu indirebilir veya özeti panoya alabilirsin.',
      suggestEyebrow: 'GERİ BİLDİRİM',
      suggestTitle: 'Önerini gönder',
      suggestDesc: 'Yeni özellik, tasarım veya hata önerini doğrudan bize ilet. Öneriler Discord üzerinden incelenir.',
      suggestLabel: 'Önerin',
      suggestPlaceholder: 'Ne eklememizi istersin?',
      suggestCta: 'Öneri Gönder',
      suggestSend: 'Gönder',
      suggestSending: 'Gönderiliyor...',
      suggestOk: 'Önerin gönderildi. Teşekkürler!',
      suggestErr: 'Öneri gönderilemedi. Tekrar dene.',
      suggestRate: 'Dakikada yalnızca 1 öneri gönderebilirsin. ({s}s)',
      suggestSpam: 'Spam algılandı. Bir süre öneri gönderemezsin.',
      suggestShort: 'Önerin en az 10 karakter olmalı.',
      suggestLong: 'Önerin en fazla 800 karakter olabilir.',
      suggestNote: 'Kişisel veri veya şifre gönderme.',
      sfxOn: 'Sesi aç',
      sfxOff: 'Sesi kapat',
      floodWait: 'Çok hızlı işlem yaptın. Bir saniye bekle.',
      apiCardDesc: 'API bilgisi, limitler ve endpoint listesi döner.',
      apiTest: 'API\'yi Test Et',
      apiOpen: 'JSON Aç',
      apiResponse: 'Örnek Yanıt',
      apiOk: 'API yanıtı alındı.',
      apiErr: 'API okunamadı.',
      ctaAnalyze: 'Analiz Et',
      ctaFeatures: 'Özellikler',
      demoReport: 'Demo Rapor',
      stat1Val: 'Statik', stat1Label: 'Analiz',
      stat2Val: 'Yerel', stat2Label: 'Tarayıcıda Çalışır',
      stat3Val: 'Hızlı', stat3Label: 'Rapor',
      featuresEyebrow: 'NE TESPİT EDER?',
      featuresTitle: 'Yükleme anında davranış görünürlüğü',
      f1Title: 'Ağ Bağlantıları',
      f1Desc: 'URL\'ler, IP adresleri, soket bağlantıları ve HTTP istekleri taranır.',
      f2Title: 'Webhook Tespiti',
      f2Desc: 'Discord, Slack ve genel webhook endpoint\'leri bulunur ve raporlanır.',
      f3Title: 'Dosya İşlemleri',
      f3Desc: 'Dosya okuma, yazma, silme ve geçici dizin kullanımı izleri yakalanır.',
      f4Title: 'Tehlikeli Çağrılar',
      f4Desc: 'Runtime.exec, ProcessBuilder, reflection ve dinamik yükleme tespit edilir.',
      f5Title: 'Lua Deobfuscator',
      f5Desc: 'string.char, string.reverse, sayı tabloları ve kaçışları statik olarak çözer; kodu çalıştırmaz.',
      f6Title: 'EXE / PE Tarama',
      f6Desc: 'MZ/PE başlığı, DLL importları, WinAPI çağrıları ve gömülü URL\'ler tespit edilir.',
      f7Title: 'Her Dosya Türü',
      f7Desc: 'ZIP/JAR içindeki tüm girdiler, .lua, .txt ve diğer dosyalar taranır.',
      f8Title: 'Obfuscation Radar',
      f8Desc: 'Gizlenmiş stringler, şüpheli anahtar kelimeler ve paketleyici izleri işaretlenir.',
      analyzerEyebrow: 'ANALİZ MOTORU',
      analyzerTitle: 'JAR dosyanızı bırakın',
      analyzerDesc: 'Dosya tarayıcınızda yerel olarak analiz edilir. Sunucuya yüklenmez.',
      dropTitle: 'Herhangi bir dosyayı sürükleyip bırakın',
      dropSub: 'JAR, ZIP, EXE, LUA, TXT ve diğerleri • veya tıklayın',
      analyzing: 'Analiz ediliyor...',
      reportEyebrow: 'ANALİZ RAPORU',
      newAnalysis: 'Yeni Analiz',
      shareReport: 'Analizi Paylaş',
      exportJson: 'JSON İndir',
      shareCopied: 'Paylaşım bağlantısı kopyalandı.',
      shareOpened: 'Paylaşım sayfası yeni sekmede açıldı.',
      shareError: 'Paylaşım bağlantısı oluşturulamadı.',
      sharedView: 'Paylaşılan analiz görüntüleniyor.',
      tabOverview: 'Özet',
      tabFiles: 'Dosyalar',
      tabIndicators: 'Göstergeler',
      tabApis: 'API\'ler',
      tabBehavior: 'Davranışlar',
      historyTitle: 'Son Analizler',
      historyClear: 'Temizle',
      historyEmpty: 'Henüz analiz yok.',
      filesTitle: 'Arşiv İçeriği',
      overviewSafe: 'Belirgin bir zararlı gösterge tespit edilmedi. Yine de statik analiz yeterli olmayabilir; dosyayı güvenli ortamda manuel inceleyin.',
      overviewWarn: 'Bazı şüpheli göstergeler bulundu. Bulguları sekmelerde inceleyin.',
      catKeywords: 'Şüpheli Anahtar Kelimeler',
      catPe: 'PE / Yürütülebilir Göstergeleri',
      catWinapi: 'Windows API Çağrıları',
      catExecutable: 'Yürütülebilir Davranışlar',
      luaEyebrow: 'LUA ARAÇLARI',
      luaTitle: 'Lua Deobfuscator',
      luaDesc: 'Lua kodunu statik olarak inceler; yaygın gizleme kalıplarını çözer ve kod çalıştırmaz.',
      luaInputLabel: 'Lua kodu',
      luaAnalyze: 'Analiz Et',
      luaBeautify: 'Biçimlendir',
      luaCopy: 'Deobf Kopyala',
      luaDownload: 'İndir',
      luaDownloaded: 'İndirildi.',
      luaClear: 'Temizle',
      luaOutput: 'Çıktı',
      luaHint: 'statik • çalıştırmaz',
      luaFindings: 'Bulgular',
      luaEmpty: 'Lua kodu yapıştır ve Analiz Et.',
      luaCopied: 'Kopyalandı.',
      luaNoFindings: 'Belirgin gizleme kalıbı yok.',
      devBy: 'developed by',
      riskLow: 'Düşük Risk',
      riskMedium: 'Orta Risk',
      riskHigh: 'Yüksek Risk',
      riskCritical: 'Kritik Risk',
      sumFiles: 'Taranan Dosya',
      sumFindings: 'Toplam Bulgu',
      sumWebhooks: 'Webhook',
      sumNetwork: 'Ağ Göstergesi',
      noFindings: 'Şüpheli bir gösterge bulunamadı. Yine de manuel inceleme önerilir.',
      catWebhooks: 'Webhook Bağlantıları',
      catUrls: 'URL / Uç Noktalar',
      catNetwork: 'Ağ & Soket API\'leri',
      catExec: 'Komut Çalıştırma',
      catFile: 'Dosya Sistemi İşlemleri',
      catReflection: 'Reflection & Dinamik Yükleme',
      catObfuscation: 'Gizleme / Şüpheli Desenler',
      catCrypto: 'Kripto / Kodlama',
      metaFiles: '{files} dosya tarandı · {size} · {ms} ms',
      errInvalid: 'Dosya okunamadı veya desteklenmeyen format.',
      errBig: 'Dosya çok büyük (maks. 500 MB).',
      scanLimit: 'Saatlik tarama limitine ulaşıldı.',
      copySummary: 'Özeti Kopyala',
      copied: 'Kopyalandı.',
      limitInfo: 'Bu saat kalan tarama: {n}',
      limitNone: 'Saatlik tarama limiti doldu.',
      apiLimit: 'API limitine ulaşıldı.',
    },
    en: {
      eyebrow: 'JAVA SECURITY ANALYSIS',
      subtitle: 'Drop a JAR, ZIP, or CLASS file. Spot suspicious webhooks, network calls, file ops, and risky Java APIs — right in your browser.',
      heroProof: 'No upload • Static analysis • Shareable report',
      apiEyebrow: 'API',
      apiTitle: 'JARANY API',
      apiDesc: 'Get API info from a static endpoint and see the integration flow. No account required.',
      navAnalyzer: 'Analyzer',
      navLua: 'Lua',
      navApi: 'API',
      navAbout: 'About',
      aboutEyebrow: 'ABOUT',
      aboutTitle: 'Analysis that runs in your browser, not on your file.',
      aboutDesc: 'JARANY statically inspects JAR, ZIP, EXE, Lua and any other file. Nothing is uploaded; every scan completes locally in your browser.',
      about1Title: 'Privacy first',
      about1Desc: 'Files never leave your device; no content is sent over the network.',
      about2Title: 'Static and safe',
      about2Desc: 'Code is never executed; only patterns, strings and structures are inspected.',
      about3Title: 'One-click report',
      about3Desc: 'Download findings as JSON, copy the summary, or share a link.',
      faqEyebrow: 'FAQ',
      faqTitle: 'Frequently asked about JARANY',
      faq1Q: 'What is JARANY?',
      faq1A: 'JARANY is a free static security analyzer that runs in your browser. It inspects JAR, ZIP, EXE, Lua and other files and reports suspicious behavior.',
      faq2Q: 'Are my files uploaded?',
      faq2A: 'No. Every scan runs locally in your browser; no file or content is sent to a server.',
      faq3Q: 'Which file types are supported?',
      faq3A: 'JAR, ZIP, CLASS, EXE, DLL, MSI, BIN, Lua, TXT and more. Every ZIP/JAR entry is scanned individually.',
      faq4Q: 'Does the Lua deobfuscator run code?',
      faq4A: 'No. It only statically decodes string.char, string.reverse, numeric tables and escapes; it never executes code.',
      faq5Q: 'How do the API and limits work?',
      faq5A: 'A static API endpoint and client-side limits are used. Hourly scans, per-minute API calls and file size limits are editable in the admin panel.',
      faq6Q: 'Can I share results?',
      faq6A: 'Yes. Copy the analysis link, download a JSON report, or copy the summary to your clipboard.',
      suggestEyebrow: 'FEEDBACK',
      suggestTitle: 'Send a suggestion',
      suggestDesc: 'Share a feature, design or bug suggestion directly with us. Suggestions are reviewed on Discord.',
      suggestLabel: 'Your suggestion',
      suggestPlaceholder: 'What should we add?',
      suggestCta: 'Send a suggestion',
      suggestSend: 'Send',
      suggestSending: 'Sending...',
      suggestOk: 'Suggestion sent. Thank you!',
      suggestErr: 'Could not send. Please try again.',
      suggestRate: 'You can send only 1 suggestion per minute. ({s}s)',
      suggestSpam: 'Spam detected. You cannot send suggestions for a while.',
      suggestShort: 'Suggestion must be at least 10 characters.',
      suggestLong: 'Suggestion can be at most 800 characters.',
      suggestNote: 'Do not send personal data or passwords.',
      sfxOn: 'Enable sound',
      sfxOff: 'Mute sound',
      floodWait: 'Too fast. Wait a second.',
      apiCardDesc: 'Returns API info, limits, and endpoint list.',
      apiTest: 'Test API',
      apiOpen: 'Open JSON',
      apiResponse: 'Sample Response',
      apiOk: 'API response received.',
      apiErr: 'Could not read API.',
      ctaAnalyze: 'Analyze',
      ctaFeatures: 'Features',
      demoReport: 'Demo Report',
      stat1Val: 'Static', stat1Label: 'Analysis',
      stat2Val: 'Local', stat2Label: 'Runs in Browser',
      stat3Val: 'Fast', stat3Label: 'Report',
      featuresEyebrow: 'WHAT IT DETECTS',
      featuresTitle: 'Behavior visibility at load time',
      f1Title: 'Network Connections',
      f1Desc: 'URLs, IP addresses, socket connections, and HTTP requests are scanned.',
      f2Title: 'Webhook Detection',
      f2Desc: 'Discord, Slack, and generic webhook endpoints are found and reported.',
      f3Title: 'File Operations',
      f3Desc: 'Traces of file read, write, delete, and temp directory usage are caught.',
      f4Title: 'Dangerous Calls',
      f4Desc: 'Runtime.exec, ProcessBuilder, reflection, and dynamic loading are detected.',
      f5Title: 'Lua Deobfuscator',
      f5Desc: 'Statically decodes string.char, string.reverse, numeric tables and escapes; never runs code.',
      f6Title: 'EXE / PE Scanning',
      f6Desc: 'MZ/PE headers, DLL imports, WinAPI calls and embedded URLs are detected.',
      f7Title: 'Any File Type',
      f7Desc: 'Every ZIP/JAR entry, .lua, .txt and other files are scanned.',
      f8Title: 'Obfuscation Radar',
      f8Desc: 'Hidden strings, suspicious keywords and packer traces are flagged.',
      analyzerEyebrow: 'ANALYSIS ENGINE',
      analyzerTitle: 'Drop your JAR file',
      analyzerDesc: 'The file is analyzed locally in your browser. It is not uploaded to a server.',
      dropTitle: 'Drag and drop any file',
      dropSub: 'JAR, ZIP, EXE, LUA, TXT and more • or click to select',
      analyzing: 'Analyzing...',
      reportEyebrow: 'ANALYSIS REPORT',
      newAnalysis: 'New Analysis',
      shareReport: 'Share Analysis',
      exportJson: 'Download JSON',
      shareCopied: 'Share link copied to clipboard.',
      shareOpened: 'Share page opened in a new tab.',
      shareError: 'Could not create share link.',
      sharedView: 'Viewing a shared analysis.',
      tabOverview: 'Overview',
      tabFiles: 'Files',
      tabIndicators: 'Indicators',
      tabApis: 'APIs',
      tabBehavior: 'Behavior',
      historyTitle: 'Recent Analyses',
      historyClear: 'Clear',
      historyEmpty: 'No analyses yet.',
      filesTitle: 'Archive Contents',
      overviewSafe: 'No obvious malicious indicators were detected. Static analysis may not be sufficient; review the file manually in a safe environment.',
      overviewWarn: 'Some suspicious indicators were found. Review the findings in the tabs.',
      catKeywords: 'Suspicious Keywords',
      catPe: 'PE / Executable Indicators',
      catWinapi: 'Windows API Calls',
      catExecutable: 'Executable Behavior',
      luaEyebrow: 'LUA TOOLS',
      luaTitle: 'Lua Deobfuscator',
      luaDesc: 'Statically inspects Lua code, decodes common obfuscation patterns, and never executes it.',
      luaInputLabel: 'Lua code',
      luaAnalyze: 'Analyze',
      luaBeautify: 'Beautify',
      luaCopy: 'Copy deobf',
      luaDownload: 'Download',
      luaDownloaded: 'Downloaded.',
      luaClear: 'Clear',
      luaOutput: 'Output',
      luaHint: 'static • never executes',
      luaFindings: 'Findings',
      luaEmpty: 'Paste Lua code and press Analyze.',
      luaCopied: 'Copied.',
      luaNoFindings: 'No obvious obfuscation pattern.',
      devBy: 'developed by',
      riskLow: 'Low Risk',
      riskMedium: 'Medium Risk',
      riskHigh: 'High Risk',
      riskCritical: 'Critical Risk',
      sumFiles: 'Files Scanned',
      sumFindings: 'Total Findings',
      sumWebhooks: 'Webhooks',
      sumNetwork: 'Network Indicators',
      noFindings: 'No suspicious indicators were found. Manual review is still recommended.',
      catWebhooks: 'Webhook Connections',
      catUrls: 'URLs / Endpoints',
      catNetwork: 'Network & Socket APIs',
      catExec: 'Command Execution',
      catFile: 'File System Operations',
      catReflection: 'Reflection & Dynamic Loading',
      catObfuscation: 'Obfuscation / Suspicious Patterns',
      catCrypto: 'Crypto / Encoding',
      metaFiles: '{files} files scanned · {size} · {ms} ms',
      errInvalid: 'File could not be read or format is unsupported.',
      errBig: 'File is too large (max 500 MB).',
      scanLimit: 'Hourly scan limit reached.',
      copySummary: 'Copy Summary',
      copied: 'Copied.',
      limitInfo: 'Scans left this hour: {n}',
      limitNone: 'Hourly scan limit reached.',
      apiLimit: 'API rate limit reached.',
    },
    ru: {
      eyebrow: 'АНАЛИЗ БЕЗОПАСНОСТИ JAVA',
      subtitle: 'Перетащите JAR, ZIP или CLASS. Найдите подозрительные вебхуки, сетевые вызовы, файловые операции и рискованные Java API прямо в браузере.',
      heroProof: 'Без загрузки на сервер • Статический анализ • Отчёт можно поделиться',
      apiEyebrow: 'API',
      apiTitle: 'JARANY API',
      apiDesc: 'Получите информацию API через статический endpoint и посмотрите поток интеграции. Без регистрации.',
      navAnalyzer: 'Анализ',
      navLua: 'Lua',
      navApi: 'API',
      navAbout: 'О проекте',
      aboutEyebrow: 'О ПРОЕКТЕ',
      aboutTitle: 'Анализ в браузере, без загрузки файла.',
      aboutDesc: 'JARANY статически проверяет JAR, ZIP, EXE, Lua и любые другие файлы. Ничего не загружается на сервер; всё выполняется локально в браузере.',
      about1Title: 'Приватность',
      about1Desc: 'Файлы не покидают устройство; никакие данные не отправляются в сеть.',
      about2Title: 'Статически и безопасно',
      about2Desc: 'Код не выполняется; проверяются только шаблоны, строки и структуры.',
      about3Title: 'Отчёт в один клик',
      about3Desc: 'Скачайте находки в JSON, скопируйте сводку или поделитесь ссылкой.',
      faqEyebrow: 'ВОПРОСЫ',
      faqTitle: 'Частые вопросы о JARANY',
      faq1Q: 'Что такое JARANY?',
      faq1A: 'JARANY — бесплатный статический анализатор безопасности, работающий в браузере. Проверяет JAR, ZIP, EXE, Lua и другие файлы и сообщает о подозрительном поведении.',
      faq2Q: 'Файлы загружаются на сервер?',
      faq2A: 'Нет. Всё выполняется локально в браузере; ни файлы, ни содержимое не отправляются на сервер.',
      faq3Q: 'Какие типы файлов поддерживаются?',
      faq3A: 'JAR, ZIP, CLASS, EXE, DLL, MSI, BIN, Lua, TXT и другие. Каждая запись ZIP/JAR проверяется отдельно.',
      faq4Q: 'Lua-деобфускатор выполняет код?',
      faq4A: 'Нет. Он только статически раскрывает string.char, string.reverse, числовые таблицы и escape-последовательности; код никогда не выполняется.',
      faq5Q: 'Как работают API и лимиты?',
      faq5A: 'Используются статический API-endpoint и клиентские лимиты. Часовые сканирования, запросы API в минуту и размер файла настраиваются в админ-панели.',
      faq6Q: 'Можно делиться результатами?',
      faq6A: 'Да. Скопируйте ссылку на анализ, скачайте JSON-отчёт или скопируйте сводку в буфер обмена.',
      suggestEyebrow: 'ОБРАТНАЯ СВЯЗЬ',
      suggestTitle: 'Отправить предложение',
      suggestDesc: 'Поделитесь идеей функции, дизайна или сообщите об ошибке. Предложения рассматриваются в Discord.',
      suggestLabel: 'Ваше предложение',
      suggestPlaceholder: 'Что добавить?',
      suggestCta: 'Отправить предложение',
      suggestSend: 'Отправить',
      suggestSending: 'Отправка...',
      suggestOk: 'Предложение отправлено. Спасибо!',
      suggestErr: 'Не удалось отправить. Попробуйте снова.',
      suggestRate: 'Можно отправить только 1 предложение в минуту. ({s}с)',
      suggestSpam: 'Обнаружен спам. Отправка временно заблокирована.',
      suggestShort: 'Предложение должно быть не короче 10 символов.',
      suggestLong: 'Предложение может быть не длиннее 800 символов.',
      suggestNote: 'Не отправляйте личные данные или пароли.',
      sfxOn: 'Включить звук',
      sfxOff: 'Выключить звук',
      floodWait: 'Слишком быстро. Подождите секунду.',
      apiCardDesc: 'Возвращает информацию API, лимиты и список endpoint.',
      apiTest: 'Тест API',
      apiOpen: 'Открыть JSON',
      apiResponse: 'Пример ответа',
      apiOk: 'Ответ API получен.',
      apiErr: 'Не удалось прочитать API.',
      ctaAnalyze: 'Анализировать',
      ctaFeatures: 'Возможности',
      demoReport: 'Демо отчёт',
      stat1Val: 'Статический', stat1Label: 'Анализ',
      stat2Val: 'Локально', stat2Label: 'Работает в браузере',
      stat3Val: 'Быстрый', stat3Label: 'Отчёт',
      featuresEyebrow: 'ЧТО ОБНАРУЖИВАЕТ',
      featuresTitle: 'Видимость поведения при загрузке',
      f1Title: 'Сетевые подключения',
      f1Desc: 'Сканируются URL-адреса, IP-адреса, сокет-соединения и HTTP-запросы.',
      f2Title: 'Обнаружение вебхуков',
      f2Desc: 'Находятся и отображаются endpoint\'ы Discord, Slack и других вебхуков.',
      f3Title: 'Файловые операции',
      f3Desc: 'Фиксируются следы чтения, записи, удаления файлов и использования временных папок.',
      f4Title: 'Опасные вызовы',
      f4Desc: 'Обнаруживаются Runtime.exec, ProcessBuilder, reflection и динамическая загрузка.',
      f5Title: 'Lua Deobfuscator',
      f5Desc: 'Статически раскрывает string.char, string.reverse, числовые таблицы и escape-последовательности; код не выполняется.',
      f6Title: 'Сканирование EXE / PE',
      f6Desc: 'Определяются MZ/PE-заголовки, импорты DLL, вызовы WinAPI и встроенные URL.',
      f7Title: 'Любой тип файлов',
      f7Desc: 'Сканируются все записи ZIP/JAR, файлы .lua, .txt и другие.',
      f8Title: 'Радар обфускации',
      f8Desc: 'Отмечаются скрытые строки, подозрительные ключевые слова и следы упаковщиков.',
      analyzerEyebrow: 'ДВИЖОК АНАЛИЗА',
      analyzerTitle: 'Перетащите ваш JAR-файл',
      analyzerDesc: 'Файл анализируется локально в вашем браузере. Он не загружается на сервер.',
      dropTitle: 'Перетащите любой файл',
      dropSub: 'JAR, ZIP, EXE, LUA, TXT и другие • или нажмите',
      analyzing: 'Анализ...',
      reportEyebrow: 'ОТЧЁТ АНАЛИЗА',
      newAnalysis: 'Новый анализ',
      shareReport: 'Поделиться анализом',
      exportJson: 'Скачать JSON',
      shareCopied: 'Ссылка для обмена скопирована.',
      shareOpened: 'Страница отчёта открыта в новой вкладке.',
      shareError: 'Не удалось создать ссылку для обмена.',
      sharedView: 'Просмотр общего отчёта.',
      tabOverview: 'Обзор',
      tabFiles: 'Файлы',
      tabIndicators: 'Индикаторы',
      tabApis: 'API',
      tabBehavior: 'Поведение',
      historyTitle: 'Недавние анализы',
      historyClear: 'Очистить',
      historyEmpty: 'Анализов пока нет.',
      filesTitle: 'Содержимое архива',
      overviewSafe: 'Явных вредоносных индикаторов не обнаружено. Статического анализа может быть недостаточно; проверьте файл вручную в безопасной среде.',
      overviewWarn: 'Обнаружены подозрительные индикаторы. Проверьте находки во вкладках.',
      catKeywords: 'Подозрительные ключевые слова',
      catPe: 'PE / Индикаторы исполняемых файлов',
      catWinapi: 'Вызовы Windows API',
      catExecutable: 'Поведение исполняемых файлов',
      luaEyebrow: 'ИНСТРУМЕНТЫ LUA',
      luaTitle: 'Lua Deobfuscator',
      luaDesc: 'Статически анализирует Lua-код, раскрывает типовые приёмы обфускации и не выполняет его.',
      luaInputLabel: 'Lua-код',
      luaAnalyze: 'Анализировать',
      luaBeautify: 'Форматировать',
      luaCopy: 'Копировать деобф.',
      luaDownload: 'Скачать',
      luaDownloaded: 'Файл скачан.',
      luaClear: 'Очистить',
      luaOutput: 'Вывод',
      luaHint: 'статически • без выполнения',
      luaFindings: 'Находки',
      luaEmpty: 'Вставьте Lua-код и нажмите Анализировать.',
      luaCopied: 'Скопировано.',
      luaNoFindings: 'Явных приёмов обфускации нет.',
      devBy: 'developed by',
      riskLow: 'Низкий риск',
      riskMedium: 'Средний риск',
      riskHigh: 'Высокий риск',
      riskCritical: 'Критический риск',
      sumFiles: 'Файлов проверено',
      sumFindings: 'Всего находок',
      sumWebhooks: 'Вебхуки',
      sumNetwork: 'Сетевые индикаторы',
      noFindings: 'Подозрительных индикаторов не найдено. Ручная проверка всё равно рекомендуется.',
      catWebhooks: 'Вебхук-подключения',
      catUrls: 'URL / Endpoints',
      catNetwork: 'Сеть и сокет API',
      catExec: 'Выполнение команд',
      catFile: 'Операции с файловой системой',
      catReflection: 'Reflection и динамическая загрузка',
      catObfuscation: 'Обфускация / подозрительные паттерны',
      catCrypto: 'Крипто / кодирование',
      metaFiles: '{files} файлов проверено · {size} · {ms} мс',
      errInvalid: 'Не удалось прочитать файл или формат не поддерживается.',
      errBig: 'Файл слишком большой (макс. 500 МБ).',
      scanLimit: 'Достигнут часовой лимит сканирования.',
      copySummary: 'Копировать сводку',
      copied: 'Скопировано.',
      limitInfo: 'Осталось сканирований в час: {n}',
      limitNone: 'Часовой лимит сканирования исчерпан.',
      apiLimit: 'Достигнут лимит API.',
    }
  };

  const state = { lang: 'tr', busy: false };
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  function t(key, vars) {
    let str = (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
    if (vars) for (const [k, v] of Object.entries(vars)) str = str.replaceAll('{' + k + '}', String(v));
    return str;
  }

  function applyI18n() {
    $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-placeholder]').forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
    document.documentElement.lang = state.lang;
  }

  function positionLangIndicator(animate = true) {
    const wrap = $('.lang-switch');
    const active = $('.lang-btn.active', wrap);
    const indicator = $('.lang-indicator', wrap);
    if (!active || !indicator) return;
    const wr = wrap.getBoundingClientRect();
    const ar = active.getBoundingClientRect();
    if (!animate) indicator.style.transition = 'none';
    indicator.style.width = ar.width + 'px';
    indicator.style.transform = `translateX(${ar.left - wr.left - 4}px)`;
    if (!animate) {
      indicator.offsetHeight; // reflow
      indicator.style.transition = '';
    }
  }

  function setLang(lang) {
    if (!I18N[lang] || lang === state.lang) return;
    const root = document.body;
    root.classList.add('i18n-switching');
    $$('[data-i18n]').forEach(el => el.classList.add('i18n-out'));
    setTimeout(() => {
      state.lang = lang;
      $$('.lang-btn').forEach(btn => {
        const on = btn.dataset.lang === lang;
        btn.classList.toggle('active', on);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      applyI18n();
      if (window.__sfxSync) window.__sfxSync();
      $$('[data-i18n]').forEach(el => {
        el.classList.remove('i18n-out');
        el.classList.add('i18n-in');
        el.addEventListener('animationend', () => el.classList.remove('i18n-in'), { once: true });
      });
      positionLangIndicator(true);
      root.classList.remove('i18n-switching');
      // Update dynamic report if present
      if (window.__lastReport) renderReport(window.__lastReport);
    }, 180);
  }

  // --- Analysis patterns ---
  const PATTERNS = {
    webhooks: {
      severity: 'critical',
      items: [
        { label: 'Discord Webhook', re: /https?:\/\/(?:ptb\.|canary\.)?discord(?:app)?\.com\/api\/webhooks\/[0-9]+\/[A-Za-z0-9_\-]+/gi },
        { label: 'Slack Webhook', re: /https?:\/\/hooks\.slack\.com\/services\/[A-Za-z0-9\/]+/gi },
        { label: 'Telegram Bot API', re: /https?:\/\/api\.telegram\.org\/bot[0-9]+:[A-Za-z0-9_\-]+\/[A-Za-z0-9_]+/gi },
        { label: 'Generic Webhook', re: /https?:\/\/[^\s"'<>]+\/webhook[^\s"'<>]*/gi },
      ]
    },
    urls: {
      severity: 'medium',
      items: [
        { label: 'URL', re: /https?:\/\/[a-zA-Z0-9\-._~:\/?#\[\]@!$&'()*+,;=%]+/gi }
      ]
    },
    network: {
      severity: 'high',
      items: [
        { label: 'java.net.Socket', re: /java\/net\/Socket|java\.net\.Socket/g },
        { label: 'java.net.URL / HttpURLConnection', re: /java\/net\/HttpURLConnection|java\/net\/URLConnection|openConnection/g },
        { label: 'Apache HttpClient', re: /org\/apache\/http\/client|HttpClient|CloseableHttpClient/g },
        { label: 'OkHttp', re: /okhttp3\/|OkHttpClient/g },
        { label: 'InetAddress / DNS', re: /java\/net\/InetAddress|getByName|getHostAddress/g },
        { label: 'ServerSocket', re: /java\/net\/ServerSocket|ServerSocket/g },
        { label: 'DatagramSocket / UDP', re: /java\/net\/DatagramSocket|DatagramPacket/g },
      ]
    },
    exec: {
      severity: 'critical',
      items: [
        { label: 'Runtime.exec', re: /Runtime\.getRuntime\(\)\.exec|java\/lang\/Runtime|\.exec\s*\(/g },
        { label: 'ProcessBuilder', re: /ProcessBuilder|java\/lang\/ProcessBuilder/g },
        { label: 'ScriptEngine / eval', re: /ScriptEngineManager|ScriptEngine|\.eval\s*\(/g },
        { label: 'JNI / Native', re: /System\.loadLibrary|System\.load\s*\(|native\s+\w+\s*\(/g },
      ]
    },
    file: {
      severity: 'medium',
      items: [
        { label: 'File write/delete', re: /FileOutputStream|Files\.write|FileWriter|\.delete\s*\(|deleteOnExit/g },
        { label: 'File read', re: /FileInputStream|Files\.read|FileReader|BufferedReader/g },
        { label: 'Temp directory', re: /java\.io\.tmpdir|getTempDirectory|createTempFile|createTempDirectory/g },
        { label: 'User home / sensitive paths', re: /user\.home|AppData|\.minecraft|\.ssh|\/etc\/passwd/g },
      ]
    },
    reflection: {
      severity: 'high',
      items: [
        { label: 'Reflection', re: /java\/lang\/reflect\/|Class\.forName|\.getDeclaredMethod|\.getDeclaredField|setAccessible/g },
        { label: 'ClassLoader / dynamic load', re: /URLClassLoader|ClassLoader|defineClass|loadClass/g },
        { label: 'Unsafe / Instrumentation', re: /sun\/misc\/Unsafe|java\.lang\.instrument|Instrumentation/g },
      ]
    },
    obfuscation: {
      severity: 'medium',
      items: [
        { label: 'Base64 decode', re: /Base64\.getDecoder|Base64\.decode|DatatypeConverter\.parseBase64Binary/g },
        { label: 'Hex/byte array blobs', re: /(?:\\x[0-9a-fA-F]{2}){8,}|new\s+byte\s*\[\s*\]\s*\{/g },
        { label: 'Encrypted class/resource load', re: /Cipher\.getInstance|AES\/|DES\/|decrypt|Decryption/g },
        { label: 'JAR-in-JAR / hidden payload', re: /JarInputStream|JarFile|\.jar!\/|BOOT-INF\/classes/g },
      ]
    },
    crypto: {
      severity: 'low',
      items: [
        { label: 'Crypto API', re: /javax\/crypto\/|MessageDigest|SecretKeySpec|KeyGenerator/g },
        { label: 'Encoding', re: /URLEncoder|URLDecoder|Base64/g },
      ]
    },
    winapi: {
      severity: 'high',
      items: [
        { label: 'Process injection API', re: /CreateRemoteThread|VirtualAllocEx|WriteProcessMemory|NtUnmapViewOfSection|QueueUserAPC/gi },
        { label: 'Process / memory access', re: /OpenProcess|VirtualProtect|ReadProcessMemory|VirtualAlloc/gi },
        { label: 'Shell execution', re: /ShellExecute(?:A|W|Ex)?|WinExec|CreateProcess(?:A|W)?|system\s*\(/gi },
        { label: 'Command / LOLBin', re: /powershell(?:\.exe)?\s+(?:-enc|-e|-command)|cmd(?:\.exe)?\s+\/c|wscript|cscript|mshta|bitsadmin|certutil\s+-decode|schtasks/gi },
        { label: 'Download / network API', re: /URLDownloadToFile|InternetOpen|InternetReadFile|WinHttp|WinInet|WSAStartup/gi },
        { label: 'Persistence / registry', re: /RegSetValue|RegCreateKey|CurrentVersion\\Run|HKEY_(?:LOCAL_MACHINE|CURRENT_USER)|Startup/gi },
        { label: 'Input capture', re: /GetAsyncKeyState|SetWindowsHookEx|keybd_event|mouse_event|GetKeyState/gi },
        { label: 'Anti-debug / evasion', re: /IsDebuggerPresent|CheckRemoteDebuggerPresent|NtQueryInformationProcess|OutputDebugString/gi },
        { label: 'Dynamic loading', re: /LoadLibrary(?:A|W|Ex)?|GetProcAddress|LdrLoadDll/gi },
      ]
    },
    pe: {
      severity: 'medium',
      items: [
        { label: 'PE marker', re: /This program cannot be run in DOS mode/gi },
        { label: 'Packed / protector', re: /UPX0|UPX1|UPX!|\.themida|\.vmp0|\.aspack|\.petite/gi },
        { label: 'Common DLL import', re: /kernel32\.dll|user32\.dll|advapi32\.dll|wininet\.dll|ws2_32\.dll|ntdll\.dll|mscoree\.dll/gi },
        { label: '.NET assembly', re: /mscoree\.dll|\.NET Framework|System\.Runtime|mscorlib/gi },
      ]
    },
    executable: {
      severity: 'high',
      items: [
        { label: 'Executable command string', re: /(?:powershell|cmd|wscript|cscript|mshta|rundll32|regsvr32|bitsadmin|certutil|schtasks|reg\s+add)\b/gi },
        { label: 'Suspicious path', re: /AppData\\Roaming|AppData\\Local\\Temp|ProgramData|Startup|\\Temp\\/gi },
        { label: 'Crypto / ransom hint', re: /bitcoin|wallet|ransom|encrypt|decrypt|AES|RSA/gi },
      ]
    },
    keywords: {
      severity: 'high',
      items: [
        { label: 'Suspicious keyword', re: /\b(killaura|kill[\s_-]?aura|aimbot|auto[\s_-]?clicker|autoclick|reach|flyhack|scaffold|xray|x-ray|forcefield|bhop|speedhack|nofall|antiknockback|velocity|cheststealer|autototem)\b/gi },
      ]
    }
  };

  const SEVERITY_RANK = { info: 0, low: 1, medium: 2, high: 3, critical: 4 };

  function formatBytes(bytes) {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  }

  function decodeBytes(uint8) {
    // Try UTF-8, fallback to latin1 for class binaries
    try {
      const td = new TextDecoder('utf-8', { fatal: false });
      return td.decode(uint8);
    } catch (_) {
      let s = '';
      for (let i = 0; i < uint8.length; i++) s += String.fromCharCode(uint8[i]);
      return s;
    }
  }

  function extractStrings(text) {
    // Pull printable runs from binary-ish content; helps with .class files
    const runs = text.match(/[\x20-\x7E\t]{4,}/g);
    return runs ? runs.join('\n') : text;
  }

  function extractWideStrings(u8) {
    const out = [];
    let cur = '';
    for (let i = 0; i + 1 < u8.length; i += 2) {
      const code = u8[i] | (u8[i + 1] << 8);
      if (code >= 0x20 && code <= 0x7E) cur += String.fromCharCode(code);
      else { if (cur.length >= 4) out.push(cur); cur = ''; }
    }
    if (cur.length >= 4) out.push(cur);
    return out.join('\n');
  }

  function scanText(text, source, findings) {
    const seen = findings.__seen;
    for (const [cat, def] of Object.entries(PATTERNS)) {
      for (const item of def.items) {
        item.re.lastIndex = 0;
        let m;
        while ((m = item.re.exec(text)) !== null) {
          let val = m[0];
          if (val.length > 240) val = val.slice(0, 240) + '…';
          const key = cat + '|' + item.label + '|' + val;
          if (seen.has(key)) continue;
          seen.add(key);
          findings[cat].push({ label: item.label, value: val, source, severity: def.severity });
          if (m.index === item.re.lastIndex) item.re.lastIndex++;
        }
      }
    }
  }

  async function analyzeFile(file) {
    const t0 = performance.now();
    const findings = { webhooks: [], urls: [], network: [], exec: [], file: [], reflection: [], obfuscation: [], crypto: [], winapi: [], pe: [], executable: [], keywords: [], __seen: new Set() };
    let fileCount = 0;
    const fileEntries = [];

    const buf = await file.arrayBuffer();
    const u8 = new Uint8Array(buf);
    const name = file.name.toLowerCase();

    const processEntry = (entryName, data) => {
      fileCount++;
      const scanData = data.length > 8 * 1024 * 1024 ? data.subarray(0, 8 * 1024 * 1024) : data;
      const text = decodeBytes(scanData);
      const isPE = scanData.length > 64 && scanData[0] === 0x4D && scanData[1] === 0x5A;
      const strings = extractStrings(text) + (isPE ? '\n' + extractWideStrings(scanData) : '');
      scanText(strings, entryName, findings);
      if (isPE) {
        const key = 'pe|PE executable|' + entryName;
        if (!findings.__seen.has(key)) {
          findings.__seen.add(key);
          findings.pe.push({ label: 'PE executable', value: 'MZ/PE header detected', source: entryName, severity: 'high' });
        }
      }
    };

    async function scanArchive(buffer, prefix = '', depth = 0) {
      if (typeof JSZip === 'undefined') throw new Error('JSZip not available');
      const zip = await JSZip.loadAsync(buffer);
      const entriesArr = Object.values(zip.files);
      for (const entry of entriesArr) {
        const fullName = prefix ? (prefix + '/' + entry.name) : entry.name;
        if (fileEntries.length < 2000) fileEntries.push({ name: fullName, size: entry._data ? entry._data.uncompressedSize : 0, dir: !!entry.dir });
        if (entry.dir) continue;
        const lower = entry.name.toLowerCase();
        const usize = entry._data ? entry._data.uncompressedSize : 0;
        try {
          const data = await entry.async('uint8array');
          processEntry(fullName, data);
          if (depth < 2 && (lower.endsWith('.jar') || lower.endsWith('.zip'))) {
            await scanArchive(data, fullName, depth + 1);
          }
        } catch (_) { /* skip unreadable entry */ }
      }
    }

    if (name.endsWith('.jar') || name.endsWith('.zip')) {
      await scanArchive(buf);
    } else {
      fileEntries.push({ name: file.name, size: file.size, dir: false });
      processEntry(file.name, u8);
    }

    // Deduplicate URLs that are already webhooks
    const webhookVals = new Set(findings.webhooks.map(f => f.value));
    findings.urls = findings.urls.filter(f => !webhookVals.has(f.value));

    // Cap per category
    for (const k of Object.keys(findings)) {
      if (k === '__seen') continue;
      if (findings[k].length > 60) findings[k] = findings[k].slice(0, 60);
    }

    const total = Object.entries(findings).filter(([k]) => k !== '__seen').reduce((n, [, arr]) => n + arr.length, 0);
    const netCount = findings.webhooks.length + findings.urls.length + findings.network.length;
    let risk = 'low';
    const score = findings.webhooks.length * 10 + findings.exec.length * 8 + findings.network.length * 2 + findings.reflection.length * 3 + findings.obfuscation.length * 2 + findings.file.length * 1 + findings.urls.length * 1 + findings.keywords.length * 4 + findings.winapi.length * 5 + findings.executable.length * 4 + findings.pe.length * 2;
    if (score >= 30 || findings.webhooks.length > 0 && findings.exec.length > 0) risk = 'critical';
    else if (score >= 18 || findings.webhooks.length > 0 || findings.exec.length > 0) risk = 'high';
    else if (score >= 6) risk = 'medium';

    const ms = Math.max(1, Math.round(performance.now() - t0));
    delete findings.__seen;
    return { fileName: file.name, size: file.size, fileCount, total, netCount, webhookCount: findings.webhooks.length, risk, ms, findings, fileEntries };
  }

  function riskLabel(risk) {
    const map = { low: t('riskLow'), medium: t('riskMedium'), high: t('riskHigh'), critical: t('riskCritical') };
    return map[risk] || risk;
  }

  function renderFindingGroups(container, cats, report) {
    const groups = cats.filter(c => (report.findings[c.key] || []).length > 0);
    if (groups.length === 0) {
      container.innerHTML = `<div class="finding-empty">${escapeHtml(t('noFindings'))}</div>`;
      return;
    }
    container.innerHTML = groups.map((c, idx) => {
      const items = report.findings[c.key];
      const sev = items[0] ? items[0].severity : 'info';
      const rows = items.map(it => `
        <li>
          <span>${escapeHtml(it.value)}</span>
          <span class="src">${escapeHtml(it.label)} · ${escapeHtml(it.source)}</span>
        </li>`).join('');
      return `
        <div class="finding-group ${idx === 0 ? 'open' : ''}" data-cat="${c.key}">
          <button class="finding-head" type="button" aria-expanded="${idx === 0 ? 'true' : 'false'}">
            <div class="finding-head-left">
              <span class="finding-dot ${sev}"></span>
              <span class="finding-title">${escapeHtml(c.label)}</span>
              <span class="finding-count">${items.length}</span>
            </div>
            <svg class="finding-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
          </button>
          <div class="finding-body"><ul class="finding-list">${rows}</ul></div>
        </div>`;
    }).join('');
    $$('.finding-head', container).forEach(btn => {
      btn.addEventListener('click', () => {
        const group = btn.closest('.finding-group');
        const open = group.classList.toggle('open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });
  }

  function switchReportTab(tab) {
    $$('.rtab').forEach(b => {
      const on = b.dataset.tab === tab;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    ['overview','files','indicators','apis','behavior'].forEach(k => {
      const el = document.getElementById('tab-' + k);
      if (el) el.classList.toggle('hidden', k !== tab);
    });
  }

  function renderReport(report) {
    window.__lastReport = report;
    const reportEl = $('#report');
    $('#reportName').textContent = report.fileName;
    $('#reportMeta').textContent = t('metaFiles', { files: report.fileCount, size: formatBytes(report.size), ms: report.ms });
    const ext = (report.fileName.split('.').pop() || '').toLowerCase();
    const logo = $('#fileLogo');
    const javaSvg = `<svg viewBox="0 0 64 64" width="34" height="34" aria-hidden="true"><path fill="#e76f00" d="M20.7 47.6s-2 1.2 1.4 1.6c4.1.5 6.2.4 10.7-.4 0 0 1.2.8 2.9 1.4-10.1 4.3-22.9-.2-15-2.6zm-1.2-5.6s-2.2 1.7 1.2 2c4.4.4 7.9.5 13.9-.7 0 0 .8.8 2.1 1.3-12.3 3.6-26 .3-17.2-2.6z"/><path fill="#e76f00" d="M29.5 32.4c2.5 2.9-.7 5.5-.7 5.5s6.4-3.3 3.5-7.4c-2.8-3.9-4.9-5.8 6.6-12.5 0 0-18 4.5-9.4 14.4z"/><path fill="#e76f00" d="M42.4 51.8s1.5 1.2-1.6 2.2c-5.9 1.8-24.6 2.3-29.8.1-1.9-.8 1.6-1.9 2.7-2.1 1.1-.2 1.8-.2 1.8-.2-2.1-1.5-13.4 2.9-5.8 4.1 20.9 3.4 38.1-1.5 32.7-4.1zM21.6 36s-9.5 2.3-3.4 3.1c2.6.3 7.8.3 12.6-.1 3.9-.3 7.9-1 7.9-1s-1.4.6-2.4 1.3c-9.7 2.5-28.4 1.4-23-1.2 4.6-2.2 8.3-2 8.3-2zm16.2 9.1c9.8-5.1 5.3-10 2.1-9.3-.8.2-1.1.3-1.1.3s.3-.5.8-.7c6.2-2.2 11 6.5-2 9.9 0 0 .2-.1.2-.2z"/><path fill="#5382a1" d="M32.3 4s5.4 5.4-5.1 13.7c-8.4 6.7-1.9 10.5 0 14.8-4.9-4.4-8.5-8.3-6.1-12 3.5-5.4 13.3-8 11.2-16.5z"/><path fill="#5382a1" d="M22.5 58.1c9.4.6 23.9-.3 24.2-4.8 0 0-.7 1.7-7.8 3-8 1.5-17.9 1.3-23.8.4 0 0 1.2 1 7.4 1.4z"/></svg>`;
    if (logo) {
      const isJava = ext === 'jar' || ext === 'java' || ext === 'class';
      const isExe = ext === 'exe' || ext === 'dll' || ext === 'msi' || ext === 'bin';
      const exeSvg = `<svg viewBox="0 0 64 64" width="34" height="34" aria-hidden="true"><rect x="10" y="14" width="44" height="36" rx="6" fill="none" stroke="#7dd3fc" stroke-width="4"/><path d="M10 24h44M22 32h6M22 40h6M36 32h6M36 40h6" stroke="#7dd3fc" stroke-width="3" stroke-linecap="round"/></svg>`;
      logo.innerHTML = isJava ? javaSvg : isExe ? exeSvg : (ext === 'zip' ? 'ZIP' : 'FILE');
      logo.className = 'file-logo ' + (isJava ? 'java' : isExe ? 'exe' : '');
      logo.style.background = isJava ? 'rgba(255,255,255,0.04)' : isExe ? 'rgba(125,211,252,0.07)' : '';
      logo.style.borderColor = isJava ? 'rgba(231,111,0,0.35)' : isExe ? 'rgba(125,211,252,0.35)' : '';
    }

    const riskEl = $('#riskBadge');
    riskEl.textContent = riskLabel(report.risk);
    riskEl.className = 'risk-badge risk-' + report.risk;

    const summaryCards = [
      { label: t('sumFiles'), value: report.fileCount, cls: '' },
      { label: t('sumFindings'), value: report.total, cls: report.total > 0 ? 'warn' : '' },
      { label: t('sumWebhooks'), value: report.webhookCount, cls: report.webhookCount > 0 ? 'danger' : '' },
      { label: t('sumNetwork'), value: report.netCount, cls: report.netCount > 0 ? 'info' : '' },
    ];
    $('#summaryGrid').innerHTML = summaryCards.map(c => `
      <div class="summary-card ${c.cls}">
        <div class="summary-value">${c.value}</div>
        <div class="summary-label">${escapeHtml(c.label)}</div>
      </div>
    `).join('');

    $('#overviewNote').innerHTML = report.total > 0
      ? `<strong>${escapeHtml(riskLabel(report.risk))}:</strong> ${escapeHtml(t('overviewWarn'))}`
      : `<strong>${escapeHtml(t('riskLow'))}:</strong> ${escapeHtml(t('overviewSafe'))}`;

    const indicatorCats = [
      { key: 'webhooks', label: t('catWebhooks') },
      { key: 'urls', label: t('catUrls') },
      { key: 'keywords', label: t('catKeywords') },
      { key: 'pe', label: t('catPe') },
      { key: 'obfuscation', label: t('catObfuscation') },
    ];
    const apiCats = [
      { key: 'network', label: t('catNetwork') },
      { key: 'winapi', label: t('catWinapi') },
      { key: 'exec', label: t('catExec') },
      { key: 'reflection', label: t('catReflection') },
      { key: 'crypto', label: t('catCrypto') },
    ];
    const behaviorCats = [
      { key: 'file', label: t('catFile') },
      { key: 'executable', label: t('catExecutable') },
      { key: 'exec', label: t('catExec') },
      { key: 'network', label: t('catNetwork') },
      { key: 'reflection', label: t('catReflection') },
    ];

    renderFindingGroups($('#findings-indicators'), indicatorCats, report);
    renderFindingGroups($('#findings-apis'), apiCats, report);
    renderFindingGroups($('#findings-behavior'), behaviorCats, report);

    const entries = report.fileEntries || [];
    $('#filesCount').textContent = entries.length ? `${entries.length}` : '';
    $('#fileList').innerHTML = entries.length ? entries.slice(0, 2000).map(e => {
      const n = e.name || '';
      const lower = n.toLowerCase();
      const isJava = lower.endsWith('.jar') || lower.endsWith('.class') || lower.endsWith('.java');
      const isDir = !!e.dir;
      const javaIcon = `<svg class="java-icon" viewBox="0 0 64 64" width="22" height="22" aria-hidden="true"><path fill="#e76f00" d="M20.7 47.6s-2 1.2 1.4 1.6c4.1.5 6.2.4 10.7-.4 0 0 1.2.8 2.9 1.4-10.1 4.3-22.9-.2-15-2.6zm-1.2-5.6s-2.2 1.7 1.2 2c4.4.4 7.9.5 13.9-.7 0 0 .8.8 2.1 1.3-12.3 3.6-26 .3-17.2-2.6z"/><path fill="#e76f00" d="M29.5 32.4c2.5 2.9-.7 5.5-.7 5.5s6.4-3.3 3.5-7.4c-2.8-3.9-4.9-5.8 6.6-12.5 0 0-18 4.5-9.4 14.4z"/><path fill="#e76f00" d="M42.4 51.8s1.5 1.2-1.6 2.2c-5.9 1.8-24.6 2.3-29.8.1-1.9-.8 1.6-1.9 2.7-2.1 1.1-.2 1.8-.2 1.8-.2-2.1-1.5-13.4 2.9-5.8 4.1 20.9 3.4 38.1-1.5 32.7-4.1zM21.6 36s-9.5 2.3-3.4 3.1c2.6.3 7.8.3 12.6-.1 3.9-.3 7.9-1 7.9-1s-1.4.6-2.4 1.3c-9.7 2.5-28.4 1.4-23-1.2 4.6-2.2 8.3-2 8.3-2zm16.2 9.1c9.8-5.1 5.3-10 2.1-9.3-.8.2-1.1.3-1.1.3s.3-.5.8-.7c6.2-2.2 11 6.5-2 9.9 0 0 .2-.1.2-.2z"/><path fill="#5382a1" d="M32.3 4s5.4 5.4-5.1 13.7c-8.4 6.7-1.9 10.5 0 14.8-4.9-4.4-8.5-8.3-6.1-12 3.5-5.4 13.3-8 11.2-16.5z"/><path fill="#5382a1" d="M22.5 58.1c9.4.6 23.9-.3 24.2-4.8 0 0-.7 1.7-7.8 3-8 1.5-17.9 1.3-23.8.4 0 0 1.2 1 7.4 1.4z"/></svg>`;
      const icon = isDir ? '📁' : isJava ? javaIcon : '📄';
      return `<li class="file-item ${isDir ? 'is-dir' : ''}"><span class="file-icon">${icon}</span><span class="file-name">${escapeHtml(n)}</span><span class="file-size">${isDir ? '' : escapeHtml(formatBytes(e.size||0))}</span></li>`;
    }).join('') : `<li class="file-item"><span class="file-name" style="color:var(--dim)">${escapeHtml(t('noFindings'))}</span></li>`;

    switchReportTab('overview');
    reportEl.classList.remove('hidden');
    reportEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function xorb(bytes, key) {
    const k = new TextEncoder().encode(key);
    const out = new Uint8Array(bytes.length);
    for (let i = 0; i < bytes.length; i++) out[i] = bytes[i] ^ k[i % k.length];
    return out;
  }

  function toB64Url(bytes) {
    let bin = '';
    bytes.forEach(b => bin += String.fromCharCode(b));
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
  }

  function fromB64Url(str) {
    const b64 = str.replace(/-/g, '+').replace(/_/g, '/');
    const pad = b64.length % 4 ? '='.repeat(4 - (b64.length % 4)) : '';
    const bin = atob(b64 + pad);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }

  async function compressBytes(bytes) {
    if (typeof CompressionStream === 'undefined') return { bytes, compressed: false };
    const cs = new CompressionStream('deflate-raw');
    const writer = cs.writable.getWriter();
    writer.write(bytes);
    writer.close();
    const out = await new Response(cs.readable).arrayBuffer();
    return { bytes: new Uint8Array(out), compressed: true };
  }

  async function decompressBytes(bytes, compressed) {
    if (!compressed) return bytes;
    if (typeof DecompressionStream === 'undefined') throw new Error('no decompress');
    const ds = new DecompressionStream('deflate-raw');
    const writer = ds.writable.getWriter();
    writer.write(bytes);
    writer.close();
    const out = await new Response(ds.readable).arrayBuffer();
    return new Uint8Array(out);
  }

  async function encodeShare(report) {
    const compact = {
      v: 3,
      fileName: report.fileName,
      size: report.size,
      fileCount: report.fileCount,
      total: report.total,
      netCount: report.netCount,
      webhookCount: report.webhookCount,
      risk: report.risk,
      ms: report.ms,
      entries: (report.fileEntries || []).slice(0, 80).map(e => ({ n: e.name, s: e.size || 0, d: e.dir ? 1 : 0 })),
      findings: {}
    };
    for (const [k, arr] of Object.entries(report.findings || {})) {
      compact.findings[k] = (arr || []).slice(0, 15).map(it => ({ l: it.label, v: it.value, s: it.source, sv: it.severity }));
    }
    const json = JSON.stringify(compact);
    const raw = new TextEncoder().encode(json);
    const { bytes, compressed } = await compressBytes(raw);
    const payload = new Uint8Array(bytes.length + 1);
    payload[0] = compressed ? 1 : 0;
    payload.set(bytes, 1);
    const enc = xorb(payload, 'JARANY-SYVEX');
    return toB64Url(enc);
  }

  async function decodeShare(str, obfuscated = true) {
    const bytes = fromB64Url(str);
    const raw = obfuscated ? xorb(bytes, 'JARANY-SYVEX') : bytes;
    let c;
    // Try v3 (flag byte + compressed/raw)
    try {
      const flag = raw[0];
      if (flag === 0 || flag === 1) {
        const body = raw.slice(1);
        const jsonBytes = await decompressBytes(body, flag === 1);
        c = JSON.parse(new TextDecoder().decode(jsonBytes));
      }
    } catch (_) { c = null; }
    if (!c || (c.v !== 1 && c.v !== 2 && c.v !== 3)) {
      c = JSON.parse(new TextDecoder().decode(raw));
    }
    if (!c || (c.v !== 1 && c.v !== 2 && c.v !== 3)) throw new Error('bad share');
    const findings = {};
    for (const [k, arr] of Object.entries(c.findings || {})) {
      findings[k] = (arr || []).map(it => ({ label: it.l || it.label, value: it.v || it.value, source: it.s || it.source, severity: it.sv || it.severity }));
    }
    return {
      fileName: c.fileName || 'shared',
      size: c.size || 0,
      fileCount: c.fileCount || 0,
      total: c.total || 0,
      netCount: c.netCount || 0,
      webhookCount: c.webhookCount || 0,
      risk: c.risk || 'low',
      ms: c.ms || 0,
      fileEntries: (c.entries || []).map(e => ({ name: e.n || e.name, size: e.s || e.size || 0, dir: !!(e.d || e.dir) })),
      findings
    };
  }

  function randomId(len = 10) {
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
    let out = '';
    const rnd = crypto.getRandomValues(new Uint8Array(len));
    for (let i = 0; i < len; i++) out += chars[rnd[i] % chars.length];
    return out;
  }

  const HISTORY_KEY = 'jarany_history_v1';
  const LIMITS_KEY = 'jarany_admin_limits_v1';
  const USAGE_KEY = 'jarany_usage_v1';
  const DEFAULT_LIMITS = { scanPerHour: 20, apiPerMinute: 60, maxFileMb: 500, maxShareKb: 512 };
  function loadLimits() {
    try { return Object.assign({}, DEFAULT_LIMITS, JSON.parse(localStorage.getItem(LIMITS_KEY) || '{}')); } catch (_) { return { ...DEFAULT_LIMITS }; }
  }
  function loadUsage() {
    try { return JSON.parse(localStorage.getItem(USAGE_KEY) || '{}'); } catch (_) { return {}; }
  }
  function saveUsage(u) { try { localStorage.setItem(USAGE_KEY, JSON.stringify(u)); } catch (_) {} }
  function checkScanLimit(fileSize) {
    const l = loadLimits();
    const maxBytes = l.maxFileMb * 1024 * 1024;
    if (fileSize > maxBytes) return { ok: false, reason: 'size', maxMb: l.maxFileMb };
    const now = Date.now();
    const u = loadUsage();
    if (!u.scanHourStart || now - u.scanHourStart > 3600000) { u.scanHourStart = now; u.scanCountHour = 0; }
    if ((u.scanCountHour || 0) >= l.scanPerHour) return { ok: false, reason: 'rate', limit: l.scanPerHour };
    u.scanCountHour = (u.scanCountHour || 0) + 1;
    saveUsage(u);
    return { ok: true };
  }
  function checkApiLimit() {
    const l = loadLimits();
    const now = Date.now();
    const u = loadUsage();
    if (!u.apiMinuteStart || now - u.apiMinuteStart > 60000) { u.apiMinuteStart = now; u.apiCountMinute = 0; }
    if ((u.apiCountMinute || 0) >= l.apiPerMinute) return { ok: false, limit: l.apiPerMinute };
    u.apiCountMinute = (u.apiCountMinute || 0) + 1;
    saveUsage(u);
    return { ok: true };
  }
  function renderLimitBadge() {
    const el = document.getElementById('limitBadge');
    if (!el) return;
    const l = loadLimits();
    const u = loadUsage();
    const now = Date.now();
    const reset = !u.scanHourStart || now - u.scanHourStart > 3600000;
    const used = reset ? 0 : (u.scanCountHour || 0);
    const left = Math.max(0, l.scanPerHour - used);
    el.classList.toggle('warn', left === 0);
    const info = (t('limitInfo') || 'Scans left this hour: {n}').replace('{n}', '');
    el.innerHTML = left > 0
      ? `${escapeHtml(info)} <strong>${left}</strong>`
      : escapeHtml(t('limitNone') || 'Scan limit reached');
  }

  function loadHistory() {
    try { return JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]'); } catch (_) { return []; }
  }
  function saveHistory(list) {
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, 12))); } catch (_) {}
  }
  function renderHistory() {
    const list = loadHistory();
    const el = document.getElementById('historyList');
    if (!el) return;
    if (!list.length) { el.innerHTML = `<div class="history-empty">${escapeHtml(t('historyEmpty'))}</div>`; return; }
    el.innerHTML = list.slice(0, 8).map(e => {
      const r = e.report || {};
      const when = new Date(e.at || Date.now()).toLocaleString(state.lang === 'tr' ? 'tr-TR' : state.lang === 'ru' ? 'ru-RU' : 'en-US', { hour12: false });
      return `<button class="history-item" type="button" data-hid="${escapeHtml(e.id)}">
        <span class="history-main"><span class="history-name">${escapeHtml(r.fileName || '-')}</span><span class="history-meta">${escapeHtml(when)} · ${escapeHtml(riskLabel(r.risk||'low'))}</span></span>
        <span class="history-risk risk-${escapeHtml(r.risk||'low')}">${escapeHtml(String(r.total||0))}</span>
      </button>`;
    }).join('');
    $$('.history-item', el).forEach(btn => btn.addEventListener('click', () => {
      const id = btn.dataset.hid;
      const entry = loadHistory().find(x => x.id === id);
      if (entry && entry.report) { renderReport(entry.report); window.__lastReport = entry.report; $('#shareNote').classList.add('hidden'); }
    }));
  }

  function saveReportToHistory(report) {
    const list = loadHistory();
    const id = report.__hid || randomId(8);
    report.__hid = id;
    const entry = { id, at: Date.now(), report: { ...report, fileEntries: (report.fileEntries||[]).slice(0,120) } };
    const idx = list.findIndex(x => x.id === id);
    if (idx >= 0) list[idx] = entry; else list.unshift(entry);
    saveHistory(list);
    renderHistory();
    return id;
  }

  async function buildShareUrl(report) {
    saveReportToHistory(report);
    const data = await encodeShare(report);
    const url = new URL(window.location.href);
    url.hash = randomId(8) + '.' + data;
    return url.toString();
  }

  async function shareReport() {
    const report = window.__lastReport;
    if (!report) return;
    try {
      const url = await buildShareUrl(report);
      try { await navigator.clipboard.writeText(url); } catch (_) {}
      window.open(url, '_blank', 'noopener');
    } catch (err) {
      console.error(err);
      alert(t('shareError'));
    }
  }

  async function loadSharedReport() {
    const hash = (window.location.hash || '').replace(/^#/, '');
    if (!hash) return false;
    const h = hash.match(/(?:^|[?&])h=([a-z0-9]+)/i);
    if (h) {
      const list = loadHistory();
      const entry = list.find(x => x.id === h[1]);
      if (entry && entry.report) {
        const report = entry.report;
        report.shared = true;
        renderReport(report);
        return true;
      }
      // if not found locally, fall through (can't restore)
    }
    let payload = null;
    let obfuscated = true;
    const legacy = hash.match(/(?:^|[?&])r=([A-Za-z0-9\-_]+)/);
    if (legacy) { payload = legacy[1]; obfuscated = false; }
    else {
      const dot = hash.indexOf('.');
      if (dot > 0 && dot < hash.length - 1) payload = hash.slice(dot + 1);
    }
    if (!payload) return false;
    try {
      const report = await decodeShare(payload, obfuscated);
      report.shared = true;
      renderReport(report);
      const note = $('#shareNote');
      return true;
    } catch (err) {
      console.error('shared report load failed', err);
      return false;
    }
  }

  function setBusy(busy, fileName) {
    state.busy = busy;
    $('#dropzoneIdle').classList.toggle('hidden', busy);
    $('#dropzoneActive').classList.toggle('hidden', !busy);
    $('#activeFileName').textContent = fileName || '';
  }

  async function handleFile(file) {
    if (!file || state.busy) return;
    if (!allowAction('scan', 1500)) {
      showToast(t('floodWait'), 'error');
      return;
    }
    const lim = checkScanLimit(file.size);
    if (!lim.ok) {
      if (lim.reason === 'size') alert((t('errBig') || 'File too large').replace('500', String(lim.maxMb)));
      else alert((t('scanLimit') || 'Scan limit reached') + (lim.limit ? ` (${lim.limit}/h)` : ''));
      renderLimitBadge();
      return;
    }
    renderLimitBadge();
    if (file.name.toLowerCase().endsWith('.lua')) {
      try {
        const luaText = await file.text();
        const luaInput = document.getElementById('luaInput');
        if (luaInput) {
          luaInput.value = luaText.slice(0, 200000);
          const luaBtn = document.getElementById('luaAnalyze');
          if (luaBtn) luaBtn.click();
          const luaSec = document.getElementById('lua');
          if (luaSec) luaSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      } catch (_) {}
    }
    setBusy(true, file.name);
    $('#report').classList.add('hidden');
    try {
      const report = await analyzeFile(file);
      renderReport(report);
      saveReportToHistory(report);
    } catch (err) {
      console.error(err);
      alert(t('errInvalid'));
    } finally {
      setBusy(false);
    }
  }

  let liquidRefresh = null;

  function initLiquid() {
    const canvas = document.getElementById('liquidCanvas');
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, dpr = 1;
    let accent = { r: 216, g: 255, b: 63 };
    let blobs = [];
    let flakes = [];
    let time = 0;

    const parseColor = (raw) => {
      const v = String(raw || '').trim();
      let m = v.match(/^#([0-9a-f]{6})$/i);
      if (m) {
        const n = parseInt(m[1], 16);
        return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
      }
      m = v.match(/^rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/i);
      if (m) return { r: +m[1], g: +m[2], b: +m[3] };
      return null;
    };

    const readAccent = () => {
      const parsed = parseColor(getComputedStyle(document.documentElement).getPropertyValue('--accent'));
      if (parsed) accent = parsed;
    };

    const build = () => {
      const count = w < 700 ? 4 : 6;
      blobs = Array.from({ length: count }, (_, i) => ({
        x: (i + 0.5) / count * w,
        y: h * (0.24 + (i % 3) * 0.22),
        r: Math.max(w, h) * (0.2 + (i % 4) * 0.055),
        sx: 0.5 + (i % 3) * 0.25,
        sy: 0.4 + (i % 2) * 0.3,
        ph: i * 1.7,
        a: 0.09 + (i % 3) * 0.03,
      }));
      const flakeCount = w < 700 ? 36 : 64;
      flakes = Array.from({ length: flakeCount }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.6 + 0.4,
        vy: Math.random() * 0.25 + 0.08,
        vx: (Math.random() - 0.5) * 0.18,
        a: Math.random() * 0.45 + 0.12,
        ph: Math.random() * Math.PI * 2,
      }));
    };

    const draw = (dt) => {
      time += dt;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      for (const b of blobs) {
        const cx = b.x + Math.sin(time * 0.00016 * b.sx + b.ph) * w * 0.08;
        const cy = b.y + Math.cos(time * 0.00012 * b.sy + b.ph) * h * 0.07;
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, b.r);
        g.addColorStop(0, 'rgba(' + accent.r + ',' + accent.g + ',' + accent.b + ',' + b.a + ')');
        g.addColorStop(0.55, 'rgba(' + accent.r + ',' + accent.g + ',' + accent.b + ',' + (b.a * 0.35) + ')');
        g.addColorStop(1, 'rgba(' + accent.r + ',' + accent.g + ',' + accent.b + ',0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, b.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = 'source-over';
      for (const f of flakes) {
        f.x += f.vx;
        f.y += f.vy;
        if (f.y > h + 6) { f.y = -6; f.x = Math.random() * w; }
        if (f.x < -6) f.x = w + 6;
        if (f.x > w + 6) f.x = -6;
        const tw = 0.55 + 0.45 * Math.sin(time * 0.0012 + f.ph);
        ctx.beginPath();
        ctx.fillStyle = 'rgba(255,255,255,' + (f.a * tw) + ')';
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
      if (reduce) draw(0);
    };

    const loop = (ts) => {
      const prev = loop.prev || ts;
      loop.prev = ts;
      draw(Math.min(48, ts - prev));
      requestAnimationFrame(loop);
    };

    window.addEventListener('resize', resize);
    readAccent();
    resize();

    if (!reduce) requestAnimationFrame(loop);
    liquidRefresh = () => {
      readAccent();
      if (reduce) draw(0);
    };
    window.__liquidRefresh = liquidRefresh;
  }

  function initTheme() {
    const KEY = 'jarany_theme_v1';
    const valid = ['obsidian','midnight','ember','liquid'];
    let saved = 'obsidian';
    try { saved = localStorage.getItem(KEY) || 'obsidian'; } catch (_) {}
    if (!valid.includes(saved)) saved = 'obsidian';
    document.documentElement.dataset.theme = saved;
    const btns = $$('.theme-btn');
    btns.forEach(b => {
      b.classList.toggle('active', b.dataset.theme === saved);
      b.addEventListener('click', () => {
        const th = b.dataset.theme;
        document.documentElement.dataset.theme = th;
        if (window.__liquidRefresh) window.__liquidRefresh();
        btns.forEach(x => x.classList.toggle('active', x === b));
        try { localStorage.setItem(KEY, th); } catch (_) {}
      });
    });
  }

  function luaDecodeEscapes(str) {
    return str
      .replace(/\\x([0-9a-fA-F]{2})/g, (_, h) => String.fromCharCode(parseInt(h, 16)))
      .replace(/\\([0-9]{1,3})/g, (_, d) => String.fromCharCode(parseInt(d, 10)))
      .replace(/\\n/g, '\n').replace(/\\r/g, '\r').replace(/\\t/g, '\t')
      .replace(/\\"/g, '"').replace(/\\'/g, "'").replace(/\\\\/g, '\\');
  }

  function luaDecodeNumericTables(code) {
    const decoded = [];
    let out = code;
    const tableRe = /(?:local\s+)?([A-Za-z_]\w*)\s*=\s*\{([\d\s,]+)\}/g;
    const tables = [];
    let m;
    while ((m = tableRe.exec(code)) !== null) {
      const name = m[1];
      const nums = m[2].split(',').map(x => x.trim()).filter(Boolean).map(Number);
      if (nums.length && nums.every(n => Number.isFinite(n) && n >= 0 && n <= 255)) {
        tables.push({ name, str: nums.map(n => String.fromCharCode(n)).join('') });
      }
    }
    for (const t of tables) {
      const used =
        new RegExp('string\\.char\\s*\\(\\s*' + t.name + '\\s*\\[').test(code) ||
        new RegExp('string\\.char\\s*\\(\\s*' + t.name + '\\s*\\)').test(code) ||
        new RegExp('table\\.unpack\\s*\\(\\s*' + t.name + '\\s*\\)').test(code);
      if (!used) continue;
      decoded.push(t.str);
      const loopRe = new RegExp(
        "(?:local\\s+)?([A-Za-z_]\\w*)\\s*=\\s*[\"']{2}\\s*\\n?\\s*for\\s+\\w+\\s*=\\s*1\\s*,\\s*#" + t.name + "\\s+do\\s*\\n?\\s*\\1\\s*=\\s*\\1\\s*\\.\\.\\s*string\\.char\\s*\\(\\s*" + t.name + "\\s*\\[\\s*\\w+\\s*\\]\\s*\\)\\s*\\n?\\s*end",
        'g'
      );
      const before = out;
      let replaced = false;
      out = out.replace(loopRe, (match, varName) => {
        replaced = true;
        return '-- [JARANY] decoded ' + t.name + ' (' + t.str.length + ' chars): ' + t.str + '\nlocal ' + varName + ' = ' + JSON.stringify(t.str);
      });
      if (replaced) {
        out = out.replace(new RegExp('(?:local\\s+)?' + t.name + '\\s*=\\s*\\{[\\d\\s,]+\\}\\s*\\n?'), '');
      } else {
        out = '-- [JARANY] decoded ' + t.name + ': ' + JSON.stringify(t.str) + '\n' + out;
      }
    }
    return { code: out, decoded };
  }

  function luaDecodeCharCalls(code) {
    return code.replace(/string\.char\s*\(([^()]*)\)/g, (m, args) => {
      const parts = args.split(',').map(x => x.trim());
      if (!parts.length || !parts.every(x => /^\d+$/.test(x))) return m;
      const out = parts.map(x => String.fromCharCode(parseInt(x, 10))).join('');
      return JSON.stringify(out);
    });
  }

  function luaDecodeReverse(code) {
    return code.replace(/string\.reverse\s*\(\s*("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')\s*\)/g, (m, lit) => {
      const inner = luaDecodeEscapes(lit.slice(1, -1));
      return JSON.stringify(inner.split('').reverse().join(''));
    });
  }

  function luaDecodeStringLiterals(code) {
    return code.replace(/(["'])((?:\\.|(?!\1).)*)\1/g, (m, q, inner) => JSON.stringify(luaDecodeEscapes(inner)));
  }

  function luaBeautify(code) {
    let out = String(code).replace(/\r\n/g, '\n');
    out = out.replace(/;\s*/g, ';\n');
    out = out.replace(/\bthen\b\s*/g, 'then\n');
    out = out.replace(/\bdo\b\s*/g, 'do\n');
    out = out.replace(/\belse\b\s*/g, 'else\n');
    const lines = out.split('\n').map(l => l.trim()).filter(Boolean);
    let depth = 0;
    const res = [];
    for (const line of lines) {
      if (/^(end|else|elseif)\b/.test(line)) depth = Math.max(0, depth - 1);
      res.push('  '.repeat(depth) + line);
      if (/\b(then|do|else)\s*$/.test(line)) depth++;
      if (/^(local\s+)?function\b/.test(line) || /=\s*function\b/.test(line)) depth++;
      if (/^(else|elseif)\b/.test(line)) depth++;
    }
    return res.join('\n');
  }

  function luaAnalyze(code) {
    const findings = [];
    const add = (sev, label, detail) => findings.push({ sev, label, detail });
    if (/\bloadstring\s*\(/.test(code)) add('high', 'loadstring', 'Dynamic code execution');
    if (/\bload\s*\(/.test(code)) add('medium', 'load', 'Dynamic chunk loader');
    if (/string\.char\s*\(/.test(code)) add('medium', 'string.char', 'Character-code obfuscation');
    if (/string\.reverse\s*\(/.test(code)) add('medium', 'string.reverse', 'Reversed string obfuscation');
    if (/getfenv|setfenv/.test(code)) add('medium', 'getfenv/setfenv', 'Environment manipulation');
    if (/require\s*\(\s*["'](?:base64|bit|ffi)["']/.test(code)) add('high', 'require(base64/ffi)', 'Native or encoding module');
    if (/\\x[0-9a-fA-F]{2}/.test(code)) add('low', 'Hex escapes', 'Escaped string literals');
    if (/\bwhile\s+true\s+do\b/.test(code)) add('low', 'while true', 'Loop pattern');
    if (/\bpcall\s*\(/.test(code)) add('low', 'pcall', 'Protected call');
    if (/\bdebug\./.test(code)) add('high', 'debug library', 'Debug introspection');
    if (/\bio\.|\bos\./.test(code)) add('medium', 'io/os library', 'File/system access');
    if (/\bffi\./.test(code)) add('high', 'ffi', 'Native memory access');
    if (/\bhttps?:\/\//.test(code)) add('medium', 'URL', 'Embedded URL');
    return findings;
  }

  function luaTransform(code) {
    let out = code;
    out = luaDecodeNumericTables(out).code;
    out = luaDecodeCharCalls(out);
    out = luaDecodeReverse(out);
    out = luaDecodeStringLiterals(out);
    return luaBeautify(out);
  }

  function renderLuaFindings(findings) {
    const el = document.getElementById('luaFindings');
    if (!el) return;
    if (!findings.length) { el.innerHTML = `<li class="lua-empty">${escapeHtml(t('luaNoFindings'))}</li>`; return; }
    el.innerHTML = findings.map(f => `<li class="lua-finding ${f.sev}"><span class="dot"></span><span><b>${escapeHtml(f.label)}</b> — ${escapeHtml(f.detail)}</span></li>`).join('');
  }

  // --- Interaction polish: cursor, sfx, anti-flood, suggestions ---
  const floodMap = new Map();

  function allowAction(key, minMs) {
    const now = Date.now();
    const last = floodMap.get(key) || 0;
    if (now - last < minMs) return false;
    floodMap.set(key, now);
    return true;
  }

  let toastTimer = null;
  function showToast(message, type) {
    let el = document.getElementById('jaranyToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'jaranyToast';
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.className = 'toast show' + (type === 'error' ? ' err' : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.className = 'toast'; }, 2800);
  }

  let sfxEnabled = true;
  let audioCtx = null;
  const SFX_KEY = 'jarany_sfx_v1';

  function ensureAudio() {
    if (!sfxEnabled) return null;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    } catch (_) {
      return null;
    }
  }

  function playSfx(kind) {
    if (!sfxEnabled) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const tones = {
      hover: [{ f: 920, t: 'sine', d: 0.035, g: 0.006 }],
      click: [{ f: 540, t: 'triangle', d: 0.06, g: 0.016 }],
      success: [{ f: 660, t: 'sine', d: 0.08, g: 0.014 }, { f: 990, t: 'sine', d: 0.12, g: 0.012, at: 0.07 }],
      error: [{ f: 220, t: 'sawtooth', d: 0.1, g: 0.012 }]
    };
    const list = tones[kind] || tones.click;
    for (const tone of list) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      const start = now + (tone.at || 0);
      o.type = tone.t;
      o.frequency.setValueAtTime(tone.f, start);
      g.gain.setValueAtTime(0.0001, start);
      g.gain.exponentialRampToValueAtTime(tone.g, start + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, start + tone.d);
      o.connect(g); g.connect(ctx.destination);
      o.start(start); o.stop(start + tone.d + 0.02);
    }
  }

  function initSfx() {
    try { sfxEnabled = localStorage.getItem(SFX_KEY) !== 'off'; } catch (_) {}
    const btn = document.getElementById('sfxToggle');
    const sync = () => {
      if (!btn) return;
      btn.classList.toggle('muted', !sfxEnabled);
      btn.setAttribute('aria-pressed', sfxEnabled ? 'true' : 'false');
      btn.setAttribute('aria-label', t(sfxEnabled ? 'sfxOff' : 'sfxOn'));
      btn.setAttribute('title', t(sfxEnabled ? 'sfxOff' : 'sfxOn'));
    };
    window.__sfxSync = sync;
    sync();
    if (btn) btn.addEventListener('click', () => {
      sfxEnabled = !sfxEnabled;
      try { localStorage.setItem(SFX_KEY, sfxEnabled ? 'on' : 'off'); } catch (_) {}
      sync();
      if (sfxEnabled) playSfx('click');
    });

    document.addEventListener('pointerover', (e) => {
      if (!sfxEnabled) return;
      if (e.target.closest('a, button, summary, .dropzone, .theme-btn, .lang-btn, .dev-partner')) {
        if (allowAction('sfx-hover', 90)) playSfx('hover');
      }
    }, { passive: true });

    document.addEventListener('pointerdown', (e) => {
      if (!sfxEnabled) return;
      if (e.target.closest('a, button, summary, .dropzone, .theme-btn, .lang-btn, .dev-partner')) {
        playSfx('click');
      }
    }, { passive: true });
  }

  function initCursor() {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const glow = document.getElementById('cursorGlow');
    const ring = document.getElementById('cursorRing');
    if (!glow || !ring) return;
    let mx = innerWidth / 2, my = innerHeight / 2;
    let gx = mx, gy = my, rx = mx, ry = my;
    window.addEventListener('pointermove', (e) => {
      mx = e.clientX; my = e.clientY;
      document.body.classList.add('cursor-on');
    }, { passive: true });
    window.addEventListener('pointerdown', () => document.body.classList.add('cursor-down'), { passive: true });
    window.addEventListener('pointerup', () => document.body.classList.remove('cursor-down'), { passive: true });
    document.addEventListener('mouseleave', () => document.body.classList.remove('cursor-on'));
    const loop = () => {
      gx += (mx - gx) * 0.26; gy += (my - gy) * 0.26;
      rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12;
      glow.style.transform = 'translate3d(' + gx + 'px,' + gy + 'px,0) translate(-50%,-50%)';
      ring.style.transform = 'translate3d(' + rx + 'px,' + ry + 'px,0) translate(-50%,-50%)';
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  const SUGGEST_WEBHOOK = [
    'https://discord.com/api/webhooks/1576283375625568398',
    'dVqWk98F8_VVMg_d2ssTFs3dXG4V0yFAI-hGv6OsP6WZGsbztjIui314zLJSJzirXr5J'
  ].join('/');
  const SUGGEST_KEY = 'jarany_suggest_guard_v1';
  let suggestReadyAt = 0;

  function readSuggestGuard() {
    try { return JSON.parse(localStorage.getItem(SUGGEST_KEY)) || {}; } catch (_) { return {}; }
  }

  function writeSuggestGuard(g) {
    try { localStorage.setItem(SUGGEST_KEY, JSON.stringify(g)); } catch (_) {}
  }

  function suggestSpamReason(text) {
    if (text.length < 10) return 'short';
    if (text.length > 800) return 'long';
    if ((text.match(/https?:\/\//gi) || []).length > 2) return 'spam';
    if (/(.)\1{24,}/.test(text)) return 'spam';
    if (text.length > 40 && text === text.toUpperCase() && /[A-ZÇĞİÖŞÜ]/.test(text)) return 'spam';
    return null;
  }

  function suggestStrike(g) {
    const now = Date.now();
    if (!g.strikeAt || now - g.strikeAt > 10 * 60 * 1000) g.strikes = 0;
    g.strikes = (g.strikes || 0) + 1;
    g.strikeAt = now;
    if (g.strikes >= 3) g.blockedUntil = now + 10 * 60 * 1000;
    writeSuggestGuard(g);
  }

  function initSuggest() {
    const form = document.getElementById('suggestForm');
    if (!form) return;
    const input = document.getElementById('suggestInput');
    const send = document.getElementById('suggestSend');
    const note = document.getElementById('suggestNote');
    const count = document.getElementById('suggestCount');
    const trap = document.getElementById('suggestTrap');
    suggestReadyAt = Date.now();

    const setNote = (msg, type) => {
      if (!note) return;
      note.textContent = msg;
      note.className = 'share-note ' + (type || '');
    };

    const updateCount = () => {
      if (count) count.textContent = input.value.length + ' / 800';
    };
    input.addEventListener('input', updateCount);
    updateCount();

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const text = input.value.trim();
      const now = Date.now();
      const g = readSuggestGuard();

      if (trap && trap.value) { suggestStrike(g); setNote(t('suggestSpam'), 'err'); return; }
      if (now - suggestReadyAt < 1500) { suggestStrike(g); setNote(t('suggestSpam'), 'err'); return; }

      const spam = suggestSpamReason(text);
      if (spam === 'short') { setNote(t('suggestShort'), 'err'); return; }
      if (spam === 'long') { setNote(t('suggestLong'), 'err'); return; }
      if (spam === 'spam') { suggestStrike(g); setNote(t('suggestSpam'), 'err'); return; }

      if (g.blockedUntil && now < g.blockedUntil) {
        setNote(t('suggestSpam'), 'err');
        return;
      }
      if (g.lastSentAt && now - g.lastSentAt < 60000) {
        const wait = Math.ceil((60000 - (now - g.lastSentAt)) / 1000);
        setNote(t('suggestRate', { s: wait }), 'err');
        return;
      }
      if (g.lastText === text && g.lastTextAt && now - g.lastTextAt < 10 * 60 * 1000) {
        suggestStrike(g);
        setNote(t('suggestSpam'), 'err');
        return;
      }

      send.disabled = true;
      const old = send.textContent;
      send.textContent = t('suggestSending');
      setNote('', '');

      const payload = {
        username: 'JARANY Suggestions',
        avatar_url: 'https://jarany.vercel.app/icon-512.png',
        allowed_mentions: { parse: [] },
        embeds: [{
          title: '💡 Yeni Öneri',
          description: text.slice(0, 3900),
          color: 0xd8ff3f,
          fields: [
            { name: 'Dil', value: String(state.lang || 'tr').toUpperCase(), inline: true },
            { name: 'Sayfa', value: location.href.slice(0, 300), inline: false }
          ],
          footer: { text: 'JARANY · ' + new Date().toLocaleString('tr-TR') }
        }]
      };

      try {
        const res = await fetch(SUGGEST_WEBHOOK + '?wait=true', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const next = readSuggestGuard();
        next.lastSentAt = now;
        next.lastText = text;
        next.lastTextAt = now;
        next.strikes = 0;
        next.blockedUntil = 0;
        writeSuggestGuard(next);
        input.value = '';
        updateCount();
        setNote(t('suggestOk'), 'ok');
        playSfx('success');
      } catch (err) {
        setNote(t('suggestErr'), 'err');
        playSfx('error');
      } finally {
        send.disabled = false;
        send.textContent = old;
      }
    });
  }

  function init() {
    initTheme();
    initLiquid();
    initCursor();
    initSfx();
    initSuggest();
    const topbarEl = document.querySelector('.topbar');
    if (topbarEl) {
      const onScroll = () => topbarEl.classList.toggle('scrolled', window.scrollY > 10);
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }
    renderLimitBadge();
    applyI18n();
    positionLangIndicator(false);
    window.addEventListener('resize', () => positionLangIndicator(false));
    window.addEventListener('load', () => positionLangIndicator(false));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => positionLangIndicator(false));

    $$('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => setLang(btn.dataset.lang));
    });

    const dz = $('#dropzone');
    const fi = $('#fileInput');

    dz.addEventListener('click', () => { if (!state.busy) fi.click(); });
    dz.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && !state.busy) { e.preventDefault(); fi.click(); }
    });
    fi.addEventListener('change', () => {
      const f = fi.files && fi.files[0];
      if (f) handleFile(f);
      fi.value = '';
    });

    ['dragenter', 'dragover'].forEach(evt => dz.addEventListener(evt, (e) => {
      e.preventDefault(); dz.classList.add('dragover');
    }));
    ['dragleave', 'dragend'].forEach(evt => dz.addEventListener(evt, (e) => {
      e.preventDefault(); dz.classList.remove('dragover');
    }));
    dz.addEventListener('drop', (e) => {
      e.preventDefault(); dz.classList.remove('dragover');
      const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (f) handleFile(f);
    });

    $$('.rtab').forEach(btn => btn.addEventListener('click', () => switchReportTab(btn.dataset.tab)));
    const demoBtn = $('#demoBtn');
    if (demoBtn) demoBtn.addEventListener('click', () => {
      const report = {
        fileName: 'suspicious-plugin.jar',
        size: 248120,
        fileCount: 42,
        total: 9,
        netCount: 4,
        webhookCount: 1,
        risk: 'critical',
        ms: 37,
        fileEntries: [
          { name: 'plugin.yml', size: 420, dir: false },
          { name: 'com/example/Main.class', size: 4821, dir: false },
          { name: 'com/example/Loader.class', size: 9210, dir: false },
          { name: 'com/example/utils/Http.class', size: 3312, dir: false },
          { name: 'META-INF/MANIFEST.MF', size: 120, dir: false }
        ],
        findings: {
          webhooks: [{ label: 'Discord Webhook', value: 'https://discord.com/api/webhooks/123456789012345678/abcdEFGHijklMNOP', source: 'com/example/utils/Http.class', severity: 'critical' }],
          urls: [{ label: 'URL', value: 'https://example-update.site/api/check', source: 'com/example/Main.class', severity: 'medium' }],
          network: [{ label: 'java.net.URL / HttpURLConnection', value: 'openConnection', source: 'com/example/utils/Http.class', severity: 'high' }, { label: 'java.net.Socket', value: 'java.net.Socket', source: 'com/example/Loader.class', severity: 'high' }],
          exec: [{ label: 'Runtime.exec', value: 'Runtime.getRuntime().exec', source: 'com/example/Loader.class', severity: 'critical' }],
          file: [{ label: 'File write/delete', value: 'FileOutputStream', source: 'com/example/Loader.class', severity: 'medium' }],
          reflection: [{ label: 'ClassLoader / dynamic load', value: 'URLClassLoader', source: 'com/example/Loader.class', severity: 'high' }],
          obfuscation: [{ label: 'Base64 decode', value: 'Base64.getDecoder', source: 'com/example/Loader.class', severity: 'medium' }],
          crypto: [],
          keywords: [{ label: 'Suspicious keyword', value: 'killaura', source: 'com/example/Main.class', severity: 'high' }]
        }
      };
      renderReport(report);
      saveReportToHistory(report);
      document.getElementById('analyzer').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    $('#shareBtn').addEventListener('click', shareReport);
    const copyBtn = $('#copyBtn');
    if (copyBtn) copyBtn.addEventListener('click', async () => {
      const r = window.__lastReport;
      if (!r) return;
      const lines = [
        `JARANY report: ${r.fileName}`,
        `Risk: ${r.risk} | Findings: ${r.total} | Files: ${r.fileCount}`,
        `Webhooks: ${r.webhookCount} | Network: ${r.netCount}`,
        ''
      ];
      for (const [k, arr] of Object.entries(r.findings || {})) {
        if (!arr || !arr.length) continue;
        lines.push(`[${k}]`);
        arr.slice(0, 10).forEach(it => lines.push(`- ${it.label}: ${it.value} (${it.source})`));
      }
      try {
        await navigator.clipboard.writeText(lines.join('\n'));
        copyBtn.textContent = t('copied') || 'Copied';
        setTimeout(() => { copyBtn.textContent = t('copySummary') || 'Copy Summary'; }, 1400);
      } catch (_) {}
    });
    const apiBtn = $('#apiTestBtn');
    if (apiBtn) apiBtn.addEventListener('click', async () => {
      const note = $('#apiNote');
      note.classList.add('hidden'); note.classList.remove('ok','err');
      if (!allowAction('api-test', 1200)) {
        note.textContent = t('floodWait');
        note.classList.add('err'); note.classList.remove('hidden');
        return;
      }
      const lim = checkApiLimit();
      if (!lim.ok) { note.textContent = (t('apiLimit')||'API limit reached') + (lim.limit?` (${lim.limit}/min)`:''); note.classList.add('err'); note.classList.remove('hidden'); return; }
      try {
        const res = await fetch('api/v10/api.json', { cache: 'no-store' });
        const data = await res.json();
        const l = loadLimits();
        data.limits = { scan_per_hour: l.scanPerHour, api_requests_per_minute: l.apiPerMinute, max_file_mb: l.maxFileMb };
        data.managed_by = 'admin-panel';
        $('#apiResponseBox').textContent = JSON.stringify(data, null, 2);
        note.textContent = t('apiOk') || 'OK';
        note.classList.add('ok'); note.classList.remove('hidden');
      } catch (e) {
        note.textContent = t('apiErr') || 'Error';
        note.classList.add('err'); note.classList.remove('hidden');
      }
    });
    const luaAnalyzeBtn = $('#luaAnalyze');
    if (luaAnalyzeBtn) luaAnalyzeBtn.addEventListener('click', () => {
      const input = $('#luaInput').value || '';
      const note = $('#luaNote');
      if (!input.trim()) { $('#luaOutput').textContent = t('luaEmpty'); renderLuaFindings([]); return; }
      const findings = luaAnalyze(input);
      const dec = luaDecodeNumericTables(input);
      dec.decoded.forEach(str => findings.unshift({ sev: 'high', label: 'Numeric table', detail: 'Decoded: ' + str }));
      $('#luaOutput').textContent = luaTransform(input);
      renderLuaFindings(findings);
      if (note) { note.classList.add('hidden'); note.classList.remove('ok','err'); }
    });
    const luaBeautifyBtn = $('#luaBeautify');
    if (luaBeautifyBtn) luaBeautifyBtn.addEventListener('click', () => {
      $('#luaOutput').textContent = luaBeautify($('#luaInput').value || '');
    });
    const luaCopyBtn = $('#luaCopy');
    if (luaCopyBtn) luaCopyBtn.addEventListener('click', async () => {
      const note = $('#luaNote');
      try {
        await navigator.clipboard.writeText($('#luaOutput').textContent || '');
        if (note) { note.textContent = t('luaCopied'); note.className = 'share-note ok'; }
      } catch (_) {}
    });
    const luaDownloadBtn = $('#luaDownload');
    if (luaDownloadBtn) luaDownloadBtn.addEventListener('click', () => {
      const out = $('#luaOutput').textContent || '';
      const note = $('#luaNote');
      if (!out.trim()) {
        if (note) { note.textContent = t('luaEmpty'); note.className = 'share-note err'; }
        return;
      }
      const blob = new Blob([out], { type: 'text/plain;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'jarany-deobf.lua';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      if (note) { note.textContent = t('luaDownloaded'); note.className = 'share-note ok'; }
    });
    const luaClearBtn = $('#luaClear');
    if (luaClearBtn) luaClearBtn.addEventListener('click', () => {
      $('#luaInput').value = '';
      $('#luaOutput').textContent = '';
      renderLuaFindings([]);
      const note = $('#luaNote');
      if (note) { note.className = 'share-note hidden'; note.textContent = ''; }
    });

    const exportBtn = $('#exportBtn');
    if (exportBtn) exportBtn.addEventListener('click', () => {
      const r = window.__lastReport;
      if (!r) return;
      const blob = new Blob([JSON.stringify(r, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = (r.fileName || 'jarany-report').replace(/[^a-zA-Z0-9._-]+/g, '_') + '.json';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });

    $('#resetBtn').addEventListener('click', () => {
      $('#report').classList.add('hidden');
      $('#shareNote').classList.add('hidden');
      window.__lastReport = null;
      history.replaceState(null, '', window.location.pathname + window.location.search);
      dz.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    const bioOverlay = $('#bioOverlay');
    const bioYT = $('#bioYT');
    const bioClock = $('#bioClock');
    const ytSrc = 'https://www.youtube.com/embed/gAK2c7V9MnQ?start=20&rel=0';
    let clockTimer = null;
    function updateClock() {
      const now = new Date();
      bioClock.textContent = new Intl.DateTimeFormat('tr-TR', { timeZone: 'Europe/Istanbul', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(now);
    }
    function openBio() {
      bioOverlay.classList.remove('hidden');
      bioOverlay.setAttribute('aria-hidden', 'false');
      if (!bioYT.getAttribute('src') || !bioYT.src.includes('youtube.com/embed')) bioYT.src = ytSrc;
      updateClock();
      clockTimer = setInterval(updateClock, 1000);
      document.body.style.overflow = 'hidden';
    }
    function closeBio() {
      bioOverlay.classList.add('hidden');
      bioOverlay.setAttribute('aria-hidden', 'true');
      if (clockTimer) { clearInterval(clockTimer); clockTimer = null; }
      document.body.style.overflow = '';
    }
    $('#openBio').addEventListener('click', openBio);
    $('#closeBio').addEventListener('click', closeBio);
    $('#bioBackdrop').addEventListener('click', closeBio);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !bioOverlay.classList.contains('hidden')) closeBio();
      if ((e.ctrlKey || e.metaKey) && (e.key === 'o' || e.key === 'O')) {
        e.preventDefault();
        if (!state.busy) document.getElementById('fileInput').click();
      }
    });

    const revealTargets = $$('.feature-card, .analyzer-shell, .section-head, .history-panel, .hero-stats .stat, .about-card, .about-copy');
    revealTargets.forEach(el => el.classList.add('reveal'));
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
      }, { threshold: 0.12 });
      revealTargets.forEach(el => io.observe(el));
    } else {
      revealTargets.forEach(el => el.classList.add('visible'));
    }

    const navLinks = $$('.nav a[data-nav]');
    if (navLinks.length && 'IntersectionObserver' in window) {
      const sections = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
      const navIO = new IntersectionObserver((entries) => {
        entries.forEach(en => {
          if (!en.isIntersecting) return;
          const id = en.target.id;
          navLinks.forEach(a => a.classList.toggle('active', a.dataset.nav === id));
        });
      }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
      sections.forEach(sec => navIO.observe(sec));
      navLinks.forEach(a => a.addEventListener('click', () => {
        navLinks.forEach(x => x.classList.toggle('active', x === a));
      }));
    }

    renderHistory();
    const clearHist = $('#clearHistory');
    if (clearHist) clearHist.addEventListener('click', () => { saveHistory([]); renderHistory(); });
    loadSharedReport();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
