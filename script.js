(() => {
  'use strict';

  const I18N = {
    tr: {
      eyebrow: 'JAVA GÜVENLİK ANALİZİ',
      subtitle: 'Java dosyası yüklendiğinde neler yaptığını analiz eder. Şüpheli ağ bağlantılarını, webhook\'ları, dosya işlemlerini ve tehlikeli çağrıları tespit eder.',
      ctaAnalyze: 'Analiz Et',
      ctaFeatures: 'Özellikler',
      demoReport: 'Demo Rapor',
      promoEyebrow: 'TANITIM',
      promoTitle: 'JARANY\'yi aksiyonda gör',
      promoDesc: 'Hızlı bir bakış: yükle, tara, riskleri gör.',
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
      analyzerEyebrow: 'ANALİZ MOTORU',
      analyzerTitle: 'JAR dosyanızı bırakın',
      analyzerDesc: 'Dosya tarayıcınızda yerel olarak analiz edilir. Sunucuya yüklenmez.',
      dropTitle: '.jar dosyasını sürükleyip bırakın',
      dropSub: 'veya dosya seçmek için tıklayın',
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
    },
    en: {
      eyebrow: 'JAVA SECURITY ANALYSIS',
      subtitle: 'Analyzes what a Java file does when loaded. Detects suspicious network connections, webhooks, file operations, and dangerous calls.',
      ctaAnalyze: 'Analyze',
      ctaFeatures: 'Features',
      demoReport: 'Demo Report',
      promoEyebrow: 'PROMO',
      promoTitle: 'See JARANY in action',
      promoDesc: 'A quick look: drop, scan, see risks instantly.',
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
      analyzerEyebrow: 'ANALYSIS ENGINE',
      analyzerTitle: 'Drop your JAR file',
      analyzerDesc: 'The file is analyzed locally in your browser. It is not uploaded to a server.',
      dropTitle: 'Drag and drop a .jar file',
      dropSub: 'or click to select a file',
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
    },
    ru: {
      eyebrow: 'АНАЛИЗ БЕЗОПАСНОСТИ JAVA',
      subtitle: 'Анализирует, что делает Java-файл при загрузке. Обнаруживает подозрительные сетевые подключения, вебхуки, файловые операции и опасные вызовы.',
      ctaAnalyze: 'Анализировать',
      ctaFeatures: 'Возможности',
      demoReport: 'Демо отчёт',
      promoEyebrow: 'ПРОМО',
      promoTitle: 'JARANY в действии',
      promoDesc: 'Быстрый взгляд: загрузите, просканируйте, увидьте риски.',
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
      analyzerEyebrow: 'ДВИЖОК АНАЛИЗА',
      analyzerTitle: 'Перетащите ваш JAR-файл',
      analyzerDesc: 'Файл анализируется локально в вашем браузере. Он не загружается на сервер.',
      dropTitle: 'Перетащите .jar файл сюда',
      dropSub: 'или нажмите, чтобы выбрать файл',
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
    const findings = { webhooks: [], urls: [], network: [], exec: [], file: [], reflection: [], obfuscation: [], crypto: [], keywords: [], __seen: new Set() };
    let fileCount = 0;
    const fileEntries = [];

    const buf = await file.arrayBuffer();
    const u8 = new Uint8Array(buf);
    const name = file.name.toLowerCase();

    const processEntry = (entryName, data) => {
      fileCount++;
      const text = decodeBytes(data);
      const strings = extractStrings(text);
      scanText(strings, entryName, findings);
    };

    async function scanArchive(buffer, prefix = '', depth = 0) {
      if (typeof JSZip === 'undefined') throw new Error('JSZip not available');
      const zip = await JSZip.loadAsync(buffer);
      const entriesArr = Object.values(zip.files);
      for (const entry of entriesArr) {
        const fullName = prefix ? (prefix + '/' + entry.name) : entry.name;
        if (fileEntries.length < 500) fileEntries.push({ name: fullName, size: entry._data ? entry._data.uncompressedSize : 0, dir: !!entry.dir });
        if (entry.dir) continue;
        const lower = entry.name.toLowerCase();
        const usize = entry._data ? entry._data.uncompressedSize : 0;
        if (usize > 12 * 1024 * 1024) continue;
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
    const score = findings.webhooks.length * 10 + findings.exec.length * 8 + findings.network.length * 2 + findings.reflection.length * 3 + findings.obfuscation.length * 2 + findings.file.length * 1 + findings.urls.length * 1 + findings.keywords.length * 4;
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
      logo.innerHTML = isJava ? javaSvg : (ext === 'zip' ? 'ZIP' : 'FILE');
      logo.className = 'file-logo ' + (isJava ? 'java' : '');
      logo.style.background = isJava ? 'rgba(255,255,255,0.04)' : '';
      logo.style.borderColor = isJava ? 'rgba(231,111,0,0.35)' : '';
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
      { key: 'obfuscation', label: t('catObfuscation') },
    ];
    const apiCats = [
      { key: 'network', label: t('catNetwork') },
      { key: 'exec', label: t('catExec') },
      { key: 'reflection', label: t('catReflection') },
      { key: 'crypto', label: t('catCrypto') },
    ];
    const behaviorCats = [
      { key: 'file', label: t('catFile') },
      { key: 'exec', label: t('catExec') },
      { key: 'network', label: t('catNetwork') },
      { key: 'reflection', label: t('catReflection') },
    ];

    renderFindingGroups($('#findings-indicators'), indicatorCats, report);
    renderFindingGroups($('#findings-apis'), apiCats, report);
    renderFindingGroups($('#findings-behavior'), behaviorCats, report);

    const entries = report.fileEntries || [];
    $('#filesCount').textContent = entries.length ? `${entries.length}` : '';
    $('#fileList').innerHTML = entries.length ? entries.slice(0, 500).map(e => {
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
    if (file.size > 500 * 1024 * 1024) { alert(t('errBig')); return; }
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

  function init() {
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
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !bioOverlay.classList.contains('hidden')) closeBio(); });

    const revealTargets = $$('.feature-card, .analyzer-shell, .section-head, .history-panel, .hero-stats .stat, .promo-frame');
    revealTargets.forEach(el => el.classList.add('reveal'));
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
      }, { threshold: 0.12 });
      revealTargets.forEach(el => io.observe(el));
    } else {
      revealTargets.forEach(el => el.classList.add('visible'));
    }

    renderHistory();
    const clearHist = $('#clearHistory');
    if (clearHist) clearHist.addEventListener('click', () => { saveHistory([]); renderHistory(); });
    loadSharedReport();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
