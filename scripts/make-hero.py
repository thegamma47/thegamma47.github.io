"""Make the hero pictures. See docs/images.md.
Usage: python scripts/make-hero.py PHOTO OUT_DIR FONT.ttf (needs numpy, Pillow and the hideinhue engine)."""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from hideinhue import Payload, embed, extract
src,out,font=sys.argv[1:4]
cover=np.asarray(Image.open(src).convert("RGB")).copy()
msg="Hi, I'm Abhay. I'm available for full-time roles and freelance work. Say hello: abhayrajput11104@gmail.com\n"
text=msg*(66000//len(msg))
st=embed(cover,Payload.from_text(text),"hire-abhay","lsbm")
Image.fromarray(st).save(out+"/hidden-message.png",optimize=True)
back=extract(np.asarray(Image.open(out+"/hidden-message.png")),"hire-abhay")
back=back[0] if isinstance(back,tuple) else back
assert back.text==text; print("round trip ok",len(text))
d=st.astype(int)-cover.astype(int); up=(d>0).any(2); dn=(d<0).any(2)
print("changed",(up|dn).mean(),"max",abs(d).max(),"psnr",10*np.log10(255**2/(d**2).mean()))
W,Hh=1800,1200
big=lambda a:np.repeat(np.repeat(a,2,0),2,1)
u,n=big(up),big(dn)
m=Image.new("L",(W,Hh)); dr=ImageDraw.Draw(m); f=ImageFont.truetype(font,176)
dr.multiline_text((W/2,Hh/2),"I’m available for\nfull-time and\nfreelance work.",font=f,anchor="mm",align="center",spacing=36,fill=255)
k=np.asarray(m)[...,None]/255
o=big(cover)*0.10; o[u]=(92,66,24); o[n]=(34,52,104)
hi=np.full((Hh,W,3),(214,206,190),float); hi[u]=(255,205,104); hi[n]=(170,198,255)
o=o*(1-k)+hi*k
Image.fromarray(o.clip(0,255).astype(np.uint8)).resize((1200,800),Image.LANCZOS).save(out+"/hero-hidden.webp",quality=62,method=6)
Image.fromarray(st).resize((1200,800),Image.LANCZOS).save(out+"/hero-photo.webp",quality=84,method=6)
