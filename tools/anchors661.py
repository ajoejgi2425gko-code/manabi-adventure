"""Validate manually measured anchors; never infer hidden anatomy or approve art."""
import json, hashlib, math, sys
from pathlib import Path
from art660 import inspect
POINTS='crown chin cheek_l cheek_r pupil_l pupil_r eye_inner_l eye_inner_r eye_outer_l eye_outer_r brow_l brow_r nose mouth ear_l ear_r neck_l neck_r shoulder_l shoulder_r elbow_l elbow_r wrist_l wrist_r finger_l finger_r chest_l chest_r waist_l waist_r pelvis crotch knee_l knee_r ankle_l ankle_r heel_l heel_r toe_l toe_r sole_l sole_r collar cuff_l cuff_r hem_l hem_r shoe_open_l shoe_open_r fringe_l fringe_r hair_back_l hair_back_r'.split()
PAIRS={'face_width':('cheek_l','cheek_r'),'face_height':('crown','chin'),'pupil_distance':('pupil_l','pupil_r'),'shoulder_width':('shoulder_l','shoulder_r'),'chest_width':('chest_l','chest_r'),'waist_width':('waist_l','waist_r'),'torso':('chin','pelvis'),'upper_arm_l':('shoulder_l','elbow_l'),'forearm_l':('elbow_l','wrist_l'),'upper_arm_r':('shoulder_r','elbow_r'),'forearm_r':('elbow_r','wrist_r'),'thigh_l':('pelvis','knee_l'),'thigh_r':('pelvis','knee_r'),'shin_l':('knee_l','ankle_l'),'shin_r':('knee_r','ankle_r'),'foot_l':('heel_l','toe_l'),'foot_r':('heel_r','toe_r')}
def validate(path, record, baseline=None):
 errors=list(inspect(path)['errors']); pts=record.get('points',{}); valid={}
 if record.get('sha256')!=hashlib.sha256(Path(path).read_bytes()).hexdigest(): errors.append('image hash mismatch')
 for k in POINTS:
  p=pts.get(k,{})
  if not isinstance(p,dict) or p.get('status')!='measured' or any(type(p.get(a)) is not int or not 0<=p[a]<lim for a,lim in [('x',1024),('y',1536)]): errors.append('unconfirmed '+k);continue
  valid[k]=(p['x'],p['y'])
 for k in ('sole_l','sole_r'):
  if k in valid and valid[k][1]!=1456: errors.append(k+' y mismatch')
 if 'pelvis' in valid and valid['pelvis'][0]!=512: errors.append('pelvis center mismatch')
 if baseline:
  for k,v in valid.items():
   b=baseline.get('points',{}).get(k,{})
   if b.get('status')!='measured' or type(b.get('x')) is not int or type(b.get('y')) is not int: errors.append('baseline missing '+k)
   elif math.dist(v,(b['x'],b['y']))>2: errors.append('anchor drift '+k)
 dims={k:round(math.dist(valid[a],valid[b]),2) for k,(a,b) in PAIRS.items() if a in valid and b in valid}
 if 'crown' in valid and 'sole_l' in valid: dims['height']=valid['sole_l'][1]-valid['crown'][1]
 return {'errors':errors,'dimensions':dims,'geometry_pass':not errors,'adopted':False}
if __name__=='__main__':
 r=validate(sys.argv[1],json.load(open(sys.argv[2])),json.load(open(sys.argv[3])) if len(sys.argv)>3 else None);print(json.dumps(r,indent=2));sys.exit(bool(r['errors']))
