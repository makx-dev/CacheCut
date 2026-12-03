/**
 * Renders the CacheCut developer UI using HTML + Tailwind CSS (CDN) and Lucide icons.
 */
export function renderLandingPage(): string {
  return `<!DOCTYPE html>
<html lang="en" class="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>CacheCut · High-Throughput URL Engine</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          fontFamily: {
            sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
            mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
          },
        },
      },
    };
  </script>
  <script src="https://unpkg.com/lucide@latest"></script>
  <style>
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    .animate-spin-slow {
      animation: spin 1s linear infinite;
    }
    body {
      font-feature-settings: "cv02", "cv03", "cv04", "cv11";
    }
  </style>
</head>
<body class="min-h-screen bg-slate-950 text-slate-300 antialiased selection:bg-blue-500/30 selection:text-white">
  <!-- Subtle ambient radial backdrop -->
  <div class="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
    <div class="absolute -top-40 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-blue-500/10 blur-[120px]"></div>
  </div>

  <div class="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
    <!-- Header -->
    <header class="flex flex-col gap-5 border-b border-slate-800 pb-7 sm:flex-row sm:items-center sm:justify-between">
      <div class="flex items-center gap-3.5">
        <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500 text-white shadow-lg shadow-blue-500/20 ring-1 ring-white/15">
          <i data-lucide="scissors" class="h-5 w-5"></i>
        </div>
        <div>
          <div class="flex items-center gap-2.5">
            <h1 class="text-xl font-bold tracking-tight text-white sm:text-2xl">CacheCut</h1>
            <span class="hidden rounded-full border border-slate-800 bg-slate-900 px-2 py-0.5 font-mono text-[10px] font-medium text-blue-500 sm:inline-flex">
              v1.0
            </span>
          </div>
          <p class="mt-0.5 text-xs text-slate-500 sm:text-sm">
            High-Throughput Tiered URL Engine · L1 Memory · L2 Redis · Neon Postgres
          </p>
        </div>
      </div>

      <!-- Minimal Ghost Action Buttons -->
      <nav aria-label="Primary Links" class="flex flex-wrap items-center gap-2">
        <a
          href="/health"
          target="_blank"
          rel="noreferrer"
          class="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-transparent px-3 py-1.5 font-mono text-xs font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
        >
          <span class="h-1.5 w-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.75)]"></span>
          Health
        </a>
        <a
          href="https://qrew.onrender.com"
          target="_blank"
          rel="noreferrer"
          class="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-transparent px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
        >
          <i data-lucide="cpu" class="h-3.5 w-3.5 text-slate-500"></i>
          Qrew Engine
        </a>
        <a
          href="https://github.com/makx-dev/CacheCut"
          target="_blank"
          rel="noreferrer"
          class="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-transparent px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
        >
          <i data-lucide="github" class="h-3.5 w-3.5 text-slate-500"></i>
          GitHub
        </a>
      </nav>
    </header>

    <main class="mt-8 space-y-6">
      <!-- Cold Start Notice -->
      <div
        role="status"
        class="flex items-start gap-3 rounded-lg border border-slate-800 border-l-2 border-l-blue-500 bg-slate-900 px-4 py-3 text-xs leading-relaxed text-slate-400 sm:items-center"
      >
        <i data-lucide="alert-triangle" class="mt-0.5 h-4 w-4 shrink-0 text-blue-500 sm:mt-0"></i>
        <p>
          <span class="font-semibold text-white">Cold start notice:</span>
          First request after 15 min idle takes 30–50s as Render &amp; Neon wake serverless compute; subsequent lookups resolve in sub-millisecond time.
        </p>
      </div>

      <!-- Core Shortener Section -->
      <section class="rounded-xl border border-slate-800 bg-slate-900/50 p-5 sm:p-7">
        <div class="mb-5 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 class="text-base font-semibold tracking-tight text-white sm:text-lg">
              Shorten &amp; Benchmark URL
            </h2>
            <p class="mt-0.5 text-xs text-slate-500 sm:text-sm">
              Generate a 7-day cached short link and inspect live L1/L2/Postgres resolution latency.
            </p>
          </div>
          <span class="font-mono text-[11px] text-slate-500">POST /shorten</span>
        </div>

        <!-- Unified Input & Primary CTA Group -->
        <form id="shortenForm" onsubmit="handleShorten(event)" novalidate>
          <div class="flex flex-col gap-2 sm:flex-row sm:items-stretch sm:gap-0">
            <div class="relative flex flex-1 items-center">
              <i data-lucide="link-2" class="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-500"></i>
              <input
                type="url"
                id="longUrlInput"
                aria-label="Destination URL"
                placeholder="https://github.com/makx-dev/Qrew"
                required
                value="https://github.com/makx-dev/Qrew"
                class="w-full rounded-lg border border-slate-800 bg-slate-900 py-2.5 pl-10 pr-4 font-mono text-xs text-white placeholder-slate-500 transition-colors focus:border-blue-500 focus:outline-none sm:rounded-r-none sm:border-r-0 sm:text-sm"
              />
            </div>
            <button
              type="submit"
              id="shortenBtn"
              class="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-blue-500 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/40 disabled:cursor-not-allowed disabled:opacity-50 sm:rounded-l-none sm:text-sm"
            >
              <i data-lucide="zap" class="h-4 w-4"></i>
              <span>Shorten URL</span>
            </button>
          </div>

          <!-- Inline Validation / Network Error -->
          <div
            id="formError"
            class="mt-3 hidden items-center gap-2 rounded-lg border border-slate-800 border-l-2 border-l-blue-500 bg-slate-900 px-3.5 py-2 text-xs text-slate-300"
          >
            <i data-lucide="alert-circle" class="h-3.5 w-3.5 shrink-0 text-blue-500"></i>
            <span id="formErrorText"></span>
          </div>
        </form>

        <!-- Interactive Inspection Results Bench -->
        <div
          id="resultBox"
          class="mt-6 hidden rounded-xl border border-slate-800 bg-slate-950 p-4 sm:p-5"
        >
          <!-- Generated Link & Segmented Actions -->
          <div class="flex flex-col gap-4 border-b border-slate-800 pb-4 lg:flex-row lg:items-center lg:justify-between">
            <div class="min-w-0">
              <div class="flex items-center gap-2">
                <span class="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                  Active Link
                </span>
                <span class="rounded-full border border-slate-800 bg-slate-900 px-2 py-0.5 text-[10px] font-medium text-slate-300">
                  7-Day TTL
                </span>
              </div>
              <a
                href="#"
                id="shortLinkAnchor"
                target="_blank"
                rel="noreferrer"
                class="mt-1 block truncate font-mono text-sm font-semibold text-blue-500 transition-colors hover:text-blue-400 hover:underline sm:text-base"
              ></a>
            </div>

            <div class="flex flex-wrap items-center gap-2">
              <!-- Link Actions Segmented Group -->
              <div class="inline-flex overflow-hidden rounded-lg border border-slate-800 divide-x divide-slate-800">
                <button
                  type="button"
                  id="copyActiveBtn"
                  onclick="copyShortLink()"
                  class="inline-flex items-center gap-1.5 bg-transparent px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
                >
                  <i data-lucide="copy" class="h-3.5 w-3.5 text-slate-500"></i>
                  <span>Copy</span>
                </button>
                <a
                  href="#"
                  id="realRedirectBtn"
                  target="_blank"
                  rel="noreferrer"
                  class="inline-flex items-center gap-1.5 bg-transparent px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
                >
                  <i data-lucide="external-link" class="h-3.5 w-3.5 text-slate-500"></i>
                  <span>302 Redirect</span>
                </a>
              </div>

              <!-- Cache Tier Benchmark Segmented Group -->
              <div class="inline-flex flex-wrap overflow-hidden rounded-lg border border-slate-800 divide-x divide-slate-800">
                <button
                  type="button"
                  onclick="runInspectionHit()"
                  title="Test normal lookup (hits L1 Memory)"
                  class="inline-flex items-center gap-1.5 bg-blue-500 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-600"
                >
                  <i data-lucide="zap" class="h-3.5 w-3.5"></i>
                  <span>Hit L1</span>
                </button>
                <button
                  type="button"
                  onclick="runInspectionHit('L1')"
                  title="Flush L1 memory cache and hit L2 Redis"
                  class="inline-flex items-center gap-1.5 bg-transparent px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
                >
                  <i data-lucide="refresh-cw" class="h-3.5 w-3.5 text-slate-500"></i>
                  <span>Flush L1 → L2</span>
                </button>
                <button
                  type="button"
                  onclick="runInspectionHit('L2')"
                  title="Flush L1 & Redis and hit PostgreSQL"
                  class="inline-flex items-center gap-1.5 bg-transparent px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
                >
                  <i data-lucide="database" class="h-3.5 w-3.5 text-slate-500"></i>
                  <span>Flush L1+L2 → PG</span>
                </button>
              </div>
            </div>
          </div>

          <!-- Real-Time Measured Telemetry -->
          <div class="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
            <div class="rounded-xl border border-slate-800 bg-slate-900/50 p-3.5">
              <div class="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                Resolution Tier
              </div>
              <div id="telemetryTier" class="mt-2 font-mono text-sm font-semibold text-white">-</div>
            </div>
            <div class="rounded-xl border border-slate-800 bg-slate-900/50 p-3.5">
              <div class="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                Measured Latency
              </div>
              <div id="telemetryLatency" class="mt-2 font-mono text-lg font-bold tabular-nums text-blue-500">-</div>
            </div>
            <div class="rounded-xl border border-slate-800 bg-slate-900/50 p-3.5">
              <div class="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                Buffered in Redis
              </div>
              <div id="telemetryBuffered" class="mt-2 font-mono text-lg font-bold tabular-nums text-white">-</div>
            </div>
            <div class="rounded-xl border border-slate-800 bg-slate-900/50 p-3.5">
              <div class="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                Persisted in DB
              </div>
              <div id="telemetryPersisted" class="mt-2 font-mono text-lg font-bold tabular-nums text-white">-</div>
            </div>
          </div>

          <p class="mt-3.5 text-xs leading-relaxed text-slate-500">
            <span class="font-medium text-slate-300">Tier testing:</span>
            Evict L1 to verify L2 Redis resolution, or evict both L1 &amp; L2 to observe Neon PostgreSQL fallback. Click counts sync asynchronously via BullMQ.
          </p>
        </div>
      </section>

      <!-- Session Links Data Table Section -->
      <section id="sessionLinksSection" class="hidden rounded-xl border border-slate-800 bg-slate-900/50 p-5 sm:p-7">
        <div class="flex flex-col gap-2 border-b border-slate-800 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 class="text-base font-semibold tracking-tight text-white sm:text-lg">
              Session Links
            </h2>
            <p class="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
              <i data-lucide="shield-check" class="h-3.5 w-3.5 shrink-0 text-blue-500"></i>
              <span>Privacy guard active — only links from your current browser session appear here.</span>
            </p>
          </div>
          <span id="linksCountBadge" class="w-fit rounded-full border border-slate-800 bg-slate-900 px-2.5 py-1 font-mono text-[11px] text-slate-300">
            0 links
          </span>
        </div>

        <!-- Desktop Table View -->
        <div class="mt-2 hidden overflow-x-auto md:block">
          <table class="w-full border-collapse text-left">
            <thead>
              <tr class="border-b border-slate-800 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <th class="py-3 pr-4">Short Code</th>
                <th class="px-4 py-3">Original Destination</th>
                <th class="px-4 py-3">Type</th>
                <th class="py-3 pl-4 text-right">Inspect</th>
              </tr>
            </thead>
            <tbody id="sessionLinksTableBody" class="divide-y divide-slate-800 text-sm">
              <!-- Populated via JavaScript -->
            </tbody>
          </table>
        </div>

        <!-- Mobile Card-Based List View -->
        <div id="sessionLinksMobileList" class="mt-4 space-y-3 md:hidden">
          <!-- Populated via JavaScript -->
        </div>
      </section>
    </main>

    <!-- Footer -->
    <footer class="mt-10 flex flex-col items-center justify-between gap-2 border-t border-slate-800 pt-6 text-center text-xs text-slate-500 sm:flex-row sm:text-left">
      <p>CacheCut · Embedded BullMQ Zero-Loss Click Persistence</p>
      <p>Links expire after 7 days in this free-tier sandbox</p>
    </footer>
  </div>

  <!-- Subtle Floating Toast -->
  <div
    id="toast"
    role="status"
    aria-live="polite"
    class="pointer-events-none fixed bottom-5 right-5 z-50 flex translate-y-2 items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-3.5 py-2 text-xs font-medium text-white opacity-0 shadow-xl transition-all duration-200"
  >
    <i data-lucide="check-circle-2" class="h-3.5 w-3.5 text-blue-500"></i>
    <span id="toastMessage">Copied to clipboard</span>
  </div>

  <script>
    lucide.createIcons();

    let currentCode = null;
    let toastTimer = null;

    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function showToast(message) {
      const toast = document.getElementById('toast');
      const msgEl = document.getElementById('toastMessage');
      msgEl.textContent = message;
      toast.classList.remove('opacity-0', 'translate-y-2');
      toast.classList.add('opacity-100', 'translate-y-0');

      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-2');
        toast.classList.remove('opacity-100', 'translate-y-0');
      }, 2200);
    }

    function showFormError(message) {
      const errBox = document.getElementById('formError');
      const errText = document.getElementById('formErrorText');
      if (!message) {
        errBox.classList.add('hidden');
        errBox.classList.remove('flex');
        return;
      }
      errText.textContent = message;
      errBox.classList.remove('hidden');
      errBox.classList.add('flex');
    }

    function getSessionLinks() {
      try {
        const stored = sessionStorage.getItem('cachecut_links');
        return stored ? JSON.parse(stored) : [];
      } catch {
        return [];
      }
    }

    function saveSessionLink(code, url) {
      try {
        const list = getSessionLinks();
        if (!list.some((item) => item.shortCode === code)) {
          list.unshift({ shortCode: code, ogUrl: url, type: 'This Session' });
          sessionStorage.setItem('cachecut_links', JSON.stringify(list.slice(0, 10)));
        }
      } catch {}
    }

    function getBadgeClasses(type) {
      if (type === 'This Session') {
        return 'border-blue-500/30 bg-blue-500/10 text-blue-400';
      }
      return 'border-slate-800 bg-slate-900 text-slate-300';
    }

    function renderLinksTable() {
      const section = document.getElementById('sessionLinksSection');
      const tbody = document.getElementById('sessionLinksTableBody');
      const mobileList = document.getElementById('sessionLinksMobileList');
      const countBadge = document.getElementById('linksCountBadge');
      const sessionList = getSessionLinks();

      if (sessionList.length === 0) {
        section.classList.add('hidden');
        tbody.innerHTML = '';
        mobileList.innerHTML = '';
        countBadge.textContent = '0 links';
        return;
      }

      section.classList.remove('hidden');
      countBadge.textContent = sessionList.length + (sessionList.length === 1 ? ' link' : ' links');

      tbody.innerHTML = sessionList
        .map((u) => {
          const safeCode = escapeHtml(u.shortCode);
          const safeUrl = escapeHtml(u.ogUrl);
          const safeType = escapeHtml(u.type);
          const badgeClass = getBadgeClasses(u.type);
          return \`
            <tr class="group transition-colors hover:bg-slate-800/40">
              <td class="whitespace-nowrap py-3.5 pr-4">
                <div class="inline-flex items-center gap-1.5">
                  <a
                    href="/\${safeCode}"
                    target="_blank"
                    rel="noreferrer"
                    class="font-mono text-xs font-semibold text-blue-500 transition-colors hover:text-blue-400 hover:underline sm:text-[13px]"
                  >/\${safeCode}</a>
                  <button
                    type="button"
                    onclick="copyCodeUrl('\${safeCode}', this)"
                    title="Copy short URL"
                    aria-label="Copy /\${safeCode}"
                    class="rounded-md p-1 text-slate-500 transition-colors hover:bg-slate-800 hover:text-slate-200"
                  >
                    <i data-lucide="copy" class="h-3.5 w-3.5"></i>
                  </button>
                </div>
              </td>
              <td class="max-w-xs px-4 py-3.5 lg:max-w-md">
                  <a
                    href="\${safeUrl}"
                    target="_blank"
                    rel="noreferrer"
                    title="\${safeUrl}"
                    class="block truncate font-mono text-xs text-slate-500 transition-colors hover:text-slate-300"
                  >\${safeUrl}</a>
              </td>
              <td class="whitespace-nowrap px-4 py-3.5">
                <span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium \${badgeClass}">
                  \${safeType}
                </span>
              </td>
              <td class="whitespace-nowrap py-3.5 pl-4 text-right">
                <button
                  type="button"
                  onclick="selectCode('\${safeCode}')"
                  title="Inspect cache tiers for /\${safeCode}"
                  class="inline-flex items-center gap-1.5 rounded-lg border border-transparent px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-all hover:border-slate-700/80 hover:bg-slate-800 hover:text-white"
                >
                  <i data-lucide="eye" class="h-3.5 w-3.5 text-slate-400"></i>
                  <span>Inspect</span>
                </button>
              </td>
            </tr>
          \`;
        })
        .join('');

      mobileList.innerHTML = sessionList
        .map((u) => {
          const safeCode = escapeHtml(u.shortCode);
          const safeUrl = escapeHtml(u.ogUrl);
          const safeType = escapeHtml(u.type);
          const badgeClass = getBadgeClasses(u.type);
          return \`
            <div class="rounded-xl border border-slate-800 bg-slate-900/50 p-4 transition-colors hover:border-slate-700">
              <div class="flex items-center justify-between gap-2">
                <div class="inline-flex min-w-0 items-center gap-1.5">
                  <a
                    href="/\${safeCode}"
                    target="_blank"
                    rel="noreferrer"
                    class="truncate font-mono text-sm font-semibold text-blue-500 hover:text-blue-400 hover:underline"
                  >/\${safeCode}</a>
                  <button
                    type="button"
                    onclick="copyCodeUrl('\${safeCode}', this)"
                    title="Copy short URL"
                    aria-label="Copy /\${safeCode}"
                    class="rounded-md p-1 text-slate-500 transition-colors hover:bg-slate-800 hover:text-white"
                  >
                    <i data-lucide="copy" class="h-3.5 w-3.5"></i>
                  </button>
                </div>
                <span class="shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-medium \${badgeClass}">
                  \${safeType}
                </span>
              </div>
              <p class="mt-2 truncate font-mono text-xs text-slate-500" title="\${safeUrl}">
                \${safeUrl}
              </p>
              <div class="mt-3 flex justify-end border-t border-slate-800 pt-2.5">
                <button
                  type="button"
                  onclick="selectCode('\${safeCode}')"
                  class="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-transparent px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
                >
                  <i data-lucide="eye" class="h-3.5 w-3.5 text-slate-500"></i>
                  <span>Inspect Tiers</span>
                </button>
              </div>
            </div>
          \`;
        })
        .join('');

      lucide.createIcons();
    }

    renderLinksTable();

    async function handleShorten(e) {
      e.preventDefault();
      showFormError('');
      const input = document.getElementById('longUrlInput');
      const btn = document.getElementById('shortenBtn');
      const url = input.value.trim();

      if (!url) {
        showFormError('Please enter a valid http:// or https:// URL.');
        return;
      }

      btn.disabled = true;
      btn.innerHTML = '<i data-lucide="loader-2" class="h-4 w-4 animate-spin-slow"></i><span>Shortening...</span>';
      lucide.createIcons();

      try {
        const res = await fetch('/shorten', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ og_url: url })
        });
        const data = await res.json();

        if (!res.ok) {
          showFormError(data.error || 'Failed to shorten URL.');
          return;
        }

        saveSessionLink(data.shortCode, data.ogUrl);
        renderLinksTable();
        displayShortCode(data.shortCode);
        await runInspectionHit();
      } catch (err) {
        showFormError('Network error shortening URL: ' + err.message);
      } finally {
        btn.disabled = false;
        btn.innerHTML = '<i data-lucide="zap" class="h-4 w-4"></i><span>Shorten URL</span>';
        lucide.createIcons();
      }
    }

    function displayShortCode(code) {
      currentCode = code;
      const fullUrl = window.location.origin + '/' + code;
      const box = document.getElementById('resultBox');
      const anchor = document.getElementById('shortLinkAnchor');
      const redirectBtn = document.getElementById('realRedirectBtn');

      anchor.textContent = fullUrl;
      anchor.href = fullUrl;
      redirectBtn.href = fullUrl;
      box.classList.remove('hidden');
    }

    function setTierBadge(tier) {
      const tierEl = document.getElementById('telemetryTier');
      const styles = {
        L1: 'inline-flex items-center rounded-md border border-blue-500/30 bg-blue-500/10 px-2.5 py-0.5 text-xs font-semibold text-blue-400',
        L2: 'inline-flex items-center rounded-md border border-slate-700 bg-slate-800/80 px-2.5 py-0.5 text-xs font-semibold text-white',
        PG: 'inline-flex items-center rounded-md border border-slate-800 bg-slate-900 px-2.5 py-0.5 text-xs font-semibold text-slate-300',
      };
      const labels = {
        L1: 'L1 Memory (<1ms)',
        L2: 'L2 Redis (~2ms)',
        PG: 'PG Fallback (~25ms)',
      };
      tierEl.className = 'mt-2 font-mono ' + (styles[tier] || 'text-sm text-slate-300');
      tierEl.textContent = labels[tier] || tier;
    }

    async function runInspectionHit(flushTier) {
      if (!currentCode) return;
      const url = flushTier
        ? '/api/demo/hit/' + encodeURIComponent(currentCode) + '?flush=' + encodeURIComponent(flushTier)
        : '/api/demo/hit/' + encodeURIComponent(currentCode);

      try {
        const res = await fetch(url, { method: 'POST' });
        const data = await res.json();

        if (!res.ok) {
          const tierEl = document.getElementById('telemetryTier');
          tierEl.className = 'mt-2 font-mono text-xs font-semibold text-slate-300';
          tierEl.textContent = data.error || 'Not Found';
          return;
        }

        setTierBadge(data.tier);
        document.getElementById('telemetryLatency').textContent = data.latencyMs + ' ms';
        document.getElementById('telemetryBuffered').textContent = data.bufferedClicks;
        document.getElementById('telemetryPersisted').textContent = data.persistedClicks;
      } catch (err) {
        console.error('Inspection failed:', err);
      }
    }

    function selectCode(code) {
      displayShortCode(code);
      runInspectionHit();
      document.getElementById('resultBox').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function copyTextWithFeedback(text, btnEl) {
      navigator.clipboard.writeText(text).then(() => {
        showToast('Copied ' + text);
        if (btnEl) {
          const originalHtml = btnEl.innerHTML;
          btnEl.innerHTML = '<i data-lucide="check" class="h-3.5 w-3.5 text-blue-500"></i>' + (btnEl.querySelector('span') ? '<span>Copied</span>' : '');
          lucide.createIcons();
          setTimeout(() => {
            btnEl.innerHTML = originalHtml;
            lucide.createIcons();
          }, 1500);
        }
      });
    }

    function copyShortLink() {
      const anchor = document.getElementById('shortLinkAnchor');
      const btn = document.getElementById('copyActiveBtn');
      copyTextWithFeedback(anchor.textContent, btn);
    }

    function copyCodeUrl(code, btnEl) {
      const fullUrl = window.location.origin + '/' + code;
      copyTextWithFeedback(fullUrl, btnEl);
    }

    // Auto-refresh click counters every 5 seconds while inspecting a link
    setInterval(() => {
      if (currentCode) {
        fetch('/api/demo/hit/' + encodeURIComponent(currentCode), { method: 'POST' })
          .then((r) => r.json())
          .then((d) => {
            if (d && d.bufferedClicks !== undefined) {
              document.getElementById('telemetryBuffered').textContent = d.bufferedClicks;
              document.getElementById('telemetryPersisted').textContent = d.persistedClicks;
            }
          })
          .catch(() => {});
      }
    }, 5000);
  </script>
</body>
</html>`;
}
