import json,re
from pathlib import Path
from difflib import SequenceMatcher
from faster_whisper import WhisperModel
import soundfile as sf
model=WhisperModel("base.en",device="cpu",compute_type="int8",local_files_only=True,cpu_threads=3)
out=Path('../../work/voices')
cast=json.loads((out/'guild.json').read_text(encoding='utf-8'))
def normal(word):return re.sub('[^a-z0-9]','',word.lower())
for data in cast.values():
        path=out/data['file']
        words=data['line'].split()
        segments,info=model.transcribe(str(path),language='en',word_timestamps=True,beam_size=3,initial_prompt='Eldrin, Lyra, Torren, Emberfall, slime, slimes.')
        actual=[w for s in segments for w in s.words]
        print(data['file'],len(words),len(actual),' '.join(w.word.strip() for w in actual),flush=True)
        timings=[]
        sm=SequenceMatcher(None,list(map(normal,words)),[normal(w.word) for w in actual])
        for op,a,b,c,d in sm.get_opcodes():
            if op=='equal':
                timings.extend([[w.start,w.end] for w in actual[c:d]])
            elif b>a:
                left=actual[c].start if c<len(actual) else actual[-1].end
                right=actual[d-1].end if d>c else left+.04
                timings.extend([[round(left+(right-left)*k/(b-a),2),round(left+(right-left)*(k+1)/(b-a),2)] for k in range(b-a)])
        data['words']=[[w,*pair] for w,pair in zip(words,timings)]
(out/'guild.json').write_text(json.dumps(cast,indent=2),encoding='utf-8')

