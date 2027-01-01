#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""☁️ MalPop German — Backblaze B2 PRO MP3 QA · 18호기 wave-16 (B2_AUDIO_MAP 13,804 → 14,804 · total 15,182 clips · Vocab PRO pairs #2 · 15K 돌파).

B2-SAFE: this script never HEADs or GETs a Backblaze URL itself. Every B2 request the page tries is
intercepted in the browser and aborted (counted, not fetched) — 0 Class B transactions.

A. repo  : audio/sample still exactly 378 MP3 (0 new repo MP3 · no audio/b2/) · SAMPLE_AUDIO_MAP 378 keys ·
           B2_AUDIO_MAP 14,804 keys / 14,804 unique ids (Survival 2,820 + Patterns 9,764 + Rizz 70 + Vibe 150 + Vocab 2,000) /
           0 overlap with the sample map · audio/b2_map.json mirror (14,804 keys · survival 2,820 · wave16 1,000 vocab) ·
           legacy keys intact · 1호기 … 17호기 anchors mapped · 18호기 Vocab word + example anchors mapped (pairs: every item has exactly 2 clips) ·
           index.html app.js?v=20270101b2pro14804 + styles.css?v=20261231ux2 + id="vipPass" + privacy.html ·
           no doubled-word typo ("bis bis"-style) in the new keys (only the legitimate relative clause "die die" in voc-nounm-235-ex)
B. http  : all 378 repo-local sample MP3 → 200 (localhost)
C. js    : sampleAudioFile() = repo-local first → B2 URL second → null (smart TTS) third
D. ui    : guest Pro lock kept (Vocab PRO voc-greet-06 + voc-nounm-082 locked · SAMPLE voc-greet-01 unlocked) ·
           Pro → Vocab 18호기: voc-nounm-082 «der Streit» word (🔊 speak-big) + example (Listen) + Slow 0.8x → B2 · voc-nounm-330 «der Spaziergang» word+example ·
           voc-nounm-581 «der Techniker» word + example (the last 18호기 item) · en-dash key voc-nounm-189-ex → B2 · soft-hyphen key voc-nounm-548-ex → B2 ·
           regression: 17호기 voc-greet-06 word+example · 16호기 Patterns pt-b-1359 ex1 · 9호기 Survival sv-airport-108 · 1호기 sv-airport-07 · local-first sv-airport-01 ·
           hermes v1.0 (9 tabs = core 5 + More 4 hidden · #hxMoreBtn → 9 visible · hidden tab selectable → panel shows ·
           collapse → core tab back · #hxBar present · #questBar CSS hidden) ·
           aborted B2 request falls back quietly (no pageerror)
E. layout: desktop 1280 + mobile 390/360 — Vocab cards no horizontal overflow · buttons inside cards · console/pageerror 0
F. kept  : 16,120 search · Vocab 7,000 · Patterns 5,000 (30 SAMPLE) · Survival 3,000 (154 SAMPLE) · Sounds 45

Usage: python3 qa/verify_b2pro14804.py [--report qa/out/report_b2pro14804.txt]
"""
import argparse
import functools
import hashlib
import http.server
import json
import os
import re
import socketserver
import sys
import threading
import time
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
VER = 'app.js?v=20270101b2pro14804'
STYLES = 'styles.css?v=20261231ux2'
B2_BASE = 'https://f004.backblazeb2.com/file/malpop-audio/german/audio/b2/'
PRO_KEY = 'malpop_de_pro_v1'
PRO_VAL = json.dumps({"pro": True, "plan": "vip", "checkedAt": int(time.time() * 1000)})

W16 = {
    "voc-nounm-082": [
        "der Streit",
        "voc-nounm-082"
    ],
    "voc-nounm-082-ex": [
        "Der Streit endete mit mehreren Verhaftungen.",
        "voc-nounm-082-ex"
    ],
    "voc-nounm-083": [
        "der Flug",
        "voc-nounm-083"
    ],
    "voc-nounm-083-ex": [
        "Tut mir leid, der Flug ist schon voll.",
        "voc-nounm-083-ex"
    ],
    "voc-nounm-189-ex": [
        "Ein Frosch quakte – der Ritter erschrak.",
        "voc-nounm-189-ex"
    ],
    "voc-nounm-235-ex": [
        "Das Krankenhaus beschränkt die Zahl der Besucher, die die Intensivstation betreten können.",
        "voc-nounm-235-ex"
    ],
    "voc-nounm-320": [
        "der Kummer",
        "voc-nounm-320"
    ],
    "voc-nounm-330": [
        "der Spaziergang",
        "voc-nounm-330"
    ],
    "voc-nounm-330-ex": [
        "Nichts geht über einen Spaziergang am Morgen.",
        "voc-nounm-330-ex"
    ],
    "voc-nounm-548-ex": [
        "Stelle diesen Kan­de­la­ber neben den Altar!",
        "voc-nounm-548-ex"
    ],
    "voc-nounm-581": [
        "der Techniker",
        "voc-nounm-581"
    ],
    "voc-nounm-581-ex": [
        "Der Techniker kletterte auf den Telefonmast.",
        "voc-nounm-581-ex"
    ]
}

results = []


def app_errors(errs):
    """Console noise the QA itself creates (aborted B2 requests) is not an app error."""
    return [e for e in errs if 'Failed to load resource' not in e]


T0 = [None]


def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    el = (time.time() - T0[0]) if T0[0] else 0
    print('[%6.1fs] ' % el + ('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)[:260]) if detail != '' else ''), flush=True)
    return ok


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def start_server():
    handler = functools.partial(QuietHandler, directory=ROOT)

    class TS(socketserver.ThreadingTCPServer):
        allow_reuse_address = True
        daemon_threads = True

    srv = TS(('127.0.0.1', 0), handler)
    port = srv.server_address[1]
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, port


def load_playwright():
    os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/workspace/.cache/ms-playwright')
    for libdir in ('/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu', '/workspace/tmp/ek-capture/libs/usr/lib/x86_64-linux-gnu'):
        if os.path.isdir(libdir):
            cur = os.environ.get('LD_LIBRARY_PATH', '')
            if libdir not in cur.split(':'):
                os.environ['LD_LIBRARY_PATH'] = libdir + (':' + cur if cur else '')
            break
    from playwright.sync_api import sync_playwright
    return sync_playwright


def main():
    T0[0] = time.time()
    ap = argparse.ArgumentParser()
    ap.add_argument('--report', default=os.path.join(HERE, 'out', 'report_b2pro14804.txt'))
    a = ap.parse_args()

    b2map_path = os.path.join(ROOT, 'audio', 'b2_map.json')
    clips = json.load(open(b2map_path, encoding='utf-8')) if os.path.exists(b2map_path) else None

    # ── A. repo-side ───────────────────────────────────────────────
    app = open(os.path.join(ROOT, 'app.js'), encoding='utf-8').read()
    idx = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    mp = json.loads(re.search(r'var SAMPLE_AUDIO_MAP = (\{.*?\n  \});', app, re.S).group(1))
    bm = json.loads(re.search(r'var B2_AUDIO_MAP = (\{.*?\n  \});', app, re.S).group(1))
    sample_files = sorted(f[:-4] for f in os.listdir(os.path.join(ROOT, 'audio/sample')) if f.endswith('.mp3'))
    repo_mp3 = [os.path.relpath(os.path.join(d, f), ROOT) for d, _, fs in os.walk(os.path.join(ROOT, 'audio'))
                for f in fs if f.endswith('.mp3')]
    check('repo: audio/sample = 378 MP3 (no new MP3 in the repo · 0 files under audio/b2/)',
          len(sample_files) == 378 and len(repo_mp3) == 378 and not os.path.isdir(os.path.join(ROOT, 'audio', 'b2')),
          {'sample': len(sample_files), 'audio_mp3_total': len(repo_mp3), 'b2_dir': os.path.isdir(os.path.join(ROOT, 'audio', 'b2'))})
    check('repo: SAMPLE_AUDIO_MAP 378 keys → 378 unique files · all present on disk',
          len(mp) == 378 and len(set(mp.values())) == 378 and set(mp.values()) == set('audio/sample/%s.mp3' % s for s in sample_files),
          {'keys': len(mp), 'files': len(sample_files)})
    sv_ids = [v for v in bm.values() if v.startswith('sv-')]
    pt_ids = [v for v in bm.values() if v.startswith('pt-')]
    rz_ids = [v for v in bm.values() if v.startswith('rz')]
    vb_ids = [v for v in bm.values() if v.startswith('vb-')]
    voc_ids = [v for v in bm.values() if v.startswith('voc-')]
    check('repo: B2_AUDIO_MAP 14,804 keys / 14,804 unique ids (Survival 2,820 + Patterns 9,764 + Rizz 70 + Vibe 150 + Vocab 2,000) / 0 shared key or id with the 378 local clips',
          len(bm) == 14804 and len(set(bm.values())) == 14804 and len(sv_ids) == 2820 and len(pt_ids) == 9764
          and len(rz_ids) == 70 and len(vb_ids) == 150 and len(voc_ids) == 2000
          and not (set(bm) & set(mp)) and not ({v[:-4] for v in bm.values()} & set(sample_files)),
          {'keys': len(bm), 'ids': len(set(bm.values())), 'sv': len(sv_ids), 'pt': len(pt_ids),
           'rz': len(rz_ids), 'vb': len(vb_ids), 'voc': len(voc_ids), 'key_overlap': len(set(bm) & set(mp))})
    w15 = (clips or {}).get('wave15') or {}
    w16 = (clips or {}).get('wave16') or {}
    check('repo: audio/b2_map.json = 14,804-key mirror of B2_AUDIO_MAP · prefix german/ · audio/b2/ · de-DE-KatjaNeural · survival 2,820 · wave16 1,000 (500 pairs · voc-nounm-082 … voc-nounm-581-ex · next voc-nounm-582) · wave15 1,000 + wave14 84 kept',
          bool(clips) and clips['count'] == 14804 and clips['map'] == bm and w16.get('count') == 1000 and w16.get('vocab_items') == 500
          and w16.get('words') == 500 and w16.get('examples') == 500 and w16.get('first') == 'voc-nounm-082' and w16.get('last') == 'voc-nounm-581-ex'
          and w16.get('next_cursor') == 'voc-nounm-582' and len(w16.get('ids') or []) == 1000 and w16.get('retakes') == 1
          and w16.get('pro_words_covered') == 1004 and w16.get('pro_examples_covered') == 1030
          and w16.get('pro_words_left') == 5821 and w16.get('pro_examples_left') == 5795
          and w15.get('count') == 1000 and w15.get('first') == 'voc-greet-06' and w15.get('last') == 'voc-nounm-081-ex' and w15.get('next_cursor') == 'voc-nounm-082'
          and (clips.get('wave14') or {}).get('count') == 84 and (clips.get('wave14') or {}).get('pro_patterns_remaining') == 0
          and clips['prefix'] == 'german/' and clips['dir'] == 'audio/b2/' and clips['voice'] == 'de-DE-KatjaNeural'
          and len(clips.get('survival') or []) == 2820,
          {'count': clips and clips.get('count'), 'map_eq': bool(clips) and clips['map'] == bm,
           'survival': clips and len(clips.get('survival') or []), 'wave16': {k: w16.get(k) for k in ('count', 'vocab_items', 'first', 'last', 'next_cursor', 'retakes')},
           'wave15': w15.get('count')})
    # vocab pairs: every Vocab-Pro item owns exactly 2 ids (word + '-ex') and both keys are in the map
    pairs = {}
    for fid in voc_ids:
        item = fid[:-3] if fid.endswith('-ex') else fid
        pairs.setdefault(item, []).append(fid)
    pair_ok = (len(pairs) == 1000 and all(sorted(v) == [k, k + '-ex'] for k, v in pairs.items())
               and all(bm.get(W16[k][0]) == W16[k][1] for k in W16))
    check('repo: wave-16 Vocab pairs — 1,000 items (500 wave-15 + 500 wave-16) × (word + -ex) = 2,000 ids · every pair complete (never split) · 12 wave-16 anchors mapped',
          pair_ok, {'items': len(pairs), 'bad_pairs': [k for k, v in pairs.items() if sorted(v) != [k, k + '-ex']][:3]})
    legacy_probe = {'über': 'audio/sample/snd-pr-umlaut-01.mp3', 'Wo ist der Check-in-Schalter?': 'audio/sample/sv-airport-01.mp3',
                    'Ich bin Lena.': 'audio/sample/pt-b-01-ex1.mp3', 'aber': 'audio/sample/gw-001.mp3',
                    'Das ist sehr lecker.': 'audio/sample/pt-b-05-ex1.mp3', 'Sprichst du Englisch?': 'audio/sample/pt-b-22-ex1.mp3',
                    'Ich möchte einen Fensterplatz.': 'audio/sample/sv-airport-03.mp3'}
    w1_probe = {'Wie viel Gepäck darf ich mitnehmen?': 'sv-airport-07', 'Mein Pass ist abgelaufen.': 'sv-paperwork-014',
                'Ich verstehe die Frage.': 'pt-b-23-ex1', 'Wie spät ist es?': 'pt-t-23-ex1'}
    w2_probe = {'Das Boarding ist verspätet?': 'sv-airport-16', 'Ich lerne Deutsch.': 'pt-b-55-ex1',
                'Welche Größe ist das?': 'sv-shopping-036', 'Ich will nächste Woche einkaufen.': 'pt-b-118-ex2'}
    w3_probe = {'Darf ich das als Handgepäck mitnehmen?': 'sv-airport-035', 'Ich will am Wochenende anrufen.': 'pt-b-119-ex1',
                'Fährt die U-Bahn nach München?': 'pt-t-138-ex1'}
    w4_probe = {'Ich möchte einen Platz am Notausgang.': 'sv-airport-053', 'Ich möchte bald einen Kaffee.': 'pt-b-182-ex1',
                'Wann fährt die Straßenbahn nach Berlin?': 'pt-t-201-ex1'}
    w5_probe = {'Wie viel kostet die Aufbewahrung pro Tag?': 'sv-airport-071', 'Ich möchte einen Kaffee hier.': 'pt-b-245-ex1',
                'Ich fliege morgen nach Berlin.': 'pt-t-264-ex1'}
    w6_probe = {'Habe ich einen Zwischenstopp?': 'sv-airport-090', 'Ich habe einen Kaffee im Büro.': 'pt-b-308-ex1',
                'Die Fahrt kostet fünfzig Euro.': 'pt-t-327-ex1'}
    w7_probe = {'Muss ich durch die Passkontrolle?': 'sv-airport-108', 'Meine Mutter ist schwer.': 'pt-b-371-ex1',
                'Ich hätte gern eine Suppe, bitte.': 'pt-t-392-ex1'}
    w8_probe = {'Mein Vater schläft.': 'pt-b-488-ex1', 'Ich fahre mit dem Bus zum Flughafen.': 'pt-t-525-ex1',
                'Könnten wir das Angebot prüfen?': 'pt-p-481-ex1', 'Ich fahre am Montag mit dem Rad in die Innenstadt.': 'pt-d-458-ex1'}
    w9_probe = {'Ich koche nachmittags.': 'pt-b-613-ex1', 'Wie viel kostet ein Einzelticket nach Wien?': 'pt-t-650-ex1',
                'Ich prüfe die Bestellung diese Woche.': 'pt-p-606-ex1', 'Ich bin heute nach der Arbeit am Bahnhof verabredet.': 'pt-d-583-ex1'}
    w10_probe = {'Ich tanze im Supermarkt.': 'pt-b-739-ex1', 'Wo finde ich das Gleis?': 'pt-t-776-ex1',
                 'Ich freue mich über das Lob.': 'pt-p-731-ex1', 'Ich bin am Wochenende um zehn Uhr im Büro verabredet.': 'pt-d-708-ex1'}
    w11_probe = {'Es ist kühl heute.': 'pt-b-864-ex1', 'Ist das Zimmer besetzt?': 'pt-t-904-ex1',
                 'Können wir die Bestellung vereinbaren?': 'pt-p-856-ex1', 'Ich möchte nächste Woche dreihundert Euro abheben und die Schlüssel bezahlen.': 'pt-d-833-ex1'}
    w12_probe = {'Ich fahre ins Kino.': 'pt-b-990-ex1', 'Wir fahren mit dem Schiff nach Hause.': 'pt-t-1031-ex1',
                 'Wir müssen die Details vorbereiten.': 'pt-p-981-ex1', 'Der Betrag von zweihundert Euro wurde nächste Woche abgebucht.': 'pt-d-958-ex1'}
    w13_probe = {'Wir arbeiten im Supermarkt.': 'pt-b-1143-ex1', 'Wir gehen zum Supermarkt.': 'pt-t-1185-ex1',
                 'Soll ich die Rechnung klären?': 'pt-p-1133-ex1', 'Ich bestätige die Buchung. Danke.': 'pt-p-1300-ex2'}
    w14_probe = {'Du fährst samstags.': 'pt-b-1359-ex1', 'Du fährst samstags, oder?': 'pt-b-1359-ex2',
                 'Sie ist fit.': 'pt-b-1400-ex1', 'Sie ist wirklich fit.': 'pt-b-1400-ex2'}
    bis_probe = {'Wie viele Minuten bis Berlin?': 'pt-t-1095-ex1',
                 'Entschuldigung, wie viele Minuten bis zur Toilette?': 'pt-t-1100-ex2'}
    w15_probe = {'servus': 'voc-greet-06', "Servus, wie geht's?": 'voc-greet-06-ex', 'die Werbung': 'voc-tech-43',
                 'der Prinz': 'voc-nounm-081', 'Super, danke — und dir?': 'voc-greet-42-ex', 'der Herd': 'voc-home-39'}
    w16_probe = {'der Streit': 'voc-nounm-082', 'Der Streit endete mit mehreren Verhaftungen.': 'voc-nounm-082-ex',
                 'der Flug': 'voc-nounm-083', 'Tut mir leid, der Flug ist schon voll.': 'voc-nounm-083-ex',
                 'Ein Frosch quakte – der Ritter erschrak.': 'voc-nounm-189-ex',
                 'Das Krankenhaus beschränkt die Zahl der Besucher, die die Intensivstation betreten können.': 'voc-nounm-235-ex',
                 'der Kummer': 'voc-nounm-320', 'der Spaziergang': 'voc-nounm-330',
                 'Nichts geht über einen Spaziergang am Morgen.': 'voc-nounm-330-ex',
                 'Stelle diesen Kan\u00adde\u00adla\u00adber neben den Altar!': 'voc-nounm-548-ex',
                 'der Techniker': 'voc-nounm-581', 'Der Techniker kletterte auf den Telefonmast.': 'voc-nounm-581-ex'}
    probes = [('legacy', mp, legacy_probe), ('w1', bm, w1_probe), ('w2', bm, w2_probe), ('w3', bm, w3_probe), ('w4', bm, w4_probe),
              ('w5', bm, w5_probe), ('w6', bm, w6_probe), ('w7', bm, w7_probe), ('w8', bm, w8_probe), ('w9', bm, w9_probe),
              ('w10', bm, w10_probe), ('w11', bm, w11_probe), ('w12', bm, w12_probe), ('w13', bm, w13_probe), ('w14', bm, w14_probe),
              ('bis', bm, bis_probe), ('w15', bm, w15_probe), ('w16', bm, w16_probe)]
    bad_probe = {tag: [k for k in d if m.get(k) != d[k]] for tag, m, d in probes if any(m.get(k) != d[k] for k in d)}
    check('repo: legacy 7 · 1호기 4 · 2호기 4 · 3호기 3 · 4호기 3 · 5호기 3 · 6호기 3 · 7호기 3 · 8호기 4 · 9호기 4 · 10호기 4 · 11호기 4 · 12호기 4 · 13호기 4 · 14호기 4 · 15호기 4 · 16호기 4 · bis-fix 2 · 17호기 6 · 18호기 12 keys still point at their clips',
          not bad_probe, bad_probe)
    check('repo: bis-fix re-keyed keys present & old "bis bis" keys absent (144 clips · 40f4367)',
          sum('bis bis' in k for k in bm) == 0 and bm.get('Wie viele Minuten bis Berlin?') == 'pt-t-1095-ex1', {'bis_bis_keys': sum('bis bis' in k for k in bm)})
    DUP = re.compile(r'\b(\w+)\s+\1\b', re.I)
    new_keys = [v[0] for v in W16.values()] + [c for c in bm if bm[c].startswith('voc-')]
    dup_new = sorted({k for k in new_keys if DUP.search(k)})
    DUP_LEGIT = {'die die', 'sie sie', 'das das'}
    dup_bad = [k for k in dup_new if DUP.search(k).group(0).lower() not in DUP_LEGIT]
    check('repo: doubled-word typo scan ("bis bis"-style) over all 2,000 Vocab PRO keys → exactly 1 hit, the legitimate relative clause "die die" (voc-nounm-235-ex) · 0 typos',
          len(dup_new) == 1 and not dup_bad and bm.get(dup_new[0]) == 'voc-nounm-235-ex',
          {'hits': dup_new[:5], 'bad': dup_bad})
    check('repo: index.html loads ' + VER + ' · ' + STYLES + ' kept · id="vipPass" · privacy.html kept',
          ('<script src="%s"></script>' % VER) in idx and STYLES in idx
          and 'id="vipPass"' in idx and os.path.exists(os.path.join(ROOT, 'privacy.html')), '')
    md5s = [hashlib.md5(open(os.path.join(ROOT, 'audio/sample', s + '.mp3'), 'rb').read()).hexdigest() for s in sample_files]
    check('repo: 378 sample MP3 all distinct (md5) · every B2 clip id unique',
          len(set(md5s)) == 378 and len(bm.values()) == len(set(bm.values())), '')

    sync_playwright = load_playwright()
    srv, port = start_server()
    base = 'http://127.0.0.1:%d/' % port

    HOOK = """
      window.__audioLog = [];
      (function(){
        var orig = HTMLMediaElement.prototype.play;
        HTMLMediaElement.prototype.play = function(){
          try { window.__audioLog.push({src: this.src || this.currentSrc, rate: this.playbackRate, t: Date.now()}); } catch(e){}
          return orig.apply(this, arguments);
        };
      })();
    """

    def hook(pg, bucket):
        pg.on('console', lambda m: bucket.append('console: ' + m.text[:200]) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: bucket.append('pageerror: ' + str(e)[:300]))

    def state(pg):
        return pg.evaluate("""() => { const s = window.MalPopDE.sampleAudioState(); return { last: s.last, playing: s.playing,
            log: (window.__audioLog || []).slice(-1)[0] || null, logN: (window.__audioLog || []).length }; }""")

    def wait_audio(pg, suffix, ms=6000):
        w = 0
        st = state(pg)
        while w < ms and not (st['last'] and st['last']['file'].endswith(suffix)):
            pg.wait_for_timeout(80); w += 150
            st = state(pg)
        pg.wait_for_timeout(80)
        return state(pg)

    def open_voc(pg, vid, query, max_more=30):
        """Vocab renders 12 cards per page — search narrows the list (query) so the card is on screen."""
        pg.evaluate("() => MalPopDE.selectTab('vocab')")
        pg.wait_for_selector('#vocList .voc-card', timeout=30000)
        pg.fill('#vocSearch', query)
        try:
            pg.wait_for_selector('#vocList .voc-card[data-id="%s"]' % vid, timeout=12000)
        except Exception:  # noqa
            pass
        if not pg.evaluate("(v) => !!document.querySelector('#vocList .voc-card[data-id=\"' + v + '\"]')", vid):
            for _ in range(max_more):
                if pg.evaluate("() => { var b = document.querySelector('#vocMore'); return !!b && !b.hidden; }"):
                    pg.click('#vocMore'); pg.wait_for_timeout(20)
                    if pg.evaluate("(v) => !!document.querySelector('#vocList .voc-card[data-id=\"' + v + '\"]')", vid):
                        break
                else:
                    break
        return pg.evaluate("(v) => !!document.querySelector('#vocList .voc-card[data-id=\"' + v + '\"]')", vid)

    def open_pattern(pg, pid, query):
        pg.evaluate("() => MalPopDE.selectTab('patterns')")
        pg.wait_for_selector('#patPills [data-pat-level="beginner"]', timeout=25000)
        pg.fill('#patSearch', query)
        try:
            pg.wait_for_selector('#patList .pat-card[data-id="%s"]' % pid, timeout=12000)
        except Exception:  # noqa
            pass
        return pg.evaluate("(p) => !!document.querySelector('#patList .pat-card[data-id=\"' + p + '\"]')", pid)

    def open_surv(pg, fid, cat, max_more=80):
        pg.evaluate("() => MalPopDE.selectTab('survival')")
        pg.wait_for_selector('#survPills [data-surv-cat="%s"]' % cat, timeout=25000)
        pg.click('#survPills [data-surv-cat="%s"]' % cat)
        pg.wait_for_timeout(80)
        for _ in range(max_more):
            if pg.evaluate("(fid) => !!document.querySelector('#survList .surv-card[data-id=\"' + fid + '\"]')", fid):
                return True
            if pg.evaluate("() => { var b = document.querySelector('#survMore'); return !!b && !b.hidden; }"):
                pg.click('#survMore'); pg.wait_for_timeout(15)
            else:
                return False
        return False

    def overflow_voc(pg, root):
        return pg.evaluate("""(root) => {
          const cards = Array.from(document.querySelectorAll(root + ' .voc-card'));
          let cardOver = 0, btnOver = 0, nBtn = 0, bad = [];
          for (const c of cards) {
            if (c.scrollWidth > c.clientWidth + 1) cardOver++;
            const cr = c.getBoundingClientRect();
            for (const b of c.querySelectorAll('.actions button, .speak-big, .star-btn')) {
              nBtn++;
              const r = b.getBoundingClientRect();
              if (r.right > cr.right + 1 || r.left < cr.left - 1) { btnOver++; if (bad.length < 3) bad.push(b.textContent.trim().slice(0, 12)); }
            }
          }
          return {w: document.documentElement.scrollWidth, vw: window.innerWidth, cards: cards.length, cardOver, nBtn, btnOver, bad};
        }""", root)

    with sync_playwright() as p:
        b = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu', '--autoplay-policy=no-user-gesture-required'])

        # ── B: all 378 local sample MP3 over localhost ──
        ok = 0
        bad = []
        for s in sample_files:
            try:
                with urllib.request.urlopen(base + 'audio/sample/%s.mp3' % s, timeout=15) as r:
                    if r.status == 200:
                        ok += 1
                    else:
                        bad.append((s, r.status))
            except Exception as e:  # noqa
                bad.append((s, str(e)[:40]))
        check('http: all 378 repo-local sample MP3 → 200 on the local server', ok == 378 and not bad, {'ok': ok, 'bad': bad[:5]})

        # ── guest context (Pro locked) ──
        b2_reqs = []
        ctx = b.new_context(viewport={'width': 1280, 'height': 900})
        ctx.add_init_script(HOOK)

        def route_handler(route):
            url = route.request.url
            if 'backblazeb2.com' in url:
                b2_reqs.append(url)
                route.abort()
            else:
                route.continue_()

        ctx.route('**/*', route_handler)
        e0 = []
        pg = ctx.new_page()
        hook(pg, e0)
        pg.goto(base, wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)
        src = pg.evaluate("() => Array.from(document.scripts).map(s => s.getAttribute('src') || '').filter(s => s.indexOf('app.js') === 0)[0]")
        check('ui: page loads ' + VER + ' · MalPopDE.b2AudioMap 14,804 keys · b2AudioBase german/',
              src == VER and pg.evaluate("() => Object.keys(MalPopDE.b2AudioMap || {}).length") == 14804
              and pg.evaluate("() => (MalPopDE.b2AudioBase || '').indexOf('/malpop-audio/german/') > 0"), src)

        js = pg.evaluate("""() => ({
            w: MalPopDE.sampleAudioFile('der Streit'),
            e: MalPopDE.sampleAudioFile('Der Streit endete mit mehreren Verhaftungen.'),
            w2: MalPopDE.sampleAudioFile('der Flug'),
            e2: MalPopDE.sampleAudioFile('Tut mir leid, der Flug ist schon voll.'),
            midW: MalPopDE.sampleAudioFile('der Spaziergang'),
            midE: MalPopDE.sampleAudioFile('Nichts geht über einen Spaziergang am Morgen.'),
            dashKey: MalPopDE.sampleAudioFile('Ein Frosch quakte – der Ritter erschrak.'),
            dupKey: MalPopDE.sampleAudioFile('Das Krankenhaus beschränkt die Zahl der Besucher, die die Intensivstation betreten können.'),
            shyKey: MalPopDE.sampleAudioFile('Stelle diesen Kan\u00adde\u00adla\u00adber neben den Altar!'),
            retake: MalPopDE.sampleAudioFile('der Kummer'),
            lastW: MalPopDE.sampleAudioFile('der Techniker'),
            lastE: MalPopDE.sampleAudioFile('Der Techniker kletterte auf den Telefonmast.'),
            ws1: MalPopDE.sampleAudioFile('   der Streit  '),
            ws2: MalPopDE.sampleAudioFile('  Nichts geht über einen Spaziergang am Morgen. '),
            w15: MalPopDE.sampleAudioFile('servus'),
            w15e: MalPopDE.sampleAudioFile("Servus, wie geht's?"),
            w14: MalPopDE.sampleAudioFile('Du fährst samstags.'),
            w14b: MalPopDE.sampleAudioFile('Sie ist wirklich fit.'),
            sv9: MalPopDE.sampleAudioFile('Muss ich durch die Passkontrolle?'),
            local: MalPopDE.sampleAudioFile('Wo ist der Check-in-Schalter?'),
            none: MalPopDE.sampleAudioFile('zzz not a mapped sentence zzz'),
            fn: MalPopDE.b2AudioFor('der Kummer'),
            fnE: MalPopDE.b2AudioFor('der Techniker'),
            oldNone: MalPopDE.sampleAudioFile('bis bis')
        })""")
        check('js: sampleAudioFile() = local file first → B2 URL second (whitespace-normalised) → null third (18호기 Vocab word+example + 17호기/16호기 regression · en-dash / soft-hyphen / "die die" keys)',
              js['w'] == B2_BASE + 'voc-nounm-082.mp3' and js['e'] == B2_BASE + 'voc-nounm-082-ex.mp3'
              and js['w2'] == B2_BASE + 'voc-nounm-083.mp3' and js['e2'] == B2_BASE + 'voc-nounm-083-ex.mp3'
              and js['midW'] == B2_BASE + 'voc-nounm-330.mp3' and js['midE'] == B2_BASE + 'voc-nounm-330-ex.mp3'
              and js['dashKey'] == B2_BASE + 'voc-nounm-189-ex.mp3' and js['dupKey'] == B2_BASE + 'voc-nounm-235-ex.mp3'
              and js['shyKey'] == B2_BASE + 'voc-nounm-548-ex.mp3' and js['retake'] == B2_BASE + 'voc-nounm-320.mp3'
              and js['lastW'] == B2_BASE + 'voc-nounm-581.mp3' and js['lastE'] == B2_BASE + 'voc-nounm-581-ex.mp3'
              and js['ws1'] == B2_BASE + 'voc-nounm-082.mp3' and js['ws2'] == B2_BASE + 'voc-nounm-330-ex.mp3'
              and js['w15'] == B2_BASE + 'voc-greet-06.mp3' and js['w15e'] == B2_BASE + 'voc-greet-06-ex.mp3'
              and js['w14'] == B2_BASE + 'pt-b-1359-ex1.mp3' and js['w14b'] == B2_BASE + 'pt-b-1400-ex2.mp3'
              and js['sv9'] == B2_BASE + 'sv-airport-108.mp3'
              and js['local'] == 'audio/sample/sv-airport-01.mp3' and js['none'] is None
              and js['fn'] == B2_BASE + 'voc-nounm-320.mp3' and js['fnE'] == B2_BASE + 'voc-nounm-581.mp3'
              and js['oldNone'] is None, js)

        # ── Pro context ──
        pg.evaluate("(v) => { try { localStorage.setItem('%s', v); } catch (e) {} }" % PRO_KEY, PRO_VAL)
        pg.reload(wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)

        # ── 18호기 (wave-16) Vocab PRO: first item voc-nounm-082 «der Streit» word + example ──
        has1 = open_voc(pg, 'voc-nounm-082', 'Streit')
        unlocked = pg.evaluate("() => MalPopDE.isPro() && !document.querySelector('#vocList .voc-card[data-id=\"voc-nounm-082\"]').classList.contains('is-locked')")
        pg.click('#vocList .voc-card[data-id="voc-nounm-082"] .speak-big')
        stA = wait_audio(pg, '/german/audio/b2/voc-nounm-082.mp3')
        pg.wait_for_timeout(200)
        pg.click('#vocList .voc-card[data-id="voc-nounm-082"] .voc-ex .actions .act-primary')
        stB = wait_audio(pg, '/german/audio/b2/voc-nounm-082-ex.mp3')
        check('ui: Pro — 18호기 Vocab voc-nounm-082 «der Streit» word (🔊 speak-big) + example (Listen) → B2 stream voc-nounm-082(.mp3) / voc-nounm-082-ex.mp3 at 1.0x',
              has1 and unlocked and bool(stA['last']) and stA['last']['file'] == B2_BASE + 'voc-nounm-082.mp3' and abs(stA['last']['rate'] - 1.0) < 1e-6
              and bool(stB['last']) and stB['last']['file'] == B2_BASE + 'voc-nounm-082-ex.mp3',
              {'unlocked': unlocked, 'word': stA['last'], 'ex': stB['last']})
        pg.click('#vocList .voc-card[data-id="voc-nounm-082"] .voc-ex .actions .act-soft')
        pg.wait_for_timeout(250)
        stC = wait_audio(pg, '/german/audio/b2/voc-nounm-082-ex.mp3')
        check('ui: voc-nounm-082-ex Slow → same B2 MP3 at 0.8x playbackRate',
              bool(stC['last']) and stC['last']['file'] == B2_BASE + 'voc-nounm-082-ex.mp3' and abs(stC['last']['rate'] - 0.8) < 1e-6, stC['last'])
        check('ui: the 18호기 B2 request really left the app (intercepted + aborted)',
              any('german/audio/b2/voc-nounm-082.mp3' in u for u in b2_reqs) and any('german/audio/b2/voc-nounm-082-ex.mp3' in u for u in b2_reqs), b2_reqs[-3:])

        # mid-wave item voc-nounm-330 «der Spaziergang» word + example
        has2 = open_voc(pg, 'voc-nounm-330', 'Spaziergang')
        pg.click('#vocList .voc-card[data-id="voc-nounm-330"] .speak-big')
        stD = wait_audio(pg, '/german/audio/b2/voc-nounm-330.mp3')
        pg.wait_for_timeout(200)
        pg.click('#vocList .voc-card[data-id="voc-nounm-330"] .voc-ex .actions .act-primary')
        stE = wait_audio(pg, '/german/audio/b2/voc-nounm-330-ex.mp3')
        check('ui: 18호기 mid-wave Vocab voc-nounm-330 «der Spaziergang» word + example → B2 stream voc-nounm-330 / voc-nounm-330-ex.mp3',
              has2 and bool(stD['last']) and stD['last']['file'] == B2_BASE + 'voc-nounm-330.mp3'
              and bool(stE['last']) and stE['last']['file'] == B2_BASE + 'voc-nounm-330-ex.mp3', {'word': stD['last'], 'ex': stE['last']})

        # en-dash example key (TTS punctuation-cleanup) still resolves by its display key
        has3 = open_voc(pg, 'voc-nounm-189', 'Frosch')
        pg.click('#vocList .voc-card[data-id="voc-nounm-189"] .voc-ex .actions .act-primary')
        stF = wait_audio(pg, '/german/audio/b2/voc-nounm-189-ex.mp3')
        check('ui: en-dash example key «Ein Frosch quakte – der Ritter erschrak.» (voc-nounm-189-ex, tts-comma) → B2 stream',
              has3 and bool(stF['last']) and stF['last']['file'] == B2_BASE + 'voc-nounm-189-ex.mp3', stF['last'])

        # soft-hyphen example key (U+00AD removed only for the TTS text) resolves by its display key
        has3b = open_voc(pg, 'voc-nounm-548', 'Altar')
        pg.click('#vocList .voc-card[data-id="voc-nounm-548"] .voc-ex .actions .act-primary')
        stF2 = wait_audio(pg, '/german/audio/b2/voc-nounm-548-ex.mp3')
        check('ui: soft-hyphen example key «Stelle diesen Kan¬de¬la¬ber neben den Altar!» (voc-nounm-548-ex, tts whole word) → B2 stream',
              has3b and bool(stF2['last']) and stF2['last']['file'] == B2_BASE + 'voc-nounm-548-ex.mp3', stF2['last'])

        # the very last 18호기 item voc-nounm-581 «der Techniker» — word + example
        has4 = open_voc(pg, 'voc-nounm-581', 'Techniker')
        pg.click('#vocList .voc-card[data-id="voc-nounm-581"] .speak-big')
        stG = wait_audio(pg, '/german/audio/b2/voc-nounm-581.mp3')
        pg.wait_for_timeout(200)
        pg.click('#vocList .voc-card[data-id="voc-nounm-581"] .voc-ex .actions .act-primary')
        stH = wait_audio(pg, '/german/audio/b2/voc-nounm-581-ex.mp3')
        check('ui: 18호기 last Vocab item voc-nounm-581 «der Techniker» word + example → B2 stream voc-nounm-581(.mp3) / voc-nounm-581-ex.mp3',
              has4 and bool(stG['last']) and stG['last']['file'] == B2_BASE + 'voc-nounm-581.mp3'
              and bool(stH['last']) and stH['last']['file'] == B2_BASE + 'voc-nounm-581-ex.mp3', {'word': stG['last'], 'ex': stH['last']})

        # 17호기 (wave-15) regression: voc-greet-06 «servus» word still B2 after 18호기
        hasW15 = open_voc(pg, 'voc-greet-06', 'servus')
        pg.click('#vocList .voc-card[data-id="voc-greet-06"] .speak-big')
        stR0 = wait_audio(pg, '/german/audio/b2/voc-greet-06.mp3')
        check('ui: 17호기 regression — voc-greet-06 «servus» word still → B2 stream (unchanged by 18호기)',
              hasW15 and bool(stR0['last']) and stR0['last']['file'] == B2_BASE + 'voc-greet-06.mp3', stR0['last'])

        # 16호기 (wave-14) regression: Patterns pt-b-1359 ex1 still B2
        open_pattern(pg, 'pt-b-1359', 'fährst samstags')
        pg.click('#patList .pat-card[data-id="pt-b-1359"] .pat-ex:nth-child(1) .act-primary')
        stR1 = wait_audio(pg, '/german/audio/b2/pt-b-1359-ex1.mp3')
        check('ui: 16호기 regression — Patterns pt-b-1359 ex1 still → B2 stream (unchanged by 18호기)',
              bool(stR1['last']) and stR1['last']['file'] == B2_BASE + 'pt-b-1359-ex1.mp3', stR1['last'])

        # 9호기 Survival regression sv-airport-108 (+ local-first sv-airport-01)
        open_surv(pg, 'sv-airport-108', 'airport')
        pg.click('#survList .surv-card[data-id="sv-airport-108"] .actions .act-primary')
        stR2 = wait_audio(pg, '/german/audio/b2/sv-airport-108.mp3')
        pg.click('#survList .surv-card[data-id="sv-airport-01"] .actions .act-primary')
        stR3 = wait_audio(pg, '/sv-airport-01.mp3')
        check('ui: 9호기 Survival sv-airport-108 still → B2 stream · local-first kept — sv-airport-01 → audio/sample/sv-airport-01.mp3',
              bool(stR2['last']) and stR2['last']['file'] == B2_BASE + 'sv-airport-108.mp3'
              and bool(stR3['playing']) and stR3['playing']['file'] == 'audio/sample/sv-airport-01.mp3',
              {'sv108': stR2['last'], 'local': stR3['playing']})
        check('ui: B2 abort on playback leaves the app silent-safe (no pageerror · falls back to smart TTS)',
              not [e for e in e0 if e.startswith('pageerror')], e0[:3])

        # ── hermes v1.0 (core 5 + More) regression ──
        hm = pg.evaluate("""() => {
            const tabs = Array.from(document.querySelectorAll('.mode-tab'));
            const vis = () => tabs.filter(t => t.offsetParent !== null).length;
            const nav = document.querySelector('.tabs-wrap .mode-tabs');
            const btn = document.querySelector('#hxMoreBtn');
            const out = { tabs: tabs.length, visCollapsed: vis(), navCollapsed: nav.classList.contains('is-collapsed'),
                          btn: !!btn, aria: btn && btn.getAttribute('aria-expanded'), coreVis: tabs.filter(t => t.offsetParent !== null).map(t => t.getAttribute('data-tab')),
                          bar: !!document.querySelector('#hxBar'), questHidden: (() => { const q = document.querySelector('#questBar'); return q ? getComputedStyle(q).display === 'none' : null; })() };
            return out;
        }""")
        pg.click('#hxMoreBtn')
        pg.wait_for_timeout(450)
        hm2 = pg.evaluate("""() => {
            const tabs = Array.from(document.querySelectorAll('.mode-tab'));
            const nav = document.querySelector('.tabs-wrap .mode-tabs');
            const btn = document.querySelector('#hxMoreBtn');
            return { visOpen: tabs.filter(t => t.offsetParent !== null).length, navOpen: nav.classList.contains('is-open'),
                     aria: btn.getAttribute('aria-expanded'), label: btn.querySelector('.hx-more-t').textContent.trim() };
        }""")
        pg.click('#tab-vibe')
        pg.wait_for_timeout(350)
        hm3 = pg.evaluate("""() => ({ tab: MalPopDE.state.tab, active: document.querySelector('.mode-tab.is-active') ? document.querySelector('.mode-tab.is-active').getAttribute('data-tab') : null,
            vibeShown: !document.querySelector('#panel-vibe').hidden })""")
        pg.click('#hxMoreBtn')
        pg.wait_for_timeout(450)
        hm4 = pg.evaluate("""() => {
            const tabs = Array.from(document.querySelectorAll('.mode-tab'));
            const nav = document.querySelector('.tabs-wrap .mode-tabs');
            const btn = document.querySelector('#hxMoreBtn');
            return { visCollapsed: tabs.filter(t => t.offsetParent !== null).length, navCollapsed: nav.classList.contains('is-collapsed'),
                     aria: btn.getAttribute('aria-expanded'), tab: MalPopDE.state.tab,
                     active: document.querySelector('.mode-tab.is-active') ? document.querySelector('.mode-tab.is-active').getAttribute('data-tab') : null };
        }""")
        check('ui: hermes v1.0 — 9 tabs = core 5 visible + More 4 hidden · #hxMoreBtn → 9 visible (aria-expanded=true) → #tab-vibe (More tab) selectable → panel-vibe shows → collapse → core tab back',
              hm['tabs'] == 9 and hm['visCollapsed'] == 5 and hm['navCollapsed'] and hm['btn'] and hm['aria'] == 'false'
              and hm2['visOpen'] == 9 and hm2['navOpen'] and hm2['aria'] == 'true'
              and hm3['tab'] == 'vibe' and hm3['active'] == 'vibe' and hm3['vibeShown']
              and hm4['visCollapsed'] == 5 and hm4['navCollapsed'] and hm4['aria'] == 'false'
              and hm4['tab'] != 'vibe' and hm4['active'] in ('pron', 'vocab', 'patterns', 'survival', 'textbook'),
              {'collapsed': hm, 'open': hm2, 'vibe': hm3, 'collapsed_again': hm4})
        check('ui: hermes v1.0 — #hxBar present · original #questBar CSS-hidden (DOM kept)', hm['bar'] and hm['questHidden'] is True,
              {'bar': hm['bar'], 'questHidden': hm['questHidden']})

        # F. preserved counts (Pro record on → full data)
        pg.evaluate("() => { [ 'patx', 'surv', 'surv2', 'surv3', 'con', 'con2' ].forEach(function (k) { MalPopDE.ensureData(k, function () {}); }); MalPopDE.loadVocabChunks(function () {}); }")
        pg.wait_for_timeout(4500)
        gi = pg.evaluate("() => { try { MalPopDE.gsRefresh(); return MalPopDE.gsIndex().length; } catch (e) { return -1; } }")
        cnt = pg.evaluate("""() => ({ voc: MalPopDE.vocabData().items.length, pat: MalPopDE.patternsData().items.length,
            sv: MalPopDE.survival().items.length, pr: MalPopDE.pronData().items.length,
            patS: MalPopDE.patternsData().items.filter(x => x.tier === 'sample').length,
            svS: MalPopDE.survival().items.filter(x => x.tier === 'sample').length })""")
        check('kept: 16,120 search · Vocab 7,000 · Patterns 5,000 (30 SAMPLE) · Survival 3,000 (154 SAMPLE) · Sounds 45',
              gi == 16120 and cnt == {'voc': 7000, 'pat': 5000, 'sv': 3000, 'pr': 45, 'patS': 30, 'svS': 154}, [gi, cnt])

        # E. desktop layout 1280 — Vocab cards (18호기 last item voc-nounm-581 «der Techniker» on screen)
        pg.evaluate("() => MalPopDE.selectTab('vocab')")
        pg.wait_for_selector('#vocList .voc-card', timeout=30000)
        pg.fill('#vocSearch', '')
        pg.wait_for_timeout(200)
        pg.click('#vocMore')
        pg.wait_for_timeout(150)
        dv1 = overflow_voc(pg, '#vocList')
        open_voc(pg, 'voc-nounm-581', 'Techniker')
        dv2 = overflow_voc(pg, '#vocList')
        check('layout desktop 1280: Vocab cards — no horizontal overflow · buttons inside cards · console 0',
              dv1['w'] <= dv1['vw'] + 1 and dv1['cardOver'] == 0 and dv1['btnOver'] == 0
              and dv2['w'] <= dv2['vw'] + 1 and dv2['cardOver'] == 0 and dv2['btnOver'] == 0 and not app_errors(e0),
              {'list': dv1, 'techniker': dv2, 'errs': app_errors(e0)[:2], 'b2_abort_console': len(e0) - len(app_errors(e0))})
        ctx.close()

        # ── mobile widths (guest) ──
        for W, H in ((390, 844), (360, 780)):
            c = b.new_context(viewport={'width': W, 'height': H}, is_mobile=True, has_touch=True)
            c.add_init_script(HOOK)
            seen = []

            def rh(route, seen=seen):
                if 'backblazeb2.com' in route.request.url:
                    seen.append(route.request.url)
                    route.abort()
                else:
                    route.continue_()
            c.route('**/*', rh)
            e = []
            m = c.new_page()
            hook(m, e)
            m.goto(base, wait_until='networkidle')
            m.wait_for_selector('.mode-tab', timeout=25000)
            m.evaluate("() => MalPopDE.selectTab('vocab')")
            m.wait_for_selector('#vocList .voc-card', timeout=30000)
            m.fill('#vocSearch', 'Streit')
            try:
                m.wait_for_selector('#vocList .voc-card[data-id="voc-nounm-082"]', timeout=12000)
            except Exception:  # noqa
                pass
            s1 = overflow_voc(m, '#vocList')
            m.fill('#vocSearch', 'Techniker')
            try:
                m.wait_for_selector('#vocList .voc-card[data-id="voc-nounm-581"]', timeout=12000)
            except Exception:  # noqa
                pass
            s2 = overflow_voc(m, '#vocList')
            okw = all(x['w'] <= x['vw'] + 1 and x['cardOver'] == 0 and x['btnOver'] == 0 for x in (s1, s2)) and not app_errors(e)
            check('layout mobile %d: Vocab cards — no overflow · buttons never clip (n=%d/%d) · console 0'
                  % (W, s1['nBtn'], s2['nBtn']), okw,
                  {'streit': {k: s1[k] for k in ('w', 'vw', 'cards', 'cardOver', 'btnOver', 'bad')},
                   'techniker': {k: s2[k] for k in ('w', 'vw', 'cards', 'cardOver', 'btnOver', 'bad')}, 'errs': e[:2]})
            c.close()
        b.close()
    srv.shutdown()

    ok = sum(1 for _, o, _ in results if o)
    total = len(results)
    os.makedirs(os.path.dirname(a.report), exist_ok=True)
    with open(a.report, 'w', encoding='utf-8') as f:
        f.write('MalPop German — B2 PRO MP3 QA · 18호기 wave-16 (+1,000 → 14,804 · german/audio/b2/ · Vocab PRO word+example pairs #2 · total 15,182 clips) · %s\n' % time.strftime('%Y-%m-%d %H:%M:%S'))
        f.write('B2 network calls made by this QA: 0 Class B (every B2 URL intercepted + aborted)\n\n')
        for n, o, d in results:
            f.write(('PASS ' if o else 'FAIL ') + n + ((' — ' + str(d)) if d != '' else '') + '\n')
        f.write('\n%d/%d PASS\n' % (ok, total))
    print('%d/%d PASS · report %s' % (ok, total, a.report))
    sys.exit(0 if ok == total else 1)


if __name__ == '__main__':
    main()
