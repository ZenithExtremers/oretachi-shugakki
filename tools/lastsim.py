# 使い方：python3 -m http.server 8765 をリポジトリで動かしてから
#   python3 tools/lastsim.py <科目> <仲間3人のid> <回数> [正答率=0.9] [レベル=50]
#   例：python3 tools/lastsim.py uchu horizon,tenmon,liner 5
# ラスボスの自動バトル：主人公 Lv.50・仲間 Lv.50（最強編成）・正答率90%・ゲキムズ
import json, random, sys
from playwright.sync_api import sync_playwright
SUBJ = sys.argv[1]; PARTY = sys.argv[2].split(','); RUNS = int(sys.argv[3]); ACC = float(sys.argv[4]) if len(sys.argv) > 4 else 0.9; LV = int(sys.argv[5]) if len(sys.argv) > 5 else 50
LASTLEC = {'uchu': '6', 'menkyo': '7', 'toeic': None, 'toeicL': None}
URL = 'http://localhost:8765'
def setup(ctx):
    pg = ctx.new_page(); pg.goto(URL + '/#/hima'); pg.wait_for_timeout(1200); pg.click('[data-hk-tab=quest]'); pg.wait_for_timeout(800)
    pg.locator('.rp-chap').first.click(); pg.wait_for_timeout(600)
    d = json.loads(pg.evaluate("localStorage.getItem('oretachi:hima')")); r = d['rpg']
    lec = pg.evaluate("async(s)=>{const sj=(await import('/data/subjects.js')).default.find(x=>x.id===s);const m=(await import('/data/'+sj.module.slice(2))).default;return Object.keys(m.lectures).pop()}", SUBJ)
    boss = 3 if not SUBJ.startswith('toeic') else 5
    r['subj'] = SUBJ; r['hero']['lv'] = LV; r['heroLb'] = 0; r['clear'][f'{SUBJ}-{lec}-{boss}'] = 1
    r['stars'][f'{SUBJ}-last-0#0'] = 3; r['stars'][f'{SUBJ}-last-0#1'] = 3
    r['owned'] = {pid: {'lv': LV, 'exp': 0, 'lb': LV} for pid in PARTY}; r['party'] = PARTY; r['sound'] = 'silent'
    d['owl'] = None
    pg.goto(URL + '/404.html'); pg.evaluate("s=>localStorage.setItem('oretachi:hima',s)", json.dumps(d)); pg.close()
def run(ctx, seed):
    random.seed(seed)
    pg = ctx.new_page(); pg.add_init_script('window.__RPG_TEST = {};')
    pg.goto(URL + '/#/hima'); pg.wait_for_timeout(1200); pg.click('[data-hk-tab=quest]'); pg.wait_for_timeout(1000)
    if pg.locator('.rp-chap').count(): pg.locator(f'[data-chap={SUBJ}]').first.click(); pg.wait_for_timeout(800)
    pg.locator('[data-rp=diff][data-d="2"]').click(); pg.wait_for_timeout(400)
    pg.locator('[data-rp=last]').click(); pg.wait_for_timeout(500); pg.locator('[data-go]').first.click(); pg.wait_for_timeout(2500)
    qs = 0; seen = None
    for i in range(400):
        if pg.locator('.rp-result').count(): break
        # スキル：回復系は HP 60%未満のときだけ、ほかは溜まったらすぐ
        ids = pg.evaluate("""async()=>{const C=(await import('/rpg.js')).CHARS;const hp=document.querySelector('.rp-hpbar.team i, #rp-hp i');const t=document.body.innerText.match(/HP (\\d+) \\/ (\\d+)/);const low=t? (+t[1]/+t[2])<0.6 : false;return [...document.querySelectorAll('.rp-tm.ready')].map(b=>b.dataset.skill).filter(id=>{const k=id==='hero'?'hint':C[id]?.skill.kind;return !['heal','healguard','revive','rollback'].includes(k)||low})}""")
        for sid in ids:
            try: pg.locator(f'.rp-tm.ready[data-skill="{sid}"]').click(timeout=300, force=True); pg.wait_for_timeout(80)
            except Exception: pass
        q = pg.evaluate('window.__RPG_TEST.q && !document.querySelector("#rp-next") && document.querySelector("#rp-q [data-c]:not([disabled])") ? window.__RPG_TEST.q.answer : null')
        if q is not None and seen != id:
            n = pg.locator('#rp-q [data-c]').count()
            pick = q if random.random() < ACC else random.choice([k for k in range(n) if k != q] or [q])
            try: pg.locator('#rp-q [data-c]').nth(pick).click(timeout=800); qs += 1; pg.wait_for_timeout(300)
            except Exception: pass
        try: pg.locator('#rp-next').click(timeout=300)
        except Exception: pass
        pg.wait_for_timeout(120)
    res = pg.locator('.rp-result').inner_text() if pg.locator('.rp-result').count() else 'TIMEOUT'
    win = 'GAME OVER' not in res and res != 'TIMEOUT'
    phase = pg.evaluate("document.querySelector('.rp-result')?.innerText.match(/第(\\d)形態/)?.[1]")
    pg.close(); return win, qs, res.split('\n')[1] if '\n' in res else res
with sync_playwright() as p:
    b = p.chromium.launch(); ctx = b.new_context(viewport={'width': 390, 'height': 844}); setup(ctx)
    out = []
    for k in range(RUNS):
        w, n, t = run(ctx, k); out.append((w, n)); print(SUBJ, k, 'WIN' if w else 'LOSE', n, '問', t, flush=True)
    print('RESULT', SUBJ, f'{sum(w for w,_ in out)}/{RUNS}', 'avg問', round(sum(n for _,n in out)/RUNS,1))
    b.close()
