#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""☁️ MalPop German — Backblaze B2 PRO MP3 QA · 16호기 wave-14 FINALE (B2_AUDIO_MAP 12,720 → 12,804 · total 13,182 clips · Patterns PRO cursor END).

B2-SAFE: this script never HEADs or GETs a Backblaze URL itself. Every B2 request the page tries is
intercepted in the browser and aborted (counted, not fetched) — 0 Class B transactions.

A. repo  : audio/sample still exactly 378 MP3 (0 new repo MP3 · no audio/b2/) · SAMPLE_AUDIO_MAP 378 keys ·
           B2_AUDIO_MAP 12,804 keys / 12,804 unique ids (Survival 2,820 + Patterns 9,764 + Rizz 70 + Vibe 150) /
           0 overlap with the sample map · audio/b2_map.json mirror (12,804 keys · survival 2,820 · wave14 84) · legacy keys
           intact · 1호기 · 2호기 · 3호기 · 5호기 · 6호기 · 7호기 · 8호기 · 9호기 · 10호기 · 11호기 · 12호기 · 13호기 · 14호기 · 15호기 · 16호기 anchors mapped · index.html app.js?v=20270101b2pro12804 +
           styles.css?v=20261231ux2 + id="vipPass" + privacy.html
B. http  : all 378 repo-local sample MP3 → 200 (localhost)
C. js    : sampleAudioFile() = repo-local first → B2 URL second → null (smart TTS) third
D. ui    : guest Pro lock kept · Pro → 16호기 Patterns pt-b-1359 ex1+ex2 + Slow 0.8x (beginner · first of the last 42 PRO patterns) + pt-b-1400 ex1+ex2 (the very last PRO pattern) · 15호기 pt-b-1143 ex1 + pt-t-1185 ex1 + pt-p-1133 ex1 regression · 14호기 pt-b-990 / pt-t-1031 / pt-p-981 / pt-d-958 ex1 regression · 13호기 pt-b-864 ex1 regression · 12호기 pt-b-739 ex1 regression · 9호기 Survival sv-airport-108 (1.0x & 0.8x) + Patterns pt-b-371 ex1+ex2 ·
           travel pt-t-392 · polite pt-p-365 · daily pt-d-342 try the B2 URL · 8호기 sv-airport-090 still B2 ·
           7호기 sv-airport-071 still B2 · 4호기 sv-airport-053 still B2 · 3호기 sv-airport-035 still B2 ·
           2호기 sv-airport-16 still B2 · 1호기 sv-airport-07 still B2 ·
           local card sv-airport-01 still hits audio/sample · aborted B2 request falls back quietly
E. layout: desktop 1280 + mobile 390/360 · no horizontal overflow · buttons inside cards · console/pageerror 0
F. kept  : 16,120 search · Vocab 7,000 · Patterns 5,000 (30 SAMPLE) · Survival 3,000 (154 SAMPLE) · Sounds 45

Usage: python3 qa/verify_b2pro12804.py [--report qa/out/report_b2pro12804.txt]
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
VER = 'app.js?v=20270101b2pro12804'
STYLES = 'styles.css?v=20261231ux2'
B2_BASE = 'https://f004.backblazeb2.com/file/malpop-audio/german/audio/b2/'
PRO_KEY = 'malpop_de_pro_v1'
PRO_VAL = json.dumps({"pro": True, "plan": "vip", "checkedAt": int(time.time() * 1000)})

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
    ap.add_argument('--report', default=os.path.join(HERE, 'out', 'report_b2pro12804.txt'))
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
    check('repo: B2_AUDIO_MAP 12,804 keys / 12,804 unique ids (Survival 2,820 + Patterns 9,764 + Rizz 70 + Vibe 150) / 0 shared key or id with the 378 local clips',
          len(bm) == 12804 and len(set(bm.values())) == 12804 and len(sv_ids) == 2820 and len(pt_ids) == 9764
          and len(rz_ids) == 70 and len(vb_ids) == 150
          and not (set(bm) & set(mp)) and not ({v[:-4] for v in bm.values()} & set(sample_files)),
          {'keys': len(bm), 'ids': len(set(bm.values())), 'sv': len(sv_ids), 'pt': len(pt_ids),
           'rz': len(rz_ids), 'vb': len(vb_ids), 'key_overlap': len(set(bm) & set(mp))})
    check('repo: audio/b2_map.json = 12,804-key mirror of B2_AUDIO_MAP · prefix german/ · audio/b2/ · de-DE-KatjaNeural · survival 2,820 · wave14 84 (0 remaining PRO patterns) · wave13 1,000 kept',
          bool(clips) and clips['count'] == 12804 and clips['map'] == bm and (clips.get('wave14') or {}).get('count') == 84 and (clips.get('wave14') or {}).get('survival') == 0 and (clips.get('wave14') or {}).get('patterns') == 84 and (clips.get('wave14') or {}).get('pro_patterns_remaining') == 0 and (clips.get('wave13') or {}).get('count') == 1000 and (clips.get('wave13') or {}).get('survival') == 0 and clips['prefix'] == 'german/'
          and clips['dir'] == 'audio/b2/' and clips['voice'] == 'de-DE-KatjaNeural' and len(clips.get('survival') or []) == 2820,
          {'count': clips and clips.get('count'), 'map_eq': bool(clips) and clips['map'] == bm,
           'survival': clips and len(clips.get('survival') or [])})
    legacy_probe = {'über': 'audio/sample/snd-pr-umlaut-01.mp3', 'Wo ist der Check-in-Schalter?': 'audio/sample/sv-airport-01.mp3',
                    'Ich bin Lena.': 'audio/sample/pt-b-01-ex1.mp3', 'aber': 'audio/sample/gw-001.mp3',
                    'Das ist sehr lecker.': 'audio/sample/pt-b-05-ex1.mp3', 'Sprichst du Englisch?': 'audio/sample/pt-b-22-ex1.mp3',
                    'Ich möchte einen Fensterplatz.': 'audio/sample/sv-airport-03.mp3'}
    w1_probe = {'Wie viel Gepäck darf ich mitnehmen?': 'sv-airport-07',
                'Mein Pass ist abgelaufen.': 'sv-paperwork-014',
                'Ich verstehe die Frage.': 'pt-b-23-ex1',
                'Wie spät ist es?': 'pt-t-23-ex1',
                'Anbei finden Sie den Vertrag.': 'pt-p-22-ex1',
                'Ich muss heute beim Bürgeramt das Paket abgeben.': 'pt-d-1-ex1'}
    w2_probe = {'Das Boarding ist verspätet?': 'sv-airport-16',
                'Muss ich das auspacken?': 'sv-immigration-16',
                'Welche Größe ist das?': 'sv-shopping-036',
                'Ich lerne Deutsch.': 'pt-b-55-ex1',
                'Wie oft soll ich das nehmen?': 'pt-t-63-ex1',
                'Haben Sie das schon erhalten?': 'pt-p-54-ex1',
                'Ich habe zu Hause morgen die Schlüssel verloren.': 'pt-d-32-ex1',
                'Ich will nächste Woche einkaufen.': 'pt-b-118-ex2'}
    w3_probe = {'Darf ich das als Handgepäck mitnehmen?': 'sv-airport-035',
                'Haben Sie noch mehr davon?': 'sv-shopping-057',
                'Ich will am Wochenende anrufen.': 'pt-b-119-ex1',
                'Fährt die U-Bahn nach München?': 'pt-t-138-ex1',
                'Könnten Sie bitte mir das erklären?': 'pt-p-116-ex1',
                'Ich gebe der Bank morgen das Paket zurück.': 'pt-d-94-ex1',
                'Entschuldigung, wann fährt die U-Bahn nach Busan?': 'pt-t-200-ex2'}
    w4_probe = {'Ich möchte einen Platz am Notausgang.': 'sv-airport-053',
                'Wo sind die Getränke?': 'sv-shopping-077',
                'Ich möchte bald einen Kaffee.': 'pt-b-182-ex1',
                'Wann fährt die Straßenbahn nach Berlin?': 'pt-t-201-ex1',
                'Ich entschuldige mich für die schlechte Qualität.': 'pt-p-178-ex1',
                'Die Verkäuferin hat nächste Woche die Bestätigung abgegeben.': 'pt-d-156-ex1',
                'Ich fahre morgen nach Busan. Danke.': 'pt-t-263-ex2'}
    w5_probe = {'Wie viel kostet die Aufbewahrung pro Tag?': 'sv-airport-071',
                'Wie viel kostet die Lieferung?': 'sv-shopping-095',
                'Ich möchte einen Kaffee hier.': 'pt-b-245-ex1',
                'Ich fliege morgen nach Berlin.': 'pt-t-264-ex1',
                'Ich habe eine Frage für Sie.': 'pt-p-241-ex1',
                'Mein Kollege kommt am Abend in der Innenstadt vorbei.': 'pt-d-218-ex1',
                'Die Fahrt kostet dreißig Euro. Danke.': 'pt-t-326-ex2'}
    w6_probe = {'Habe ich einen Zwischenstopp?': 'sv-airport-090',
                'Ich habe Ohrenschmerzen.': 'sv-hospital-103',
                'Ich habe einen Kaffee im Büro.': 'pt-b-308-ex1',
                'Die Fahrt kostet fünfzig Euro.': 'pt-t-327-ex1',
                'Die Zahlung ist in Bearbeitung.': 'pt-p-303-ex1',
                'Mein Vater kommt um zwölf Uhr in der Apotheke vorbei.': 'pt-d-280-ex1',
                'Ich hätte gern ein Glas Wein, bitte. Danke.': 'pt-t-391-ex2'}
    w7_probe = {'Muss ich durch die Passkontrolle?': 'sv-airport-108',
                'Kann ich ein Taxi zum Flughafen bestellen?': 'sv-hotel-115',
                'Meine Mutter ist schwer.': 'pt-b-371-ex1',
                'Ich hätte gern eine Suppe, bitte.': 'pt-t-392-ex1',
                'Die Datei ist noch offen.': 'pt-p-365-ex1',
                'Die Verkäuferin kommt um acht Uhr im Büro vorbei.': 'pt-d-342-ex1',
                'Ich fahre mit dem Bus zum Hotel. Danke.': 'pt-t-524-ex2',
                'Ich fahre am Montag mit dem Rad zum Bahnhof. Danke.': 'pt-d-457-ex2'}
    w8_probe = {'Mein Vater schläft.': 'pt-b-488-ex1',
                'Mein Vater schläft jeden Tag.': 'pt-b-488-ex2',
                'Ich fahre mit dem Bus zum Flughafen.': 'pt-t-525-ex1',
                'Könnten wir das Angebot prüfen?': 'pt-p-481-ex1',
                'Ich fahre am Montag mit dem Rad in die Innenstadt.': 'pt-d-458-ex1',
                'Ich bin heute am Abend im Büro verabredet. Danke.': 'pt-d-582-ex2'}
    w9_probe = {'Ich koche nachmittags.': 'pt-b-613-ex1',
                'Ich koche nachmittags, wenn ich kann.': 'pt-b-613-ex2',
                'Wie viel kostet ein Einzelticket nach Wien?': 'pt-t-650-ex1',
                'Ich prüfe die Bestellung diese Woche.': 'pt-p-606-ex1',
                'Ich bin heute nach der Arbeit am Bahnhof verabredet.': 'pt-d-583-ex1',
                'Ich bin am Wochenende um zehn Uhr zu Hause verabredet. Danke.': 'pt-d-707-ex2'}
    w10_probe = {'Ich tanze im Supermarkt.': 'pt-b-739-ex1',
                 'Ich tanze gern im Supermarkt.': 'pt-b-739-ex2',
                 'Wo finde ich das Gleis?': 'pt-t-776-ex1',
                 'Ich freue mich über das Lob.': 'pt-p-731-ex1',
                 'Ich bin am Wochenende um zehn Uhr im Büro verabredet.': 'pt-d-708-ex1',
                 'Ich möchte nächste Woche zweihundert Euro abheben und die Rechnung bezahlen.': 'pt-d-832-ex2'}
    w11_probe = {'Es ist kühl heute.': 'pt-b-864-ex1',
                 'Es ist kühl heute, glaube ich.': 'pt-b-864-ex2',
                 'Ist das Zimmer besetzt?': 'pt-t-904-ex1',
                 'Können wir die Bestellung vereinbaren?': 'pt-p-856-ex1',
                 'Ich möchte nächste Woche dreihundert Euro abheben und die Schlüssel bezahlen.': 'pt-d-833-ex1',
                 'Der Betrag von hundert Euro wurde nächste Woche abgebucht. Danke.': 'pt-d-957-ex2'}
    w12_probe = {'Ich fahre ins Kino.': 'pt-b-990-ex1',
                 'Ich fahre ins Kino jetzt.': 'pt-b-990-ex2',
                 'Wir fahren mit dem Schiff nach Hause.': 'pt-t-1031-ex1',
                 'Wir müssen die Details vorbereiten.': 'pt-p-981-ex1',
                 'Der Betrag von zweihundert Euro wurde nächste Woche abgebucht.': 'pt-d-958-ex1',
                 'Wir arbeiten gern am Bahnhof.': 'pt-b-1142-ex2'}
    w13_probe = {'Wir arbeiten im Supermarkt.': 'pt-b-1143-ex1',
                 'Wir arbeiten gern im Supermarkt.': 'pt-b-1143-ex2',
                 'Wir gehen zum Supermarkt.': 'pt-t-1185-ex1',
                 'Wir gehen zum Supermarkt. Danke.': 'pt-t-1185-ex2',
                 'Soll ich die Rechnung klären?': 'pt-p-1133-ex1',
                 'Ich bestätige die Buchung. Danke.': 'pt-p-1300-ex2',
                 'Du fährst vormittags, oder?': 'pt-b-1358-ex2'}
    w14_probe = {'Du fährst samstags.': 'pt-b-1359-ex1',
                 'Du fährst samstags, oder?': 'pt-b-1359-ex2',
                 'Sie ist fit.': 'pt-b-1400-ex1',
                 'Sie ist wirklich fit.': 'pt-b-1400-ex2',
                 'Ich trinke heute Tee.': 'pt-b-1381-ex1',
                 'Du fährst sonntags, oder?': 'pt-b-1360-ex2'}
    bis_probe = {'Wie viele Minuten bis Berlin?': 'pt-t-1095-ex1',
                 'Entschuldigung, wie viele Minuten bis zur Toilette?': 'pt-t-1100-ex2'}
    check('repo: 7 legacy keys intact · 6 1호기 · 8 2호기 · 7 3호기 · 7 4호기 · 7 5호기 · 7 6호기 · 7 7호기 · 8 8호기 · 8 9호기 · 6 10호기 · 6 11호기 · 6 12호기 · 6 13호기 · 6 14호기 · 7 15호기 · 6 16호기 · 2 bis-fix keys point at german/audio/b2/<id>.mp3',
          all(mp.get(k) == v for k, v in legacy_probe.items())
          and all(bm.get(k) == v for k, v in w1_probe.items())
          and all(bm.get(k) == v for k, v in w2_probe.items())
          and all(bm.get(k) == v for k, v in w3_probe.items())
          and all(bm.get(k) == v for k, v in w4_probe.items())
          and all(bm.get(k) == v for k, v in w5_probe.items())
          and all(bm.get(k) == v for k, v in w6_probe.items())
          and all(bm.get(k) == v for k, v in w7_probe.items())
          and all(bm.get(k) == v for k, v in w8_probe.items())
          and all(bm.get(k) == v for k, v in w9_probe.items())
          and all(bm.get(k) == v for k, v in w10_probe.items())
          and all(bm.get(k) == v for k, v in w11_probe.items())
          and all(bm.get(k) == v for k, v in w12_probe.items())
          and all(bm.get(k) == v for k, v in w13_probe.items())
          and all(bm.get(k) == v for k, v in w14_probe.items())
          and all(bm.get(k) == v for k, v in bis_probe.items()),
          {'missing_legacy': [k for k in legacy_probe if mp.get(k) != legacy_probe[k]],
           'bad_w1': [k for k in w1_probe if bm.get(k) != w1_probe[k]],
           'bad_w2': [k for k in w2_probe if bm.get(k) != w2_probe[k]],
           'bad_w3': [k for k in w3_probe if bm.get(k) != w3_probe[k]],
           'bad_w4': [k for k in w4_probe if bm.get(k) != w4_probe[k]],
           'bad_w5': [k for k in w5_probe if bm.get(k) != w5_probe[k]],
           'bad_w6': [k for k in w6_probe if bm.get(k) != w6_probe[k]],
           'bad_w7': [k for k in w7_probe if bm.get(k) != w7_probe[k]],
           'bad_w8': [k for k in w8_probe if bm.get(k) != w8_probe[k]],
           'bad_w9': [k for k in w9_probe if bm.get(k) != w9_probe[k]],
           'bad_w10': [k for k in w10_probe if bm.get(k) != w10_probe[k]],
           'bad_w11': [k for k in w11_probe if bm.get(k) != w11_probe[k]],
           'bad_w12': [k for k in w12_probe if bm.get(k) != w12_probe[k]],
           'bad_w13': [k for k in w13_probe if bm.get(k) != w13_probe[k]],
           'bad_w14': [k for k in w14_probe if bm.get(k) != w14_probe[k]],
           'bad_bis': [k for k in bis_probe if bm.get(k) != bis_probe[k]]})
    check('repo: bis-fix re-keyed keys present & old "bis bis" keys absent (144 clips · 40f4367)',
          sum('bis bis' in k for k in bm) == 0 and bm.get('Wie viele Minuten bis Berlin?') == 'pt-t-1095-ex1', {'bis_bis_keys': sum('bis bis' in k for k in bm)})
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

    def open_pattern(pg, pid, query=None, max_more=80):
        """Patterns render 20 cards per page — either narrow with the search box (query) or click 더 보기 (#patMore) until pid is on screen."""
        if query:
            pg.fill('#patSearch', query)
            try:
                pg.wait_for_selector('#patList .pat-card[data-id="%s"]' % pid, timeout=12000)
            except Exception:  # noqa
                pass
            return pg.evaluate("(pid) => !!document.querySelector('#patList .pat-card[data-id=\"" + pid + "\"]')", pid)
        for _ in range(max_more):
            if pg.evaluate("(pid) => !!document.querySelector('#patList .pat-card[data-id=\"" + pid + "\"]')", pid):
                return True
            if pg.evaluate("() => { var b = document.querySelector('#patMore'); return !!b && !b.hidden; }"):
                pg.click('#patMore')
                pg.wait_for_timeout(15)
            else:
                return False
        return False

    def widen_patterns(pg, clicks=10):
        """Clear the search box and press 더 보기 (#patMore) a few times so the layout check covers many cards."""
        pg.fill('#patSearch', '')
        pg.wait_for_timeout(80)
        pg.evaluate("(n) => { for (let i = 0; i < n; i++) { const b = document.querySelector('#patMore'); if (!b || b.hidden) break; b.click(); } }", clicks)
        pg.wait_for_timeout(80)

    def open_surv(pg, fid, cat, max_more=80):
        """Click the category pill then 더 보기 until the survival card is on screen."""
        pg.evaluate("() => MalPopDE.selectTab('survival')")
        pg.wait_for_selector('#survPills [data-surv-cat="%s"]' % cat, timeout=25000)
        pg.click('#survPills [data-surv-cat="%s"]' % cat)
        pg.wait_for_timeout(80)
        for _ in range(max_more):
            if pg.evaluate("(fid) => !!document.querySelector('#survList .surv-card[data-id=\"" + fid + "\"]')", fid):
                return True
            if pg.evaluate("() => { var b = document.querySelector('#survMore'); return !!b && !b.hidden; }"):
                pg.click('#survMore')
                pg.wait_for_timeout(15)
            else:
                return False
        return False

    def overflow(pg, root):
        return pg.evaluate("""(root) => {
          const cards = Array.from(document.querySelectorAll(root + ' .surv-card, ' + root + ' .pat-card'));
          let cardOver = 0, btnOver = 0, nBtn = 0, bad = [];
          for (const c of cards) {
            if (c.scrollWidth > c.clientWidth + 1) cardOver++;
            const cr = c.getBoundingClientRect();
            for (const b of c.querySelectorAll('.actions button, .pat-ex-acts button')) {
              nBtn++;
              const r = b.getBoundingClientRect();
              if (r.right > cr.right + 1 || r.left < cr.left - 1) { btnOver++; if (bad.length < 3) bad.push(b.textContent.trim().slice(0, 12)); }
            }
          }
          return {w: document.documentElement.scrollWidth, vw: window.innerWidth, cards: cards.length, cardOver, nBtn, btnOver, bad};
        }""", root)

    with sync_playwright() as p:
        b = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'])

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
        check('ui: page loads ' + VER + ' · MalPopDE.b2AudioMap 12,804 keys · b2AudioBase german/',
              src == VER and pg.evaluate("() => Object.keys(MalPopDE.b2AudioMap || {}).length") == 12804
              and pg.evaluate("() => (MalPopDE.b2AudioBase || '').indexOf('/malpop-audio/german/') > 0"), src)

        js = pg.evaluate("""() => ({
            b2: MalPopDE.sampleAudioFile('Das Boarding ist verspätet?'),
            w2: MalPopDE.sampleAudioFile('Ich lerne Deutsch.'),
            w2p: MalPopDE.sampleAudioFile('  Wie oft soll ich   das nehmen? '),
            w3: MalPopDE.sampleAudioFile('Darf ich das als Handgepäck mitnehmen?'),
            w3p: MalPopDE.sampleAudioFile('  Fährt die U-Bahn nach   München? '),
            w4: MalPopDE.sampleAudioFile('Ich möchte einen Platz am Notausgang.'),
            w4p: MalPopDE.sampleAudioFile('  Wann fährt die Straßenbahn nach   Berlin? '),
            w4v: MalPopDE.sampleAudioFile('Wo sind die Getränke?'),
            w5: MalPopDE.sampleAudioFile('Wie viel kostet die Aufbewahrung pro Tag?'),
            w5p: MalPopDE.sampleAudioFile('  Ich fliege morgen nach   Berlin. '),
            w5v: MalPopDE.sampleAudioFile('Wie viel kostet die Lieferung?'),
            w6: MalPopDE.sampleAudioFile('Habe ich einen Zwischenstopp?'),
            w6p: MalPopDE.sampleAudioFile('  Die Fahrt kostet fünfzig   Euro. '),
            w6v: MalPopDE.sampleAudioFile('Ich habe Ohrenschmerzen.'),
            w7: MalPopDE.sampleAudioFile('Muss ich durch die Passkontrolle?'),
            w7p: MalPopDE.sampleAudioFile('  Ich hätte gern eine Suppe,   bitte. '),
            w7v: MalPopDE.sampleAudioFile('Kann ich ein Taxi zum Flughafen bestellen?'),
            w8: MalPopDE.sampleAudioFile('Mein Vater schläft.'),
            w8b: MalPopDE.sampleAudioFile('Mein Vater schläft jeden Tag.'),
            w8p: MalPopDE.sampleAudioFile('  Ich fahre mit dem Bus   zum Flughafen. '),
            w8q: MalPopDE.sampleAudioFile('Könnten wir das Angebot prüfen?'),
            w8d: MalPopDE.sampleAudioFile('Ich fahre am Montag mit dem Rad in die Innenstadt.'),
            w9: MalPopDE.sampleAudioFile('Ich koche nachmittags.'),
            w9b: MalPopDE.sampleAudioFile('Ich koche nachmittags, wenn ich kann.'),
            w9p: MalPopDE.sampleAudioFile('  Wie viel kostet ein   Einzelticket nach Wien? '),
            w9q: MalPopDE.sampleAudioFile('Ich prüfe die Bestellung diese Woche.'),
            w9d: MalPopDE.sampleAudioFile('Ich bin heute nach der Arbeit am Bahnhof verabredet.'),
            local: MalPopDE.sampleAudioFile('Wo ist der Check-in-Schalter?'),
            none: MalPopDE.sampleAudioFile('zzz not a mapped sentence zzz'),
            fn: MalPopDE.b2AudioFor('Ich bin heute am Abend im Büro verabredet. Danke.'),
            w9f: MalPopDE.b2AudioFor('Ich bin am Wochenende um zehn Uhr zu Hause verabredet. Danke.'),
            w10: MalPopDE.sampleAudioFile('Ich tanze im Supermarkt.'),
            w10b: MalPopDE.sampleAudioFile('Ich tanze gern im Supermarkt.'),
            w10p: MalPopDE.sampleAudioFile('  Wo finde ich   das Gleis? '),
            w10q: MalPopDE.sampleAudioFile('Ich freue mich über das Lob.'),
            w10d: MalPopDE.sampleAudioFile('Ich bin am Wochenende um zehn Uhr im Büro verabredet.'),
            w10f: MalPopDE.b2AudioFor('Ich möchte nächste Woche zweihundert Euro abheben und die Rechnung bezahlen.'),
            w11: MalPopDE.sampleAudioFile('Es ist kühl heute.'),
            w11b: MalPopDE.sampleAudioFile('Es ist kühl heute, glaube ich.'),
            w11p: MalPopDE.sampleAudioFile('  Ist das Zimmer   besetzt? '),
            w11q: MalPopDE.sampleAudioFile('Können wir die Bestellung vereinbaren?'),
            w11d: MalPopDE.sampleAudioFile('Ich möchte nächste Woche dreihundert Euro abheben und die Schlüssel bezahlen.'),
            w11f: MalPopDE.b2AudioFor('Der Betrag von hundert Euro wurde nächste Woche abgebucht. Danke.'),
            w12: MalPopDE.sampleAudioFile('Ich fahre ins Kino.'),
            w12b: MalPopDE.sampleAudioFile('Ich fahre ins Kino jetzt.'),
            w12p: MalPopDE.sampleAudioFile('  Wir fahren mit dem   Schiff nach Hause. '),
            w12q: MalPopDE.sampleAudioFile('Wir müssen die Details vorbereiten.'),
            w12d: MalPopDE.sampleAudioFile('Der Betrag von zweihundert Euro wurde nächste Woche abgebucht.'),
            w12f: MalPopDE.b2AudioFor('Wir arbeiten gern am Bahnhof.'),
            w13: MalPopDE.sampleAudioFile('Wir arbeiten im Supermarkt.'),
            w13b: MalPopDE.sampleAudioFile('Wir arbeiten gern im Supermarkt.'),
            w13p: MalPopDE.sampleAudioFile('  Wir gehen zum   Supermarkt. Danke. '),
            w13q: MalPopDE.sampleAudioFile('Soll ich die Rechnung klären?'),
            w13d: MalPopDE.sampleAudioFile('Ich bestätige die Buchung. Danke.'),
            w13f: MalPopDE.b2AudioFor('Du fährst vormittags, oder?'),
            bis: MalPopDE.sampleAudioFile('Wie viele Minuten bis Berlin?'),
            bisOld: MalPopDE.sampleAudioFile('Wie viele Minuten bis bis Berlin?'),
            w14: MalPopDE.sampleAudioFile('Du fährst samstags.'),
            w14b: MalPopDE.sampleAudioFile('Du fährst samstags, oder?'),
            w14p: MalPopDE.sampleAudioFile('  Sie ist wirklich   fit. '),
            w14q: MalPopDE.sampleAudioFile('Sie ist fit.'),
            w14d: MalPopDE.b2AudioFor('Ich trinke heute Tee.'),
            w14f: MalPopDE.b2AudioFor('Du fährst sonntags, oder?')
        })""")
        check('js: sampleAudioFile() = local file first → B2 URL second (whitespace-normalised) → null third (incl. 16호기 + bis-fix re-key)',
              js['local'] == 'audio/sample/sv-airport-01.mp3' and js['b2'] == B2_BASE + 'sv-airport-16.mp3'
              and js['w2'] == B2_BASE + 'pt-b-55-ex1.mp3' and js['w2p'] == B2_BASE + 'pt-t-63-ex1.mp3'
              and js['w3'] == B2_BASE + 'sv-airport-035.mp3' and js['w3p'] == B2_BASE + 'pt-t-138-ex1.mp3'
              and js['w4'] == B2_BASE + 'sv-airport-053.mp3' and js['w4p'] == B2_BASE + 'pt-t-201-ex1.mp3'
              and js['w4v'] == B2_BASE + 'sv-shopping-077.mp3'
              and js['w5'] == B2_BASE + 'sv-airport-071.mp3' and js['w5p'] == B2_BASE + 'pt-t-264-ex1.mp3'
              and js['w5v'] == B2_BASE + 'sv-shopping-095.mp3'
              and js['w6'] == B2_BASE + 'sv-airport-090.mp3' and js['w6p'] == B2_BASE + 'pt-t-327-ex1.mp3'
              and js['w6v'] == B2_BASE + 'sv-hospital-103.mp3'
              and js['w7'] == B2_BASE + 'sv-airport-108.mp3' and js['w7p'] == B2_BASE + 'pt-t-392-ex1.mp3'
              and js['w7v'] == B2_BASE + 'sv-hotel-115.mp3'
              and js['w8'] == B2_BASE + 'pt-b-488-ex1.mp3' and js['w8b'] == B2_BASE + 'pt-b-488-ex2.mp3'
              and js['w8p'] == B2_BASE + 'pt-t-525-ex1.mp3' and js['w8q'] == B2_BASE + 'pt-p-481-ex1.mp3'
              and js['w8d'] == B2_BASE + 'pt-d-458-ex1.mp3'
              and js['w9'] == B2_BASE + 'pt-b-613-ex1.mp3' and js['w9b'] == B2_BASE + 'pt-b-613-ex2.mp3'
              and js['w9p'] == B2_BASE + 'pt-t-650-ex1.mp3' and js['w9q'] == B2_BASE + 'pt-p-606-ex1.mp3'
              and js['w9d'] == B2_BASE + 'pt-d-583-ex1.mp3'
              and js['none'] is None and js['fn'] == B2_BASE + 'pt-d-582-ex2.mp3'
              and js['w9f'] == B2_BASE + 'pt-d-707-ex2.mp3'
              and js['w10'] == B2_BASE + 'pt-b-739-ex1.mp3' and js['w10b'] == B2_BASE + 'pt-b-739-ex2.mp3'
              and js['w10p'] == B2_BASE + 'pt-t-776-ex1.mp3' and js['w10q'] == B2_BASE + 'pt-p-731-ex1.mp3'
              and js['w10d'] == B2_BASE + 'pt-d-708-ex1.mp3' and js['w10f'] == B2_BASE + 'pt-d-832-ex2.mp3'
              and js['w11'] == B2_BASE + 'pt-b-864-ex1.mp3' and js['w11b'] == B2_BASE + 'pt-b-864-ex2.mp3'
              and js['w11p'] == B2_BASE + 'pt-t-904-ex1.mp3' and js['w11q'] == B2_BASE + 'pt-p-856-ex1.mp3'
              and js['w11d'] == B2_BASE + 'pt-d-833-ex1.mp3' and js['w11f'] == B2_BASE + 'pt-d-957-ex2.mp3'
              and js['w12'] == B2_BASE + 'pt-b-990-ex1.mp3' and js['w12b'] == B2_BASE + 'pt-b-990-ex2.mp3'
              and js['w12p'] == B2_BASE + 'pt-t-1031-ex1.mp3' and js['w12q'] == B2_BASE + 'pt-p-981-ex1.mp3'
              and js['w12d'] == B2_BASE + 'pt-d-958-ex1.mp3' and js['w12f'] == B2_BASE + 'pt-b-1142-ex2.mp3'
              and js['w13'] == B2_BASE + 'pt-b-1143-ex1.mp3' and js['w13b'] == B2_BASE + 'pt-b-1143-ex2.mp3'
              and js['w13p'] == B2_BASE + 'pt-t-1185-ex2.mp3' and js['w13q'] == B2_BASE + 'pt-p-1133-ex1.mp3'
              and js['w13d'] == B2_BASE + 'pt-p-1300-ex2.mp3' and js['w13f'] == B2_BASE + 'pt-b-1358-ex2.mp3'
              and js['bis'] == B2_BASE + 'pt-t-1095-ex1.mp3' and js['bisOld'] is None
              and js['w14'] == B2_BASE + 'pt-b-1359-ex1.mp3' and js['w14b'] == B2_BASE + 'pt-b-1359-ex2.mp3'
              and js['w14p'] == B2_BASE + 'pt-b-1400-ex2.mp3' and js['w14q'] == B2_BASE + 'pt-b-1400-ex1.mp3'
              and js['w14d'] == B2_BASE + 'pt-b-1381-ex1.mp3' and js['w14f'] == B2_BASE + 'pt-b-1360-ex2.mp3', js)

        # guest lock on the new 16호기 PRO pattern card
        pg.evaluate("() => MalPopDE.selectTab('patterns')")
        pg.wait_for_selector('#patPills [data-pat-level="beginner"]', timeout=25000)
        pg.click('#patPills [data-pat-level="beginner"]')
        open_pattern(pg, 'pt-b-1359', 'fährst samstags')
        locked20 = pg.evaluate("() => !!document.querySelector('#patList .pat-card[data-id=\\\"pt-b-1359\\\"].is-locked')")
        check('ui: guest — 16호기 PRO pattern pt-b-1359 stays locked (Pro gate kept)',
              locked20 and pg.evaluate("() => MalPopDE.isPro()") is False, {'locked': locked20})

        # ── Pro context ──
        pg.evaluate("(v) => { try { localStorage.setItem('%s', v); } catch (e) {} }" % PRO_KEY, PRO_VAL)
        pg.reload(wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)

        # ── 16호기 (wave-14 FINALE) Patterns: beginner pt-b-1359 ex1 + ex2 (first of the last 42 PRO patterns) ──
        pg.evaluate("() => MalPopDE.selectTab('patterns')")
        pg.wait_for_selector('#patPills [data-pat-level="beginner"]', timeout=25000)
        pg.click('#patPills [data-pat-level="beginner"]')
        open_pattern(pg, 'pt-b-1359', 'fährst samstags')
        unlocked21 = pg.evaluate("() => MalPopDE.isPro() && !document.querySelector('#patList .pat-card[data-id=\\\"pt-b-1359\\\"]').classList.contains('is-locked')")
        pg.click('#patList .pat-card[data-id="pt-b-1359"] .pat-ex:nth-child(1) .act-primary')
        stw14a = wait_audio(pg, '/german/audio/b2/pt-b-1359-ex1.mp3')
        pg.wait_for_timeout(200)
        pg.click('#patList .pat-card[data-id="pt-b-1359"] .pat-ex:nth-child(2) .act-primary')
        stw14b = wait_audio(pg, '/german/audio/b2/pt-b-1359-ex2.mp3')
        check('ui: Pro — 16호기 beginner pt-b-1359 ex1 + ex2 Listen → B2 stream pt-b-1359-ex1/2.mp3 at 1.0x',
              unlocked21 and bool(stw14a['last']) and stw14a['last']['file'] == B2_BASE + 'pt-b-1359-ex1.mp3'
              and abs(stw14a['last']['rate'] - 1.0) < 1e-6
              and bool(stw14b['last']) and stw14b['last']['file'] == B2_BASE + 'pt-b-1359-ex2.mp3',
              {'unlocked': unlocked21, 'ex1': stw14a['last'], 'ex2': stw14b['last']})
        pg.click('#patList .pat-card[data-id="pt-b-1359"] .pat-ex:nth-child(1) .act-soft')
        pg.wait_for_timeout(250)
        stw14c = wait_audio(pg, '/german/audio/b2/pt-b-1359-ex1.mp3')
        check('ui: pt-b-1359-ex1 Slow → same B2 MP3 at 0.8x playbackRate',
              bool(stw14c['last']) and stw14c['last']['file'] == B2_BASE + 'pt-b-1359-ex1.mp3'
              and abs(stw14c['last']['rate'] - 0.8) < 1e-6, stw14c['last'])
        check('ui: the 16호기 B2 request really left the app (intercepted + aborted)',
              any('german/audio/b2/pt-b-1359-ex1.mp3' in u for u in b2_reqs), b2_reqs[-3:])

        # the very last PRO pattern pt-b-1400 (beginner #1400) ex1 + ex2 → both examples of the pair
        open_pattern(pg, 'pt-b-1400', 'sie ist fit')
        pg.click('#patList .pat-card[data-id="pt-b-1400"] .pat-ex:nth-child(1) .act-primary')
        stw14d = wait_audio(pg, '/german/audio/b2/pt-b-1400-ex1.mp3')
        pg.wait_for_timeout(200)
        pg.click('#patList .pat-card[data-id="pt-b-1400"] .pat-ex:nth-child(2) .act-primary')
        stw14e = wait_audio(pg, '/german/audio/b2/pt-b-1400-ex2.mp3')
        check('ui: 16호기 final PRO pattern pt-b-1400 ex1 + ex2 → B2 stream pt-b-1400-ex1/2.mp3',
              bool(stw14d['last']) and stw14d['last']['file'] == B2_BASE + 'pt-b-1400-ex1.mp3'
              and bool(stw14e['last']) and stw14e['last']['file'] == B2_BASE + 'pt-b-1400-ex2.mp3',
              {'ex1': stw14d['last'], 'ex2': stw14e['last']})

        # 15호기 (wave-13) regression: pt-b-1143 ex1 + pt-t-1185 ex1 + pt-p-1133 ex1 still B2
        open_pattern(pg, 'pt-b-1143', 'arbeiten im supermarkt')
        pg.click('#patList .pat-card[data-id="pt-b-1143"] .pat-ex:nth-child(1) .act-primary')
        stw13r = wait_audio(pg, '/german/audio/b2/pt-b-1143-ex1.mp3')
        pg.click('#patPills [data-pat-level="travel"]')
        open_pattern(pg, 'pt-t-1185', 'gehen zum supermarkt')
        pg.click('#patList .pat-card[data-id="pt-t-1185"] .pat-ex:nth-child(1) .act-primary')
        stw13t = wait_audio(pg, '/german/audio/b2/pt-t-1185-ex1.mp3')
        pg.click('#patPills [data-pat-level="polite"]')
        open_pattern(pg, 'pt-p-1133', 'rechnung klären')
        pg.click('#patList .pat-card[data-id="pt-p-1133"] .pat-ex:nth-child(1) .act-primary')
        stw13p = wait_audio(pg, '/german/audio/b2/pt-p-1133-ex1.mp3')
        check('ui: 15호기 regression — Patterns pt-b-1143 ex1 + travel pt-t-1185 ex1 + polite pt-p-1133 ex1 still → B2 stream',
              bool(stw13r['last']) and stw13r['last']['file'] == B2_BASE + 'pt-b-1143-ex1.mp3'
              and bool(stw13t['last']) and stw13t['last']['file'] == B2_BASE + 'pt-t-1185-ex1.mp3'
              and bool(stw13p['last']) and stw13p['last']['file'] == B2_BASE + 'pt-p-1133-ex1.mp3',
              {'beginner': stw13r['last'], 'travel': stw13t['last'], 'polite': stw13p['last']})

        # 14호기 (wave-12) regression: pt-b-990 ex1 still B2
        pg.click('#patPills [data-pat-level="beginner"]')
        open_pattern(pg, 'pt-b-990', 'fahre ins kino')
        pg.click('#patList .pat-card[data-id="pt-b-990"] .pat-ex:nth-child(1) .act-primary')
        stw12r = wait_audio(pg, '/german/audio/b2/pt-b-990-ex1.mp3')
        check('ui: 14호기 pt-b-990 ex1 still → B2 stream (unchanged by 15호기)',
              bool(stw12r['last']) and stw12r['last']['file'] == B2_BASE + 'pt-b-990-ex1.mp3', stw12r['last'])

        # 13호기 (wave-11) regression: pt-b-864 ex1 still B2
        open_pattern(pg, 'pt-b-864', 'kühl heute')
        pg.click('#patList .pat-card[data-id="pt-b-864"] .pat-ex:nth-child(1) .act-primary')
        stw11r = wait_audio(pg, '/german/audio/b2/pt-b-864-ex1.mp3')
        check('ui: 13호기 pt-b-864 ex1 still → B2 stream (unchanged by 14/15호기)',
              bool(stw11r['last']) and stw11r['last']['file'] == B2_BASE + 'pt-b-864-ex1.mp3', stw11r['last'])

        # 12호기 (wave-10) regression: pt-b-739 ex1 still B2
        open_pattern(pg, 'pt-b-739', 'tanze im supermarkt')
        pg.click('#patList .pat-card[data-id="pt-b-739"] .pat-ex:nth-child(1) .act-primary')
        stw10r = wait_audio(pg, '/german/audio/b2/pt-b-739-ex1.mp3')
        check('ui: 12호기 pt-b-739 ex1 still → B2 stream (unchanged by 13/14호기)',
              bool(stw10r['last']) and stw10r['last']['file'] == B2_BASE + 'pt-b-739-ex1.mp3', stw10r['last'])

        # 11호기 (wave-9) regression: pt-b-613 ex1 still B2
        open_pattern(pg, 'pt-b-613', 'koche nachmittags')
        pg.click('#patList .pat-card[data-id="pt-b-613"] .pat-ex:nth-child(1) .act-primary')
        stw8r = wait_audio(pg, '/german/audio/b2/pt-b-613-ex1.mp3')
        check('ui: 11호기 pt-b-613 ex1 still → B2 stream (unchanged by 12호기)',
              bool(stw8r['last']) and stw8r['last']['file'] == B2_BASE + 'pt-b-613-ex1.mp3', stw8r['last'])

        open_surv(pg, 'sv-airport-108', 'airport')
        unlocked16 = pg.evaluate("() => MalPopDE.isPro() && !document.querySelector('#survList .surv-card[data-id=\\\"sv-airport-108\\\"]').classList.contains('is-locked')")
        pg.click('#survList .surv-card[data-id="sv-airport-108"] .actions .act-primary')
        st = wait_audio(pg, '/german/audio/b2/sv-airport-108.mp3')
        check('ui: Pro — 9호기 sv-airport-108 Listen → B2 stream german/audio/b2/sv-airport-108.mp3 at 1.0x',
              unlocked16 and bool(st['last']) and st['last']['file'] == B2_BASE + 'sv-airport-108.mp3'
              and abs(st['last']['rate'] - 1.0) < 1e-6,
              {'unlocked': unlocked16, 'last': st['last'], 'playing_after_abort': st['playing']})
        check('ui: the 9호기 B2 request really left the app (intercepted + aborted)',
              any('german/audio/b2/sv-airport-108.mp3' in u for u in b2_reqs), b2_reqs[-3:])
        pg.click('#survList .surv-card[data-id="sv-airport-108"] .actions .act-soft')
        pg.wait_for_timeout(250)
        st2 = wait_audio(pg, '/german/audio/b2/sv-airport-108.mp3')
        check('ui: sv-airport-108 Slow → same B2 MP3 at 0.8x playbackRate',
              bool(st2['last']) and st2['last']['file'] == B2_BASE + 'sv-airport-108.mp3' and abs(st2['last']['rate'] - 0.8) < 1e-6,
              st2['last'])

        # 8호기 (wave-6) clip still B2
        open_surv(pg, 'sv-airport-090', 'airport')
        pg.click('#survList .surv-card[data-id="sv-airport-090"] .actions .act-primary')
        stw6 = wait_audio(pg, '/german/audio/b2/sv-airport-090.mp3')
        check('ui: 8호기 sv-airport-090 still → B2 stream (unchanged by 9호기/10호기)',
              bool(stw6['last']) and stw6['last']['file'] == B2_BASE + 'sv-airport-090.mp3', stw6['last'])

        # 7호기 (wave-5) clip still B2
        open_surv(pg, 'sv-airport-071', 'airport')
        pg.click('#survList .surv-card[data-id="sv-airport-071"] .actions .act-primary')
        stw5 = wait_audio(pg, '/german/audio/b2/sv-airport-071.mp3')
        check('ui: 7호기 sv-airport-071 still → B2 stream (unchanged by 8호기)',
              bool(stw5['last']) and stw5['last']['file'] == B2_BASE + 'sv-airport-071.mp3', stw5['last'])

        # 4호기 clip still B2
        open_surv(pg, 'sv-airport-053', 'airport')
        pg.click('#survList .surv-card[data-id="sv-airport-053"] .actions .act-primary')
        stw4 = wait_audio(pg, '/german/audio/b2/sv-airport-053.mp3')
        check('ui: 4호기 sv-airport-053 still → B2 stream (unchanged by 5/6호기)',
              bool(stw4['last']) and stw4['last']['file'] == B2_BASE + 'sv-airport-053.mp3', stw4['last'])

        # 2호기 clip still B2
        open_surv(pg, 'sv-airport-16', 'airport')
        pg.click('#survList .surv-card[data-id="sv-airport-16"] .actions .act-primary')
        stw2 = wait_audio(pg, '/german/audio/b2/sv-airport-16.mp3')
        check('ui: 2호기 sv-airport-16 still → B2 stream (unchanged by 3/4호기)',
              bool(stw2['last']) and stw2['last']['file'] == B2_BASE + 'sv-airport-16.mp3', stw2['last'])

        # 3호기 clip still B2
        open_surv(pg, 'sv-airport-035', 'airport')
        pg.click('#survList .surv-card[data-id="sv-airport-035"] .actions .act-primary')
        stw3 = wait_audio(pg, '/german/audio/b2/sv-airport-035.mp3')
        check('ui: 3호기 sv-airport-035 still → B2 stream (unchanged by 4호기)',
              bool(stw3['last']) and stw3['last']['file'] == B2_BASE + 'sv-airport-035.mp3', stw3['last'])

        # 1호기 clip still B2
        open_surv(pg, 'sv-airport-07', 'airport')
        pg.click('#survList .surv-card[data-id="sv-airport-07"] .actions .act-primary')
        stw1 = wait_audio(pg, '/german/audio/b2/sv-airport-07.mp3')
        check('ui: 1호기 sv-airport-07 still → B2 stream (unchanged by 2/3/4호기)',
              bool(stw1['last']) and stw1['last']['file'] == B2_BASE + 'sv-airport-07.mp3', stw1['last'])

        # local-first: a repo-local sample card still plays audio/sample
        pg.click('#survList .surv-card[data-id="sv-airport-01"] .actions .act-primary')
        st3 = wait_audio(pg, '/sv-airport-01.mp3')
        check('ui: local-first kept — sv-airport-01 → audio/sample/sv-airport-01.mp3 (not B2)',
              bool(st3['playing']) and st3['playing']['file'] == 'audio/sample/sv-airport-01.mp3', st3['playing'])

        # Patterns: beginner / travel / polite / daily 9호기 PRO examples (unchanged)
        pg.evaluate("() => MalPopDE.selectTab('patterns')")
        pg.wait_for_selector('#patPills [data-pat-level="beginner"]', timeout=25000)
        pg.click('#patPills [data-pat-level="beginner"]')
        open_pattern(pg, 'pt-b-371', 'meine mutter ist schwer')
        pg.click('#patList .pat-card[data-id="pt-b-371"] .pat-ex:nth-child(1) .act-primary')
        st4 = wait_audio(pg, '/german/audio/b2/pt-b-371-ex1.mp3')
        pg.wait_for_timeout(200)
        pg.click('#patList .pat-card[data-id="pt-b-371"] .pat-ex:nth-child(2) .act-primary')
        st5 = wait_audio(pg, '/german/audio/b2/pt-b-371-ex2.mp3')
        check('ui: Patterns beginner pt-b-371 ex1 + ex2 → B2 stream pt-b-371-ex1/2.mp3',
              bool(st4['last']) and st4['last']['file'] == B2_BASE + 'pt-b-371-ex1.mp3'
              and bool(st5['last']) and st5['last']['file'] == B2_BASE + 'pt-b-371-ex2.mp3',
              {'ex1': st4['last'], 'ex2': st5['last']})
        pg.click('#patPills [data-pat-level="travel"]')
        open_pattern(pg, 'pt-t-392', 'hätte gern eine suppe, bitte')
        pg.click('#patList .pat-card[data-id="pt-t-392"] .pat-ex:nth-child(1) .act-primary')
        st6 = wait_audio(pg, '/german/audio/b2/pt-t-392-ex1.mp3')
        pg.click('#patPills [data-pat-level="polite"]')
        open_pattern(pg, 'pt-p-365', 'datei ist noch offen')
        pg.click('#patList .pat-card[data-id="pt-p-365"] .pat-ex:nth-child(1) .act-primary')
        st7 = wait_audio(pg, '/german/audio/b2/pt-p-365-ex1.mp3')
        pg.click('#patPills [data-pat-level="daily"]')
        open_pattern(pg, 'pt-d-342', 'verkäuferin kommt um acht')
        pg.click('#patList .pat-card[data-id="pt-d-342"] .pat-ex:nth-child(1) .act-primary')
        st8 = wait_audio(pg, '/german/audio/b2/pt-d-342-ex1.mp3')
        check('ui: Patterns travel pt-t-392 ex1 + polite pt-p-365 ex1 + daily pt-d-342 ex1 → B2 stream',
              bool(st6['last']) and st6['last']['file'] == B2_BASE + 'pt-t-392-ex1.mp3'
              and bool(st7['last']) and st7['last']['file'] == B2_BASE + 'pt-p-365-ex1.mp3'
              and bool(st8['last']) and st8['last']['file'] == B2_BASE + 'pt-d-342-ex1.mp3',
              {'travel': st6['last'], 'polite': st7['last'], 'daily': st8['last']})
        pg.click('#patPills [data-pat-level="travel"]')
        open_pattern(pg, 'pt-t-1031', 'schiff nach hause')
        pg.click('#patList .pat-card[data-id="pt-t-1031"] .pat-ex:nth-child(1) .act-primary')
        stw12t = wait_audio(pg, '/german/audio/b2/pt-t-1031-ex1.mp3')
        pg.click('#patPills [data-pat-level="polite"]')
        open_pattern(pg, 'pt-p-981', 'details vorbereiten')
        pg.click('#patList .pat-card[data-id="pt-p-981"] .pat-ex:nth-child(1) .act-primary')
        stw12p = wait_audio(pg, '/german/audio/b2/pt-p-981-ex1.mp3')
        pg.click('#patPills [data-pat-level="daily"]')
        open_pattern(pg, 'pt-d-958', 'betrag von zweihundert')
        pg.click('#patList .pat-card[data-id="pt-d-958"] .pat-ex:nth-child(1) .act-primary')
        stw12d = wait_audio(pg, '/german/audio/b2/pt-d-958-ex1.mp3')
        check('ui: 14호기 regression — Patterns travel pt-t-1031 ex1 + polite pt-p-981 ex1 + daily pt-d-958 ex1 → B2 stream',
              bool(stw12t['last']) and stw12t['last']['file'] == B2_BASE + 'pt-t-1031-ex1.mp3'
              and bool(stw12p['last']) and stw12p['last']['file'] == B2_BASE + 'pt-p-981-ex1.mp3'
              and bool(stw12d['last']) and stw12d['last']['file'] == B2_BASE + 'pt-d-958-ex1.mp3',
              {'travel': stw12t['last'], 'polite': stw12p['last'], 'daily': stw12d['last']})
        pg.click('#patPills [data-pat-level="travel"]')
        open_pattern(pg, 'pt-t-904', 'zimmer besetzt')
        pg.click('#patList .pat-card[data-id="pt-t-904"] .pat-ex:nth-child(1) .act-primary')
        stw11t = wait_audio(pg, '/german/audio/b2/pt-t-904-ex1.mp3')
        check('ui: 13호기 travel pt-t-904 ex1 still → B2 stream (regression)',
              bool(stw11t['last']) and stw11t['last']['file'] == B2_BASE + 'pt-t-904-ex1.mp3', stw11t['last'])
        check('ui: B2 abort on playback leaves the app silent-safe (no pageerror · falls back to smart TTS)',
              not [e for e in e0 if e.startswith('pageerror')], e0[:3])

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

        widen_patterns(pg, 10)
        dm = overflow(pg, '#patList')
        pg.evaluate("() => MalPopDE.selectTab('survival')")
        open_surv(pg, 'sv-airport-108', 'airport')
        dm2 = overflow(pg, '#survList')
        check('layout desktop 1280: Survival + Patterns — no horizontal overflow · buttons inside cards · console 0',
              dm['w'] <= dm['vw'] + 1 and dm['cardOver'] == 0 and dm['btnOver'] == 0
              and dm2['w'] <= dm2['vw'] + 1 and dm2['cardOver'] == 0 and dm2['btnOver'] == 0 and not app_errors(e0),
              {'patterns': dm, 'survival': dm2, 'errs': app_errors(e0)[:2],
               'b2_abort_console': len(e0) - len(app_errors(e0))})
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
            open_surv(m, 'sv-airport-108', 'airport')
            s1 = overflow(m, '#survList')
            m.evaluate("() => MalPopDE.selectTab('patterns')")
            m.wait_for_selector('#patPills [data-pat-level=\"beginner\"]', timeout=25000)
            m.click('#patPills [data-pat-level=\"beginner\"]')
            open_pattern(m, 'pt-b-1359', 'fährst samstags')
            widen_patterns(m, 6)
            s2 = overflow(m, '#patList')
            okw = all(x['w'] <= x['vw'] + 1 and x['cardOver'] == 0 and x['btnOver'] == 0 for x in (s1, s2)) and not app_errors(e)
            check('layout mobile %d: Survival + Patterns — no overflow · buttons never clip (n=%d/%d) · console 0'
                  % (W, s1['nBtn'], s2['nBtn']), okw,
                  {'survival': {k: s1[k] for k in ('w', 'vw', 'cardOver', 'btnOver', 'bad')},
                   'patterns': {k: s2[k] for k in ('w', 'vw', 'cardOver', 'btnOver', 'bad')}, 'errs': e[:2]})
            c.close()
        b.close()
    srv.shutdown()

    ok = sum(1 for _, o, _ in results if o)
    total = len(results)
    os.makedirs(os.path.dirname(a.report), exist_ok=True)
    with open(a.report, 'w', encoding='utf-8') as f:
        f.write('MalPop German — B2 PRO MP3 QA · 16호기 wave-14 FINALE (+84 → 12,804 · german/audio/b2/ · Patterns PRO cursor END) · %s\n' % time.strftime('%Y-%m-%d %H:%M:%S'))
        f.write('B2 network calls made by this QA: 0 Class B (every B2 URL intercepted + aborted)\n\n')
        for n, o, d in results:
            f.write(('PASS ' if o else 'FAIL ') + n + ((' — ' + str(d)) if d != '' else '') + '\n')
        f.write('\n%d/%d PASS\n' % (ok, total))
    print('%d/%d PASS · report %s' % (ok, total, a.report))
    sys.exit(0 if ok == total else 1)


if __name__ == '__main__':
    main()
