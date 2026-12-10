"""Builds the recorded Mandarin audio (Azure neural voice) for every text the app speaks.

Usage:  python3 tools/make_audio.py <texts.json> <azure-key-file> [forced.json]
  texts.json  from: node tools/audio_texts.js > texts.json
Writes audio/<hash>.mp3 and audio/index.json ({ text-without-spaces: file }). Files already made are kept
(the name is a hash of voice + speed + SSML, so a changed text or reading gets a new file).
The key is read from a file outside this public repository and is never written anywhere.

Pronunciation: where a character must be read in a way the voice may not choose by itself, the
READINGS rules wrap it in an SSML phoneme tag with the app's own Pinyin (Azure 'sapi' = pinyin + tone number).
Add a rule for every wrong sound a native speaker reports, then run this again.
"""
import hashlib, json, os, re, subprocess, sys, time, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor
from html import escape

VOICE = 'zh-CN-XiaoxiaoNeural'   # chosen by Elena, Dec 9 (warm adult woman)
RATE = '-20%'                    # = the app's default speed 0.8; the app speeds up or slows down from here
FORMAT = 'audio-24khz-48kbitrate-mono-mp3'
URL = 'https://eastus.tts.speech.microsoft.com/cognitiveservices/v1'

# Forced readings come from two places:
#  1. forced.json (made by the QC tools from the app's own Pinyin): every character whose reading in the app
#     differs from the dictionary default in that sentence (谁 shéi, 切 qiē, 长 zhǎng, 系 jì, 曲 qū …).
#  2. READINGS below: fixes reported by a native speaker. (context, character, reading in 'sapi' = pinyin + tone)
READINGS = [
    ('草长', '长', 'zhang 3'),       # 村居: the grass grows (dictionary agrees; kept as a safeguard)
    ('偷偷地', '地', 'de 5'),        # Na, Dec 8: the device voice said dì; adverbial particle de (neutral tone)
]

def ssml_for(text, forced):
    """Escape the text and wrap the characters that need a forced reading."""
    marks = {i: ph for i, ph in forced.get(text, [])}
    for ctx, ch, ph in READINGS:
        for m in re.finditer(re.escape(ctx), text):
            marks[m.start() + ctx.index(ch)] = ph
    body = ''.join(f"<phoneme alphabet='sapi' ph='{marks[i]}'>{escape(c)}</phoneme>" if i in marks else escape(c) for i, c in enumerate(text))
    return f"<speak version='1.0' xml:lang='zh-CN'><voice name='{VOICE}'><prosody rate='{RATE}'>{body}</prosody></voice></speak>"

def trim(path):
    """Cut the voice's long silences (about 0.2 s before, up to 1.3 s after) to 0.08 s and 0.15 s, so a tap is
    answered at once and the next phrase follows naturally. Needs ffmpeg; leaves the file as it is without it."""
    tmp = path + '.tmp.mp3'
    f = ('silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.08,areverse,'
         'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.15,areverse')
    try:
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', path, '-af', f, '-ar', '24000', '-ac', '1', '-c:a', 'libmp3lame', '-b:a', '48k', tmp], check=True)
        if os.path.getsize(tmp) > 1000:
            os.replace(tmp, path)
    except (OSError, subprocess.CalledProcessError):
        pass
    finally:
        if os.path.exists(tmp):
            os.remove(tmp)

def main():
    texts = json.load(open(sys.argv[1], encoding='utf8'))
    key = open(sys.argv[2]).read().strip()
    forced = json.load(open(sys.argv[3], encoding='utf8')) if len(sys.argv) > 3 else {}
    root = os.path.join(os.path.dirname(__file__), '..', 'audio')
    os.makedirs(root, exist_ok=True)
    keep = re.compile(r'^[一-鿿，。！？：；、“”‘’（）《》…—·\s0-9]+$')
    jobs, index = [], {}
    for t in texts:
        if not keep.match(t) or not re.search(r'[一-鿿]', t):
            continue
        s = ssml_for(t, forced)
        name = hashlib.sha1((FORMAT + s).encode('utf8')).hexdigest()[:14] + '.mp3'
        index[re.sub(r'\s+', '', t)] = name
        if not os.path.exists(os.path.join(root, name)):
            jobs.append((s, name))

    def fetch(job):
        s, name = job
        for attempt in range(6):
            req = urllib.request.Request(URL, data=s.encode('utf8'), method='POST', headers={
                'Ocp-Apim-Subscription-Key': key, 'Content-Type': 'application/ssml+xml',
                'X-Microsoft-OutputFormat': FORMAT, 'User-Agent': 'panda-mandarin-academy'})
            try:
                with urllib.request.urlopen(req, timeout=60) as r:
                    data = r.read()
                if len(data) < 1000:
                    raise ValueError('suspiciously short audio')
                path = os.path.join(root, name)
                open(path, 'wb').write(data)
                trim(path)
                return None
            except (urllib.error.HTTPError, urllib.error.URLError, ValueError, TimeoutError) as e:
                time.sleep(2 + attempt * 3)
                err = e
        return f'{name}: {err}'

    print(f'{len(index)} texts, {len(jobs)} new files to make')
    with ThreadPoolExecutor(4) as ex:
        fails = [f for f in ex.map(fetch, jobs) if f]
    json.dump({'voice': VOICE, 'rate': 0.8, 'files': index}, open(os.path.join(root, 'index.json'), 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
    print('failed:', len(fails), *fails[:10], sep='\n')

if __name__ == '__main__':
    main()
