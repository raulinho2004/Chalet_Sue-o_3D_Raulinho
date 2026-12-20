import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DRACOLoader} from 'three/addons/loaders/DRACOLoader.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {additions} from './collection-layout.js'
import {doors,planeAt} from './site.js'
const replacements={
 "bespoke_guest_bed": "guest_double_bed_berto",
 "bespoke_master_bed": "master_king_bed",
 "bespoke_wc_duravit": "bath_wall_hung_toilet",
 "bk_bathtub_designer": "spa_white_bathtub",
 "bespoke_laundry_hamper": "laundry_hamper",
 "bespoke_towel_stack": "bath_folded_towels",
 "bk_bench_marina": "foyer_entry_bench",
 "bespoke_studio_softbox": "av_studio_softbox",
 "bk_edrums": "music_drum_kit_tama",
 "bespoke_midi_synth": "music_midi_keyboard",
 "bespoke_garage_cabinet": "garage_tool_cabinet",
 "bk_stool_tauari": "kitchen_counter_stool",
 "bk_stool_bar": "club_bar_stool",
 "bespoke_espresso_machine": "kitchen_espresso_machine",
 "bespoke_marble_fruit_bowl": "kitchen_fruit_bowl",
 "bespoke_minotti_sofa_l": "living_sofa_l_berto",
 "bk_lamp_tubular": "living_arc_floor_lamp",
 "bespoke_dj_deck": "club_dj_controller",
 "bk_sofa_vip_led": "club_luxury_sofa_black",
 "bk_table_glass_modern": "club_marble_coffee_table",
 "bespoke_gym_treadmill": "gym_treadmill",
 "bespoke_gym_bike": "gym_spin_bike",
 "bespoke_gym_dumbbells": "gym_dumbbell_rack",
 "kh_sneaker": "closet_neutral_sneakers",
 "bespoke_kettal_lounger": "ext_sun_lounger",
 "bespoke_terrace_sofa_l": "ext_outdoor_sofa",
 "bk_sofa_cotton": "ext_outdoor_sofa",
 "bespoke_gaming_chair": "gaming_chair_pro"
}
// Catálogo Next-Gen Villa Sitges: >100 modelos GLB locales (CC0/permisivos + esculpidos a medida)
// con descompresión Draco local, orientación normalizada, paleta de lujo contemporáneo italiano
// y niveles de detalle ('hero' | 'mid' | 'prop') para escalar desde PCs modestos hasta RTX 3090.
const PI=Math.PI, left=-PI/2, right=PI/2

// Normalizaciones previas al cálculo de caja (para modelos exportados tumbados o en packs multi-planta)
const PRE_ROT={
 club_billiard_cue:[0,0,right],music_electric_guitar_fender:[-.92841,1.05859,.99275],music_electric_guitar_lespaul:[0,0,right],
 gaming_curved_monitor:[0,left,0],gaming_nanoleaf_panels:[0,left,0],
 av_cinema_camera_red8k:[0,2.485,0],av_ring_light:[0,1.98,0],av_ergonomic_chair:[0,left,0],
 living_smart_tv_oled:[right,0,0],living_abstract_wall_art:[0,left,0],kitchen_built_in_oven:[0,left,0],
 bath_modern_faucet:[0,left,0],foyer_round_mirror:[0,left,0],arch_smoke_detector:[right,0,0],
 av_camera_lens:[0,0,right],av_studio_softbox:[0,left,0],dining_chair_modern:[0,.629,0],
 bk_gaming_art:[PI/2,0,0],
 bk_mirror_organic:[PI/2,0,0],
 bk_chandelier_sputnik:[PI,0,0],
}
const FIRST_CHILD=new Set(['ph_pachira','ph_anthurium','ph_calathea','ph_fern','ph_shrub_01','ph_shrub_02','ph_succulent','ph_bananas'])

// Formato: [id, floor, x, y, z, rotY, scaleOrDims, tier?, opts?]
// Cada cota Y indica el apoyo exacto (min.y) medido en metros desde la calle.
const retained=[
 ['bk_sonos_arc','f0',24.22,1.34,16.00,left,[1.20,.088,.12],'mid'],
 ['bk_sonos_sub','f0',24.1,.36,12.87,left,[.30,.365,.245],'mid'],
 ['ph_potted_plant_01','f0',23.51,.36,13.04,.4,[.62,1.32,.62],'mid'],
 ['bk_sculpture_bronze','f0',22.42,1.396,19.46,PI,1.05,'prop'],
 ['ph_bronze_whale','f0',23.75,1.396,19.46,PI*.8,.28,'prop'],
 ['ph_ceramic_vase_01','f0',22.52,.893,19.46,0,.72,'prop'],
 ['ph_book_set','f0',23.08,1.886,19.46,PI,.68,'prop'],
 ['kh_vase_flowers','f0',14.85,1.151,15.52,0,1.25,'prop'],
 ['wooden_cutting_board','f0',11.046,1.31,17.14,.28,1.08,'prop'],
 ['lemon','f0',11.11,1.355,17.13,1.2,.87,'prop'],
 ['ph_avocado','f0',10.94,1.355,17.18,.4,.85,'prop'],
 ['ph_croissant','f0',11.04,1.355,17.02,-.5,.95,'prop'],
 ['bk_wine_deloach','f0',10.85,1.31,14.52,.2,1.0,'prop'],
 ['bk_glasses_pack','f0',11.30,1.31,14.62,left,.82,'prop'],
 ['ceramic_vase_03','f0',10.396,1.165,24.18,-.07,1.04,'prop'],
 ['bk_lamp_cylinder','f0',10.40,1.165,23.95,0,.62,'mid'],
 ['bk_trinket_box','f0',10.40,1.165,24.58,.15,1.0,'prop'],
 ['kh_sunglasses','f0',10.42,1.165,24.78,.45,1.0,'prop'],
 ['ph_potted_plant_02','f0',10.58,.36,25.88,.5,[.62,.86,.62],'mid'],
 ['potted_plant_04','f0',3.391,1.275,15.446,.44,.90,'prop'],
 ['ph_ceramic_vase_02','f0',4.76,1.275,15.48,-.1,.85,'prop'],
 ['bk_bugatti_chiron','f0',4.52,.36,23.22,0,[2.04,1.20,4.45],'hero'],
 ['bk_ferrari_12cilindri','f0',7.82,.36,23.22,0,[2.04,1.28,4.55],'hero'],
 ['bk_wine_deloach','ext',8.22,1.25,10.10,-.3,1.0,'prop'],
 ['bk_wine_set','ext',15.48,1.125,10.08,.4,1.0,'prop'],
 ['bk_table_imperial_black','ext',4.30,.05,4.15,0,[.42,.42,.42],'mid'],
 ['bk_table_imperial_black','ext',4.30,.05,5.85,0,[.42,.42,.42],'mid'],
 ['bk_martini_glass','ext',4.32,.47,4.16,0,1.0,'prop'],
 ['bk_chandon','ext',4.30,.47,5.85,.3,1.0,'prop'],
 ['ph_pachira','ext',25.40,.00,3.20,.4,[1.15,1.75,1.15],'mid'],
 ['ph_shrub_01','ext',1.20,.00,4.50,.5,[1.2,0.55,1.2],'mid'],
 ['ph_shrub_02','ext',27.20,.00,6.20,1.1,[1.4,0.95,1.4],'mid'],
 ['ph_fern','ext',25.80,.00,8.48,.3,[1.1,0.55,1.1],'mid'],
 ['ph_anthurium','ext',10.35,.00,29.10,.2,[.75,.65,.75],'mid'],
 ['ph_anthurium','ext',14.45,.00,29.10,1.8,[.75,.65,.75],'mid'],
 ['bk_poker_chips','f-1',9.05,-2.56,17.24,.2,1.15,'prop'],
 ['bk_whiskey_glass','f-1',9.68,-2.56,17.20,0,1.05,'prop'],
 ['bk_dom_perignon','f-1',9.45,-2.56,17.16,.5,1.0,'prop'],
 ['bk_armchair_soave','f-1',12.20,-3.00,14.00,0,[.76,.78,.72],'hero'],
 ['bk_armchair_soave','f-1',12.20,-3.00,16.00,PI,[.76,.78,.72],'hero'],
 ['bk_arcade_cabinet','f-1',6.50,-3.00,19.24,PI,[.80,1.72,.70],'hero'],
 ['ph_dartboard','f-1',12.30,-1.56,10.80,0,1.25,'mid'],
 ['bk_lamp_corner_rgb','f-1',2.85,-3.00,11.10,PI*.25,1.0,'mid'],
 ['bk_lamp_corner_rgb','f-1',12.78,-3.00,11.13,-PI*.75,1.0,'mid'],
 ['bk_dom_perignon','f-1',3.55,-1.88,16.62,.3,1.0,'prop'],
 ['bk_chandon','f-1',3.72,-1.88,16.65,-.4,1.0,'prop'],
 ['bk_whiskey_glass','f-1',4.72,-1.88,16.48,.1,1.05,'prop'],
 ['bk_glasses_pack','f-1',5.42,-1.88,18.17,left,.82,'prop'],
 ['ceramic_vase_03','f-1',5.429,-1.88,18.742,right,.86,'prop'],
 ['bk_sonos_arc','f-1',18.20,-2.05,16.82,PI,[1.15,.085,.11],'mid'],
 ['ph_fern','f-1',27.85,-2.76,12.10,1.2,[.95,.48,.95],'mid'],
 ['bk_sofa_wade','f1',5.60,3.86,18.86,PI,[2.96,.72,.96],'hero'],
 ['bk_table_noguchi','f1',5.55,3.86,17.35,0,[1.48,.39,.72],'hero'],
 ['bk_lamp_corner_warm','f1',2.85,3.86,19.35,PI*.25,1.0,'mid'],
 ['bk_open_book','f1',5.55,4.25,17.38,-.2,.85,'prop'],
 ['bk_whiskey_glass','f1',5.96,4.25,17.42,.1,1.0,'prop'],
 ['ph_potted_plant_02','f1',3.12,3.86,18.85,.4,[.62,.84,.62],'mid'],
 ['bk_sofa_wade','f1',6.30,3.86,25.82,PI,[2.55,.72,.90],'hero'],
 ['bk_table_flatiron','f1',6.30,3.86,24.825,right,[.64,.39,1.40],'hero'],
 ['bk_keyboard_mouse','f1',9.73,4.615,22.80,left,.92,'prop'],
 ['bk_speaker_canton','f1',10.02,4.615,21.78,left+.22,[.20,.32,.24],'mid'],
 ['bk_speaker_canton','f1',10.02,4.615,23.82,left-.22,[.20,.32,.24],'mid'],
 ['bk_coffee_set','f1',6.58,4.25,24.80,-.2,.95,'prop'],
 ['bk_lamp_corner_rgb','f1',10.45,3.86,11.95,PI*.25,1.0,'mid'],
 ['bk_armchair_calin','f1',23.588,3.86,12.473,-.84,[.78,.84,.80],'hero'],
 ['bk_table_toco','f1',24.415,3.86,12.53,-.12,[.54,.50,.54],'hero'],
 ['potted_plant_04','f1',24.415,4.36,12.53,-.25,1.0,'prop'],
 ['bk_chair_office','f1',22.30,3.86,18.23,0,[.66,1.12,.68],'hero'],
 ['bk_laptop','f1',22.92,4.615,18.84,PI+.32,1.0,'prop'],
 ['bk_keyboard_mouse','f1',22.30,4.615,18.761,PI,.90,'prop'],
 ['bk_alarm_clock','f1',19.50,4.39,12.30,right,1.0,'prop'],
 ['bk_lamp_geometric','f1',19.50,4.39,15.39,0,.76,'mid'],
 ['bk_chair_360','f1',24.55,3.86,16.40,-PI*.7,[.76,.68,.68],'hero'],
 ['kh_plant_pot','f1',25.35,3.86,12.25,.5,[.58,.78,.58],'mid'],
 ['bk_armchair_soave_arms','f1',19.72,3.85,9.62,PI-.42,[.88,.76,.74],'hero'],
 ['bk_armchair_soave_arms','f1',21.98,3.85,9.62,PI+.42,[.88,.76,.74],'hero'],
 ['bk_chair_ch29','f1',11.80,3.85,10.00,right,[.52,.80,.48],'hero'],
 ['bk_chair_ch29','f1',13.40,3.85,10.00,left,[.52,.80,.48],'hero'],
 ['ph_coffee_table_round','f1',20.85,3.85,9.73,0,[.76,.444,.76],'mid'],
 ['bk_console_lugo','f1',11.12,3.86,21.50,right,[1.35,.78,.38],'hero'],
 ['bk_mirror_organic','f1',10.93,5.08,21.50,right,[1.08,.70,.03],'mid'],
 ['bk_sculpture_couple_book','f1',11.12,4.64,21.50,right,.82,'prop'],
 ['ph_ceramic_vase_01','f1',11.12,4.64,21.02,0,.78,'prop'],
 ['bk_pouf_boucle','f2',11.25,7.11,16.15,PI,[1.58,.44,.48],'hero'],
 ['bk_table_round_walnut','f2',13.30,7.11,13.28,0,[.64,.593,.64],'hero'],
 ['bk_sonos_arc','f2',11.25,7.81,12.11,0,[1.20,.088,.12],'mid'],
 ['bk_vase_marble','f2',10.20,7.81,12.18,.3,1.05,'prop'],
 ['ph_potted_plant_01','f2',14.12,7.11,12.62,.5,[.58,1.25,.58],'mid'],
 ['ph_calathea','f2',4.20,7.11,15.10,.6,[.64,.48,.64],'mid'],
 ['bk_watch_rolex','f2',6.42,8.03,22.00,0,1.0,'prop'],
 ['bk_watch_tissot','f2',6.77,8.03,22.00,.2,1.25,'prop'],
 ['kh_watch_chrono','f2',7.12,8.03,22.00,0,[.055,.075,.075],'prop'],
 ['bk_watch_rolex','f2',7.47,8.03,22.00,.1,1.0,'prop'],
 ['bk_watch_tissot','f2',7.82,8.03,22.00,-.2,1.25,'prop'],
 ['kh_watch_chrono','f2',8.17,8.03,22.00,.1,[.055,.075,.075],'prop'],
 ['kh_sunglasses','f2',6.60,8.03,22.40,.15,1.0,'prop'],
 ['kh_sunglasses','f2',7.30,8.03,22.40,-.1,1.0,'prop'],
 ['bk_trinket_box','f2',7.95,8.03,22.40,.08,1.0,'prop'],
 ['bk_open_book','f2',11.56,7.90,22.48,right,.78,'prop'],
 ['ph_potted_plant_02','f2',25.20,7.10,13.45,.8,[.64,.88,.64],'mid'],
 ...[-.95,0,.95].flatMap(cx=>[
   ['bk_chair_teo','ext',14.6+cx,.35,9.15,0,[.48,.82,.50],'hero'],
   ['bk_chair_teo','ext',14.6+cx,.35,11.05,PI,[.48,.82,.50],'hero']
 ]),
 ['bk_table_outdoor_modern','f2',22.9,7.1,17.72,0,[1.05,.38,.58],'mid'],
 ['bk_armchair_soave_arms','f2',22.9,7.1,18.77,PI,[.94,.76,.82],'mid'],
 ['bk_open_book','f0',21.51,.755,16.51,.11,[.32,.035,.231],'prop'],
 ['ph_potted_plant_01','ext',2.10,.00,9.80,.6,[1.35,2.2,1.35],'mid'],
]

// Sólidos colisionables (registrados en e.solids para el modo paseo en primera persona)
const solid=new Set([
 'club_pool_table',
 'club_ping_pong_table',
 'club_foosball_table',
 'club_pinball_01',
 'club_pinball_02',
 'club_marble_coffee_table',
 'club_pa_speaker',
 'club_luxury_sofa_black',
 'club_bar_stool',
 'gym_squat_rack',
 'gym_treadmill',
 'gym_spin_bike',
 'gym_cable_machine',
 'gym_weight_bench',
 'gym_dumbbell_rack',
 'gym_punching_bag',
 'gym_water_dispenser',
 'music_drum_kit_tama',
 'patio_modular_bench',
 'patio_potted_tree',
 'spa_bathroom_vanity',
 'bath_wall_hung_toilet',
 'spa_white_bathtub',
 'tech_sand_filter_tank',
 'tech_water_pump',
 'kitchen_counter_stool',
 'foyer_console_table',
 'foyer_entry_bench',
 'foyer_coat_stand',
 'living_tower_speaker_51',
 'dining_chair_modern',
 'dining_marble_table',
 'living_round_coffee_table',
 'living_modern_coffee_table',
 'living_sofa_l_berto',
 'garage_tool_cabinet',
 'storage_steel_shelves',
 'laundry_ironing_board',
 'av_director_chair',
 'av_studio_softbox',
 'av_ergonomic_chair',
 'gaming_chair_pro',
 'gaming_bean_bag_pouf',
 'guest_double_bed_berto',
 'guest_modern_desk',
 'guest_modern_cabinet',
 'master_king_bed',
 'bedroom_nightstand',
 'bedroom_reading_armchair',
 'bedroom_tv_console',
 'dressing_drawer_cabinet',
 'dressing_modern_ottoman',
 'ext_bbq_grill',
 'ext_outdoor_dining_table',
 'ext_sun_lounger',
 'ext_fire_pit_table',
 'ext_patio_heater',
 'ext_drying_rack',
 'ext_outdoor_sofa',
 'bk_sofa_wade','bk_sofa_vip_led','bk_sofa_cotton','bk_sofa_leather_cream',
 'bk_armchair_calin','bk_armchair_soave_arms','bk_armchair_soave','bk_chair_teo','bk_chair_ch29',
 'bk_chair_360','bk_chair_office','bk_stool_tauari','bk_stool_bar','bk_pouf_boucle','bk_bench_marina',
 'bk_table_noguchi','bk_table_flatiron','bk_table_round_walnut','bk_table_toco',
 'bk_table_glass_modern','bk_table_outdoor_modern','bk_table_imperial_black','bk_console_lugo',
 'bk_bathtub_designer','bk_bugatti_chiron','bk_ferrari_12cilindri','bk_arcade_cabinet','bk_edrums'
])

// Modelos con luminarias conectables al sistema domótico por estancia
const LUMINOUS=new Set([
 'club_neon_bar_sign','club_dj_controller','gaming_nanoleaf_panels','gaming_pc_rgb_tower','bedroom_bedside_lamp','dining_linear_chandelier','arch_recessed_spotlight','foyer_modern_ceiling_lamp','bk_lamp_corner_rgb',
 'bk_lamp_corner_warm','bk_lamp_geometric','bk_lamp_cylinder','bk_lamp_tubular',
 'bk_sconce_modern','bk_chandelier_sputnik','kh_lamp_iridescent'
])

const draco=new DRACOLoader()
draco.setDecoderPath('./draco/')
const source=new GLTFLoader()
source.setDRACOLoader(draco)
const keyOf=(id)=>'./collection/'+id+'.glb'

function tuneMaterial(id,mat){
 if(!mat)return
 for(const t of [mat.map,mat.normalMap,mat.roughnessMap,mat.metalnessMap,mat.aoMap])if(t)t.anisotropy=4
 // Transmisión costosa de pantalla completa -> vidrio fino de alto rendimiento
 if(mat.transmission>0){
   mat.transmission=0;mat.transparent=true;mat.opacity=Math.min(mat.opacity||1,.58)
   mat.depthWrite=false;mat.forceSinglePass=true;mat.roughness=Math.min(mat.roughness,.14)
 }
 const n=(mat.name||'').toLowerCase()
 if(/^(living_tower_speaker_51|living_modern_coffee_table|dining_chair_modern|foyer_coat_stand|bedroom_nightstand|garage_tool_cabinet|bk_console_lugo|dressing_drawer_cabinet|ext_outdoor_sofa)$/.test(id)){
  mat.color.multiply(new T.Color(.49,.444,.41));mat.roughness=Math.max(.31,mat.roughness)
 }
 if(id==='club_pool_table'&&/blue|cloth|felt|fabric/.test(n)){mat.map=null;mat.color.setHex(0x144b53)}
 if(id==='bath_folded_towels'||id==='bedroom_draped_curtains'){mat.map=null;mat.color.setHex(id==='bath_folded_towels'?0xdedbd4:0x938e86);mat.roughness=.91}
 if(id==='spa_rain_shower'||id==='arch_door_handle'){mat.color.setHex(0x33383d);mat.metalness=.68;mat.roughness=.32}
 if(id==='club_disco_ball'){mat.metalness=.84;mat.roughness=.16}
 if(id==='bk_armchair_soave_arms'&&n.includes('seat')){
   mat.map=null;mat.color.setHex(0xcbc2b6);mat.roughness=.90;mat.needsUpdate=true
 }
 if(id==='bk_armchair_soave'&&n.includes('seat')){
   mat.map=null;mat.color.setHex(0x282b33);mat.roughness=.86;mat.needsUpdate=true
 }
 if(id==='bk_hairdryer'){
   if(!n.includes('kabel')&&!n.includes('metal')){mat.color.setHex(0x1b1e24);mat.roughness=.34;mat.metalness=.35}
 }
 if(id==='bk_stool_tauari'&&(n.includes('wood')||n.includes('tauari')||n.includes('cube'))){
   mat.color.multiply(new T.Color(.42,.34,.28));mat.roughness=.55
 }
 if(id==='bk_chair_360'&&n.includes('leather')){
   mat.color.setHex(0xdcd6cc);mat.roughness=.68
 }
 if(id==='bk_sofa_wade'&&n.includes('wood')){
   mat.color.multiplyScalar(.55)
 }
 if(id==='bk_sofa_vip_led'){
   mat.map=null
   if(n.includes('cube')){mat.color.setHex(0x9a8f82);mat.roughness=.88}
   else{mat.color.setHex(0x242832);mat.roughness=.76}
   if(mat.emissive){mat.emissive.setHex(0x000000);mat.emissiveIntensity=0}
   mat.needsUpdate=true
 }
 if(id==='desk_lamp_arm_01'&&!n.includes('light')){
   mat.map=null;mat.color.setHex(0x252a33);mat.roughness=.38;mat.metalness=.55;mat.needsUpdate=true
 }
 if(id==='bk_gaming_art'&&n.includes('glass')){
   mat.transparent=true;mat.opacity=.12;mat.roughness=.15;mat.depthWrite=false;mat.needsUpdate=true
 }
 if(id==='bk_bench_marina'&&n.includes('oak')){
   mat.color.multiply(new T.Color(.52,.44,.38))
 }
 if(id==='bk_ferrari_12cilindri'&&mat.isMeshStandardMaterial){
   mat.envMapIntensity=1.35
   if(n==='glass'){mat.color.setHex(0x0b0f18);mat.opacity=.76;mat.roughness=.05;mat.metalness=.28;mat.envMapIntensity=1.9;mat.needsUpdate=true}
 }
 if(id==='bk_bugatti_chiron'&&mat.isMeshStandardMaterial){
   mat.envMapIntensity=1.45
   // La malla 066 contiene ambos cristales laterales. 022 y 023 son piezas de la parrilla.
   if(/plane\.(021|066)_baked/.test(n)){
     mat.map=null;mat.color.setHex(0x0b1621);mat.transparent=true
     mat.opacity=.76;mat.depthWrite=false;mat.roughness=.069;mat.metalness=.25;mat.envMapIntensity=1.45
   }
 }
}

// Texturas neutras 1×1 para unificar shaders PBR entre GLBs (evita compilar >100 programas HLSL distintos)
const mkTex=(rgba,srgb=false)=>{
 const t=new T.DataTexture(new Uint8Array(rgba),1,1)
 if(srgb)t.colorSpace=T.SRGBColorSpace
 t.needsUpdate=true
 return t
}
const WHITE_TEX=mkTex([255,255,255,255],true)
const WHITE_LIN=mkTex([255,255,255,255],false)
const FLAT_NOR=mkTex([128,128,255,255],false)

// Convierte materiales Physical complejos a Standard PBR homogéneo y normaliza canales UV / mapas neutros:
// conserva todas las texturas PBR intactas, pero colapsa ~124 programas WebGL en <25 para arranque y FPS ultra rápidos.
function toStandard(mat,geom){
 if(!mat)return mat
 const isPhys=mat.isMeshPhysicalMaterial
 const isStd=mat.isMeshStandardMaterial
 if(!isPhys&&!isStd)return mat
 const trans=mat.transmission>0
 // Si todos los mapas usan el mismo canal UV (>0), lo copiamos a uv0 para no compilar variantes UV1/UV2
 const maps=[mat.map,mat.normalMap,mat.roughnessMap,mat.metalnessMap,mat.emissiveMap].filter(Boolean)
 const chSet=new Set(maps.map(t=>t.channel||0))
 if(geom&&chSet.size===1){
   const ch=[...chSet][0]
   const src=ch===1?geom.attributes.uv1:ch===2?geom.attributes.uv2:null
   if(src){
     geom.setAttribute('uv',src)
     for(const t of maps)t.channel=0
   }
 }
 const std=isPhys?new T.MeshStandardMaterial({
   name:mat.name,
   color:mat.color?mat.color.clone():new T.Color(0xffffff),
   map:mat.map||null,
   normalMap:mat.normalMap||null,
   normalScale:mat.normalScale?mat.normalScale.clone():new T.Vector2(1,1),
   roughnessMap:mat.roughnessMap||null,
   metalnessMap:mat.metalnessMap||null,
   emissive:mat.emissive?mat.emissive.clone():new T.Color(0x000000),
   emissiveMap:mat.emissiveMap||null,
   emissiveIntensity:mat.emissiveIntensity??1,
   roughness:trans?Math.min(mat.roughness,.14):mat.roughness,
   metalness:mat.metalness,
   transparent:mat.transparent||trans,
   opacity:trans?Math.min(mat.opacity||1,.58):mat.opacity,
   alphaTest:mat.alphaTest||0,
   alphaMap:mat.alphaMap||null,
   side:mat.side,
   depthWrite:trans?false:mat.depthWrite,
   vertexColors:!!mat.vertexColors,
   envMapIntensity:mat.envMapIntensity??1
 }):mat
 if(trans)std.forceSinglePass=true
 // Eliminamos aoMap redundante en GLB (ya disponemos de GTAO en tiempo real) para reducir permutaciones de shader
 if(std.aoMap){std.aoMap=null;std.aoMapIntensity=1}
 if(isPhys)mat.dispose?.()
 return std
}

function unifyPbrVariant(id,mat){
 if(!mat||!mat.isMeshStandardMaterial)return
 // Si el material tiene al menos una textura (albedo, normal o roughness/metalness) en uv0 y no usa alphaMap/emissiveMap/vertexColors,
 // rellenamos los canales faltantes con texturas neutras 1×1 para compartir UN ÚNICO programa PBR en GPU.
 const hasAny=!!(mat.map||mat.normalMap||mat.roughnessMap||mat.metalnessMap)
 if(!hasAny||mat.emissiveMap||mat.alphaMap||mat.vertexColors)return
 const chs=[mat.map,mat.normalMap,mat.roughnessMap,mat.metalnessMap].filter(Boolean).map(t=>t.channel||0)
 if(chs.some(c=>c!==0))return
 if(!mat.map)mat.map=WHITE_TEX
 if(!mat.normalMap){mat.normalMap=FLAT_NOR;mat.normalScale.set(1,1)}
 if(!mat.roughnessMap)mat.roughnessMap=WHITE_LIN
 if(!mat.metalnessMap)mat.metalnessMap=WHITE_LIN
 mat.needsUpdate=true
}

// Fusiona submallas estáticas que comparten material dentro de cada GLB para reducir draw calls (p.ej. Ferrari 134 -> ~18, Rolex 67 -> ~5)
function mergeByMaterial(wrapper){
 wrapper.updateMatrixWorld(true)
 const inv=wrapper.matrixWorld.clone().invert()
 const bins=new Map(),meshes=[]
 wrapper.traverse(o=>{
   if(!o.isMesh||!o.geometry||Array.isArray(o.material)||!o.material)return
   if(o.isSkinnedMesh||o.morphTargetInfluences)return
   meshes.push(o)
 })
 if(meshes.length<3)return
 for(const o of meshes){
   if(!bins.has(o.material))bins.set(o.material,[])
   bins.get(o.material).push(o)
 }
 let canMerge=false
 for(const list of bins.values())if(list.length>1){canMerge=true;break}
 if(!canMerge)return
 const rebuilt=new T.Group()
 for(const [mat,list] of bins){
   if(list.length===1){
     const o=list[0],g=o.geometry.clone()
     g.applyMatrix4(inv.clone().multiply(o.matrixWorld))
     const m=new T.Mesh(g,mat);m.castShadow=o.castShadow;m.receiveShadow=o.receiveShadow
     rebuilt.add(m);continue
   }
   const geos=[]
   let ok=true
   for(const o of list){
     const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()
     g.applyMatrix4(inv.clone().multiply(o.matrixWorld))
     // Normaliza atributos comunes (position, normal, uv) para fusionar limpiamente
     if(!g.attributes.normal)g.computeVertexNormals()
     for(const k of Object.keys(g.attributes))if(!['position','normal','uv'].includes(k))g.deleteAttribute(k)
     if(!g.attributes.uv)g.setAttribute('uv',new T.BufferAttribute(new Float32Array(g.attributes.position.count*2),2))
     geos.push(g)
   }
   const merged=geos.length?mergeGeometries(geos,false):null
   if(merged){
     const m=new T.Mesh(merged,mat);m.castShadow=list[0].castShadow;m.receiveShadow=list[0].receiveShadow
     rebuilt.add(m)
     for(const g of geos)g.dispose()
   }else{
     ok=false
     for(const o of list){
       const g=o.geometry.clone();g.applyMatrix4(inv.clone().multiply(o.matrixWorld))
       const m=new T.Mesh(g,mat);m.castShadow=o.castShadow;m.receiveShadow=o.receiveShadow
       rebuilt.add(m)
     }
   }
   void ok
 }
 wrapper.clear()
 wrapper.add(rebuilt)
}

// El archivo original contiene dos paños separados y un visillo. Cada pivote
// necesita tela continua para cubrir su media ventana al cerrar.
function curtainLeaf(root){
 const veil=[]
 root.traverse(o=>{
   if(!o.isMesh)return
   if(o.material.name.startsWith('Shear_')){veil.push(o);return}
   const g=o.geometry,xyz=g.getAttribute('position')
   const xs=Array.from({length:xyz.count},(_,i)=>xyz.getX(i)).sort((a,b)=>a-b)
   let split=0,gap=0
   for(let i=1;i<xs.length;i++)if(xs[i]-xs[i-1]>gap){
     gap=xs[i]-xs[i-1];split=xs[i]
   }
   if(gap<(xs.at(-1)-xs[0])*.1)return
   for(let i=0;i<xyz.count;i++){
     const x=xyz.getX(i)
     if(x>=split)xyz.setX(i,x-gap*1.07)
   }
   xyz.needsUpdate=true
   g.computeBoundingBox();g.computeBoundingSphere()
   o.material.side=T.DoubleSide
 })
 for(const mesh of veil)mesh.removeFromParent()
}

// El banco llega en despiece. Alinear el apoyo y el brazo con el asiento,
// completar el lado opuesto y omitir la abrazadera suelta del módulo central.
function assemblePatioBench(root){
 // Las lamas cortas del respaldo deben alcanzar sus dos montantes.
 const seat=root.getObjectByName('seat')?.geometry
 if(seat){
   const p=seat.attributes.position
   for(let i=0;i<p.count;i++)if(p.getZ(i)<-.19)p.setX(i,p.getX(i)*(.875/.84))
   seat.computeBoundingBox()
   seat.computeBoundingSphere()
 }
 for(const name of ['legs_single','crossbar']){
   const mesh=root.getObjectByName(name)
   if(!mesh?.isMesh)continue
   const g=mesh.geometry, p=g.attributes.position
   const keep=[],side=[],leg=name==='legs_single'
   for(let i=0;i<(g.index?.count??p.count);i+=3){
     const tri=[i,i+1,i+2].map(j=>g.index?g.index.getX(j):j)
     const x=p.getX(tri[0])+mesh.position.x
     if(leg&&x>-1.5)continue
     if(leg||x< -2.22)side.push(...tri)
     keep.push(...tri)
   }
   for(const i of new Set(side)){
     p.setX(i,p.getX(i)+.16)
     if(!leg)p.setY(i,p.getY(i)-.12)
   }
   if(!leg)for(let i=0;i<p.count;i++)if(p.getY(i)<.1)p.setX(i,p.getX(i)/.93)
   g.setIndex(keep)
   g.computeBoundingBox()
   g.computeBoundingSphere()
   // Reflejar en el centro del asiento (x = -1,16) y recuperar la orientación.
   const other=g.clone().scale(-1,1,1)
   other.setIndex(side.reverse())
   const mate=new T.Mesh(other,mesh.material)
   mate.position.set(-2.32-mesh.position.x,mesh.position.y,mesh.position.z)
   mesh.parent.add(mate)
 }
}

// El GLB exporta las dos bancadas invertidas y cada mando en un eje distinto.
// Conservamos las teclas originales en su plano común y reconstruimos la consola.
function assembleMidi(source){
 const result=new T.Group()
 const material=color=>new T.MeshStandardMaterial({color,roughness:.45})
 const shell=material(0x1b1e22),dark=material(0x070809),ivory=material(0xeeeeeb)
 const pad=material(0x737983),light=material(0x53b7cf),amber=material(0xe69747)
 source.updateMatrixWorld(true)
 source.traverse(m=>{
   if(!m.isMesh||!['black-keys','white-keys'].includes(m.material.name))return
   const black=m.material.name==='black-keys'
   const geo=m.geometry.clone().applyMatrix4(m.matrixWorld)
   geo.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(-.18822,-.024,.33535)))
   geo.rotateZ(PI).scale(.098,.086,.065).translate(.224,black?-.003:.002,black?.015:.046)
   geo.computeBoundingBox();geo.computeBoundingSphere()
   result.add(new T.Mesh(geo,black?dark:ivory))
 })
 function part(mat,x,y,z,w,h,d){
   const shape=d?new T.BoxGeometry(w,h,d):new T.CylinderGeometry(w,w,h,16)
   const p=new T.Mesh(shape,mat)
   p.position.set(x,y,z);result.add(p)
 }
 part(dark,0,.020,0,1.25,.04,.396)
 part(shell,0,.060,-.106,1.25,.04,.184)
 part(shell,-.513,.060,.092,.224,.04,.212)
 part(shell,.603,.060,.092,.044,.04,.212)
 part(shell,.09,.044,.189,.982,.008,.018)
 part(dark,-.503,.082,-.108,.178,.006,.097)
 part(light,-.503,.086,-.108,.156,.003,.072)
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)
   part(i===3&&j===0?amber:pad,-.576+i*.042,.085,.026+j*.042,.036,.01,.036)
 for(let i=0;i<8;i++){
   const x=-.352+i*.057,z=-.128+.018*(i%4)
   part(dark,x,.098,-.128,.018,.036)
   part(ivory,x,.116,-.138,.002,.001,.012)
   part(i===0?amber:pad,x,.083,-.059,.033,.006,.021)
   part(dark,x+.537,.081,-.107,.01,.003,.113)
   part(pad,x+.537,.09,z,.039,.017,.024)
 }
 return result
}

async function load(id){
 const gltf=await source.loadAsync(keyOf(id))
 let root=gltf.scene
 if(id==='music_midi_keyboard')root=assembleMidi(root)
 if(id==='patio_modular_bench')assemblePatioBench(root)
 if(id==='bedroom_draped_curtains')curtainLeaf(root)
 if(FIRST_CHILD.has(id)&&root.children.length>1){
   const single=new T.Group()
   single.add(root.children[0])
   if(id==='ph_pachira')single.add(root.getObjectByName('pachira_aquatica_01_leaves_a'))
   root=single
 }
 // La red fragmentada se reconstruye sobre los postes del mismo modelo.
 if(id==='ext_football_goal')root.getObjectByName('NGon002_rope_0')?.removeFromParent()
 const wrapper=new T.Group()
 if(PRE_ROT[id]){
   const [rx,ry,rz]=PRE_ROT[id]
   root.rotation.set(rx,ry,rz)
 }
 wrapper.add(root)
 wrapper.updateMatrixWorld(true)
 const bounds=new T.Box3().setFromObject(wrapper,true)
 const size=bounds.getSize(new T.Vector3())
 if(size.toArray().some(v=>!Number.isFinite(v)||v<1e-7))throw Error('Escala incorrecta de '+id)
 const center=bounds.getCenter(new T.Vector3())
 root.position.sub(new T.Vector3(center.x,bounds.min.y,center.z))
 wrapper.updateMatrixWorld(true)
 const seen=new Map()
 wrapper.traverse(o=>{
   if(!o.isMesh)return
   o.castShadow=true;o.receiveShadow=true
   const conv=m=>{
     if(!m)return m
     if(!seen.has(m)){
       const s=toStandard(m,o.geometry)
       tuneMaterial(id,s)
       unifyPbrVariant(id,s)
       seen.set(m,s)
     }
     return seen.get(m)
   }
   o.material=Array.isArray(o.material)?o.material.map(conv):conv(o.material)
 })
 if(!wrapper.getObjectByProperty('isSkinnedMesh',true))mergeByMaterial(wrapper)
 else {
  // Figuras estáticas. Congelar la pose antes de compartir instancias sin esqueleto.
  const meshes=[]
  wrapper.traverse(o=>{if(o.isSkinnedMesh)meshes.push(o)})
  for(const o of meshes){
   const geo=o.geometry.clone(),p=geo.attributes.position,v=new T.Vector3()
   for(let i=0;i<p.count;i++){o.getVertexPosition(i,v);p.setXYZ(i,v.x,v.y,v.z)}
   geo.deleteAttribute('skinWeight');geo.deleteAttribute('skinIndex')
   geo.computeBoundingBox();geo.computeBoundingSphere()
   const model=new T.Mesh(geo,o.material);model.position.copy(o.position);model.quaternion.copy(o.quaternion);model.scale.copy(o.scale)
   o.parent.add(model);o.removeFromParent()
  }
  wrapper.updateMatrixWorld(true)
  const pose=new T.Box3().setFromObject(wrapper,true)
  root.position.sub(new T.Vector3((pose.min.x+pose.max.x)/2,pose.min.y,(pose.min.z+pose.max.z)/2))
  pose.getSize(size)
 }
 return {root:wrapper,size}
}

function guessRoom(floor,x,z){
 if(floor==='ext')return z>7.5&&x>6.8&&x<23.2?'ext_porch':'ext'
 if(floor==='f-1')return x<13.2?'bm_games':x>23.3?'bm_patio':z>17?'bm_wc':'bm_gym'
 if(floor==='f0')return x<10&&z>19.8?'p0_garage':x<6.6?'p0_laundry':x<15&&z>19.8?'p0_foyer':x>19&&z>19.8?'p0_bath':'p0_living'
 if(floor==='f1')return z<11.4?'p1_balcony':x<10.8&&z>19.8?'p1_av':x<10?'p1_music':x<15.8&&z<17.4?'p1_gaming':x>19?'p1_guest':z>23.2?'p1_sbath':'p1_hall'
 if(floor==='f2')return x>15?'p2_terrace':x<7.8&&z<19.4?'p2_spa':z>19.4&&x<11.2?'p2_closet':z>19.4?'p2_hall':'p2_master'
 return 'ext'
}

// La carga falla de forma aislada. El objeto de reserva sigue en su posición si falta su GLB.
export async function collect(e){
 const layout=[...retained,...additions(e)]
 const ids=[...new Set([...layout.map(p=>p[0]),'kitchen_built_in_oven','arch_door_handle','bedroom_draped_curtains'])],assets=new Map(),failures=[]
 const queue=[...ids]
 async function worker(){
  while(queue.length){
   const id=queue.shift()
   try{assets.set(id,await load(id))}
   catch(error){failures.push(id);console.warn('Modelo no disponible',id,error)}
  }
 }
 if(!e.basic)await Promise.all(Array.from({length:6},worker))
 for(const [id,piece] of e.models.reserves)if(assets.has(replacements[id]||id))piece.removeFromParent()
 e.models.reserves.length=0
 e.catalog={assets:[...assets.keys()],placed:[],mounted:[],failures}
 e.propGroups=[]
 return ()=>{
   if(assets.has('bk_armchair_calin')){
     const rug=e.models.place(e.groups.f1,23.918,3.862,12.686)
     const weave=e.M.fabricLight.clone()
     weave.color.setHex(0xe2dbd0)
     const top=e.models.cyl(rug,.947,.95,.012,weave,0,.005,0,0,0,0,80,false)
     top.geometry=top.geometry.clone()
     const uv=top.geometry.attributes.uv
     for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*7,uv.getY(i)*7)
     for(const r of [.843,.863,.906])e.models.mesh(rug,new T.TorusGeometry(r,.003,6,104),e.M.fabricCharc,0,.011,0,PI/2,0,0,false)
   }
 // Los hijos se mueven con el eje mecánico de cada hoja. Clones con geometría y materiales compartidos.
 function attach(id,parent,x,y,z,w,h,d,r=0){
  const a=assets.get(id)
  if(!a)return
  const g=new T.Group()
  g.name=id;g.position.set(x,y,z);g.rotation.y=r
  g.scale.set(w,h,d).divide(a.size)
  g.add(a.root.clone(true));parent.add(g)
  e.catalog.mounted.push({id,g})
 }
 for(const d of doors)if(!d.sliding&&d.nodes.length){
  const w=d.b-d.a
  // La roseta apoya en la hoja y las dos palancas apuntan al eje de giro.
  const dir=d.hingeEnd?-1:1
  for(const s of [-1,1])attach('arch_door_handle',d.nodes[0],dir*(w-.155),1.018,s*.051,-dir*.182,.056,s*.055)
 }
 for(const {door,h} of e.ovenPivots||[])attach('kitchen_built_in_oven',door,0,0,.03,.738,h,.082)
 const lining=new T.PlaneGeometry(1,1)
 for(const sh of e.models.animatedShades)if(sh.kind==='curtain'&&assets.has('bedroom_draped_curtains')){
  for(const sign of [-1,1]){
   const pivot=sign<0?sh.leftPivot:sh.rightPivot
   attach('bedroom_draped_curtains',pivot,-sign*sh.width/4,-sh.height/2+.011,0,sh.width/2,sh.height-.067,.107)
   // El forro opaco sigue el fruncido y solapa 6 mm en el encuentro central.
   const backing=new T.Mesh(lining,e.models.X.curtainDark)
   const towardsGlass=(sh.axis==='Z'?sh.x>10:sh.z>18)?1:-1
   backing.position.set(-sign*sh.width/4,-.022,towardsGlass*.057+sign*.001)
   backing.scale.set(sh.width/2+.006,sh.height-.069,1)
   backing.castShadow=true
   pivot.add(backing)
  }
 }
   let lIdx=0
   for(const entry of layout){
     const [id,floor,x,y,z,rotY,dimensions,tier='mid',opts]=entry
     const asset=assets.get(id)
     if(!asset)continue
     const {root,size}=asset
     const g=e.models.place(e.groups[floor],x,y,z,rotY)
     g.name=id
     g.userData.tier=tier
     g.userData.floor=floor
     if(Array.isArray(dimensions))g.scale.fromArray(dimensions).divide(size)
     else g.scale.setScalar(dimensions)
     g.add(root.clone(true))
     if(id==='club_disco_ball')e.models.ball=g.children[0]
     if(opts?.tint){
       g.traverse(o=>{
         if(!o.isMesh)return
         o.material=o.material.clone()
         o.material.map=null
         o.material.color.setHex(opts.tint)
         o.material.needsUpdate=true
       })
     }
     if(tier==='prop'){
       g.traverse(o=>{if(o.isMesh)o.castShadow=false})
     }
     g.updateWorldMatrix(true,true)
     // La colección fija comparte la transformación ya calculada en todas las
     // pasadas. Las piezas articuladas se montan por separado en sus pivotes.
     if(id!=='club_disco_ball')g.traverse(o=>{o.matrixAutoUpdate=false;o.matrixWorldAutoUpdate=false})
     const bounds=new T.Box3().setFromObject(g,true),a=bounds.min,b=bounds.max
     e.catalog.placed.push({id,floor,x,y,z,tier,bounds})
     e.propGroups.push({g,id,tier,room:guessRoom(floor,x,z),pos:new T.Vector3(x-15,y,z-17),floor})
     if(solid.has(id)){
       const box={floor,x1:a.x+15,x2:b.x+15,z1:a.z+17,z2:b.z+17,lo:a.y,hi:b.y,name:id}
       const rect=(l,r,t,u)=>({...box,x1:box.x1+l*(b.x-a.x),x2:box.x1+r*(b.x-a.x),
         z1:box.z1+t*(b.z-a.z),z2:box.z1+u*(b.z-a.z)})
       if(id==='living_sofa_l_berto'){
         // Huella de los dos módulos medida en la malla, sin cerrar el hueco de la L.
         e.solids.push(rect(0,.47,0,1),rect(.47,1,0,.36))
       }else if(id==='ext_outdoor_sofa'){
         // El GLB del porche y la terraza incluye mesa, sillón y tres módulos.
         e.solids.push(rect(0,.25,0,.251),rect(.492,1,0,.264),rect(.738,1,.264,.715),
           rect(.08,.495,.38,.617),rect(0,.607,.749,1))
       }else e.solids.push(box)
     }
     if(LUMINOUS.has(id)){
       const room=planeAt(x,z,floor)?.id||guessRoom(floor,x,z)
       g.traverse(o=>{
         if(!o.isMesh)return
         const mn=(o.material.name||'').toLowerCase()
         if(id==='gaming_nanoleaf_panels'&&mn==='grey')o.material.color.setHex(0x161a20)
         const nano=id==='gaming_nanoleaf_panels'&&mn!=='grey'
         const isLight=nano||o.material.emissiveMap||mn.includes('light')||mn.includes('bulb')||mn.includes('emiss')||mn.includes('led')||mn.includes('filament')||mn.includes('material.002')
         if(!isLight)return
         const mat=o.material=o.material.clone()
         const col=id==='bk_lamp_corner_rgb'?(room==='p1_gaming'?0xf97316:0xa855f7):id==='gaming_nanoleaf_panels'?0x28cfc0:id==='gaming_pc_rgb_tower'?0xff6214:id==='club_neon_bar_sign'?0xe95091:id==='club_dj_controller'?0x38bdf8:0xffe2b8
         if(nano)mat.color.setHex(0x333333)
         mat.emissive.setHex(nano&&['yellow','material'].includes(mn)?0xff6419:col)
         e.channels.set('ledWarm/'+room+'/'+id+'_'+(lIdx++),{mat,room,power:id.includes('corner')?2.1:1.5,glow:mat.emissive.clone(),color:mat.color.clone()})
       })
     }
   }
 }
}
