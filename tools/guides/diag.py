"""SVG diagram toolkit for the IST guides: chain (boxes + arrows), layers, hub, split, tree. Every helper returns a <figure class="fig"> via gl.fig."""
import html as _h
import gl
INK="#111827"; MUT="#4B5563"; LINE="#94A3B8"
COL={"blue":("#E8F1FB","#2563EB"),"green":("#E7F6EC","#15803D"),"amber":("#FEF3DC","#B45309"),"red":("#FDE8E8","#B91C1C"),"purple":("#F0E9FB","#6D28D9"),"gray":("#F1F5F9","#475569"),"teal":("#E0F5F4","#0F766E")}
def _e(s): return _h.escape(str(s))
def _t(x,y,s,size=13,w=500,fill=INK,anchor="middle",fam="Manrope, Helvetica, Arial, sans-serif"):
    lines=str(s).split("\n"); out=[]
    for i,l in enumerate(lines):
        out.append('<text x="%s" y="%s" font-family="%s" font-size="%s" font-weight="%s" fill="%s" text-anchor="%s">%s</text>'%(x,y+i*(size+3)-(len(lines)-1)*(size+3)/2,fam,size,w,fill,anchor,_e(l)))
    return "".join(out)
def _box(x,y,w,h,title,sub=None,c="blue",ts=13):
    f,s=COL[c]; o='<rect x="%s" y="%s" width="%s" height="%s" rx="8" fill="%s" stroke="%s" stroke-width="1.6"/>'%(x,y,w,h,f,s)
    if sub:
        import textwrap
        sz=ts-2.6; ls=textwrap.wrap(sub,max(8,int((w-14)/(sz*0.56)))); o+=_t(x+w/2,y+h/2-(len(ls)*(sz+3))/2-1,title,ts,800,s)+_t(x+w/2,y+h/2+ts/2+2+(len(ls)-1)*(sz+3)/2-(len(ls)*(sz+3))/2+ (len(ls)*(sz+3))/2,"\n".join(ls),sz,500,MUT)
    else: o+=_t(x+w/2,y+h/2+ts/3,title,ts,800,s)
    return o
DEFS='<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#64748B"/></marker></defs>'
def _arrow(x1,y1,x2,y2,label=None,dash=False):
    o='<line x1="%s" y1="%s" x2="%s" y2="%s" stroke="#64748B" stroke-width="2" marker-end="url(#ar)"%s/>'%(x1,y1,x2,y2,' stroke-dasharray="5 4"' if dash else "")
    if label: o+=_t((x1+x2)/2,(y1+y2)/2-7,label,10.5,700,MUT)
    return o
def _svg(w,h,body): return '<svg viewBox="0 0 %s %s" xmlns="http://www.w3.org/2000/svg" role="img">%s%s</svg>'%(w,h,DEFS,body)
def chain(steps,caption,labels=None,colors=None,notes=None,per_row=None):
    """steps=[(title,sub)]; arrows between; labels=[text on arrow i]; notes=[small text under box i]; wraps in rows of per_row."""
    n=len(steps); per=per_row or n; rows=(n+per-1)//per; W=780; bw=min(150,(W-40-(per-1)*38)/per); gap=(W-40-per*bw)/max(per-1,1) if per>1 else 0
    bh=74; rh=bh+(34 if notes else 0)+34; body=""
    for i,(t,s) in enumerate(steps):
        r,c=divmod(i,per); x=20+c*(bw+gap); y=14+r*rh; col=(colors[i] if colors else ["blue","green","amber","purple","teal","red"][i%6])
        body+=_box(x,y,bw,bh,t,s,col)
        if notes and notes[i]: body+=_t(x+bw/2,y+bh+16,notes[i],10.5,600,MUT)
        if c<per-1 and i<n-1: body+=_arrow(x+bw+3,y+bh/2,x+bw+gap-3,y+bh/2,(labels[i] if labels else None))
        if c==per-1 and i<n-1:   # wrap arrow
            ny=14+(r+1)*rh+bh/2; body+='<path d="M%s %s V%s H%s V%s" fill="none" stroke="#64748B" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#ar)"/>'%(x+bw/2,y+bh+(34 if notes else 8),y+bh+(34 if notes else 8)+10,20+bw/2,ny-bh/2-3) if False else ""
    return gl.fig(_svg(W,14+rows*rh,body),caption)
def layers(items,caption,top_label=None,bottom_label=None):
    """items top to bottom: (title,sub,color). Stack with up/down arrows on the right."""
    n=len(items); W=780; bh=54; g=10; H=n*(bh+g)+10; body=""
    for i,(t,s,c) in enumerate(items):
        y=6+i*(bh+g); body+=_box(120,y,560,bh,t,s,c,14)
    if top_label: body+=_t(60,22,top_label,11,800,MUT)
    if bottom_label: body+=_t(60,H-14,bottom_label,11,800,MUT)
    body+='<line x1="730" y1="%s" x2="730" y2="%s" stroke="#64748B" stroke-width="2" marker-end="url(#ar)" marker-start="url(#ar)"/>'%(16,H-16)
    body+=_t(755,H/2,"asks / answers",10.5,700,MUT,fam="Manrope").replace('text-anchor="middle"','text-anchor="middle" transform="rotate(90 755 %s)"'%(H/2))
    return gl.fig(_svg(W,H,body),caption)
def hub(center,spokes,caption,c="blue"):
    """center=(title,sub); spokes=[(title,sub,color)] placed around."""
    import math
    W=780; H=470; cx,cy=W/2,H/2; n=len(spokes); body=""; R=(190,150)
    for i,(t,s,col) in enumerate(spokes):
        a=-math.pi/2+2*math.pi*i/n; x=cx+R[0]*math.cos(a)*1.2; y=cy+R[1]*math.sin(a)*1.3
        body+=_arrow(cx+(x-cx)*.30,cy+(y-cy)*.34,cx+(x-cx)*.70,cy+(y-cy)*.62)
    for i,(t,s,col) in enumerate(spokes):
        a=-math.pi/2+2*math.pi*i/n; x=cx+R[0]*math.cos(a)*1.2; y=cy+R[1]*math.sin(a)*1.3
        body+=_box(x-90,y-32,180,64,t,s,col,12.5)
    body+=_box(cx-90,cy-38,180,76,center[0],center[1],c,15)
    return gl.fig(_svg(W,H,body),caption)
def split(left,right,caption,mid=None):
    """left/right=(heading,[lines],color); optional mid label between."""
    W=780; H=60+max(len(left[1]),len(right[1]))*30; body=""
    for k,(hd,ls,c) in enumerate((left,right)):
        x=15+k*385; f,s=COL[c]; body+='<rect x="%s" y="8" width="365" height="%s" rx="10" fill="%s" stroke="%s" stroke-width="1.6"/>'%(x,H-16,f,s)+_t(x+182,36,hd,15,800,s)
        for i,l in enumerate(ls): body+=_t(x+24,66+i*30,"•  "+l,12.5,500,INK,"start")
    if mid: body+=_t(390,H/2,mid,12,800,MUT)
    return gl.fig(_svg(W,H,body),caption)
def tree(nodes,caption):
    """nodes=[(depth,label,color)] in display order; drawn as an indented folder tree with connector lines."""
    W=780; rh=34; H=len(nodes)*rh+12; body=""; last={}
    for i,(d,l,c) in enumerate(nodes):
        x=30+d*46; y=14+i*rh; f,s=COL[c]
        if d>0:
            py=None
            for j in range(i-1,-1,-1):
                if nodes[j][0]==d-1: py=14+j*rh+13; break
            body+='<path d="M%s %s V%s H%s" fill="none" stroke="#94A3B8" stroke-width="1.6"/>'%(x-23,py+10,y+13,x-3)
        body+='<rect x="%s" y="%s" width="%s" height="26" rx="6" fill="%s" stroke="%s" stroke-width="1.4"/>'%(x,y,26+len(l)*8.2,f,s)+_t(x+13+len(l)*4.1,y+17.5,l,12.5,700,s)
    return gl.fig(_svg(W,H,body),caption)
