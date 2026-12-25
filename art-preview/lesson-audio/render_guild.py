import json, os, time, subprocess, sys
from pathlib import Path
import onnxruntime as ort
import soundfile as sf
from kokoro_onnx import Kokoro
opts=ort.SessionOptions()
opts.intra_op_num_threads=4
opts.inter_op_num_threads=1
model='kokoro-v1.0.int8.onnx'
assert os.path.getsize(model)==92361271
session=ort.InferenceSession(model,sess_options=opts,providers=['CPUExecutionProvider'])
kokoro=Kokoro.from_session(session,'voices-v1.0.bin')
out=Path('../../work/voices')
voices=['bm_george','af_heart','am_michael']
scripts=json.loads(Path('guild-lines.json').read_text(encoding='utf-8'))
meta={}
start=time.time()
for key,actor,line in scripts:
    line=line.replace('A uint256','An unsigned integer').replace('The u in uint','The letter U in U int').replace('With >','With the greater than sign').replace('attackPower','attack power').replace('word bool','word Boolean, shortened to bool,').replace('The word Boolean, shortened to bool, gives','The Boolean type, spelled B O O L, gives').replace('a function', 'a function')
    name='lesson-'+key+'.mp3'
    file=out/name
    if not file.exists() or key in sys.argv:
        samples,rate=kokoro.create(line,voice=voices[actor],lang='en-gb' if actor==0 else 'en-us',speed=[1.0,.97,.98][actor])
        sf.write('line.wav',samples,rate)
        subprocess.run(['ffmpeg','-loglevel','error','-y','-i','line.wav','-af','loudnorm=I=-17:TP=-1.5:LRA=8,apad=pad_dur=0.13','-ar','24000','-ac','1','-b:a','64k',str(file)],check=True)
        print(key,round(len(samples)/rate,1),round(time.time()-start,1),flush=True)
    meta[key]={'file':name,'mentor':actor,'voice':voices[actor],'line':line}
(out/'guild.json').write_text(json.dumps(meta,indent=2),encoding='utf-8')


