import json,re
from pathlib import Path
from difflib import SequenceMatcher
from faster_whisper import WhisperModel
import soundfile as sf
model=WhisperModel("base.en",device="cpu",compute_type="int8",local_files_only=True,cpu_threads=3)
out=Path('../../work/voices')
cast=json.loads((out/'cast.json').read_text(encoding='utf-8'))
def normal(word):return re.sub('[^a-z0-9]','',word.lower()).replace('100','onehundred').replace('20','twenty')
voices=['bm_george','af_heart','am_michael']
for i,npc in enumerate(cast):
    npc['voice_id']=voices[i]
    for data in npc['clips']:
        data.pop('generation_id')
        data['file']='mentor-'+data['file']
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
        data['times']=timings
(out/'mentors.json').write_text(json.dumps(cast,indent=2),encoding='utf-8')
