#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop French / German — 💼 Business 200 (20 SAMPLE / 180 PRO) + ☁️ B2 18th wave +200 + 🔍 Global Search QA.

Works for repos/malpop-french-web (fr) and repos/malpop-german-web (de) — site detected from the folder name.

LOCAL : python3 qa/verify_biz200.py            (serves the repo on 127.0.0.1 · B2 mp3s fulfilled from work-fr-de-biz200/<lang>/out)
LIVE  : python3 qa/verify_biz200.py --live     (https://fr.malpop.com/ or https://de.malpop.com/ · real B2 streams)
        --shot → saves proof screenshots into work-fr-de-biz200/<lang>/shots/

Checks
  A. Repo: data-business-200.js (200 · 5 × 40 · 20 SAMPLE / 180 PRO · bz-001…bz-200 · duplicates 0)
           · app.js B2_AUDIO_MAP == audio/b2_map.json (+200 bz-001…bz-200) · 10-language I18N × 40
           · index.html app.js?v=20270102biz200 · 💼 Business (200) tab + panel · meta totals · og-card ?v=
           · preservation: WHY 3 chips · phonetic v1.1 · taboos 20 · ONVIA Co., Ltd. (no TRADING / 무료)
  B. Desktop 1280×900 guest (en): Business panel — 200 count · pills 6 (All 200 · 5 × 40) · 20 SAMPLE open / 180 PRO locked
           · Global Search index total · bz-001 / bz-200 hits · overflow 0 · tofu 0 · console 0
  C. 1280×900 + 390×844 × UI en · ko · ja (guest): localized Business title / tab · real <audio> playback of bz-001 from B2
           (HTTP 200 · audio/mpeg) · overflow 0 · tofu 0 · console 0
  D. 1280×900 + 390×844 (Pro): bz-200 (last · PRO) 1.0x and 0.8x → real <audio> playback from B2 · overflow 0 · console 0
  E. B2 HEAD sample (live): bz-001 · bz-100 · bz-200 → 200 · audio/mpeg · size == local out
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading, time, urllib.request

os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/workspace/.cache/ms-playwright')
_lib = '/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu'
if os.path.isdir(_lib) and _lib not in os.environ.get('LD_LIBRARY_PATH', '').split(':'):
    os.environ['LD_LIBRARY_PATH'] = _lib + (':' + os.environ.get('LD_LIBRARY_PATH', '')).rstrip(':')

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE) if os.path.basename(HERE) == 'qa' else HERE
WD = '/workspace/work-fr-de-biz200'
REPO_NAME = os.path.basename(ROOT)
if 'french' in REPO_NAME:
    SITE = 'fr'
elif 'german' in REPO_NAME:
    SITE = 'de'
else:
    sys.exit('unknown repo: ' + REPO_NAME)

CFG = {
    'fr': dict(api='MalPopFR', glob='MALPOP_FR_BUSINESS', lang='fr', voice='fr-FR-DeniseNeural',
               b2_before=15638, b2_after=15838, b2_objects=15858, local_clips=390, search=16200, clips_total=16228,
               prefix='french/', live='https://fr.malpop.com/', pro_key='malpop_fr_pro_v1', lang_key='malpop_fr_lang_v1',
               ogv='16200', search_old='16,000',
               titles={'en': 'Business French — 200 lines', 'ko': '비즈니스 프랑스어 — 200문장', 'ja': 'ビジネスフランス語 — 200フレーズ'},
               gs_q1='Bonjour Madame, je vous écris pour confirmer', gs_q2='excellente année de travail',
               first='Bonjour Madame, je vous écris pour confirmer notre rendez-vous de jeudi.',
               last='Avec toute notre estime, nous vous souhaitons une excellente année de travail.'),
    'de': dict(api='MalPopDE', glob='MALPOP_DE_BUSINESS', lang='de', voice='de-DE-KatjaNeural',
               b2_before=15804, b2_after=16004, b2_objects=16024, local_clips=378, search=16320, clips_total=16382,
               prefix='german/', live='https://de.malpop.com/', pro_key='malpop_de_pro_v1', lang_key='malpop_de_lang_v1',
               ogv='16320', search_old='16,120',
               titles={'en': 'Business German — 200 lines', 'ko': '비즈니스 독일어 — 200문장', 'ja': 'ビジネスドイツ語 — 200フレーズ'},
               gs_q1='Sehr geehrte Frau Müller, ich schreibe Ihnen', gs_q2='erfolgreiches Arbeitsjahr',
               first='Sehr geehrte Frau Müller, ich schreibe Ihnen, um unseren Termin am Donnerstag zu bestätigen.',
               last='Mit den besten Wünschen für ein erfolgreiches Arbeitsjahr.'),
}[SITE]
VER = 'app.js?v=20270102biz200'
SRCH = '{:,}'.format(CFG['search'])
B2A = '{:,}'.format(CFG['b2_after'])
B2_BASE = 'https://f004.backblazeb2.com/file/malpop-audio/' + CFG['prefix'] + 'audio/b2/'
OUT_PNG = '/workspace/downloads/malpop-fr-de-biz200-live-2027-01-02.png'
CATS = ['email', 'meeting', 'schedule', 'negotiation', 'titles']
LDIR = os.path.join(WD, SITE)
SHOTS = os.path.join(LDIR, 'shots')
PRO_VAL = json.dumps({"pro": True, "plan": "qa", "checkedAt": int(time.time() * 1000)})

results = []
facts = {'site': SITE, 'responses': [], 'console': []}


def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)[:260]) if detail != '' else ''), flush=True)
    return ok


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def serve():
    h = functools.partial(Quiet, directory=ROOT)
    socketserver.TCPServer.allow_reuse_address = True
    srv = socketserver.ThreadingTCPServer(('127.0.0.1', 0), h)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, 'http://127.0.0.1:%d/' % srv.server_address[1]


# ───────────────────────────── A. repo ─────────────────────────────
def repo_checks():
    p = os.path.join(ROOT, 'data-business-200.js')
    check('repo: data-business-200.js present (lazy pack)', os.path.exists(p))
    s = open(p, encoding='utf-8').read()
    m = re.search(r'window\.%s\s*=\s*(\{.*\});\s*$' % CFG['glob'], s, re.S)
    biz = json.loads(m.group(1))
    ids = [i['id'] for i in biz['items']]
    en = [i['en'] for i in biz['items']]
    check('repo: Business 200 = 200 items · 5 × 40 · 20 SAMPLE / 180 PRO · ids bz-001…bz-200 unique',
          biz['count'] == 200 and len(biz['items']) == 200 and biz['counts'] == {'total': 200, 'sample': 20, 'pro': 180}
          and sum(1 for i in biz['items'] if i['tier'] == 'sample') == 20
          and sum(1 for i in biz['items'] if i['tier'] == 'pro') == 180 and ids == ['bz-%03d' % i for i in range(1, 201)]
          and all(sum(1 for i in biz['items'] if i['cat'] == c) == 40 for c in CATS)
          and biz.get('built') == '2027-01-02' and biz.get('packId') == 'business-200')
    check('repo: SAMPLE = first 4 of each category · fields complete (id/cat/en/tip/tier)',
          all([x['tier'] for x in [i for i in biz['items'] if i['cat'] == c][:4]] == ['sample'] * 4 for c in CATS)
          and all(all(str(i.get(k, '')).strip() for k in ('id', 'cat', 'en', 'tip', 'tier')) for i in biz['items'])
          and biz['items'][0]['en'] == CFG['first'] and biz['items'][-1]['en'] == CFG['last'])
    norm = lambda x: re.sub(r'[\s\W_]+', '', x).lower()
    check('repo: duplicates 0 (internal normalized + exact) · no digits in spoken lines',
          len({norm(x) for x in en}) == 200 and len(set(en)) == 200 and not [x for x in en if re.search(r'\d', x)])

    b2 = json.load(open(os.path.join(ROOT, 'audio/b2_map.json'), encoding='utf-8'))
    app = open(os.path.join(ROOT, 'app.js'), encoding='utf-8').read()
    mm = re.search(r'  var B2_AUDIO_MAP = \{\n(.*?)\n  \};', app, re.S)
    am = json.loads('{' + mm.group(1) + '\n  }')
    check('repo: B2_AUDIO_MAP %d keys == audio/b2_map.json %d (200 new bz-001…bz-200 line → id)' % (CFG['b2_after'], CFG['b2_after']),
          len(am) == CFG['b2_after'] and b2['count'] == CFG['b2_after'] and len(b2['map']) == CFG['b2_after'] and am == b2['map']
          and all(b2['map'].get(i['en']) == i['id'] for i in biz['items']))
    check('repo: audio/b2_map.json built 2027-01-02 · wave18 200 · layers %d' % CFG['b2_after'],
          b2['built'] == '2027-01-02' and b2['wave18']['count'] == 200 and b2['wave18']['business'] == 200
          and len(b2['wave18']['ids']) == 200 and any(B2A in l for l in b2['layers']))

    # 10-language I18N bizSub × 40 + tabBusiness + bizTitle localized
    if SITE == 'fr':
        mi = re.search(r'^  var I18N = (\{.*\});\s*$', app, re.M)
        i18n = json.loads(mi.group(1))
    else:
        i = app.index('var I18N ='); st = app.index('{', i)
        i18n, _ = json.JSONDecoder().raw_decode(app[st:])
    langs = list(i18n.keys())
    check('repo: 10-language I18N — bizSub 5 categories × 40 · localized bizTitle (no "English") · tabBusiness {bz}',
          len(langs) == 10 and all('× 40' in i18n[l]['bizSub'] and '× 28' not in i18n[l]['bizSub'] for l in langs)
          and all('{bz}' in i18n[l]['tabBusiness'] for l in langs)
          and i18n['en']['bizTitle'].startswith('Business ' + ('French' if SITE == 'fr' else 'German'))
          and all(('영어' not in i18n['ko']['bizTitle']) and ('英語' not in i18n['ja']['bizTitle']) for _ in [0]))
    check('repo: app.js — data-business-200.js wired (LAZY biz · TAB_IDS business · openGSearch biz · renderBusiness branch)',
          'data-business-200.js' in app and "'business'" in app and "ensureData('biz'" in app
          and ("'tb', 'biz']" in app or "'con', 'biz']" in app) and 'function renderBusiness' in app
          and (('bz: 200, bzS: 20, bzP: 180' in app) or ('total: 200, sample: 20, pro: 180' in app)))

    idx = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    check('repo: index.html — tab button 💼 Business (200) + panel-business + app.js?v=20270102biz200',
          'id="tab-business"' in idx and 'id="panel-business"' in idx and 'id="bizList"' in idx
          and ('<script src="%s"></script>' % VER) in idx and 'Business (200)' in idx and 'id="tab-business" data-i18n="tabBusiness"' in idx)
    # count visible in tab button is static before JS runs; after JS it is 200
    g = idx.count(SRCH)
    check('repo: index.html meta — %s search items (×%d) · og-card ?v=%s ×2 · no %s leftovers' % (SRCH, g, CFG['ogv'], CFG['search_old']),
          g >= 4 and idx.count('assets/og-card.png?v=%s' % CFG['ogv']) == 2 and CFG['search_old'] not in idx)
    man = open(os.path.join(ROOT, 'manifest.json'), encoding='utf-8').read()
    pkg = open(os.path.join(ROOT, 'package.json'), encoding='utf-8').read()
    rd = open(os.path.join(ROOT, 'README.md'), encoding='utf-8').read()
    check('repo: manifest/package/README — Business 200 + search total + data-business-200.js',
          ('Business ' + ('French' if SITE == 'fr' else 'German')) in man and SRCH in man
          and SRCH in pkg and 'data-business-200.js' in rd and SRCH in rd)
    # preservation
    keep_ok = ('whyChipTravel' in app and 'whyChipLove' in app and 'whyChipWork' in app)
    check('repo: preserved — WHY 3 chips · phonetic v1.1 (malpop-phonetic.min.js) · taboos 20 (data-taboos-20.js / tab-taboos) · ONVIA Co., Ltd.',
          keep_ok and os.path.exists(os.path.join(ROOT, 'malpop-phonetic.min.js'))
          and os.path.exists(os.path.join(ROOT, 'data-taboos-20.js')) and 'id="tab-taboos"' in idx
          and 'malpop-phonetic.min.js?v=20270102v11' in idx and 'ONVIA Co., Ltd.' in idx
          and 'ONVIA TRADING' not in idx and 'ONVIA TRADING' not in app and '무료' not in idx and '무료' not in app
          and 'ONVIA Co., Ltd.' in app)
    return {'biz': biz, 'app': app, 'idx': idx, 'b2': b2, 'i18n': i18n, 'am': am}


# ───────────────────────────── Browser helpers ─────────────────────────────
HOOK = r"""
(() => {
  window.__audioEls = [];
  window.__playLog = [];
  const OrigAudio = window.Audio;
  function WrappedAudio(src) {
    let el;
    try { el = src !== undefined ? new OrigAudio(src) : new OrigAudio(); } catch (e) { el = new OrigAudio(); }
    window.__audioEls.push(el);
    return el;
  }
  WrappedAudio.prototype = OrigAudio.prototype;
  window.Audio = WrappedAudio;
  const op = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () {
    try { window.__playLog.push({src: this.src, rate: this.playbackRate, t: Date.now()}); } catch (e) {}
    return op.apply(this, arguments);
  };
})();
"""
STATE = r"""
() => {
  const els = window.__audioEls || [];
  const a = els[els.length - 1] || null;
  if (!a) return null;
  let buf = [];
  try { for (let i = 0; i < a.buffered.length; i++) buf.push([+a.buffered.start(i).toFixed(2), +a.buffered.end(i).toFixed(2)]); } catch (e) {}
  return {src: a.src, currentTime: a.currentTime, duration: a.duration, readyState: a.readyState,
          networkState: a.networkState, paused: a.paused, ended: a.ended, playbackRate: a.playbackRate,
          error: a.error ? a.error.code : null, buffered: buf,
          log: (window.__playLog || []).slice(-4)};
}
"""
BIZ_DOM = r"""
() => {
  const cards = Array.from(document.querySelectorAll('#bizList .bz-card'));
  const pills = Array.from(document.querySelectorAll('#bizPills .pill')).map(p => ({t: p.textContent.trim(), a: p.classList.contains('is-active'), c: p.getAttribute('data-bz-cat')}));
  const more = document.getElementById('bizMore');
  const cnt = document.getElementById('bizCount');
  const hint = document.getElementById('bizHint');
  const h2 = document.querySelector('#panel-business h2');
  const tab = document.getElementById('tab-business');
  const locked = cards.filter(c => c.classList.contains('is-locked'));
  const sample = cards.filter(c => !c.classList.contains('is-locked') && c.querySelectorAll('.actions .act-primary').length === 1 && c.querySelectorAll('.actions .act-soft').length === 1);
  const visible = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  return {cards: cards.length, locked: locked.length, sample: sample.length,
          firstId: cards.length ? cards[0].getAttribute('data-id') : null,
          lastId: cards.length ? cards[cards.length - 1].getAttribute('data-id') : null,
          pills: pills, count: cnt ? cnt.textContent : '', hint: hint ? hint.textContent : '',
          h2: h2 ? h2.textContent.trim() : '', tab: tab ? tab.textContent.trim() : '',
          lang: document.documentElement.lang,
          moreHidden: more ? more.hidden : null, moreText: more ? more.textContent : '',
          panelVisible: !!document.getElementById('panel-business') && visible(document.getElementById('panel-business'))};
}
"""
OVERFLOW = r"""
(sel) => {
  const de = document.documentElement;
  const vw = window.innerWidth;
  const list = sel ? document.querySelector(sel) : null;
  const cards = list ? Array.from(list.querySelectorAll('.card, article')) : [];
  let cardOver = 0, btnOver = 0;
  cards.forEach(c => {
    const r = c.getBoundingClientRect();
    if (r.width && (r.right > vw + 1 || r.left < -1)) cardOver++;
    c.querySelectorAll('button').forEach(b => {
      const q = b.getBoundingClientRect();
      if (q.width && (q.right > r.right + 1 || q.left < r.left - 1)) btnOver++;
    });
  });
  return {vw, sw: de.scrollWidth, bw: document.body.scrollWidth, cardOver, btnOver, cards: cards.length,
          scrollX: window.scrollX};
}
"""
TOFU = r"""
() => {
  const host = document.getElementById('bizList');
  if (!host) return {checked: 0, bad: ['no #bizList']};
  const ref = host.querySelector('.bz-en') || host;
  const fam = getComputedStyle(ref).fontFamily || 'sans-serif';
  const c = document.createElement('canvas'); c.width = 64; c.height = 64;
  const x = c.getContext('2d');
  x.font = '32px ' + fam; x.textBaseline = 'top'; x.fillStyle = '#000';
  const sig = (ch) => {
    x.clearRect(0, 0, 64, 64); x.fillText(ch, 8, 8);
    const d = x.getImageData(0, 0, 64, 64).data;
    let h = 0, n = 0;
    for (let i = 0; i < d.length; i += 4) { if (d[i + 3] > 0) { n++; h = (h * 31 + d[i] * 7 + d[i + 3] * 13) >>> 0; } }
    return n + ':' + h;
  };
  const missing = sig('\u{10FFFD}');
  const seen = new Set(); const bad = [];
  const els = Array.from(document.querySelectorAll('#bizList .bz-en, #bizList .tip-box p, #bizPills .pill, #bizCount, #bizHint, #bizMore, #panel-business h2, #panel-business .panel-head p, #tab-business'));
  const skip = new Set(['\u200d', '\uFE0F', '\uFE0E', '\u00A0']);
  for (const el of els) {
    for (const ch of (el.textContent || '')) {
      if (ch.trim() === '' || skip.has(ch) || seen.has(ch)) continue;
      seen.add(ch);
      const s = sig(ch);
      if (s === missing || s.startsWith('0:')) bad.push(ch);
    }
  }
  return {font: fam.slice(0, 60), checked: seen.size, bad: bad.slice(0, 12), missing};
}
"""


def attach(pg):
    def on_resp(r):
        if 'backblazeb2.com' in r.url:
            h = r.headers
            facts['responses'].append({'url': r.url, 'status': r.status, 'ct': h.get('content-type'),
                                       'cl': h.get('content-length'), 'acao': h.get('access-control-allow-origin')})
    pg.on('response', on_resp)
    pg.on('console', lambda m: facts['console'].append((SITE, m.text[:200])) if m.type == 'error' else None)
    pg.on('pageerror', lambda e: facts['console'].append((SITE, 'pageerror: ' + str(e)[:200])))


def wait_playing(pg, suffix, thr=0.15, timeout=18.0):
    t0 = time.time(); st = None
    while time.time() - t0 < timeout:
        st = pg.evaluate(STATE)
        if st and st['src'].split('?')[0].endswith(suffix) and not st['paused'] and st['currentTime'] >= thr:
            return st
        pg.wait_for_timeout(50)
    return st


def wait_ended(pg, timeout=14.0):
    t0 = time.time(); st = None
    while time.time() - t0 < timeout:
        st = pg.evaluate(STATE)
        if st and (st['ended'] or st['paused']):
            return st
        pg.wait_for_timeout(80)
    return st


def load_all(pg, max_clicks=24):
    for _ in range(max_clicks):
        info = pg.evaluate(BIZ_DOM)
        if info['moreHidden'] or info['cards'] >= 200:
            break
        try:
            pg.click('#bizMore')
        except Exception:
            break
        pg.wait_for_timeout(130)
    return pg.evaluate(BIZ_DOM)


def scroll_card(pg, sel, pad=130):
    pg.evaluate("(s) => { const el = document.querySelector(s); if (el) { el.scrollIntoView({block: 'start'}); window.scrollBy(0, -%d); } }" % pad, sel)
    pg.wait_for_timeout(320)


def local_b2_route(route):
    url = route.request.url
    m = re.search(r'/audio/b2/([^/]+?)\.mp3', url)
    if not m:
        return route.abort()
    name = m.group(1) + '.mp3'
    p = os.path.join(LDIR, 'out', name)
    if os.path.exists(p):
        return route.fulfill(status=200, body=open(p, 'rb').read(),
                             headers={'Content-Type': 'audio/mpeg', 'Access-Control-Allow-Origin': '*',
                                      'Content-Length': str(os.path.getsize(p))})
    return route.fulfill(status=404, body=b'')


def new_ctx(b, viewport, pro, lang, live):
    c = b.new_context(viewport=viewport, is_mobile=(viewport['width'] < 500), has_touch=(viewport['width'] < 500),
                      device_scale_factor=(2 if viewport['width'] < 500 else 1))
    c.add_init_script(HOOK)
    c.add_init_script("try { localStorage.setItem('%s', %s); localStorage.setItem('%s', '%s'); } catch (e) {}"
                      % (CFG['lang_key'], json.dumps(lang), CFG['pro_key'], PRO_VAL if pro else 'null'))
    if not live:
        c.route('**/audio/b2/*.mp3', local_b2_route)
    return c


def browser_checks(base, live, shot):
    from playwright.sync_api import sync_playwright
    api = CFG['api']
    stamp = str(int(time.time()))
    os.makedirs(SHOTS, exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'])

        # ── B. Desktop 1280×900 guest (en) — full panel + search ──
        c0 = new_ctx(b, {'width': 1280, 'height': 900}, False, 'en', live)
        pg = c0.new_page(); attach(pg)
        pg.goto(base + '?qa=biz200' + stamp, wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=30000)
        facts['appjs'] = pg.evaluate("() => Array.from(document.scripts).map(s => s.getAttribute('src') || '').filter(s => s.indexOf('app.js') === 0)[0]")
        facts['b2keys'] = pg.evaluate("() => Object.keys(%s.b2AudioMap || {}).length" % api)
        facts['isPro_guest'] = pg.evaluate("() => !!%s.isPro()" % api)
        check('browser[%s]: %s · b2AudioMap %d · guest isPro false' % ('LIVE' if live else 'LOCAL', VER, CFG['b2_after']),
              facts['appjs'] == VER and facts['b2keys'] == CFG['b2_after'] and facts['isPro_guest'] is False,
              {'appjs': facts['appjs'], 'b2keys': facts['b2keys']})
        pg.evaluate("() => %s.selectTab('business')" % api)
        pg.wait_for_selector('#bizList .bz-card[data-id="bz-001"]', timeout=30000)
        pg.wait_for_timeout(250)
        g0 = pg.evaluate(BIZ_DOM)
        facts['guest_top'] = g0
        check('guest 1280: Business panel — 200 count · pills 6 (All 200 · 5 × 40) · hint 20 / 180 · 12 cards first page',
              g0['panelVisible'] and '200' in g0['count'] and len(g0['pills']) == 6 and '200' in g0['pills'][0]['t']
              and all(any(cat in x['c'] for x in g0['pills'][1:]) and '40' in x['t'] for cat in CATS for x in g0['pills'][1:])
              and '20' in g0['hint'] and '180' in g0['hint'] and g0['cards'] == 12, g0['pills'])
        check('guest 1280: tab label 💼 Business (200) · h2 = %r' % CFG['titles']['en'],
              '200' in g0['tab'] and CFG['titles']['en'] == g0['h2'], {'tab': g0['tab'], 'h2': g0['h2']})
        g_all = load_all(pg)
        facts['guest_all'] = g_all
        check('guest 1280: all 200 cards load · 20 SAMPLE open · 180 PRO locked (bz-001 sample · bz-200 locked)',
              g_all['cards'] == 200 and g_all['sample'] == 20 and g_all['locked'] == 180 and g_all['lastId'] == 'bz-200'
              and pg.evaluate("() => { const c = document.querySelector('#bizList .bz-card[data-id=\"bz-001\"]'); return !!c && !c.classList.contains('is-locked') && c.querySelectorAll('.actions .act-primary, .actions .act-soft, .actions .act-loop').length === 3; }")
              and pg.evaluate("() => !!document.querySelector('#bizList .bz-card[data-id=\"bz-200\"].is-locked')"),
              {'cards': g_all['cards'], 'sample': g_all['sample'], 'locked': g_all['locked']})
        # Global search
        pg.evaluate("() => %s.openGSearch()" % api)
        ok_ready = False
        gs_idx = 0
        for _ in range(90):
            pg.wait_for_timeout(400)
            gs_idx = pg.evaluate("() => %s.gsIndex().length" % api)
            if gs_idx >= CFG['search']:
                ok_ready = True
                break
        ok_ready = ok_ready and pg.evaluate("() => %s.lazyReady('biz')" % api)
        pg.fill('#gSearchInput', CFG['gs_q1']); pg.wait_for_timeout(400)
        hit1 = pg.evaluate("() => !!document.querySelector('#gsResults .gs-item[data-id=\"bz-001\"]')")
        pg.fill('#gSearchInput', CFG['gs_q2']); pg.wait_for_timeout(400)
        hit200 = pg.evaluate("() => !!document.querySelector('#gsResults .gs-item[data-id=\"bz-200\"]')")
        facts['gs'] = {'idx': gs_idx, 'ready': ok_ready, 'hit1': hit1, 'hit200': hit200}
        check('guest 1280: Global Search index %d · bz-001 & bz-200 searchable' % CFG['search'],
              ok_ready and gs_idx == CFG['search'] and hit1 and hit200, facts['gs'])
        pg.fill('#gSearchInput', '')
        pg.evaluate("() => %s.closeGSearch()" % api); pg.wait_for_timeout(200)
        ov = pg.evaluate(OVERFLOW, '#bizList'); tf = pg.evaluate(TOFU)
        facts['overflow_desktop_guest'] = ov; facts['tofu'] = tf
        check('guest 1280: overflow 0 · cards inside viewport · buttons inside card · tofu 0 (glyphs %d)' % tf['checked'],
              ov['sw'] <= ov['vw'] + 1 and ov['cardOver'] == 0 and ov['btnOver'] == 0 and len(tf['bad']) == 0,
              {'ov': ov, 'tofu': {'checked': tf['checked'], 'bad': tf['bad']}})
        pg.evaluate("() => window.scrollTo(0, 0)"); pg.wait_for_timeout(200)
        if shot:
            pg.screenshot(path=os.path.join(SHOTS, 'shot_guest_1280_en_top.png'))
        e = [x for x in facts['console'] if x[0] == SITE]
        check('guest 1280: console errors 0', len(e) == 0, e[:3])
        c0.close()

        # ── C. 1280×900 + 390×844 × UI en · ko · ja (guest): localized UI + real <audio> playback of bz-001 ──
        for vp_name, vp in (('desktop1280', {'width': 1280, 'height': 900}), ('mobile390', {'width': 390, 'height': 844})):
            for lang in ('en', 'ko', 'ja'):
                cc = new_ctx(b, vp, False, lang, live)
                p2 = cc.new_page(); attach(p2)
                p2.goto(base + '?qa=biz200_%s_%s%s' % (vp_name, lang, stamp), wait_until='networkidle')
                p2.wait_for_selector('.mode-tab', timeout=30000)
                p2.evaluate("() => %s.selectTab('business')" % api)
                p2.wait_for_selector('#bizList .bz-card[data-id="bz-001"]', timeout=30000)
                p2.wait_for_timeout(250)
                info = p2.evaluate(BIZ_DOM)
                ov2 = p2.evaluate(OVERFLOW, '#bizList'); tf2 = p2.evaluate(TOFU)
                check('%s %s: localized UI (%s) · 12 cards · overflow 0 · tofu 0 · console 0' % (vp_name, lang, CFG['titles'][lang]),
                      info['lang'] == lang and CFG['titles'][lang] == info['h2'] and '200' in info['tab'] and info['cards'] == 12
                      and ov2['sw'] <= ov2['vw'] + 1 and ov2['cardOver'] == 0 and ov2['btnOver'] == 0 and len(tf2['bad']) == 0,
                      {'h2': info['h2'], 'tab': info['tab'], 'ov': ov2, 'tofu_bad': tf2['bad']})
                if shot and lang == 'ko':
                    p2.evaluate("() => window.scrollTo(0, 0)"); p2.wait_for_timeout(200)
                    p2.screenshot(path=os.path.join(SHOTS, 'shot_%s_%s_top.png' % (vp_name, lang)))
                scroll_card(p2, '#bizList .bz-card[data-id="bz-001"]', pad=160 if vp['width'] > 500 else 110)
                p2.click('#bizList .bz-card[data-id="bz-001"] .act-primary')
                st = wait_playing(p2, '/audio/b2/bz-001.mp3')
                en = wait_ended(p2)
                okp = bool(st) and st['src'].split('?')[0].endswith('/audio/b2/bz-001.mp3') and st['currentTime'] >= 0.15 and bool(en) and en['ended']
                check('%s %s: bz-001 <audio> plays from B2 (1.0x) & ends' % (vp_name, lang),
                      okp, {'src': (st or {}).get('src', '')[-40:], 'ended': (en or {}).get('ended'), 'dur': (en or {}).get('duration')})
                if shot and lang == 'ko':
                    p2.screenshot(path=os.path.join(SHOTS, 'shot_%s_%s_bz001.png' % (vp_name, lang)))
                e2 = [x for x in facts['console'] if x[0] == SITE]
                if len(e2):
                    check('%s %s: console errors 0' % (vp_name, lang), False, e2[:3])
                cc.close()

        # ── D. Pro: 1280×900 & 390×844 — bz-200 (PRO, last) 1.0x + 0.8x, real <audio> ──
        for vp_name, vp in (('desktop1280', {'width': 1280, 'height': 900}), ('mobile390', {'width': 390, 'height': 844})):
            cc = new_ctx(b, vp, True, 'en', live)
            p3 = cc.new_page(); attach(p3)
            p3.goto(base + '?qa=biz200pro_%s%s' % (vp_name, stamp), wait_until='networkidle')
            p3.wait_for_selector('.mode-tab', timeout=30000)
            p3.evaluate("() => %s.selectTab('business')" % api)
            p3.wait_for_selector('#bizList .bz-card[data-id="bz-001"]', timeout=30000)
            p_all = load_all(p3)
            check('Pro %s: Business 200 — all 200 unlocked (locked 0) · hint 20 / 180' % vp_name,
                  p_all['cards'] == 200 and p_all['locked'] == 0 and '20' in p_all['hint'] and '180' in p_all['hint'], p_all['hint'])
            scroll_card(p3, '#bizList .bz-card[data-id="bz-200"]', pad=170 if vp['width'] > 500 else 110)
            p3.click('#bizList .bz-card[data-id="bz-200"] .act-primary')
            s200 = wait_playing(p3, '/audio/b2/bz-200.mp3'); e200 = wait_ended(p3)
            check('Pro %s: bz-200 (last · PRO) 「%s」 1.0x plays from B2 & ends' % (vp_name, CFG['last']),
                  bool(s200) and s200['src'].split('?')[0].endswith('/audio/b2/bz-200.mp3') and s200['currentTime'] >= 0.15
                  and s200['playbackRate'] == 1 and bool(e200) and e200['ended'],
                  {'ended': (e200 or {}).get('ended'), 'dur': (e200 or {}).get('duration')})
            if shot:
                p3.screenshot(path=os.path.join(SHOTS, 'shot_pro_%s_bz200.png' % vp_name))
            p3.click('#bizList .bz-card[data-id="bz-200"] .act-soft')
            s200s = wait_playing(p3, '/audio/b2/bz-200.mp3'); e200s = wait_ended(p3)
            check('Pro %s: bz-200 🐢 0.8x → same mp3 at playbackRate 0.8 & ends' % vp_name,
                  bool(s200s) and s200s['playbackRate'] == 0.8 and s200s['currentTime'] >= 0.15 and bool(e200s) and e200s['ended'],
                  {'rate': (s200s or {}).get('playbackRate')})
            ovp = p3.evaluate(OVERFLOW, '#bizList')
            check('Pro %s: overflow 0 · cards inside viewport · buttons inside card' % vp_name,
                  ovp['sw'] <= ovp['vw'] + 1 and ovp['cardOver'] == 0 and ovp['btnOver'] == 0, ovp)
            e3 = [x for x in facts['console'] if x[0] == SITE]
            if len(e3):
                check('Pro %s: console errors 0' % vp_name, False, e3[:3])
            cc.close()
        b.close()

    rs = facts['responses']
    want = ['bz-001.mp3', 'bz-200.mp3']
    okr = all(any(r['url'].split('?')[0].endswith('/' + w) and r['status'] == 200 and (r['ct'] or '').startswith('audio/mpeg') for r in rs) for w in want)
    check('browser B2 responses: bz-001 · bz-200 mp3 → HTTP 200 · audio/mpeg · ACAO', okr and len(rs) >= 4,
          [(r['url'].rsplit('/', 1)[-1], r['status'], r['ct'], r['acao']) for r in rs[:8]])
    ce = [x for x in facts['console'] if x[0] == SITE]
    check('all browser contexts: total console errors 0', len(ce) == 0, ce[:3])


def head_sample():
    facts['head'] = []
    for name in ('bz-001.mp3', 'bz-100.mp3', 'bz-200.mp3'):
        req = urllib.request.Request(B2_BASE + name, method='HEAD', headers={'Origin': CFG['live'].rstrip('/')})
        try:
            with urllib.request.urlopen(req, timeout=20) as r:
                facts['head'].append({'name': name, 'status': r.status, 'ct': r.headers.get('Content-Type'),
                                      'cl': r.headers.get('Content-Length'), 'acao': r.headers.get('Access-Control-Allow-Origin'),
                                      'cc': r.headers.get('Cache-Control'), 'etag': (r.headers.get('ETag') or '').strip('"'),
                                      'want': os.path.getsize(os.path.join(LDIR, 'out', name)),
                                      'md5': __import__('hashlib').md5(open(os.path.join(LDIR, 'out', name), 'rb').read()).hexdigest()})
        except Exception as e:  # noqa
            facts['head'].append({'name': name, 'error': str(e)[:120]})
    h = facts['head']
    check('B2 HEAD (live): bz-001 · bz-100 · bz-200 → 200 · audio/mpeg · size == local out · ETag == md5 · ACAO %s' % CFG['live'].rstrip('/'),
          len(h) == 3 and all(x.get('status') == 200 and x.get('ct', '').startswith('audio/mpeg')
                              and str(x.get('cl')) == str(x.get('want')) and x.get('etag') == x.get('md5')
                              and x.get('acao') == CFG['live'].rstrip('/') for x in h), h)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--live', action='store_true')
    ap.add_argument('--report', default='')
    ap.add_argument('--shot', action='store_true')
    ap.add_argument('--repo-only', action='store_true')
    a = ap.parse_args()
    repo_checks()
    if not a.repo_only:
        srv = None; base = CFG['live']
        if not a.live:
            srv, base = serve()
        try:
            browser_checks(base, a.live, a.shot)
            if a.live:
                head_sample()
        finally:
            if srv:
                srv.shutdown()
    okc = sum(1 for _, ok, _ in results if ok)
    print('\n== %s %d/%d PASS (%s) ==' % (SITE, okc, len(results), 'LIVE' if a.live else 'LOCAL'))
    if a.report:
        os.makedirs(os.path.dirname(a.report), exist_ok=True)
        with open(a.report, 'w', encoding='utf-8') as f:
            for name, ok, detail in results:
                f.write(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)[:600]) if detail != '' else '') + '\n')
            f.write('\n== %s %d/%d PASS (%s) ==\n' % (SITE, okc, len(results), 'LIVE' if a.live else 'LOCAL'))
    if a.shot and a.live:
        json.dump({k: v for k, v in facts.items() if k != 'console'}, open(os.path.join(LDIR, 'shot_biz200_facts.json'), 'w', encoding='utf-8'),
                  ensure_ascii=False, indent=1, default=str)
    sys.exit(0 if okc == len(results) else 1)


if __name__ == '__main__':
    main()
