function svgUri(svg) {
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg.trim())}`;
}

const ART_DIA = svgUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 480">
  <rect width="800" height="480" fill="#ffffff"/>
  <rect width="800" height="38" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1"/>
  <circle cx="20" cy="19" r="5" fill="#ef4444"/>
  <circle cx="34" cy="19" r="5" fill="#f59e0b"/>
  <circle cx="48" cy="19" r="5" fill="#10b981"/>
  <rect x="75" y="8" width="560" height="22" rx="4" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="90" y="23" font-family="sans-serif" font-size="11" fill="#64748b">diabrowser.com - Dia Browser Gallery | Dia for Windows</text>
  <rect x="710" y="8" width="60" height="22" rx="4" fill="#0284c7"/>
  <text x="740" y="23" font-family="sans-serif" font-weight="700" font-size="10" fill="#ffffff" text-anchor="middle">Get Dia</text>
  <rect x="315" y="65" width="170" height="26" rx="13" fill="#0f172a"/>
  <text x="400" y="82" font-family="sans-serif" font-size="10" font-weight="600" fill="#ffffff" text-anchor="middle">What's New &#8226; Apps &#8226; Security</text>
  <text x="400" y="145" font-family="sans-serif" font-weight="800" font-size="28" fill="#111827" text-anchor="middle">Sharper focus, synced everywhere</text>
  <rect x="360" y="165" width="80" height="18" rx="4" fill="#38bdf8"/>
  <text x="400" y="177" font-family="sans-serif" font-size="9" font-weight="800" fill="#0f172a" text-anchor="middle">ALL NEW v1.1.0</text>
  <text x="400" y="215" font-family="sans-serif" font-size="13" fill="#64748b" text-anchor="middle">Dia 1.1.0 brings Focus Mode, cross-device sync, and faster workspace switching.</text>
  <rect x="100" y="250" width="280" height="85" rx="6" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="115" y="275" font-family="sans-serif" font-weight="800" font-size="13" fill="#111827">Refreshed Branding</text>
  <text x="115" y="295" font-family="sans-serif" font-size="10" fill="#64748b">Cleaner tab artwork, compact dialogs, and</text>
  <text x="115" y="310" font-family="sans-serif" font-size="10" fill="#64748b">a crisp new workspace switcher.</text>
  <rect x="420" y="250" width="280" height="85" rx="6" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="435" y="275" font-family="sans-serif" font-weight="800" font-size="13" fill="#111827">Focus Mode</text>
  <text x="435" y="295" font-family="sans-serif" font-size="10" fill="#64748b">Hides chrome and tabs for distraction-free</text>
  <text x="435" y="310" font-family="sans-serif" font-size="10" fill="#64748b">reading with hover controls.</text>
  <rect x="100" y="355" width="280" height="85" rx="6" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="115" y="380" font-family="sans-serif" font-weight="800" font-size="13" fill="#111827">Windows Sync</text>
  <text x="115" y="400" font-family="sans-serif" font-size="10" fill="#64748b">Syncs profiles and open tabs seamlessly</text>
  <text x="115" y="415" font-family="sans-serif" font-size="10" fill="#64748b">across Windows and macOS.</text>
  <rect x="420" y="355" width="280" height="85" rx="6" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="435" y="380" font-family="sans-serif" font-weight="800" font-size="13" fill="#111827">Morning Brief</text>
  <text x="435" y="400" font-family="sans-serif" font-size="10" fill="#64748b">Daily digest of updated tabs, saved links,</text>
  <text x="435" y="415" font-family="sans-serif" font-size="10" fill="#64748b">and pending reading items.</text>
</svg>
`);

const ART_ANDROID = svgUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
  <rect width="800" height="500" fill="#fcd34d"/>
  <circle cx="170" cy="145" r="46" fill="#ffffff"/>
  <circle cx="170" cy="145" r="4" fill="#111827"/>
  <line x1="170" y1="145" x2="170" y2="115" stroke="#111827" stroke-width="4" stroke-linecap="round"/>
  <line x1="170" y1="145" x2="192" y2="145" stroke="#111827" stroke-width="4" stroke-linecap="round"/>
  <path d="M120 420 L138 320 L194 320 L212 420 Z" fill="#e11d48"/>
  <circle cx="155" cy="295" r="24" fill="#059669"/>
  <circle cx="178" cy="268" r="24" fill="#059669"/>
  <circle cx="145" cy="240" r="22" fill="#059669"/>
  <circle cx="172" cy="218" r="22" fill="#059669"/>
  <circle cx="495" cy="285" r="80" fill="#fed7aa"/>
  <path d="M415 270 C415 180 575 180 575 270 C575 320 550 350 535 365 C535 365 520 350 520 320 C520 285 470 285 470 320 C470 350 455 365 455 365 C440 350 415 320 415 270 Z" fill="#e11d48"/>
  <circle cx="470" cy="278" r="7" fill="#111827"/>
  <circle cx="520" cy="278" r="7" fill="#111827"/>
  <path d="M480 305 Q495 320 510 305" stroke="#111827" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M395 420 L435 355 L555 355 L595 420 Z" fill="#ffffff"/>
  <rect x="430" y="365" width="130" height="80" rx="8" fill="#ffffff" stroke="#e5e7eb" stroke-width="4"/>
  <circle cx="495" cy="398" r="15" fill="#10b981"/>
  <rect x="483" y="402" width="24" height="20" rx="3" fill="#10b981"/>
  <circle cx="645" cy="305" r="52" fill="#bae6fd" opacity="0.88"/>
  <ellipse cx="645" cy="264" rx="38" ry="11" fill="#ffffff" opacity="0.65"/>
  <ellipse cx="648" cy="308" rx="15" ry="9" fill="#f97316"/>
  <polygon points="660,308 674,298 674,318" fill="#f97316"/>
  <rect x="650" y="390" width="76" height="16" rx="2" fill="#3b82f6"/>
  <rect x="658" y="406" width="72" height="16" rx="2" fill="#10b981"/>
  <rect x="0" y="420" width="800" height="80" fill="#fbbf24"/>
  <line x1="0" y1="420" x2="800" y2="420" stroke="#d97706" stroke-width="4"/>
  <text x="64" y="468" font-family="sans-serif" font-weight="900" font-size="28" fill="#111827" letter-spacing="2">QUICKFEVER</text>
</svg>
`);

const ART_DNS = svgUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400">
  <rect width="640" height="400" fill="#0f172a"/>
  <circle cx="520" cy="80" r="140" fill="#1d4ed8" opacity="0.22"/>
  <circle cx="110" cy="330" r="120" fill="#e00613" opacity="0.18"/>
  <rect x="52" y="54" width="536" height="292" rx="16" fill="#1e293b" stroke="#334155" stroke-width="2"/>
  <text x="88" y="114" font-family="sans-serif" font-weight="800" font-size="26" fill="#f8fafc">Public DNS Benchmarks</text>
  <text x="88" y="142" font-family="sans-serif" font-size="14" fill="#94a3b8">Average lookup latency across desktop &amp; mobile</text>
  <text x="88" y="196" font-family="monospace" font-size="15" fill="#cbd5e1">1.1.1.1</text>
  <rect x="190" y="182" width="320" height="18" rx="4" fill="#334155"/>
  <rect x="190" y="182" width="290" height="18" rx="4" fill="#38bdf8"/>
  <text x="524" y="196" font-family="monospace" font-size="13" fill="#e2e8f0">12ms</text>
  <text x="88" y="242" font-family="monospace" font-size="15" fill="#cbd5e1">8.8.8.8</text>
  <rect x="190" y="228" width="320" height="18" rx="4" fill="#334155"/>
  <rect x="190" y="228" width="248" height="18" rx="4" fill="#22c55e"/>
  <text x="524" y="242" font-family="monospace" font-size="13" fill="#e2e8f0">18ms</text>
  <text x="88" y="288" font-family="monospace" font-size="15" fill="#cbd5e1">9.9.9.9</text>
  <rect x="190" y="274" width="320" height="18" rx="4" fill="#334155"/>
  <rect x="190" y="274" width="215" height="18" rx="4" fill="#f59e0b"/>
  <text x="524" y="288" font-family="monospace" font-size="13" fill="#e2e8f0">23ms</text>
</svg>
`);

const ART_FIREFOX = svgUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400">
  <rect width="640" height="400" fill="#f8fafc"/>
  <rect x="44" y="48" width="552" height="304" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="2"/>
  <rect x="76" y="88" width="220" height="24" rx="4" fill="#e2e8f0"/>
  <rect x="76" y="130" width="160" height="40" rx="6" fill="#2563eb"/>
  <text x="156" y="156" font-family="sans-serif" font-weight="700" font-size="15" fill="#ffffff" text-anchor="middle">Offline Installer</text>
  <rect x="76" y="196" width="220" height="14" rx="3" fill="#cbd5e1"/>
  <rect x="76" y="222" width="180" height="14" rx="3" fill="#e2e8f0"/>
  <rect x="76" y="248" width="200" height="14" rx="3" fill="#e2e8f0"/>
  <circle cx="445" cy="200" r="88" fill="#fff7ed" stroke="#fed7aa" stroke-width="3"/>
  <circle cx="445" cy="200" r="56" fill="#ff7a00"/>
  <circle cx="445" cy="200" r="24" fill="#1d4ed8"/>
</svg>
`);

const ART_MI = svgUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400">
  <rect width="640" height="400" fill="#f1f5f9"/>
  <rect x="230" y="110" width="180" height="180" rx="42" fill="#ff6900"/>
  <path d="M276 164 h24 v44 h30 v-44 h24 v72 h-24 v-28 h-16 v28 h-38 z" fill="#ffffff"/>
</svg>
`);

const ART_VPN = svgUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400">
  <rect width="640" height="400" fill="#1e293b"/>
  <rect x="85" y="48" width="470" height="290" rx="12" fill="#0f172a" stroke="#334155" stroke-width="4"/>
  <rect x="110" y="72" width="420" height="236" rx="4" fill="#0284c7"/>
  <path d="M320 112 L374 142 V206 C374 238 350 264 320 278 C290 264 266 238 266 206 V142 Z" fill="#ffffff"/>
  <path d="M320 132 L356 152 V204 C356 226 340 245 320 256 C300 245 284 226 284 204 V152 Z" fill="#0284c7"/>
  <text x="320" y="205" font-family="sans-serif" font-weight="900" font-size="22" fill="#ffffff" text-anchor="middle">VPN</text>
</svg>
`);

const ART_CMD = svgUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400">
  <rect width="640" height="400" fill="#0f172a"/>
  <rect width="640" height="42" fill="#1e293b"/>
  <text x="24" y="27" font-family="monospace" font-size="16" fill="#94a3b8">Administrator: Command Prompt</text>
  <text x="32" y="96" font-family="monospace" font-size="18" fill="#22c55e">Microsoft Windows [Version 10.0.22631]</text>
  <text x="32" y="130" font-family="monospace" font-size="18" fill="#cbd5e1">(c) Microsoft Corporation. All rights reserved.</text>
  <text x="32" y="182" font-family="monospace" font-size="20" fill="#f8fafc">C:\\Windows\\System32&gt; _</text>
  <rect x="210" y="102" width="230" height="205" rx="10" fill="#18181b" stroke="#3f3f46" stroke-width="3"/>
  <rect x="226" y="122" width="198" height="36" rx="5" fill="#27272a"/>
  <text x="244" y="146" font-family="sans-serif" font-size="16" fill="#ffffff">Pin to taskbar</text>
  <text x="244" y="192" font-family="sans-serif" font-size="16" fill="#a1a1aa">Run as administrator</text>
  <text x="244" y="236" font-family="sans-serif" font-size="16" fill="#a1a1aa">Open file location</text>
  <text x="244" y="280" font-family="sans-serif" font-size="16" fill="#ef4444">Uninstall</text>
</svg>
`);

const ART_STREAM = svgUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400">
  <rect width="640" height="400" fill="#f8fafc"/>
  <rect width="640" height="58" fill="#0284c7"/>
  <text x="32" y="38" font-family="sans-serif" font-weight="700" font-size="20" fill="#ffffff">Applications (2)</text>
  <rect x="64" y="110" width="220" height="220" rx="14" fill="#1e293b"/>
  <rect x="122" y="160" width="104" height="68" rx="6" fill="#38bdf8"/>
  <text x="174" y="286" font-family="sans-serif" font-weight="700" font-size="20" fill="#ffffff" text-anchor="middle">Desktop</text>
  <rect x="356" y="110" width="220" height="220" rx="14" fill="#1e293b"/>
  <circle cx="466" cy="196" r="38" fill="#0284c7"/>
  <text x="466" y="286" font-family="sans-serif" font-weight="700" font-size="20" fill="#ffffff" text-anchor="middle">Big Picture</text>
</svg>
`);

const ART_WIN11 = svgUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#1d4ed8"/>
    </linearGradient>
  </defs>
  <rect width="640" height="400" fill="url(#bg)"/>
  <rect x="242" y="118" width="72" height="72" rx="6" fill="#60a5fa"/>
  <rect x="326" y="118" width="72" height="72" rx="6" fill="#93c5fd"/>
  <rect x="242" y="202" width="72" height="72" rx="6" fill="#38bdf8"/>
  <rect x="326" y="202" width="72" height="72" rx="6" fill="#bfdbfe"/>
  <text x="320" y="328" font-family="sans-serif" font-weight="800" font-size="20" fill="#ffffff" text-anchor="middle">Windows 11 27H2 ISO</text>
</svg>
`);

export const SAMPLE_BLOG = {
  title: 'QUICKFEVER',
  pageTitle: 'Quickfever — Technology, Guides & Software',
  homepageUrl: '/live?view=home',
  searchUrl: '/live',
  languageDirection: 'ltr',
  canonicalUrl: 'https://www.quickfever.com/',
  metaDescription: 'Technology tutorials, software reviews, operating systems, and practical guides.',
};

export const SAMPLE_POSTS = [
  {
    id: 'android-os',
    title: '12 Best Android OS for PC 2026 Edition',
    url: '/live?view=post&post=android-os',
    date: 'November 18, 2026',
    lastUpdated: 'November 20, 2026',
    dateIso: '2026-11-18T09:00:00Z',
    lastUpdatedIso: '2026-11-20T14:30:00Z',
    snippet:
      'Do you want to run Android OS on your PC? Whether you need it for testing apps, playing mobile games on a larger display, or reviving an older laptop, here are the top picks tested in 2026.',
    featuredImage: ART_ANDROID,
    labels: [
      { name: 'Alternative OS', url: '/live?view=label&label=Alternative%20OS' },
      { name: 'Computing', url: '/live?view=label&label=Computing' },
    ],
    author: { name: 'Dev Mimrot', profileUrl: '/live?view=home' },
    allowComments: true,
    allowNewComments: true,
    commentFormIframeSrc: '/__mock-comment-form',
    comments: [
      {
        anchorName: 'c1',
        author: 'Rohan Sharma',
        timestamp: 'November 19, 2026 at 10:14 AM',
        body: 'Bliss OS ran super smoothly on my spare ThinkPad. Thanks for keeping the list updated!',
      },
      {
        anchorName: 'c2',
        author: 'Elena Vance',
        timestamp: 'November 20, 2026 at 4:42 PM',
        body: 'Would love a follow-up comparing battery life between FydeOS and Bliss OS.',
      },
    ],
    body: `
      <p>Running Android natively on desktop hardware has matured dramatically. Modern x86 builds ship with hardware-accelerated graphics, window resizing, and keyboard mapping right out of the box.</p>
      <h2>Top Picks for Everyday Use</h2>
      <p>If you want the closest experience to a desktop operating system with Android app compatibility, start with Bliss OS or PrimeOS. Both include reliable Intel and AMD driver stacks.</p>
      <blockquote>"Before dual-booting, test your chosen image from a live USB stick to verify Wi-Fi, audio, and touchpad responsiveness."</blockquote>
      <h3>Recommended Minimum Specs</h3>
      <ul>
        <li><strong>CPU:</strong> Dual-core 64-bit Intel or AMD processor with virtualization support</li>
        <li><strong>RAM:</strong> 4 GB minimum (8 GB recommended for multitasking)</li>
        <li><strong>Storage:</strong> 32 GB free SSD space for smooth app caching</li>
      </ul>
    `,
  },
  {
    id: 'dia-browser',
    title: 'Dia Browser Guide: Features, AI Tools, and What Happens to Arc',
    url: '/live?view=post&post=dia-browser',
    date: 'November 13, 2026',
    lastUpdated: 'November 16, 2026',
    dateIso: '2026-11-13T08:00:00Z',
    lastUpdatedIso: '2026-11-16T11:15:00Z',
    snippet:
      'A practical guide to Dia Browser by The Browser Company. Learn how its multi-tab AI reasoning, Morning Brief, and Arc migration wizard work.',
    featuredImage: ART_DIA,
    labels: [
      { name: 'Apps & Software', url: '/live?view=label&label=Apps%20%26%20Software' },
    ],
    author: { name: 'Dev Mimrot', profileUrl: '/live?view=home' },
    allowComments: true,
    allowNewComments: true,
    commentFormIframeSrc: '/__mock-comment-form',
    comments: [
      {
        anchorName: 'c3',
        author: 'Maya Patel',
        timestamp: 'November 14, 2026 at 9:05 AM',
        body: 'The migration wizard ported all my Arc pinned tabs without losing a single workspace.',
      },
    ],
    body: `
      <p>The Browser Company has officially unveiled Dia, their next-generation AI-first web browser designed to rethink how we work with information online. While Arc revolutionized tab organization with Spaces and vertical sidebars, Dia focuses on proactive synthesis.</p>
      <h2>Multi-Tab AI Reasoning</h2>
      <p>Unlike traditional browser extensions that summarize a single page, Dia synthesizes context across multiple open tabs at once. Comparing specs, documentation, or travel options happens in one unified view.</p>
      <blockquote>"Dia is not just a browser with a chatbot taped onto the sidebar. It is built from the ground up so the tools understand your ongoing tasks."</blockquote>
      <h2>The Morning Brief &amp; Migration From Arc</h2>
      <p>For existing Arc users, the automated Migration Wizard ports Spaces, Pinned Tabs, and Profiles seamlessly into Dia.</p>
      <h3>What Changes After Importing</h3>
      <ul>
        <li><strong>Spaces to Channels:</strong> Favorite workspaces convert into reactive channels.</li>
        <li><strong>Morning Brief:</strong> A quick digest summarizing newly updated tabs.</li>
        <li><strong>Keyboard shortcuts:</strong> Fully compatible with Arc's command palette.</li>
      </ul>
      <pre><code>dia --import-profile=arc --sync-spaces=true</code></pre>
    `,
  },
  {
    id: 'cmd-pin',
    title: 'How to Pin Command Prompt to Windows 11 Taskbar (And Fix PowerShell Opening)',
    url: '/live?view=post&post=cmd-pin',
    date: 'November 11, 2026',
    snippet:
      'Stop Windows Terminal from opening PowerShell every time. Here is the quick shortcut tweak to pin classic Command Prompt directly to the taskbar.',
    featuredImage: ART_CMD,
    labels: [
      { name: 'How-To Guides', url: '/live?view=label&label=How-To%20Guides' },
      { name: 'Windows', url: '/live?view=label&label=Windows' },
    ],
    author: { name: 'Dev Mimrot', profileUrl: '/live?view=home' },
    allowComments: true,
    allowNewComments: true,
    commentFormIframeSrc: '/__mock-comment-form',
    comments: [],
    body: `
      <p>Windows 11 routes most terminal launches through Windows Terminal, which defaults to PowerShell. If your daily workflow depends on classic Command Prompt, you can pin <code>cmd.exe</code> directly in under two minutes.</p>
      <h2>Create a Dedicated CMD Shortcut</h2>
      <ol>
        <li>Right-click the desktop and choose <strong>New &rarr; Shortcut</strong>.</li>
        <li>Enter <code>%windir%\\System32\\cmd.exe</code> as the target.</li>
        <li>Name it <strong>Command Prompt</strong>, then right-click the shortcut and choose <strong>Pin to taskbar</strong>.</li>
      </ol>
    `,
  },
  {
    id: 'sunshine-moonlight',
    title: 'How to Stream PC Games to Android TV Using Sunshine and Moonlight',
    url: '/live?view=post&post=sunshine-moonlight',
    date: 'November 16, 2026',
    snippet:
      'Turn your living room TV into a low-latency 4K game console using open-source Sunshine on your PC and Moonlight on Android TV.',
    featuredImage: ART_STREAM,
    labels: [
      { name: 'How-To Guides', url: '/live?view=label&label=How-To%20Guides' },
      { name: 'Internet & Cloud', url: '/live?view=label&label=Internet%20%26%20Cloud' },
    ],
    author: { name: 'Dev Mimrot', profileUrl: '/live?view=home' },
    allowComments: true,
    allowNewComments: true,
    commentFormIframeSrc: '/__mock-comment-form',
    comments: [],
    body: `
      <p>With Sunshine handling hardware-accelerated encoding on your host PC and Moonlight decoding on Android TV, you can stream games over your local network with near-zero perceptible input lag.</p>
      <h2>Quick Network Checklist</h2>
      <ul>
        <li>Connect your host PC via Gigabit Ethernet whenever possible.</li>
        <li>Use 5 GHz or 6 GHz Wi-Fi on your TV box if wired isn't available.</li>
        <li>Enable Game Mode on your TV to minimize display processing delay.</li>
      </ul>
    `,
  },
  {
    id: 'win11-iso',
    title: 'Windows 11 Insider Preview 29708 ISO Download 27H2 Including Updates',
    url: '/live?view=post&post=win11-iso',
    date: 'November 17, 2026',
    snippet:
      'Overview of the latest Windows 11 27H2 preview build changes, updated taskbar options, and clean ISO installation tips.',
    featuredImage: ART_WIN11,
    labels: [
      { name: 'Windows', url: '/live?view=label&label=Windows' },
      { name: 'Downloads', url: '/live?view=label&label=Downloads' },
    ],
    author: { name: 'Dev Mimrot', profileUrl: '/live?view=home' },
    allowComments: true,
    allowNewComments: true,
    commentFormIframeSrc: '/__mock-comment-form',
    comments: [],
    body: `
      <p>Insider Preview build 29708 introduces performance refinements across File Explorer, faster cold boot times, and updated system tray customization controls.</p>
      <p>Always back up important files or test preview ISOs inside a virtual machine before installing on a primary workstation.</p>
    `,
  },
  {
    id: 'dns-servers',
    title: 'Best Free and Public DNS Servers List (Windows 11, Mac & Android)',
    url: '/live?view=post&post=dns-servers',
    date: 'November 10, 2026',
    snippet:
      'Compare Cloudflare, Google, Quad9, and AdGuard DNS side by side to speed up domain lookups and improve browsing privacy.',
    featuredImage: ART_DNS,
    labels: [
      { name: 'Internet & Cloud', url: '/live?view=label&label=Internet%20%26%20Cloud' },
    ],
    author: { name: 'Dev Mimrot', profileUrl: '/live?view=home' },
    allowComments: true,
    allowNewComments: true,
    commentFormIframeSrc: '/__mock-comment-form',
    comments: [],
    body: `
      <p>Switching away from your ISP's default resolver is one of the fastest ways to cut lookup latency and enable DNS-over-HTTPS encryption across all your devices.</p>
      <ul>
        <li><strong>Cloudflare:</strong> 1.1.1.1 / 1.0.0.1 — built for speed and privacy.</li>
        <li><strong>Google DNS:</strong> 8.8.8.8 / 8.8.4.4 — high global reliability.</li>
        <li><strong>Quad9:</strong> 9.9.9.9 — automatic malware domain blocking.</li>
      </ul>
    `,
  },
  {
    id: 'firefox-tracker',
    title: 'Mozilla Firefox update tracker and offline download link',
    url: '/live?view=post&post=firefox-tracker',
    date: 'November 8, 2026',
    snippet:
      'Track the latest stable Mozilla Firefox releases, changelog highlights, and standalone offline installers for Windows and macOS.',
    featuredImage: ART_FIREFOX,
    labels: [
      { name: 'Apps & Software', url: '/live?view=label&label=Apps%20%26%20Software' },
      { name: 'Downloads', url: '/live?view=label&label=Downloads' },
    ],
    author: { name: 'Dev Mimrot', profileUrl: '/live?view=home' },
    allowComments: true,
    allowNewComments: true,
    commentFormIframeSrc: '/__mock-comment-form',
    comments: [],
    body: `
      <p>Offline installers make deploying Firefox on fresh systems or low-bandwidth connections quick and predictable. Each release bundle includes full localization packages and security patches.</p>
    `,
  },
  {
    id: 'mi-drivers',
    title: 'Download Mi Notebook Ultra & Pro Drivers (Windows 11/10)',
    url: '/live?view=post&post=mi-drivers',
    date: 'November 5, 2026',
    snippet:
      'Complete chipset, Wi-Fi, audio, and Intel Iris Xe graphics driver guide after performing a clean Windows 11 installation.',
    featuredImage: ART_MI,
    labels: [
      { name: 'Windows', url: '/live?view=label&label=Windows' },
      { name: 'Downloads', url: '/live?view=label&label=Downloads' },
    ],
    author: { name: 'Dev Mimrot', profileUrl: '/live?view=home' },
    allowComments: true,
    allowNewComments: true,
    commentFormIframeSrc: '/__mock-comment-form',
    comments: [],
    body: `
      <p>After clean-installing Windows 11 on a Mi Notebook Ultra or Pro, install the Intel chipset package first, followed by graphics, wireless, and audio drivers in order.</p>
    `,
  },
  {
    id: 'windows-vpn',
    title: '5 free and Reliable VPNs for Windows 11',
    url: '/live?view=post&post=windows-vpn',
    date: 'November 2, 2026',
    snippet:
      'Tested free VPN tiers for Windows 11 power users focusing on no-logs policies, WireGuard speed, and desktop app usability.',
    featuredImage: ART_VPN,
    labels: [
      { name: 'Apps & Software', url: '/live?view=label&label=Apps%20%26%20Software' },
    ],
    author: { name: 'Dev Mimrot', profileUrl: '/live?view=home' },
    allowComments: true,
    allowNewComments: true,
    commentFormIframeSrc: '/__mock-comment-form',
    comments: [],
    body: `
      <p>Free VPN plans can be useful on public Wi-Fi if you choose reputable providers with transparent security audits and modern WireGuard support.</p>
    `,
  },
];

export const POPULAR_POST_IDS = [
  'dia-browser',
  'dns-servers',
  'firefox-tracker',
  'mi-drivers',
  'windows-vpn',
];

export function getPopularPosts() {
  return POPULAR_POST_IDS.map((id) => SAMPLE_POSTS.find((p) => p.id === id)).filter(Boolean);
}

export function buildFeedJson(options = {}) {
  const label = String(options.label || '').trim().toLowerCase();
  const q = String(options.q || '').trim().toLowerCase();
  const maxResults = Math.min(20, Math.max(1, Number(options.maxResults) || 5));

  let filtered = SAMPLE_POSTS;
  if (label) {
    filtered = filtered.filter((p) =>
      p.labels.some((l) => l.name.toLowerCase() === label)
    );
  }
  if (q) {
    filtered = filtered.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.snippet.toLowerCase().includes(q) ||
        p.labels.some((l) => l.name.toLowerCase().includes(q))
    );
  }

  return {
    version: '1.0',
    encoding: 'UTF-8',
    feed: {
      title: { $t: SAMPLE_BLOG.title },
      entry: filtered.slice(0, maxResults).map((post) => ({
        title: { $t: post.title },
        published: { $t: post.dateIso || '2026-11-10T09:00:00Z' },
        updated: { $t: post.lastUpdatedIso || post.dateIso || '2026-11-10T09:00:00Z' },
        link: [{ rel: 'alternate', type: 'text/html', href: post.url }],
        author: [{ name: { $t: post.author.name } }],
        category: post.labels.map((l) => ({ term: l.name })),
        media$thumbnail: { url: post.featuredImage },
      })),
    },
  };
}
