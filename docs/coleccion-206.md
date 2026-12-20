# Villa Sitges Voladizo · Colección instalada

Los 206 modelos nuevos se combinan con 70 piezas de catálogo anteriores. Hay 276 archivos de modelo en la web. Las 63 referencias anteriores retiradas se mantienen en `archivo-v1/coleccion-anterior`. La carpeta de trabajo `nuevos_modelos_3d` conserva el catálogo, la atribución y el manifiesto SHA-256. Los originales binarios están en la carpeta hermana `../Villa-339-fuentes` y en la revisión Git 3834bcc.

## Proceso y comprobaciones

Se inspeccionaron las vistas de orientación de las piezas y se revisaron las ubicaciones en el visor. Los 206 modelos suman 146,18 MiB después del tratamiento. De 18.977.841 triángulos contabilizados al leer las mallas se pasa a 3.853.835 antes de instanciar. No incluye geometría previa ni repeticiones. La cifra original del catálogo difiere en un triángulo. Las piezas menores llegan a 24.005 triángulos y las mayores a 66.055. La altura de base y el centrado se corrigen al cargar. La orientación y las dimensiones en metros quedan en `src/furniture.js` y `src/collection-layout.js`. Las coordenadas mundiales de cada caja de la escena figuran en `tests/qa339.json` como mínimos y máximos de X, Y, Z.

Se reutilizan las mallas en las copias. Los modelos con anclajes móviles siguen las bisagras de puertas y hornos y los ejes de las cortinas. Las texturas se limitan a 384, 512 o 1024 px según el uso. Los mapas de normales, oclusión y metal/rugosidad se guardan en WebP sin pérdida tras el escalado. El visor usa el decodificador Draco incluido en la web.

Para repetir la conversión desde la raíz, instalar las dependencias de desarrollo aisladas con `pnpm --dir tools/coleccion install` y ejecutar `node tools/coleccion/optimize.mjs`. También se pueden indicar identificadores concretos separados por espacios. El proceso escribe la nueva previsualización en `tests/previews/` y las medidas en `tests/optim/`. Revisar antes de promover a `public/collection`. El comando `node tests/new-probe.mjs` inspecciona la colección instalada. Consultar `tests/glb_orient_1.jpg` a `tests/glb_orient_5.jpg` para la primera revisión.

## Procedencia

Las licencias corresponden al catálogo recibido. No se ha revisado el derecho de redistribución individual. Esta edición está destinada al uso local. Los modelos con cláusulas NC, ND, SA o condiciones de plataforma requieren revisión antes de publicar o entregar archivos a terceros. Los créditos completos se conservan en `public/collection/CREDITOS.txt`.

| Estancia | Modelo y enlace de origen | Autor | Licencia declarada | Triángulos antes | Después | KiB | Textura máx. |
|---|---|---|---|---:|---:|---:|---:|
| all_5_baths | [bath_wall_hung_toilet](https://sketchfab.com/3d-models/sensia-bffb5f64a5584cf08db231600f657639) | eltayerkebulan (@eltayerkebulan) | CC Attribution | 635196 | 64991 | 596.5 | 1024 |
| all_5_baths | [bath_vessel_sink](https://sketchfab.com/3d-models/ristatm-aeabd812ab7b4989a48b8838cd1d7ee1) | eltayerkebulan (@eltayerkebulan) | CC Attribution | 14306 | 14306 | 118.6 | 512 |
| all_5_baths | [bath_modern_faucet](https://sketchfab.com/3d-models/bathroom-faucet-5458afa4a1a744f4a20152ae582bf5db) | Sristaps3D (@Sristaps3D) | CC Attribution | 45264 | 22499 | 114.0 | 384 |
| all_5_baths | [bath_heated_towel_rail](https://sketchfab.com/3d-models/heated-towel-rail-b3636221263546c4ae457b54de6e5d39) | nester1279 (@nester1279) | CC Attribution | 194752 | 22500 | 77.0 | 512 |
| all_5_baths | [bath_soap_dispenser](https://sketchfab.com/3d-models/soap-dispenser-73b1e052e89b4a37a95c72d6798e5e51) | KaramellGlass (@BlueHour) | CC Attribution | 1052 | 1052 | 7.0 | 512 |
| all_5_baths | [bath_folded_towels](https://sketchfab.com/3d-models/folded-towel-set-e19a76c4c94a4412be6e858fa8e14716) | paikfest (@paikfest) | CC Attribution | 6006 | 6006 | 618.3 | 512 |
| all_5_baths | [spa_rain_shower](https://sketchfab.com/3d-models/black-wall-mounted-rain-shower-head-c53e1ce5141841fd8e9ec3ab626565ba) | jaimeospina.82 (@jaimeospina.82) | CC Attribution | 199884 | 22500 | 126.9 | 512 |
| all_5_baths | [spa_bathroom_vanity](https://sketchfab.com/3d-models/sink-and-vanity-6e20541ed8f543b28d2e71aef79b7b5e) | Timothy Ahene (@timothyahene) | CC Attribution | 8032 | 1196 | 2141.5 | 1024 |
| all_5_baths | [spa_hanging_towels_rail](https://sketchfab.com/3d-models/towel-rail-c0ec4981fc8a44e3a3ca5fc80633ebde) | Lonk (@lonkplus) | CC Attribution | 89260 | 22550 | 1234.8 | 512 |
| arquitectura_global | [arch_light_switch](https://sketchfab.com/3d-models/switch-outlet-71b60a1ad5ba4e8497a4d4416c0d686b) | Seven.Four (@seven.four) | CC Attribution | 7670 | 7670 | 19.2 | 384 |
| arquitectura_global | [arch_wall_socket](https://sketchfab.com/3d-models/electrical-wall-outlet-a19e89cfc54047bb965e1b3d6983301c) | sacapuntas (@Sacapuntas96) | CC Attribution | 3461 | 3461 | 14.0 | 384 |
| arquitectura_global | [arch_door_handle](https://sketchfab.com/3d-models/cc0-door-handle-3-0f4459df86af469dad41c5d025973d87) | plaggy (@plaggy) | CC0 1.0 / CC Attribution | 766 | 766 | 148.1 | 384 |
| arquitectura_global | [arch_recessed_spotlight](https://sketchfab.com/3d-models/light-fixture-ceiling-recessed-269fd427629548a8a0949a6493c5b223) | MozillaHubs (@mozillareality) | CC Attribution | 78 | 78 | 125.1 | 384 |
| arquitectura_global | [arch_smart_thermostat](https://sketchfab.com/3d-models/ecobee-smart-thermostat-7361efda93db4d4298277f4c62870bc1) | saltmedia (@271films) | CC Attribution | 9269 | 9269 | 29.5 | 384 |
| arquitectura_global | [arch_smoke_detector](https://sketchfab.com/3d-models/smoke-detector-6586ae6c6aa8424284c269712c128b96) | 1-3D.com | CC Attribution-ShareAlike | 2114 | 2114 | 10.5 | 384 |
| bm_dist | [hall_abstract_sculpture](https://sketchfab.com/3d-models/contemporary-abstract-sculpture-2039c460e8094969ab5acb79c835fa3d) | curpeja (@curpeja) | CC Attribution-NonCommercial | 199592 | 22500 | 158.9 | 512 |
| bm_games | [club_pool_table](https://sketchfab.com/3d-models/modern-pool-table-17c2c04bde284573a934c4d67afed2b2) | DD3D (@DD3D) | CC Attribution | 170984 | 19048 | 2564.5 | 1024 |
| bm_games | [club_ping_pong_table](https://sketchfab.com/3d-models/ping-pong-c954dcfaec2744e381a30d09afbb6e47) | alixor22 (@alixor22) | CC Attribution | 4619 | 4619 | 596.4 | 1024 |
| bm_games | [club_foosball_table](https://sketchfab.com/3d-models/foosball-table-5f70863c2cf74e99ad084a493209dbac) | 3D Content Online (@hknoblauch) | CC Attribution | 73636 | 65029 | 189.5 | 1024 |
| bm_games | [club_pinball_01](https://sketchfab.com/3d-models/pinball-machine-cc2a49ca2ad14910abce89b5a78bb09f) | Ranguel (@Ranguel) | CC Attribution | 63910 | 63910 | 4673.4 | 1024 |
| bm_games | [club_pinball_02](https://sketchfab.com/3d-models/pinball-final-2b6a4681b1bc4cb7956a6cb6361d9e13) | menarzuw (@menarzuw) | CC Attribution | 129973 | 65014 | 478.4 | 1024 |
| bm_games | [club_dj_controller](https://sketchfab.com/3d-models/dj-controller-ff37785e11424cb4a0b4073673ace13b) | EddieDesigns (@EddieDesigns) | CC Attribution | 43936 | 22491 | 2682.3 | 512 |
| bm_games | [club_pa_speaker](https://sketchfab.com/3d-models/stage-speaker-black-f3209a6a45b844df92560099f982a508) | Sousinho (@sousinho) | CC Attribution | 6940 | 6940 | 189.8 | 512 |
| bm_games | [club_disco_ball](https://sketchfab.com/3d-models/free-realistic-disco-ball-f59e18c05c99406086dc1bffff07bafc) | Szatmari Zoltan (@szatmarizoltan) | CC Attribution | 86490 | 22486 | 418.5 | 512 |
| bm_games | [club_moving_head_light](https://sketchfab.com/3d-models/moving-head-beam-high-poly-ce283a1277bb4e98bd29b157075e003f) | Lord Henry (@lordhenry) | CC Attribution | 20481 | 20481 | 129.7 | 512 |
| bm_games | [club_bar_stool](https://sketchfab.com/3d-models/bar-stool-670bf72231ef4c389b31a11eaa3a1fbf) | Lluc Guardiolaa (@LlucGuardiola) | CC Attribution-NonCommercial | 3304 | 3304 | 1760.9 | 1024 |
| bm_games | [club_mini_fridge](https://sketchfab.com/3d-models/mini-cooler-fdc5246af3454039bcf99d8df795d171) | The Mallu (@The_mallu) | CC Attribution | 2091 | 2091 | 9.1 | 1024 |
| bm_games | [club_liquor_bottles_pack](https://sketchfab.com/3d-models/whiskey-liquor-bottles-pack-19-6fecf16e12cd42b7870a1ee83397e56b) | jjj0605 (@jjj0605) | CC Attribution | 30784 | 22500 | 143.8 | 512 |
| bm_games | [club_beer_tap](https://sketchfab.com/3d-models/cc0-beer-tap-0786303b90ab413e9123481b528655cc) | plaggy (@plaggy) | CC0 / CC Attribution | 2836 | 2836 | 266.7 | 512 |
| bm_games | [club_cocktail_shaker](https://sketchfab.com/3d-models/cocktail-shaker-2fbe8ebf76284db0b3c0ffd47e33d597) | Turtle_Flipper (@milansaman21) | CC Attribution | 13328 | 13328 | 35.2 | 512 |
| bm_games | [club_chess_set](https://sketchfab.com/3d-models/futuristic-chess-set-design-53d24de7f7d343b1b4a3963e92d6fd42) | eltayerkebulan (@eltayerkebulan) | CC Attribution | 341930 | 22852 | 197.1 | 512 |
| bm_games | [club_billiard_cue](https://sketchfab.com/3d-models/cue-stick-lp-a0f8e329cb844f3191f12a502f00cae4) | afferu (@afferu) | CC Attribution-ShareAlike | 768 | 176 | 148.5 | 512 |
| bm_games | [club_linear_pendant](https://sketchfab.com/3d-models/pendente-mantra-30500-4b3ae3b8744d429a8a4aa1b5b5cb4f7c) | Homak (@edudias) | CC Attribution | 10026 | 10026 | 66.4 | 512 |
| bm_games | [club_neon_bar_sign](https://sketchfab.com/3d-models/neon-bar-sign-52d50a3b04ae414cb11b16df0d779054) | Jimmy Johansson (@Jimmy_Johansson) | CC Attribution | 14252 | 14252 | 36.1 | 512 |
| bm_games | [club_luxury_sofa_black](https://sketchfab.com/3d-models/luxury-modern-couch-black-d8e81d75f05b45b6b1cc7ce2563eaabb) | nghihuutr (@nghihuutr) | CC Attribution | 224674 | 65003 | 2508.6 | 1024 |
| bm_games | [club_marble_coffee_table](https://sketchfab.com/3d-models/modern-marble-coffee-table-d7231c967e1448b8a23b09dc91b8cec0) | SaretiX (@SaretiX) | Free Standard | 11832 | 11832 | 1741.2 | 1024 |
| bm_gym | [gym_treadmill](https://sketchfab.com/3d-models/treadmill-machine-faed3a2a275b4fd68089e1d8bdfb7f89) | Sousinho (@sousinho) | CC Attribution | 6092 | 6092 | 1237.0 | 1024 |
| bm_gym | [gym_spin_bike](https://sketchfab.com/3d-models/spinning-bike-c6c7b485d4a6437999502c1b477617c5) | nurhadimli (@nurhadimli) | CC Attribution | 434691 | 65001 | 243.5 | 1024 |
| bm_gym | [gym_cable_machine](https://sketchfab.com/3d-models/gym-machine--body-solid-4d1d0fb6879f42a9bccf1666a752c276) | Hu (@Huunguyen98) | CC Attribution | 18000 | 18000 | 1034.1 | 1024 |
| bm_gym | [gym_squat_rack](https://sketchfab.com/3d-models/squat-rack-with-bar-8e3109a049274de2941e7a2e014aa10d) | Sousinho (@sousinho) | CC Attribution | 9676 | 9676 | 2379.0 | 1024 |
| bm_gym | [gym_dumbbell_rack](https://sketchfab.com/3d-models/dumbell-rack-289296b55ec141dda74406d6d3924e09) | Polyowl studios (@Polyowlstudios) | CC Attribution | 236800 | 64998 | 292.4 | 1024 |
| bm_gym | [gym_weight_bench](https://sketchfab.com/3d-models/weight-bench-7d3f36991a0c41daa7b142a82fc10a3c) | Kroko.blend (@jaromir.ternavskiy) | CC Attribution | 5252 | 5252 | 88.5 | 1024 |
| bm_gym | [gym_punching_bag](https://sketchfab.com/3d-models/boxing-bag-3d-model-80d72ae968f74c0abe56330a2956ab32) | CarlaSan (@carlaspalomo) | CC Attribution | 31592 | 22499 | 926.3 | 512 |
| bm_gym | [gym_kettlebell](https://sketchfab.com/3d-models/cc0-kettlebell-801a68fa3ed449258bac6ee023446c15) | plaggy (@plaggy) | CC0 / CC Attribution | 2454 | 2454 | 288.6 | 512 |
| bm_gym | [gym_yoga_mat](https://sketchfab.com/3d-models/yoga-mat-fd65a9c9aa634e97bd70cd184c2fd152) | Jeremy E. Grayson (@JeremyGrayson) | CC Attribution | 2316 | 2316 | 441.5 | 512 |
| bm_gym | [gym_water_dispenser](https://sketchfab.com/3d-models/brio-water-dispenser-818b5e12dd3c47c4939e5b4c9c45b6a5) | Solis (@dana.digital) | CC Attribution | 1388 | 1388 | 13.2 | 512 |
| bm_gym | [gym_led_wall_clock](https://sketchfab.com/3d-models/digital-clock-29f2859da57b491dbca907164a8014f0) | oscarherry3d (@oscarherry3d) | CC Attribution | 164 | 164 | 226.4 | 512 |
| bm_patio | [patio_potted_tree](https://sketchfab.com/3d-models/potted-tree-dd6c9d90421b4a99acdfebbddd4ccf75) | dylanheyes | CC Attribution | 51328 | 51328 | 2570.6 | 1024 |
| bm_patio | [patio_modular_bench](https://polyhaven.com/a/modular_street_seating) | Poly Haven | CC0 1.0 | 25156 | 8654 | 6733.4 | 1024 |
| bm_tech | [tech_sand_filter_tank](https://sketchfab.com/3d-models/sand-filter-ea0fbab0cefd4da399dd40194e77d519) | Sakthi | CC Attribution | 11728 | 11728 | 36.3 | 512 |
| bm_tech | [tech_water_pump](https://sketchfab.com/3d-models/water-pump-76ca12fd7aec4748b96445892b1a5d95) | Mohit.Lodhi | CC Attribution | 150430 | 22499 | 361.7 | 512 |
| bm_tech | [tech_tesla_powerwall](https://sketchfab.com/3d-models/thuisaccu-tesla-powerwall-2-be5d05e9ba4d436990240c3851af77b9) | pro | CC Attribution | 7021 | 7021 | 21.9 | 512 |
| bm_tech | [tech_electrical_panel](https://sketchfab.com/3d-models/electrical-panel-54970d4284da4575a938d0bdfb6f021c) | efimknife | CC Attribution | 21272 | 21272 | 532.7 | 512 |
| bm_tech | [tech_fire_extinguisher](https://sketchfab.com/3d-models/fire-extinguisher-5676b179b3b744c0aaae53a3dcea2300) | Loic (@loichuet1) | CC Attribution | 2792 | 2792 | 339.8 | 512 |
| bm_tech | [tech_led_batten_lights](https://polyhaven.com/a/mounted_fluorescent_lights) | Poly Haven | CC0 1.0 | 17820 | 17820 | 437.1 | 512 |
| ext_dry | [ext_drying_rack](https://sketchfab.com/3d-models/drying-rack-free-low-poly-b2bcc6bd61d24d4b843fa78f75a4a8ca) | Lady Lion Studios (@LadyLionStudios) | CC Attribution | 6606 | 5646 | 50.3 | 1024 |
| ext_front | [ext_security_camera](https://polyhaven.com/a/security_camera_02) | Poly Haven | CC0 1.0 | 12477 | 12477 | 509.5 | 512 |
| ext_front | [ext_soccer_ball](https://polyhaven.com/a/football) | Poly Haven | CC0 1.0 | 4296 | 1920 | 916.3 | 512 |
| ext_front | [ext_smart_intercom](https://sketchfab.com/3d-models/generic-smart-doorbell-579f847687f54840a15d53dff299195b) | YouniqueIdeaStudio (@sinnervoncrawsz) | CC Attribution | 14868 | 14868 | 69.1 | 512 |
| ext_front | [ext_football_goal](https://sketchfab.com/3d-models/football-goal-bf20be6e423e41d191134ab77c590992) | romullus (@romullus) | CC Attribution-ShareAlike | 222840 | 13529 | 431.7 | 512 |
| ext_pool | [ext_sun_lounger](https://sketchfab.com/3d-models/pool-lounge-chair-with-throw-garden-0f1e65af8c914b4ab61a6293bc841522) | House Doctor (@chin4grci4) | CC Attribution | 20160 | 20160 | 140.8 | 1024 |
| ext_pool | [ext_cantilever_parasol](https://sketchfab.com/3d-models/floating-parasol-sunshade-patio-umbrella-280a65bca20b425e96617b0dd78cce21) | k3v1nc0 (@k3v1nc0) | CC Attribution | 20007 | 20007 | 1120.8 | 512 |
| ext_pool | [ext_agave_planter](https://sketchfab.com/3d-models/agave-attenuata-potted-plant-abigail-walling-4c120037ed254c879265e0995c96964f) | awalling (@awalling) | CC Attribution | 47246 | 22944 | 393.6 | 512 |
| ext_pool | [ext_outdoor_shower](https://sketchfab.com/3d-models/exterior-shower-9fb41b0953f84e778c8fef65e01b93c2) | Nazzareno Giannelli (@nazzarenogiannelli) | CC Attribution | 710 | 710 | 329.4 | 512 |
| ext_pool | [ext_pool_ladder](https://sketchfab.com/3d-models/cc0-pool-ladder-3-43cbe4e6e68140e1ad202cf8a3e53650) | plaggy (@plaggy) | CC0 1.0 / CC Attribution | 2088 | 2088 | 278.1 | 512 |
| ext_pool | [ext_pool_float](https://sketchfab.com/3d-models/inflatable-pool-float-86da408f5b9c4b209310856c7d5ded77) | braulio.dominguez (@braulio.dominguez) | CC Attribution | 88315 | 22497 | 447.6 | 512 |
| ext_porch | [ext_bbq_grill](https://sketchfab.com/3d-models/royal-gourmet-3-grill-8fec0a56b946473dbe4b9fd7918c91fe) | Kless (@klessgyzen) | CC Attribution | 491592 | 64971 | 3246.3 | 1024 |
| ext_porch | [ext_outdoor_dining_table](https://sketchfab.com/3d-models/catania-outdoor-8-seater-dining-table-a45d80c650d548e38cda9b0c033f8e5b) | MADE.COM (@made-it) | CC Attribution-NonCommercial | 15614 | 15614 | 110.4 | 1024 |
| ext_porch | [ext_patio_heater](https://sketchfab.com/3d-models/space-heater-room-heater-free-450ed9fc52444b75992fa2750a632f61) | Mohit Akundi (@mohitakundi) | Free Standard | 99418 | 22496 | 117.8 | 512 |
| p0_dining | [dining_marble_table](https://sketchfab.com/3d-models/table-marble-1526bada5bf5447fa7605b35a4968783) | Sketchfab Creator (see URL) | CC Attribution (Free) | 338 | 338 | 365.3 | 1024 |
| p0_dining | [dining_linear_chandelier](https://sketchfab.com/3d-models/pendente-mantra-30498-83a6c210d5bc4efda2bf410fa5241a5b) | Homak (@edudias) | CC Attribution | 28128 | 28128 | 76.7 | 1024 |
| p0_dining | [dining_chair_modern](https://sketchfab.com/3d-models/mid-century-modern-chair-afc4b601ed2d434982959be87526909f) | rcaicedo (@rcaicedo) | CC Attribution | 1232 | 1232 | 1576.3 | 1024 |
| p0_dining | [dining_tableware_set](https://sketchfab.com/3d-models/low-poly-tableware-7e3aeb6622ce4672968d8cabbb63cbd3) | Yanez Designs (@Yanez-Designs) | CC Attribution | 2920 | 2920 | 920.7 | 512 |
| p0_dining | [dining_candle_holders](https://sketchfab.com/3d-models/hm-home-candlesticks-987988b9420846f9a41ffe7838567948) | Erik Blaho (@blahoerik) | CC Attribution-NonCommercial | 336512 | 22530 | 76.6 | 512 |
| p0_foyer | [foyer_modern_ceiling_lamp](https://polyhaven.com/a/modern_ceiling_lamp_01) | Poly Haven | CC0 1.0 | 5602 | 5602 | 406.1 | 512 |
| p0_foyer | [foyer_console_table](https://sketchfab.com/3d-models/modern-console-table-with-marble-top-c28adc8d865f45c3a7e2d97d60e59b35) | imvee3d.art | CC Attribution | 1908 | 1893 | 85.9 | 1024 |
| p0_foyer | [foyer_entry_bench](https://sketchfab.com/3d-models/modern-leather-bench-with-metal-base-7b6d77470ebf4b16b2c5de60f3c3148c) | azrael841202 (@azrael841202) | CC Attribution | 1114 | 1114 | 1114.0 | 1024 |
| p0_foyer | [foyer_round_mirror](https://sketchfab.com/3d-models/modern-decorative-mirror-game-ready-3d-model-eca7bb32d9db4e3788c81283933863b5) | CHEN (@aa6112532527) | CC Attribution-NonCommercial-NoDerivs | 284 | 284 | 364.1 | 1024 |
| p0_foyer | [foyer_coat_stand](https://sketchfab.com/3d-models/simple-modern-coat-rack-e1c5361df6fd4e0eb28e753a13758e76) | AlyStation (@alyxyuu) | CC Attribution | 1164 | 1164 | 443.7 | 512 |
| p0_garage | [garage_cordless_drill](https://polyhaven.com/a/Drill_01) | Poly Haven | CC0 1.0 | 2926 | 2926 | 624.4 | 512 |
| p0_garage | [garage_ratchet_wrench](https://polyhaven.com/a/ratchet_wrench) | Poly Haven | CC0 1.0 | 8796 | 8796 | 518.6 | 512 |
| p0_garage | [garage_tire_pump](https://polyhaven.com/a/tire_pump) | Poly Haven | CC0 1.0 | 6572 | 6572 | 616.4 | 512 |
| p0_garage | [garage_leather_care_can](https://polyhaven.com/a/leather_cleaner_can) | Poly Haven | CC0 1.0 | 2296 | 2296 | 288.8 | 512 |
| p0_garage | [garage_ev_wallbox](https://sketchfab.com/3d-models/bmw-korea-i-home-charger-d962ef23474545c6ab3e3e9aade83f8a) | exela (@exela) | CC Attribution-NonCommercial | 14480 | 14480 | 303.0 | 512 |
| p0_garage | [garage_tool_cabinet](https://sketchfab.com/3d-models/tool-cabinet-56fce7ff1b9a4a6393dd60eb3eac409a) | Insane Ninja (@guru2fifa) | CC Attribution | 10348 | 10348 | 88.2 | 1024 |
| p0_garage | [garage_pressure_washer](https://sketchfab.com/3d-models/pressure-washer-deluxe-893a21193036499fbae0d1ac6b853260) | astrorp (@astrorp) | CC Attribution | 1153340 | 22416 | 96.8 | 512 |
| p0_garage | [garage_alloy_wheel](https://sketchfab.com/3d-models/bbs-rs16-tuner-car-wheel-4e50d45e5ff04d00927a50c150e088c1) | Martin Trafas (@TinoD2) | CC Attribution | 13786 | 11482 | 259.9 | 512 |
| p0_garage | [garage_road_bike](https://sketchfab.com/3d-models/btwin-triban-100-road-bike-1443433035054564801ca9098c7e6e9f) | Tomaso (@Tomasoo) | CC Attribution | 278007 | 64989 | 3348.5 | 1024 |
| p0_garage | [garage_floor_jack](https://sketchfab.com/3d-models/car-jack-b07e82ed61d145d5a3294d74f6183368) | Jinhong Jeong (@JinhongJeong) | CC Attribution-NonCommercial | 12916 | 12916 | 779.5 | 512 |
| p0_garage | [garage_racing_helmet](https://sketchfab.com/3d-models/racing-helmet-sc04tm-d6f200597f0f4c748a2f30f07a2793d8) | SDC PERFORMANCE (@Lambo_SC04) | CC Attribution-NonCommercial-NoDerivs | 101238 | 22563 | 152.2 | 384 |
| p0_kitchen | [kitchen_cake_dessert](https://polyhaven.com/a/strawberry_chocolate_cake) | Poly Haven | CC0 1.0 | 27054 | 22500 | 657.0 | 384 |
| p0_kitchen | [kitchen_built_in_oven](https://sketchfab.com/3d-models/built-in-oven-electrolux-69b8e036e0664f7988c66ff3745d210b) | Eduardo Cardoso (@ducardoso) | CC Attribution | 80742 | 1886 | 10.8 | 384 |
| p0_kitchen | [kitchen_french_door_fridge](https://sketchfab.com/3d-models/french-door-refrigerator-stainless-ebe62ed6dd9b446a9c9b7d7d6a8086e7) | Smokahontas (@Smokahontas) | CC Attribution | 1566 | 1566 | 1646.0 | 1024 |
| p0_kitchen | [kitchen_induction_cooktop](https://sketchfab.com/3d-models/caple-dd930bk-1-80cm-339e5aa21166471cbf9db815230954df) | eltayerkebulan (@eltayerkebulan) | CC Attribution | 89190 | 22756 | 190.3 | 384 |
| p0_kitchen | [kitchen_range_hood](https://sketchfab.com/3d-models/range-hood-kitchen-hood-e846cb48e88446808af55976ff76b1da) | govindu94 (@govindu94) | CC Attribution | 7876 | 7876 | 25.6 | 384 |
| p0_kitchen | [kitchen_sink_faucet](https://sketchfab.com/3d-models/kitchen-sink-fiesta-5149-fbe874f7f96f4727981087c1a0c7262e) | yuridiz (@yuridiz) | CC Attribution | 232889 | 23165 | 513.9 | 384 |
| p0_kitchen | [kitchen_espresso_machine](https://sketchfab.com/3d-models/coffee-machine-82059191facf47a090a90bac894c8efb) | Artyooooom (@Artyooooom) | CC Attribution | 56167 | 56167 | 2338.8 | 1024 |
| p0_kitchen | [kitchen_counter_stool](https://sketchfab.com/3d-models/modern-leather-coffee-stool-furniture-3d-model-8cff98e6d16b41d5a6700b4ea3887790) | Line Zero Studio (@thethreedproject) | CC Attribution | 182874 | 64996 | 7410.7 | 1024 |
| p0_kitchen | [kitchen_toaster](https://sketchfab.com/3d-models/toaster-4495205e1798411bb2a1beff2150bf7b) | Boccar235 (@Boccar235) | Free Standard | 19308 | 19308 | 55.2 | 384 |
| p0_kitchen | [kitchen_electric_kettle](https://sketchfab.com/3d-models/electric-kettle-8574ab11edc946af88efc3654fa9859b) | ps2enthusiast (@kosicky.jozef2308) | CC Attribution | 87281 | 22497 | 78.2 | 384 |
| p0_kitchen | [kitchen_stand_mixer](https://sketchfab.com/3d-models/kitchenaid-stand-mixer-716dfa11eb8f4020833584a3c3d09d5d) | MelissaVerdonck (@MelissaVerdonck) | CC Attribution | 96737 | 23784 | 95.5 | 384 |
| p0_kitchen | [kitchen_knife_block](https://sketchfab.com/3d-models/kitchen-knives-block-838c5fbd4ec34f23abae67d89c91f8a0) | Will Adams (@WillAdams) | CC Attribution | 1062 | 1062 | 266.8 | 384 |
| p0_kitchen | [kitchen_dutch_oven](https://sketchfab.com/3d-models/lecreuset-dutch-oven-4919df7f695f4a86a8385c26d2533569) | mwheatley | CC Attribution | 63984 | 22499 | 112.1 | 384 |
| p0_kitchen | [kitchen_fruit_bowl](https://sketchfab.com/3d-models/contemporary-kitchen-decor-lemon-bowl-prop-54bcb1976c4f4116a50a1923cac47d42) | propsworld.3d (@propsworld.3d) | CC Attribution | 499998 | 22500 | 262.7 | 384 |
| p0_laundry | [laundry_washing_machine](https://sketchfab.com/3d-models/washing-machine-5b57b700accd4c249b9354255ec8b374) | Ren Viro Store (@renviros) | CC Attribution | 11298 | 11298 | 638.6 | 1024 |
| p0_laundry | [laundry_ironing_board](https://sketchfab.com/3d-models/ironing-board-488ec480ae7c4975998e30f8f23df2d4) | Dawn7 | CC Attribution | 976 | 976 | 8.0 | 512 |
| p0_laundry | [laundry_cordless_vacuum](https://sketchfab.com/3d-models/vacuum-cleaner-bc4f9e3319ec4a2f8fc6d0b5aa99b4cb) | Nommoc (@kikumi) | CC Attribution | 20579 | 20579 | 87.5 | 512 |
| p0_laundry | [laundry_hamper](https://sketchfab.com/3d-models/a-laundry-basket-e432cd3aa7b641b8a882c1a00b7af001) | FunWithBlender (@HolmH) | CC Attribution-NonCommercial | 5236 | 5236 | 575.6 | 512 |
| p0_living | [living_tower_speaker_51](https://sketchfab.com/3d-models/diapson-dynamis-9f1497a31a20485d92fbd141e2adb55b) | thethieme (@thethieme) | CC Attribution | 2619 | 2619 | 372.1 | 512 |
| p0_living | [living_sofa_l_berto](https://sketchfab.com/3d-models/joey-sofa-with-removable-chaise-longue-c05907ca713345649c3ae5239069a885) | BertO (@bertosalotti) | CC Attribution-NonCommercial-NoDerivs | 107844 | 63852 | 792.9 | 1024 |
| p0_living | [living_modern_fireplace](https://sketchfab.com/3d-models/modern-hanging-fireplace-pbr-02611696b1ed42b196319ced811fa91d) | AVA. Graphics (@ava.graphics) | CC Attribution | 50302 | 50302 | 2019.0 | 1024 |
| p0_living | [living_smart_tv_oled](https://sketchfab.com/3d-models/smart-tv-67e1ecb48de643eeb2bbd86185cfe81b) | Gunnar Correa (@gunnarcorrea) | CC Attribution | 76 | 76 | 5.0 | 512 |
| p0_living | [living_arc_floor_lamp](https://sketchfab.com/3d-models/bowood-tref035-36600fa55a1e423f964de3a8cc4af836) | Trelight (@trelight) | CC Attribution-NonCommercial-NoDerivs | 81317 | 23544 | 222.7 | 512 |
| p0_living | [living_round_coffee_table](https://sketchfab.com/3d-models/giotto-c-coffee-table-f440fa9d5c074f3aa6af5902c71d109d) | Digital_MHC | CC Attribution | 20840 | 20840 | 1628.8 | 1024 |
| p0_living | [living_tv_remote](https://sketchfab.com/3d-models/remote-control-67a5956349574fac8431b9b12aad8b81) | Zul Hernandez (@zulHernandez1912) | CC Attribution | 262500 | 22471 | 115.5 | 512 |
| p0_living | [living_abstract_wall_art](https://sketchfab.com/3d-models/abstract-wall-art-set-game-ready-3d-models-70f874fef76d453f80f24272d99bce80) | Sketchfab Creator (see URL) | CC Attribution (Free) | 84 | 84 | 122.3 | 512 |
| p0_living | [living_modern_coffee_table](https://polyhaven.com/a/modern_coffee_table_02) | Poly Haven | CC0 1.0 | 13645 | 13645 | 1904.3 | 1024 |
| p0_living | [living_ceramic_vase_04](https://polyhaven.com/a/ceramic_vase_04) | Poly Haven | CC0 1.0 | 9000 | 9000 | 479.9 | 512 |
| p0_living | [living_books_encyclopedia](https://polyhaven.com/a/book_encyclopedia_set_01) | Poly Haven | CC0 1.0 | 67306 | 22498 | 375.3 | 384 |
| p0_storage | [storage_steel_shelves](https://polyhaven.com/a/steel_frame_shelves_03) | Poly Haven | CC0 1.0 | 8396 | 8396 | 4026.6 | 1024 |
| p0_storage | [storage_suitcase](https://sketchfab.com/3d-models/luggage-suitcase-2f6a7100f287455c9c8283f7d812e094) | Ellis Fossett (@ellisfossett504) | CC Attribution | 15010 | 15010 | 350.0 | 512 |
| p1_av | [av_cinema_camera_red8k](https://sketchfab.com/3d-models/red-digital-cinema-weapon-dragon-8k-camera-e1127f2c8d4d4d65b9608ff3714890bc) | Christopher Holloway (@cholloway2392) | CC Attribution | 524056 | 22652 | 1661.6 | 512 |
| p1_av | [av_studio_softbox](https://sketchfab.com/3d-models/studio-softbox-light-69e42ce9306249c2995ff196ab0ed8ad) | Glowbox 3D (@glowbox3d) | CC Attribution | 13118 | 13118 | 211.4 | 512 |
| p1_av | [av_boom_microphone](https://sketchfab.com/3d-models/boom-mic-2b8236d4329a439baff0bc2056fcbb80) | Glowbox 3D (@glowbox3d) | CC Attribution | 6118 | 6118 | 311.8 | 512 |
| p1_av | [av_director_chair](https://sketchfab.com/3d-models/director-chair-51a89e9ce432425fb4cb18f899abf7ab) | LazyAstronaut3D (@LazyAstronaut) | Free Standard | 8624 | 8624 | 4889.2 | 1024 |
| p1_av | [av_mac_studio](https://sketchfab.com/3d-models/mac-studio-8ada33e4b51649b9a996e9e630caeb6e) | Ibrahim.Bhl | CC Attribution | 134028 | 22049 | 698.0 | 512 |
| p1_av | [av_elgato_stream_deck](https://sketchfab.com/3d-models/elgato-stream-deck-4c3e4fb6bd4942d3ac167eb400d44669) | umkhero | CC Attribution | 3766 | 3766 | 999.4 | 512 |
| p1_av | [av_camera_lens](https://sketchfab.com/3d-models/camera-lens-5becb229622042299aefb9f70f2a16f1) | sujirour | CC Attribution | 12588 | 12588 | 201.8 | 512 |
| p1_av | [av_dji_mini_3_pro](https://sketchfab.com/3d-models/dji-3-mini-pro-a67e84ebcec145818e122cdf40705fb0) | wishmaster88 | CC Attribution | 194281 | 22440 | 925.2 | 512 |
| p1_av | [av_ring_light](https://sketchfab.com/3d-models/ring-light-fe2d9eda3939484ea10c3ebc4887c28a) | Mehdi Shahsavan (@ahmagh2e) | CC Attribution | 8764 | 8764 | 40.6 | 512 |
| p1_av | [av_pelican_flight_case](https://sketchfab.com/3d-models/pelican-case-b876ba1a4ea642b8885624a17bdc618d) | suspensy | CC Attribution | 72092 | 22498 | 1378.2 | 512 |
| p1_av | [av_clapperboard](https://sketchfab.com/3d-models/clapperboard-1bf0c9ec243c457fafff7850aa4e696f) | clon6767 | CC Attribution | 1212 | 1212 | 342.1 | 512 |
| p1_av | [av_ergonomic_chair](https://sketchfab.com/3d-models/ergonomic-mesh-office-chair-cd5ef0305d8545dd8cd934ebb99cf7d5) | guillaumecrz | CC Attribution | 181494 | 64992 | 214.3 | 1024 |
| p1_dist | [hall_hanging_frame](https://polyhaven.com/a/hanging_picture_frame_01) | Poly Haven | CC0 1.0 | 2586 | 2586 | 283.0 | 512 |
| p1_gaming | [gaming_chair_pro](https://sketchfab.com/3d-models/gaming-chair-free-download-bcb13eb7ef9e4c3c9499aacff6c79757) | Karlos (@Karldashian) | CC Attribution | 373360 | 65420 | 223.1 | 1024 |
| p1_gaming | [gaming_curved_monitor](https://sketchfab.com/3d-models/curved-gamming-monitor-48cde4254a7d45bb898c02cf9e15bd62) | Manguberdi (@Mr_Rabbit_Uz) | CC Attribution | 33405 | 22499 | 96.2 | 512 |
| p1_gaming | [gaming_pc_rgb_tower](https://sketchfab.com/3d-models/gaming-pc-free-download-dbf9c15333814afa88345312b521ddab) | Fred Drabble (@FredDrabble) | CC Attribution | 4740 | 4740 | 104.5 | 512 |
| p1_gaming | [gaming_keyboard_rgb](https://sketchfab.com/3d-models/logitech-mechanical-gaming-keyboard-rgb-3f9f5098b8d248b3829735e05178a3dd) | BlackCube (@blackcube4) | CC Attribution | 33680 | 22496 | 115.2 | 512 |
| p1_gaming | [gaming_mouse_wireless](https://sketchfab.com/3d-models/igame-wireless-gaming-mouse-3eb30041ebc946dd8cff84820b361b70) | Red Kaiser (@redkaiser555) | CC Attribution-NonCommercial | 17190 | 17190 | 538.1 | 512 |
| p1_gaming | [gaming_ps5_console](https://sketchfab.com/3d-models/playstation-5-digital-edition-ea891a5332934095a5c6407b3b14b296) | DatSketch (@DatSketch) | CC Attribution-NoDerivs | 37707 | 22944 | 102.5 | 512 |
| p1_gaming | [gaming_ps5_dualsense](https://sketchfab.com/3d-models/playstation-5-dualsense-878c1f882808477ab81c2fe86d5a3936) | AHarmlessPotato | CC Attribution | 111676 | 22497 | 434.9 | 512 |
| p1_gaming | [gaming_mic_quadcast](https://sketchfab.com/3d-models/hyperx-quadcast-f933ef32b6cd40ddb07a98432f968ebf) | A_W | CC Attribution | 200410 | 22586 | 1269.4 | 512 |
| p1_gaming | [gaming_headset](https://sketchfab.com/3d-models/wireless-gaming-headset-3075896c0ab84e23a6f085c300c33805) | DatSketch | CC Attribution | 112400 | 22498 | 91.7 | 512 |
| p1_gaming | [gaming_xbox_series_x](https://sketchfab.com/3d-models/xbox-series-x-console-e983b0e9ef984aa6934176e310b7f0f2) | jordanger88 | CC Attribution-NonCommercial | 42805 | 22070 | 117.7 | 512 |
| p1_gaming | [gaming_nintendo_switch](https://sketchfab.com/3d-models/nintendo-switch-b30e0a74899b4f9baf030d02f45ab599) | Smoggybeard | CC Attribution-NonCommercial-ShareAlike | 8763 | 8763 | 174.3 | 384 |
| p1_gaming | [gaming_webcam_insta360](https://sketchfab.com/3d-models/insta360-link-2-4k-ai-webcam-b6e5aa185a95459a923acabaf4e48005) | bswlife | CC Attribution | 570664 | 22573 | 126.0 | 512 |
| p1_gaming | [gaming_nanoleaf_panels](https://sketchfab.com/3d-models/nano-leaf-8f77ec8ab678437b99375f74a6e8a581) | The Mallu (@The_mallu) | CC Attribution | 4150 | 4150 | 22.4 | 512 |
| p1_gaming | [gaming_vr_quest2](https://sketchfab.com/3d-models/oculus-quest-2-c6a1c2623d224a1bbb81a38915f7e898) | Nosakhae (@NosTeam) | CC Attribution | 345280 | 22498 | 1130.8 | 512 |
| p1_gaming | [gaming_bean_bag_pouf](https://sketchfab.com/3d-models/bean-bag-chair-a79f9f5d8cff4bf9bea23bf72e7b9427) | Twisty_z | CC Attribution | 289024 | 22492 | 665.8 | 512 |
| p1_gaming | [kallax_funko_deadpool](https://sketchfab.com/3d-models/deadpool-funko-pop-fc56955c30b144a2ad5eff757115633b) | JJTale | CC Attribution | 79738 | 22507 | 317.2 | 384 |
| p1_gaming | [kallax_funko_harrypotter](https://sketchfab.com/3d-models/funko-harry-potter-ia-2be3c180543545cb8ed844f47698f335) | vicente betoret ferrero (@deathcow) | CC Attribution | 31504 | 22500 | 129.3 | 384 |
| p1_gaming | [kallax_bearbrick_toy](https://sketchfab.com/3d-models/berbrick-a245a48b64784150993837efe187074a) | Pavard | CC Attribution | 93170 | 22492 | 1908.2 | 384 |
| p1_gaming | [kallax_helmet_mandalorian](https://sketchfab.com/3d-models/beskar-helmet-mandalorian-free-download-23d81fc03c1f460fbc636dc21b03870d) | NeverSleep (@neversleep) | CC Attribution | 8180 | 8180 | 378.3 | 384 |
| p1_gaming | [kallax_helmet_stormtrooper](https://sketchfab.com/3d-models/empire-stormtrooper-helmet-d12a1feb6d0e4b9e8c86d39bcd528593) | Egor Kotov (@Egor_Kotov) | CC Attribution | 19286 | 19286 | 228.5 | 384 |
| p1_gaming | [kallax_retro_gameboy](https://sketchfab.com/3d-models/gameboy-free-model-c177c74e9fbc4a4494bdd9aee2784b36) | Brian Fox (@brianfox) | CC Attribution | 172905 | 23515 | 139.6 | 384 |
| p1_gaming | [kallax_dark_astronaut](https://sketchfab.com/3d-models/dark-astronaut-1b2d325edc814d068e920add2ecc8a32) | Charles Cloutier (@Allastar) | CC Attribution | 64144 | 22498 | 629.1 | 384 |
| p1_gaming | [kallax_f1_mclaren](https://sketchfab.com/3d-models/f1-2021-mclaren-mcl35m-967ecec37468412083c40c62b3d7234d) | Excalibur (@excalibur) | CC Attribution | 102081 | 22491 | 240.8 | 384 |
| p1_gaming | [kallax_playstation_light](https://sketchfab.com/3d-models/playstatio-led-lights-c61f56a2577246c5a2216747eacad484) | mich95 (@mich95) | CC Attribution | 6244 | 6244 | 23.3 | 384 |
| p1_gaming | [kallax_books_magazines](https://sketchfab.com/3d-models/books-and-magazines-d0b76eada5bd495abcdfb2b20e6f7ee6) | Naira (@naira001) | CC Attribution | 2188 | 2188 | 271.7 | 384 |
| p1_gaming | [gaming_razer_speakers](https://sketchfab.com/3d-models/razer-nommo-speakers-a3a5c5030163484681a46a27543aca2d) | Fred Drabble (@FredDrabble) | CC Attribution | 2816 | 2816 | 27.9 | 512 |
| p1_guest | [guest_modern_cabinet](https://polyhaven.com/a/modern_wooden_cabinet) | Poly Haven | CC0 1.0 | 24976 | 24976 | 2122.6 | 1024 |
| p1_guest | [guest_double_bed_berto](https://sketchfab.com/3d-models/chelsea-bed-with-storage-3d-model-cbe6e0dcc10a414a84acc5cc08171b87) | BertO (@bertosalotti) | CC Attribution | 105298 | 64993 | 1261.9 | 1024 |
| p1_guest | [guest_modern_desk](https://sketchfab.com/3d-models/minimalistic-modern-wooden-black-desk-82949b07b31e4e329941b773177f8419) | kiksart (@kiksart) | CC Attribution | 4736 | 4736 | 1188.3 | 1024 |
| p1_guest | [guest_pro_display_xdr](https://sketchfab.com/3d-models/apple-pro-display-xdr-7e92cfb7c84d41f886c7748be6c567da) | polyman Studio (@Polyman_3D) | CC Attribution | 253481 | 22488 | 1751.0 | 512 |
| p1_music | [music_electric_guitar_fender](https://sketchfab.com/3d-models/fender-electric-guitar-3d-model-e97febe1b8364e08a8a430f7b55092fa) | iagoberdie | CC Attribution | 100533 | 23039 | 87.9 | 512 |
| p1_music | [music_electric_guitar_lespaul](https://sketchfab.com/3d-models/gibson-les-paul-guitar-0d42458492a1469a80aeaee52ad78c30) | Ismaele.Giraldo | CC Attribution | 4996 | 4996 | 246.1 | 512 |
| p1_music | [music_electric_bass_fender](https://sketchfab.com/3d-models/fender-pj-bass-50bdb58f21dd4d2bb6d4b884b760ce52) | Ryan_Nein | CC Attribution | 337439 | 22409 | 670.8 | 512 |
| p1_music | [music_midi_keyboard](https://sketchfab.com/3d-models/edirol-midi-keyboard-pcr-300-usb-67b8288dd85a45d4a2312860ab965a2c) | djengala | CC Attribution | 20959 | 20959 | 175.6 | 512 |
| p1_music | [music_guitar_amp_marshall](https://sketchfab.com/3d-models/marshall-guitar-amp-cd52e1b5299a40968f44c209899b4597) | D3 | CC Attribution | 9388 | 9388 | 386.7 | 512 |
| p1_music | [music_studio_monitor_yamaha](https://sketchfab.com/3d-models/yamaha-hs8-studio-monitor-d82ed6ea096c40358229fc0c31b0e8e8) | Ivan_WSK | CC Attribution | 19984 | 19984 | 414.4 | 512 |
| p1_music | [music_audio_interface_motu](https://sketchfab.com/3d-models/motu-m2-audio-interface-54f8df4246b24c7a9fec2a364b09321e) | blenderbirb | CC Attribution | 3622 | 3622 | 208.8 | 512 |
| p1_music | [music_studio_microphone](https://sketchfab.com/3d-models/studio-microphone-104d0ec3f7cb4c4d8a60f13cd9bcbc29) | CheBe | CC Attribution | 242888 | 22235 | 167.1 | 512 |
| p1_music | [music_ultrawide_monitor](https://sketchfab.com/3d-models/ultrawide-monitor-f84d24b6df3648d884fd9be9c8007dd4) | dylanheyes | CC Attribution | 219490 | 22519 | 104.9 | 512 |
| p1_music | [music_studio_headphones](https://sketchfab.com/3d-models/studio-headphones-2f04830fbf884632a89445db0d170ba8) | crow | CC Attribution | 64544 | 22500 | 635.8 | 512 |
| p1_music | [music_turntable_technics](https://sketchfab.com/3d-models/technics-sl-1210mk2-41f8370f7899443488a9263de55601c0) | Geug | CC Attribution | 22328 | 22328 | 1870.9 | 512 |
| p1_music | [music_acoustic_panel](https://sketchfab.com/3d-models/acoustic-foam-tile-b9cb9e2957c147a88fd6b07e885c6ade) | blue man group | CC Attribution | 1068 | 1068 | 9.8 | 512 |
| p1_music | [music_drum_kit_tama](https://sketchfab.com/3d-models/tama-drum-kit-219c9a6e10f44283b044d46ad8420598) | robcantuart | CC Attribution | 39248 | 39248 | 3321.0 | 1024 |
| p1_music | [music_sheet_stand](https://sketchfab.com/3d-models/music-stand-fc4c522152594bd8a7f18ad3dc8997f5) | Kroko.blend (@jaromir.ternavskiy) | CC Attribution | 1616 | 1616 | 67.6 | 512 |
| p1_music | [music_ukulele](https://polyhaven.com/a/Ukulele_01) | Poly Haven | CC0 1.0 | 8912 | 8912 | 679.8 | 512 |
| p2_bath | [spa_white_bathtub](https://sketchfab.com/3d-models/bathtub-e6c857bc74814226ba44f02b40479baa) | mohamed ouartassi (@mohamedouartassi) | CC Attribution | 284462 | 66055 | 731.0 | 1024 |
| p2_dressing | [dressing_drawer_cabinet](https://polyhaven.com/a/drawer_cabinet) | Poly Haven | CC0 1.0 | 26406 | 26406 | 1501.1 | 1024 |
| p2_dressing | [dressing_modern_ottoman](https://polyhaven.com/a/Ottoman_01) | Poly Haven | CC0 1.0 | 4240 | 4240 | 744.9 | 512 |
| p2_dressing | [closet_hanging_shirt](https://sketchfab.com/3d-models/hanging-shirt-by-camille-kleinman-117fc4a6e8304a858dfaf2adc2c782a0) | camillekleinman (@camillekleinman) | CC Attribution | 142824 | 23140 | 183.8 | 384 |
| p2_dressing | [closet_hanging_jacket](https://sketchfab.com/3d-models/jeans-jacket-on-a-hanger-a0f57fac0b894fb79abd2c3086e6ae9e) | juliusdrost (@juliusdrost) | CC Attribution-NonCommercial-ShareAlike | 185242 | 22498 | 111.9 | 384 |
| p2_dressing | [closet_folded_clothes](https://sketchfab.com/3d-models/folded-clothes-ca4932da28ea495db1f9969807d9c107) | 1-3D.com (@1-3D.com) | CC Attribution-ShareAlike | 1797 | 1797 | 57.4 | 384 |
| p2_dressing | [closet_neutral_sneakers](https://sketchfab.com/3d-models/beige-cute-sneakers-ba7b63c23a4e470088b8bf90d6f85ab3) | biea5930 (@biea5930) | CC Attribution | 210690 | 22493 | 297.0 | 384 |
| p2_dressing | [closet_chelsea_boots](https://sketchfab.com/3d-models/simple-chelsea-boots-for-ray-ii-9e6361a32454492e9104c77b772f9cdd) | ChamberSu (@chambersu1996) | CC Attribution | 8624 | 8624 | 196.2 | 384 |
| p2_dressing | [closet_luxury_handbag](https://sketchfab.com/3d-models/chanel-leather-bag-for-women-76b020e7137b4293b09b66c26091f42f) | alitural (@alitural) | CC Attribution | 389494 | 22499 | 351.5 | 384 |
| p2_dressing | [closet_modern_backpack](https://sketchfab.com/3d-models/backpack-35d990e7f9644e5a8628c084d0a1a90f) | biberidolik (@biberidolik) | CC Attribution | 499920 | 22484 | 728.7 | 384 |
| p2_dressing | [closet_watch_box](https://sketchfab.com/3d-models/ringwrist-watch-box-mockup-freebie-ff5189e2631142929d1f411df47d81fd) | BlueFay_18 (@fay18) | CC Attribution | 45760 | 22500 | 48.7 | 384 |
| p2_foyer | [foyer_marble_sculpture](https://polyhaven.com/a/marble_bust_01) | Poly Haven | CC0 1.0 | 17456 | 17456 | 572.0 | 512 |
| p2_master | [master_standing_frame](https://polyhaven.com/a/standing_picture_frame_01) | Poly Haven | CC0 1.0 | 1634 | 1634 | 319.1 | 512 |
| p2_master | [master_king_bed](https://sketchfab.com/3d-models/double-bed-modern-contemporary-20c5de82a3fc41a1a6e2194277b6736f) | dbasfi92 (@dbasfi92) | CC Attribution | 597326 | 64951 | 3254.5 | 1024 |
| p2_master | [bedroom_nightstand](https://sketchfab.com/3d-models/modern-nightstand-65bf302726be4dbdb31fc9394cd83746) | Blaz Mraz (@Mraz3D) | CC0 | 1484 | 1484 | 480.5 | 512 |
| p2_master | [bedroom_bedside_lamp](https://sketchfab.com/3d-models/modern-lamp-3572234e084a455ba329944e5fb309ba) | nickvarts (@nickvarts) | CC Attribution | 140416 | 65352 | 2256.7 | 1024 |
| p2_master | [bedroom_tv_console](https://sketchfab.com/3d-models/tv-stand-f6b71d3807d74be69b46cb7b2f2743ad) | Blaz Mraz (@Mraz3D) | CC Attribution | 5536 | 5536 | 15.7 | 512 |
| p2_master | [bedroom_reading_armchair](https://sketchfab.com/3d-models/armchair-kursi-sofa-c5a1c2cd41b141c88da60c659cfbf904) | em_fizn (@em_fizn) | Free Standard | 13424 | 13424 | 148.8 | 1024 |
| p2_master | [bedroom_draped_curtains](https://sketchfab.com/3d-models/brown-modern-curtain-with-shear-window-screen-8b9aa20a7d5443668699c60a43be74c0) | Marc Sawyer (@whitewashstudio) | CC Attribution | 717184 | 64998 | 3239.0 | 1024 |
| p2_master | [bedroom_wireless_charger](https://sketchfab.com/3d-models/wirless-charger-4in1-08cc0fec78844dceba8ff708fd9bc278) | m.dukat93 (@m.dukat93) | CC Attribution | 211326 | 24005 | 172.2 | 512 |
| p2_stairs | [stairs_saturno_chandelier](https://sketchfab.com/3d-models/747222-saturno-lightstar-pendant-chandelier-b56acdabd8984987ad61c821f1444745) | LIGHTSTAR GROUP (@LIGHT_STAR_GROUP) | CC Attribution | 30484 | 30484 | 474.7 | 1024 |
| p2_terrace | [ext_outdoor_sofa](https://sketchfab.com/3d-models/outdoors-sofa-788d99c8fdfa4384b83a18817e889bef) | Spectrality Studios (@Spectrality_Studios) | CC Attribution | 150900 | 65028 | 2917.2 | 1024 |
| p2_terrace | [ext_fire_pit_table](https://sketchfab.com/3d-models/fire-pit-9d8b09caef544912a6854b11a2102a85) | Andrew.Dunlap | CC Attribution | 13932 | 13932 | 987.0 | 1024 |
| p2_terrace | [ext_outdoor_lantern](https://sketchfab.com/3d-models/beacon-lantern-e5c08591dbf3455bb063a04c8baba568) | re1monsen (@re1monsen) | CC Attribution | 23085 | 22499 | 592.2 | 512 |
| roof | [roof_hvac_aircon_unit](https://polyhaven.com/a/exterior_aircon_unit) | Poly Haven | CC0 1.0 | 18986 | 9493 | 1315.2 | 512 |
| roof | [roof_solar_panel_array](https://sketchfab.com/3d-models/solar-panel-8f094196d83e43fb9865df4c7501a930) | AERO3D (@aero3d.org) | CC Attribution | 3864 | 3864 | 198.0 | 512 |
| roof | [roof_solar_inverter](https://sketchfab.com/3d-models/pv-18304-solar-inverter-7296ecc94ca34c0eaced9b308a62701d) | htut_hutt (@htut_hutt) | CC Attribution | 952234 | 22869 | 121.3 | 512 |
