"""Reconstruye los recursos de distribución sin conversores externos. Solo para desarrollo."""
import hashlib, json, struct, time
from pathlib import Path
from urllib.request import urlopen, Request
from urllib.parse import urlparse, unquote
from concurrent.futures import ThreadPoolExecutor

models="dining_chair_02 modern_arm_chair_01 mid_century_lounge_chair modern_coffee_table_01 potted_plant_04 throw_pillows_01 wine_bottles_01 wicker_basket_02 gaming_console wooden_cutting_board ceramic_vase_03 vintage_video_camera wooden_bowl_01 food_apple_01 lemon desk_lamp_arm_01 side_table_01 metal_tool_chest".split()
textures="smoked_walnut_veneer slate_floor rough_linen rubber_tiles leather_white".split()
cache=Path('tests/cc0')
dest=Path('public/collection')
cache.mkdir(exist_ok=True)
dest.mkdir(exist_ok=True)
def get(url,path,checksum=None):
    if path.exists():
        data=path.read_bytes()
        if not checksum or hashlib.md5(data).hexdigest()==checksum:return data
    assert url.startswith(('https://api.polyhaven.com/','https://dl.polyhaven.org/file/ph-assets/','https://dl.polyhaven.com/file/ph-assets/'))
    for i in range(3):
        try:
            request=Request(url,headers={'User-Agent':'VillaSitges/1.0 (personal architectural visualization)'})
            with urlopen(request,timeout=22) as response:data=response.read()
            if checksum and hashlib.md5(data).hexdigest()!=checksum:raise IOError('checksum '+url)
            path.write_bytes(data)
            return data
        except Exception:
            if i==2:raise
            time.sleep(i+1)
def without_private_metadata(data):
    """Retira bloques EXIF, XMP o IPTC con rutas sin tocar los datos JPEG."""
    offset=2
    while data[offset:offset+1]==b'\xff' and data[offset+1] not in (0xDA,0xD9):
        end=offset+2+int.from_bytes(data[offset+2:offset+4],'big')
        if end<=offset+2 or end>len(data):raise ValueError('JPEG')
        segment=data[offset:end]
        if segment[1] in (0xE1,0xED) and b'Users' in segment:
            data=data[:offset]+data[end:]
        else:offset=end
    return data

def fetch(id):
    info=json.loads(get('https://api.polyhaven.com/files/'+id,cache/(id+'.json')))
    def load(meta):return get(meta['url'],cache/meta['md5'],meta['md5'])
    if id in textures:
        for name,sz in [('Diffuse','2k'),('nor_gl','1k'),('Rough','1k')]:
            meta=info[name][sz]['jpg']
            (dest/(id+'_'+name+'.jpg')).write_bytes(without_private_metadata(load(meta)))
        print(id,'PBR',flush=True)
        return
    meta=info['gltf']['1k']['gltf']
    doc=json.loads(load(meta))
    inc={unquote(k).lstrip('./'):v for k,v in meta['include'].items()}
    assert len(doc['buffers'])==1 and doc['asset']['version']=='2.0'
    buf=bytearray(load(inc[unquote(doc['buffers'][0]['uri']).lstrip('./')]))
    def pad():buf.extend(bytes((-len(buf))%4))
    for image in doc.get('images',[]):
        file=unquote(image.pop('uri')).lstrip('./')
        block=load(inc[file])
        pad()
        image.update(bufferView=len(doc['bufferViews']),mimeType='image/png' if block[:4]==b'\x89PNG' else 'image/jpeg')
        doc['bufferViews'].append(dict(buffer=0,byteOffset=len(buf),byteLength=len(block)))
        buf.extend(block)
    doc['buffers']=[dict(byteLength=len(buf))]
    pad()
    js=json.dumps(doc,separators=(',',':')).encode('utf-8')
    js+=b' '*((-len(js))%4)
    header=struct.pack('<4sIII4s',b'glTF',2,28+len(buf)+len(js),len(js),b'JSON')
    (dest/(id+'.glb')).write_bytes(header+js+struct.pack('<I4s',len(buf),b'BIN\0')+buf)
    print(id,len(buf)//1024,'KB',len(doc['meshes']),'meshes',flush=True)
def safe(id):
    try:fetch(id)
    except Exception as ex:
        print(id,repr(ex),flush=True);return id
if __name__=='__main__':
    with ThreadPoolExecutor(max_workers=4) as pool:
        failures=list(filter(None,pool.map(safe,models+textures)))
    if failures:raise SystemExit('Fallos '+str(failures))
