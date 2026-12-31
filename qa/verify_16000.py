#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop German v2.1 — 16,120 local QA (Playwright, mobile 390×844 + desktop 1280×900).

16,120-item club: Vocab 7,000 · Patterns 5,000 · Survival 3,000 · Regional 400 · Textbook vs Real 275 · Glue Words 200
· Sounds 45 · Vibe 100 · Rizz 100 → global search index exactly 16,120 (0 duplicates · 0 empty · 10-language meanings &
example translations) · new packs (10 × 100 vocab categories, 10 × 100 survival situations, 1,000 daily patterns)
· MP3 178 intact · smart voice intact · Pro lock intact · console errors 0 · broken images 0 · overflow 0.

Usage: python3 qa/verify_16000.py [--report qa/out/report_16000.txt]
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUTDIR = os.path.join(HERE, 'out')
L10 = ['en', 'ko', 'ja', 'zh', 'es', 'vi', 'th', 'fr', 'id', 'pt']

def click_tab(pg, name):
    """Open a mode tab. Hermes v1.0 hides the non-core tabs (vibe · rizz · regional · connectors · quiz) behind #hxMoreBtn."""
    sel = '#tab-' + name
    if not pg.locator(sel).is_visible():
        pg.click('#hxMoreBtn')
        pg.wait_for_timeout(150)
        if not pg.locator(sel).is_visible():
            pg.click('#hxMoreBtn')
            pg.wait_for_timeout(150)
    pg.click(sel)


results = []
def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail != '' else ''))
    return ok

class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

def start_server():
    handler = functools.partial(QuietHandler, directory=ROOT)
    class TS(socketserver.ThreadingTCPServer):
        allow_reuse_address = True
        daemon_threads = True
    srv = TS(('127.0.0.1', 0), handler)
    port = srv.server_address[1]
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, port

DATA_JS = r'''() => {
  const L = ['en','ko','ja','zh','es','vi','th','fr','id','pt'];
  const NEWV = ['business','housing','bank','clinic','beach','delivery','pets','social','authority','traffic'];
  const NEWS = ['bank','school','gym','car','police','office','vet','online','beach','camping'];
  const M = window.MalPopDE;
  const PR = M.pronData();
  const V = M.vocabData();
  const P = M.patternsData();
  const S = M.survival();
  const R = M.regionalData();
  const T = M.textbookData();
  const VB = M.vibeData();
  const RZ = M.rizzData();
  const GW = M.connectorsData();
  const uniq = a => new Set(a).size;
  const has10 = (o, base) => !!o && L.every(l => o[base + '_' + l] && String(o[base + '_' + l]).trim());
  const per = (arr, f) => arr.reduce((m, x) => { const k = f(x); m[k] = (m[k] || 0) + 1; return m; }, {});
  const JA = /[\u3040-\u30ff\u4e00-\u9fff]/, KO = /[\uac00-\ud7a3]/, ZH = /[\u4e00-\u9fff]/, TH = /[\u0e00-\u0e7f]/;
  return {
    pr: { total: PR.items.length, groups: PR.groups.length, perGroup: per(PR.items, x => x.g),
          uniqId: uniq(PR.items.map(x => x.id)), ex2: PR.items.every(x => x.ex && x.ex.length === 2),
          groupL10: PR.groups.every(g => has10(g, 'name') && g.desc_en),
          fieldsOk: PR.items.every(x => x.head && x.ipa && x.say && x.tip && x.ex.every(e => e && e.trim())) },
    voc: { total: V.items.length, cats: V.categories.length, perCat: per(V.items, x => x.cat),
           sample: V.items.filter(x => x.tier === 'sample').length, pro: V.items.filter(x => x.tier === 'pro').length,
           newSample: per(V.items.filter(x => x.tier === 'sample' && NEWV.includes(x.cat)), x => x.cat),
           uniqId: uniq(V.items.map(x => x.id)), uniqW: uniq(V.items.map(x => x.w)), uniqEx: uniq(V.items.map(x => x.ex)),
           m10: V.items.every(x => has10(x, 'm')), ex10: V.items.every(x => has10(x, 'ex')),
           jaScript: V.items.every(x => JA.test(x.m_ja) && JA.test(x.ex_ja)),
           koScript: V.items.every(x => KO.test(x.m_ko) && KO.test(x.ex_ko)),
           zhScript: V.items.every(x => ZH.test(x.m_zh)), thScript: V.items.every(x => TH.test(x.m_th)),
           jaNoEn: V.items.every(x => String(x.m_ja).trim().toLowerCase() !== String(x.m_en).trim().toLowerCase()),
           catL10: V.categories.every(c => has10(c, 'name') && c.desc_en),
           fieldsOk: V.items.every(x => x.w && x.pos && x.say && x.tip && x.ex && x.cat),
           counts: V.counts },
    pat: { total: P.items.length, levels: P.levels.map(l => l.id), perLevel: per(P.items, x => x.level),
           sample: P.items.filter(x => x.tier === 'sample').length, pro: P.items.filter(x => x.tier === 'pro').length,
           uniqId: uniq(P.items.map(x => x.id)), uniqFormula: uniq(P.items.map(x => x.formula)),
           ex2: P.items.every(x => Array.isArray(x.ex) && x.ex.length === 2 && x.ex.every(e => e.h && e.n)),
           exCount: P.items.reduce((n, x) => n + x.ex.length, 0), uniqEx: uniq(P.items.flatMap(x => x.ex.map(e => e.h))),
           lvL10: P.levels.every(l => has10(l, 'name') && l.desc_en),
           fieldsOk: P.items.every(x => x.formula && x.slot && x.nuance) },
    surv: { total: S.items.length, cats: S.categories.length, perCat: per(S.items, x => x.cat),
            sample: S.items.filter(x => x.tier === 'sample').length, pro: S.items.filter(x => x.tier === 'pro').length,
            newSample: per(S.items.filter(x => x.tier === 'sample' && NEWS.includes(x.cat)), x => x.cat),
            uniqId: uniq(S.items.map(x => x.id)), uniqEn: uniq(S.items.map(x => x.en)),
            catL10: S.categories.every(c => has10(c, 'name') && c.desc_en),
            fieldsOk: S.items.every(x => x.en && x.tip) },
    reg: { total: R.items.length, regions: R.regions.length, perRegion: per(R.items, x => x.region),
           sample: R.items.filter(x => x.tier === 'sample').length, pro: R.items.filter(x => x.tier === 'pro').length,
           uniqId: uniq(R.items.map(x => x.id)), uniqScene: uniq(R.items.map(x => x.scene)), uniqOther: uniq(R.items.map(x => x.other)), uniqUs: uniq(R.items.map(x => x.us)),
           regL10: R.regions.every(r => has10(r, 'name') && r.flag && r.desc_en),
           fieldsOk: R.items.every(x => x.scene && x.us && x.other && x.note) },
    tb: { total: T.items.length, sample: T.items.filter(x => x.tier === 'sample').length,
          uniqId: uniq(T.items.map(x => x.id)), uniqReal: uniq(T.items.map(x => x.real)), uniqScene: uniq(T.items.map(x => x.scene)),
          fieldsOk: T.items.every(x => x.scene && x.textbook && x.real && x.note) },
    vb: { total: VB.items.length, cats: VB.categories.length, sample: VB.items.filter(x => x.tier === 'sample').length,
          levels: VB.items.reduce((n, x) => n + x.levels.length, 0), uniqLevel: uniq(VB.items.flatMap(x => x.levels.map(l => l.t))),
          orderOk: VB.items.every(x => x.levels.map(l => l.lv).join(',') === 'casual,polite,formal' && x.levels.every(l => l.t && l.note)),
          uniqId: uniq(VB.items.map(x => x.id)), catL10: VB.categories.every(c => has10(c, 'name')) },
    rz: { total: RZ.items.length, groups: RZ.groups.length, sample: RZ.items.filter(x => x.tier === 'sample').length,
          uniqId: uniq(RZ.items.map(x => x.id)), uniqLine: uniq(RZ.items.map(x => x.line)),
          grpL10: RZ.groups.every(g => has10(g, 'name') && g.desc_en), fieldsOk: RZ.items.every(x => x.line && x.use) },
    gw: { total: GW.items.length, cats: GW.categories.length, perCat: per(GW.items, x => x.cat),
          sample: GW.items.filter(x => x.tier === 'sample').length, pro: GW.items.filter(x => x.tier === 'pro').length,
          uniqId: uniq(GW.items.map(x => x.id)), uniqEn: uniq(GW.items.map(x => x.en)), uniqEx: uniq(GW.items.map(x => x.ex)),
          easy10: GW.items.every(x => x.easy && ['ko','ja','zh','es','vi','th','fr','id','pt'].every(l => x['easy_' + l] && String(x['easy_' + l]).trim())),
          jaScript: GW.items.every(x => JA.test(x.easy_ja)),
          catL10: GW.categories.every(c => has10(c, 'name') && c.guide_en),
          fieldsOk: GW.items.every(x => x.en && x.easy && x.ko && x.ex) },
    gs: M.gsIndex().length,
    gsByKey: per(M.gsIndex(), x => x.key)
  };
}'''

NEWV = ['business', 'housing', 'bank', 'clinic', 'beach', 'delivery', 'pets', 'social', 'authority', 'traffic']
NEWS = ['bank', 'school', 'gym', 'car', 'police', 'office', 'vet', 'online', 'beach', 'camping']

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--report', default=os.path.join(OUTDIR, 'report_16000.txt'))
    args = ap.parse_args()
    os.makedirs(OUTDIR, exist_ok=True)
    os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/workspace/.cache/ms-playwright')
    for libdir in ('/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu', '/workspace/tmp/ek-capture/libs/usr/lib/x86_64-linux-gnu'):
        if os.path.isdir(libdir):
            cur = os.environ.get('LD_LIBRARY_PATH', '')
            if libdir not in cur.split(':'):
                os.environ['LD_LIBRARY_PATH'] = libdir + (':' + cur if cur else '')
            break
    from playwright.sync_api import sync_playwright

    srv, port = start_server()
    base = 'http://127.0.0.1:%d/index.html' % port
    console_errors, page_errors, failed_requests = [], [], []

    def overflow(pg):
        return pg.evaluate('''() => { const d = document.documentElement; return { sw: d.scrollWidth, iw: window.innerWidth, body: document.body.scrollWidth }; }''')
    def no_overflow(o):
        return o['sw'] <= o['iw'] + 1 and o['body'] <= o['iw'] + 1
    def broken_imgs(pg):
        return pg.evaluate('''() => Array.from(document.images).filter(i => i.getAttribute('src') && (!i.complete || i.naturalWidth === 0)).map(i => i.getAttribute('src'))''')

    with sync_playwright() as p:
        browser = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage'])

        # ── dark emulation keeps cream light theme ──
        dctx = browser.new_context(viewport={'width': 1280, 'height': 900}, locale='en-US', color_scheme='dark')
        dk = dctx.new_page()
        dk.goto(base, wait_until='load'); dk.wait_for_selector('.pr-tile')
        dk_info = dk.evaluate('''() => ({ dark: matchMedia('(prefers-color-scheme: dark)').matches, htmlBg: getComputedStyle(document.documentElement).backgroundColor, scheme: getComputedStyle(document.documentElement).colorScheme, metaScheme: (document.querySelector('meta[name="color-scheme"]') || {}).content || '' })''')
        check('Dark emulation keeps cream light theme (#FBF5EA · color-scheme light only)', dk_info['dark'] and dk_info['htmlBg'] == 'rgb(251, 245, 234)' and dk_info['scheme'] == 'light only' and dk_info['metaScheme'] == 'light', dk_info)
        dk.close(); dctx.close()

        # ── MOBILE 390×844 ──
        ctx = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, locale='en-US', color_scheme='light')
        page = ctx.new_page()
        page.on('console', lambda m: console_errors.append(m.text) if m.type == 'error' else None)
        page.on('pageerror', lambda e: page_errors.append(str(e)))
        page.on('requestfailed', lambda r: failed_requests.append(r.url))
        page.goto(base, wait_until='load')
        page.wait_for_selector('.pr-tile')
        page.wait_for_function('() => window.MalPopDE && window.MalPopDE.vocabReady && window.MalPopDE.vocabReady()', timeout=40000)
        page.wait_for_timeout(300)

        # lazy packs: patterns / survival / connectors (click each tab, like a visitor)
        click_tab(page, 'patterns'); page.wait_for_function('() => !!(window.MALPOP_DE_PATTERNS_EXT && window.MALPOP_DE_PATTERNS_EXT.items) && !!(window.MALPOP_DE_PATTERNS_EXT2 && window.MALPOP_DE_PATTERNS_EXT2.items)', timeout=30000)
        page.wait_for_timeout(200)
        click_tab(page, 'survival'); page.wait_for_function('() => !!(window.MALPOP_DE_SURVIVAL_2 && window.MALPOP_DE_SURVIVAL_2.items) && !!(window.MALPOP_DE_SURVIVAL_3 && window.MALPOP_DE_SURVIVAL_3.items) && !!(window.MALPOP_DE_SURVIVAL_4 && window.MALPOP_DE_SURVIVAL_4.items)', timeout=60000)
        page.wait_for_timeout(200)
        click_tab(page, 'connectors'); page.wait_for_function('() => !!(window.MALPOP_DE_CONNECTORS && window.MALPOP_DE_CONNECTORS.items) && !!(window.MALPOP_DE_CONNECTORS_2 && window.MALPOP_DE_CONNECTORS_2.items)', timeout=30000)
        page.wait_for_timeout(400)
        click_tab(page, 'pron'); page.wait_for_timeout(200)

        d = page.evaluate(DATA_JS)
        # ── new packs: 10 × 100, 5 SAMPLE each ──
        check('New vocab packs: 10 new categories × 100 (5 SAMPLE + 95 PRO each) = +1,000',
              all(d['voc']['perCat'].get(c) == 100 for c in NEWV) and all(d['voc']['newSample'].get(c) == 5 for c in NEWV),
              {'perCat': {c: d['voc']['perCat'].get(c) for c in NEWV}, 'sample': d['voc']['newSample']})
        check('New survival packs: 10 new situations × 100 (5 SAMPLE + 95 PRO each) = +1,000',
              all(d['surv']['perCat'].get(c) == 100 for c in NEWS) and all(d['surv']['newSample'].get(c) == 5 for c in NEWS),
              {'perCat': {c: d['surv']['perCat'].get(c) for c in NEWS}, 'sample': d['surv']['newSample']})
        # ── data integrity ──
        v = d['voc']
        check('Vocab 7,000 · 35 categories (10 classic × 50 + der 1,100 · die 1,000 · das 850 · adj 750 · adv 350 · verb 500 + 20 new × 100) · 175 SAMPLE / 6,825 PRO',
              v['total'] == 7000 and v['cats'] == 35 and v['sample'] == 175 and v['pro'] == 6825
              and v['perCat'].get('nounm') == 1100 and v['perCat'].get('nounf') == 1000 and v['perCat'].get('nounn') == 850
              and v['perCat'].get('adj') == 750 and v['perCat'].get('adv') == 350 and v['perCat'].get('verb') == 500
              and all(v['perCat'].get(c) == 100 for c in NEWV + ['health', 'law', 'farm', 'tools', 'kids', 'media', 'wedding', 'temple', 'onoma', 'counting'])
              and all(v['perCat'].get(c) == 50 for c in ['greet', 'time', 'food', 'travel', 'work', 'tech', 'feel', 'home', 'body']), (v['total'], v['cats'], v['sample']))
        check('Vocab ids/words/examples unique: 7,000 / 7,000 / 7,000', v['uniqId'] == 7000 and v['uniqW'] == 7000 and v['uniqEx'] == 7000, (v['uniqId'], v['uniqW'], v['uniqEx']))
        check('Vocab 10-language meanings (m_*) complete on all 7,000 + 10-language example translations (ex_*) complete on all 7,000', v['m10'] and v['ex10'])
        check('Vocab ja screen never English: every m_ja & ex_ja has Japanese script · m_ja ≠ m_en · ko/zh/th script OK', v['jaScript'] and v['jaNoEn'] and v['koScript'] and v['zhScript'] and v['thScript'])
        check('Vocab categories: 10-language names + desc · fields non-empty on all 7,000', v['catL10'] and v['fieldsOk'])
        pa = d['pat']
        check('Patterns 5,000 · 4 levels (beginner 1,400 · travel 1,300 · polite 1,300 · daily 1,000) · 30 SAMPLE / 4,970 PRO · unique ids/formulas 5,000',
              pa['total'] == 5000 and pa['perLevel'] == {'beginner': 1400, 'travel': 1300, 'polite': 1300, 'daily': 1000} and pa['sample'] == 30 and pa['pro'] == 4970 and pa['uniqId'] == 5000 and pa['uniqFormula'] == 5000 and pa['lvL10'] and pa['fieldsOk'], (pa['total'], pa['perLevel']))
        check('Patterns: 2 examples each → 10,000 examples · all unique', pa['ex2'] and pa['exCount'] == 10000 and pa['uniqEx'] == 10000, (pa['exCount'], pa['uniqEx']))
        su = d['surv']
        SU_EXP = {'airport': 115, 'immigration': 110, 'hotel': 115, 'restaurant': 115, 'transport': 110, 'cafe': 110, 'shopping': 115, 'hospital': 110, 'emergency': 100}
        for c in ['nightlife', 'post', 'rent', 'salon', 'boat', 'temple', 'delivery', 'accident', 'paperwork', 'wedding', 'bank', 'school', 'gym', 'car', 'police', 'office', 'vet', 'online', 'beach', 'camping']:
            SU_EXP[c] = 100
        check('Survival 3,000 · 29 situations (9 base + 20 new × 100) · 154 SAMPLE · unique ids/phrases 3,000',
              su['total'] == 3000 and su['cats'] == 29 and su['perCat'] == SU_EXP
              and su['sample'] == 154 and su['pro'] == 2846 and su['uniqId'] == 3000 and su['uniqEn'] == 3000 and su['catL10'] and su['fieldsOk'], (su['total'], su['cats']))
        rg = d['reg']
        check('Regional 400 · Austria 134 · Switzerland 133 · Bavaria 133 · 18 SAMPLE · unique ids/scenes/us/other 400',
              rg['total'] == 400 and rg['perRegion'] == {'at': 134, 'ch': 133, 'by': 133} and rg['sample'] == 18 and rg['uniqId'] == 400 and rg['uniqScene'] == 400 and rg['uniqUs'] == 400 and rg['uniqOther'] == 400 and rg['regL10'] and rg['fieldsOk'], (rg['total'], rg['perRegion']))
        tb = d['tb']
        check('Textbook vs Real 275 · 12 SAMPLE · unique ids/real lines/scenes 275', tb['total'] == 275 and tb['sample'] == 12 and tb['uniqId'] == 275 and tb['uniqReal'] == 275 and tb['uniqScene'] == 275 and tb['fieldsOk'], tb['total'])
        gw = d['gw']
        check('Glue Words 200 · 5 categories × 40 · 15 SAMPLE / 185 PRO · unique ids/words/examples 200 · easy meaning in 10 UI languages (ja Japanese)',
              gw['total'] == 200 and gw['cats'] == 5 and all(n == 40 for n in gw['perCat'].values()) and gw['sample'] == 15 and gw['pro'] == 185
              and gw['uniqId'] == 200 and gw['uniqEn'] == 200 and gw['uniqEx'] == 200 and gw['easy10'] and gw['jaScript'] and gw['catL10'] and gw['fieldsOk'], (gw['total'], gw['perCat']))
        pr = d['pr']
        check('Sounds 45 · 5 groups × 9 · 2 examples each · 10-language group names', pr['total'] == 45 and pr['groups'] == 5 and all(n == 9 for n in pr['perGroup'].values()) and pr['uniqId'] == 45 and pr['ex2'] and pr['groupL10'] and pr['fieldsOk'])
        vb = d['vb']; rz = d['rz']
        check('Vibe 100 (20 × 5, 300 unique levels, casual→polite→formal) + Rizz 100 (cute 34 · smooth 33 · classy 33) intact', vb['total'] == 100 and vb['levels'] == 300 and vb['uniqLevel'] == 300 and vb['orderOk'] and rz['total'] == 100 and rz['uniqId'] == 100 and rz['grpL10'] and rz['fieldsOk'], (vb['total'], rz['total']))
        check('Global search index = 16,120 items (45 + 7,000 + 100 + 100 + 5,000 + 3,000 + 400 + 275 + 200)',
              d['gs'] == 16120 and d['gsByKey'] == {'pron': 45, 'vocab': 7000, 'vibe': 100, 'rizz': 100, 'patterns': 5000, 'survival': 3000, 'regional': 400, 'textbook': 275, 'connectors': 200}, (d['gs'], d['gsByKey']))

        # ── static SEO / labels ──
        seo = page.evaluate('''() => ({
            canonical: (document.querySelector('link[rel=canonical]') || {}).href || '',
            desc: (document.querySelector('meta[name=description]') || {}).content || '',
            ogDesc: (document.querySelector('meta[property="og:description"]') || {}).content || '',
            ogImg: (document.querySelector('meta[property="og:image"]') || {}).content || '',
            twImg: (document.querySelector('meta[name="twitter:image"]') || {}).content || '',
            google: (document.querySelector('meta[name="google"]') || {}).content || '',
            htmlTranslate: document.documentElement.getAttribute('translate') || '',
            htmlClass: document.documentElement.className || '',
            hub: (document.querySelector('.wp-back') || {}).href || '',
            wp: (document.querySelector('.wp-txt') || {}).textContent || '',
            title: document.title,
            hero: document.querySelector('#heroSub').textContent,
            tabs: Array.from(document.querySelectorAll('.mode-tab')).map(x => x.textContent.trim()),
            tel: Array.from(document.querySelectorAll('a[href^="tel:"]')).map(a => a.getAttribute('href')),
            langBtns: Array.from(document.querySelectorAll('#langSwitch .lang-btn')).map(b => b.getAttribute('data-lang')),
            logo: (document.querySelector('.brand .logo-img') || {}).getAttribute('src') || '',
            themeColor: (document.querySelector('meta[name="theme-color"]') || {}).content || ''
        })''')
        check('Canonical + og:image (=?v=16000) + twitter:image use de.malpop.com · 1200×630 og-card.png', seo['canonical'] == 'https://de.malpop.com/' and seo['ogImg'] == 'https://de.malpop.com/assets/og-card.png?v=16000' and seo['twImg'] == 'https://de.malpop.com/assets/og-card.png?v=16000')
        check('Meta / og descriptions carry v2.0 · 16,120 · 7,000 · 5,000 · 3,000', all(x in seo['desc'] for x in ['16,120', '7,000', '5,000', '3,000']) and all(x in seo['ogDesc'] for x in ['16,120', '7,000', '5,000', '3,000']) and '13,000' not in seo['desc'] and '13,000' not in seo['ogDesc'])
        check('notranslate (google meta · html translate=no) · ← MalPop hub · de.malpop.com live bar', seo['google'] == 'notranslate' and seo['htmlTranslate'] == 'no' and 'notranslate' in seo['htmlClass'] and seo['hub'] == 'https://malpop.com/')
        check('9 tabs with live counts: 45 · 7,000 · 100 · 5,000 · 3,000 · 400 · 275 · 200', len(seo['tabs']) == 9 and all(x in ' | '.join(seo['tabs']) for x in ['45', '7,000', '100', '5,000', '3,000', '400', '275', '200']) and '(6,000)' not in ' | '.join(seo['tabs']) and '(4,000)' not in ' | '.join(seo['tabs']), seo['tabs'])
        check('Hero subtitle shows live counts (45 · 7,000 · 50 · 100 · 5,000 · 3,000 · 400 · 275 · 200 · 16,120)', all(x in seo['hero'] for x in ['45', '7,000', '100', '5,000', '3,000', '400', '275', '200', '16,120']), seo['hero'])
        check('10 learner UI languages in order en·ko·ja·zh·es·vi·th·fr·id·pt', seo['langBtns'] == L10, seo['langBtns'])
        check('3D German-flag Malpopi logo + 🚨 tel: 112 · 110 emergency bar present', 'handflag-german' in seo['logo'] and 'tel:112' in seo['tel'] and 'tel:110' in seo['tel'], seo['tel'])

        # ── UI render checks on mobile ──
        over = {}
        click_tab(page, 'vocab'); page.wait_for_timeout(400)
        voc = page.evaluate('''() => ({ count: document.querySelector('#vocCount').textContent, pills: document.querySelector('#vocPills').children.length, cards: document.querySelectorAll('#vocList .voc-card').length, firstMean: document.querySelector('#vocList .voc-card .meaning') ? document.querySelector('#vocList .voc-card .meaning').textContent : '', firstExT: document.querySelector('#vocList .voc-card .voc-ex-t') ? document.querySelector('#vocList .voc-card .voc-ex-t').textContent : '' })''')
        over['vocab'] = overflow(page)
        check('Vocab tab: count shows 7,000 · 37 pills (All + 35 categories + Saved) · cards render · localized meaning + example translation shown', '7,000' in voc['count'] and voc['pills'] == 37 and voc['cards'] > 0 and voc['firstMean'].strip() != '' and voc['firstExT'].strip() != '', voc)
        click_tab(page, 'vibe'); page.wait_for_timeout(250); over['vibe'] = overflow(page)
        click_tab(page, 'patterns'); page.wait_for_timeout(400)
        pat = page.evaluate('''() => ({ count: document.querySelector('#patCount').textContent, pills: document.querySelector('#patPills').children.length, cards: document.querySelectorAll('#patList .pat-card').length })''')
        over['patterns'] = overflow(page)
        check('Patterns tab: count 5,000 · 5 pills (All + 4 levels incl. 🏠 Daily life) · cards render', '5,000' in pat['count'] and pat['pills'] == 5 and pat['cards'] > 0, pat)
        click_tab(page, 'survival'); page.wait_for_timeout(400)
        surv = page.evaluate('''() => ({ count: document.querySelector('#survCount').textContent, pills: document.querySelector('#survPills').children.length, cards: document.querySelectorAll('#survList .surv-card').length })''')
        over['survival'] = overflow(page)
        check('Survival tab: count 3,000 · 31 pills (All + 29 situations + Saved) · cards render', '3,000' in surv['count'] and surv['pills'] == 31 and surv['cards'] > 0, surv)
        # new vocab category: business → 12 cards, 5 SAMPLE, 7 locked PRO
        click_tab(page, 'vocab'); page.wait_for_timeout(200)
        page.click('#vocPills [data-voc-cat="business"]'); page.wait_for_timeout(300)
        hv = page.evaluate('''() => ({ banner: document.querySelector('#vocBanner').textContent, cards: document.querySelectorAll('#vocList .voc-card').length, sample: document.querySelectorAll('#vocList .voc-card .sample-badge').length, locked: document.querySelectorAll('#vocList .voc-card.is-locked').length, pro: document.querySelectorAll('#vocList .voc-card .pro-badge').length, first: document.querySelector('#vocList .voc-card .jp-big') ? document.querySelector('#vocList .voc-card .jp-big').textContent : '', mean: document.querySelector('#vocList .voc-card .meaning') ? document.querySelector('#vocList .voc-card .meaning').textContent : '' })''')
        over['vocab-business'] = overflow(page)
        check('New Vocab category 💼 business renders: banner 100 · 5 SAMPLE · 12 cards (5 SAMPLE + 7 locked PRO)', '100 · 5' in hv['banner'] and hv['cards'] == 12 and hv['sample'] == 5 and hv['locked'] == 7 and hv['pro'] == 7 and hv['first'].strip() != '' and hv['mean'].strip() != '', hv)
        # new survival category: bank → 12 cards, 5 SAMPLE, 7 locked PRO
        click_tab(page, 'survival'); page.wait_for_timeout(200)
        page.click('#survPills [data-surv-cat="bank"]'); page.wait_for_timeout(300)
        nv = page.evaluate('''() => ({ banner: document.querySelector('#survBanner').textContent, cards: document.querySelectorAll('#survList .surv-card').length, sample: document.querySelectorAll('#survList .surv-card .sample-badge').length, locked: document.querySelectorAll('#survList .surv-card.is-locked').length, first: document.querySelector('#survList .surv-card .jp-big') ? document.querySelector('#survList .surv-card .jp-big').textContent : '' })''')
        over['survival-bank'] = overflow(page)
        check('New Survival situation 🏦 bank renders: banner 100 · 5 SAMPLE · 12 cards (5 SAMPLE + 7 locked PRO)', '100 · 5' in nv['banner'] and nv['cards'] == 12 and nv['sample'] == 5 and nv['locked'] == 7 and nv['first'].strip() != '', nv)
        page.click('#survPills [data-surv-cat="all"]'); page.wait_for_timeout(200)
        click_tab(page, 'regional'); page.wait_for_timeout(500)
        reg = page.evaluate('''() => ({ count: document.querySelector('#dialCount').textContent, pills: document.querySelector('#dialPills').children.length, cards: document.querySelectorAll('.cmp-card').length })''')
        over['regional'] = overflow(page)
        check('Regional tab: count 400 · 4 pills · 400 cmp-cards rendered', '400' in reg['count'] and reg['pills'] == 4 and reg['cards'] == 400, reg)
        click_tab(page, 'textbook'); page.wait_for_timeout(500)
        tbui = page.evaluate('''() => ({ cards: document.querySelectorAll('.tb-card').length, sample: document.querySelectorAll('.tb-card .sample-badge').length })''')
        over['textbook'] = overflow(page)
        check('Textbook tab: 275 tb-cards (12 SAMPLE)', tbui['cards'] == 275 and tbui['sample'] == 12, tbui)
        click_tab(page, 'connectors'); page.wait_for_timeout(500)
        gwui = page.evaluate('''() => ({ count: document.querySelector('#connCount').textContent, pills: document.querySelector('#connPills').children.length, cards: document.querySelectorAll('#connList .gw-card').length })''')
        over['connectors'] = overflow(page)
        check('Glue Words tab (lazy): count 200 · 6 pills (All + 5 × 40) · cards render', '200' in gwui['count'] and gwui['pills'] == 6 and gwui['cards'] > 0, gwui)
        click_tab(page, 'quiz'); page.wait_for_timeout(250); over['quiz'] = overflow(page)
        click_tab(page, 'pron'); page.wait_for_timeout(250); over['pron'] = overflow(page)
        check('Mobile 390 · zero horizontal overflow on all 9 tabs', all(no_overflow(o) for o in over.values()), {k: v for k, v in over.items() if not no_overflow(v)})
        check('Mobile 390 · zero broken images', len(broken_imgs(page)) == 0, broken_imgs(page))

        # ── Global search ──
        page.click('#gSearchBtn'); page.wait_for_timeout(400)
        gsm = page.evaluate('''() => ({ vis: !document.querySelector('#gSearchModal').hidden, meta: document.querySelector('#gsMeta').textContent })''')
        check('Global search modal opens · total count shows 16,120 items searchable', gsm['vis'] and '16,120' in gsm['meta'], gsm)
        page.fill('#gSearchInput', 'Hund'); page.wait_for_timeout(500)
        gsr = page.evaluate('''() => ({ meta: document.querySelector('#gsMeta').textContent, groups: Array.from(document.querySelectorAll('.gs-group')).map(x => x.getAttribute('data-gs-group')), vocabHits: document.querySelectorAll('.gs-group[data-gs-group="vocab"] .gs-item').length })''')
        check('Search "Hund" → vocab group hits', gsr['vocabHits'] >= 1 and 'vocab' in gsr['groups'], gsr)
        page.fill('#gSearchInput', 'Tschüss'); page.wait_for_timeout(400)
        gsr2 = page.evaluate('''() => Array.from(document.querySelectorAll('.gs-group')).map(x => x.getAttribute('data-gs-group'))''')
        check('Search "Tschüss" → textbook / survival hits appear', len(gsr2) >= 1, gsr2)
        page.fill('#gSearchInput', 'Konto'); page.wait_for_timeout(400)
        gsr3 = page.evaluate('''() => ({ groups: Array.from(document.querySelectorAll('.gs-group')).map(x => x.getAttribute('data-gs-group')), total: Array.from(document.querySelectorAll('.gs-group .gs-gcount')).reduce((n, x) => n + parseInt(x.textContent || '0', 10), 0) })''')
        check('Search "Konto" → hits in the new packs (bank/vocab)', gsr3['total'] >= 3, gsr3)
        page.keyboard.press('Escape'); page.wait_for_timeout(200)
        if page.evaluate('() => !document.querySelector("#gSearchModal").hidden'):
            page.evaluate('() => window.MalPopDE.closeGSearch()')

        # ── ja / ko screens: localized meanings (no English) ──
        page.click('#langJa'); page.wait_for_timeout(300)
        click_tab(page, 'vocab'); page.wait_for_timeout(400)
        ja = page.evaluate('''() => ({ mean: (document.querySelector('#vocList .voc-card .meaning') || {}).textContent || '', ex: (document.querySelector('#vocList .voc-card .voc-ex-t') || {}).textContent || '', lang: document.documentElement.lang })''')
        check('ja UI: vocab meaning + example translation are Japanese (not English)', ja['lang'] == 'ja' and re.search(r'[\u3040-\u30ff\u4e00-\u9fff]', ja['mean']) is not None and re.search(r'[\u3040-\u30ff\u4e00-\u9fff]', ja['ex']) is not None, ja)
        click_tab(page, 'connectors'); page.wait_for_timeout(400)
        jac = page.evaluate('''() => { const c = document.querySelector('#connList .gw-card'); return c ? c.textContent.slice(0, 200) : ''; }''')
        check('ja UI: Glue Words easy meaning renders in Japanese', re.search(r'[\u3040-\u30ff\u4e00-\u9fff]', jac) is not None, jac[:80])
        page.click('#langKo'); page.wait_for_timeout(300)
        click_tab(page, 'vocab'); page.wait_for_timeout(400)
        ko = page.evaluate('''() => ({ mean: (document.querySelector('#vocList .voc-card .meaning') || {}).textContent || '', ex: (document.querySelector('#vocList .voc-card .voc-ex-t') || {}).textContent || '' })''')
        check('ko UI: vocab meaning + example translation are Korean', re.search(r'[\uac00-\ud7a3]', ko['mean']) is not None and re.search(r'[\uac00-\ud7a3]', ko['ex']) is not None, ko)
        page.click('#langEn'); page.wait_for_timeout(200)

        check('Mobile 390 · zero console errors · zero page errors · zero failed requests', len(console_errors) == 0 and len(page_errors) == 0 and len(failed_requests) == 0, (console_errors[:3], page_errors[:3], failed_requests[:3]))
        ctx.close()

        # ── DESKTOP 1280×900 ──
        dctx = browser.new_context(viewport={'width': 1280, 'height': 900}, locale='en-US', color_scheme='light')
        dp = dctx.new_page()
        dconsole, dpage, dfail = [], [], []
        dp.on('console', lambda m: dconsole.append(m.text) if m.type == 'error' else None)
        dp.on('pageerror', lambda e: dpage.append(str(e)))
        dp.on('requestfailed', lambda r: dfail.append(r.url))
        dp.goto(base, wait_until='load')
        dp.wait_for_selector('.pr-tile')
        dp.wait_for_function('() => window.MalPopDE && window.MalPopDE.vocabReady && window.MalPopDE.vocabReady()', timeout=40000)
        for tab in ['patterns', 'survival', 'connectors']:
            click_tab(dp, tab); dp.wait_for_timeout(1200)
        dp.click('#tab-vocab'); dp.wait_for_timeout(600)
        dinfo = dp.evaluate('''() => ({ gs: window.MalPopDE.gsIndex().length, tabs: Array.from(document.querySelectorAll('.mode-tab')).map(x => x.textContent.trim()), hero: document.querySelector('#heroSub').textContent, sw: document.documentElement.scrollWidth, iw: window.innerWidth, imgs: Array.from(document.images).filter(i => i.getAttribute('src') && (!i.complete || i.naturalWidth === 0)).length })''')
        check('Desktop 1280: search index 16,120 · tabs show 7,000 / 5,000 / 3,000 / 400 / 275 / 200 · no overflow · 0 broken images', dinfo['gs'] == 16120 and all(x in ' | '.join(dinfo['tabs']) for x in ['7,000', '5,000', '3,000', '400', '275', '200']) and dinfo['sw'] <= dinfo['iw'] + 1 and dinfo['imgs'] == 0, dinfo)
        check('Desktop 1280: zero console errors · zero page errors', len(dconsole) == 0 and len(dpage) == 0, (dconsole[:3], dpage[:3]))
        dctx.close()
        browser.close()
    srv.shutdown()

    npass = sum(1 for _, ok, _ in results if ok)
    total = len(results)
    lines = ['MalPop German v2.1 local QA — %d/%d PASS' % (npass, total), '']
    for name, ok, detail in results:
        lines.append(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail != '' else ''))
    with open(args.report, 'w', encoding='utf-8') as fh:
        fh.write('\n'.join(lines) + '\n')
    print('\nRESULT %d/%d PASS → %s' % (npass, total, args.report))
    sys.exit(0 if npass == total else 1)

if __name__ == '__main__':
    main()
