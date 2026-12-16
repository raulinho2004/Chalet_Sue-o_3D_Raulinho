import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DRACOLoader} from 'three/addons/loaders/DRACOLoader.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

// Catálogo Next-Gen Villa Sitges: >100 modelos GLB locales (CC0/permisivos + esculpidos a medida)
// con descompresión Draco local, orientación normalizada, paleta de lujo contemporáneo italiano
// y niveles de detalle ('hero' | 'mid' | 'prop') para escalar desde PCs modestos hasta RTX 3090.
const PI=Math.PI, left=-PI/2, right=PI/2

// Normalizaciones previas al cálculo de caja (para modelos exportados tumbados o en packs multi-planta)
const PRE_ROT={
 bk_bathrobe:[-PI/2,0,0],
 bk_gaming_art:[PI/2,0,0],
 bk_mirror_organic:[PI/2,0,0],
 bk_chandelier_sputnik:[PI,0,0],
}
const FIRST_CHILD=new Set(['ph_pachira','ph_anthurium','ph_calathea','ph_fern','ph_shrub_01','ph_shrub_02','ph_succulent','ph_bananas'])

// Formato: [id, floor, x, y, z, rotY, scaleOrDims, tier?, opts?]
// Cada cota Y indica el apoyo exacto (min.y) medido en metros desde la calle.
const layout=[
 // ===================== PLANTA BAJA (f0 · Y=0.35 / parquet 0.36) =====================
 // Salón Cine (17.8..24.4, 12.4..19.6)
 ['bespoke_minotti_sofa_l','f0',19.72,.36,16.05,0,[3.29,.88,4.40],'hero'],
 ['bk_sonos_arc','f0',24.22,1.25,16.00,left,[1.20,.088,.12],'mid'],
 ['bk_sonos_sub','f0',24.06,.36,12.68,left,1.0,'mid'],
 ['bk_lamp_tubular','f0',18.08,.36,18.85,PI*.25,[.44,2.05,.52],'mid'],
 ['bk_lamp_corner_warm','f0',23.95,.36,19.32,-PI*.75,1.0,'mid'],
 ['bk_open_book','f0',21.15,.755,16.46,.18,.88,'prop'],
 ['bk_coffee_set','f0',21.38,.755,16.22,-.4,.95,'prop'],
 ['potted_plant_04','f0',21.453,.755,16.779,.16,.87,'prop'],
 ['bk_sculpture_couple_book','f0',21.74,.825,15.72,-.55,.85,'prop'],
 ['ph_potted_plant_01','f0',23.62,.36,12.46,.4,[.62,1.32,.62],'mid'],
 // Hornacinas iluminadas Salón Sur (23.1, 19.55)
 ['bk_sculpture_bronze','f0',22.42,1.396,19.46,PI,1.05,'prop'],
 ['ph_bronze_whale','f0',23.75,1.396,19.46,PI*.8,.28,'prop'],
 ['ph_ceramic_vase_01','f0',22.52,.893,19.46,0,.72,'prop'],
 ['bk_vase_marble','f0',23.62,.893,19.46,.4,1.0,'prop'],
 ['ph_book_set','f0',23.08,1.886,19.46,PI,.68,'prop'],
 ['bk_vase_white_tall','f0',17.65,.36,19.25,0,[.32,.86,.32],'mid'],

 // Comedor 8 personas (13.2..16.8, 13.8..18.2)
 ...[14.5,15.5,16.5,17.5].flatMap(z=>[
   ['bk_chair_teo','f0',13.45,.36,z,right,[.48,.82,.50],'hero'],
   ['bk_chair_teo','f0',16.25,.36,z,left,[.48,.82,.50],'hero']
 ]),
 ['bk_wine_set','f0',14.85,1.155,16.45,.25,1.0,'prop'],
 ['kh_vase_flowers','f0',14.85,1.155,15.52,0,1.25,'prop'],
 ['bk_dom_perignon','f0',14.62,1.155,16.88,.4,1.0,'prop'],
 ['ph_ceramic_vase_02','f0',14.85,1.155,14.35,0,.78,'prop'],

 // Cocina & Isla (6.75..12.5, 13.8..19.6)
 ...[14.7,15.55,16.45,17.3].map(z=>['bk_stool_tauari','f0',12.12,.36,z,left,[.44,.86,.44],'hero']),
 ['bespoke_espresso_machine','f0',7.92,1.33,19.12,PI,1.0,'mid'],
 ['bk_chemex','f0',7.32,1.33,17.48,.3,1.0,'prop'],
 ['bk_coffee_carafe','f0',8.18,1.33,19.16,-.4,1.0,'prop'],
 ['bk_teapot_steel','f0',7.30,1.33,14.88,.5,.95,'prop'],
 ['wooden_cutting_board','f0',11.046,1.31,17.14,.28,1.08,'prop'],
 ['lemon','f0',11.11,1.355,17.13,1.2,.87,'prop'],
 ['ph_avocado','f0',10.94,1.355,17.18,.4,.85,'prop'],
 ['ph_croissant','f0',11.04,1.355,17.02,-.5,.95,'prop'],
 ['bespoke_marble_fruit_bowl','f0',8.49,1.33,19.12,.35,1.0,'prop'],
 ['food_apple_01','f0',8.43,1.402,19.11,.58,.92,'prop'],
 ['ph_pomegranate','f0',8.53,1.402,19.15,-1.2,.86,'prop'],
 ['ph_pears','f0',8.52,1.402,19.05,.2,.85,'prop'],
 ['ph_lime','f0',8.46,1.448,19.12,1.4,.88,'prop'],
 ['ph_bananas','f0',8.22,1.33,18.92,.5,.52,'prop'],
 ['bk_wine_deloach','f0',10.85,1.31,14.52,.2,1.0,'prop'],
 ['bk_glasses_pack','f0',11.30,1.31,14.62,left,.82,'prop'],
 ['bk_vase_oval','f0',10.85,1.31,15.10,.3,.88,'prop'],

 // Recibidor Principal (10.0..14.8, 19.8..26.6)
 ['bk_bench_marina','f0',14.20,.36,24.40,0,[.46,.44,1.42],'hero'],
 ['ceramic_vase_03','f0',10.396,1.165,24.18,-.07,1.04,'prop'],
 ['potted_plant_04','f0',10.41,1.165,25.17,.73,.92,'prop'],
 ['bk_lamp_cylinder','f0',10.40,1.165,23.95,0,.62,'mid'],
 ['bk_trinket_box','f0',10.40,1.165,24.58,.15,1.0,'prop'],
 ['kh_sunglasses','f0',10.42,1.165,24.78,.45,1.0,'prop'],
 ['bk_sculpture_chrome','f0',10.40,1.165,24.94,right,.95,'prop'],
 ['bk_chandelier_sputnik','f0',12.40,2.69,23.20,0,[.86,.86,.86],'mid'],
 ['ph_potted_plant_02','f0',10.58,.36,25.88,.5,[.62,.86,.62],'mid'],

 // Baño P0 (19.0..23.2, 19.8..24.4)
 ['bespoke_wc_duravit','f0',19.15,.50,22.80,right,1.0,'hero'],
 ['bespoke_towel_stack','f0',21.38,1.247,20.22,.05,.82,'prop'],
 ['bk_perfume_dark','f0',22.46,1.247,20.18,.2,.55,'prop'],
 ['bk_perfume_crystal','f0',22.58,1.247,20.22,-.3,1.0,'prop'],

 // Lavandería (2.4..6.6, 12.2..16.0)
 ['bespoke_laundry_hamper','f0',2.86,.36,15.32,right,1.0,'mid'],
 ['bespoke_towel_stack','f0',4.15,1.275,15.48,.05,.96,'prop'],
 ['potted_plant_04','f0',3.391,1.275,15.446,.44,.90,'prop'],
 ['ph_ceramic_vase_02','f0',4.76,1.275,15.48,-.1,.85,'prop'],

 // Garaje de Lujo (2.4..10.0, 19.8..26.6) — Bugatti Chiron + Ferrari 12Cilindri!
 ['bk_bugatti_chiron','f0',4.52,.36,23.22,0,[2.04,1.20,4.45],'hero'],
 ['bk_ferrari_12cilindri','f0',7.82,.36,23.22,0,[2.04,1.28,4.55],'hero'],
 ['bespoke_garage_cabinet','f0',2.85,.36,23.20,right,[1.82,.93,.56],'hero'],

 // ===================== EXTERIORES: PORCHE BBQ, PISCINA Y JARDÍN (ext) =====================
 // Cocina BBQ y Comedor Exterior (+0.35m)
 ['bespoke_bbq_grill','ext',9.40,1.25,11.05,PI,1.0,'hero'],
 ['wooden_cutting_board','ext',8.473,1.25,10.919,.15,1.08,'prop'],
 ['bk_chandon','ext',10.22,1.25,10.90,.2,1.0,'prop'],
 ['bk_wine_deloach','ext',10.36,1.25,10.96,-.3,1.0,'prop'],
 ...[-.95,0,.95].flatMap(cx=>[
   ['bk_chair_teo','ext',14.6+cx,.35,9.15,0,[.48,.82,.50],'hero'],
   ['bk_chair_teo','ext',14.6+cx,.35,11.05,PI,[.48,.82,.50],'hero']
 ]),
 ['bespoke_marble_fruit_bowl','ext',14.62,1.125,10.077,-.62,1.0,'prop'],
 ['food_apple_01','ext',14.67,1.197,10.08,-.19,.95,'prop'],
 ['lemon','ext',14.57,1.197,10.10,-.8,.95,'prop'],
 ['ph_lime','ext',14.61,1.197,10.02,.18,.90,'prop'],
 ['bk_wine_set','ext',15.48,1.125,10.08,.4,1.0,'prop'],
 // Chill-out Porche Este
 ['bk_sofa_cotton','ext',20.00,.35,9.75,0,[3.25,.88,.98],'hero'],
 ['bk_table_outdoor_modern','ext',19.85,.35,10.95,0,[1.25,.38,.72],'hero'],
 ['potted_plant_04','ext',19.98,.73,10.95,1.1,1.0,'prop'],
 ['bk_martini_glass','ext',19.55,.73,10.92,.2,1.0,'prop'],
 // Solárium Piscina (+0.05m) & Jardín Mediterráneo (0.0m)
 ...[3.3,5.0,6.7].map(z=>['bespoke_kettal_lounger','ext',4.30,.05,z,0,1.0,'hero']),
 ['bk_table_imperial_black','ext',4.30,.05,4.15,0,[.42,.42,.42],'mid'],
 ['bk_table_imperial_black','ext',4.30,.05,5.85,0,[.42,.42,.42],'mid'],
 ['bk_martini_glass','ext',4.32,.47,4.16,0,1.0,'prop'],
 ['bk_chandon','ext',4.30,.47,5.85,.3,1.0,'prop'],
 ['bespoke_towel_stack','ext',24.65,.10,5.55,.3,.95,'prop'],
 ['ph_pachira','ext',25.40,.00,3.20,.4,[1.15,1.75,1.15],'mid'],
 ['ph_shrub_01','ext',1.20,.00,4.50,.5,[1.2,0.55,1.2],'mid'],
 ['ph_shrub_02','ext',27.20,.00,6.20,1.1,[1.4,0.95,1.4],'mid'],
 ['ph_fern','ext',25.80,.00,7.80,.3,[1.1,0.55,1.1],'mid'],
 ['ph_anthurium','ext',10.35,.00,29.10,.2,[.75,.65,.75],'mid'],
 ['ph_anthurium','ext',14.45,.00,29.10,1.8,[.75,.65,.75],'mid'],
 ['bespoke_olive_tree','ext',2.10,.00,9.80,.6,[1.35,2.20,1.35],'mid'],

 // ===================== SÓTANO (f-1 · Y=-3.00) =====================
 // Club VIP (2.4..13.2, 10.6..19.8)
 ['bk_sofa_vip_led','f-1',9.28,-3.00,18.70,PI,[4.20,.78,1.72],'hero'],
 ['bk_table_glass_modern','f-1',9.35,-3.00,17.22,0,[1.32,.44,.72],'hero'],
 ['bk_poker_chips','f-1',9.05,-2.56,17.24,.2,1.15,'prop'],
 ['bk_whiskey_glass','f-1',9.68,-2.56,17.20,0,1.05,'prop'],
 ['bk_dom_perignon','f-1',9.45,-2.56,17.16,.5,1.0,'prop'],
 ['bk_armchair_soave','f-1',12.20,-3.00,14.00,0,[.76,.78,.72],'hero'],
 ['bk_armchair_soave','f-1',12.20,-3.00,16.00,PI,[.76,.78,.72],'hero'],
 ...[3.5,4.35,5.2].map(x=>['bk_stool_bar','f-1',x,-3.00,15.88,PI,[.46,.88,.46],'hero']),
 ['bk_stool_bar','f-1',6.18,-3.00,17.90,left,[.46,.88,.46],'hero'],
 ['bespoke_dj_deck','f-1',3.55,-1.96,13.20,right,[1.58,.12,.44],'mid'],
 ['bk_arcade_cabinet','f-1',5.15,-3.00,11.16,0,[.80,1.72,.70],'hero'],
 ['ph_dartboard','f-1',12.30,-1.56,10.80,0,1.25,'mid'],
 ['bk_lamp_corner_rgb','f-1',2.85,-3.00,11.10,PI*.25,1.0,'mid'],
 ['bk_lamp_corner_rgb','f-1',12.75,-3.00,19.35,-PI*.75,1.0,'mid'],
 // Barra VIP (top Y=-1.88)
 ['wine_bottles_01','f-1',4.152,-1.88,16.815,-.05,1.0,'prop'],
 ['bk_dom_perignon','f-1',3.55,-1.88,16.62,.3,1.0,'prop'],
 ['bk_chandon','f-1',3.72,-1.88,16.65,-.4,1.0,'prop'],
 ['bk_whiskey_glass','f-1',4.72,-1.88,16.48,.1,1.05,'prop'],
 ['bk_martini_glass','f-1',5.38,-1.88,17.15,.2,1.0,'prop'],
 ['bk_glasses_pack','f-1',5.42,-1.88,18.25,left,.82,'prop'],
 ['bespoke_marble_fruit_bowl','f-1',4.974,-1.88,16.56,-.1,.86,'prop'],
 ['lemon','f-1',4.94,-1.818,16.58,.1,.78,'prop'],
 ['ph_lime','f-1',5.02,-1.818,16.54,.2,.88,'prop'],
 ['ceramic_vase_03','f-1',5.429,-1.88,18.742,right,.86,'prop'],
 ['potted_plant_04','f-1',8.796,-2.56,17.30,.62,.90,'prop'],

 // Gimnasio Sótano (13.2..23.4, 10.0..17.0)
 ['bespoke_gym_treadmill','f-1',21.40,-3.00,11.65,left,1.0,'hero'],
 ['bespoke_gym_bike','f-1',21.20,-3.00,13.75,left,1.0,'hero'],
 ['bespoke_gym_dumbbells','f-1',18.80,-3.00,10.65,0,1.0,'hero'],
 ['kh_water_bottle','f-1',22.12,-3.00,16.20,0,1.05,'prop'],
 ['bespoke_towel_stack','f-1',20.20,-2.975,15.30,.2,.92,'prop'],
 ['bk_sonos_arc','f-1',18.20,-2.05,16.82,PI,[1.15,.085,.11],'mid'],

 // Patio Inglés (-3.00m) & Baño Sótano (-3.00m)
 ['bk_bench_marina','f-1',25.22,-3.00,15.32,right,[.52,.48,2.10],'hero'],
 ['ph_potted_plant_01','f-1',27.82,-2.76,13.85,.6,[.62,1.25,.62],'mid'],
 ['ph_fern','f-1',27.85,-2.76,12.10,1.2,[.95,.48,.95],'mid'],
 ['bespoke_wc_duravit','f-1',21.04,-2.84,22.912,PI,1.0,'hero'],
 ['bespoke_towel_stack','f-1',22.38,-2.103,18.42,left,.85,'prop'],
 ['bk_perfume_dark','f-1',22.38,-2.103,20.12,left,.55,'prop'],
 ['potted_plant_04','f-1',22.38,-2.103,18.85,.4,.82,'prop'],

 // ===================== PLANTA +1 (f1 · Y=3.85 / parquet 3.86) =====================
 // Estudio de Música (2.4..10.0, 11.4..19.8)
 ['bk_sofa_wade','f1',5.60,3.86,18.86,PI,[2.96,.72,.96],'hero'],
 ['bk_table_noguchi','f1',5.55,3.86,17.35,0,[1.48,.39,.72],'hero'],
 ['bk_edrums','f1',4.20,3.86,12.85,PI*.25,[1.28,1.16,1.12],'hero'],
 ['bespoke_midi_synth','f1',7.90,4.615,12.59,0,1.0,'mid'],
 ['bk_chair_office','f1',7.90,3.86,13.17,PI,[.66,1.12,.68],'hero'],
 ['bk_speaker_canton','f1',7.04,4.615,12.25,.24,[.22,.36,.28],'mid'],
 ['bk_speaker_canton','f1',8.76,4.615,12.25,-.24,[.22,.36,.28],'mid'],
 ['bk_guitar_classic','f1',9.52,3.86,13.65,left-.25,1.0,'mid'],
 ['bk_sonos_sub','f1',6.82,3.86,12.35,0,1.0,'mid'],
 ['bk_lamp_corner_warm','f1',2.85,3.86,19.35,PI*.25,1.0,'mid'],
 ['bk_open_book','f1',5.55,4.25,17.38,-.2,.85,'prop'],
 ['bk_whiskey_glass','f1',5.96,4.25,17.42,.1,1.0,'prop'],
 ['ph_potted_plant_02','f1',3.12,3.86,18.85,.4,[.62,.84,.62],'mid'],

 // Estudio Audiovisual (2.4..10.8, 19.8..26.6)
 ['bespoke_cinema_camera','f1',5.40,3.86,23.10,left,1.0,'hero'],
 ['bespoke_studio_softbox','f1',4.70,3.86,21.30,left+.48,1.0,'hero'],
 ['bespoke_studio_softbox','f1',4.70,3.86,24.90,left-.48,1.0,'hero'],
 ['bk_sofa_wade','f1',6.30,3.86,25.82,PI,[2.55,.72,.90],'hero'],
 ['bk_table_flatiron','f1',6.30,3.86,24.825,right,[.64,.39,1.40],'hero'],
 ['bk_chair_office','f1',9.13,3.86,22.80,right,[.66,1.12,.68],'hero'],
 ['bk_keyboard_mouse','f1',9.73,4.615,22.80,left,.92,'prop'],
 ['bk_laptop','f1',9.72,4.615,23.52,left-.32,1.0,'prop'],
 ['bk_speaker_canton','f1',10.02,4.615,21.78,left+.22,[.20,.32,.24],'mid'],
 ['bk_speaker_canton','f1',10.02,4.615,23.82,left-.22,[.20,.32,.24],'mid'],
 ['bk_coffee_set','f1',6.58,4.25,24.80,-.2,.95,'prop'],

 // Habitación Gaming «Teal & Orange» (10.0..15.8, 11.4..17.4)
 ['bespoke_gaming_chair','f1',11.53,3.86,14.40,left,1.0,'hero'],
 ['bespoke_ps5_console','f1',10.788,4.618,15.846,right,1.0,'mid'],
 ['bespoke_broadcast_mic','f1',10.95,4.618,13.95,right,1.0,'mid'],
 ['bk_lamp_corner_rgb','f1',10.45,3.86,11.95,PI*.25,1.0,'mid'],
 ['bk_gaming_art','f1',10.22,5.08,12.55,right,[.62,.86,.03],'mid'],
 ['potted_plant_04','f1',10.951,4.618,12.902,-.62,.78,'prop'],
 ['bk_cushion_modern','f1',13.60,3.88,15.20,.4,[.52,.28,.52],'prop',{tint:0xea580c}],
 ['bk_keyboard_mouse','f1',10.90,4.618,14.40,right,.95,'prop'],

 // Habitación Invitados (19.0..26.2, 11.4..19.8)
 ['bespoke_guest_bed','f1',20.48,3.86,14.00,right,[1.96,1.04,2.15],'hero'],
 ['bk_armchair_calin','f1',23.588,3.86,12.473,-.84,[.78,.84,.80],'hero'],
 ['bk_table_toco','f1',24.415,3.86,12.53,-.12,[.54,.50,.54],'hero'],
 ['potted_plant_04','f1',24.415,4.36,12.53,-.25,1.0,'prop'],
 ['bk_chair_office','f1',22.30,3.86,18.23,0,[.66,1.12,.68],'hero'],
 ['desk_lamp_arm_01','f1',23.494,4.527,18.90,right,1.0,'mid'],
 ['bk_laptop','f1',22.92,4.615,18.84,PI+.32,1.0,'prop'],
 ['bk_keyboard_mouse','f1',22.30,4.615,18.62,PI,.90,'prop'],
 ['bk_alarm_clock','f1',19.50,4.39,12.30,right,1.0,'prop'],
 ['bk_lamp_geometric','f1',19.50,4.39,15.39,0,.76,'mid'],
 ['bk_chair_360','f1',24.55,3.86,16.40,-PI*.7,[.76,.68,.68],'hero'],
 ['kh_plant_pot','f1',25.35,3.86,12.25,.5,[.58,.78,.58],'mid'],
 ['kh_lamp_iridescent','f1',21.65,4.615,18.92,0,.75,'mid'],

 // Balcón Norte P+1 (6.5..26.2, 8.6..11.4)
 ['bk_armchair_soave_arms','f1',19.72,3.85,9.62,PI-.42,[.88,.76,.74],'hero'],
 ['bk_armchair_soave_arms','f1',21.98,3.85,9.62,PI+.42,[.88,.76,.74],'hero'],
 ['bk_chair_ch29','f1',11.80,3.85,10.00,right,[.52,.80,.48],'hero'],
 ['bk_chair_ch29','f1',13.40,3.85,10.00,left,[.52,.80,.48],'hero'],
 ['ph_coffee_table_round','f1',20.85,3.85,9.73,0,[.76,.444,.76],'mid'],

 // Baños P+1 (Compartido + Invitados)
 ['bespoke_wc_duravit','f1',13.70,4.00,26.42,PI,1.0,'hero'],
 ['bespoke_wc_duravit','f1',17.40,4.00,17.119,PI,1.0,'hero'],
 ['bespoke_towel_stack','f1',14.38,4.747,24.18,left,.80,'prop'],
 ['bk_perfume_dark','f1',14.38,4.747,25.22,left,.52,'prop'],
 ['bespoke_towel_stack','f1',16.22,4.747,14.35,right,.84,'prop'],
 ['bk_perfume_crystal','f1',16.24,4.747,15.85,right,1.0,'prop'],
 ['bk_bathrobe','f1',18.74,4.45,15.25,left,[.38,1.35,.22],'mid'],

 // Distribuidor P+1 (consola minimalista y espejo orgánico apoyados contra el muro oeste X=10.91)
 ['bk_console_lugo','f1',11.12,3.86,21.50,right,[1.35,.78,.38],'hero'],
 ['bk_mirror_organic','f1',10.94,5.08,21.50,right,[1.08,.70,.03],'mid'],
 ['bk_sculpture_couple_book','f1',11.12,4.64,21.50,right,.82,'prop'],
 ['ph_ceramic_vase_01','f1',11.12,4.64,21.02,0,.78,'prop'],

 // ===================== PLANTA +2 — MEGA SUITE (f2 · Y=7.10 / parquet 7.11) =====================
 // Mega Dormitorio Principal (7.8..15.0, 11.8..19.4)
 ['bespoke_master_bed','f2',11.25,7.11,17.95,PI,[2.28,1.04,2.26],'hero'],
 ['bk_armchair_calin','f2',13.65,7.11,14.187,-.86,[.80,.84,.80],'hero'],
 ['bk_pouf_boucle','f2',11.25,7.11,16.15,PI,[1.58,.44,.48],'hero'],
 ['bk_table_round_walnut','f2',13.30,7.11,13.28,0,[.64,.593,.64],'hero'],
 ['bk_sonos_arc','f2',11.25,7.81,12.11,0,[1.20,.088,.12],'mid'],
 ['ph_picture_frame','f2',10.60,7.81,12.15,PI+.25,1.0,'prop'],
 ['bk_lamp_corner_warm','f2',8.18,7.11,12.26,PI*.25,1.0,'mid'],
 ['bk_alarm_clock','f2',9.68,7.66,18.88,PI,1.0,'prop'],
 ['bk_trinket_box','f2',12.84,7.66,18.88,.2,1.0,'prop'],
 ['kh_teacup','f2',12.60,7.66,18.82,.4,1.0,'prop'],
 ['potted_plant_04','f2',12.598,7.81,12.145,.74,1.18,'prop'],
 ['bk_vase_marble','f2',10.20,7.81,12.18,.3,1.05,'prop'],
 ['bk_sculpture_couple_book','f2',11.98,7.81,12.14,.1,.78,'prop'],
 ['ph_potted_plant_01','f2',14.12,7.11,12.62,.5,[.58,1.25,.58],'mid'],
 ['bk_sconce_modern','f2',9.15,8.65,19.12,PI,.92,'mid'],
 ['bk_sconce_modern','f2',13.35,8.65,19.12,PI,.92,'mid'],

 // Mega Baño Spa (3.6..7.8, 11.8..19.4)
 ['bk_bathtub_designer','f2',4.65,7.11,17.15,0,[1.02,.66,2.02],'hero'],
 ['bespoke_wc_duravit','f2',7.66,7.25,12.90,left,1.0,'hero'],
 ['bespoke_laundry_hamper','f2',4.371,7.11,18.632,.28,.96,'mid'],
 ['bk_bathrobe','f2',6.95,7.80,19.22,PI,[.38,1.38,.22],'mid'],
 ['bk_hairdryer','f2',7.32,7.997,16.05,.5,[.24,.10,.24],'prop'],
 ['bespoke_towel_stack','f2',7.32,7.997,18.30,left,.88,'prop'],
 ['bk_perfume_dark','f2',7.34,7.997,17.15,left,.56,'prop'],
 ['bk_perfume_crystal','f2',7.34,7.997,17.32,left,1.0,'prop'],
 ['ph_calathea','f2',4.20,7.11,15.10,.6,[.64,.48,.64],'mid'],

 // Vestidor Principal (3.6..11.2, 19.4..25.0)
 ['bk_pouf_boucle','f2',5.10,7.11,22.20,right,[.78,.45,.56],'hero'],
 // Isla de relojes, gafas y joyería (interior vitrina Y=8.03)
 ['bk_watch_rolex','f2',6.42,8.03,22.00,0,1.0,'prop'],
 ['bk_watch_tissot','f2',6.77,8.03,22.00,.2,1.25,'prop'],
 ['kh_watch_chrono','f2',7.12,8.03,22.00,0,[.055,.075,.075],'prop'],
 ['bk_watch_rolex','f2',7.47,8.03,22.00,.1,1.0,'prop'],
 ['bk_watch_tissot','f2',7.82,8.03,22.00,-.2,1.25,'prop'],
 ['kh_watch_chrono','f2',8.17,8.03,22.00,.1,[.055,.075,.075],'prop'],
 ['kh_sunglasses','f2',6.60,8.03,22.40,.15,1.0,'prop'],
 ['kh_sunglasses','f2',7.30,8.03,22.40,-.1,1.0,'prop'],
 ['bk_trinket_box','f2',7.95,8.03,22.40,.08,1.0,'prop'],
 ['bk_perfume_dark','f2',8.32,8.03,22.40,0,.52,'prop'],
 // Zapatillas de diseño en baldas bajas del vestidor (Y=7.535)
 ...[4.65,5.10,5.55,6.00,6.45,6.90,7.35,9.65,10.15,10.60].map((x,i)=>
   ['kh_sneaker','f2',x,7.535,19.84,i%2?right:left,[.28,.14,.11],'prop']),
 ...[4.85,5.45,6.05,6.65,7.25,8.25,8.85,9.50,10.15].map((x,i)=>
   ['kh_sneaker','f2',x,7.535,24.53,i%2?right:left,[.28,.14,.11],'prop']),
 // Prendas de cashmere dobladas en módulo bajo ventana Sur (Y=7.92)
 ...[5.05,5.75,6.45,7.15].map(x=>['bespoke_folded_wardrobe','f2',x,7.92,24.53,PI,.92,'prop']),

 // Distribuidor P+2 (11.2..15.0, 19.4..25.0)
 ['ceramic_vase_03','f2',11.56,7.90,22.07,-.24,.84,'prop'],
 ['ph_bronze_ray','f2',11.56,7.90,21.62,right,.36,'prop'],
 ['bk_open_book','f2',11.56,7.90,22.48,right,.78,'prop'],
 ['kh_lamp_iridescent','f2',11.56,7.90,22.68,0,.72,'mid'],

 // Mega Terraza Panorámica (15.0..26.2, 11.8..19.4 · Y=7.10)
 ['bespoke_terrace_sofa_l','f2',18.25,7.10,15.60,0,[2.60,.82,4.22],'hero'],
 ...[12.6,14.5,16.4].map(z=>['bespoke_kettal_lounger','f2',23.40,7.10,z,0,1.0,'hero']),
 ['bk_table_toco','f2',22.904,7.10,13.55,PI,[.54,.50,.54],'hero'],
 ['potted_plant_04','f2',22.904,7.60,13.55,.04,.92,'prop'],
 ['bk_table_toco','f2',22.904,7.10,15.45,PI,[.54,.50,.54],'hero'],
 ['bk_wine_set','f2',22.904,7.60,15.45,.5,1.0,'prop'],
 ['bk_sofa_leather_cream','f2',22.90,7.10,18.70,PI,[2.25,.76,.88],'hero'],
 ['bk_table_outdoor_modern','f2',22.90,7.10,17.72,0,[1.05,.38,.58],'hero'],
 ['ph_potted_plant_02','f2',25.20,7.10,13.45,.8,[.64,.88,.64],'mid'],
 ['ph_succulent','f2',16.20,7.46,19.00,0,[.55,.24,.42],'prop'],
]

// Sólidos colisionables (registrados en e.solids para el modo paseo en primera persona)
const solid=new Set([
 'bespoke_minotti_sofa_l','bespoke_terrace_sofa_l','bespoke_master_bed','bespoke_guest_bed',
 'bespoke_kettal_lounger','bespoke_gaming_chair','bespoke_cinema_camera','bespoke_studio_softbox',
 'bespoke_garage_cabinet','bespoke_gym_treadmill','bespoke_gym_bike','bespoke_gym_dumbbells',
 'bk_sofa_wade','bk_sofa_vip_led','bk_sofa_cotton','bk_sofa_leather_cream',
 'bk_armchair_calin','bk_armchair_soave_arms','bk_armchair_soave','bk_chair_teo','bk_chair_ch29',
 'bk_chair_360','bk_chair_office','bk_stool_tauari','bk_stool_bar','bk_pouf_boucle','bk_bench_marina',
 'bk_table_noguchi','bk_table_flatiron','bk_table_round_walnut','bk_table_toco',
 'bk_table_glass_modern','bk_table_outdoor_modern','bk_table_imperial_black','bk_console_lugo',
 'bk_bathtub_designer','bk_bugatti_chiron','bk_ferrari_12cilindri','bk_arcade_cabinet','bk_edrums'
])

// Modelos con luminarias conectables al sistema domótico por estancia
const LUMINOUS=new Set([
 'desk_lamp_arm_01','bespoke_ps5_console','bespoke_dj_deck','bk_lamp_corner_rgb',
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
 // Dirección artística: Lujo Contemporáneo Italiano Acromático + Calidez Mineral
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
   if(n.includes('plane.021')||n.includes('plane.022')){mat.map=null;mat.color.setHex(0x0b0f18);mat.roughness=.06;mat.metalness=.36;mat.envMapIntensity=1.9;mat.needsUpdate=true}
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

async function load(id){
 const gltf=await source.loadAsync(keyOf(id))
 let root=gltf.scene
 if(FIRST_CHILD.has(id)&&root.children.length>1){
   const single=new T.Group()
   single.add(root.children[0])
   root=single
 }
 const wrapper=new T.Group()
 if(PRE_ROT[id]){
   const [rx,ry,rz]=PRE_ROT[id]
   root.rotation.set(rx,ry,rz)
 }
 wrapper.add(root)
 wrapper.updateMatrixWorld(true)
 const bounds=new T.Box3().setFromObject(wrapper,true)
 const size=bounds.getSize(new T.Vector3())
 if(size.toArray().some(v=>!Number.isFinite(v)||v<.001||v>15))throw Error('Escala incorrecta de '+id+': '+size.toArray().join(','))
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
 mergeByMaterial(wrapper)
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
 const ids=[...new Set(layout.map(p=>p[0]))],assets=new Map(),failures=[]
 const queue=[...ids]
 async function worker(){
  while(queue.length){
   const id=queue.shift()
   try{assets.set(id,await load(id))}
   catch(error){failures.push(id);console.warn('Modelo no disponible',id,error)}
  }
 }
 if(!e.basic)await Promise.all(Array.from({length:6},worker))
 for(const [id,piece] of e.models.reserves)if(assets.has(id))piece.removeFromParent()
 e.models.reserves.length=0
 e.catalog={assets:[...assets.keys()],placed:[],failures}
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
     const bounds=new T.Box3().setFromObject(g,true),a=bounds.min,b=bounds.max
     e.catalog.placed.push({id,floor,x,y,z,tier,bounds})
     e.propGroups.push({g,id,tier,room:guessRoom(floor,x,z),pos:new T.Vector3(x-15,y,z-17),floor})
     if(solid.has(id))e.solids.push({floor,x1:a.x+15,x2:b.x+15,z1:a.z+17,z2:b.z+17,lo:a.y,hi:b.y,name:id})
     if(LUMINOUS.has(id)){
       const room=guessRoom(floor,x,z)
       g.traverse(o=>{
         if(!o.isMesh)return
         const mn=(o.material.name||'').toLowerCase()
         const isLight=o.material.emissiveMap||mn.includes('light')||mn.includes('bulb')||mn.includes('emiss')||mn.includes('led')||mn.includes('filament')||mn.includes('material.002')
         if(!isLight)return
         const mat=o.material=o.material.clone()
         const col=id==='bk_lamp_corner_rgb'?(room==='p1_gaming'?0xf97316:0xa855f7):id==='bespoke_ps5_console'?0x38bdf8:id==='bespoke_dj_deck'?0x38bdf8:0xffe2b8
         mat.emissive.setHex(col)
         e.channels.set('ledWarm/'+room+'/'+id+'_'+(lIdx++),{mat,room,power:id.includes('corner')?2.1:1.5,glow:mat.emissive.clone(),color:mat.color.clone()})
       })
     }
   }
 }
}
