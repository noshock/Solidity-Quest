// Stages 5 to 33. Like Emberfall, each one is a place seen from above: a road,
// a river with a bridge, wild edges, buildings, and a landmark behind the gate.
// Colors run from shadow to light. Items read "name x y variant" in map units.
type Realm={
 lawn:string,path:string,leaf:string,leaf2:string,fluid:string,stone:string,roof:string,wall:string,cloth:string,blooms:string,
 edge:string,floor?:string,pave?:string,river?:string,motes:string,mark?:string,crystal?:string,metal?:string,
 sway:number,north:string,roads:number[][],clearings:number[][],items:string
}
// The magic color of each stage's crystals, gate and lamps.
const realmTones='76ffdb 72f6ff ffb4e3 ffaa56 96ffc1 ffee8c 97faff ffa7e6 ff9d4e ffe061 fffca5 78f9ed ffffbb 78dfff 99fff0 ffe692 ffbd71 ffff81 94ffde ffc15d 65ffe3 ffdb70 ffe872 ffbe55 ffdf85 c4f2ff ff8391 ffe67f ff9fcf'.split(' ').map(c=>'#'+c)
const realmSpecs:Realm[]=[
 {// Moonrise Landing: a night woodland camp around the beacon.
  lawn:'173a4c 225a5c 2f7a68 4c9a78',path:'4b4a70 7a769a a9a3b8 d9d0cf',leaf:'0f2038 17455a 2b7a72 6cc096 d6f5bd',leaf2:'141c40 28407a 4672a8 8db9d8 e6f6ff',
  fluid:'10204c 1c4684 3580ba 7fd0ea e2fbff',stone:'2c2c4c 55567c 8285a4 b3b3c6 e8e4e2',roof:'211f44 3a3a78 5563b0 8fa6e6 dbe6ff',wall:'b98c78 ecc79f',cloth:'4a2468 8a4aa8 d08ae0',blooms:'e9f3ff 9fd8ff c9a6ff fff3b0',
  edge:'pine leaf pine',motes:'firefly',sway:8,north:'beacon',roads:[[322,70,256],[442,256,440]],clearings:[[372,330,46,30]],
  items:'house 112 308 0;house 424 428 2;campfire 372 326;log 336 296;stump 404 314;pond 108 414 46;lantern 208 316;lantern 306 432;lantern 146 140;lantern 372 140;well 88 142;tent 432 138 1;rocks 470 330;fence 460 268;crystal 48 346;rocks 162 452;barrel 474 440;crate 366 440;hay 48 452;log 188 262'},
 {// Tideglass Crossing: a sunny ferry beach with boardwalks.
  lawn:'c99463 deb277 efcc8f fbe5b0',path:'6d3f3c 9b5c42 c58050 eab06c',leaf:'12393f 1a6350 35965a 8ccb56 eef58a',leaf2:'1a4a52 2b8a7a 5cc29a c2f0b4 fbffd8',
  fluid:'0f4a78 1a7fae 34b4c8 86ead9 f2fffb',stone:'5a4a5c 8f7d80 baa8a0 dccdb8 fff6e0',roof:'11395c 1c6690 2f9ac0 7ad6e0 e0ffff',wall:'e0b184 fff0cf',cloth:'8a2438 d8474f ff8f78',blooms:'ff7f6a ffd35c fff6da ff9fc0',
  edge:'palm',floor:'sand',pave:'plank',motes:'glint',sway:0,north:'lighthouse',roads:[[318,256,470],[430,60,256]],clearings:[],
  items:'ship 108 209 0;ship 404 206 1;stall 356 302 1;stall 424 302 0;house 96 416 1;house 440 432 0;crate 150 296;crate 124 300;barrel 176 298;shell 44 330;shell 340 452;barrel 372 428;crate 472 326;rocks 60 262;coral 200 456;lantern 206 420;lantern 306 308;crane 62 146;crate 122 146;barrel 420 142;crate 448 144;shell 186 142;fence 340 140;rocks 480 360'},
 {// Prism Gardens: blossom groves and flower beds round a glasshouse.
  lawn:'2f6a55 48905c 6cb668 a5dc7e',path:'9a6a72 c4948a e4bda4 fbe2c4',leaf:'5a2450 a03e74 e06c9c ffa6bc ffe6e2',leaf2:'1a3a48 246a5c 4aa06a a0d874 f0f9a8',
  fluid:'234a8a 3478b8 55aede 9ce6f0 f4ffff',stone:'5c5078 8d82a6 b8aecb ded5e4 fffaf4',roof:'5a2a68 8f449a c971c0 f3a9dc ffe6fa',wall:'dfb0b0 fff0ea',cloth:'5a2a88 9a58c8 d8a0ee',blooms:'ff8fc4 fff3f8 ffd766 c08aff 7fe0ff',
  edge:'leaf leafB leaf',motes:'petal',crystal:'3a5aa8 7ab8ea ffffff',sway:7,north:'conservatory',roads:[[330,50,470],[438,120,256]],clearings:[[128,330,56,36],[392,330,56,36]],
  items:'fountain 128 336;gazebo 396 338;bed 60 288 1;bed 184 286 2;bed 338 278 3;bed 452 278 1;crystal 50 380 2;crystal 466 384 2;bed 330 400 2;bed 452 414 3;house 124 432 1;topiary 192 440;topiary 312 440;hedge 380 456;bed 450 456 4;hedge 56 460;bed 90 138 2;hedge 150 138;bed 368 138 4;hedge 430 138;topiary 201 144;topiary 311 144;crystal 472 142'},
 {// Comet Stair: a high plateau of star stone under fallen comets.
  lawn:'28224e 3a3468 544a86 7a6ea8',path:'5a3a58 8a5c70 bd8a86 eec4a0',leaf:'1c1740 3a2a6a 6a4a9c b48ad0 f3d8ff',leaf2:'2a1a40 6a2f58 b85a62 f3a068 ffe7a6',
  fluid:'0b0a2a 1d1c56 3a3a92 8a7ae0 fff0c8',stone:'1f1c3e 3e3a68 6a6596 a39cc4 e8dff0',roof:'3a1a3a 74324c b85a52 f39a5a ffe09a',wall:'8f7aa8 d9c4dc',cloth:'5a2440 b04a4c ff9a5a',blooms:'ffb86a c8a2ff fff0c8 ff8a7a',
  edge:'crag pine crag',floor:'rock',river:'star',motes:'star',sway:8,north:'stairs',roads:[[312,60,256],[420,256,452]],clearings:[[104,314,52,36],[420,424,50,34]],mark:'star',
  items:'comet 420 340;comet 86 430;telescope 420 428;dome 112 304;standing 344 292;standing 480 296;standing 42 366;standing 176 398;spire 312 330;crystal 180 300 2;crystal 474 444;rocks 330 456;rocks 150 458;lantern 206 330;lantern 306 412;stump 366 462;crystal 60 142;standing 120 142;spire 176 142;spire 336 142;standing 396 142;comet 458 144;rocks 194 262'},
 {// Aurora Observatory: a snowfield camp of star watchers.
  lawn:'7fa8cc a8cbe2 cfe6f2 f7fdff',path:'5f7fa8 86a6c4 aecbdc dcedf2',leaf:'16304e 215a72 3f8f96 b9e4e4 ffffff',leaf2:'1c2f58 3a5a96 7fa8d6 d6ecfa ffffff',
  fluid:'2c6a9c 4f9cc8 86cbe6 c4f0fa ffffff',stone:'34486c 5f7a9e 8fabc6 c2d8e6 ffffff',roof:'2a3f6c 5a7fae a8c8e0 e2f2fb ffffff',wall:'a87c68 e8c49c',cloth:'1c5a6a 2f9a8c 8af0c0',blooms:'ffffff bfe6ff 9fffe0',
  edge:'pine',floor:'snow',river:'ice',motes:'snow',sway:8,north:'observatory',roads:[[318,256,440],[436,80,256]],clearings:[[372,316,50,30]],
  items:'igloo 90 316;igloo 170 296;house 420 304 2;telescope 342 356;campfire 340 290;snowman 40 366;house 118 424 1;crystal 470 340 2;globe 200 440;igloo 436 432;telescope 372 440;snowman 330 456;rocks 60 456;lantern 206 352;lantern 306 420;crystal 180 370;crystal 88 142 2;telescope 148 144;lantern 196 144;lantern 316 144;rocks 366 142;crystal 430 142 1;snowman 474 146;log 470 460'},
 {// Guild Registry: an autumn town with the registry at its head.
  lawn:'8a6a34 a98a3e c6aa4c e6cf70',path:'7a5a58 a07f74 c4a58e e8d0ae',leaf:'4a1c2c 94382c d46a2c f7a83c ffe88a',leaf2:'5a2a24 b0522a e88a34 ffc452 fff3a6',
  fluid:'1c4a68 2a789a 48aabc 96dfd8 f6fff0',stone:'52404e 7f6a70 ac9690 d4c0ac fdf0d2',roof:'4a2030 8a3430 c2542e ee8e3e ffd07a',wall:'d8a05e ffe0a0',cloth:'1f3a68 3a66a8 80b0dc',blooms:'ffb347 ff6f4e fff1c0 d6533f',
  edge:'leaf leafB leaf',pave:'slab',motes:'leaf',sway:0,north:'guildhouse',roads:[[312,40,470],[438,40,470]],clearings:[],
  items:'house 70 300 0;house 160 304 1;house 420 300 2;board 334 292;desk 172 398;desk 346 398;globe 400 352;bench 60 342;bench 450 342;house 88 420 2;house 432 430 0;lantern 206 304;lantern 306 304;lantern 206 430;lantern 306 430;books 130 344;barrel 156 436;crate 360 436;bench 366 462;fence 150 462;board 154 142;cart 92 142;barrel 200 144;hay 372 142;crate 420 144;lantern 460 142;cart 100 466'},
 {// Founders Hall: statues and clipped hedges before the marble hall.
  lawn:'2f6a4a 47904f 6cb457 a4d870',path:'7a7a94 a2a2b6 c8c8d2 f2efe6',leaf:'143444 1c5a4c 368a52 86c25a e6f59a',leaf2:'16384c 226a68 46a088 a0dca4 f2ffd0',
  fluid:'1d4a86 2f7cbc 56b2dc a4ebf0 ffffff',stone:'566080 8791ae b5bed0 dde2ea ffffff',roof:'1d2c58 30509a 5684d0 9cc6f4 eaf8ff',wall:'c8c0c4 f7f2ea',cloth:'1f2f6a 3a58b0 8aa8ec',blooms:'ffffff 8fc0ff ffe07a ff9ab0',
  edge:'cypress leaf cypress',pave:'slab',motes:'petal',sway:0,north:'founders',roads:[[320,40,470],[440,140,372]],clearings:[[120,320,60,38],[392,320,60,38]],
  items:'statue 60 300 0;statue 180 300 1;statue 332 300 2;statue 452 300 0;fountain 120 330;fountain 392 330;hedge 72 384;hedge 152 384;hedge 360 384;hedge 440 384;bed 96 452 2;bed 164 420 1;bed 416 452 2;bed 348 420 1;topiary 201 392;topiary 311 392;column 40 456;column 472 456;bench 60 416;bench 452 416;statue 96 142 1;hedge 156 142;topiary 201 144;topiary 311 144;hedge 356 142;statue 416 142 2;column 470 144'},
 {// Council Door: a walled court at dusk.
  lawn:'3a3462 4f4a80 6b66a0 9890c4',path:'4a3a5e 745e84 a088a6 d3bccb',leaf:'241848 4a2c78 7c4ca4 c088d0 ffd9f3',leaf2:'1e2450 36498a 5f7fbc a8c4e6 f2f8ff',
  fluid:'2a1a58 4a3490 7a5cc4 c09cf0 fff0ff',stone:'2f2850 544a7c 7d72a4 aca2c8 e6dcf0',roof:'35184e 602a7c 9846ac d684d4 ffd9f6',wall:'a4809c ecccd2',cloth:'5a1c4c a83a78 f086b0',blooms:'ffb3e4 c6a4ff fff0ff ff8aa8',
  edge:'leaf cypress leafB',pave:'slab',motes:'firefly',sway:0,north:'council',roads:[[324,40,470],[444,40,256]],clearings:[],
  items:'tower 60 308 1;tower 452 308 1;house 136 312 1;house 372 312 1;brazier 201 316;brazier 311 316;statue 200 268 1;statue 312 268 1;desk 176 402;bench 104 358;board 446 392;bench 430 356;house 104 432 1;tower 380 446 0;banner 330 452;banner 460 452;hedge 180 452;fence 356 350;lantern 48 360;lantern 470 360;brazier 110 140;statue 170 142 0;statue 342 142 0;brazier 402 140;crate 460 142;barrel 52 142'},
 {// Armor Workshop: forges on black rock beside a river of fire.
  lawn:'2a2034 40303f 5b444a 7f6058',path:'5e3a3a 88564a b67a56 e6ad72',leaf:'2a1620 5a2a2c 94482e d87a38 ffd070',leaf2:'241c2c 4a3a44 7a6260 b59880 f0dcb0',
  fluid:'5a1420 b02a20 ee5a20 ffa032 fff2a0',stone:'261e30 453846 6d5a62 9c8478 dcc2a0',roof:'2a1a2c 53303c 8a4a44 c87a50 ffc884',wall:'8a5c50 c8987a',cloth:'6a1a24 c03a2c ff8a3a',blooms:'ff8a3a ffd05a d8502c',
  edge:'crag',floor:'rock',river:'lava',motes:'ember',sway:8,north:'smithy',roads:[[318,50,470],[446,256,440]],clearings:[],
  items:'forge 96 308;forge 414 308;anvil 182 300;anvil 334 296;rack 176 366;coal 56 352;coal 468 352;crate 402 350;barrel 430 350;gear 112 398;rack 350 398;house 418 436 0;rack 88 452;anvil 144 448;barrel 176 446;crate 200 452;brazier 201 330;brazier 311 330;brazier 311 448;brazier 201 412;coal 340 452;coal 80 142;anvil 128 142;rack 176 142;rack 342 142;crate 396 142;barrel 424 142;coal 466 142'},
 {// Tournament Court: tents and jousting rings on a bright green.
  lawn:'3f8246 5ea64c 8bca54 c8ea74',path:'a4703f cf9850 eabf6c fce39a',leaf:'16353f 1f6248 46963f a6cf44 fbf592',leaf2:'1a3f44 2a7a50 68b04a c6df5a fffcae',
  fluid:'1a4c86 2a84be 4cbcda 98ecea ffffff',stone:'5a4e62 8b7f8c b8aca8 ddd2bc fff9e0',roof:'5a1a30 a02a3a dc4c40 ff8f58 ffdc96',wall:'e2b070 fff0c0',cloth:'8a1c34 d4363e ff8466',blooms:'ff5f5f fff8d8 ffd24a 6fa8ff',
  edge:'leaf leafB',motes:'leaf',sway:6,north:'grandstand',roads:[[330,40,470]],clearings:[[116,342,74,54],[396,342,74,54]],mark:'ring',
  items:'target 116 350;target 396 350;tent 60 280 0;tent 172 276 1;tent 340 276 2;tent 452 280 3;banner 190 356;banner 322 356;rack 60 432;tent 128 448 0;hay 190 440;fence 60 462;rack 346 440;tent 424 448 1;hay 474 432;bench 354 464;fence 188 466;banner 34 366;banner 478 366;tent 104 140 2;rack 162 142;banner 206 142;banner 306 142;rack 352 142;tent 410 140 3;hay 466 142'},
 {// Bell Tower: a farming town at sunset, ringed by wheat.
  lawn:'9a5a3e bf8044 dca752 f6d57a',path:'8a4e44 b47656 dba274 f8d3a0',leaf:'4a2036 8a3a3c c86440 f4a050 ffe69c',leaf2:'3a2a3c 6c5040 a0803e d8b84c fff2a0',
  fluid:'4a2a68 86487c c8728a f6ab94 fff0c4',stone:'563848 865c60 b8867a deb698 fff0cc',roof:'4a1c34 86303a c4503e f28e52 ffd490',wall:'e0a070 ffe4b4',cloth:'6a1c3c b43a48 f8885c',blooms:'ffd45a ff8a4a fff2c0 e0506a',
  edge:'leaf leafB leaf',motes:'leaf',sway:9,north:'bells',roads:[[316,50,256],[404,256,470],[456,60,256]],clearings:[],
  items:'house 92 304 2;belfry 178 302;wheat 420 272 58 28;house 392 396 0;belfry 468 392;wheat 118 372 92 28;hay 56 422;hay 184 416;cart 104 432;wheat 398 442 84 26;fence 390 324;fence 446 324;well 334 306;barrel 334 392;lantern 206 304;lantern 306 396;bench 190 440;hay 334 420;house 110 134 0;hay 176 142;barrel 204 146;cart 356 142;house 440 134 2;hay 474 346'},
 {// Cipher Atrium: overgrown ruins that still glow with runes.
  lawn:'173a4a 23585c 377c6c 62a884',path:'3a5468 5c7e8c 88aaa8 c2dcc8',leaf:'10283c 17505a 2a8478 74c8a0 dcffd0',leaf2:'152c50 285a90 4a96c4 9ce0ea f4ffff',
  fluid:'0f3058 1a5e8c 2f9ebc 7eeee0 f0fffa',stone:'25384e 48667a 7494a0 aac8c4 ecfae8',roof:'173350 28608a 4a98bc 92dce0 f0ffff',wall:'7c9c9c c8e0d0',cloth:'123c5c 1f7a94 6ae0d8',blooms:'78f9ed d6fff4 9ac8ff ffe9a0',
  edge:'leaf leafB pine',motes:'firefly',mark:'ring',sway:8,north:'monolith',roads:[[322,256,460],[430,60,256]],clearings:[[128,312,64,46],[400,336,52,36]],
  items:'obelisk 128 318;column 68 290;column 190 290 1;column 66 352 1;column 190 352;obelisk 364 300;obelisk 436 300;obelisk 400 372;pond 110 406 44;crystal 46 452 2;column 160 456 1;spire 192 428;globe 344 446;desk 412 440;books 466 446;column 474 384;column 332 384 1;crystal 472 332;rocks 196 380;spire 316 412;obelisk 88 142;column 140 144 1;crystal 190 142;crystal 322 142;column 372 144;obelisk 424 142;rocks 476 142'},
 {// Hall of Judgement: a sunlit marble court.
  lawn:'8a8a5c aeac6e d0cd88 f0ecb0',path:'8c7c94 b4a4b4 d8ccd0 fdf6ee',leaf:'22384a 365c54 5c8a5a a6be6c f6f3b0',leaf2:'3c3454 6e5c80 a08cac d6c4d4 fffaf0',
  fluid:'36508e 5a82c0 8ab6e2 c6ecf6 ffffff',stone:'6c6488 9c94b0 c8c0d0 ebe5e8 ffffff',roof:'6a2c44 a44a54 d87c66 f8b888 ffecc4',wall:'d8c4bc fffaf0',cloth:'5a1c44 a03c5c ee8a80',blooms:'ffffff ffb0b8 ffe690 c6a8ff',
  edge:'cypress',pave:'slab',motes:'petal',sway:0,north:'court',roads:[[340,40,470]],clearings:[[256,340,76,52]],
  items:'column 46 290;column 92 290;column 138 290;column 184 290;column 328 290;column 374 290;column 420 290;column 466 290;scales 120 332;scales 392 332;hedge 72 384;hedge 440 384;fountain 124 408;fountain 388 408;statue 184 396 1;statue 328 396 0;bench 60 440;bench 184 446;bench 328 446;bench 452 440;brazier 202 332;brazier 310 332;topiary 44 330;topiary 468 330;scales 96 142;hedge 152 142;topiary 201 144;topiary 311 144;hedge 360 142;scales 416 142;column 470 144'},
 {// Hall of Echoes: a crystal cavern with a glowing lake.
  lawn:'13244a 1d3a66 2c5684 4c80a8',path:'2c4470 486898 7296bc b0d0de',leaf:'0c1c3c 173e66 2a6e94 6cc0d0 dcffff',leaf2:'2a1a58 54349a 8a62d4 c8a6ff fbf0ff',
  fluid:'081c4a 10488a 1e88c4 5cdcf4 effffe',stone:'121c3e 26386a 435c94 7a98c2 cfe8f4',roof:'241a5a 46369c 7a68d8 b8aaff f4f0ff',wall:'6a80b0 b8d0e8',cloth:'2a1c6a 5a48b8 aa9cff',blooms:'78dfff b8a4ff eaffff',
  edge:'crag prism crag',floor:'rock',motes:'firefly',sway:9,north:'crystalgate',roads:[[310,60,256],[418,256,460]],clearings:[],
  items:'pond 118 340 56;shroom 52 292;shroom 176 290 1;crystal 196 356 3;crystal 42 376 1;shroom 356 296 2;crystal 412 298 4;crystal 464 306 2;pond 404 364 50;shroom 332 386;crystal 472 404 3;shroom 88 432 2;crystal 142 440 4;spire 192 436;crystal 344 446 2;shroom 414 452 1;crystal 462 458 1;rocks 60 462;rocks 330 330;spire 314 410;crystal 72 142 3;shroom 128 142;spire 182 142;spire 330 142;shroom 384 142 1;crystal 440 142 3;rocks 480 140'},
 {// Artificers Bench: copper hills full of mills and gears.
  lawn:'6a3a3c 8c5444 ae7650 d6a268',path:'4e3a50 74586a a07f84 d2b2a4',leaf:'3a1c38 6e3044 a84e48 e08a58 ffdca0',leaf2:'1c3a44 2c6a60 52a07a a6d490 f8ffc8',
  fluid:'1e4a5e 2e8286 4cbcaa 98ecd0 f6fff4',stone:'40304a 6a5468 967e88 c4aca4 f6e6cc',roof:'1a3c48 2a6c70 48a498 8edcc0 ecfff0',wall:'c0846a f4cca0',cloth:'1f4a5a 34888c 80dcc8',blooms:'ffc06a 99fff0 fff0cc',metal:'b0693c',
  edge:'leaf crag leafB',motes:'ember',mark:'gear',sway:7,north:'workshop',roads:[[322,50,256],[322,256,470],[440,100,256]],clearings:[[400,428,54,36]],
  items:'mill 104 306;gear 186 296;mill 392 306;gear 468 380;gear 400 434;anvil 180 372;gear 48 372;crate 110 362;crate 136 364;barrel 158 364;house 112 448 1;desk 344 380;clock 316 306;gear 186 462;barrel 334 452;crate 472 448;rack 52 462;lantern 206 350;lantern 306 420;gear 92 142;crate 136 142;barrel 160 142;clock 200 144;clock 312 144;anvil 356 142;gear 412 142;crate 466 142'},
 {// Oracle Spire: a floating heath above the clouds.
  lawn:'6c78c0 8c9cd8 b2c2ec dcebfa',path:'8a7ab0 b4a4cc dccfe2 fffaf2',leaf:'3c3a7c 6a68b4 a29cdc dccff6 ffffff',leaf2:'5a3c7c 9a68b0 d49cd2 f8d0e4 ffffff',
  fluid:'6a78c4 94a6e2 c2d2f6 eaf2ff ffffff',stone:'5a5c98 8a8ec4 b8bce2 e0e2f4 ffffff',roof:'4a3a8c 7a62c4 ac98ea dccbff ffffff',wall:'d0c0e0 fffaff',cloth:'4a3c9c 7f70d8 c6bcff',blooms:'ffe692 ffffff ffb8e0 a8c8ff',
  edge:'cloud leaf cloud',river:'cloud',motes:'petal',mark:'star',sway:8,north:'skyspire',roads:[[316,256,460],[424,70,256]],clearings:[[112,316,58,40],[396,424,56,36]],
  items:'dome 112 312 1;crystal 48 336 2;crystal 172 322 2;telescope 396 430;tower 420 306 2;gazebo 348 300;column 330 396;column 464 396;column 330 458 1;column 464 458;house 104 418 1;pond 168 446 30;globe 340 352;bed 60 456 1;lantern 206 330;lantern 306 412;crystal 76 142 2;telescope 128 142;column 180 144;column 332 144;globe 384 142;crystal 424 142 2;bed 468 142 2'},
 {// Archive of Runes: indoors, between the tall shelves.
  lawn:'4a2a34 6a3c3c 86503f a86a4a',path:'3a1c44 5e2f60 86487e b874a0',leaf:'1c3a38 2a6a50 4a9a62 98cc78 f0f8b8',leaf2:'3a1c34 74384c b0604c eca066 ffe8b0',
  fluid:'171038 2c2468 4c44a0 8a80dc f0e8ff',stone:'3c2a44 64485e 907078 c0a090 f4dcb8',roof:'2c1a44 503072 8450a4 c08cd8 fae0ff',wall:'b08468 f0cca0',cloth:'3a1c5a 6c3a90 b080d8',blooms:'ffbd71 fff0c8 d88aff',
  edge:'shelf',floor:'wood',motes:'firefly',sway:0,north:'library',roads:[],clearings:[],
  items:'rug 120 320 62 34 0;rug 392 320 62 34 1;rug 120 440 62 30 1;rug 392 440 62 30 0;shelf 62 288;shelf 104 288 4;shelf 146 288;shelf 366 288;shelf 408 288 4;shelf 450 288;desk 100 334;globe 152 332;desk 412 334;books 360 330;shelf 62 398 4;shelf 104 398;shelf 408 398;shelf 450 398 4;books 150 396;globe 366 400;desk 140 448;books 84 452;desk 372 448;books 430 452;lantern 194 296;lantern 318 296;lantern 194 410;lantern 318 410;topiary 180 340;topiary 332 340;books 100 144;lantern 150 144;topiary 201 144;topiary 311 144;lantern 362 144;books 410 144;globe 466 144;globe 48 144'},
 {// Treasury Steps: golden sands beneath the stepped vault.
  lawn:'b4703c d4964a ecbc62 fde294',path:'8a5444 b67e56 dcac72 fbdaa2',leaf:'1e3a34 2e6a44 5c9c44 b4cc54 fff4a0',leaf2:'5a3438 9c5c3c d4923e f8c858 fff4b0',
  fluid:'14586a 1f8e94 3cc4b0 92f0cc f8fff0',stone:'6a4040 9c6a50 cc9a66 eec88a fff4cc',roof:'5a2438 96403c d07040 f8a850 ffe894',wall:'d49a64 fbdc9e',cloth:'3a1c5c 6c3a98 b884dc',blooms:'ff6a5a ffe07a ffffff',
  edge:'palm crag palm',floor:'sand',pave:'slab',motes:'coin',sway:6,north:'pyramid',roads:[[326,50,470],[446,120,256]],clearings:[],
  items:'tent 84 306 3;chest 144 300;coins 176 302;statue 194 276 1;statue 318 276 1;dome 412 308 1;coins 346 300;chest 474 304;pond 108 372 48;coins 184 372;house 402 396 0;chest 344 390;coins 468 402;tent 120 464 0;chest 176 446;coins 50 440;column 324 448;column 400 456 1;column 468 456;brazier 201 340;brazier 311 340;chest 92 142;coins 128 142;statue 180 142 0;statue 332 142 0;coins 384 142;chest 420 142;brazier 470 142'},
 {// Harbor Customs: brick quays and cranes on a green evening.
  lawn:'3c6a68 558a78 78ac84 aad09a',path:'5c4858 866c74 b2968e e2c8ae',leaf:'123440 1c5e5c 368e6c 88c880 f2f8b4',leaf2:'4a2c38 8c4c40 cc7e4a f8b868 fff0b4',
  fluid:'083a5c 11688c 209ab0 66dccc eefff8',stone:'443a50 6e6272 9c8e90 c8baac f8ecd2',roof:'4a2030 82383a b85c40 ec9452 ffd896',wall:'c47c5c f4c894',cloth:'0f4460 1c80a0 62d4d4',blooms:'ffd586 94ffde ff8f6a ffffff',
  edge:'leaf leafB leaf',pave:'slab',motes:'glint',sway:0,north:'customs',roads:[[312,40,470],[432,40,470]],clearings:[],
  items:'ship 84 209 1;ship 176 206 0;ship 372 206 1;ship 462 209 0;crane 56 298;crate 104 298;crate 130 302;barrel 150 302;stall 180 298 1;stall 340 298 4;house 424 300 0;house 104 420 2;barrel 160 418;crate 184 420;desk 380 366;crane 450 420;crate 400 420;crate 374 424;barrel 352 424;board 324 414;lantern 206 348;lantern 306 348;cart 80 464;crate 130 462;barrel 440 464;crate 470 464;crate 60 144;barrel 88 144;crane 128 146;cart 372 144;crate 420 144;barrel 448 144;lantern 196 144;lantern 316 144'},
 {// Clockwork Bridge: a brass town that keeps its own time.
  lawn:'5a3a42 7a544a a07656 cca46c',path:'6a4a44 96705a c49c74 f0cf9c',leaf:'3c2430 744434 ae7234 e8ae44 fff098',leaf2:'2c3440 4c5e5a 7e9268 c0c680 fffcc0',
  fluid:'5a2c24 a05a2c d8923a f8cc64 fffad0',stone:'443440 6e5a5c 9c8678 ccb698 fcf0cc',roof:'2c2844 4c4c78 7a80ac b8c0d8 f6faff',wall:'c08c5c f6d498',cloth:'5a2440 a44a4c f09a5a',blooms:'ffc15d fff0b0 ff8a5a',metal:'c98a3c',
  edge:'leaf leafB crag',pave:'slab',motes:'ember',mark:'gear',sway:0,north:'clocktower',roads:[[320,40,470],[440,40,470]],clearings:[[128,404,54,38],[384,404,54,38]],
  items:'house 80 306 1;clock 140 300;mill 420 306;clock 334 300;gear 178 300;gear 128 408;gear 384 408;clock 60 400;clock 452 400;spire 192 396;spire 320 396;gear 60 464;crate 104 462;barrel 128 464;anvil 164 462;rack 344 462;crate 392 462;gear 444 464;lantern 206 352;lantern 306 352;gear 72 142;clock 116 144;anvil 152 142;gear 190 142;gear 322 142;crate 364 142;clock 400 144;gear 444 142'},
 {// Vault of Tides: a sunken city on the sea floor.
  lawn:'1a5a7c 2c7e96 4aa4a8 8cd0b8',path:'8a8a8c b4b09c d8d2aa f8f2c8',leaf:'0c3a50 0f6a6c 1f9e84 6cdc9c e4ffc8',leaf2:'6a1c4c b8386c f86c84 ffaa9c ffeed4',
  fluid:'04163e 0a3468 12609a 2ca0c4 a4f4f4',stone:'1c4460 367490 60a4b0 a0d4cc eafff0',roof:'4a1c5a 86389c c868c0 f4a4d0 ffe8ec',wall:'8cb8b4 dcf4dc',cloth:'8a2c5c dc5c7c ffac9c',blooms:'ff8aa0 ffd27a 8affe8 ffffff',
  edge:'coral kelp crag coral',floor:'sand',motes:'bubble',sway:9,north:'vault',roads:[[318,50,256],[418,256,460]],clearings:[[112,322,56,38]],
  items:'dome 112 312 1;coral 46 300;coral 178 296;shell 184 340;chest 60 356;tower 356 300 2;column 412 300;column 460 304 1;shell 344 344;coral 468 352;pond 128 408 42;coral 60 430;crystal 188 430 2;dome 412 400 1;chest 344 398;coral 336 452;shell 392 464;column 440 460 1;coral 112 474;rocks 160 460;crystal 470 424 1;coral 80 142;shell 128 142;column 176 144;column 336 144 1;chest 384 142;coral 428 142;shell 472 142'},
 {// Royal Exchange: the busiest market square in the citadel.
  lawn:'4a7a5a 68a064 94c474 cfe894',path:'8a5464 b87c78 e0a88e fcd8b0',leaf:'4a1c4c 8a3474 c85c94 f49cb0 ffe4d8',leaf2:'1a3c48 286c5c 4ca068 a4d470 f8fcac',
  fluid:'2c3a8a 4668c0 6ea4e4 b0e4f4 ffffff',stone:'5c4460 8a6e84 b89ca4 e0c8c0 fff6e4',roof:'5a1c50 943480 d060a8 f8a0c4 ffe4ec',wall:'e0a47c ffe6ba',cloth:'8a1c50 d0407c ff94a4',blooms:'ffdb70 ff7fb0 ffffff 8fd0ff',
  edge:'leaf leafB',pave:'slab',motes:'petal',sway:0,north:'exchange',roads:[[326,40,470],[444,40,470]],clearings:[[112,384,56,38],[400,384,56,38]],
  items:'stall 64 298 0;stall 124 298 1;stall 180 298 2;stall 332 298 4;stall 388 298 3;stall 448 298 0;fountain 112 390;fountain 400 390;cart 170 356;cart 344 356;coins 48 372;scales 464 372;stall 76 456 3;stall 140 456 4;stall 372 456 1;stall 436 456 2;barrel 190 450;crate 322 450;lantern 206 350;lantern 306 350;banner 198 420;banner 314 420;crate 480 464;stall 88 142 2;cart 148 142;coins 192 144;coins 320 144;cart 364 142;stall 424 142 0;barrel 478 142'},
 {// Crown of Emberfall: the palace gardens.
  lawn:'2c6048 3f8a50 66b058 a6da70',path:'6a1c38 a02c44 d84c54 ff9a7c',leaf:'14303c 1c5a48 389050 90c858 f4f898',leaf2:'5a1c3c a03050 dc5868 ff9c90 ffe8d0',
  fluid:'1c3a80 2c6cb8 50a8dc a0e8f0 ffffff',stone:'4a4468 7a7298 a8a0be d6cedc fffaf4',roof:'5a1c44 942c50 d44c58 ff8c60 ffe08c',wall:'d8a488 fff0cc',cloth:'6a1c4c b43468 ff80a0',blooms:'ff5f7d fff4d0 ffcc4f ff9ab8',
  edge:'cypress leaf leafB',pave:'slab',motes:'petal',sway:0,north:'palace',roads:[],clearings:[],
  items:'statue 200 272 1;statue 312 272 1;fountain 112 320;fountain 400 320;bed 64 278 1;bed 156 278 3;bed 356 278 3;bed 448 278 1;hedge 60 366;hedge 164 366;hedge 348 366;hedge 452 366;topiary 112 362;topiary 400 362;bed 64 392 4;bed 160 392 1;bed 352 392 1;bed 448 392 4;gazebo 112 466;gazebo 400 466;banner 200 340;banner 312 340;banner 200 448;banner 312 448;topiary 48 452;topiary 464 452;statue 104 142 0;bed 162 142 1;bed 350 142 1;statue 408 142 0;hedge 464 142;hedge 48 142'},
 {// Ember Mint: coin presses glowing in a teal valley.
  lawn:'1c4a48 2c6c5c 4a9470 84c08a',path:'7a4a3c a8704a d8a05e fbd48c',leaf:'103038 185858 2e8a78 80c890 f4f4b0',leaf2:'4a2420 984428 dc7c34 ffbe55 fff4b4',
  fluid:'0f3c50 1a6e7c 30a8a0 80e4c4 f4fff0',stone:'2c4048 506c70 7c9c98 b2ccb8 f4fce0',roof:'4a2028 8c3c30 cc6838 f8a44c ffe48c',wall:'b88c5c f0d498',cloth:'8a3018 d06028 ffb04c',blooms:'ffbe55 fff0b0 ff7f4a',
  edge:'leaf pine leafB',motes:'coin',mark:'ring',sway:8,north:'mint',roads:[[320,60,256],[424,256,460]],clearings:[[116,322,58,38]],
  items:'press 116 322;coins 58 306 2;coins 176 306 1;coins 52 340;forge 408 306;coins 340 300 3;chest 344 344;chest 470 344;coins 194 356;house 108 420 0;cart 180 408;press 412 418;coins 350 416 4;coins 466 420 2;brazier 201 322;brazier 311 424;chest 64 452;coins 104 456 3;barrel 158 456;crate 340 458;coins 400 462 1;crate 460 460;lantern 196 456;coins 72 142 3;chest 112 142;press 164 142;press 350 142;chest 404 142;coins 444 142 4;barrel 482 142'},
 {// Relic Gallery: an open-air museum in lavender gardens.
  lawn:'5a6a8c 7a8eaa a0b4c4 cfe0dc',path:'8a7c9c b2a6bc dad0d8 fffaf0',leaf:'3a2c6c 6850a4 9c84d0 d4bcf0 fff4ff',leaf2:'24405c 3c7480 68a898 b4d8b0 fafcd4',
  fluid:'3a4a94 5c7cc8 8cb4ec c8ecfa ffffff',stone:'605a84 908ab0 bcb6d2 e2deec ffffff',roof:'2c4a6c 487ca0 78b4cc b8e8e8 ffffff',wall:'c8bcd0 fffaf4',cloth:'3c2c74 6a58b8 aaa0ec',blooms:'c8a0ff ffffff ffdf85 ffb0d8',
  edge:'leaf leafB leaf',pave:'slab',motes:'petal',sway:0,north:'museum',roads:[[328,40,470],[446,40,470]],clearings:[],
  items:'relic 72 296 0;relic 128 296 1;relic 184 296 2;relic 328 296 3;relic 384 296 0;relic 440 296 1;picture 72 372 0;picture 128 372 1;picture 184 372 2;picture 328 372 3;picture 384 372 4;picture 440 372 5;bench 150 406;bench 362 406;dome 104 466 2;dome 408 466 2;column 48 446;column 464 446;relic 188 440 3;relic 324 440 2;bed 172 462 1;bed 340 462 1;lantern 206 330;lantern 306 330;picture 56 142 5;relic 104 142 2;picture 156 142 3;picture 356 142 1;relic 408 142 1;picture 460 142 0'},
 {// Mirror Caverns: every pool and pane reflects the next.
  lawn:'182c64 25478c 3a6cb0 68a4d4',path:'4a5a9c 7286bc a0b8d8 dcf0f4',leaf:'101c50 1f4488 3a80c4 8ccdf0 f4ffff',leaf2:'1c2470 4454b8 7c94ea c0d4ff ffffff',
  fluid:'14307c 2660bc 48a4ec 9ce4ff ffffff',stone:'17265c 2c4a90 5078bc 90b8e4 e8f8ff',roof:'1f2c7c 3c58bc 6c94ec b0d4ff ffffff',wall:'8ca8d8 dcf0fc',cloth:'1f3c94 3c74d4 90c8ff',blooms:'c4f2ff ffffff 9ab0ff',
  edge:'prism crag',floor:'rock',motes:'star',mark:'star',sway:8,north:'bigmirror',roads:[[314,60,256],[414,256,460]],clearings:[[112,318,58,40],[404,418,58,40]],
  items:'mirror 112 316 3;mirror 56 300 0;mirror 170 300 0;crystal 48 356 2;crystal 190 352 2;pond 400 276 48;mirror 336 340 1;mirror 466 352 1;mirror 404 416 3;mirror 344 404 0;mirror 466 404 0;pond 120 400 48;crystal 48 452 3;mirror 194 452 1;crystal 100 464 1;crystal 150 466 2;crystal 334 456 2;crystal 474 458 3;spire 202 286;spire 312 380;crystal 64 142 3;mirror 116 142 0;crystal 170 142 2;crystal 342 142 2;mirror 396 142 0;crystal 450 142 3'},
 {// Sealwright Tower: crimson maples and drying letters.
  lawn:'5a3a44 7c5450 a2745c cfa274',path:'6a4a58 967078 c49c94 f2ceb4',leaf:'4a142c 8c2438 d04448 ff8068 ffdcae',leaf2:'5a2030 a4443c e47c48 ffb864 fff4b8',
  fluid:'3a1c4c 6e3068 b04e7c ec8c94 ffe8d0',stone:'4a3450 745870 a48490 d0b2ac fcecd4',roof:'2c1c3c 52305c 885088 c488b4 fcdcec',wall:'d09078 ffdcb4',cloth:'6a1430 b82c48 ff7484',blooms:'ff6f80 ffd890 ffffff',
  edge:'leaf leafB leaf',motes:'leaf',mark:'star',sway:8,north:'sealtower',roads:[[318,256,460],[428,60,256]],clearings:[[116,308,60,40]],
  items:'letter 72 298;letter 116 290;letter 160 298;desk 76 344;house 358 304 1;house 440 308 2;letter 344 372;letter 392 372;desk 448 372;books 478 344;lantern 206 306;lantern 306 332;house 88 416 1;books 154 408;letter 192 436;banner 196 372;desk 372 444;letter 432 448;letter 476 448;books 326 450;board 70 460;fence 140 462;barrel 190 462;letter 80 142;letter 124 142;desk 178 142;desk 338 142;letter 394 142;board 444 142;books 482 142;bench 152 352'},
 {// Star Foundry: golems at work under open space.
  lawn:'141a44 202a60 303f82 5060a8',path:'4a4a80 6e70a8 9a9ccc d4d4ea',leaf:'141a48 2c3a84 5468bc 9cb4ea f8fcff',leaf2:'4a2c4c 945458 d8925c ffd074 fffad0',
  fluid:'05061c 121448 2c2c80 6c60cc fff4c0',stone:'161a40 303a70 5868a4 94a4d0 e4ecfa',roof:'3a2448 6c4068 b0706c f0b06c fff0b0',wall:'7078b0 bcc4e4',cloth:'4a3020 a87430 ffd460',blooms:'ffe67f ffffff 9ab4ff',metal:'c98a3c',
  edge:'crag prism crag',floor:'star',river:'star',motes:'star',mark:'star',sway:8,north:'foundry',roads:[[320,60,460],[436,120,390]],clearings:[[116,316,58,40],[396,316,58,40]],
  items:'golem 72 308 0;golem 116 334 1;golem 160 308 2;golem 352 308 3;golem 396 334 2;golem 440 308 0;forge 100 422;anvil 176 404;crate 196 440;gear 334 416;forge 416 422;coal 176 466;coal 474 446;golem 112 466 3;golem 332 460 1;crate 396 460;crate 424 464;telescope 192 366;telescope 320 366;lantern 206 336;lantern 306 336;golem 72 142 1;crate 112 142;gear 160 142;gear 352 142;crate 398 142;golem 440 142 2;telescope 474 142;barrel 60 464'},
 {// Hall of Masks: a theatre village in a jade wood.
  lawn:'255a48 388058 5ca868 9cd48c',path:'7c5054 ac7a68 dcab84 fcdcb0',leaf:'103438 18604c 349260 8ccc84 f8f8b4',leaf2:'6a2454 b84480 f47ca8 ffb4c8 fff0ee',
  fluid:'14485c 20808c 3cb8ac 90ecd0 f8fff8',stone:'3c4a50 647c78 92aca0 c4d8c0 fafce8',roof:'3a1c4c 6c3080 a854ac e494cc ffe4f0',wall:'d09c78 ffe8c0',cloth:'7a1c40 c03c5c ff8c90',blooms:'ff9fcf f8f0b4 ffffff c890ff',
  edge:'leaf leafB leaf',motes:'petal',sway:8,north:'theatre',roads:[[324,50,256],[420,256,460]],clearings:[[112,334,62,40]],
  items:'mask 60 310 1;mask 112 300 0;mask 164 310 2;bench 88 338;bench 138 338;lantern 194 350;tent 352 296 3;tent 428 296 0;mask 390 330 3;house 96 432 1;lantern 206 312;lantern 306 338;mask 172 412 1;tent 400 408 2;mask 340 396 0;mask 460 396 2;bench 356 446;bench 412 446;chest 466 446;banner 200 462;stall 164 466 2;bed 64 466 1;lantern 306 446;mask 64 142 2;bed 112 142 2;mask 160 142 3;mask 352 142 0;bed 400 142 3;mask 448 142 1;crate 478 142'}
]
const realms=(()=>{
 const items=(i:number)=>realmSpecs[i].items.split(';').map(row=>{
  const [name,...n]=row.split(' ');return {name,x:+n[0],y:+n[1],n:n.slice(2).map(Number)}
 })
 // How far the wild edges reach in from each side of the map.
 const EDGE=20
 const walled=(i:number)=>['council','palace','library'].includes(realmSpecs[i].north)
 function solids(i){
  const list=[[LEFT,111,EDGE-LEFT,trailHeight-111],[W-EDGE,111,RIGHT-W+EDGE,trailHeight-111]]
  for(const {name,x,y,n} of items(i)){
   if(name==='wheat'||name==='rug')continue
   if(name==='pond'){list.push([x-n[0]+4,y-n[0]*.42+2,2*n[0]-8,n[0]*.84-6]);continue}
   if(name==='ship'&&y<225)continue
   const [w,h]=FOOT[name];list.push([x-w/2,y-h,w,h+2])
  }
  return list
 }
 function distance(s:Realm,x,y){
  let d=Math.abs(x-256-s.sway*sin((y-268)*.027))-6
  for(const [cy,a,b] of s.roads)d=Math.min(d,Math.hypot(Math.max(a-x,0,x-b),y-cy-(s.sway?5*sin(x*.03+cy):0))*1.45)
  for(const [cx,cy,rx,ry] of s.clearings)d=Math.min(d,(Math.hypot((x-cx)/rx,(y-cy)/ry)-1)*Math.min(rx,ry)+19)
  return d
 }
 function ground(s:Realm,look,kit){
  const {lawn,path}=look,wide=MAPW*2,floor=s.floor??'turf',L=LEFT*2,R=RIGHT*2
  const img=g.createImageData(wide,trailHeight*2),data=new Uint32Array(img.data.buffer)
  const pack=c=>parseInt('ff'+c.slice(5,7)+c.slice(3,5)+c.slice(1,3),16)
  const lo=lawn.map(pack),hi=path.map(pack),calm=floor==='turf'?1:.72
  for(let j=0;j<trailHeight;j++)for(let i=LEFT;i<RIGHT;i++){
   const d=distance(s,i,j)+1.5*sin(i*.13+j*.09)+sin(j*.37-i*.38)+rand()*2
   const v=(sin(i*.052+j*.031)+sin(i*.023-j*.15)+sin(i*.17+j*.22)*.45+sin(i*.43-j*.6)*.2)*calm+rand()*.42
   const light=3+v*.86-Math.max(0,Math.abs(j-271)-138)*.012
   const c=d>20||floor==='wood'?lo[Math.max(0,Math.min(6,Math.floor(light)))]:hi[d>18?0:d>16?1:Math.min(4,Math.floor(3.1+v*.37))]
   const u=j*wide*2+(i+PAD)*2
   data[u]=data[u+1]=data[u+wide]=data[u+wide+1]=c
  }
  g.putImageData(img,0,0)
  const spot=()=>L+ri(wide),leafy=look.leaf
  const tuft=(x,y)=>{for(let k=-1;k<=1;k++){const h=3+ri(5),u=x+k*3;r(u,y-h,2,h+1,mixColor(lawn[0].slice(1),leafy[3].slice(1),.5));r(u+k,y-h-1,2,h-1,mixColor(lawn[5].slice(1),leafy[5].slice(1),.45));r(u+k*2,y-h-2,2,2,lawn[6])}}
  if(floor==='wood'){
   for(let y=0,k=0;y<1024;y+=13,k++)for(let x=L-ri(90);x<R;){
    const w=70+ri(70),c=pick(lawn.slice(1,6))
    r(x,y,w-1,12,c);r(x,y,w-1,1,'#ffd9a040');r(x,y+11,w-1,2,lawn[0]);r(x+w-2,y,2,13,lawn[0])
    r(x+8+ri(w-30),y+4+ri(4),10+ri(22),1,lawn[0]+'90');r(x+3,y+5,2,2,lawn[0]);x+=w
   }
   // A runner leads from the entrance to the bridge.
   r(456,440,112,584,'#27203a');r(459,440,106,584,path[1]);r(465,440,94,584,path[2])
   for(const x of [461,560])r(x,440,3,584,gold)
   for(let y=470;y<1010;y+=54){for(let k=-20;k<=20;k++)for(const q of [-1,1])r(511+k*1.5,y+q*(20-Math.abs(k)),2,2,path[4]);gem(512,y,7,look.tone)}
   r(456,212,112,132,'#27203a');r(459,212,106,132,path[1]);r(465,212,94,132,path[2]);for(const x of [461,560])r(x,212,3,132,gold)
   return
  }
  for(let k=0;k<19000;k++){
   const x=spot(),y=ri(1024),d=distance(s,x/2,y/2)
   if(d>19){
    if(floor==='turf'){
     if(d<22||k%13===0)tuft(x,y)
     else{const c=pick(lawn);r(x,y,2+ri(7),2,c);r(x-2,y-2,2,3,c);if(k%3===0)r(x+3,y-2,2,1,lawn[6])}
    }else if(floor==='sand'){
     if(k%5===0){const n=10+ri(20);for(let q=0;q<n;q+=2)r(x+q,y+sin(q*.3)*2,2,1,lawn[k%2?1:6])}
     else r(x,y,2+ri(3),1,pick(lawn))
     if(k%160===0){kit.rock(x,y,4+ri(4));r(x+9,y+2,4,3,look.cloth[2]);r(x+10,y,2,2,snow)}
     if(k%60===0&&d<34)tuft(x,y)
    }else if(floor==='snow'){
     if(k%4===0){const n=8+ri(26);r(x,y,n,2,lawn[6]);r(x+3,y+2,n-5,2,lawn[2]+'b0')}
     else r(x,y,2,1,pick([snow,'#ffffff',lawn[3]]))
     if(k%300===0){tuft(x,y);kit.rock(x+10,y,5)}
    }else{
     // Bare rock and star stone: chips, cracks and a few hardy plants.
     r(x,y,2+ri(8),2,pick(lawn));if(k%4===0)r(x,y+2,2+ri(6),1,lawn[0])
     if(k%55===0){let a=x,b=y;for(let q=0;q<7+ri(9);q++){r(a,b,5,2,lawn[0]);r(a,b+2,4,1,lawn[5]);a+=3+ri(3);b+=ri(7)-3}}
     if(k%90===0)kit.rock(x,y,4+ri(7))
     if(k%75===0)tuft(x,y)
     if(floor==='star'){
      if(k%40===0){r(x-3,y,7,1,look.leaf2[7]);r(x,y-3,1,7,look.leaf2[7])}
      else if(k%14===0)r(x,y,2,2,snow)
     }
    }
   }else if(d>15&&ri(3)===0)r(x,y,ri(6)+3,2,lawn[2])
   else{r(x,y,2+ri(9),2,pick(path.slice(1)));if(k%5===0){r(x-2,y+1,4,2,path[1]);r(x-2,y,3,1,path[5])}}
  }
  const pave=s.pave??'cobble'
  if(pave==='plank'){
   const plank=(x,y,w,h)=>{r(x,y,w,h,'#27203a');r(x+1,y+1,w-2,h-2,pick(path.slice(2,5)));if(w>h){r(x+1,y+1,w-2,2,path[5]);r(x+9+ri(w-40),y+5,20,1,path[1]);for(const u of [x+7,x+w-9])r(u,y+4,3,3,path[0])}else{r(x+1,y+1,2,h-2,path[5]);r(x+5,y+9+ri(h-40),1,20,path[1]);for(const u of [y+7,y+h-9])r(x+4,u,3,3,path[0])}}
   for(const [cy,a,b] of s.roads)for(let x=a*2;x<b*2;x+=12)plank(x,cy*2-28,11,56)
   for(let y=212;y<1024;y+=12)plank(462+ri(3),y,100,11)
  }else{
   const slab=pave==='slab',tall=slab?19:14
   for(let y=0,row=0;y<1024;y+=tall,row++)for(let x=L-(row%2)*(slab?17:9);x<R;x+=slab?36:19+ri(12)){
    if(distance(s,(x+(slab?16:0))/2,(y+8)/2)>(slab?16:14)||!slab&&ri(3))continue
    const w=slab?34:12+ri(10),h=slab?17:9,b=y+(slab?0:ri(3))
    r(x,b+2,w,h-1,path[1]);r(x+2,b+1,w-4,h+1,path[1])
    const c=slab?path[3+ri(2)]:path[4]
    r(x,b+1,w,h-3,c);r(x+2,b,w-4,h-1,c);r(x+2,b,w-5,2,path[5]);r(x+1,b+2,2,h-6,path[5])
    if(slab&&!ri(4)){r(x+6+ri(14),b+5,2,6,path[1]);r(x+9+ri(10),b+10,7,1,path[1])}
   }
  }
  if(floor==='turf')for(let k=0;k<230;k++){
   const x=spot(),y=ri(1024)
   if(distance(s,x/2,y/2)<25)continue
   const c=pick(look.blooms);for(let j=0;j<5;j++)kit.flower(x+ri(25)-12,y+ri(13)-6,j?c:snow);tuft(x-9,y+4)
  }
 }
 function river(s:Realm,look,kit){
  const f=look.fluid,kind=s.river??'water',L=LEFT*2,R=RIGHT*2,edge=look.lawn
  for(let x=L;x<R;x+=2){
   const y=346+Math.round(sin(x*.035)*3)+ri(3)
   r(x,y-4,2,112,'#27203a');r(x,y+4,2,98,f[0]);r(x,y+10,2,86,f[1])
   r(x,y+9,2,3,f[3]);r(x,y+97,2,4,f[3])
   for(const b of [y-7,y+103]){r(x,b,2,8,look.stone[1]);r(x,b-3,2,5,edge[4]);r(x,b-3,2,1,edge[6])}
  }
  const mid=()=>[L+ri(R-L),362+ri(78)]
  if(kind==='ice'){
   for(let k=0;k<330;k++){const [x,y]=mid();r(x,y,20+ri(60),2,pick([f[2],f[3],f[1]]))}
   for(let k=0;k<34;k++){let [x,y]=mid();for(let q=0;q<12;q++){r(x,y,6,2,f[4]);r(x,y+2,5,1,f[0]);x+=4+ri(3);y=Math.max(360,Math.min(440,y+ri(9)-4))}}
   for(let k=0;k<20;k++){const [x,y]=mid();polygon(f[3],x,y,x+20,y-7,x+44,y,x+22,y+7);polygon(f[4],x+4,y-1,x+20,y-6,x+36,y-1)}
  }else if(kind==='cloud'){
   for(let k=0;k<170;k++){const [x,y]=mid(),n=14+ri(18);oval(x,y+4,n,n*.45|0,f[1]);oval(x-2,y,n-2,n*.42|0,f[2+ri(2)]);oval(x-5,y-3,n*.6|0,n*.25|0,f[4])}
  }else if(kind==='star'){
   for(let k=0;k<150;k++){const [x,y]=mid();oval(x,y,20+ri(40),4+ri(7),f[2]+'30')}
   for(let k=0;k<420;k++){const [x,y]=mid(),q=k%9===0;r(x,y,q?1:2,q?1:2,k%3?f[3]:snow);if(q){r(x-4,y,9,1,f[4]);r(x,y-4,1,9,f[4])}}
   for(let k=0;k<26;k++){const [x,y]=mid();polygon('#27203a',x-12,y,x,y-9,x+14,y-2,x+3,y+8);polygon(look.stone[2],x-9,y-1,x,y-7,x+11,y-2,x+2,y+4)}
  }else{
   for(let k=0;k<640;k++){const [x,y]=mid();r(x,y,6+ri(24),2,pick([f[2],f[2],f[3]+'aa',f[0]]))}
   if(kind==='lava')for(let k=0;k<44;k++){const [x,y]=mid();oval(x,y,10+ri(16),3+ri(4),'#4a1a24');oval(x-1,y-1,8+ri(10),2+ri(3),'#6c2a2a');kit.halo(x,y,50,'#ff7a2a30')}
  }
  if(s.floor!=='wood')for(const y of [338,460])for(let k=0;k<110;k++){const x=L+ri(R-L);if(Math.abs(x-512)>72&&!ri(2))kit.rock(x,y+ri(5),4+ri(8))}
 }
 // The bridge stands complete once all three crystals have been read.
 function bridge(look,kit,whole){
  const w=['#59303b','#8e4938','#bf693b','#f69a4c','#ffda82'],top=334,end=466
  if(whole)r(454,top,116,end-top+4,'#27203a')
  for(let y=top,k=0;y<end;y+=11,k++){
   const broken=!whole&&k>1&&k<10
   if(broken)continue
   const cut=!whole&&(k===1||k===10)?16+ri(20):0
   r(455+cut,y,114-cut*1.6,11,'#27203a');r(456+cut,y+1,112-cut*1.6,9,w[1]);r(457+cut,y+1,110-cut*1.6,6,w[2]);r(457+cut,y+1,110-cut*1.6,2,w[4])
   r(465+cut+ri(24),y+5,18+ri(30),1,w[1]);for(const x of [471,549])r(x,y+3,3,3,w[0])
  }
  for(const x of [457,567]){
   if(whole){r(x-4,top-14,9,end-top+8,w[0]);r(x-2,top-13,4,end-top+5,w[3])}
   for(const y of whole?[346,404,470]:[346,470]){
    r(x-7,y-23,15,31,'#27203a');r(x-5,y-21,11,27,w[1]);r(x-3,y-21,4,27,w[2]);r(x-7,y-23,15,6,w[4]);r(x-6,y-15,13,4,w[3])
    if(y!==404)kit.lamp(x,y-30)
   }
  }
 }
 function gateway(look,kit){
  // Stone posts at 232 and 280 carry the arch that opens to the next stage.
  const s=look.stone,p=polygon
  kit.at(512,290,()=>{
   shadow(4,2,66,9);kit.halo(0,-44,70,look.tone+'44')
   oval(0,-70,40,40,'#1b1636');r(-40,-70,81,68,'#1b1636')
   for(let k=0;k<46;k++){const a=rand()*6.3,q=rand()*34;r(cos(a)*q,-52+sin(a)*q*1.1,2,2,k%3?look.tone+'99':snow+'aa')}
   for(let j=0;j<5;j++)kit.box(-38+j*3,-6-j*6,77-j*6,8,s[2+j%2])
   for(let k=0;k<13;k++){
    const a=3.1416+k*.24166,b=a+.2217,q=(t,w)=>[Math.round(cos(t)*w),Math.round(-70+sin(t)*w)]
    p('#27203a',...q(a-.02,60),...q(b+.02,60),...q(b+.02,37),...q(a-.02,37));p(s[2+k%2],...q(a,57),...q(b,57),...q(b,40),...q(a,40));p(s[4],...q(a,57),...q(b,57),...q(b,54),...q(a,54))
   }
   for(const x of [-48,48]){kit.brick(x-11,-72,23,72,11);r(x-11,-72,4,72,'#ffffff44');r(x+7,-72,5,72,'#1a113044');kit.box(x-15,-10,31,12,s[3]);kit.box(x-15,-78,31,10,s[4]);kit.box(x-15,-44,31,7,look.cloth[2])}
   p('#27203a',-14,-134,14,-134,10,-106,0,-100,-10,-106);p(gold,-11,-131,11,-131,8,-108,0,-103,-8,-108);gem(0,-122,14,look.tone);kit.halo(0,-122,44,look.tone+'88')
  })
 }
 function flat(o,look,kit){
  const [w,h,n]=o.n,x=o.x*2,y=o.y*2,c=look.path
  if(o.name==='rug'){
   const q=n?look.cloth:[look.leaf2[1],look.leaf2[3],look.leaf2[5]]
   r(x-w*2-3,y-h*2-3,w*4+6,h*4+6,'#27203a');r(x-w*2,y-h*2,w*4,h*4,q[0]);r(x-w*2+6,y-h*2+6,w*4-12,h*4-12,gold);r(x-w*2+9,y-h*2+9,w*4-18,h*4-18,q[1]);r(x-w*2+20,y-h*2+18,w*4-40,h*4-36,q[0])
   for(let k=-3;k<=3;k++)gem(x+k*30,y,9,k%2?gold:look.tone)
   for(let k=0;k<h*4;k+=6)for(const d of [-w*2-7,w*2+1])r(d+x,y-h*2+k,6,2,gold)
  }else{
   r(x-w*2,y-h*2,w*4,h*4,c[0]);r(x-w*2+3,y-h*2+3,w*4-6,h*4-6,c[1])
   let row=0
   for(let b=y-h*2+14;b<y+h*2+6;b+=row%3?7:12,row++)for(let a=x-w*2+4+ri(4);a<x+w*2-5;a+=4+ri(3)){const t=10+ri(9)+Math.round(sin(a*.05+b*.03)*3);r(a,b-t,2,t,pick(['#b8752e','#d89a3a','#f0bb4c']));r(a-1,b-t-4,4,6,pick(['#f6c95a','#ffe28a','#e8a83e']));if(!ri(4))r(a,b-t-6,2,3,'#fff3b8')}
  }
 }
 function pond(o,look,kit){
  const w=o.n[0]*2,h=Math.round(w*.42),x=o.x*2,y=o.y*2,f=look.fluid
  oval(x,y+3,w+3,h+3,look.lawn[0]);oval(x,y,w+2,h+2,'#27203a')
  for(let k=0;k<w*.55;k++){const a=k/(w*.55)*6.283;kit.rock(x+cos(a)*(w-1),y+sin(a)*(h-1)+3,5+ri(5))}
  oval(x,y,w-6,h-5,f[0]);oval(x,y+2,w-9,h-8,f[1]);oval(x+2,y+5,w*.72|0,h*.6|0,f[2])
  for(let k=0;k<w*.7;k++){const a=rand()*6.3,q=Math.sqrt(rand())*.8;r(x+cos(a)*q*w-6,y+sin(a)*q*h,5+ri(12),2,pick([f[3],f[2],f[3]+'99']))}
  for(let k=0;k<7;k++){const a=rand()*6.3,u=x+cos(a)*w*.6,v=y+sin(a)*h*.55;oval(u,v,7,4,look.leaf[2]);oval(u-1,v-1,5,3,look.leaf[5]);if(k%2)kit.flower(u,v-3,pick(look.blooms))}
 }
 function lookFor(i){
  const s=realmSpecs[i]
  return {lawn:ramp(s.lawn,7),path:ramp(s.path,6),leaf:ramp(s.leaf,9),leaf2:ramp(s.leaf2,9),fluid:ramp(s.fluid,5),stone:ramp(s.stone,5),roof:ramp(s.roof,7),
   wall:ramp(s.wall,2),cloth:ramp(s.cloth,3),blooms:s.blooms.split(' ').map(c=>'#'+c),tone:realmTones[i],crystal:s.crystal,metal:s.metal&&'#'+s.metal}
 }
 function draw(i){
  const s=realmSpecs[i],look=lookFor(i),kit=makeKit(look)
  ground(s,look,kit)
  river(s,look,kit)
  atmosphere.river()
  bridge(look,kit,false)
  for(const [x,y,rx,ry] of s.mark?s.clearings:[])kit.at(x*2,y*2,()=>kit.mosaic(rx*2-14,ry*2-10,s.mark))
  const list=items(i)
  for(const o of list)if(o.name==='wheat'||o.name==='rug')flat(o,look,kit)
  const objects:{y:number,paint:()=>void}[]=[]
  // Paint each plant once, then stamp it along the edges.
  const wild=s.edge.split(' ').map(name=>Array.from({length:name==='shelf'?3:4},(_,k)=>{
   const c=document.createElement('canvas');c.width=300;c.height=300
   const prev=g;g=c.getContext('2d');g.translate(150,270);kit.flora[name](1.02+k*.15);g=prev;atmosphere.plant(c,150,270)
   return c
  }))
  const stamp=(x,y,kind,size)=>{const set=wild[kind%wild.length],c=set[size%set.length];objects.push({y,paint:()=>atmosphere.stamp(c,Math.round(x),Math.round(y),150,270)})}
  const shelves=s.edge==='shelf',L=LEFT*2,R=RIGHT*2
  if(shelves){
   for(const x of [-150,-70,1094,1174])for(let y=330;y<1040;y+=112)stamp(x,y,0,ri(3))
  }else{
   if(!walled(i))for(let row=0;row<3;row++)for(let x=L-10,k=row;x<R+30;x+=47+ri(9),k++){
    if(row===2&&Math.abs(x-512)<64)continue
    stamp(x,58+row*50+ri(16),k+ri(2),ri(4))
   }
   for(let y=walled(i)?236:196,k=0;y<1040;y+=38,k++)for(const side of [0,1]){
    const wave=Math.round(sin(y*.017+side*2+i)*12)
    for(let col=0;col<4;col++){
     const out=col*54+16+wave+ri(12)+(k%2)*22
     stamp(side?1024+out:-out,y+ri(14),k+col+ri(2),ri(4))
    }
   }
  }
  objects.push({y:204,paint:()=>walled(i)?kit.at(512,208,kit.landmarks[s.north]):atmosphere.cast(512,204,()=>kit.at(512,204,kit.landmarks[s.north]),200)})
  for(const o of list){
   if(o.name==='wheat'||o.name==='rug')continue
   if(o.name==='pond'){objects.push({y:o.y*2-o.n[0],paint:()=>pond(o,look,kit)});continue}
   objects.push({y:o.y*2,paint:()=>atmosphere.cast(o.x*2,o.y*2,()=>kit.at(o.x*2,o.y*2,()=>kit.pieces[o.name](o.n[0])))})
  }
  objects.push({y:290,paint:()=>atmosphere.cast(512,290,()=>gateway(look,kit),150)})
  objects.sort((a,b)=>a.y-b.y).forEach(o=>o.paint())
  // A low hedge closes the south side.
  if(shelves)for(let x=L;x<R;x+=92)kit.at(x+40,1034,()=>kit.shelf(0,0,42,2))
  else for(let x=L+8;x<R;x+=s.floor&&s.floor!=='snow'?34:41){
   const y=1036-ri(18)
   if(!s.floor||s.floor==='snow'){shadow(x,y+3,44,6);kit.crown(x,y,1.05,look[ri(3)?'leaf':'leaf2'],true)}
   else{kit.rock(x,y,20+ri(12));if(!ri(3))kit.rock(x+16,y-12,12)}
  }
  const shade=g.createRadialGradient(512,540,230,512,540,960)
  shade.addColorStop(0,'#1a133000');shade.addColorStop(1,'#1a13304c');r(L,0,MAPW*2,1024,shade)
 }
 // Only the last few stages stay in memory. Each is painted when first entered.
 const kept=new Map<number,HTMLCanvasElement>()
 function paint(i){
  let c=kept.get(i)
  if(!c){
   c=document.createElement('canvas');c.width=MAPW*2;c.height=trailHeight*2
   const prev=g,prevSeed=seed
   g=c.getContext('2d');g.translate(PAD*2,0);seed=9785+421*i
   draw(i);atmosphere.finish(c);g=prev;seed=prevSeed
  }
  kept.delete(i);kept.set(i,c)
  if(kept.size>4)kept.delete(kept.keys().next().value)
  terrain.getContext('2d').drawImage(c,0,0);atmosphere.use(c)
 }
 function raiseBridge(i){
  const prev=g,prevSeed=seed,look=lookFor(i)
  g=terrain.getContext('2d');g.save();g.translate(PAD*2,0);seed=77
  bridge(look,makeKit(look),true)
  g.restore();g=prev;seed=prevSeed
 }
 const lights:Record<string,number[]>={lantern:[0,-72,40],campfire:[0,-20,52],brazier:[0,-46,44],forge:[-34,-28,56],desk:[39,-66,20],house:[0,-40,0]}
 const views=new Map<number,any>()
 const viewOf=i=>{if(!views.has(i))views.set(i,{list:items(i),look:lookFor(i)});return views.get(i)}
 // Moving water, fires, smoke, clock hands and drifting leaves, on top of the painting.
 function animate(i){
  const s=realmSpecs[i],{list,look}=viewOf(i),f=look.fluid,kind=s.river??'water',tone=look.tone
  g.save();g.scale(.5,.5)
  if(kind!=='ice')for(let k=0;k<96;k++){
   const speed=kind==='lava'?12:kind==='cloud'?9:kind==='star'?5:34
   const x=LEFT*2+(time*speed+k*106.5)%(MAPW*2),y=364+(k*51)%74,q=sin(time*3+k)
   if(Math.abs(x-512)<68)continue
   if(kind==='star'){if(q>.4)r(x,y,2,2,k%3?f[3]:snow);continue}
   if(kind==='cloud'){oval(x,y,12+k%9,4,'#ffffff30');continue}
   r(x,y,8+q*5,kind==='lava'?2:1,k%2?f[4]:f[3])
   if(k%8===0&&q>.6){r(x-3,y,7,1,snow);r(x,y-3,1,7,snow)}
  }
  for(const o of list){
   const x=o.x*2,y=o.y*2
   if(o.name==='pond'){
    const w=o.n[0]*2
    for(let k=0;k<7;k++){const q=(k*.37+time*.4)%1,a=k*2.4;r(x+cos(a)*w*.5-8+q*14,y+sin(a)*w*.2,Math.round(12*sin(q*3.14)),2,'#ffffff99')}
   }else if(o.name==='fountain')for(let k=0;k<9;k++){const q=(time*1.1+k/9)%1,a=k*.7+3;r(x+cos(a)*q*26,y-66-34*q+58*q*q,2,3,'#eaffffcc')}
   else if(o.name==='campfire'||o.name==='brazier'||o.name==='forge'){
    const [a,b]=lights[o.name],top=o.name==='brazier'?-36:o.name==='forge'?-4:-8
    for(let k=0;k<7;k++){const q=(time*1.2+k/7+x)%1;oval(x+a+sin(time*9+k*2)*q*6,y+top-q*26,Math.max(1,Math.round(8-q*8)),Math.max(1,Math.round(7-q*6)),q<.35?'#fff0a0':q<.65?'#ffae38':'#f45a26')}
    if(Math.abs(x-camX*2-viewWidth)<viewWidth+80)scenery.halo(x+a,y+b,44+sin(time*8+x)*5,'#ff944044')
   }else if(o.name==='house'||o.name==='mill'){
    for(let k=0;k<5;k++){const q=(time*.3+k/5+x*.01)%1;g.globalAlpha=(1-q)*.36;oval(x+45+sin(q*8)*5+q*12,y-160-q*58,4+Math.floor(q*8),4+Math.floor(q*6),snow)}
    g.globalAlpha=1
   }else if(o.name==='clock'){
    const a=time*.5+x,b=time*.05+x
    for(let k=0;k<14;k++)r(x+sin(a)*k,y-80-cos(a)*k,2,2,'#b13b3b')
    for(let k=0;k<9;k++)r(x+sin(b)*k,y-80-cos(b)*k,2,2,ink)
   }else if(o.name==='crystal'||o.name==='mirror'||o.name==='relic'){
    const q=sin(time*2+x);if(q>.72){const n=Math.round((q-.7)*22);r(x-n,y-44,n*2+1,1,snow);r(x,y-44-n,1,n*2+1,snow)}
   }
  }
  const kindOf=s.motes
  for(let k=0;k<58;k++){
   const fall=['leaf','petal','snow'].includes(kindOf),rise=['ember','bubble','coin'].includes(kindOf)
   const x=LEFT*2+((k*157+time*(fall?17:5)+sin(time*.8+k)*16)%(MAPW*2)+MAPW*2)%(MAPW*2)
   const y=((k*97+time*(fall?26+k%5*5:rise?-22-k%4*6:-3)+sin(time+k*3)*9)%1024+1024)%1024
   const q=sin(time*2+k*1.7)
   if(kindOf==='leaf'){const c=look.leaf[4+k%4];r(x,y,6,3,c);r(x+2,y-1+Math.round(q),3,3,c)}
   else if(kindOf==='petal'){r(x,y,4,2,look.blooms[k%look.blooms.length]);r(x+1,y+1,2,2,snow)}
   else if(kindOf==='snow')oval(x,y,k%3?1:2,k%3?1:2,'#ffffff')
   else if(kindOf==='bubble'){if(k%2)continue;const n=3+k%4;oval(x,y,n,n,'#c8fff855');r(x-n+1,y-n+1,2,2,snow)}
   else if(kindOf==='ember')r(x,y,2+k%2,3,k%3?'#ff9a3c':'#ffe28a')
   else if(kindOf==='coin'){if(k%3)r(x,y,2,2,'#ffe08a');else if(q>.5){r(x-3,y,7,1,snow);r(x,y-3,1,7,snow)}}
   else if(q>0){const n=q>.75&&k%4===0?3:0;r(x-n,y,2+n*2,2,k%3?tone:snow);if(n)r(x,y-n,2,2+n*2,snow)}
  }
  g.restore()
 }
 return {solids,paint,raiseBridge,animate,items}
})()
