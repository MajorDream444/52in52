import tempfile,os,uuid,base64,threading,json,urllib.request as u,urllib.error as err,time,sys
from pathlib import Path
tmp=tempfile.TemporaryDirectory();os.environ['COCO_HOME']=tmp.name
import server as s,agent
http=s.ThreadingHTTPServer(('127.0.0.1',0),s.Handler);threading.Thread(target=http.serve_forever,daemon=True).start()
url='http://127.0.0.1:'+str(http.server_port)
def req(role,path='/api',body=None,status=200):
 try:
  with u.urlopen(u.Request(url+path,data=json.dumps(body).encode() if body else None,headers={'Authorization':'Bearer '+s.tokens.get(role,'wrong')}),timeout=4) as r:
   assert r.status==status
   return r.read()
 except err.HTTPError as e:assert e.code==status
ident=str(uuid.uuid4());sample={'id':ident,'day':1,'fields':{'note':'test'},'audio':'data:audio/wav;base64,YWJj'}
req('none',status=401);req('Participant',body={**sample,'day':22},status=400)
req('Participant',body=sample);req('Participant',body=sample)
assert len(s.records())==1
req('Coach',body=sample,status=400)
req('none','/audio/'+ident,status=401);assert req('Coach','/audio/'+ident)==b'abc'
req('Coach','/correct',dict(id=ident,text='bad'),403)
req('Participant','/correct',dict(id=ident,text='revision'))
s.shutil.which=lambda name:None
threading.Thread(target=s.process,daemon=True).start();time.sleep(.1)
agent.build('Coach');row=json.loads((s.root/'agents/Coach/worksheet.json').read_text())['days']['1'][0]
assert row['correction']=='revision' and row['status']=='manual review needed' and row['direction']=='inbound'
print('API and agent PASS')
if '--browser' in sys.argv:
 from playwright.sync_api import sync_playwright
 with sync_playwright() as pw:
  browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream'])
  page=browser.new_page(viewport={'width':390,'height':844});page.set_default_timeout(3500)
  def tap(a):page.locator('[data-a="'+a+'"]').first.click()
  def enter(r):page.goto(url);page.fill('#access',s.tokens[r]);tap('enter')
  enter('Participant');page.wait_for_selector('.hero small');tap('next');tap('next');tap('day21');tap('tab1')
  page.fill('[data-k=private]','never-share');page.fill('[data-k=note]','sample');tap('record');page.wait_for_timeout(800);tap('record');page.wait_for_selector('audio')
  tap('review');assert 'never-share' not in page.inner_text('body');page.check('#agree');tap('send');page.wait_for_selector('article');assert 'never-share' not in str(s.records())
  enter('Coach');tap('play0');page.wait_for_selector('audio');tap('reply0');page.fill('[data-k=note]','reply');tap('review');page.check('#agree');tap('send');page.wait_for_selector('article')
  enter('Participant');tap('tab2');page.get_by_text('reply',exact=False).first.wait_for()
  assert s.records()[0]['fields']['note']=='reply'
  tap('tab3');page.wait_for_selector('details:nth-of-type(21)');assert page.locator('details').count()==21
  assert page.evaluate('document.documentElement.scrollWidth<=390')
  if len(sys.argv)>2:
   page.goto(Path(sys.argv[2]).resolve().as_uri());page.wait_for_selector('nav button');page.screenshot(path='/tmp/phone.png');tap('switch');tap('tab1')
  browser.close();print('Browser PASS')
http.shutdown()
