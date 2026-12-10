const supportStyles = document.createElement('link');
supportStyles.rel = 'stylesheet';
supportStyles.href = 'support.css';
document.head.appendChild(supportStyles);
const visitorStyles = document.createElement('link');
visitorStyles.rel = 'stylesheet';
visitorStyles.href = 'visitor.css';
document.head.appendChild(visitorStyles);
const partnersStyles = document.createElement('link');
partnersStyles.rel = 'stylesheet';
partnersStyles.href = 'partners.css';
document.head.appendChild(partnersStyles);
const screenStyles = document.createElement('link');
screenStyles.rel = 'stylesheet';
screenStyles.href = 'screen-protection.css';
document.head.appendChild(screenStyles);
document.addEventListener('contextmenu', event => event.preventDefault());
document.addEventListener('dragstart', event => event.preventDefault());
document.addEventListener('selectstart', event => event.preventDefault());
document.addEventListener('keydown', event => {
  const key = event.key.toLowerCase();
  const screenshotShortcut = event.key === 'PrintScreen' || event.code === 'PrintScreen' || event.key === 'SysReq' || (event.shiftKey && event.key === 'PrintScreen') || (event.metaKey && event.shiftKey && key === 's');
  if (screenshotShortcut) {
    event.preventDefault();
    event.stopImmediatePropagation();
    toggleCaptureShield(true);
    window.setTimeout(() => toggleCaptureShield(false), 2200);
  }
  if ((event.ctrlKey || event.metaKey) && ['p', 's', 'u'].includes(key)) event.preventDefault();
});
document.addEventListener('keyup', event => {
  if (event.key === 'PrintScreen' || event.code === 'PrintScreen' || event.key === 'SysReq') {
    event.preventDefault();
    event.stopImmediatePropagation();
    toggleCaptureShield(true);
    window.setTimeout(() => toggleCaptureShield(false), 2200);
  }
});
const captureShield = document.createElement('div');
captureShield.className = 'capture-shield';
captureShield.innerHTML = '<div><strong>SANLE ANTIVIRUS</strong><span>Protection de l’interface active</span></div>';
document.body.appendChild(captureShield);
const toggleCaptureShield = hidden => document.body.classList.toggle('screen-hidden', hidden);
document.addEventListener('visibilitychange', () => toggleCaptureShield(document.hidden));
window.addEventListener('blur', () => toggleCaptureShield(true));
window.addEventListener('focus', () => toggleCaptureShield(false));
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.desktop-nav');
menuButton?.addEventListener('click', () => { const open = nav.classList.toggle('is-open'); menuButton.setAttribute('aria-expanded', open); });
document.querySelectorAll('.desktop-nav a').forEach(link => link.addEventListener('click', () => nav.classList.remove('is-open')));
const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('is-visible'); }), { threshold: 0.14 });
document.querySelectorAll('.feature-card, .plan-card, .tech-list > div').forEach((el, index) => { el.style.transitionDelay = `${(index % 3) * 80}ms`; el.classList.add('reveal'); observer.observe(el); });

const partnersAnchor = document.querySelector('.trusted-strip');
if (partnersAnchor) {
  const partners = document.createElement('section');
  partners.className = 'partners-strip';
  partners.innerHTML = `<div class="section-shell partners-inner"><span class="partners-label">COMPATIBLE AVEC VOTRE UNIVERS</span><div class="partner-logos"><span class="partner microsoft"><b>▦</b>Microsoft</span><span class="partner debian"><b>◉</b>Debian</span><span class="partner macos"><b>●</b>macOS</span><span class="partner eccouncil"><b>EC</b>EC-Council</span><span class="partner windows"><b>▣</b>Windows 11</span></div></div>`;
  partnersAnchor.before(partners);
}

const blockedThreats = document.querySelectorAll('.scan-line');
blockedThreats.forEach(row => {
  if (row.textContent.includes('Menaces bloquées')) {
    const value = row.querySelector('strong');
    if (value) value.textContent = '1 284 736';
  }
});
const blockedMetric = document.querySelector('.feature-card:nth-child(3) .metric');
if (blockedMetric) blockedMetric.innerHTML = '1 284 736 <small>menaces bloquées</small>';

const trustedStrip = document.querySelector('.trusted-inner');
if (trustedStrip) {
  const today = new Date().toISOString().slice(0, 10);
  const visitorKey = `sanle-visitors-${today}`;
  let visitorCount = Number(localStorage.getItem(visitorKey) || 0);
  if (!sessionStorage.getItem('sanle-visit-counted')) {
    visitorCount += 1;
    localStorage.setItem(visitorKey, visitorCount);
    sessionStorage.setItem('sanle-visit-counted', '1');
  }
  const visitorBadge = document.createElement('span');
  visitorBadge.className = 'visitor-badge';
  visitorBadge.innerHTML = `<strong id="visitorCount">${visitorCount.toLocaleString('fr-FR')}</strong><small>visiteur${visitorCount > 1 ? 's' : ''} aujourd'hui</small>`;
  trustedStrip.appendChild(visitorBadge);
}

const legacyPayment = document.querySelector('#payment');
if (legacyPayment) legacyPayment.replaceWith(Object.assign(document.createElement('section'), { id: 'support', className: 'support-section' }));
const support = document.querySelector('#support');
if (support) {
  support.innerHTML = `<div class="section-shell support-layout"><div class="support-copy"><div class="eyebrow"><span class="wave-mark">W</span> Soutenir SANLE</div><h2>Chaque don aide à construire<br><i>une sécurité plus forte.</i></h2><p>SANLE ANTIVIRUS est développé avec l’objectif de rendre la protection numérique plus accessible. Si vous appréciez le projet, vous pouvez soutenir son développement par un don Wave.</p><div class="donation-number"><span class="mono-label">DON WAVE</span><strong>07 69 13 45 33</strong><button id="copyDonation" type="button">Copier <span>⧉</span></button></div><div class="copy-feedback" id="donationFeedback" role="status" aria-live="polite"></div></div><div class="downloads-panel" id="downloads"><div class="eyebrow">Télécharger SANLE ANTIVIRUS</div><p>Choisissez votre système d’exploitation et installez la protection SANLE.</p><div class="download-grid"><a class="download-card" href="downloads/SANLE-SECURITY-Windows-10-11-Setup.exe" download><span class="download-icon">▣</span><span><b>Windows 10 / 11</b><small>Installateur .exe</small></span><strong>↓</strong></a><a class="download-card" href="downloads/SANLE-SECURITY-Linux-x86_64.tar.gz" download><span class="download-icon">◒</span><span><b>Linux x86_64</b><small>Archive .tar.gz</small></span><strong>↓</strong></a></div></div></div>`;
  const copyButton = document.querySelector('#copyDonation');
  copyButton?.addEventListener('click', async () => { try { await navigator.clipboard.writeText('0769134533'); document.querySelector('#donationFeedback').textContent = 'Numéro copié — merci pour votre soutien.'; copyButton.firstChild.textContent = 'Copié '; } catch { document.querySelector('#donationFeedback').textContent = 'Copiez manuellement : 0769134533'; } });
}
const headerCta = document.querySelector('.header-cta');
if (headerCta) { headerCta.href = '#support'; headerCta.innerHTML = 'Soutenir le développement <span>↗</span>'; }
const waveCta = document.querySelector('.button-wave');
if (waveCta) { waveCta.href = '#support'; waveCta.innerHTML = '<span class="wave-mark">W</span> Faire un don Wave <span>↗</span>'; }
const proCta = document.querySelector('.featured-plan .button-primary');
if (proCta) { proCta.href = '#downloads'; proCta.innerHTML = 'Télécharger SANLE PRO <span>→</span>'; }
const windowsCta = document.querySelector('.hero-actions .button-primary');
if (windowsCta) { windowsCta.href = 'downloads/SANLE-SECURITY-Windows-10-11-Setup.exe'; windowsCta.setAttribute('download', ''); windowsCta.innerHTML = 'Télécharger pour Windows <span>↓</span>'; }
document.querySelector('.hero-actions')?.remove();
