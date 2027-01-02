// ---------- emblems: one drawn language for everything he can do ----------
// A round dial, its rim cut with the twelve hours: something he does. The enamel's colour is the kind of harm.
// An eight-sided plate: something that is always true of him. A small bare sign in brass: a plain order (items, guard, wait).
// Every sign is a few flat shapes in real materials, struck from the same light: top left. Signs are drawn on a 32 by 32 sheet; a dial is 40 across.
// A shape is [material, path, width]: with a width it is a line, without one it is filled.
const EMBM={s:['#f4f8ff','#bcc8dc','#7c8aa8','#454e6c'],g:['#fff3b8','#f2c258','#b8782a','#6a3c18'],w:['#d8a468','#a06c3c','#6e4426','#40261a'],r:['#ffb09a','#e0503c','#9c2430','#561224'],e:['#fff2a8','#ffb03c','#ec5a20','#94241c'],
 l:['#dcf8a0','#84c84c','#3e8a3c','#1e4c34'],c:['#ffffff','#a8ecff','#4aa8e0','#24589c'],v:['#f4dcff','#c48cf8','#7c48c8','#421f80'],b:['#fffaea','#e4d8b8','#ac9a7c','#665848'],k:['#8c82a4','#5c5274','#3a3250','#221a34']};
const EMBG={slash:['#8c2c3c','#5c1a30','#341022'],pierce:['#2c6e58','#1a4844','#10282e'],blunt:['#8a5a30','#5c3626','#341c1e'],fire:['#9c4020','#64221c','#38101a'],arcane:['#5c409c','#3c2870','#221642'],nature:['#4c7430','#2c5030','#182c22'],'':['#3c5c8c','#283c68','#182240']};
const EMBS={
 // -- what he does
 bash:['blunt',['s','M8 8H19V16Q19 22 13.5 25Q8 22 8 16Z'],['g','M13.5 11V21',2],['g','M9 14.5H18',2],['g','M22 10L25 7M22.5 16H27M22 22L25 25',2]],
 whirl:['slash',['s','M16 4.5A11.5 11.5 0 0 1 27.5 16L23.5 17A9 9 0 0 0 16 8Z'],['s','M26 21.8A11.5 11.5 0 0 1 10.2 26L11.4 22A9 9 0 0 0 22 19.6Z'],['s','M6 21.8A11.5 11.5 0 0 1 10.2 6L13 9A9 9 0 0 0 9 20.4Z'],['g','M16 12.5L19.5 16L16 19.5L12.5 16Z']],
 charge:['slash',['s','M14 13H24L29 16L24 19H14Z'],['g','M11.5 9.5H14V22.5H11.5Z'],['w','M5 14.6H11.5V17.4H5Z'],['g','M15 8.5H23M17 23.5H25',1.6]],
 shoot:['pierce',['w','M12 5Q22 9 22 16Q22 23 12 27',2.6],['b','M12 5.5L9 16L12 26.5',1],['s','M7 16H25',1.8],['s','M23 12L28.5 16L23 20Z'],['r','M5 13L9 16L5 19Z']],
 pierce:['pierce',['k','M15 8A8 8 0 1 0 15 24A8 8 0 1 0 15 8Z'],['b','M15 11A5 5 0 1 0 15 21A5 5 0 1 0 15 11Z'],['s','M5 22L23 11',2.2],['s','M20 8.5L28 8L24 15Z'],['r','M4 19L8 19.6L8.6 24L4.4 25Z']],
 vault:['',['w','M8 9H14V19L23 22Q26 23 26 26H8Z'],['g','M8 9H14V12H8Z'],['g','M8 24H26V26.5H8Z'],['c','M17 15L20 8L25 5L24 9L28 9L25 13L21 16Z']],
 step:['slash',['k','M10 27Q7 13 14 8Q19 5 21 10Q20 15 22 27Z'],['c','M14 13H16M18 13H20',1.8],['s','M20 20L27 13L28.5 14.5L21.5 21.5Z'],['g','M18.5 19L23 23.5',1.8]],
 smoke:['',['b','M9 23A4 4 0 1 1 9 15A5.5 5.5 0 0 1 18 11A5 5 0 0 1 25 16A4 4 0 0 1 24 23Z'],['k','M14 21A4 4 0 1 0 14 29A4 4 0 1 0 14 21Z'],['e','M17 21L20 18',1.8]],
 caltrops:['pierce',['s','M16 6L18 15L26 21L16 18.6L6 21L14 15Z'],['s','M14.6 16H17.4L16 27Z'],['g','M16 14A2 2 0 1 0 16 18.4A2 2 0 1 0 16 14Z']],
 bomb:['fire',['k','M14 12A7.4 7.4 0 1 0 14 26.8A7.4 7.4 0 1 0 14 12Z'],['g','M17 9.5L22 14L19.6 16L15 11.5Z'],['w','M20 11Q22 7 25 8.6',1.7],['e','M26 4L27 7.4L30 8L27.4 10L27 13L25 10.4L22.6 9.6L25 7.4Z']],
 turret:['blunt',['w','M9 27L14 17H18L23 27H19.6L16 21L12.4 27Z'],['g','M9 10H19V18H9Z'],['s','M19 12H27V16H19Z'],['r','M12 14A1.8 1.8 0 1 0 15.6 14A1.8 1.8 0 1 0 12 14Z']],
 hook:['blunt',['g','M15 11A3 3 0 1 0 15 5A3 3 0 1 0 15 11',1.8],['s','M15 11V23',2.6],['s','M6 17Q7 25 15 25Q23 25 25 16',2.6],['s','M3.6 19L6.4 13L9.6 18.4ZM22 17.6L25.4 12L28 18Z'],],
 blast:['blunt',['v','M17 8A8 8 0 1 0 17 24A8 8 0 1 0 17 8Z'],['c','M17 12A4 4 0 1 0 17 20A4 4 0 1 0 17 12Z'],['v','M4 12H10M3 16.4H9M5 21H11',1.6],['b','M24 7L27 5M26 24L28 26',1.6]],
 hex:['arcane',['b','M5 16Q16 6 27 16Q16 26 5 16Z'],['v','M16 11A5 5 0 1 0 16 21A5 5 0 1 0 16 11Z'],['k','M15 12.4H17V19.6H15Z'],['g','M10 8L8.6 5.4M16 6.6V4M22 8L23.4 5.4',1.6]],
 swap:['arcane',['v','M7 13Q10 7 17 8.4',2.6],['v','M16 4L23 9.4L15 13Z'],['c','M25 19Q22 25 15 23.6',2.6],['c','M16 28L9 22.6L17 19Z']],
 leap:['blunt',['g','M5 21Q8 5 20 11',3.2],['g','M24.5 6.5L25 18.5L14.6 13.6Z'],['b','M13 24L17 21L18 17.6L21 21L24 18L24.6 22L29 23L25 25.6H15Z'],['w','M9 26.4H29',2.2]],
 rage:['slash',['r','M7 14L12 9H20L25 14V21L20 26H12L7 21Z'],['b','M9 12.6L14.4 15.6M23 12.6L17.6 15.6',2],['k','M10.6 20H21.4V23H10.6Z'],['b','M12 20V22.4M16 20V22.4M20 20V22.4',1.6],['e','M12 9L14 4L16 7L19 3L20 9Z']],
 cleave:['slash',['w','M8 27L21 8',2.8],['s','M17 5Q27 5 27.4 16Q22 16 19.4 20L13.4 9Z'],['r','M25 20Q28 24 25 25.6Q22 24 25 20Z']],
 thornwall:['nature',['l','M5 24Q9 8 14 16T20 12T27 24',2.8],['l','M9 13L6.4 9L11.6 11ZM17 13L16.6 7.6L20.4 11.4ZM23 14L27.6 11L25.4 17ZM13 18L10.4 22L15.6 21Z'],['w','M5 24.5H27',2.6]],
 entangle:['nature',['l','M16 27Q6 23 9 15T18 6',2.6],['l','M16 27Q26 23 22 15',2.6],['l','M18 3L24 6L18 9.6ZM5 13L10.6 11L11 17ZM20 12L26 12L23.6 17.4Z'],['r','M16 15.6A2.6 2.6 0 1 0 16 20.8A2.6 2.6 0 1 0 16 15.6Z']],
 bear:['nature',['w','M7 11A3.4 3.4 0 1 1 13 9H19A3.4 3.4 0 1 1 25 11Q27 19 22 24L16 27L10 24Q5 19 7 11Z'],['b','M12 18H20L19 23L16 25L13 23Z'],['k','M14.4 18H17.6V20.4H14.4Z'],['g','M10.6 13.6H13M19 13.6H21.4',2]],
 tbolt:['arcane',['g','M14 7A9 9 0 1 0 14 25A9 9 0 1 0 14 7Z'],['b','M14 10A6 6 0 1 0 14 22A6 6 0 1 0 14 10Z'],['k','M14 11.6V16L17 18',1.6],['c','M24 3L18 14H22L19 24L28.6 11H24L27 3Z']],
 stasis:['',['c','M16 4V28M5.6 10L26.4 22M5.6 22L26.4 10',2.2],['c','M12.6 6.4L16 10L19.4 6.4M12.6 25.6L16 22L19.4 25.6M5.6 14.4L10 12.6L9.4 8M26.4 17.6L22 19.4L22.6 24M5.6 17.6L10 19.4L9.4 24M26.4 14.4L22 12.6L22.6 8',1.6]],
 rewind:['',['g','M16 7A9 9 0 1 1 7.6 19.4',2.8],['g','M17.6 2.4V11.6L9.6 7Z'],['c','M16 11.6V17L12.6 19.4',2]],
 quake:['blunt',['b','M12 5H20V13H23L16 20L9 13H12Z'],['w','M4 22H28V27H4Z'],['k','M16 20.6L14 23L17 25L15 28M10 22L8 25M22 22L24.4 25.4',1.6],['g','M6 18L8.6 20M26 18L23.4 20',1.6]],
 volley:['fire',['w','M12 4L8.6 19M19 4L15.6 21M26 4L22.6 19',1.8],['s','M5.4 17L11.6 18.4L7 26ZM12.4 19L18.6 20.4L14 28.4ZM19.4 17L25.6 18.4L21 26Z'],['r','M10.4 3L14.4 4L13.4 8.6L9.4 7.6ZM17.4 3L21.4 4L20.4 8.6L16.4 7.6ZM24.4 3L28.4 4L27.4 8.6L23.4 7.6Z']],
 knives:['pierce',['s','M14.8 16V5L16 3L17.2 5V16Z'],['s','M12.6 17L5.6 9L5.6 6.4L8 7L15 15Z'],['s','M19.4 17L26.4 9L26.4 6.4L24 7L17 15Z'],['g','M10 19L13.6 15.4M12.6 17.4H19.4M22 19L18.4 15.4',2],['w','M16 18V27M10.6 18L6 23M21.4 18L26 23',2.6]],
 spark:['arcane',['c','M17 3L8 16H14L10 29L24 13H17.6L22 3Z'],['v','M5 9L8 11M4.6 22L8 21M27 20L24 19M26.6 7L24.6 9',1.8]],
 // -- what is always true of him
 bulwark:['',['g','M7 6H25V17Q25 24 16 28Q7 24 7 17Z'],['s','M10 9H22V17Q22 21.6 16 24.6Q10 21.6 10 17Z'],['g','M16 11V22M12 15H20',2]],
 counter:['slash',['s','M6 5L9 5L24 21L21.6 23.6L6 8Z'],['s','M26 5L23 5L8 21L10.4 23.6L26 8Z'],['g','M5 20.6L11.6 27M27 20.6L20.4 27',2.2],['w','M8 24.6L5 28M24 24.6L27 28',2.4]],
 surefoot:['',['w','M11 5H18V17L25 20V24H11Z'],['g','M11 5H18V8.6H11Z'],['s','M8 24H27V27H8Z']],
 breaker:['blunt',['b','M6 9A3 3 0 0 1 10 6A3 3 0 0 1 13 10L16 14L12.6 17.4L9 13A3 3 0 0 1 6 9Z'],['b','M26 23A3 3 0 0 1 22 26A3 3 0 0 1 19 22L16.6 18.8L20 15.4L23 19A3 3 0 0 1 26 23Z'],['g','M21 6L18 11M26 9.6L21.6 12M6 23L10.4 20.4M11 27L13.6 21.6',1.7]],
 warmaster:['slash',['w','M8 4H10.6V28H8Z'],['r','M10.6 6H26L22 11.5L26 17H10.6Z'],['g','M14 9L17 11.5L14 14M18 9L21 11.5L18 14',1.6]],
 keeneye:['pierce',['b','M4.6 16Q16 5 27.4 16Q16 27 4.6 16Z'],['l','M16 10.6A5.4 5.4 0 1 0 16 21.4A5.4 5.4 0 1 0 16 10.6Z'],['k','M16 13.4A2.6 2.6 0 1 0 16 18.6A2.6 2.6 0 1 0 16 13.4Z']],
 returnfire:['pierce',['s','M6 11H22',2],['s','M20 7L27.4 11L20 15Z'],['g','M26 21H11',2],['g','M12 17L4.6 21L12 25Z']],
 lightfoot:['',['w','M9 10H15V19L23 22V26H9Z'],['c','M15 14L18 6L27 4L25 8L28 9L24 12L26 13L21 16L16 17Z']],
 steady:['pierce',['b','M10 27V18L7 14L9.4 12L12 15V6H14.4V13H15.4V4.6H18V13H19V6H21.4V14H22.4V9H24.6V20L21 27Z'],['g','M10 24H21.6V27.4H10Z']],
 deadeye:['pierce',['r','M16 5A11 11 0 1 0 16 27A11 11 0 1 0 16 5Z'],['b','M16 9A7 7 0 1 0 16 23A7 7 0 1 0 16 9Z'],['r','M16 13A3 3 0 1 0 16 19A3 3 0 1 0 16 13Z'],['s','M17 15L26 6',2],['g','M24 4L28 4L28 8L25 9Z']],
 slippery:['',['c','M5 11H18A3.4 3.4 0 1 0 14.6 7.6',2],['c','M5 16H24A3.4 3.4 0 1 1 20.6 19.4',2],['c','M5 21H15A3 3 0 1 1 12 24',2]],
 smokereflex:['',['b','M8 24A4.4 4.4 0 1 1 9 15.4A6 6 0 0 1 20 12A5.4 5.4 0 0 1 25 24Z'],['k','M11 18H14M18 18H21',2]],
 shadowfoot:['',['k','M11 5H18V17L25 20V25H11Z'],['v','M6 8H9M5 13H9M6 18H9M5 23H9',1.6],['v','M11 23H25V25.6H11Z']],
 quickhands:['',['b','M12 27V19L9 15.6L11 13.6L14 16V8H16.4V14H17.4V7H19.8V14H20.8V9H23V20L20 27Z'],['g','M5 8H10M4 13H8M5 18H8',1.6]],
 cutthroat:['slash',['s','M8 24L21 7L25 5L24 10L12 27Z'],['g','M6 20L13.6 27',2.2],['r','M23 15Q27.6 21 23 23.6Q18.4 21 23 15Z']],
 attuned:['arcane',['g','M16 5A11 11 0 1 0 16 27A11 11 0 1 0 16 5',2],['v','M16 9L21 16L16 23L11 16Z'],['c','M16 12.6L18.4 16L16 19.4L13.6 16Z']],
 hexback:['arcane',['v','M16 5L26 11V21L16 27L6 21V11Z'],['k','M16 9L22.6 13V19L16 23L9.4 19V13Z'],['c','M12 18L16 12L20 18Z']],
 farsight:['arcane',['c','M16 3L18.6 13.4L29 16L18.6 18.6L16 29L13.4 18.6L3 16L13.4 13.4Z'],['v','M8 8L10.6 10.6M24 8L21.4 10.6M8 24L10.6 21.4M24 24L21.4 21.4',2]],
 surge:['arcane',['e','M18 3L8 17H14.6L12 29L24 13H17.4L22 3Z']],
 resonance:['arcane',['v','M16 13A3 3 0 1 0 16 19A3 3 0 1 0 16 13Z'],['v','M10 10A8.5 8.5 0 0 0 10 22M22 10A8.5 8.5 0 0 1 22 22',2],['c','M6.4 7A13 13 0 0 0 6.4 25M25.6 7A13 13 0 0 1 25.6 25',2]],
 // -- the slow bars: a dial with a gold rim
 sp_fighter:['*slash',['s','M13.6 21V7L16 3L18.4 7V21Z'],['g','M9.4 20H22.6V22.6H9.4Z'],['w','M14.6 22.6H17.4V28H14.6Z'],['g','M6 9L10 12M5 15H9.6M26 9L22 12M27 15H22.4',1.6]],
 sp_ranger:['*pierce',['s','M7 24L14 7M12 26L17 7M17.6 26L21 7M23 24L24.6 8',1.6],['g','M12 9L15.6 3.6L16.4 9.4ZM19 9L22 3.6L23 9.4Z'],['r','M5 22L9 23.6L7.4 27L4 25.6ZM22 22H25.6V26H21.6Z']],
 sp_rogue:['*pierce',['s','M5 20L17 5L21 4L20 8L9 23Z'],['g','M4 17L11.6 24',2],['g','M21 14A6 6 0 1 0 21 26A6 6 0 1 0 21 14Z'],['k','M21 16V20L24 21',1.6]],
 sp_tiefling:['*fire',['e','M21 13A6.4 6.4 0 1 0 21 26A6.4 6.4 0 1 0 21 13Z'],['b','M21 16.4A3 3 0 1 0 21 22.4A3 3 0 1 0 21 16.4Z'],['e','M4 4L18 13M10 3.6L21 12M4 11L14.6 18',2.2]],
 sp_orc:['*blunt',['s','M6 6H26V15H6Z'],['g','M6 9H26V12H6Z'],['w','M14.4 15H17.6V28H14.4Z'],['e','M3 19L8 18M29 19L24 18M6 25L10 22M26 25L22 22',1.6]],
 sp_dwarf:['*blunt',['s','M16 16Q17 12 20 14Q24 18 19 22Q11 26 8.6 18Q7 8 17 6.6Q26 7 27 16',2.4],['g','M13 27H27',2.4]],
 sp_gnome:['*arcane',['g','M9 5H23V8H9ZM9 24H23V27H9Z'],['c','M11 8H21L17 16L21 24H11L15 16Z'],['g','M13 24L16 19L19 24Z']],
 sp_firbolg:['*nature',['w','M14 4H18V14L24 21L28 23L23 24L18 19L17 28L15 28L14 19L9 24L4 23L8 21L14 14Z'],['l','M8 9A4 4 0 0 1 14 5L14 11ZM24 9A4 4 0 0 0 18 5L18 11Z']],
 tg:['*blunt',['c','M9 5A3.6 3.6 0 1 0 9 12.2A3.6 3.6 0 1 0 9 5ZM4 14H14V21L9 27L4 21Z'],['r','M23 5A3.6 3.6 0 1 0 23 12.2A3.6 3.6 0 1 0 23 5ZM18 14H28V21L23 27L18 21Z'],['g','M16 8L20 16L16 24L12 16Z']],
 tg_dwarf:['*fire',['k','M13 12A7 7 0 1 0 13 26A7 7 0 1 0 13 12Z'],['w','M17 12Q20 5 26 8',1.8],['e','M26 3L27.4 6.6L31 8L27.4 9.6L26 13L24.4 9.6L21 8L24.4 6.6Z'],['s','M3 7L12 5L12.6 8L4 10Z']],
 tg_tiefling:['*fire',['s','M14.4 28V12L16 8L17.6 12V28Z'],['g','M11 22H21V24.4H11Z'],['e','M16 2Q22 8 21 13Q20 17 16 19Q12 17 11 13Q11 8 16 2Z'],['b','M16 8Q18.6 11 16 15Q13.4 11 16 8Z']],
 tg_orc:['*blunt',['w','M3 27Q4 17 10 17L12 21Q9 22 9 27Z'],['g','M9 14Q14 4 24 8',2.2],['s','M21 9L29 12L24 19L20 15Z'],['e','M14 27L18 21M20 28L22 22M26 27L26 22',1.8]],
 tg_firbolg:['*nature',['l','M6 27Q3 18 9 16T13 6',2.6],['l','M26 27Q29 18 23 16T19 6',2.6],['l','M10 27Q12 21 16 21T22 27',2.4],['s','M14.6 4H17.4V17L16 20L14.6 17Z'],['g','M12 15H20V17H12Z']],
 tg_gnome:['*arcane',['k','M6 8L14 16L6 24L9.4 24L17 16L9.4 8Z'],['v','M12 8L20 16L12 24L15.4 24L23 16L15.4 8Z'],['s','M18 8L26 16L18 24L21.4 24L29 16L21.4 8Z']],
 tg_inch:['*arcane',['c','M16 9A7 7 0 1 0 16 23A7 7 0 1 0 16 9Z'],['b','M16 12A4 4 0 1 0 16 20A4 4 0 1 0 16 12Z'],['k','M13.6 15H15V17.4H13.6ZM17 15H18.4V17.4H17Z'],['g','M16 2.6V6M16 26V29.4M2.6 16H6M26 16H29.4M6.6 6.6L9 9M23 23L25.4 25.4M25.4 6.6L23 9M9 23L6.6 25.4',1.7]],
 hour:['*fire',['b','M16 5A11 11 0 1 0 16 27A11 11 0 1 0 16 5Z'],['k','M16 7.6V17',2.4],['r','M16 4L18.6 9H13.4Z'],['g','M16 14.6A1.8 1.8 0 1 0 16 18.2A1.8 1.8 0 1 0 16 14.6Z']],
 // -- his weapon
 atk_sword:['slash',['s','M21 5L27 5L27 11L14 24L8 18Z'],['g','M7 15.6L16.4 25',2.6],['w','M9.6 22.4L5.6 26.4',3]],
 atk_dagger:['pierce',['s','M19 7L25 6L24 12L15 21L10 16Z'],['g','M8.6 14L17 22.4',2.4],['w','M11 20L6 25',3]],
 atk_bow:['pierce',['w','M9 5Q25 7 27 23',2.8],['b','M9 5L27 23',1],['s','M7 25L21 11',1.8],['s','M18 9L25 7L23 14Z']],
 atk_staff:['arcane',['w','M8 27L19 12',2.8],['v','M21 5A5 5 0 1 0 21 15A5 5 0 1 0 21 5Z'],['g','M14 11Q15 17 22 18',2]],
 // -- plain orders, bare signs
 items:['-',['w','M9 12H23Q27 20 24 26H8Q5 20 9 12Z'],['g','M10 9H22V12.6H10Z'],['r','M14 17H18V22H14Z'],['w','M12 8L16 5L20 8',2]],
 guard:['-',['s','M7 6H25V16Q25 24 16 28Q7 24 7 16Z'],['g','M16 8V25M9 14H23',2.4]],
 fwd:['-',['g','M5 7L15 16L5 25V19.6L9 16L5 12.4ZM15 7L26 16L15 25V19.6L19 16L15 12.4Z']],
 bck:['-',['c','M27 7L17 16L27 25V19.6L23 16L27 12.4ZM17 7L6 16L17 25V19.6L13 16L17 12.4Z']],
 wait:['-',['g','M8 4H24V7.6H8ZM8 24.4H24V28H8Z'],['b','M10 7.6H22L17.4 16L22 24.4H10L14.6 16Z'],['e','M12 24L16 19L20 24ZM13 10H19L16 14Z']],
 stone:['-',['c','M16 4L25 11L22 25L12 27L6 16Z'],['v','M16 4L17 15L22 25L12 27L13 16Z'],['g','M10 19Q7 11 15 9.6',1.8]],
 pip:['-',['g','M16 4L27 16L16 28L5 16Z'],['k','M16 10V16L20 19',2.2]],
 run:['-',['w','M14 6H20V16L27 19V24H14Z'],['g','M14 6H20V9H14Z'],['g','M4 9H10M3 14.6H10M5 20H10',2]],
 spot:['-',['b','M9 17V9H11.4V15H12.6V6H15V15H16.2V7H18.6V15.4H19.8V10H22V21L19 27H12L6 19L8 17Z']],
 pot:['-',['b','M13 5H19V12L25 22Q25 27 20 27H12Q7 27 7 22L13 12Z'],['r','M11 18H21L23.4 22.4Q23 25.6 20 25.6H12Q9 25.6 8.6 22.4Z'],['w','M12.6 3.6H19.4V7H12.6Z']],
 flask:['-',['e','M16 3Q20 9 23 13Q27 24 16 28Q5 24 9 14L12 17Q12 9 16 3Z'],['b','M16 17Q20 22 16 25.6Q12 22 16 17Z']],
 thunder:['-',['b','M8 15A4.6 4.6 0 1 1 10 6.6A6 6 0 0 1 21 6A5 5 0 0 1 24 15Z'],['e','M17 14L11 22H15L13 29L22 19H17.6L20 14Z']],
 blink:['-',['c','M16 3L18.6 13.4L29 16L18.6 18.6L16 29L13.4 18.6L3 16L13.4 13.4Z']]};
const embPix={};
function embDraw(k){const S=EMBS[k],g0=S[0],bare=g0==='-',gold=g0[0]==='*',pas=!!(typeof PASV!=='undefined'&&PASV[k]),N=bare?32:40,Q=4,C=(N-1)/2,out=document.createElement('canvas');out.width=out.height=N;const o=out.getContext('2d'),im=o.createImageData(N,N),D=im.data;
  const hx=c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)],put=(x,y,c)=>{if(x<0||y<0||x>=N||y>=N)return;const i=(y*N+x)*4,q=hx(c);D[i]=q[0];D[i+1]=q[1];D[i+2]=q[2];D[i+3]=255};
  if(!bare){const G=EMBG[g0.replace('*','')]||EMBG[''],M=gold?EMBM.g:EMBM.s,rd=(x,y)=>{const a=Math.abs(x-C),b=Math.abs(y-C);return pas?Math.max(a,b,(a+b)*.74):Math.hypot(a,b)};
    for(let y=0;y<N;y++)for(let x=0;x<N;x++){const r=rd(x,y),l=(C-x)*.5+(C-y);if(r>C+.4)continue;if(r>C-.6){put(x,y,'#140c1c');continue}
      if(r>C-3){let t=l>9?0:l>-3?1:l>-12?2:3;if(!gold)t=Math.min(3,t+1);let c=M[t];if(!pas){const a=Math.atan2(y-C,x-C)/Math.PI*6,near=Math.abs(a-Math.round(a));if(near<.11)c=gold?'#5a2c12':'#20182c'}put(x,y,c);continue}
      if(r>C-4){put(x,y,'#120a18');continue}
      const d=Math.hypot(x-16,y-13);put(x,y,d<7.5+((x+y)&1)*.9?G[0]:d<14+((x+y)&1)*.9?G[1]:G[2])}}
  // the sign itself: each shape is cut out at four times the size, then lit from the top left one pixel in from its edge
  const big=document.createElement('canvas');big.width=big.height=N*Q;const b=big.getContext('2d',{willReadFrequently:true}),all=new Uint8Array(N*N),lay=[];const z=bare?1:.94,off=bare?0:(N-32*z)/2;
  for(const[m,d,w]of S.slice(1)){b.setTransform(1,0,0,1,0,0);b.clearRect(0,0,N*Q,N*Q);b.setTransform(Q*z,0,0,Q*z,off*Q,off*Q);b.lineCap='round';b.lineJoin='round';const p=new Path2D(d);if(w){b.lineWidth=Math.max(w,bare?w:w*1.12);b.stroke(p)}else b.fill(p);
    const A=b.getImageData(0,0,N*Q,N*Q).data,mk_=new Uint8Array(N*N);for(let y=0;y<N;y++)for(let x=0;x<N;x++){let s=0;for(let j=0;j<Q;j++)for(let i=0;i<Q;i++)s+=A[((y*Q+j)*N*Q+x*Q+i)*4+3];if(s>255*Q*Q*.44){mk_[y*N+x]=1;all[y*N+x]=1}}lay.push([EMBM[m],mk_])}
  const at=(a,x,y)=>x>=0&&y>=0&&x<N&&y<N&&a[y*N+x];
  for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(!all[y*N+x]&&(at(all,x-1,y)||at(all,x+1,y)||at(all,x,y-1)||at(all,x,y+1)))put(x,y,'#150b18');
  lay.forEach(([M,a],li)=>{for(let y=0;y<N;y++)for(let x=0;x<N;x++){if(!a[y*N+x])continue;const up=at(a,x,y-1),lf=at(a,x-1,y),dn=at(a,x,y+1),rt=at(a,x+1,y);let t;if(up&&lf&&dn&&rt){const l=(C-x)*.4+(C-y)*.8;t=l>0?1:2}else if(!up||!lf&&dn)t=!up&&!dn?1:0;else t=3;put(x,y,M[t])}
    // a thin dark seam where one material lies over another
    if(li)for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(!a[y*N+x]&&at(a,x,y-1)&&all[y*N+x]){const i=(y*N+x)*4;D[i]*=.55;D[i+1]*=.5;D[i+2]*=.6}});
  o.putImageData(im,0,0);return out}
const embC=k=>embPix[k]||(embPix[k]=embDraw(k)),embUrl=k=>{const c=embC(k);return c._u||(c._u=c.toDataURL())};
const embImg=(k,cls)=>'<img class="emb '+(cls||'')+'" alt="" src="'+embUrl(k)+'">';
// Wherever the game writes one of these as text, its picture stands there: each has a letter of its own that no font uses
const EMBK=Object.keys(EMBS),embCh=k=>String.fromCharCode(0xE100+EMBK.indexOf(k));
for(const k in AB)if(EMBS[k])AB[k].ic=embCh(k);for(const k in PASV)if(EMBS[k])PASV[k].i=embCh(k);
function embNode(t){const s=t.nodeValue;if(!/[\uE100-\uE1FF]/.test(s))return;const p=t.parentNode;if(!p||/^(SCRIPT|STYLE|TEXTAREA|TITLE|OPTION)$/.test(p.nodeName))return;const f=document.createDocumentFragment();
  for(const q of s.split(/([\uE100-\uE1FF])/)){if(!q)continue;const k=q.length===1&&EMBK[q.charCodeAt(0)-0xE100];if(k){const i=document.createElement('img');i.className='emb';i.alt='';i.src=embUrl(k);f.appendChild(i)}else f.appendChild(document.createTextNode(q))}p.replaceChild(f,t)}
function embSwap(r){if(r.nodeType===3){embNode(r);return}if(r.nodeType!==1)return;const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT),L=[];let n;while((n=w.nextNode()))L.push(n);L.forEach(embNode)}
{const st=document.createElement('style');st.textContent='img.emb{width:22px;height:22px;vertical-align:-6px;image-rendering:pixelated;display:inline-block}#abil .ab .i .emb,.abd .i .emb,.abchip .i .emb{width:40px;height:40px;vertical-align:middle}.jka .emb,.lslots .emb,.pslot .emb{width:40px;height:40px;vertical-align:middle}';document.head.appendChild(st);
 embSwap(document.body);new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')embNode(m.target);else m.addedNodes.forEach(embSwap)}}).observe(document.body,{childList:true,subtree:true,characterData:true})}
