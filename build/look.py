# snabb mjukvarurendering för att se vad som byggs
import numpy as np,cv2,trimesh
def shot(meshes,out,views=((0,0),(90,0),(180,0)),size=(420,900),box=None):
    A=[]
    P=np.vstack([m[0] for m in meshes]);lo,hi=box if box else (P.min(0),P.max(0));c=(np.array(lo)+hi)/2;ext=np.array(hi)-lo;w,h=size
    for yaw,pit in views:
        a=np.radians(yaw);R=np.array([[np.cos(a),0,-np.sin(a)],[0,1,0],[np.sin(a),0,np.cos(a)]])
        sc=min(h*.96/ext[1],w*.96/max(ext[0],ext[2] if yaw%180 else 0));img=np.full((h,w,3),235,np.uint8);col=np.zeros((0,3));tris=[];cols=[]
        for V,F,c0 in meshes:
            Q=(V-c)@R.T;t=Q[F];n=np.cross(t[:,1]-t[:,0],t[:,2]-t[:,0]);n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-12
            l=np.clip(np.abs(n@np.array([.35,.45,.82])),0,1)*.85+.15;tris.append(t);cols.append(l[:,None]*np.array(c0)[None])
        t=np.vstack(tris);cc=np.vstack(cols);o=np.argsort(t[:,:,2].mean(1))
        p=np.stack([t[:,:,0]*sc+w/2,h/2-t[:,:,1]*sc],-1);pi=(p*16).astype(np.int32)
        for i in o:cv2.fillConvexPoly(img,pi[i],tuple(float(x) for x in cc[i][::-1]),cv2.LINE_AA,4)
        A.append(img)
    cv2.imwrite(out,np.hstack(A))
