from pathlib import Path
import json, subprocess, time
import onnxruntime as ort
import soundfile as sf
from kokoro_onnx import Kokoro
opts=ort.SessionOptions()
opts.intra_op_num_threads=3
opts.inter_op_num_threads=1
session=ort.InferenceSession('kokoro-v1.0.int8.onnx',sess_options=opts,providers=['CPUExecutionProvider'])
kokoro=Kokoro.from_session(session,'voices-v1.0.bin')
out=Path('../../work/voices')
voices=['bm_george','af_heart','am_michael']
cast=json.loads((out/'cast.json').read_text(encoding='utf-8'))
for i,npc in enumerate(cast):
    for data in npc['clips']:
        file=out/('mentor-'+data['file'])
        if file.exists():continue
        samples,rate=kokoro.create(data['line'],voice=voices[i],lang='en-gb' if i==0 else 'en-us',speed=[1,.97,.98][i])
        sf.write('mentor.wav',samples,rate)
        subprocess.run(['ffmpeg','-loglevel','error','-y','-i','mentor.wav','-af','loudnorm=I=-17:TP=-1.5:LRA=8,apad=pad_dur=0.12','-ar','24000','-ac','1','-b:a','64k',str(file)],check=True)
        print(file,round(len(samples)/rate,2),flush=True)
