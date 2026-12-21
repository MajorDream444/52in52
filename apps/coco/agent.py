"""Read-only local agent bridge. No external services."""
import os,time,json,sys
from pathlib import Path
from server import root, records,save
def build(role):
 folder=root/'agents'/role;folder.mkdir(parents=True,exist_ok=True)
 rows=records()
 for a in rows:
  a['direction']='outbound' if a['role']==role else 'inbound'
  a['audio_path']=str(root/a['id']/a['file']) if a['file'] else None
  a['verification']='Listen to original' if a['file'] else 'Written'
 save(folder/'worksheet.json',{'schema':1,'days':{str(i):[a for a in rows if a['day']==i] for i in range(1,22)}})
if __name__=='__main__':
 interval=int(os.environ.get('COCO_INTERVAL','3600'))
 if interval<5:raise SystemExit('Use at least 5 seconds')
 while True:
  for r in ['Participant','Coach']:build(r)
  print('{"event":"worksheet_updated"}',flush=True)
  if '--once' in sys.argv:break
  time.sleep(interval)
