const inventory=[
{group:'A',category:'Jordan Retro 9',name:'Air Jordan 9 Retro OG “Space Jam”',sizes:'40 / 41 / 42 / 43',price:1200,audience:'Unisex',image:'real/jordan-9.webp',source:'https://www.nike.com/mx/launch/t/air-jordan-9-retro-og-white-and-black'},
{group:'A',category:'Jordan Retro 3',name:'Air Jordan 3 Retro “Play Your Way”',sizes:'34 / 35 / 36 / 37 / 38 / 39 / 40',price:790,audience:'Unisex',image:'galleries/2-1.jpg',source:'https://www.nike.com/launch/t/air-jordan-3-hall-of-fame'},
{group:'A',category:'Jordan Hybrid / Otros',name:'Jordan Max Aura Black / Black / Gym Red',sizes:'35 / 36 / 37 / 38 / 39 / 40',price:607,audience:'Hombre',image:'products/max-aura-black-gym-red.jpg',source:'https://novelship.com/air-jordan-max-aura-black-infrared'},
{group:'A',category:'Nike Air Max',name:'Nike Air Max 95 White / Pink / Brown',sizes:'35 / 36 / 37 / 38 / 39 / 40',price:589,audience:'Mujer',image:'real/air-max-95.webp',source:'https://stockx.com/es-us/nike-air-max-95-cuban-link-velvet-brown-w'},
{group:'A',category:'Nike Flight Legacy',name:'Nike Flight Legacy Black / White',sizes:'40.5 / 41',price:598,audience:'Hombre',image:'real/flight-legacy.webp',source:'https://stockx.com/nike-flight-legacy-black-white'},
{group:'A',category:'Nike Air Max',name:'Nike Air Max Command Premium Light Taupe',sizes:'40 / 41 / 42 / 43',price:520,audience:'Hombre',image:'',source:'https://www.nike.com/jp/en/t/air-max-command-womens-shoes-JfvPvR'},
{group:'A',category:'Nike Air Max',name:'Nike Air Max Correlate Black / White / Grey',sizes:'36 / 37 / 38 / 40 / 41 / 42',price:520,audience:'Unisex',image:'',source:'https://www.nike.com/il/t/air-max-correlate-shoes-sZmWR6'},
{group:'B',category:'Jordan Hybrid / Otros',name:'Jordan Son of Mars Low White / Red / Black',sizes:'36 / 37 / 38 / 39 / 40',price:693,audience:'Unisex',image:'real/son-of-mars.webp',source:'https://www.shopwss.com/products/580603_101'},
{group:'B',category:'Nike Air Force 1',name:'Nike Air Force 1 ’07 Black / White / Orange Peel',sizes:'35 / 36 / 37 / 38 / 39 / 40',price:584,audience:'Unisex',image:'',source:'https://www.nike.com/es/t/air-force-1-07-zapatillas-hombre-CcXoUHU9/IX6731-010'},
{group:'B',category:'Nike Air Force 1',name:'Nike Air Force 1 ’07 WNBA 30th Anniversary',sizes:'36 / 37 / 38 / 39 / 40',price:595,audience:'Unisex',image:'',source:'https://www.nike.com/w/complete-the-wnba-fan-look-shoes-4cbgmzom6bzy7ok'},
{group:'B',category:'Nike Air Force 1',name:'Nike Air Force 1 ’07 LV8 “Mexico”',sizes:'39 / 40 / 41',price:595,audience:'Hombre',image:'',source:'https://www.nike.com/mx/t/tenis-para-hombre-nike-air-force-1-07-lv8-mkYmss6V'},
{group:'B',category:'Nike Diamond / DT / Griffey',name:'Nike Air Griffey Max 1',sizes:'39 / 40 / 41 / 42',price:650,audience:'Hombre',image:'real/griffey-max-1.webp',source:'https://www.shiekh.com/nike-air-griffey-max-1-white-black-fresh-water.html'},
{group:'B',category:'Air Jordan 1 Low',name:'Air Jordan 1 Low Summit White / Black',sizes:'36 / 37 / 38 / 39 / 40 / 41 / 42',price:584,audience:'Unisex',image:'',source:'https://www.nike.com/mx/w/air-jordan-1-low-260d2z37eefz4foky'},
{group:'B',category:'Nike Air Force 1',name:'Nike Air Force 1 Blanco / Negro',sizes:'37 / 38 / 39 / 40',price:558,audience:'Unisex',image:'products/air-force-1-white-black.jpeg',source:'https://www.nike.com/mx/w/air-force-1-1ef98z2eqihz5sj3yzom6b'},
{group:'C',category:'Jordan Retro 4',name:'Air Jordan 4 x J Balvin “Amazonas”',sizes:'40 / 41 / 42 / 43',price:1300,audience:'Hombre',image:'real/jordan-4-amazonas.webp',source:'https://www.nike.com/mx/launch/t/air-jordan-4-j-balvin-amazonas'},
{group:'C',category:'Jordan Retro 1',name:'Air Jordan 1 High OG “Shattered Backboard”',sizes:'36 / 37 / 38 / 39 / 40 / 41 / 42',price:659,audience:'Unisex',image:'products/jordan-1-shattered-backboard.webp',source:'https://www.nike.com/mx/w/air-jordan-1-zapatillas-aj85gzy7ok'},
{group:'C',category:'Jordan Retro 4',name:'Air Jordan 4 Retro “Tour Yellow”',sizes:'36 / 37 / 38 / 39 / 40',price:693,audience:'Unisex',image:'',source:'https://www.nike.com/mx/w/jordan-jordan-4-37eefz6ymx6zcsxjzy7ok'},
{group:'C',category:'Jordan Hybrid / Otros',name:'Jordan Max Aura Black / White',sizes:'36 / 37 / 38 / 39 / 40 / 41 / 42',price:607,audience:'Hombre',image:'',source:'https://novelship.com/air-jordan-max-aura-black-infrared'},
{group:'C',category:'Jordan Retro 1',name:'Air Jordan 1 Mid SE Black / Gold / Pink',sizes:'35 / 36 / 37 / 38',price:589,audience:'Mujer',image:'products/jordan-1-mid-pinksicle.jpg',source:'https://www.nike.com/mx/w/air-jordan-1-zapatillas-aj85gzy7ok'},
{group:'C',category:'Jordan Retro 3',name:'Air Jordan 3 Retro GS “Spring Flowers”',sizes:'35 / 36 / 37 / 38 / 39',price:617,audience:'Mujer',image:'',source:'https://www.nike.com/mx/w/jordan-calzado-37eefz98pddzj5jwzy7ok'},
{group:'C',category:'Nike Air Max',name:'Nike Air Max Correlate White / New Green / Bright Mango / Black',sizes:'35 / 36 / 37 / 38 / 39 / 40',price:583,audience:'Unisex',image:'',source:'https://www.nike.com/il/t/air-max-correlate-shoes-sZmWR6'},
{group:'D',category:'Jordan 6 Rings',name:'Jordan 6 Rings White / University Red / Black',sizes:'37 / 38 / 39 / 40',price:659,audience:'Unisex',image:'real/jordan-6-rings.webp',source:'https://www.shoepalace.com/products/jordan-322992-164-6-rings-mens-basketball-shoes-white-varsity-red-black'},
{group:'D',category:'Nike Diamond / DT / Griffey',name:'Nike Air Diamond Turf II',sizes:'36 / 37 / 38 / 39 / 40 / 41 / 42 / 43',price:583,audience:'Unisex',image:'real/diamond-turf.webp',source:'https://www.dtlr.com/products/nike-air-diamond-turf-ii-prime-red-mf-red-hq2631-600'},
{group:'D',category:'Nike Diamond / DT / Griffey',name:'Nike Air DT Max ’96 Low White / Metallic',sizes:'35 / 36 / 37 / 38 / 39 / 40',price:520,audience:'Unisex',image:'products/air-dt-max-96-low.webp',source:'https://www.nike.com/mx/w/calzado-1v79xz3r09wz9hh0lzy7ok'},
{group:'D',category:'Nike Basketball / Performance',name:'Nike Zoom LeBron NXXT Gen “Black Wolf Grey”',sizes:'40 / 40.5',price:630,audience:'Hombre',image:'',source:'https://www.nike.com/t/lebron-nxxt-gen-basketball-shoes-55g4w1/DR8784-004'},
{group:'D',category:'Jordan Hybrid / Otros',name:'Air Jordan Access “Black Gym Red”',sizes:'40 / 41 / 42',price:583,audience:'Hombre',image:'real/jordan-access.webp',source:'https://item.rakuten.co.jp/limited-edt/ar3762-001/'},
{group:'D',category:'Nike Air Force 1',name:'Nike Air Force 1 ’07 Light British Tan / Sail / Hemp / Metallic Gold',sizes:'35 / 36 / 37 / 38 / 39 / 40',price:520,audience:'Mujer',image:'products/air-force-1-light-british-tan.webp',source:'https://www.nike.com/mx/w/air-force-1-1ef98z2eqihz5sj3yzom6b'},
{group:'D',category:'Nike Air Max',name:'Nike Air Max Bolt',sizes:'36 / 37 / 38 / 39',price:416,audience:'Mujer',image:'',source:'https://www.nike.com/mx/w/calzado-1v79xz3r09wz9hh0lzy7ok'},
{group:'E',category:'Jordan Hybrid / Otros',name:'Jordan Lift Off White / Black / Wolf Grey',sizes:'40 / 41 / 42',price:468,audience:'Hombre',image:'real/jordan-lift-off.webp',source:'https://stockx.com/air-jordan-lift-off-white'},
{group:'E',category:'Jordan Retro 3',name:'Air Jordan 3 Retro “Pure Money”',sizes:'36 / 37 / 38 / 39 / 40 / 41 / 42',price:651,audience:'Unisex',image:'products/jordan-3-pure-money.webp',source:'https://www.nike.com/mx/w/jordan-calzado-37eefz98pddzj5jwzy7ok'},
{group:'E',category:'Air Jordan 1 Low',name:'Air Jordan 1 Low “Shattered Backboard Alternate”',sizes:'36 / 37 / 38 / 39 / 40 / 41',price:652,audience:'Unisex',image:'galleries/31-1.webp',source:'https://www.topsandbottomsusa.com/products/jordan-mens-air-jordan-1-low-shattered-backboard-alternate-shoes-553558-081'},
{group:'E',category:'Air Jordan 1 Low',name:'Air Jordan 1 Low “Inner Beast”',sizes:'35 / 36 / 37',price:653,audience:'Mujer',image:'',source:'https://www.nike.com/mx/w/air-jordan-1-low-260d2z37eefz4foky'},
{group:'E',category:'Nike Basketball',name:'Nike LeBron Witness 9',sizes:'40 / 41',price:346,audience:'Hombre',image:'',source:'https://www.nike.com/t/lebron-witness-9-basketball-shoes-h9SkAFPT'},
{group:'E',category:'Nike Air Force 1',name:'Nike Air Force 1 Rust Pink / Metallic Red',sizes:'36 / 37 / 38',price:655,audience:'Mujer',image:'products/air-force-1-rust-pink.webp',source:'https://www.nike.com/w/complete-the-wnba-fan-look-shoes-4cbgmzom6bzy7ok'},
{group:'E',category:'Nike Shox',name:'Nike Shox R4 College Grey / Volt',sizes:'35 / 36 / 37 / 38',price:451,audience:'Unisex',image:'products/shox-r4-college-grey.jpg',source:'https://www.nike.com/mx/w/calzado-1v79xz3r09wz9hh0lzy7ok'},
{group:'F',category:'Jordan Retro 5',name:'Air Jordan 5 Retro “Halloween”',sizes:'35 / 36 / 37 / 38 / 39 / 40',price:815,audience:'Unisex',image:'',sku:'HQ7980-001',source:'http://nike.com.pe/air-jordan-5-retro-haloween-zapatillas-para-hombre/hq7978-001/11112211015.html',note:'No tomar en cuenta la última imagen. Poner fondo blanco.'},
{group:'F',category:'Jordan Retro 4',name:'Air Jordan 4 Retro “Flight Club”',sizes:'36 / 37 / 38 / 39 / 40',price:797,audience:'Unisex',image:'',sku:'IM4026-100',source:'https://www.ebay.com/itm/287072006055',note:'No tomar en cuenta las últimas 4 imágenes.'},
{group:'F',category:'Jordan Retro 4',name:'Air Jordan 4 Retro “She’s A Star”',sizes:'36 / 37.5 / 38 / 39 / 40',price:841,audience:'Mujer',image:'',sku:'IO2829-600',source:'https://thesolesupplier.co.uk/release-dates/nike/air-jordan-4/air-jordan-4-retro-gs-shes-a-star/',note:''},
{group:'F',category:'Jordan 1',name:'Air Jordan 1 Mid SE Black / Opti Yellow / Silver',sizes:'36 / 37 / 38 / 39 / 40',price:630,audience:'Unisex',image:'',sku:'IV6811-001',source:'https://www.bbbranded.com/products/y-air-jordan-1-mid-se-iv6811-001',note:''},
{group:'F',category:'Jordan Hybrid / Otros',name:'Jordan Son Of Mars Low Rojo Pasión / Neblina Gris / White / Black',sizes:'36 / 37 / 38 / 39 / 40',price:705,audience:'Unisex',image:'',sku:'IR0519-600',source:'https://www.nike.com.pe/air-jordan-4-retro-zapatillas-para-hombre/fq8138-600/11084881021.html',note:''},
{group:'F',category:'Air Jordan 1 Low',name:'Air Jordan 1 Retro Low OG “Banned”',sizes:'36 / 37 / 38 / 39 / 40',price:470,audience:'Unisex',image:'',sku:'IW6277-001',source:'https://www.shiekh.com/jordan-grade-school-air-jordan-1-low-og-black-red-iw6277-001.html',note:''},
{group:'F',category:'Jordan Hybrid / Otros',name:'Jordan Son Of Mars Low Black / University Red',sizes:'37 / 39 / 40',price:550,audience:'Hombre',image:'',sku:'IR0519-003',source:'https://www.kickscrew.com/products/gs-air-jordan-son-of-mars-low-black-university-red-ir0519-003',note:''},
{group:'G',category:'Jordan Hybrid / Otros',name:'Jordan Max Aura Cool Grey / Gym Red / Black / White',sizes:'37 / 38 / 39 / 40',price:607,audience:'Hombre',image:'',sku:'AQ9214-012',source:'https://zapatos.es/p/zapatos-nike-jordan-max-aura-gs-aq9214-012-cool-grey-gym-red-black-white',note:''},
{group:'G',category:'Nike Air Force 1',name:'Nike Air Force 1 ’07 Premium “Flowers”',sizes:'36 / 36.5 / 37.5 / 38 / 38.5',price:589,audience:'Mujer',image:'',sku:'IB6644-001',source:'https://skstore.eu/en/nike-air-force-1-07-premium-black-shoes.html',note:''},
{group:'G',category:'Nike Air Force 1',name:'Nike Air Force 1 Obsidiana / Azul Difuso / Perla Suave / Aluminio',sizes:'36 / 37 / 38 / 39',price:449,audience:'Mujer',image:'',sku:'IM6969-451',source:'https://www.nike.com/us/es/t/tenis-para-ninos-grandes-nike-air-force-1-3JNSvS/IM6969-451',note:'Poner fondo blanco.'},
{group:'G',category:'Jordan Retro 1',name:'Air Jordan 1 Mid SE “Space Jam”',sizes:'40 / 41 / 42 / 43',price:797,audience:'Unisex',image:'productos/IX6374-001/01-lateral.webp',sku:'IX6374-001',source:'https://stockx.com/air-jordan-1-mid-se-space-jam-air-bugs',note:''},
{group:'G',category:'Air Jordan 1 Low',name:'Air Jordan 1 Retro Low OG “Chicago”',sizes:'35 / 36 / 37 / 38 / 39 / 40',price:520,audience:'Unisex',image:'productos/HQ6999-600/01-lateral.webp',sku:'HQ6999-600',source:'https://stockx.com/air-jordan-1-retro-low-og-chicago-2025',note:''},
{group:'G',category:'Air Jordan 1 Low',name:'Air Jordan 1 Low SE “Magic Ball”',sizes:'36 / 37 / 38 / 39 / 40 / 41 / 42',price:693,audience:'Unisex',image:'productos/IX6375-001/01-lateral.webp',sku:'IX6375-001',source:'https://stockx.com/air-jordan-1-low-se-space-jam-magic-ball',note:''},
{group:'G',category:'Jordan Retro 14',name:'Air Jordan 14 Retro “Forest Green”',sizes:'36 / 37 / 38 / 39 / 40',price:815,audience:'Unisex',image:'productos/487471-300/01-lateral.webp',sku:'487471-300',source:'https://stockx.com/air-jordan-14-retro-white-forest-green-2026',note:''},
{group:'H',category:'Air Jordan 1 Low',name:'Air Jordan 1 Low Method Of Make',sizes:'35.5 / 36 / 37 / 38',price:642,audience:'Unisex',image:'productos/HQ2186-100/01-lateral.webp',sku:'HQ2186-100',source:'https://stockx.com/air-jordan-1-low-method-of-make-legend-light-brown-womens',note:''},
{group:'H',category:'Nike Air Force 1',name:'Nike Air Force 1 Low “What The LA”',sizes:'40 / 41',price:1137,audience:'Hombre',image:'productos/CT1117-100/01-lateral.webp',sku:'CT1117-100',source:'https://stockx.com/nike-air-force-1-low-what-the-la',note:''},
{group:'H',category:'Jordan Retro 4',name:'Air Jordan 4 Retro “Toro Bravo”',sizes:'40 / 41 / 42 / 43',price:964,audience:'Hombre',image:'productos/FQ8138-600/01-lateral.webp',sku:'FQ8138-600',source:'https://stockx.com/air-jordan-4-retro-toro-bravo-2026',note:''},
{group:'H',category:'Jordan Retro 4',name:'Air Jordan 4 Retro OG Nigel Sylvester “Brick After Brick”',sizes:'40 / 41 / 42',price:1300,audience:'Hombre',image:'productos/IQ8055-100/01-lateral.webp',sku:'IQ8055-100',source:'https://stockx.com/air-jordan-4-retro-og-nigel-sylvester-brick-after-brick',note:''},
{group:'H',category:'Jordan Retro 4',name:'Air Jordan 4 Retro “Lakers”',sizes:'40 / 41 / 42',price:1200,audience:'Hombre',image:'productos/FV5029-500/01-lateral.webp',sku:'FV5029-500',source:'https://stockx.com/air-jordan-4-retro-lakers',note:''},
{group:'H',category:'Jordan Retro 1',name:'Air Jordan 1 Retro Low OG SP Travis Scott “Medium Olive”',sizes:'40 / 41 / 42',price:3315,audience:'Hombre',image:'productos/DM7866-200/01-lateral.webp',sku:'DM7866-200',source:'https://stockx.com/air-jordan-1-retro-low-og-sp-travis-scott-medium-olive',note:''},
{group:'H',category:'Jordan Retro 4',name:'Air Jordan 4 Retro “Lakers” GS',sizes:'36 / 37 / 38 / 39 / 40',price:728,audience:'Unisex',image:'productos/IB4171-500/01-lateral.webp',sku:'IB4171-500',source:'https://stockx.com/air-jordan-4-retro-lakers-gs',note:''},
{group:'I',category:'Nike V5 RNR',name:'Nike V5 RNR “Game Day”',sizes:'35 / 36 / 37 / 38 / 39 / 40',price:560,audience:'Unisex',image:'productos/IV5728-657/01-lateral.webp',sku:'IV5728-657',source:'https://stockx.com/nike-v5-rnr-jackie-robinson-day',note:''},
{group:'I',category:'Nike V5 RNR',name:'Nike V5 RNR Womens',sizes:'35 / 36 / 37 / 38 / 39',price:560,audience:'Mujer',image:'productos/II6294-600/01-lateral.webp',sku:'II6294-600',source:'https://stockx.com/nike-air-max-90-premium-mixtape-side-a',note:''},
{group:'I',category:'Nike Air Force 1',name:'Nike Air Force 1 Low Retro Premium',sizes:'35 / 36 / 37 / 38 / 39',price:683,audience:'Mujer',image:'productos/IR0871-600/01-lateral.webp',sku:'IR0871-600',source:'https://stockx.com/nike-air-force-1-low-retro-premium-ribbon-lace-hydrogen-blue-womens',note:''},
{group:'I',category:'Nike Air Force 1',name:'Nike Air Force 1 Low ’07 Premium “Iron Man”',sizes:'40.5 / 41 / 41.5 / 42 / 42.5',price:750,audience:'Hombre',image:'productos/IX8058-687/01-lateral.webp',sku:'IX8058-687',source:'https://stockx.com/nike-air-force-1-low-07-premium-patent-gym-red-bright-ceramic',note:''},
{group:'I',category:'Jordan Jumpman',name:'Air Jordan Jumpman Jack TR Travis Scott x Chase B',sizes:'40 / 40.5 / 41 / 41.5 / 42 / 42.5 / 43',price:1200,audience:'Hombre',image:'productos/IH7971-001/01-lateral.webp',sku:'IH7971-001',source:'https://stockx.com/air-jordan-jumpman-jack-tr-travis-scott-x-chase-b-black-night-silver',note:''},
{group:'I',category:'Jordan Retro 3',name:'Air Jordan 3 Retro “True Blue”',sizes:'40 / 40.5 / 41.5 / 42 / 43',price:1200,audience:'Unisex',image:'productos/IF4396-104/01-lateral.webp',sku:'IF4396-104',source:'https://stockx.com/air-jordan-3-retro-true-blue-2026',note:''},
{group:'I',category:'Jordan Retro 3',name:'Air Jordan 3 Retro “True Blue” GS',sizes:'35 / 36 / 37.5 / 38 / 39',price:745,audience:'Unisex',image:'productos/DM0967-104/01-lateral.webp',sku:'DM0967-104',source:'https://stockx.com/air-jordan-3-retro-true-blue-2026-gs',note:''},
{group:'J',category:'Jordan Retro 4',name:'Air Jordan 4 Retro OG “Bred”',sizes:'40 / 41 / 42 / 43',price:1300,audience:'Unisex',image:'productos/IX8180-001/01-lateral.webp',sku:'IX8180-001',source:'https://stockx.com/air-jordan-4-retro-og-bred-2026',note:''},
{group:'J',category:'Nike Air Force 1',name:'Nike Air Force 1 Low ’07 Premium “Black Patent”',sizes:'36 / 37 / 38 / 39 / 40',price:884,audience:'Unisex',image:'productos/IX8180-001/01-lateral.webp',sku:'IX4857-001',source:'https://stockx.com/nike-air-force-1-low-07-premium-black-patent',note:''},
{group:'J',category:'Jordan Hybrid / Otros',name:'Jordan Son Of Mars Low “Grey Cement”',sizes:'40.5 / 41 / 41.5 / 42 / 42.5',price:832,audience:'Unisex',image:'productos/580603-006/01-lateral.webp',sku:'580603-006',source:'https://stockx.com/air-jordan-son-of-mars-low-grey-cement',note:''},
{group:'J',category:'Jordan Hybrid / Otros',name:'Jordan Son Of Mars Low “Grey Cement” GS',sizes:'35 / 36 / 37 / 38 / 39',price:711,audience:'Unisex',image:'productos/IR0519-006/01-lateral.jpg',sku:'IR0519-006',source:'https://stockx.com/air-jordan-son-of-mars-low-grey-cement-gs',note:''},
{group:'J',category:'Jordan Retro 3',name:'Air Jordan 3 Retro TEX “Lola Bunny”',sizes:'35 / 36 / 37 / 38 / 39 / 40',price:815,audience:'Mujer',image:'productos/IZ1694-600/01-lateral.webp',sku:'IZ1694-600',source:'https://stockx.com/air-jordan-3-retro-tex-starfish-womens',note:''},
{group:'J',category:'Nike Mind',name:'Nike Mind 001 “Black Chrome”',sizes:'40 / 41 / 42',price:600,audience:'Hombre',image:'productos/HQ4307-001/01-lateral.webp',sku:'HQ4307-001',source:'https://stockx.com/nike-mind-001-slide-black-chrome',note:''},
{group:'J',category:'Nike Mind',name:'Nike Mind 001 “Light Smoke Grey”',sizes:'40 / 41 / 42',price:600,audience:'Hombre',image:'productos/HQ4307-003/01-lateral.webp',sku:'HQ4307-003',source:'https://stockx.com/nike-mind-001-slide-light-smoke-grey',note:''},
{group:'K',category:'Nike Mind',name:'Nike Mind 001 “Black Chrome” Womens',sizes:'40 / 41 / 42',price:600,audience:'Mujer',image:'productos/HQ4309-001/01-lateral.webp',sku:'HQ4309-001',source:'https://stockx.com/nike-mind-001-slide-black-chrome-womens',note:''}
];
// Códigos, enlaces y observaciones tomados exclusivamente de SNKRS (1).xlsx.
const spreadsheetMetadata=[
  ['IX6180-100','https://samtabak.com/products/gs-air-jordan-9-retro-og-space-jam-ix6180-100',''],
  ['IO2076-100','https://samtabak.com/products/gs-air-jordan-3-retro-play-your-way-io2076-100',''],
  ['AQ9214-006','https://novelship.com/es-us/air-jordan-max-aura-black-gym-red-gs',''],
  ['HF7054-012','https://www.footy.com/p/nike-air-max-95-older-kids-shoes-grey/694a2a0f4f62009b36685a23/',''],
  ['BQ4212-002','https://www.goat.com/sneakers/flight-legacy-black-white-bq4212-002',''],
  ['694862-200','https://www.n-sport.net/lifestyle-patike/muske-patike-nike-air-max-command-20.html',''],
  ['511416-011','https://articulo.mercadolibre.com.pe/MPE-655050748-zapatillas-nike-air-max-correlate-black-white-511416-011--_JM',''],
  ['IR0519-101','https://www.nike.com.pe/jordan-son-of-mars-low-zapatillas-para-hombre/580603-101/11084738017.html','No tomar en cuenta la séptima ni la última imagen.'],
  ['IQ0205-100','https://www.nike.com/us/es/t/tenis-para-ninos-grandes-nike-air-force-1-XfzEDzQ5/IQ0205-100','Poner fondo blanco.'],
  ['IR1968-133','https://www.kickscrew.com/products/wmns-nike-air-force-1-low-wnba-30th-anniversary-ir1968-133',''],
  ['IR5896-030','https://www.headquarterstore.com/es/products/nike-air-force-1-mexico-ir5896-030',''],
  ['IV6222-410','https://reynoldsandsons.com/products/nike-air-griffey-max-1-hbcu-swingman-gs-iv6222-410',''],
  ['553560-045','https://simple.ripley.com.pe/zapatillas-nike-air-jordan-1-low-553560-045-ninos-pmp20001533854',''],
  ['CT3839-100','https://simple.ripley.com.pe/zapatillas-hombre-nike-urbanas-blanco-dh2987-101-court-vis-2025280147540','No tomar en cuenta las dos últimas imágenes.'],
  ['IW2872-700','https://cityjeans.com/products/mens-air-jordan-4-retro-x-j-balvin-amazonas-lemonade-multicolor-iw2872-700-iw2872-700',''],
  ['FD1437-008','https://www.futurevisions.pe/futurevisions-pe/product/80200745/zap-dz5485-201-air-jordan-1-re/80200765','No tomar en cuenta la segunda ni la última imagen.'],
  ['408452-102','https://cityjeans.com/products/big-kids-air-jordan-4-retro-tour-yellow-white-tour-yellow-dark-blue-grey-black-408452-102-408452-102',''],
  ['AQ9214-011','https://www.zakcret.gr/en/jordan-max-aura-aq9214-011-leyko-mayro',''],
  ['II1254-001','https://thesolesupplier.co.uk/release-dates/nike/air-jordan-1/air-jordan-1-mid-se-gs-world-tour-multi/',''],
  ['II0599-600','https://www.sneakersnstuff.com/products/jordan-air-jordan-3-retro-spring-flowers-big-kids-gs-ii0599-600','Poner fondo blanco.'],
  ['511417-136','https://www.nike.com.pe/nike-air-max-correlate-zapatillas-para-mujer/511417-136/10677147014.html',''],
  ['323419-164','https://www.kickscrew.com/products/gs-air-jordan-6-rings-white-varsity-red-black-323419-164',''],
  ['IR4727-100','https://www.bbbranded.com/products/y-nike-air-diamond-turf-ii-ir4727-100',''],
  ['IR4714-100','https://www.shiekh.com/nike-grade-school-air-dt-max-96-low-white-metallic-silver-white-ir4714-100.html','Poner fondo blanco. No tomar en cuenta la última imagen.'],
  ['DR8784-005','https://articulo.mercadolibre.com.pe/MPE-655104518-zapatillas-nike-zoom-lebron-nxxt-gen-urbano-dr8784-005--_JM','Poner fondo blanco.'],
  ['AR3762-001','https://tiendamia.com.pe/p/amz/b07slnlp6g/nike-zapatillas-hombre-air-force-1-07-lv8-zapatos',''],
  ['IV5197-201','http://bbbranded.com/products/w-nike-air-force-1-07-iv5197-201',''],
  ['CU4152-101','https://articulo.mercadolibre.com.pe/MPE-621254943-zapatilla-nike-air-max-bolt-urbano-original-cu4152101--_JM','Poner fondo blanco.'],
  ['AR4430-101','https://pe.ebay.com/b/Jordan-Lift-Off-White-Grey/15709/bn_7117641379',''],
  ['DM0967-111','https://noirfonce.eu/es-es/products/air-jordan-3-retro-pure-money-dm0967-111',''],
  ['553560-081','https://www.shiekh.com/jordan-grade-school-air-jordan-1-low-black-starfish-white-sail-553560-081.html',''],
  ['HV4775-001','https://www.kickscrew.com/products/gs-air-jordan-1-low-inner-beast-hv4775-001',''],
  ['HQ8034-700','https://www.nike.com.pe/lebron-witness%C2%A09-zapatillas-de-basquet/hq8034-700/11058724019.html','Poner fondo blanco.'],
  ['IQ0213-685','https://www.nike.com/t/air-force-1-big-kids-shoes-XfzEDzQ5/IQ0213-685','Poner fondo blanco.'],
  ['CW2626-008','https://www.footlocker.com/product/~/W2626008.html','Poner fondo blanco.']
];
spreadsheetMetadata.forEach(([sku,source,note],index)=>Object.assign(inventory[index],{sku,source,note}));
const studioPhotoSkus=new Set(['IQ0205-100','II1254-001','323419-164','IR4714-100','AR3762-001','IV5197-201','HV4775-001','HQ8034-700','CW2626-008','IO2829-600','IV6811-001','AQ9214-012','IM6969-451','HQ2186-100','IV5728-657','II6294-600','IR0871-600','580603-006','IZ1694-600']);
const customMainPhoto={'CT1117-100':'productos/CT1117-100/01-lateral.jpg','IR0519-006':'productos/580603-006/01.png'};
inventory.forEach((item,index)=>{item.image=customMainPhoto[item.sku]||(studioPhotoSkus.has(item.sku)?`productos/${item.sku}/01.png`:`360/id-${index}/img01.jpg`);});
const exclusiveProducts=new Set([
  'Air Jordan 9 Retro OG “Space Jam”',
  'Air Jordan 4 x J Balvin “Amazonas”',
  'Air Jordan 1 High OG “Shattered Backboard”',
  'Air Jordan 4 Retro “Tour Yellow”',
  'Air Jordan 3 Retro “Spring Flowers”',
  'Air Jordan 3 Retro “Pure Money”',
  'Air Jordan 1 Low “Shattered Backboard Alternate”',
  'Air Jordan 5 Retro “Halloween”',
  'Air Jordan 4 Retro “Flight Club”',
  'Air Jordan 4 Retro “She’s A Star”',
  'Air Jordan 1 Retro Low OG “Banned”'
]);
const sets={default:inventory,men:inventory.filter(p=>p.audience!=='Mujer'),women:inventory.filter(p=>p.audience!=='Hombre'),exclusive:inventory.filter(p=>exclusiveProducts.has(p.name)),kids:inventory.filter(p=>p.name.includes('GS')),sale:inventory.filter(p=>p.price!==null).sort((a,b)=>a.price-b.price).slice(0,8)};
const money=value=>window.RITMO_I18N ? window.RITMO_I18N.formatPrice(value) : (value===null?'CONSULTAR':`S/ ${value.toLocaleString('es-PE')}`);
const detailUrl=p=>`producto.html?id=${inventory.indexOf(p)}`;
document.dispatchEvent(new Event('inventoryready'));
window.renderEndProductCard = (p, opts = {}) => {
  const isEn = window.RITMO_I18N && window.RITMO_I18N.getLang() === 'en';
  const isSale = Boolean(opts.isSale);
  const isExclusive = exclusiveProducts.has(p.name);
  const originalPrice = isSale && p.price ? Math.round(p.price * 1.25) : null;

  let badgeHtml = '';
  if (isSale && p.price) {
    badgeHtml = `<span class="mf-badge is-sale">-20% OFF</span>`;
  } else if (isExclusive) {
    badgeHtml = `<span class="mf-badge">${isEn ? 'EXCLUSIVE' : 'EXCLUSIVO'}</span>`;
  } else if (p.price === null) {
    badgeHtml = `<span class="mf-badge">${isEn ? 'INQUIRE' : 'CONSULTAR'}</span>`;
  }

  return `
    <article class="mf-product-card">
      <div class="mf-product-media">
        ${badgeHtml}
        <a href="${detailUrl(p)}">
          <img src="assets/${p.image}?v=20261221-v4" alt="${p.name}" loading="lazy">
        </a>
      </div>
      <div class="mf-product-caption">
        <h3 class="mf-product-title"><a href="${detailUrl(p)}">${p.name}</a></h3>
        <p class="mf-product-cats">${p.audience}, ${p.category}</p>
        <div class="mf-product-price-row">
          <div class="mf-product-price">
            ${originalPrice ? `<span class="price-old">${money(originalPrice)}</span><span class="price-sale">${money(p.price)}</span>` : `<span>${money(p.price)}</span>`}
          </div>
          <a href="${detailUrl(p)}" class="mf-product-action">${isEn ? 'SELECT OPTIONS →' : 'VER OPCIONES →'}</a>
        </div>
      </div>
    </article>`;
};

const grid = document.querySelector('[data-products]');
if (grid) {
  const sidebarEl = document.getElementById('end-filters-sidebar');
  if (sidebarEl && !sidebarEl.innerHTML.trim()) {
    const categories = [...new Set(inventory.map(p => p.category))];
    const sizesList = ['35', '36', '37', '38', '39', '40', '41', '42', '43'];
    sidebarEl.innerHTML = `
      <div class="mf-facet is-open">
        <button type="button" class="mf-facet-trigger"><span>MARCA / BRAND</span><span>−</span></button>
        <div class="mf-facet-body">
          <div class="mf-facet-list">
            <button type="button" class="mf-facet-option active" data-facet-group="brand" data-facet-val="all">Todos / All</button>
            <button type="button" class="mf-facet-option" data-facet-group="brand" data-facet-val="brand-jordan">Jordan</button>
            <button type="button" class="mf-facet-option" data-facet-group="brand" data-facet-val="brand-nike">Nike</button>
            <button type="button" class="mf-facet-option" data-facet-group="brand" data-facet-val="brand-airforce">Air Force 1</button>
            <button type="button" class="mf-facet-option" data-facet-group="brand" data-facet-val="brand-airmax">Air Max</button>
          </div>
        </div>
      </div>
      <div class="mf-facet is-open">
        <button type="button" class="mf-facet-trigger"><span>GÉNERO / GENDER</span><span>−</span></button>
        <div class="mf-facet-body">
          <div class="mf-facet-list">
            <button type="button" class="mf-facet-option active" data-facet-group="gender" data-facet-val="all">Todos / All</button>
            <button type="button" class="mf-facet-option" data-facet-group="gender" data-facet-val="Hombre">Hombre / Men</button>
            <button type="button" class="mf-facet-option" data-facet-group="gender" data-facet-val="Mujer">Mujer / Women</button>
            <button type="button" class="mf-facet-option" data-facet-group="gender" data-facet-val="Unisex">Unisex</button>
            <button type="button" class="mf-facet-option" data-facet-group="gender" data-facet-val="GS">Niños / GS</button>
          </div>
        </div>
      </div>
      <div class="mf-facet">
        <button type="button" class="mf-facet-trigger"><span>CATEGORÍAS</span><span>+</span></button>
        <div class="mf-facet-body">
          <div class="mf-facet-list">
            <button type="button" class="mf-facet-option active" data-facet-group="category" data-facet-val="all">Todas / All</button>
            ${categories.map(c => `<button type="button" class="mf-facet-option" data-facet-group="category" data-facet-val="${c}">${c}</button>`).join('')}
          </div>
        </div>
      </div>
      <div class="mf-facet">
        <button type="button" class="mf-facet-trigger"><span>TALLAS EU</span><span>+</span></button>
        <div class="mf-facet-body">
          <div class="mf-facet-sizes">
            <button type="button" class="mf-facet-size-btn active" data-facet-group="size" data-facet-val="all">ALL</button>
            ${sizesList.map(s => `<button type="button" class="mf-facet-size-btn" data-facet-group="size" data-facet-val="${s}">${s}</button>`).join('')}
          </div>
        </div>
      </div>
      <div class="mf-facet">
        <button type="button" class="mf-facet-trigger"><span>PRECIO</span><span>+</span></button>
        <div class="mf-facet-body">
          <div class="mf-facet-list">
            <button type="button" class="mf-facet-option active" data-facet-group="price" data-facet-val="all">Todos / All</button>
            <button type="button" class="mf-facet-option" data-facet-group="price" data-facet-val="under-600">Menos de S/ 600</button>
            <button type="button" class="mf-facet-option" data-facet-group="price" data-facet-val="600-900">S/ 600 – S/ 900</button>
            <button type="button" class="mf-facet-option" data-facet-group="price" data-facet-val="over-900">Más de S/ 900</button>
            <button type="button" class="mf-facet-option" data-facet-group="price" data-facet-val="consult">Por consultar</button>
          </div>
        </div>
      </div>
      <button type="button" class="mf-btn-outline" id="end-clear-filters" style="width:100%;justify-content:center;margin-top:14px;">LIMPIAR FILTROS</button>
    `;
  }

  const key = grid.dataset.products || 'default';
  const baseProducts = sets[key] || sets.default;
  const isSalePage = key === 'sale';
  const countEl = document.getElementById('catalog-count-display');
  const params = new URLSearchParams(location.search);
  const query = (params.get('q') || '').trim();
  const initialFilter = params.get('filter') || 'all';

  const state = {
    brand: 'all',
    gender: 'all',
    category: 'all',
    size: 'all',
    price: 'all',
    section: initialFilter,
    sort: 'featured'
  };

  const normalized = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  const matchesSize = (p, targetSize) => {
    if (targetSize === 'all') return true;
    const t = Number(targetSize);
    return p.sizes.split('/').some(part => {
      const range = part.trim().match(/^(\d+(?:\.\d+)?)\s*[–-]\s*(\d+(?:\.\d+)?)$/);
      if (range) return t >= Number(range[1]) && t <= Number(range[2]);
      return part.trim() === targetSize;
    });
  };

  const applyFilters = () => {
    let items = [...baseProducts];

    if (query) {
      const terms = normalized(query).split(/\s+/).filter(Boolean);
      items = items.filter(p => terms.every(term => normalized(`${p.name} ${p.category} ${p.audience} ${p.sizes} ${p.sku || ''}`).includes(term)));
    }

    if (state.section === 'exclusive') {
      items = items.filter(p => exclusiveProducts.has(p.name));
    }

    if (state.brand !== 'all') {
      if (state.brand === 'brand-jordan') items = items.filter(p => p.name.toLowerCase().includes('jordan') || p.category.toLowerCase().includes('jordan'));
      else if (state.brand === 'brand-nike') items = items.filter(p => p.name.toLowerCase().includes('nike') || p.category.toLowerCase().includes('nike'));
      else if (state.brand === 'brand-airforce') items = items.filter(p => p.name.toLowerCase().includes('force') || p.category.toLowerCase().includes('force'));
      else if (state.brand === 'brand-airmax') items = items.filter(p => p.name.toLowerCase().includes('air max') || p.category.toLowerCase().includes('air max'));
    }

    if (state.gender !== 'all') {
      if (state.gender === 'Hombre') items = items.filter(p => p.audience === 'Hombre' || p.audience === 'Unisex');
      else if (state.gender === 'Mujer') items = items.filter(p => p.audience === 'Mujer' || p.audience === 'Unisex');
      else if (state.gender === 'Unisex') items = items.filter(p => p.audience === 'Unisex');
      else if (state.gender === 'GS') items = items.filter(p => p.name.includes('GS'));
    }

    if (state.category !== 'all') {
      items = items.filter(p => state.category === 'Nike Basketball' ? p.category.startsWith('Nike Basketball') : p.category === state.category);
    }

    if (state.size !== 'all') {
      items = items.filter(p => matchesSize(p, state.size));
    }

    if (state.price !== 'all') {
      if (state.price === 'under-600') items = items.filter(p => p.price !== null && p.price < 600);
      else if (state.price === '600-900') items = items.filter(p => p.price !== null && p.price >= 600 && p.price <= 900);
      else if (state.price === 'over-900') items = items.filter(p => p.price !== null && p.price > 900);
      else if (state.price === 'consult') items = items.filter(p => p.price === null);
    }

    if (state.sort === 'price-asc') {
      items.sort((a, b) => (a.price === null ? 1 : b.price === null ? -1 : a.price - b.price));
    } else if (state.sort === 'price-desc') {
      items.sort((a, b) => (a.price === null ? 1 : b.price === null ? -1 : b.price - a.price));
    }

    const isEn = window.RITMO_I18N && window.RITMO_I18N.getLang() === 'en';
    if (countEl) {
      countEl.textContent = items.length
        ? (isEn ? `Showing 1–${items.length} of ${baseProducts.length} results` : `Mostrando 1–${items.length} de ${baseProducts.length} resultados`)
        : (isEn ? '0 results' : '0 resultados');
    }

    grid.innerHTML = items.length
      ? items.map(p => window.renderEndProductCard(p, { isSale: isSalePage })).join('')
      : `<p style="grid-column:1/-1;padding:48px 0;color:var(--color-graphite);font-size:14px;">${isEn ? 'No products matched your selected filters.' : 'No encontramos modelos con los filtros seleccionados.'}</p>`;
  };

  // Facet accordions
  document.querySelectorAll('.mf-facet-trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      const facet = btn.closest('.mf-facet');
      const open = facet.classList.toggle('is-open');
      const sign = btn.querySelector('span:last-child');
      if (sign) sign.textContent = open ? '−' : '+';
    });
  });

  // Filter toggle button
  const filterToggle = document.getElementById('end-filter-toggle');
  const plpLayout = document.getElementById('end-plp-layout');
  if (filterToggle && plpLayout) {
    filterToggle.addEventListener('click', () => {
      const open = plpLayout.classList.toggle('filters-open');
      const isEn = window.RITMO_I18N && window.RITMO_I18N.getLang() === 'en';
      filterToggle.textContent = open
        ? (isEn ? 'HIDE FILTERS' : 'OCULTAR FILTROS')
        : (isEn ? 'SHOW FILTERS' : 'MOSTRAR FILTROS');
    });
  }

  // Density 4 | 6 toggle
  document.querySelectorAll('[data-density]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-density]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      grid.classList.toggle('cols-6', btn.dataset.density === '6');
    });
  });

  // Sort select
  document.getElementById('catalog-sort-select')?.addEventListener('change', e => {
    state.sort = e.target.value;
    applyFilters();
  });

  // Facet options
  document.querySelectorAll('[data-facet-group]').forEach(btn => {
    btn.addEventListener('click', () => {
      const group = btn.dataset.facetGroup;
      const val = btn.dataset.facetVal;
      state[group] = state[group] === val && val !== 'all' ? 'all' : val;
      document.querySelectorAll(`[data-facet-group="${group}"]`).forEach(b => {
        b.classList.toggle('active', b.dataset.facetVal === state[group]);
      });
      applyFilters();
    });
  });

  // Clear all filters
  document.getElementById('end-clear-filters')?.addEventListener('click', () => {
    Object.assign(state, { brand: 'all', gender: 'all', category: 'all', size: 'all', price: 'all', section: 'all' });
    document.querySelectorAll('[data-facet-group]').forEach(b => {
      b.classList.toggle('active', b.dataset.facetVal === 'all');
    });
    applyFilters();
  });

  applyFilters();
  window.addEventListener('languagechange', () => {
    const isEn = window.RITMO_I18N && window.RITMO_I18N.getLang() === 'en';
    if (filterToggle && plpLayout) {
      const open = plpLayout.classList.contains('filters-open');
      filterToggle.textContent = open ? (isEn ? 'HIDE FILTERS' : 'OCULTAR FILTROS') : (isEn ? 'SHOW FILTERS' : 'MOSTRAR FILTROS');
    }
    const sortEl = document.getElementById('catalog-sort-select');
    if (sortEl && sortEl.options.length >= 3) {
      sortEl.options[0].textContent = isEn ? 'SORT: FEATURED' : 'ORDENAR: DESTACADOS';
      sortEl.options[1].textContent = isEn ? 'PRICE: LOW TO HIGH' : 'PRECIO: MENOR A MAYOR';
      sortEl.options[2].textContent = isEn ? 'PRICE: HIGH TO LOW' : 'PRECIO: MAYOR A MENOR';
    }
    const clearBtn = document.getElementById('end-clear-filters');
    if (clearBtn) clearBtn.textContent = isEn ? 'CLEAR FILTERS' : 'LIMPIAR FILTROS';
    applyFilters();
  });
}
