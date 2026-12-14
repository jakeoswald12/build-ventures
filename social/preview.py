import json,subprocess,sys
from PIL import Image
day=sys.argv[1]; base=f"out/{day}"; B=json.load(open(f"{base}/batch.json"))
rows=[]
for p in B["posts"]:
    if p["format"]=="reel":
        ims=[]
        for i in range(7):
            t=p["duration"]*(i+0.5)/7; subprocess.run(["ffmpeg","-v","error","-ss",f"{t:.2f}","-i",f"{base}/{p['id']}/reel.mp4","-frames:v","1","-vf","scale=180:320","-y","/tmp/fr.jpg"]); ims.append(Image.open("/tmp/fr.jpg").copy())
        row=Image.new("RGB",(180*7,320)); [row.paste(im,(i*180,0)) for i,im in enumerate(ims)]
    else:
        ims=[Image.open(f"{base}/{p['id']}/{m}").convert("RGB").resize((256,320)) for m in p["media"]]
        row=Image.new("RGB",(256*len(ims),320)); [row.paste(im,(i*256,0)) for i,im in enumerate(ims)]
    rows.append(row)
W=max(r.width for r in rows); s=Image.new("RGB",(W,sum(r.height+8 for r in rows)),(30,30,30)); y=0
for r in rows: s.paste(r,(0,y)); y+=r.height+8
s.save(f"/tmp/prev_{day}.jpg",quality=80); print(s.size)
