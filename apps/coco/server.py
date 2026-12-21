"""Single-pair private prototype. Serve only over loopback or a private TLS gateway."""
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import os,secrets,json,time,threading,uuid,subprocess,shutil,base64,re
os.umask(0o077)
root=Path(os.environ.get('COCO_HOME',Path.home()/'COCO-Pilot')).expanduser().resolve()
root.mkdir(parents=True,exist_ok=True)
web=Path(__file__).parent/'web'
keys=root/'access.json'
if not keys.exists(): keys.write_text(json.dumps({r:secrets.token_urlsafe(32) for r in ('Participant','Coach')},indent=2))
tokens=json.loads(keys.read_text())
lock=threading.Lock()
def save(f,obj):
 tmp=f.with_suffix('.tmp');tmp.write_text(json.dumps(obj,ensure_ascii=False,indent=2));tmp.replace(f)
def records():
 return sorted([json.loads(p.read_text()) for p in root.glob('*/entry.json')],key=lambda a:a['time'],reverse=True)
def update(f,**changes):
 with lock:
  a=json.loads(f.read_text());a.update(changes);save(f,a)
def process():
 while True:
  for a in records():
   if a['status']!='queued':continue
   folder=root/a['id'];f=folder/'entry.json'
   try:
    if not shutil.which('whisper'):raise RuntimeError()
    subprocess.run(['whisper',str(folder/a['file']),'--model',os.getenv('COCO_MODEL','base.en'),'--language','English','--fp16','False','--output_format','txt','--output_dir',str(folder)],timeout=900,check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    transcript=(folder/'original.txt').read_text().strip()
    if not transcript:raise RuntimeError()
    print('{"event":"transcribed"}',flush=True)
    update(f,transcript=transcript,status='machine draft')
   except Exception:
    print('{"event":"transcription_failed"}',flush=True)
    update(f,status='manual review needed')
  time.sleep(5)
def create(data,role):
 ident=str(uuid.UUID(data['id']))
 day=int(data['day']);assertion=1<=day<=21 and isinstance(data['fields'],dict)
 if not assertion or len(json.dumps(data['fields']))>50000:raise ValueError()
 raw=data.get('audio','');audio=b'';name=''
 if raw:
  header,body=raw.split(',',1);ext={'audio/mp4':'m4a','audio/webm':'webm','audio/ogg':'ogg','audio/wav':'wav','audio/x-m4a':'m4a','audio/mpeg':'mp3'}[header[5:].split(';')[0]]
  audio=base64.b64decode(body,validate=True);name='original.'+ext
 folder=root/ident
 with lock:
  if (folder/'entry.json').exists():
   if json.loads((folder/'entry.json').read_text())['role']!=role:raise ValueError()
   return
  folder.mkdir(exist_ok=True)
  if name:(folder/name).write_bytes(audio)
  save(folder/'entry.json',dict(id=ident,day=day,role=role,time=int(time.time()*1000),fields=data['fields'],file=name,status='queued' if name else 'written',transcript='',correction=''))
class Handler(BaseHTTPRequestHandler):
 def log_message(self,*args):pass
 def send(self,data,mime='application/json',code=200):
  if not isinstance(data,bytes):data=json.dumps(data).encode()
  print(json.dumps(dict(event='http',request=self.rid,status=code,ms=int((time.monotonic()-self.start)*1000))),flush=True)
  self.send_response(code);self.send_header('Content-Type',mime);self.send_header('Content-Length',str(len(data)));self.send_header('Cache-Control','no-store');self.send_header('X-Content-Type-Options','nosniff');self.send_header('Referrer-Policy','no-referrer');self.send_header('Content-Security-Policy',"default-src 'self'; img-src 'self' data:; media-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'");self.end_headers();self.wfile.write(data)
 def route(self):
  path=self.path.split('?')[0]
  if path=='/health':return self.send(dict(ok=True,whisper=bool(shutil.which('whisper'))))
  if self.command=='GET' and path in ['/','/app.js','/moves.js','/ubud.jpg','/manifest.webmanifest','/icon.png','/app.css']:
   f=web/(path[1:] or 'index.html')
   return self.send(f.read_bytes(),{'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.webmanifest':'application/manifest+json','.css':'text/css'}[f.suffix])
  role=next((r for r,t in tokens.items() if secrets.compare_digest(self.headers.get('Authorization',''),'Bearer '+t)),None)
  if not role:return self.send({},code=401)
  if self.command=='GET':
   if path=='/api':return self.send(dict(role=role,entries=records()))
   if re.fullmatch('/audio/[0-9a-f-]{36}',path):
    folder=root/path[7:];a=json.loads((folder/'entry.json').read_text())
    return self.send((folder/a['file']).read_bytes(),'audio/'+{'m4a':'mp4','mp3':'mpeg'}.get(a['file'].split('.')[-1],a['file'].split('.')[-1]))
  else:
   size=int(self.headers.get('Content-Length',0))
   if size>24000000:return self.send({},code=413)
   data=json.loads(self.rfile.read(size))
   if path=='/api':create(data,role);return self.send({'ok':True})
   if path=='/correct':
    f=root/str(uuid.UUID(data['id']))/'entry.json'
    if json.loads(f.read_text())['role']!=role:return self.send({},code=403)
    update(f,correction=str(data['text'])[:30000]);return self.send({'ok':True})
  self.send({},code=404)
 def do_GET(self):
  self.start=time.monotonic();self.rid=uuid.uuid4().hex[:10]
  try:self.route()
  except (BrokenPipeError,ConnectionResetError):pass
  except Exception:self.send({},code=400)
 do_POST=do_GET
if __name__=='__main__':
 threading.Thread(target=process,daemon=True).start()
 print('Private keys:',keys,' | http://127.0.0.1:8765',flush=True)
 ThreadingHTTPServer(('127.0.0.1',8765),Handler).serve_forever()
