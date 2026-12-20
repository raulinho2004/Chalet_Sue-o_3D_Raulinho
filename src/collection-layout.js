// Coordenadas métricas del proyecto. Cada fila usa ancho, alto y fondo locales.
// El eje +Z de cada pieza ya corregida indica su frente.
const P=Math.PI,R=P/2,L=-R
export const goal={x:25.2,z:30.5,base:.002,w:4.60,h:2.10,d:1.64,yaw:L}
export function additions(e){
 const rows=[]
 let floor='f-1',level=-3
 const at=(id,x,z,w,h,d,angle=0,base=level,tier='mid')=>rows.push([id,floor,x,base,z,angle,[w,h,d],tier])
 const prop=(id,x,y,z,w,h,d,angle=0)=>at(id,x,z,w,h,d,angle,y,'prop')
 // Club. Entre los bordes de las mesas quedan 1,15 m libres.
 at('club_pool_table',6.70,12.30,2.78,.895,1.58,0,-3,'hero')
 at('club_ping_pong_table',10.61,12.30,2.74,.94,1.56,0,-3,'hero')
 at('club_foosball_table',7.1,15,1.52,.965,1.12)
 at('club_pinball_01',9.85,15,.72,1.82,1.33)
 at('club_pinball_02',11.05,15,.72,1.83,1.33)
 at('club_dj_controller',3.98,13.2,1.46,.148,.60,L,-1.96)
 for(const z of [12.065,14.335]){
  at('club_pa_speaker',3.98,z,.41,1.06,.40,R)
  at('club_moving_head_light',3.98,z,.28,.38,.26,R,-1.94)
 }
 at('club_disco_ball',4.5,13.2,.60,.84,.60,0,-.99)
 for(const x of [3.5,4.35,5.2])at('club_bar_stool',x,15.82,.49,.95,.48,0)
 at('club_bar_stool',6.22,17.90,.49,.95,.48,L)
 at('club_mini_fridge',3.35,17.63,.66,.82,.59,R)
 for(const y of [1.265,1.695,2.115])prop('club_liquor_bottles_pack',2.74,y-3,18,1.97,.34,.166,R)
 prop('club_beer_tap',5.40,-1.88,17.6,.18,.44,.17,L)
 prop('club_cocktail_shaker',4.66,-1.88,16.75,.10,.245,.1)
 prop('club_chess_set',12.20,-2.23,15,.66,.158,.66)
 for(const x of [4.71,4.87,5.03,5.19])prop('club_billiard_cue',x,-2.425,10.799,.032,1.35,.032)
 at('club_linear_pendant',6.7,12.3,1.8,.91,.103,0,-1.066)
 at('club_neon_bar_sign',4.30,19.61,2.1,1.01,.07,P,-1.56)
 at('club_luxury_sofa_black',9.29,18.86,4.10,.88,1.22,P,-2.963,'hero')
 at('club_marble_coffee_table',9.32,17.28,.79,.403,1.55,R,-2.963)
 // Gimnasio, patio y sala de instalaciones
 at('gym_treadmill',21.40,11.73,2.16,1.59,1.04,P)
 at('gym_spin_bike',21.20,13.75,.57,1.25,1.22,L)
 at('gym_cable_machine',14.22,13.34,2.23,2.30,1.21,R)
 at('gym_squat_rack',16.64,11.53,1.39,2.22,1.38)
 at('gym_dumbbell_rack',18.88,10.61,2.32,1.11,.58)
 at('gym_weight_bench',17.51,13.36,1.57,.96,.93,R)
 at('gym_punching_bag',15.2,15.6,.50,2.02,.50,0,-2.17)
 for(let i=0;i<3;i++)prop('gym_kettlebell',19.28+i*.322,-3,14.40,.207+i*.02,.233+i*.023,.16)
 at('gym_yoga_mat',19.6,15.32,1.82,.032,.72)
 at('gym_water_dispenser',22.53,16.2,.46,1.4,.51,P)
 at('gym_led_wall_clock',18.94,10.25,.86,.37,.056,0,-.92)
 at('patio_potted_tree',27.90,13.85,1.26,2.04,1.26,0,-2.76)
 at('hall_abstract_sculpture',13.84,17.42,.61,1.34,.40,0)
 for(const x of [11.4,14,16.6])at('tech_sand_filter_tank',x,5.20,.96,1.64,.96,0,-4.35)
 for(const x of [12.69,15.29])at('tech_water_pump',x,5.07,.58,.48,.69,0,-4.35)
 for(let i=0;i<4;i++)at('tech_tesla_powerwall',10.65+i*1.49,3.453,.88,1.36,.26,0,-4.17)
 at('tech_electrical_panel',16.73,3.554,.65,.78,.46,0,-3.82)
 at('tech_fire_extinguisher',17.65,6.49,.31,.63,.24,L,-4.35)
 for(const x of [11.55,16.73])at('tech_led_batten_lights',x,5.22,2.33,.048,.3,0,-2.10)
 at('patio_modular_bench',25.22,15.32,2.1,.90,.63,P,-2.974)
 // Los accesorios se referencian a la cara del revestimiento, no al eje del muro.
 for(const [f,y,x,z,w,r,wx,wz,wr,tx,tz,tr] of [
 ['f-1',-3,22.65,19.28,2.38,L,21.04,22.91,P,19.154,20.23,R],
 ['f0',.35,21.95,19.95,1.65,0,19.15,22.8,R,19.045,21.3,R],
 ['f1',3.85,14.65,24.70,1.55,L,13.70,26.412,P,11.4,23.296,0],
 ['f1',3.85,15.96,15.10,2.05,R,17.4,17.11,P,18.895,14.1,L],
 ['f2',7.1,7.66,17.64,2.42,L,7.652,12.9,L,6.2,19.295,P]]){
  floor=f
  function local(id,a,b,h,W,H,D){at(id,x+a*Math.cos(r)+b*Math.sin(r),z-a*Math.sin(r)+b*Math.cos(r),W,H,D,r,y+h,'mid')}
  local('spa_bathroom_vanity',0,.285,.36,w-.02,.48,.55)
  for(const a of f==='f2'?[-.56,.56]:[0]){
   local('bath_vessel_sink',a,.357,.897,.49,.128,.401)
   local('bath_modern_faucet',a,.127,.897,.067,.265,.22)
  }
  local('bath_soap_dispenser',w*.405,.30,.897,.084,.173,.089)
  local('bath_folded_towels',-w*.405,.324,.897,.295,.138,.317)
  // El original tiene la salida de desagüe hacia +Z, en la cara opuesta a la taza.
  at('bath_wall_hung_toilet',wx+.29*Math.sin(wr),wz+.29*Math.cos(wr),.397,.729,.574,wr+P,y+.158)
  at('bath_heated_towel_rail',tx+.086*Math.sin(tr),tz+.086*Math.cos(tr),.54,1.17,.155,tr,y+.62)
  at('spa_hanging_towels_rail',tx+.20*Math.sin(tr),tz+.20*Math.cos(tr),.34,.64,.082,tr,y+1.12)
 }
 // El cabezal está orientado desde el muro hacia el interior de cada ducha.
 for(const [f,y,x,z,r] of [['f0',.35,22.95,23.1,L],['f1',3.85,11.004,25.45,R],['f1',3.85,17.4,11.634,0],['f2',7.10,3.824,13.10,R]]){
   floor=f;at('spa_rain_shower',x+.365*Math.sin(r),z+.365*Math.cos(r),.37,.26,.73,r,y+2.10)
 }
 // Planta baja
 floor='f0';level=.36
 at('living_sofa_l_berto',19.65,16.08,4.14,.91,2.52,R,.39,'hero')
 for(const [x,z,r] of [[17.72,14,R],[17.72,18.1,R],[23.97,13.63,L],[23.91,18.39,L]])at('living_tower_speaker_51',x,z,.30,1.26,.36,r)
 at('living_modern_fireplace',22.54,13.11,.81,2.77,.82,L,.78)
 at('living_smart_tv_oled',24.47,16,2.63,1.50,.057,L,1.41,'hero')
 at('living_arc_floor_lamp',18.14,18.96,.79,1.99,.91,-.76)
 at('living_round_coffee_table',21.98,15.46,.78,.62,.78)
 at('living_modern_coffee_table',21.78,16.62,1.09,.395,1.09)
 prop('living_tv_remote',22.08,.755,16.82,.065,.016,.224,-.22)
 at('living_abstract_wall_art',21.31,19.623,1.13,.48,.034,P,1.04)
 prop('living_ceramic_vase_04',23.53,.893,19.43,.17,.35,.17,P)
 prop('living_books_encyclopedia',23.6,.442,19.44,.63,.24,.192,P)
 at('dining_marble_table',14.85,16,4.01,.785,2.04,R,.36,'hero')
 at('dining_linear_chandelier',14.85,16,2.68,1.016,.226,R,2.523)
 for(const z of [14.5,15.5,16.5,17.5])for(const side of [-1,1]){
  at('dining_chair_modern',14.85+1.4*side,z,.538,.833,.539,-side*R)
  // El GLB trae los mangos y el vaso al revés. Reflejar sólo la profundidad
  // local conserva el tenedor a la izquierda y el cuchillo a la derecha.
  prop('dining_tableware_set',14.85+.68*side,1.147,z,-.445,.151,.715,side<0?P:0)
 }
 prop('dining_candle_holders',14.85,1.151,16.18,.34,.33,.13)
 at('kitchen_french_door_fridge',9.38,19.13,1.046,2.15,.88,P)
 at('kitchen_induction_cooktop',11.06,16,1.04,.037,.66,R,1.31)
 at('kitchen_range_hood',11.06,16,1.12,1.09,.77,L,2.46)
 at('kitchen_sink_faucet',7.20,16,.838,.615,.612,R,1.112)
 at('kitchen_espresso_machine',7.93,19.12,.397,.426,.47,P,1.33)
 for(const z of [14.7,15.55,16.45,17.3])at('kitchen_counter_stool',12.12,z,.48,.965,.48,L)
 prop('kitchen_toaster',7.26,1.33,17.406,.36,.19,.207,R)
 prop('kitchen_electric_kettle',7.30,1.33,16.946,.18,.265,.182,R)
 prop('kitchen_stand_mixer',7.24,1.33,14.42,.253,.376,.39,R)
 prop('kitchen_knife_block',7.24,1.33,15.128,.193,.292,.203,R)
 prop('kitchen_dutch_oven',11.07,1.347,15.83,.355,.258,.28)
 prop('kitchen_fruit_bowl',8.48,1.33,19.053,.42,.23,.42)
 prop('kitchen_cake_dessert',11.03,1.31,14.97,.30,.096,.30)
 at('foyer_modern_ceiling_lamp',12.40,23.20,.69,1.07,.69,0,2.474)
 at('foyer_console_table',10.40,24.6,1.69,.805,.431,R)
 at('foyer_entry_bench',14.20,24.40,1.42,.47,.46,L)
 at('foyer_round_mirror',10.18,24.60,1.23,1.23,.056,R,1.355)
 at('foyer_coat_stand',14.18,25.81,.46,1.76,.46)
 // Garaje, lavandería y trastero
 for(const x of [4.5,7.8])at('garage_ev_wallbox',x,20.017,.30,.46,.184,0,1.295)
 at('garage_tool_cabinet',2.854,23.2,1.79,.93,.55,R)
 at('garage_pressure_washer',2.94,25.64,.52,.79,.53,R)
 at('garage_alloy_wheel',2.84,24.63,.24,.64,.64)
 at('garage_road_bike',9.66,21.35,1.77,1.04,.44,L,1.86)
 at('garage_floor_jack',3.01,21.15,1.08,.53,.30,R)
 prop('garage_racing_helmet',2.82,1.29,23.81,.275,.305,.36,R)
 prop('garage_cordless_drill',2.86,1.29,22.66,.25,.245,.093,R)
 prop('garage_ratchet_wrench',2.94,1.29,23.17,.052,.281,.05,R)
 at('garage_tire_pump',2.89,22.014,.24,.57,.17,R)
 prop('garage_leather_care_can',2.83,1.29,23.48,.088,.211,.088)
 for(const x of [3.75,4.48])at('laundry_washing_machine',x,15.51,.64,.862,.621,P)
 at('laundry_ironing_board',4.31,12.85,1.38,.93,.48)
 at('laundry_cordless_vacuum',6.17,14.54,.257,1.16,.245,L)
 at('laundry_hamper',2.88,15.32,.447,.64,.46)
 prop('bath_folded_towels',4.15,1.275,15.48,.363,.14,.319)
 at('storage_steel_shelves',6.17,17.86,2.51,2.33,.53,L)
 at('storage_suitcase',3.53,16.85,.48,.837,.32)
 at('storage_suitcase',4.12,16.85,.39,.662,.28)
 // Producción musical
 floor='f1';level=3.86
 at('music_electric_guitar_fender',9.81,14.60,.347,1.057,.084,L,4.889)
 at('music_electric_guitar_lespaul',9.81,15.50,.367,1.065,.084,L,4.888)
 at('music_electric_bass_fender',9.81,13.70,.349,1.22,.084,L,4.72)
 at('music_ukulele',9.812,16.40,.224,.646,.08,L,5.096)
 at('music_guitar_amp_marshall',9.48,15.05,.72,.69,.36,L)
 at('music_midi_keyboard',7.90,12.666,1.25,.126,.396,0,4.615)
 for(const [x,r] of [[7.04,.24],[8.76,-.24]])at('music_studio_monitor_yamaha',x,12.245,.23,.361,.244,r,4.615)
 prop('music_audio_interface_motu',7.025,4.615,12.618,.334,.083,.194)
 at('music_studio_microphone',3.39,13.99,.39,1.746,.39,.635)
 at('music_ultrawide_monitor',7.90,12.188,1.17,.68,.283,0,4.615)
 prop('music_studio_headphones',8.799,4.615,12.60,.251,.286,.187)
 at('music_turntable_technics',9.52,16.18,.49,.143,.39,L,4.57)
 for(const z of [12.13,12.86,13.59])at('music_acoustic_panel',2.635,z,.665,1.47,.08,R,4.66)
 at('music_drum_kit_tama',4.24,12.74,1.78,1.36,1.16,.42)
 at('music_sheet_stand',4.34,14.018,.515,1.256,.28,P)
 at('av_ergonomic_chair',7.9,13.395,.70,1.19,.68,P)
 // Plató y mesa de edición
 at('av_cinema_camera_red8k',5.4,23.10,.292,.274,.512,L,5.198)
 for(const z of [21.30,24.90])at('av_studio_softbox',4.7,z,.704,2.21,.730,L+(z<23?.88:-.88))
 at('av_boom_microphone',3.61,23.10,.082,.48,.052,L,6.09)
 at('av_director_chair',6.73,23.24,.65,1.22,.496,L)
 prop('av_mac_studio',10.028,4.615,22.8,.207,.10,.207,L)
 prop('av_elgato_stream_deck',9.702,4.615,22.16,.208,.087,.164,L)
 for(const z of [22.08,22.238,22.39])prop('av_camera_lens',9.96,4.615,z,.112,.166,.112)
 prop('av_dji_mini_3_pro',9.768,4.615,23.486,.30,.10,.30)
 at('av_ring_light',7.46,21.32,.532,1.86,.497,L+.42)
 for(const x of [7.6,8.37])at('av_pelican_flight_case',x,20.55,.62,.285,.437)
 prop('av_clapperboard',7.6,4.145,20.55,.334,.28,.049)
 at('av_ergonomic_chair',9.119,22.8,.685,1.175,.68,R)
 // Gaming
 at('gaming_chair_pro',11.61,14.40,.769,1.31,.751,L)
 for(const s of [-1,0,1])at('gaming_curved_monitor',10.55+Math.abs(s)*.115,14.40+s*.765,.75,.479,.173,R+.305*s,4.618)
 at('gaming_pc_rgb_tower',10.72,13.068,.26,.552,.514,R,4.618)
 prop('gaming_keyboard_rgb',10.93,4.626,14.46,.471,.034,.15,R)
 prop('gaming_mouse_wireless',10.94,4.626,14.059,.101,.05,.136,L)
 at('gaming_ps5_console',10.71,15.796,.118,.398,.281,R,4.618)
 prop('gaming_ps5_dualsense',10.972,4.618,15.758,.169,.069,.112,R)
 prop('gaming_mic_quadcast',10.984,4.618,13.74,.117,.251,.135,R)
 prop('gaming_headset',10.95,4.618,15.193,.218,.233,.162,R)
 prop('gaming_webcam_insta360',10.525,5.097,14.4,.109,.099,.085,R)
 at('gaming_nanoleaf_panels',10.232,14.4,1.36,.62,.035,R,5.425)
 for(const z of [13.39,15.529])prop('gaming_razer_speakers',11.05,4.618,z,.116,.172,.143,R)
 at('gaming_bean_bag_pouf',13.60,15.26,1.15,.621,1.15)
 const cubbies=[
 ['kallax_books_magazines',.67,.29,.26],['gaming_nintendo_switch',.373,.065,.185],['gaming_xbox_series_x',.15,.314,.15],['gaming_vr_quest2',.40,.19,.247],['kallax_books_magazines',.66,.28,.266],
 ['kallax_helmet_mandalorian',.325,.359,.326],['kallax_funko_deadpool',.185,.294,.168],['kallax_f1_mclaren',.486,.119,.201],['kallax_funko_harrypotter',.188,.31,.16],['kallax_helmet_stormtrooper',.318,.347,.326],
 ['kallax_bearbrick_toy',.15,.332,.119],['kallax_books_magazines',.64,.253,.236],['kallax_playstation_light',.568,.146,.11],['kallax_retro_gameboy',.257,.185,.094],['kallax_dark_astronaut',.15,.38,.145],
 ['kallax_books_magazines',.61,.255,.236],['gaming_vr_quest2',.42,.19,.244],['kallax_bearbrick_toy',.196,.413,.162],['gaming_nintendo_switch',.448,.081,.21],['kallax_books_magazines',.60,.24,.22]]
 cubbies.forEach(([id,w,h,d],i)=>prop(id,15.294,3.895+Math.floor(i/5)*.59375,12.478+(i%5)*.911,w,h,d,L))
 // Invitados y distribuidor
 at('guest_double_bed_berto',20.47,14,1.97,1.055,2.23,R,3.88,'hero')
 at('guest_modern_desk',22.31,18.95,2.416,.755,.78,P)
 at('guest_pro_display_xdr',22.30,19.023,.758,.566,.246,P,4.615)
 for(const z of [12.3,15.39])at('bedroom_nightstand',19.50,z,.53,.53,.47,R)
 at('guest_modern_cabinet',25.64,16.58,1.66,.91,.585,L)
 for(let i=0;i<5;i++)prop(i%2?'closet_hanging_shirt':'closet_hanging_jacket',25.733,4.889,18.165+i*.18,.458,.99,.14,0)
 prop('closet_neutral_sneakers',25.733,4.37,18.29,.257,.185,.32,L)
 prop('closet_folded_clothes',25.733,4.37,18.76,.321,.315,.359,L)
 at('hall_hanging_frame',9.45,17.523,.62,.884,.037,0,5.06)
 // Ático. El plano de apoyo del dormitorio sube con la alfombra.
 floor='f2';level=7.11
 at('master_king_bed',11.25,17.955,2.29,1.08,2.21,P,7.124,'hero')
 for(const x of [9.67,12.83]){
  at('bedroom_nightstand',x,18.86,.576,.55,.44,P)
  prop('bedroom_bedside_lamp',x-.113,7.66,18.905,.233,.405,.165,P)
 }
 at('bedroom_tv_console',11.25,12.169,2.85,.70,.446)
 at('bedroom_reading_armchair',13.65,14.187,.836,.815,.864,-.86)
 prop('bedroom_wireless_charger',9.81,7.66,18.77,.16,.098,.067,P)
 prop('master_standing_frame',10.40,7.81,12.131,.177,.239,.062)
 at('spa_white_bathtub',4.78,17.15,2.14,.886,1.142,R)
 at('dressing_drawer_cabinet',4.08,21.98,1.07,1.78,.44,R)
 at('dressing_modern_ottoman',5.1,22.2,.78,.453,.561)
 for(const [x0,x1,z,angle] of [[4.3,7.8,19.84,0],[9.3,10.95,19.84,0],[7.70,10.95,24.53,P]]){
   const count=Math.ceil((x1-x0)/1.1),w=(x1-x0)/count
   for(let j=0;j<count;j++){
    const x=x0+(j+.5)*w
    for(const dir of [-1,1])prop(dir===1?'closet_neutral_sneakers':'closet_chelsea_boots',x+dir*w*.235,7.535,z,.248,.175,.312,angle)
    for(let i=0;i<4;i++)prop(i%2?'closet_hanging_shirt':'closet_hanging_jacket',x+(i-1.5)*w/4,8.239,z,.458,.99,.14,R)
   }
 }
 for(const [i,x] of [5.10,5.46,6.14,6.54,7.168].entries())prop(i===4?'closet_modern_backpack':i===0?'closet_luxury_handbag':'closet_folded_clothes',x,7.915,24.53,.312,.362,.368,P)
 for(const x of [4.857,5.317,5.95,6.4,6.94,7.42])prop('closet_neutral_sneakers',x,7.535,24.53,.28,.186,.31,P)
 prop('closet_watch_box',8.23,8.154,22.22,.11,.182,.119)
 prop('foyer_marble_sculpture',11.56,7.90,21.74,.224,.444,.271,R)
 at('stairs_saturno_chandelier',16.92,23.14,.71,2.12,.71,0,7.973,'hero')
 // Solárium y terraza
 for(const z of [12.6,14.5,16.4])at('ext_sun_lounger',23.40,z,.812,.654,2.108,R,7.10)
 for(const z of [13.55,15.45])at('living_round_coffee_table',22.904,z,.584,.511,.584,0,7.1)
 at('ext_outdoor_sofa',18.95,15.55,3.43,.816,3.92,P,7.121,'hero')
 at('ext_fire_pit_table',16.55,15.8,1.05,.51,1.55,0,7.10)
 for(const [x,z] of [[15.5,13],[15.5,18.2],[24.76,16.87]])at('ext_outdoor_lantern',x,z,.245,.532,.179,0,7.10)
 at('ext_agave_planter',24.66,18.43,.599,.851,.599,0,7.10)
 // Exterior
 floor='ext';level=.35
 at('ext_bbq_grill',9.42,10.10,1.61,1.27,.766,P)
 at('kitchen_sink_faucet',10.85,10.10,.66,.49,.5,P,1.046)
 at('ext_outdoor_dining_table',14.60,10.1,3.13,.775,1.373)
 at('ext_patio_heater',17.12,10.91,.56,1.28,.558)
 at('ext_outdoor_sofa',20.05,10.041,3.42,.84,2.99,P,.35,'hero')
 level=.05
 for(const z of [3.3,5,6.7])at('ext_sun_lounger',4.30,z,.787,.64,2.06,R)
 at('ext_cantilever_parasol',6.60,5,3.09,2.79,3.47)
 at('ext_agave_planter',25.52,7.132,.616,.91,.616,0,.003)
 at('ext_outdoor_shower',25.216,4.865,1.16,2.36,1.05,L)
 at('ext_pool_ladder',18.381,7.347,.646,1.528,.564,P,-.896)
 at('ext_pool_float',14.79,4.7,1.22,.88,1.176,.58,-.157)
 at('ext_smart_intercom',14.15,34.091,.108,.203,.07,0,1.142)
 at('ext_security_camera',10.687,26.883,.211,.165,.312,0,3.015)
 at('ext_football_goal',goal.x,goal.z,goal.w,goal.h,goal.d,goal.yaw,goal.base,'hero')
 at('ext_soccer_ball',21.29,30.38,.22,.22,.22,0,.002)
 at('ext_drying_rack',1.4,15.4,1.642,1.17,.648,R,.053)
 floor='roof'
 for(const z of [14,17.2])for(let i=0;i<7;i++)at('roof_solar_panel_array',5.825+i*1.9,z,1.65,.124,2.005,0,10.542,'hero')
 for(const x of [5.4,7.65])at('roof_hvac_aircon_unit',x,23.41,1.267,1.183,.613,0,10.45)
 at('roof_solar_inverter',4.266,23.39,.476,.75,.197,R,10.45)
 // Tomas, iluminación y detección. Las placas siguen la cara exterior de la pared.
 for(const k of e.keys){
  floor=k.floor;const [x,y,z]=k.at,r=k.angle
  prop('arch_light_switch',x,y-.054,z,.114,.108,.021,r)
  prop('arch_wall_socket',x,y-.817,z,.088,.134,.021,r)
  if(['p0_foyer','p1_dist','bm_dist','p2_foyer','p0_living'].includes(k.id))prop('arch_smart_thermostat',x,y+.327,z,.147,.147,.032,r)
 }
 for(const [f,y,points] of [
 ['f-1',-.15,[[5.21,14.38],[9,16.57],[15.1,11.8],[19.1,14.4],[14.72,18.39],[20.76,19.82]]],
 ['f-1',-.70,[[14.6,8.62]]],
 ['f0',3.55,[[4.4,13.8],[4.4,18],[8.95,16.7],[19.2,15.4],[6.19,24],[12.35,21.87],[20.88,21.07]]],
 ['f1',6.75,[[6.2,15.7],[12.44,14.93],[17.04,15.56],[23.36,15.19],[10.78,18.62],[13.17,18.62],[16.61,18.62],[12.73,21.7],[8.36,24],[13.26,24.29]]],
 ['f2',10.10,[[5.75,15.47],[10.21,15.15],[6.65,21.07],[12.78,21.51]]]
 ]){
  floor=f
  for(const [x,z] of points){
   prop('arch_smoke_detector',x,y-.046,z,.164,.043,.164)
   for(const s of [-1,1])prop('arch_recessed_spotlight',x+s*.784,y-.028,z,.134,.024,.134)
  }
 }
 return rows
}
