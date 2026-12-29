// The outsides of the ordinary city: street rows (r), the old town by the harbor (o), downtown (t) and the yards behind (y). See NOTES.md
(function(root){'use strict';const W=root.WORLD,C=W&&W.CITY;if(!C||!C.BLOCKS)return;const{F0}=W,FH=3.15,{land,wall,ob,rod,dice,hyp,lerp,clamp}=C;
// back doors with no room behind that spot of the wall: moved along to where there is one (metres), or left out (0). Made by tools/backs.js
const BACKS=root.process&&root.process.env&&root.process.env.BACKS_OFF?{}:{'0.0/2':0,'756.0/3':0,'756.0/2':0,'590.6/2':0,'476.1/3':0,'434.2/3':0,'457.0/1':0,'162.6/2':0,'693.2/3':0,'481.2/4':0,'20.5/3':0,'143.5/2':0,'0.1/2':0,'0.3/2':0,'0.3/3':0,'2.1/4':2.75,'5.0/2':0,'5.2/2':0,'12.4/2':0,'12.4/4':0,'15.2/3':2.6,'16.0/2':0,'16.1/2':0,'16.2/2':0,'16.2/4':0,'16.4/3':0,'17.0/3':0,'17.1/2':0,'17.1/3':0,'18.0/2':0,'18.1/2':0,'19.1/3':0,'19.2/2':0,'20.9/1':7.2,'29.0/3':0,'30.1/2':9.05,'30.2/2':1.55,'31.4/1':3.15,'33.1/2':1.75,'33.2/2':0.4,'37.0/4':0,'37.1/2':1.25,'38.1/2':0,'43.0/1':3.45,'43.0/2':0,'46.0/2':0,'46.2/2':0,'47.0/2':0,'50.1/4':0,'51.1/2':0.8,'51.1/3':0,'51.2/2':0,'52.0/2':1.7,'52.1/2':0.95,'53.1/2':0,'53.2/2':0,'55.0/3':5.1,'55.1/2':2.65,'63.0/2':0,'67.1/3':2.7,'68.2/2':0,'75.1/2':2.85,'75.3/2':0,'77.1/2':4.95,'80.0/2':0,'80.0/3':0,'80.1/2':0,'81.0/3':0,'81.1/2':0,'81.2/2':0,'81.2/3':0,'81.3/2':0,'81.3/3':0,'81.3/4':0,'85.4/3':0,'85.5/2':3.4,'89.0/3':2.05,'89.6/3':0.55,'90.4/1':6.15,'91.0/3':4.7,'92.4/2':2.95,'92.5/3':3.65,'93.3/1':2.7,'94.4/1':7.6,'95.1/2':0,'95.3/2':0,'96.0/2':0,'96.1/2':0,'96.3/2':0,'96.3/3':0,'100.1/1':5.75,'102.2/3':0.5,'102.5/1':6.15,'103.2/3':0.5,'108.4/2':2.55,'110.0/1':7.05,'110.0/3':4.95,'110.1/2':0,'110.2/2':0,'114.0/3':5.45,'114.3/2':0,'119.1/2':0,'119.2/2':0,'119.3/2':1.25,'121.1/3':4.15,'122.1/1':6.55,'123.0/2':0,'123.3/2':0,'123.4/2':0,'123.5/2':0,'130.1/2':0,'131.0/2':0,'131.2/2':0,'131.3/2':0.85,'132.1/2':0,'132.2/2':0,'132.3/2':0,'133.5/3':0.55,'139.3/2':0,'140.10/3':2.05,'143.3/2':0.75,'143.5/4':2.6,'144.0/2':7.65,'147.7/3':0,'149.12/1':6.35,'151.9/2':0,'152.2/2':0,'153.1/2':0,'153.2/2':8.75,'153.3/2':0,'154.3/3':3,'154.7/2':0,'155.5/2':0,'155.8/2':5.6,'159.1/2':0,'160.8/1':5.3,'162.8/1':6.55,'163.0/2':3.6,'163.1/2':0.5,'163.2/2':4.65,'163.3/2':0,'163.4/2':4.7,'163.5/2':0,'163.6/2':0,'164.0/2':0,'164.2/2':0,'164.3/3':0,'164.4/2':0,'164.6/2':0,'164.7/2':4.7,'164.8/2':1.3,'166.7/3':2.9,'168.4/2':0,'168.10/2':2.8,'169.0/2':0,'169.1/2':0,'169.2/2':0,'169.3/2':0,'169.4/2':2.4,'169.5/2':5.75,'169.7/2':0,'169.8/2':0,'170.0/2':0,'170.1/2':6.2,'170.2/2':0,'170.3/2':0,'170.5/2':0,'170.6/2':0,'170.7/2':0,'170.8/2':0,'174.4/3':0,'174.5/2':3.85,'174.7/1':2.65,'176.1/2':0,'176.2/2':13.15,'178.0/3':0,'208.1/2':0,'208.4/2':5.15,'209.3/2':0,'209.5/2':0,'209.7/2':3.45,'209.8/2':0,'221.1/2':0,'222.1/2':0,'222.3/2':0,'353.3/2':0,'379.3/2':4.45,'416.4/3':0,'419.1/2':0,'421.2/3':0,'432.1/3':3.95,'445.9/1':6.45,'446.9/4':1.75,'458.0/3':0,'458.1/2':0,'458.1/3':4.2,'460.6/3':3.15,'478.4/2':2.3,'480.1/3':4.9,'480.2/1':2.3,'483.2/2':0.95,'484.0/3':3.35,'488.1/2':0,'488.2/2':0,'488.3/2':0,'488.3/3':0,'489.0/1':6.8,'489.0/3':4.75,'489.2/2':0,'507.0/2':0,'507.2/3':0,'517.1/2':5.35,'517.3/2':3,'517.5/2':0,'517.5/4':4.05,'526.2/1':5.25,'527.0/2':0,'527.1/2':0,'527.2/2':0,'527.3/2':1.65,'528.0/2':0,'528.2/2':0,'536.1/2':0,'536.2/2':0,'536.4/4':0,'537.0/2':0,'537.1/2':0,'537.2/2':0,'538.1/3':5.3,'540.1/2':0,'540.2/2':3.2,'541.0/2':0,'543.1/3':0.85,'547.1/3':4.75,'553.8/3':0.5,'556.0/3':4.6,'556.1/2':0,'556.2/2':0,'556.3/2':0,'558.0/2':0,'558.1/2':0,'558.2/2':0,'558.5/2':0,'559.6/2':3.35,'565.4/2':2.2,'565.5/3':0.45,'569.6/3':0.7,'569.7/1':2.3,'570.8/1':5.55,'571.0/1':6.75,'572.1/3':4.15,'576.2/1':5.75,'578.5/3':0.65,'585.2/3':0,'587.0/2':0,'587.2/2':0,'588.9/2':0,'590.7/2':3.4,'643.0/1':6.4,'655.1/2':0,'655.2/3':0,'692.3/2':3.2,'692.5/2':0,'692.6/2':0,'693.1/2':0,'695.1/2':2.15,'695.2/3':0,'695.4/2':0,'701.0/2':0,'701.1/2':0,'701.2/2':0,'701.2/3':0,'701.5/2':0,'701.6/2':0,'701.7/2':0,'701.8/2':0,'705.5/2':0,'705.12/1':0,'707.10/3':4.1,'711.5/3':0,'733.9/3':2.8,'750.7/3':0.7,'751.1/1':1.7,'751.7/1':3.1,'752.3/2':0,'752.4/3':0,'756.3/2':4,'757.6/1':5.55,'764.0/3':0,'769.0/2':0,'769.1/2':0,'769.2/2':0,'922.3/1':9.55,'922.5/1':0,'923.7/3':0.45,'924.0/3':0.45,'924.2/1':8.15,'925.1/2':0,'925.2/2':0,'925.3/2':0,'925.4/2':0,'925.5/2':0,'925.5/3':0.45,'925.6/2':0,'925.7/2':0,'925.8/2':0,'926.0/2':0,'927.1/2':0,'927.3/2':0,'927.4/2':0,'927.5/2':0,'929.0/3':0.45,'930.2/1':7.75,'108.3/2':0,'528.1/2':4.6,'209.9/3':0,'507.2/2':0};
/* ==================== WORDS ==================== */
// Neighborhoods as letters: a Netmakers b Arches c Eastbank d Downtown e Thimble f the Flats g Upper Flats h Haywain i Yards j Far Yards k Mills l the Hill m Saltbox n Gourd o Lantern p Infirmary Rise q Orchard r Sandside s Glasshouse
const HOOD='abcdefghijklmnopqrs';
// One line per business: what it is | sign words | what the window shows | shape on a hanging sign | where (* all over, a letter there, a capital there three times as often) | how common | what stands outside | what's inside
const SHOPS=`grocery|GROCER,FOOD,MARKET,GROCERY|jars|loaf|*CFM|15|crates,crates2,none|two aisles, a scale by the till, a cat that isn't allowed in
fruit and vegetables|FRUIT,GREENS,FRUIT|crates||*FM|7|crates2,crates|boxes on trestles, a hose, paper bags on a nail
corner shop|OPEN LATE,CORNER,MILK|papers||*CFLP|9|bin,ice,none|everything on one wall, the owner on a stool
bakery|BREAD,BAKERY,ROLLS|loaves|loaf|*MC|10|none,board,bench|shelves behind the counter, the oven through an arch
cake shop|CAKES,CAKES|cakes||*RSD|4|none,board|a glass case, two small tables, boxes and ribbon
laundromat|WASH,LAUNDRY,WASH AND DRY|drums|shirt|*FCO|10|bench,cart,none|twelve machines, a folding table, somebody's lost socks
dry cleaner|CLEANERS,PRESSED,1 DAY|suits|shirt|*DSP|5|none|a rail that goes round, a press at the back
barber|BARBER,HAIRCUTS,SHAVES|pole||*FBCO|8|bench,none|three chairs, one that nobody uses, a radio
hairdresser|HAIR,SALON,CURLS|heads|scissors|*MRF|7|none,board,pots|four mirrors, two dryers, magazines from last year
nail salon|NAILS,POLISH|bottles||*FOR|4|none,board|six little tables, a wall of colors
bar|BAR,BAR,TAPROOM|bar|mug|*ABOFK|13|stools,none,bin|a long counter, six stools, a back room with a dartboard
cafe|CAFE,COFFEE,COFFEE|tables|cup|*DEGMS|14|table,board,none|five tables, a counter with a glass dome, a shelf of cups
lunch counter|LUNCH,EATS,SOUP|stools|cup|*DEBI|7|board,none|ten stools, a grill, pies on a stand
restaurant|DINNER,SUPPER,KITCHEN|tables||*LMOS|8|board,pots,none|eight tables with cloths, a kitchen behind a hatch
noodle shop|NOODLES,NOODLES|stools||*FMO|7|board,none,stools|a counter round the pots, eight stools, steam
taco place|TACOS,TACOS|menu||*FHKIR|6|stools,table|a griddle at the window, a cooler, a shelf to stand at
dumpling shop|DUMPLINGS|menu||fmogced|5|board,none|two people folding at a table, steamers to the ceiling
pizza place|PIZZA,SLICES|menu||*OGF|6|board,table,none|an oven, a marble counter, four high chairs
chicken place|CHICKEN,FRIED|menu||fcokim|4|none,bin|fryers behind glass, a number machine, three booths
fish and chips|CHIPS,FISH FRY|menu|fish|abcrk|4|bench,bin|a steel counter, a pickle jar, newspaper to wrap in
curry house|CURRY,SPICE|tables||*MGFP|5|none,pots|nine tables, a wall of photographs of one family
sandwich shop|SANDWICHES,ROLLS|menu||*DEG|6|board,none|a slicer, a long board, a line at noon
juice bar|JUICE,JUICES|crates||fgrosmp|4|stools,none|a press, a wall of fruit, paper cups
ice cream parlor|ICES,ICE CREAM|cones||*ROQ|4|bench,table|twelve tubs, a bell on the counter, wafers in a jar
shave ice|SHAVE ICE|cones||rfoqh|3|bench,stools|one machine, twenty bottles of syrup, a hand towel
tea room|TEA,TEAS|tables|cup|msqgldnp|4|pots,none|seven tables that don't match, a stove, cake under a bell
bubble tea|MILK TEA,TEA|cones||gofd|3|stools,none|a counter, a sealing machine, two arguments about sugar
doughnut shop|DOUGHNUTS|loaves|ring|*FHI|4|none,bench|racks on wheels, a pink box in every size, open at four
pancake house|PANCAKES|stools||fhgrq|2|board,none|booths along the wall, a griddle, a bell for the kitchen
diner|DINER,EAT|stools|cup|hibkfd|4|none,bin|a long counter, six booths, a pie nobody has cut
soup kitchen for the shifts|SOUP|stools||ikjeb|2|none|two pots, bread by the yard, long tables
deli|DELI,CHEESE|roast||*DSCP|5|none,crates,board|a cold case, a slicer, barrels of olives
butcher|BUTCHER,MEAT|roast||*CMB|6|none,board|a rail, a block, sawdust and a drain
fishmonger|FISH,FRESH FISH|slab|fish|ABCrm|5|crates,none|a marble slab, a tap that drips, crushed ice
cheese shop|CHEESE|wheels||sdlmg|2|board,none|wheels on boards, a wire, a cold back room
egg shop|EGGS|boxes||mbcnq|2|crates,none|a candling lamp, trays to the ceiling
spice shop|SPICES|jars||mafeo|3|sacks,none|sixty drawers, a brass scale, everybody sneezes
tea merchant|TEAS|jars||medsa|2|none|tin chests, a tasting table, a kettle always on
coffee roaster|ROASTERS,COFFEE|sacks||kedbg|3|sacks,bench,none|a drum, sacks, a bar with two stools
sweet shop|SWEETS,CANDY|jars||*ORQ|4|none,board|jars, a scoop, a step for small customers
chocolate maker|CHOCOLATE|cakes||dsm|2|none|a marble table, molds, a case of small brown things
nut roaster|NUTS|sacks||mabde|2|sacks,none|one roaster, paper cones, a warm step
olive oil shop|OIL,OLIVES|bottles||lmsa|1|crates,none|steel tanks with taps, bring your own bottle
pickle shop|PICKLES|barrels||cmbe|1|barrel|nine barrels, tongs, a wet floor
honey shop|HONEY|jars||nqhs|2|crates,none|jars in the window so the light comes through them
ice seller|ICE|frost||abikjf|2|barrel,none|a cold room, a saw, a rubber apron on a hook
wine shop|WINE,CELLAR|bottles|bottle|*DSL|4|barrel,none,board|racks, a ladder on a rail, a table for opinions
liquor store|LIQUOR,BOTTLES|bottles|bottle|*FHI|5|none,bin,ice|three aisles, a cage round the till
pharmacy|PHARMACY,DRUGS|jars|cross|*PCF|7|none,scale|a high counter, drawers, a chair to wait in
herb shop|HERBS|jars|leaf|mfolpe|3|sacks,none|a hundred drawers, a brass scale, a stool
health store|VITAMINS|jars|leaf|gsrpf|2|board,none|tubs, a mill, a noticeboard with nothing sold on it
newsstand shop|NEWS,PAPERS|papers||*DGBP|7|rack,none|papers, matches, a till in a window
stationer|PAPER,PENS|pens|pen|*DGE|5|none,board|shelves by size of paper, a counter for trying nibs
bookshop|BOOKS,BOOKS|books|book|*GDS|6|rack,none,board|shelves to the ceiling, a ladder, an armchair by the stove
second hand books|USED BOOKS,2ND HAND|books|book|bgkoac|4|rack,cratesb|books on the stairs, books on the chair, a path
comic shop|COMICS|posters|star|gofc|3|board,none|long boxes, new ones on Wednesday, a table for games
record shop|RECORDS|posters|disc|OGKE|4|cratesb,none|bins, a listening corner, a poster over a poster
music shop|MUSIC,GUITARS|guitars|note|OGDe|3|none|guitars on hooks, a piano with a plank on it
instrument repair|REEDS,BRASS|guitars|note|ogeb|2|none|a bench, felt and springs, somebody testing one note
piano shop|PIANOS|piano|note|dgsoe|2|none|nine pianos, one stool
toy shop|TOYS|toys|star|*CQS|4|none,board|a train on a shelf, a till too high up
game parlor|GAMES|cabinets||OFrg|3|none|twenty machines, a change booth, carpet with stars on
billiard hall|BILLIARDS|frost||obfka|2|none|six green tables, low lamps, chalk
bowling alley|BOWL|frost||ofh|1|none|eight lanes, shoes in pigeonholes
hardware store|HARDWARE,TOOLS|tools|key|*CFBH|7|ladders,bins2,none|drawers of screws, a paint mixer, someone who knows
paint shop|PAINT,PAINTS|tins||*CKF|4|ladders,none|tins to the ceiling, a card of every white
glazier|GLASS,GLAZIER|frames||kbicf|3|panes,none|sheets in racks, a felt table, putty
locksmith|KEYS,LOCKS|keys|key|*DFB|5|none|a grinder, a wall of blanks, a safe nobody can open
plumber|PLUMBER,PIPES|basin||*CIF|4|pipes,none|taps in trays, a bath by the door, a phone that rings
electrician|ELECTRIC,WIRING|lamps|bolt|*FCB|4|none,board|reels of wire, a test board, fuses by the box
lamp shop|LAMPS,LIGHTS|lamps||deso|3|none|every lamp on, a chair in the middle
appliance repair|REPAIRS,FIXED|tv||*FCI|4|washer,none|toasters with labels on, a bench, one good fan
radio and television repair|RADIOS,TV FIXED|tv|bolt|fbgoc|3|none|sets on shelves, all showing the same thing
phone shop|PHONES|phones||*DOFM|5|board,none|a glass counter, cases on hooks, a repair bench
computer repair|COMPUTERS|tv||gdfo|3|none,board|machines with their sides off, a kettle
camera shop|CAMERAS|frames|eye|dgos|2|none|cases by age, a darkroom to hire
photo studio|PHOTOS,PORTRAITS|frames|eye|dmogf|3|none|a painted sky on a roller, a stool, a comb on a string
copy place|COPIES,PRINTING|posters||GDEp|5|board,none|five machines, a guillotine, paper by color
printer|PRINTER,PRESS|posters||EDgbk|5|none,bales|two presses, racks of type, ink on the door handle
bookbinder|BINDERY|books|book|egd|2|none|a sewing frame, a glue pot, presses like big waffle irons
sign painter|SIGNS|letters|pen|ebokd|3|ladders,none|half an alphabet on the wall, brushes in oil
picture framer|FRAMES|frames||segmdk|3|none|corners on hooks, a big table, a small saw
art supply|COLORS,ART|tins|pen|gkeso|3|none,board|brushes in jars, paper in drawers, chalk dust
gallery|GALLERY|frames||kdsoe|3|none|three pictures, a chair, a desk far away
pottery|POTS,CLAY|pots||nkmlqj|3|crates,none|four wheels, a kiln, a shelf of ones that went wrong
shoe store|SHOES|shoes|boot|*DFC|5|none,board|a ladder, boxes, two foot measures
shoe repair|HEELS,SHOE REPAIR|shoes|boot|*BDFE|6|none,bench|a counter, lasts on the wall, a stitcher older than the owner
shoe shine|SHINE|stools|boot|dbeo|2|none|three high chairs, brass footrests
hat shop|HATS|heads|hat|dbemr|3|none|round boxes, a steamer, two mirrors
tailor|TAILOR,SUITS|suits|scissors|*EMD|7|none|a big table, a dummy with somebody's sleeves pinned on
dressmaker|DRESSES,GOWNS|forms|scissors|*EMS|6|none|three machines, a curtain, a box to stand on
bridal shop|BRIDES|forms||edmf|3|none|white behind glass, a small stage, tissues
alterations|HEMS,MENDING|forms|scissors|*FPM|5|none|one machine, a rail with tickets, a very good lamp
fabric shop|CLOTH,FABRIC|bolts||EMdf|5|bolts,none|bolts standing up, a yard rule cut into the counter
button shop|BUTTONS|jars|ring|eb|2|none|drawers with one button on the front of each
zip and trimming shop|ZIPS,LACE|bolts||e|3|none|reels on pegs, a ladder, scissors on a chain
wool shop|WOOL,YARN|jars||lsqmc|3|none,bench|pigeonholes by color, two chairs, a half done sleeve
thread wholesaler|THREAD|jars||e|3|cart,none|cones by the thousand, a scale, a goods lift
sewing machines|MACHINES|forms||ef|2|none|heads in rows, belts, oil
costume hire|COSTUMES|heads|hat|oed|2|none|four racks of kings, one bear
second hand clothes|SECOND HAND,THRIFT|suits|shirt|BOGKf|6|rack2,none|rails by color, a basket of belts, a curtain on a string
work clothes|WORK WEAR|suits|shirt|IBKAe|4|none|boots on a shelf, gloves by the dozen
uniform shop|UNIFORMS|suits|shirt|Pdg|4|none|whites, blues, a drawer of name tags
sportswear shop|SPORTS|shoes|star|fgcrh|3|none|balls in a net, a wall of trainers
swimwear shop|SWIM|suits||R|3|none,rack2|racks, towels, sand on the floor already
bag shop|BAGS|bags||debfo|3|none,rack|cases inside cases, a stool, a key drawer
umbrella shop|UMBRELLAS|umbrellas|umbrella|bdpe|2|none|ribs, handles, a bucket by the door
glove maker|GLOVES|shoes||eb|1|none|wooden hands, a small machine
wig maker|WIGS|heads||oefm|2|none|heads on a shelf, a mirror with a cloth over it
jeweller|JEWELRY,RINGS|jewels|ring|DMfoe|4|none|a case with a lamp in it, a loupe, a bell to ring
watch repair|WATCHES|clocks|clock|dbegpc|4|none|a bench at the window, forty small ticks
pawnshop|PAWN,LOANS|guitars|three|FBOi|4|none|a cage, a trumpet, somebody's good coat
antique shop|ANTIQUES|chairs||blskd|4|chairs2,none|chairs on chairs, a path to the desk
junk shop|JUNK,ODDS|chairs||BKAJi|4|chairs2,barrel|a stove, eleven kettles, a door with no wall
furniture maker|CHAIRS,JOINER|chairs||kbjln|3|planks,none|a long bench, clamps, shavings to the ankle
used furniture|FURNITURE|chairs||*FCI|4|chairs2,none|tables with legs in the air, a van out the back
upholsterer|SOFAS,SPRINGS|chairs||bkecf|3|none|webbing, horsehair, a sofa with no clothes on
mattress shop|BEDS,MATTRESSES|mattress|moon|*FHC|3|none|nine beds, a sign asking you to take your shoes off
carpet shop|CARPETS,RUGS|rugs||mbdef|3|rugs,none|rolls standing like a small forest, a knife
curtain shop|CURTAINS,BLINDS|bolts||csfe|3|none|rails, rings, a sample book as heavy as a dog
kitchen supply|PANS,POTS|pans||mdefo|3|none,bins2|pans on hooks, ladles, one enormous whisk
restaurant supply|KITCHENS|pans||oibe|2|none,cart|steel sinks, trays, tall stacks of bowls
china shop|CHINA,PLATES|pots||dmsl|2|none|plates on edge, a narrow way through
flower shop|FLOWERS,ROSES|flowers|flower|*PSDL|6|flowers|buckets, a wet floor, ribbon on a nail
plant shop|PLANTS|plants|leaf|SGNqkl|4|pots,pots2|a jungle, a sink, a person watering
seed shop|SEEDS|jars|leaf|SNQhl|4|sacks,pots|drawers with paintings of carrots, a scoop
garden supply|GARDEN|plants|leaf|NQHsl|4|sacks,pots2,ladders|spades in a barrel, twine, a wheelbarrow in the way
feed store|FEED,GRAIN|sacks||hnjqi|3|sacks,barrel|sacks to the roof, a scale, a cat on the payroll
beekeepers' supply|BEES|boxes|flower|nqh|2|crates,none|white boxes, smokers, a hat with a net
pet shop|PETS|tank|fish|*FCQ|4|none,board|birds on one side, food on the other
tropical fish|FISH TANKS|tank|fish|fmoc|2|none|blue light, forty tanks, a small net
vet|VET|frost|cross|cqhnsf|3|none,bench|a scale on the floor, a bench, a cone in three sizes
dog groomer|DOGS WASHED|frost||srclp|2|none,bench|a tub, a table, a very wet assistant
optician|GLASSES,EYES|specs|specs|*DPG|4|none|frames on glass, a chart, a dark little room
dentist|DENTIST,TEETH|frost|tooth|*PFC|5|none|a waiting room with a fish tank, two chairs, a drill
doctor|DOCTOR,CLINIC|frost|cross|*PF|5|bench,none|a row of chairs, a desk behind glass, two rooms
midwife|BABIES|frost||pmcf|2|none|a scale with a blanket in it, photographs all the way round
physiotherapist|BACKS,KNEES|frost||pgsr|2|none|a table, a ball, a skeleton in a hat
hearing aids|HEARING|frost||pd|2|none|a booth with a thick door, a tray of small things
medical supply|CRUTCHES|specs|cross|P|3|none|chairs with wheels, sticks, a bed that goes up
rooms by the week|ROOMS,ROOMS|lobby||PBARO|6|none,bench,stools|a desk with a bell, keys on hooks, a list of rules
small hotel|HOTEL,HOTEL|lobby||*DRBO|5|pots,none,bench|a desk, a plant, a lift that takes two
guesthouse|GUESTS,BEDS|lobby||RAlqp|5|bench,pots|a hall, a breakfast room with four tables, sand
bank|BANK,SAVINGS|bank||*DC|4|none|three windows, a clock, pens on chains
credit union|CREDIT UNION|bank||*IKE|2|none|two windows, a bowl of mints
check cashing|CHECKS,CASH|blind||fobik|3|none|a line, thick glass, a stool bolted down
money sending|MONEY SENT|blind||mfcoa|3|none|a map with strings on it, two windows
insurance office|INSURANCE|blind|umbrella|*DC|4|none|two desks, a calendar, a dead fern
law office|LAW|blind||dgfec|3|none|a desk, forty boxes, a good chair and a bad one
tax office|TAXES|blind||fdcmo|3|board,none|six desks, five empty until spring
notary|NOTARY|blind|pen|dfcme|2|none|a stamp, a lamp, a book as wide as the table
real estate office|HOUSES,FLATS|cards||*SRLH|4|none|cards in the window, one desk facing the street
travel agent|TRAVEL,TICKETS|globe|globe|dmgrc|4|none|a globe, a rack of timetables, two chairs
employment office|JOBS,HELP WANTED|cards||difkb|3|none,bench|cards on a board, a row of chairs, a counter
driving school|DRIVING|blind|wheel|fghcp|3|none|a wall of road signs, twelve chairs
language school|ENGLISH,LANGUAGES|letters||gmdf|3|board,none|two classrooms, a blackboard, a kettle
music school|LESSONS,SCALES|piano|note|ogshl|3|none|three small rooms, three pianos, all at once
dance studio|DANCING,DANCE|frost||omgfd|3|none|a floor, a mirror, a bar along one wall
art school|DRAWING|frames|pen|gks|2|none|easels, a bowl of old fruit, a skylight
nursery school|SMALL SCHOOL|toys||cqmlsf|3|pots,none|low hooks, low chairs, a carpet for stories
tutoring|HOMEWORK|letters||gfmc|2|none|six desks, a box of pencils, a clock
boxing gym|GYM|frost||kfibo|3|none|two bags, a ring, a smell
gym|GYM,WEIGHTS|frost||*OGR|3|none|mirrors, iron, a fan
yoga room|YOGA|frost|leaf|sgrkl|2|pots,none|a bare floor, shoes in a row, a heater
bicycle shop|BICYCLES,BIKES|bikes|wheel|*GQRK|5|bikes,none|two stands, tubes on hooks, a bell for each customer
motorcycle repair|MOTORS|tyres|wheel|ikbfj|2|tyres,none|a lift, oil, a radio under everything
auto parts|PARTS|tyres|wheel|ihfkj|3|tyres,none|long shelves, a counter with a book on a chain
tyre shop|TIRES|tyres|wheel|ihfkj|3|tyres|a compressor, a bath to find holes in
car repair|GARAGE,BRAKES|garage|wheel|IHKJf|4|tyres,none|a pit, a hoist, a calendar two years old
taxi office|TAXI|blind|wheel|doprbf|3|bench,none|a radio, a hatch, drivers playing cards
moving company|MOVERS|boxes||fibhk|2|boxes,none|blankets, straps, a piano nobody came back for
storage office|STORAGE|boxes||ikfh|2|none|a desk, a long corridor of doors
parcels|PARCELS|boxes||demif|3|cart,none|a scale, string, a wall of pigeonholes
packing supply|BOXES,TAPE|boxes||eib|2|boxes,cart|flat boxes, tape by the mile
ship chandler|CHANDLER,ROPE|rope|anchor|Ab|4|ropes,barrel|coils, lamps, tar, one good compass
net maker|NETS|rope|fish|A|4|nets|a loft hook, needles, forty meters of green net
sailmaker|SAILS|bolts|anchor|A|3|none,ropes|a floor you can lay a sail on, a palm and a needle
bait and tackle|BAIT,HOOKS|rope|fish|ARk|4|barrel,none|a cold box you don't open by mistake, rods
boat repair|BOATS|tools|anchor|ackr|3|planks,barrel|a hull upside down, a stove for the pitch
diving gear|DIVING|suits|fish|ar|2|barrel,none|rubber, brass, a big glass tank
surfboards|BOARDS,SURF|surf||R|4|surf,none|boards on racks, wax, a floor covered in foam dust
beach rentals|CHAIRS|umbrellas|umbrella|R|3|chairs2,surf|folding chairs, striped umbrellas, a cash tin
souvenir shop|SHELLS,CARDS|cards|fish|Rad|4|rack,none|shells, spoons, a box of small lighthouses
kite shop|KITES|kites|star|rql|2|none|paper, reeds, one kite as long as the room
fishing club|ANGLERS|frost|fish|ac|1|none|trophies, a stove, nobody talking
smokehouse|SMOKED FISH|slab|fish|Abc|3|barrel,crates|two black cupboards, oak in a heap
cannery outlet|TINS|tins|fish|abk|2|crates,none|tins with a sardine on, stacked like bricks
cooper|BARRELS|barrels||abj|2|barrel|hoops, staves, a fire in a basket
blacksmith|IRON,FORGE|tools||bjika|3|none,pipes|a forge, a slack tub, gates leaning on gates
knife grinder|KNIVES|tools|scissors|bmae|2|none|a wheel, a belt, a tray of other people's scissors
saddler|SADDLES|bags||bh|1|none|leather, wax, a wooden horse with no head
basket maker|BASKETS|bags||bnmq|2|crates,none|willow in a bath, baskets on the ceiling
broom maker|BROOMS|tools||bnj|1|none|bristle, wire, handles in a barrel
clock mender|CLOCKS|clocks|clock|blgd|3|none|none of them agree, a stool, a very small oil can
doll hospital|DOLLS MENDED|toys||boem|1|none|a tray of eyes, a shelf of patients
typewriter shop|TYPEWRITERS|tv||edg|2|none|ribbons, keys, a sheet that says the quick brown
map shop|MAPS|globe|globe|dga|2|none|flat drawers, a globe with an old mistake on it
stamp and coin dealer|STAMPS,COINS|frames||dbg|2|none|albums, tweezers, a lamp on an arm
flag shop|FLAGS|bolts||deab|1|none|poles in a barrel, a long table, eyelets
trophy shop|TROPHIES|trophies|star|gfco|2|none|gold cups, a machine for names
party supply|BALLOONS,PARTIES|toys|star|fcmh|3|none,board|a gas bottle, paper hats, streamers by the meter
fireplace shop|STOVES|garage||lcn|2|none,pipes|six stoves, one lit
coal and wood|COAL,WOOD|sacks||bcjkl|2|sacks,planks|a scale, a chute, black hands
lumber|TIMBER|tools||jkih|2|planks|racks of boards, a saw, a pencil on a string
tile shop|TILES|tiles||lmrkf|3|panes,none|a wall of samples, a wet saw
door shop|DOORS|doors||kbh|2|panes,none|forty doors, all of them shut
elevator repair|LIFTS|tools|bolt|de|1|none|cable, grease, a brass dial
scale maker|SCALES|clocks||ebm|1|none|weights in velvet, a level table
rubber stamps|STAMPS|letters|pen|de|2|none|trays of tiny letters, backwards
label maker|LABELS|letters||e|2|none|reels, a loom as long as the room
ink maker|INK|bottles|pen|eg|1|none|blue everything
fur storage|COLD STORE|frost||de|1|none|a thick door, a coat rail, a book to sign
buyers' office|SAMPLES|forms||E|3|none|a long table, order books, a rail on wheels
showroom|SHOWROOM|forms||E|4|none|this season on a platform, two gilt chairs
pattern cutter|PATTERNS|bolts|scissors|E|3|none|brown paper on hooks, long shears
pleating works|PLEATS|bolts||e|2|none|cardboard molds, a steam box
hatters' supply|FELT,FEATHERS|heads||e|2|none|blocks, felt, a drawer marked ostrich
button hole maker|HOLES|forms||e|1|none|one machine that does one thing
gown rental|GOWNS|forms||gde|2|none|caps, gowns, a rail by height
academic books|TEXTBOOKS|books|book|G|4|rack,none|books bought back in summer, stools
typing service|TYPING|tv|pen|gd|2|none|four desks, a tray marked by five
student canteen|MEALS|tables||G|3|board,none|long tables, a hatch, a wall of notices
backpackers|BUNKS|lobby||rgo|2|bench,none|a desk, boots in a row, a map with pins
night kitchen|ALL NIGHT|stools|moon|Obf|4|none,stools|a counter, one cook, the same four people at three
karaoke rooms|SONGS|frost|note|Ofm|4|none|a corridor, six padded doors, a book of songs
music club|LIVE,TONIGHT|posters|note|Oke|5|none|a low stage, forty chairs, a piano
jazz bar|HORNS|bar|note|oek|3|none|a corner for three players, a bar for nine drinkers
dance hall|BALLROOM|posters|star|ofk|2|none|a sprung floor, a cloakroom, a ball on a wire
tattoo parlor|TATTOO|frames|star|oark|3|none,bench|two chairs, a wall of anchors
magic shop|TRICKS|posters|star|og|1|none|a counter, a dove, a drawer that isn't there
theater supply|LIMELIGHT|lamps||oe|2|none|gels, ropes, a moon on a stick
poster shop|POSTERS|posters||ogr|2|rack,none|tubes in a barrel, clips on a line
neon maker|NEON|lamps|bolt|ok|2|none|a flame, glass tubes, words that aren't lit yet
cinema store room|FILMS|posters|star|od|1|none|cans on shelves, a splicer
arcade prizes|PRIZES|toys|star|o|2|none|bears by weight, a counter for tickets
shoe wholesale|WHOLESALE|boxes|boot|eib|2|cart,none|boxes, a ladder, one chair
candle maker|CANDLES|jars|moon|mbql|2|none|dipping frames, wicks, a warm smell
soap maker|SOAP|jars|leaf|mbsk|2|none|bars on racks, a copper, everybody's hands are clean
perfume shop|SCENT|bottles|flower|mdr|2|none|small bottles, paper strips, open the door please
incense shop|INCENSE|jars|moon|mof|2|none|bundles by the hundred, a drawer of sand
sari shop|SILKS|bolts|flower|mde|3|none|a white mattress to sit on, silks thrown over it
rice merchant|RICE|sacks||mfc|3|sacks|sacks with a cup in each, a scoop
flatbread oven|FLATBREAD|loaves|loaf|mfoc|3|bench,none|a clay oven in the floor, a cushion, a hook
pierogi kitchen|PIEROGI|menu||mck|2|board,none|flour everywhere, two aunts
empanada shop|EMPANADAS|menu||mfr|3|board,none|a warm case, three kinds, gone by two
injera house|INJERA|tables||mfp|2|none|low woven tables, coffee done slowly
roti shop|ROTI|menu||mfco|3|none,stools|a flat iron, a drum of curry
plate lunch|PLATE LUNCH|menu||frhc|3|table,none|rice, two scoops, something good on top
kebab shop|KEBAB,GRILL|roast||mofgk|4|board,stools,none|a spit, onions, a wall of tiles
barbecue|SMOKE,RIBS|roast||hfik|3|barrel,bench|a black oven out the back, paper on the tables
burger stand|BURGERS|menu||*HOR|4|table,bin|a griddle, a hatch, a bell
hot dog counter|HOT DOGS|menu||dobr|3|stools,none|steam, mustard, eleven stools
oyster bar|OYSTERS|slab||adr|2|barrel|a zinc counter, ice, a knife that belongs to one person
chowder house|CHOWDER|stools|fish|ar|3|bench,none|one pot, two sizes of bowl
pie shop|PIES|cakes||hqck|3|none,bench|a case, a rolling pin, today's on a slate
waffle bar|WAFFLES|menu||ros|2|stools,none|three irons, sugar on the floor
breakfast room|EGGS,TOAST|tables|cup|*HPR|4|board,none|six tables, a toaster that throws
vegetarian kitchen|GREENS|tables|leaf|gsmk|3|pots,none|two long tables, a blackboard
sushi counter|SUSHI|stools|fish|dorg|3|none|one cook, seven seats, no hurry
ramen counter|RAMEN|stools||ogfd|3|none,stools|nine seats, elbows in
steak house|STEAKS|tables||dhi|2|none|dark wood, white cloths, a grill in view
wine bar|WINE BAR|bar|bottle|dslg|3|barrel,none|a zinc bar, a slate, candles in bottles
sailors' bar|ANCHORAGE|bar|anchor|A|4|barrel,none|a low ceiling, postcards, a bell off a boat
cider house|CIDER|bar|mug|qnh|3|barrel,bench|a press in the yard, benches, one dog
social club|MEMBERS|frost|mug|cbamkf|4|bench,none|four card tables, a trophy, a good coffee machine
union hall|UNION|blind||ikebj|2|none|folding chairs, a banner, an urn
veterans' hall|HALL|blind|star|cfh|1|bench,none|flags in a stand, a bar, a dance on Fridays
church in a shop|ALL WELCOME|curtain|star|*FMC|4|none,board|forty chairs, an organ with three good notes
prayer room|PRAYERS|curtain||mfcg|2|none|carpets, shoes on a shelf, very quiet
reading room|READING ROOM|books|book|gdksp|2|none|six lamps, newspapers on sticks
library for tools|BORROW|tools||ckgl|1|board,none|a drill with a waiting list, a book to sign
community kitchen|SHARED|tables||cfk|2|bench,board|big pots, mismatched chairs, a rota
childrens clothes|SMALL SIZES|suits||cqmp|3|none|tiny coats, a basket of single mittens
maternity shop|MOTHERS|forms||pc|2|none|soft chairs, a scale for babies
baby carriage shop|PRAMS|bikes|wheel|cp|1|none|prams in a row, one being mended
fruit wholesaler|CRATES|crates||ibm|2|crates2,cart|cold bricks, a trolley, over by eight in the morning
bottle works|SODA|bottles|bottle|kij|2|crates,none|a filling machine, crates, everybody hiccups
paper wholesaler|CARD|boxes||eg|2|bales,none|reams, a knife with a wheel
brush maker|BRUSHES|tools||bke|1|none|bristle in bundles, a pan of pitch
rubber goods|HOSES,RUBBER|tyres||ibk|2|pipes,none|mats, hoses, gaskets cut while you wait
machine parts|BEARINGS|clocks|wheel|ikj|3|none|oil paper, steel drawers, a man who can tell by ear
welding supply|WELDING|frost|bolt|ij|2|pipes,none|masks, rods, blue burns on the floor
surveyors' office|SURVEYS|blind||jhd|2|none|a tripod by the door, plans on a string
model shop|MODELS|toys|star|gcbo|2|none|small trains, glue, a very long wait for the paint
bead shop|BEADS|jars|ring|mor|2|none|muffin tins full of color
crystal and card reader|FUTURES|curtain|moon|orm|2|none|a curtain, a round table, two chairs
fortune biscuits|COOKIES|boxes||fo|1|none|an iron that turns, slips of paper in a drawer
water store|WATER|tanks||fmh|3|none,crates|taps on a tiled wall, bring your own bottles
ice machine and propane|PROPANE|tanks||hij|2|ice,pipes|a cage of cylinders, a dog asleep
aquarium club|POND LIFE|tank|fish|gn|1|none|buckets, a microscope, minutes of the last meeting
bird seed|BIRD SEED|sacks||nqs|2|sacks,none|bins, a scoop, sparrows at the step
fly tying|FEATHERS|rope|fish|ln|1|none|a small vise, a very patient person
walking sticks|STICKS|umbrellas||lb|1|none|sticks in a barrel, a dog in a chair
ropewalk office|LINES|rope|anchor|a|2|ropes|a long thin room and nothing else
lamp oil|OIL|bottles||ab|1|barrel|cans, a funnel, no matches
moped rental|MOPEDS|bikes|wheel|rfa|3|bikes,none|six mopeds, one that starts
luggage store|LEFT BAGS|bags||bd|3|none,cart|numbered shelves, a brass tag for each
ticket agent|SEATS|posters|star|do|2|none|a plan of every theater, a small window
newspaper office|GAZETTE|papers|pen|d|1|none|desks, paper, a bell when it goes to press
telegram office|WIRES|blind|bolt|d|1|none|forms, a pencil on a chain
tobacconist|PIPES|jars||dabe|3|none|cedar drawers, a wall of pipes, a chair
cigar maker|CIGARS|boxes||dafm|1|none|two people rolling, one reading aloud
theatrical agent|TALENT|frames|star|od|2|none|photographs with teeth, a couch
wallpaper shop|WALLPAPER|bolts||csl|2|none|a long table, a paste bucket
piano mover|HEAVY THINGS|blind||bo|1|none|straps, a small desk, large chairs
window cleaner|LADDERS|blind||df|1|ladders|buckets, rope, a calendar of tall buildings
lost dog office|FOUND|cards||cg|1|board|a drawer of leashes, a kettle
sun hats|STRAW HATS|heads|hat|r|2|rack,none|straw, ribbon, a mirror outside
fossil shop|STONES|jewels||glr|1|none|trays, a hammer, a very old fish
lens grinder|LENSES|specs|eye|geb|1|none|red paste, a wheel, a window that faces north
hammock shop|HAMMOCKS|bolts||rn|1|none|try one, everybody does
wedding music|BANDS|guitars|note|mo|1|none|a diary, a drum, matching jackets
fountain pens|NIBS|pens|pen|dg|1|none|blotters, one tap running clear`.split('\n').map((s,id)=>{const[noun,signs,show,sym,hoods,w,out,ins]=s.split('|');return{id,noun,signs:signs.split(','),show,sym,hoods,w:+w,out:(out||'none').split(','),ins}});
// Names with a sign of their own, for the kinds of place that have them
const OWN={cafe:'Blue Kettle,Corner Cup,Half Past,Two Spoons,Saucer,Early Bird,Tin Roof,Window Seat,Slow Pour,Good Morning,Nutmeg,Ladder,Tuesday,Small Hours,Percolator,Third Cup,Marmalade,Buttered,Paper Moon,Little Oven,Crumb,Copper Pot,Long Spoon,Elbow Room,Hearth,Plum,Mocha Joe,Sugar Bowl,Steam,Kindly,Second Pot,Ginger Cat,Grounds,Magpie,Halfway,Radish,Lemon Peel,Clover,Fig Leaf,Milk Jug,Porch,Pepper Mill,Acorn,Snug,Stopover,Pinwheel,Daybreak,Rosehip',
bar:'Low Tide,Anvil,Two Geese,Last Boat,Brass Rail,Lucky Hat,Red Door,Wet Dog,Old Friend,Nine Lives,Blind Mule,Foghorn,Hollow Log,Crooked Nail,Silver Eel,Long Goodbye,Owl,Tin Whistle,Sleepy Bear,Bent Oar,Rooster,Night Shift,Green Lamp,Stumble Inn,Full Moon,Jackdaw,Plank,Rusty Hinge,Three Pigeons,Coal Hole,Even Keel,Cork,Goat,Dry Dock,Wishbone,Barrel,Loose Button,Oak,Swan Neck,Good Knight,Back Step,Spare Tire,Whale,Cricket,Tumbler,Ragged Sail',
restaurant:'Olive Branch,Grandmas,Bay Leaf,Red Pepper,The Terrace,Nonna,Long Table,Saffron,Goose Pond,Cinnamon,Blue Plate,Lotus,Garlic,Little Fork,Rosemary,Old Stove,Thyme,Seven Bowls,Mango Tree,Big Spoon,Home Again,Table Nine,Lemon Tree,Hungry Heron,Pomelo,Juniper,Clay Pot,Onion,Moonfish,Sunday Best,Basil,Turnip',
'small hotel':'Hotel Alba,Meridian,Hotel Linden,Crescent,Hotel Marlow,Traveler,Hotel Iris,Parkview,Hotel Odell,Beacon,Hotel Verity,Prospect,Hotel Sable,Sunrise,Hotel Fern,Terminus,Hotel Orrin,Wayfarer,Hotel Cobalt,Palm Court,Hotel Tilda,Bellweather',
guesthouse:'Sea View,Driftwood,Pelican,Shell House,Salt Air,Sandpiper,Sundial,Gull House,Breakers,Hibiscus,Bluebell,Tern,Mermaid,Dune House,Seaglass,Lighthouse,Coral,Starfish,Beach Rose,Plover',
'music club':'Velvet,Blue Room,Downbeat,Cellar,Echo,Half Note,Tremolo,Loud Hour,Stardust,Encore,Backstage,Midnight,Brass,Ditto',
diner:'Skillet,Rosies,Silver Spoon,Chrome,All Day,Griddle,Bluebird,Hot Plate,Crossroads,Joes Other',
'night kitchen':'Owl Kitchen,Two AM,Late Late,Night Bus,Lamplight,Insomnia,Moonrise,Third Shift',
'laundromat':'Spin,Suds,Bubbles,Sock Hop,Clean Sheet,Whirl,Tumble,Snow White,Drip Dry,Soap Opera,Fluff,Rinse,Big Wash,Sunday Wash',
bank:'Harbor Savings,Tidewater Bank,First Shore,Penny Bank,Merchants Trust,Bank of Tariff St,Eastbank Savings,Lantern Bank,Old Quay Trust,City Thrift,Acorn Savings,Plain Bank,Fishers Bank,Mint Square,Copper Trust,Builders Bank,Hillside Savings,Common Trust,Long Bridge Bank,Widows Fund,Sailors Savings,Orchard Bank,Ledger Trust,Steady Savings','private club':'The Thursday Club,The Barometer,The Ampersand,The Old Compass,The Quiet Room,The Heron Club,The Atlas Club,The Second Chair,The Inkstand,The Walnut','church in a shop':'Open Door,Morning Light,Good Harvest,Upper Room,New Morning,Lamp and Table,Little Flock,River of Joy,Shepherds Rest,Still Waters,Glad Tidings,Daily Bread','credit union':'Dockhands,Railmen,Teachers,Bakers,Mill Hands,Potters','tea room':'Teapot,Cozy,Chamomile,Doily,Samovar,Jasmine,Tea Leaf,Kettle Hat','bookshop':'Page Turner,Bookworm,Dog Ear,Inkwell,Chapter,Paper Boat,Spine,Footnote,Margin,Preface','pizza place':'Slice,Big Tony,Hot Stone,Red Oven,Crust,Corner Slice,Mozz,Four Corners','barber':'Sharp,Two Chairs,Clippers,Next,Sideburns,Neat,Short Back'};
for(const k in OWN)OWN[k]=OWN[k].split(',');
// Small businesses one flight up, with a word painted on the window
const UPS='DENTIST|a dentist, two chairs and a fish tank;PIANO|piano lessons, an upright and a metronome;ALTERATIONS|a seamstress, one machine at the window;ACCOUNTS|a bookkeeper and an adding machine;BALLET|a ballet class, one mirror, one bar;CHESS CLUB|a chess club, eleven boards;NOTARY|a notary, a stamp, a very tidy desk;PALMS READ|a palm reader, a curtain, a cat;TUTOR|a tutor, one table, sharp pencils;VOICE|a singing teacher, open windows;ENGLISH|an English class, nine chairs;PORTRAITS|a portrait studio with a painted sky;FEET|a foot doctor, a high chair;TRANSLATED|a translator, dictionaries on the floor;TYPING|a typist, two machines, tea;OPTICIAN|an eye chart, a lamp, a dark room;MAPS|somebody who draws maps;WIGS|a wig maker, heads by the window;STAMPS|a stamp dealer behind a lamp;ARCHITECT|an architect, one model, much glue;HAIR|a hairdresser, two chairs and gossip;DRUMS|a drum teacher, egg boxes on the walls;TAXES|a tax preparer, one busy month;VIOLINS|a violin mender, varnish on a string;MARRIAGES|a matchmaker, a drawer of photographs;UNION|a union local, folding chairs;DETAILS|an office nobody can explain;BUTTONS|a button dealer, drawers and drawers;HEARING|hearing tests, a padded box;JUDO|a judo club, a mat and a smell;SURVEYORS|two surveyors and a tripod;IMPORTS|an importer of baskets;BRIDGE CLUB|four card tables, an urn;MASSAGE|a masseur, a table, a plant;HATS|a hat maker, steam;CELLO|a cello teacher, one good chair;INSURANCE|an insurance agent and a fern;SKETCHING|a life class, a heater, a stool;COMPASSES|a mender of compasses;PUPPETS|a puppet maker, strings on hooks'.split(';').map(s=>s.split('|'));
const LAST='Okafor,Lindqvist,Ruiz,Adeyemi,Tanaka,Novak,Haddad,Petrov,Kealoha,Osei,Moreau,Santos,Iyer,Kowalski,Delgado,Fitzgerald,Nakamura,Abebe,Bianchi,Castellano,Dumont,Eriksen,Farouk,Gallagher,Horvath,Ibarra,Jankowski,Kaplan,Lombardi,Mbeki,Nguyen,Ortega,Papadakis,Quintero,Rahman,Sorensen,Tran,Ueda,Vargas,Whitlock,Yamada,Zielinski,Achebe,Bautista,Cho,Demir,Espinoza,Fontaine,Gutierrez,Hashimoto,Islam,Jimenez,Kahale,Laurent,Mendoza,Nasser,Olsen,Park,Quispe,Rossi,Salazar,Tesfaye,Usman,Villanueva,Weiss,Xiong,Yilmaz,Zamora,Aguilar,Baker,Contreras,Das,Edwards,Flores,Goldberg,Hernandez,Ivanova,Jensen,Kim,Lopez,Mahelona,Nwosu,Ocampo,Pham,Reyes,Singh,Takahashi,Underhill,Vasquez,Wojcik,Yoon,Zapata,Amari,Begum,Cardenas,Duarte,Escobar,Fischer,Grigoryan,Halvorsen,Ishikawa,Johansson,Khoury,Levy,Marchetti,Nakano,Odell,Pereira,Rinaldi,Sato,Toledo,Vu,Wolff,Yusuf,Zhou,Alvarez,Bello,Costa,Diallo,Engel,Ferrari,Gomez,Hakimi,Inoue,Jovanovic,Kapoor,Lam,Maldonado,Naidoo,Okoye,Pacheco,Rosario,Shapiro,Tamayo,Ortiz,Varga,Wong,Yang,Akana,Bondarenko,Cruz,Doyle,Emery,Fuentes,Gebre,Hollander,Ismail,Kruger,Lozano,Mwangi,Nishida,Obi,Pineda,Rao,Sandoval,Torres,Umar,Vega,Winslow,Yeung,Barros,Cisneros,Darwish,Estrada,Figueroa,Greer,Hidalgo,Kealii,Larsen,Medina,Nolan,Oduya,Pappas,Romano,Soto,Truong,Valdez,Webb,Ybarra,Asante,Brandt,Cabrera,Dlamini,Farrell,Guzman,Huang,Juarez,Kamaka,Liu,Miyake,Noor,Orozco,Peralta,Rivas,Saleh,Trujillo,Velasco,Ward,Zeller,Ansah,Bui,Chavez,Dang,Fujita,Garza,Hughes,Kovacs,Luna,Mejia,Naser,Oyelaran,Pak,Robles,Suzuki,Teixeira,Vance,Yoshida,Bram,Colley,Dean,Finch,Hale,Ives,Joss,Lark,Moss,Peck,Quill,Rudd,Stroud,Tull,Wren'.split(',');
const FIRST='Ada,Amara,Anselm,Aroha,Basia,Bea,Benedikt,Carmen,Celeste,Chidi,Clara,Dalia,Dev,Dolores,Dominic,Elif,Emeka,Esther,Farah,Felix,Fern,Fumiko,Gael,Greta,Hana,Hassan,Hector,Ida,Imani,Irena,Ismael,Jae,Jonah,Josefina,Kai,Kamala,Keoni,Kirsten,Lani,Leila,Leopold,Lin,Lourdes,Luisa,Mabel,Malia,Marguerite,Mateo,Mei,Milan,Minh,Miriam,Nadia,Nalani,Ngozi,Nils,Noor,Olga,Omar,Oscar,Paloma,Percy,Petra,Quentin,Rafael,Ramona,Rosa,Ruth,Sadie,Samir,Selma,Seung,Simone,Sofia,Soren,Stella,Tadeo,Tala,Theo,Thuy,Tomas,Ursula,Vera,Victor,Wanda,Winifred,Yara,Yolanda,Yusuf,Zelda,Zora,Agnes,Akira,Alma,Anton,Beatriz,Bruno,Cecil,Cora,Dimitri,Edith,Elias,Enid,Ewa,Frank,Gloria,Gus,Harold,Hilda,Hugo,Inez,Ivan,Jasper,Joyce,Kofi,Lena,Lucia,Magda,Marisol,Maud,Mercy,Mona,Nora,Olive,Pablo,Pilar,Rashid,Rita,Rufus,Salma,Silas,Tess,Trinh,Violet,Walter,Xiomara,Yuki,Zeke'.split(',');
const WHO='a retired bus driver;a night nurse;two brothers who share one good coat;a seamstress;a family of five;a widow and a radio;a trumpet player;a couple with a baby;three students;a proofreader;a crane operator;a cook, asleep until noon;a teacher and forty notebooks;a grandmother and two grandchildren;a tram conductor;a plasterer;a young couple, still in boxes;an old couple who argue about the window;a postal clerk;a cleaner who works nights;a person who mends clocks for friends;a dockworker;a hairdresser;two sisters;a clarinet and its owner;a street sweeper;a bookkeeper;a baker, up at three;a retired sailor;a mother and son;a carpenter;a lodger and a landlord;a hospital porter;somebody who paints birds;a truck driver, home on Sundays;a waiter;a family of four and a dog;a student of the oboe;a typist;an usher from the theater;a roofer;a watchman;a music copyist;a couple of old friends;a gardener;a welder;a dance teacher;a chess player;somebody new;a laundry worker;a violinist and a cat;a printer;a family with twins;an electrician;a language teacher;a night baker;two cousins;a nurse and a mechanic;a person with many plants;a retired judge of pigeons;a machinist;a potter;somebody who is never in;a housepainter;a father and three daughters;a stagehand;a ticket collector;a fishmonger and family;a mapmaker;a grandfather who carves ducks;a singer;a bricklayer;a telephone operator;a family that came last spring;a butcher and a poet;a school cook;a cab driver;a librarian;a boxer who knits;a diver;an upholsterer;a messenger;a person learning the accordion;a kind of inventor;a glazier;a piano tuner;four people and one bathroom;a customs clerk;a retired dancer;a repairer of umbrellas;a new father;a stonemason;a zookeeper;a cook and a cook;a sign painter;a model railway'.split(';');
const ROOMS=['one room','two rooms','two rooms and a kitchen','three rooms','three rooms','two rooms, the kitchen at the back','a front room and a box room','four small rooms'];
const BITS=';;;;;the good chair by the window;shoes in a row by the door;a bicycle in the hall;a table laid for more than live there;drawings on the fridge;the bath in the kitchen;plants on every sill;a bed that folds away;boxes never opened;a wall of photographs;the radio always on;a sewing table;books on the floor;washing over the bath;a birdcage with the door open;a clock that is wrong;nothing on the walls yet;a piano nobody plays;a map with pins;one very tidy shelf;a rug from home;a fan in the window;two calendars;a jar of coins;a cot in the corner;tomatoes on the sill;a telescope;a ship in a bottle;jam cooling;a coat still on the hook'.split(';');
/* ==================== SMALL TOOLS ==================== */
const hs=(a,b=0,c=0,d=0)=>{let h=(a*374761393+b*668265263+c*2147483647+d*1274126177)|0;h=Math.imul(h^(h>>>13),1274126177);h=Math.imul(h^(h>>>15),2246822519);return((h^(h>>>14))>>>0)/4294967296}; // always the same number for the same window
const pick=(a,r)=>a[r*a.length|0],mix=(c,k)=>{const f=s=>clamp(Math.round((c>>s&255)*k),0,255);return f(16)<<16|f(8)<<8|f(0)},tint=(c,q,t)=>{const f=s=>Math.round(lerp(c>>s&255,q>>s&255,t));return f(16)<<16|f(8)<<8|f(0)};
const far2=(a,b)=>{const d=s=>(a>>s&255)-(b>>s&255);return Math.abs(d(16))+Math.abs(d(8))+Math.abs(d(0))};
const lumi=c=>(c>>16&255)*.3+(c>>8&255)*.59+(c&255)*.11;
const IRON=0x31423f,CREAM=0xf3e6cd,WOOD=0x9a6a42,GLASS=[0x6d8794,0x5f7a88,0x7b939c,0x58707d,0x6a8f94],WARM=[0xffd9a0,0xffc98a,0xffe2b4,0xf7b872,0xffcf98,0xffbf80],COOL=[0xbfe0e8,0xa9c8ff,0xd9f0e4];
const INWARD=(g,r,i)=>g.frame(r[(i+1)%r.length],r[i]);
// an outline drawn in (d>0) or out (d<0) along each side by its own amount
const inset=(r,D)=>{const n=r.length,L=r.map((a,i)=>{const b=r[(i+1)%n],l=hyp(b[0]-a[0],b[1]-a[1])||1e-3,u=(b[0]-a[0])/l,v=(b[1]-a[1])/l;return[a[0]+v*D[i],a[1]-u*D[i],u,v]});return r.map((p,i)=>{const A=L[(i+n-1)%n],B=L[i],k=A[2]*B[3]-A[3]*B[2];if(Math.abs(k)<.12){const d=(D[(i+n-1)%n]+D[i])/2;return[p[0]+B[3]*d,p[1]-B[2]*d]}const t=((B[0]-A[0])*B[3]-(B[1]-A[1])*B[2])/k,q=[A[0]+A[2]*t,A[1]+A[3]*t],m=hyp(q[0]-p[0],q[1]-p[1]),x=Math.max(Math.abs(D[i]),Math.abs(D[(i+n-1)%n]))*2.2+.01;return m>x?[lerp(p[0],q[0],x/m),lerp(p[1],q[1],x/m)]:q})};
// skin between two outlines at two heights
const skin=(g,A,ya,B,yb,c,o,skip)=>{const n=A.length;for(let i=0;i<n;i++){if(skip&&skip(i))continue;const j=(i+1)%n;g.face([A[i][0],ya,A[i][1]],[A[j][0],ya,A[j][1]],[B[j][0],yb,B[j][1]],[B[i][0],yb,B[i][1]],c,o)}};
const hex=(g,F,a,y,r,d,c,o,ry=r)=>{const q=r*.5;g.quad(F,[a-q,y-ry,d],[a+q,y-ry,d],[a+r,y,d],[a-r,y,d],c,o);g.quad(F,[a-r,y,d],[a+r,y,d],[a+q,y+ry,d],[a-q,y+ry,d],c,o)};
// an opening with a round head: straight up to ys, then a bow h high. Four pieces
const bow=(g,F,a0,a1,y0,ys,h,d,c,o,n=4)=>{if(ys>y0)g.rect(F,a0,a1,y0,ys,d,c,o);const m=(a0+a1)/2,r=(a1-a0)/2,p=k=>{const t=k/n*Math.PI/2;return[r*Math.cos(t),ys+h*Math.sin(t)]};for(let k=0;k<n;k++){const A=p(k),B=p(k+1);g.quad(F,[m-A[0],A[1],d],[m+A[0],A[1],d],[m+B[0],B[1],d],[m-B[0],B[1],d],c,o)}};
// a wall with openings. H: [a0,a1,y0,y1], left to right, not over one another
const strip=(g,F,a0,a1,y0,y1,H,c,o)=>{if(!H.length){g.rect(F,a0,a1,y0,y1,0,c,o);return}const s=H.every(h=>h[2]===H[0][2]&&h[3]===H[0][3]);let a=a0;if(s){const[,,b,t]=H[0];if(b>y0)g.rect(F,a0,a1,y0,b,0,c,o);if(t<y1)g.rect(F,a0,a1,t,y1,0,c,o);for(const h of H){if(h[0]>a+.01)g.rect(F,a,h[0],b,t,0,c,o);a=h[1]}if(a1>a+.01)g.rect(F,a,a1,b,t,0,c,o)}
 else{for(const h of H){if(h[0]>a+.01)g.rect(F,a,h[0],y0,y1,0,c,o);if(h[2]>y0+.01)g.rect(F,h[0],h[1],y0,h[2],0,c,o);if(h[3]<y1-.01)g.rect(F,h[0],h[1],h[3],y1,0,c,o);a=h[1]}if(a1>a+.01)g.rect(F,a,a1,y0,y1,0,c,o)}};
// the inside of an opening, d deep: sides, head, foot
const reveal=(g,F,a0,a1,y0,y1,d,c,foot=1)=>{g.quad(F,[a0,y0,0],[a0,y0,-d],[a0,y1,-d],[a0,y1,0],c,{k0:.86});g.quad(F,[a1,y0,-d],[a1,y0,0],[a1,y1,0],[a1,y1,-d],c,{k0:.86});g.quad(F,[a0,y1,-d],[a1,y1,-d],[a1,y1,0],[a0,y1,0],c,{k0:.66});if(foot)g.quad(F,[a0,y0,0],[a1,y0,0],[a1,y0,-d],[a0,y0,-d],c)};
// frames that stand across the pavement, for signs you read as you come along: one for each way
const across=(g,F,a,d0,d1)=>[g.frame(g.at(F,a,0,d0).filter((_,i)=>i!==1),g.at(F,a,0,d1).filter((_,i)=>i!==1)),g.frame(g.at(F,a,0,d1).filter((_,i)=>i!==1),g.at(F,a,0,d0).filter((_,i)=>i!==1))];
/* ---------- shapes for hanging signs: seven dots by seven ---------- */
const SYM={boot:'0111000,0111000,0111000,0111000,0111110,0111111,1111111',key:'0111000,1101100,1101100,0111000,0010000,0011100,0011000',fish:'0000000,0111001,1111111,1011110,1111111,0111001,0000000',mug:'1111100,1111111,1111101,1111101,1111111,1111100,0000000',cup:'0010100,0101000,0000000,1111100,1111111,1111101,0111100',loaf:'0000000,0111110,1111111,1111111,1111111,1111111,0000000',scissors:'1000001,1100011,0110110,0011100,0110110,1101011,0110110',tooth:'0110110,1111111,1111111,0111110,0110110,0110110,0100010',specs:'0000000,1100011,1010101,1111111,1010101,1101011,0000000',umbrella:'0001000,0111110,1111111,1111111,0001000,0001010,0001110',star:'0001000,0001000,1111111,0111110,0011100,0110110,0100010',note:'0011111,0010001,0010001,0010011,0110111,1110110,0100000',moon:'0011100,0111000,1110000,1110000,1111000,0111110,0011100',flower:'0011100,0011100,1111111,1101011,1111111,0011100,0011100',bottle:'0011000,0011000,0011000,0111100,0111100,0111100,0111100',hat:'0011100,0111110,0111110,0111110,0111110,1111111,0000000',anchor:'0011100,0010100,0011100,0111110,1001001,1101011,0111110',clock:'0011100,0100010,1001001,1001111,1000001,0100010,0011100',shirt:'0110110,1111111,1111111,0111110,0111110,0111110,0111110',pen:'0000011,0000111,0001110,0011100,0111000,1110000,1000000',wheel:'0011100,0101010,1001001,1111111,1001001,0101010,0011100',leaf:'0000111,0011111,0111110,0111110,0111100,0100000,1000000',eye:'0000000,0011100,0111110,1110111,0111110,0011100,0000000',bolt:'0000110,0001100,0011000,0111110,0001100,0011000,0110000',book:'0000000,1110111,1111111,1101011,1111111,1110111,0000000',ring:'0001000,0010100,0011100,0100010,0100010,0100010,0011100',disc:'0011100,0111110,1110111,1100011,1110111,0111110,0011100',cross:'0011100,0011100,1111111,1111111,1111111,0011100,0011100',globe:'0011100,0101010,1111111,1001001,1111111,0101010,0011100',three:'0011100,0011100,0001000,1111111,1101011,1100011,0000000'};
const SYL={},sym=(g,F,a,y,s,k,c,o)=>{let S=SYL[k];if(!S){S=[];const R=(SYM[k]||SYM.star).split(',').map(r=>[...r].map(Number));for(let r=0;r<7;r++)for(let i=0;i<7;i++)if(R[r][i]){let n=1;while(i+n<7&&R[r][i+n])n++;let h=1;while(r+h<7&&R[r+h].slice(i,i+n).every(Boolean)&&(i===0||!R[r+h][i-1])&&(i+n===7||!R[r+h][i+n]))h++;for(let q=0;q<h;q++)R[r+q].fill(0,i,i+n);S.push([i,r,n,h])}SYL[k]=S}for(const[i,r,n,h]of S)g.rect(F,a+(i-3.5)*s,a+(i-3.5+n)*s,y+(7-r-h)*s,y+(7-r)*s,.02,c,o)};
/* ==================== WINDOWS ==================== */
// q.hi: 0 close to the eye, openings really cut into the wall; 1 higher up, flat with a line of shadow; 2 higher still, plain
const cut=(q,a0,a1,y0,y1,d,foot)=>{if(!q.near)return .03;if(q.hi)return .018;reveal(q.g,q.F,a0,a1,y0,y1,d,q.P.rev,foot);return-d};
// What one window shows: its glass, light or not, and now and then something in it. Same answer near and far
const CURT=[0xf3e6cd,0xe8c9a0,0xc9705a,0x9fb7a4,0xd9c9e0,0xe6b04a,0x8fa9b8,0xf6efe2,0xb56a5a,0xcfd8b8];
const glass=(q,f,k)=>{const s=q.l.seed+q.i*911,r=hs(s,f+7,k,1),lit=r<q.P.lit,G=GLASS[hs(s,f,k,2)*5|0];if(!lit)return{c:G,lit};const c=hs(s,f,k,3)<.13?COOL[hs(s,f,k,4)*3|0]:WARM[hs(s,f,k,4)*6|0];return{c:G,lit,o:{g:c,gk:.5+hs(s,f,k,5)*.42}}};
// whoever plans the rooms asks here where the windows are
const told=(F,a0,a1,y0,y1)=>{const H=W.INS&&W.INS.HOLES;if(H)H.push([F.x+F.ux*a0,F.z+F.uz*a0,F.x+F.ux*a1,F.z+F.uz*a1,y0,y1,F.nx,F.nz])};
function pane(q,a0,a1,y0,y1,d,f,k,bars){told(q.F,a0,a1,y0,y1);const{g,F}=q,G=glass(q,f,k),w=a1-a0,h=y1-y0;g.rect(F,a0,a1,y0,y1,d,G.c,G.o);if(!q.near)return;
 const s=q.l.seed+q.i*911,r=hs(s,f,k,6)*(q.hi===2?1.7:1),c=CURT[hs(s,f>>1,k&1,7)*10|0],o=G.lit?{g:c,gk:.32}:null,e=d+.012;
 if(r<.2)g.rect(F,a0,a1,y1-h*(.18+hs(s,f,k,8)*.5),y1,e,c,o);else if(r<.36){const u=w*(.16+hs(s,f,k,8)*.14);g.rect(F,a0,a0+u,y0,y1,e,c,o);g.rect(F,a1-u,a1,y0,y1,e,c,o)}else if(r<.44){const m=a0+w*(.25+hs(s,f,k,8)*.5);g.rect(F,m-.1,m+.1,y0,y0+.16,e,0xb0603f);g.rect(F,m-.17,m+.17,y0+.16,y0+.5,e,0x5f8f55)}else if(r<.47){const m=a0+w*.6;g.rect(F,m-.14,m+.1,y0,y0+.24,e,0x3a3438);g.rect(F,m+.02,m+.16,y0+.2,y0+.36,e,0x3a3438)}else if(r<.52)g.rect(F,a0,a1,y0,y0+h*.4,e,c,o);
 if(q.hi&&q.hole)g.rect(F,a0,a1,y1-.12,y1,d+.05,q.P.shade);if(q.hi===2)bars=0;else if(q.hi)bars&=bars-1||1;const b=q.P.sash,t=.045;if(bars&1)g.rect(F,a0,a1,y0+h*.5-t/2,y0+h*.5+t/2,e+.012,b);if(bars&2)g.rect(F,a0+w/2-t/2,a0+w/2+t/2,y0,y1,e+.014,b);if(bars&4)for(const u of[.25,.75])g.rect(F,a0+w*u-t/2,a0+w*u+t/2,y0,y1,e+.014,b);if(bars&8)for(const u of[.25,.75])g.rect(F,a0,a1,y0+h*u-t/2,y0+h*u+t/2,e+.012,b)}
const sill=(q,a0,a1,y,c,d=.12)=>{if(q.near&&q.hi!==2)q.g.quad(q.F,[a0-.08,y-.13,.012],[a1+.08,y-.13,.012],[a1+.08,y,d],[a0-.08,y,d],c)};
// each style: w wide, h high, s above the floor, room between (sp), hole: cut into the wall. draw(q,a0,a1,y0,y1,f,k)
const WIN={
 sash:{w:1,h:1.65,s:.8,sp:2,hole:1,draw(q,a0,a1,y0,y1,f,k){const{g,F,P}=q;const d=cut(q,a0,a1,y0,y1,.13,0);if(q.near)g.rect(F,a0-.1,a1+.1,y1,y1+.2,.015,P.trim);pane(q,a0,a1,y0,y1,d,f,k,1);sill(q,a0,a1,y0,P.trim)}},
 framed:{w:1.05,h:1.5,s:.9,sp:2.1,draw(q,a0,a1,y0,y1,f,k){const{g,F,P}=q;if(q.near)g.rect(F,a0-.11,a1+.11,y0-.06,y1+.11,.02,P.trim);pane(q,a0,a1,y0,y1,q.near?.032:.03,f,k,3);sill(q,a0,a1,y0-.02,P.trim)}},
 shut:{w:.95,h:1.6,s:.75,sp:2.2,hole:1,draw(q,a0,a1,y0,y1,f,k){const{g,F,P}=q;const d=cut(q,a0,a1,y0,y1,.12,1),r=hs(q.l.seed+q.i,f,k,21);if(!q.near){g.rect(F,r>.18?a0-.47:a0,a1+.47,y0,y1,.02,P.accent);pane(q,a0,a1,y0,y1,.04,f,k,0);return}pane(q,a0,a1,y0,y1,d,f,k,2);const w=.44,c=P.accent,sh=(b0,b1)=>{if(q.hi)g.rect(F,b0,b1,y0-.03,y1+.03,.045,c);else g.box(F,b0,b1,y0-.03,y1+.03,0,.05,c,{f:'flr'});if(!q.hi)g.rect(F,b0+.07,b1-.07,y0+.12,y0+(y1-y0)*.45,.062,P.accent2);if(!q.hi)g.rect(F,b0+.07,b1-.07,y0+(y1-y0)*.53,y1-.12,.062,P.accent2)};
  if(r<.13){sh(a0,a0+(a1-a0)/2-.01);sh(a0+(a1-a0)/2+.01,a1)}else{if(r>.18)sh(a0-w-.03,a0-.03);sh(a1+.03,a1+w+.03)}sill(q,a0,a1,y0,P.trim,.1)}},
 arch:{w:1.05,h:2,s:.65,sp:2.1,draw(q,a0,a1,y0,y1,f,k){const{g,F,P}=q,r=(a1-a0)/2,G=glass(q,f,k);if(q.near)bow(g,F,a0-.12,a1+.12,y0,y1-r,r+.12,.02,P.trim,null,3);g.rect(F,a0,a1,y0,y1-r,q.near?.032:.03,G.c,G.o);bow(g,F,a0,a1,y1-r,y1-r,r,q.near?.032:.03,G.c,G.o,q.near?3:1);if(q.near){pane(q,a0,a1,y0,y1-r,.034,f,k,2);g.rect(F,a0,a1,y1-r-.03,y1-r+.03,.06,P.sash)}sill(q,a0,a1,y0,P.trim)}},
 pair:{w:1.9,h:1.6,s:.85,sp:2.9,hole:1,draw(q,a0,a1,y0,y1,f,k){const{g,F,P}=q,m=(a0+a1)/2;const d=cut(q,a0,a1,y0,y1,.14,0);if(q.near){if(q.hi!==2)g.rect(F,a0-.14,a1+.14,y1,y1+.24,.015,P.trim);if(!q.hi)g.box(F,m-.08,m+.08,y0,y1,d,.02,P.trim,{f:'flr'})}pane(q,a0,m-.07,y0,y1,d,f,k*2,1);pane(q,m+.07,a1,y0,y1,d,f,k*2+1,1);sill(q,a0,a1,y0,P.trim,.14)}},
 loft:{w:2.5,h:2.2,s:.55,sp:3.1,hole:1,draw(q,a0,a1,y0,y1,f,k){const{g,F,P}=q;const m=(a0+a1)/2,d=cut(q,a0,a1,y0,y1,.16,1);pane(q,a0,m,y0,y1,d,f,k*2,0);pane(q,m,a1,y0,y1,d,f,k*2+1,0);if(q.near){const t=.03;for(const u of q.hi?[.5]:[.25,.5,.75])g.rect(F,lerp(a0,a1,u)-t,lerp(a0,a1,u)+t,y0,y1,d+.04,P.sash);for(const u of q.hi?[.55]:[.36,.7])g.rect(F,a0,a1,lerp(y0,y1,u)-t,lerp(y0,y1,u)+t,d+.042,P.sash)}}},
 jal:{w:1.5,h:1.35,s:.95,sp:2.4,draw(q,a0,a1,y0,y1,f,k){const{g,F,P}=q;if(q.near)g.rect(F,a0-.09,a1+.09,y0-.09,y1+.09,.02,P.trim);pane(q,a0,a1,y0,y1,q.near?.032:.03,f,k,2);if(q.near)for(const u of q.hi?[.33,.66]:[.2,.4,.6,.8])g.rect(F,a0,a1,lerp(y0,y1,u)-.02,lerp(y0,y1,u)+.02,.075,0xc9d6d6)}},
 french:{w:1,h:2.25,s:.12,sp:2.1,hole:1,draw(q,a0,a1,y0,y1,f,k){const{g,F,P}=q;const d=cut(q,a0,a1,y0,y1,.14,1);pane(q,a0,a1,y0,y1,d,f,k,q.hi?2:3);const y=y0+.95;if(q.S0)return;if(q.near&&q.hi!==2){if(!q.hi)g.rect(F,a0-.13,a1+.13,y1,y1+.16,.015,P.trim);g.box(F,a0-.1,a1+.1,y-.05,y,.02,.16,IRON,{f:q.hi?'f':'flr'});for(let i=0;i<(q.hi?3:5);i++){const x=lerp(a0-.05,a1+.05,i/(q.hi?2:4));g.rect(F,x-.02,x+.02,y0-.05,y,.15,IRON)}}else g.rect(F,a0-.1,a1+.1,y-.06,y,.1,IRON)}},
 wide:{w:2.7,h:1.7,s:.75,sp:3.3,hole:1,draw(q,a0,a1,y0,y1,f,k){const{g,F,P}=q,u=(a1-a0)*.23;const d=cut(q,a0,a1,y0,y1,.18,0);if(q.near)for(const x of[a0+u,a1-u])if(q.hi)g.rect(F,x-.05,x+.05,y0,y1,d+.05,P.trim);else g.box(F,x-.07,x+.07,y0,y1,d,-.02,P.trim,{f:'flr'});pane(q,a0,a0+u,y0,y1,d,f,k*3,1);pane(q,a0+u,a1-u,y0,y1,d,f,k*3+1,0);pane(q,a1-u,a1,y0,y1,d,f,k*3+2,1);sill(q,a0,a1,y0,P.trim,.1)}},
 deep:{w:.8,h:1.1,s:1,sp:2.5,hole:1,draw(q,a0,a1,y0,y1,f,k){const{g,F,P}=q;const d=cut(q,a0,a1,y0,y1,.26,1);pane(q,a0,a1,y0,y1,d,f,k,2);if(q.near&&hs(q.l.seed,f,k,31)<.3){g.box(F,a0-.05,a1+.05,y0-.3,y0-.08,0,.2,0x8a5a3c,{f:'flrt'});g.box(F,a0,a1,y0-.08,y0+.12,.03,.17,pick([0x6f9a4e,0xc9605a,0x7da659],hs(q.l.seed,f,k,32)),{f:'flrt'})}}},
 slim:{w:.75,h:1.9,s:.7,sp:1.45,hole:1,draw(q,a0,a1,y0,y1,f,k){const{g,F,P}=q;const d=cut(q,a0,a1,y0,y1,.12,0);pane(q,a0,a1,y0,y1,d,f,k,1);sill(q,a0,a1,y0,P.trim,.1)}},
 head:{w:1.05,h:1.6,s:.85,sp:2.15,draw(q,a0,a1,y0,y1,f,k){const{g,F,P}=q;if(q.near){g.rect(F,a0-.12,a1+.12,y0,y1+.12,.02,P.trim);if(!q.hi&&((f+k)%2===0||f===1))g.quad(F,[a0-.25,y1+.16,.1],[a1+.25,y1+.16,.1],[(a0+a1)/2,y1+.46,.1],[(a0+a1)/2,y1+.46,.1],P.trim);g.box(F,a0-.22,a1+.22,y1+.1,y1+.19,0,.14,P.trim,{f:'fb'})}pane(q,a0,a1,y0,y1,q.near?.032:.03,f,k,1);sill(q,a0,a1,y0,P.trim)}},
 port:{w:.9,h:.9,s:1.2,sp:2.2,draw(q,a0,a1,y0,y1,f,k){const{g,F,P}=q,G=glass(q,f,k),m=(a0+a1)/2,y=(y0+y1)/2;if(q.near)hex(g,F,m,y,.56,.02,P.trim);hex(g,F,m,y,.44,q.near?.034:.03,G.c,G.o);if(q.near)g.rect(F,m-.02,m+.02,y-.4,y+.4,.045,P.sash)}},
 seg:{w:1.1,h:1.7,s:.75,sp:2.1,hole:1,draw(q,a0,a1,y0,y1,f,k){const{g,F,P}=q,c=P.accent;const d=cut(q,a0,a1,y0,y1,.13,0);if(q.near){g.quad(F,[a0-.1,y1-.04,.02],[a1+.1,y1-.04,.02],[a1+.02,y1+.24,.02],[a0-.02,y1+.24,.02],c);if(!q.hi)g.rect(F,(a0+a1)/2-.1,(a0+a1)/2+.1,y1-.06,y1+.32,.035,P.trim)}pane(q,a0,a1,y0,y1,d,f,k,q.P.v[3]<.5?3:1);sill(q,a0,a1,y0,P.trim,.1)}}
};
/* ==================== SHOP WINDOWS ==================== */
// p.r(a0,a1,y0,y1,d,color) a flat thing in the window, p.o a round one, p.R() a dice. a0..a1 and y0..y1 is the window, d behind the glass line (0) down to -.46
const FOOD=[0xc9503f,0xe0a04a,0x6f9a4e,0xe6c65a,0xa9543f,0x7da659,0xd97a4a],MIX=[0xc9705a,0x4f7f93,0xe0b04a,0x6f9a72,0x8a6f9a,0xf1e6cb,0xb5533f,0x3f6f6a,0xd98f5a];
const row=(a0,a1,w,fn)=>{const n=Math.max(1,Math.min(w<.32?9:6,(a1-a0)/w|0)),s=(a1-a0)/n;for(let i=0;i<n;i++)fn(a0+s*(i+.5),i,n)};
const shelf=(p,a0,a1,ys,c=0x8a5f42)=>{for(const y of ys)p.r(a0,a1,y-.05,y,-.3,c)};
const goods=(pal,w,h,hv=.3)=>(p,a0,a1,y0,y1)=>{const n=2;for(let s=0;s<n;s++){const y=y0+.06+s*(y1-y0-.1)/n;p.r(a0,a1,y-.05,y,-.3,0x8a5f42);row(a0+.05,a1-.05,w,(x)=>{if(p.R()<.12)return;const q=w*(.28+p.R()*.16),t=h*(1-hv*p.R());p.r(x-q,x+q,y,y+t,-.24,pick(pal,p.R()))})}};
const hang=(pal,w,h,top=.12)=>(p,a0,a1,y0,y1)=>{p.r(a0,a1,y1-top-.03,y1-top,-.3,0x4a4a48);row(a0+.05,a1-.05,w,x=>{const q=w*.38,t=h*(.75+p.R()*.35);p.r(x-q,x+q,Math.max(y0,y1-top-.03-t),y1-top-.03,-.24,pick(pal,p.R()))})};
const SHOW={
 jars:goods([0xe0b04a,0xc9705a,0x9fb7a4,0xf1e6cb,0x8a5f42,0xd98f5a,0x6f9a72],.26,.34),books:goods([0xa9443a,0x3f5f6f,0xe6d5a8,0x5f7a5a,0x8a6f9a,0x3a3438,0xd0a05a],.2,.42,.35),bottles:goods([0x3f6a4a,0x7a2f38,0xd9b45f,0x2f4a4a,0xb8d0c0,0x8a4a2a],.19,.4),shoes:goods([0x3a2f2a,0x8a5230,0xb56a3a,0xf1e6cb,0xa9443a,0x4f5f7a],.34,.16),tins:goods([0xc9503f,0x3f7a93,0xe6c65a,0x6f9a72,0xf1e6cb],.28,.3,.05),pots:goods([0xb5683f,0xe6d5b8,0x6f8fa0,0x8a5a3c,0xcfb48a],.4,.34),loaves:goods([0xc98a4a,0xdba45f,0xa86a38,0xe0b878],.36,.2),boxes:goods([0xc9a678,0xb8935f,0xd9bd92,0xe6dcc6],.5,.44,.4),pens:goods(MIX,.22,.3,.6),jewels:goods([0xf6efda,0xe6c65a,0xbfe0e8],.4,.14),
 suits:hang([0x3a4452,0x8a7a66,0x5f4a42,0xd9cdb8,0x6a7a6a,0xa9543f],.3,1.15),roast:hang([0xa9543f,0xc97a4a,0x8f3f30,0xd9a06a],.32,.55),pans:hang([0xb8bcbc,0xc98a4a,0x5f6466,0xd9d2c4],.36,.4),bags:hang([0x8a5230,0x3a3438,0xc9a06a,0x7a3a3a,0x4f6f66],.42,.5),keys:hang([0xd9b45f,0xb8bcbc,0x9a8a5a],.15,.3),umbrellas:hang(MIX,.24,.95),lamps:hang([0xffe2a8,0xf6d08a,0xe9a45a,0xfff0cc],.42,.34),rope:hang([0xc9a678,0x9a7a5c,0x5f7a72,0xe0d0a8],.34,.8),
 crates(p,a0,a1,y0,y1){p.r(a0,a1,y0,y0+.28,-.14,0xa9805a);row(a0,a1,.46,x=>{const c=pick(FOOD,p.R());p.r(x-.2,x+.2,y0+.24,y0+.46,-.16,c);p.r(x-.12,x+.12,y0+.42,y0+.56,-.18,mix(c,1.1))});p.r(a0,a1,y0+1,y0+1.05,-.3,0xa9805a);row(a0,a1,.5,x=>p.r(x-.18,x+.18,y0+1.05,y0+1.28,-.3,pick(FOOD,p.R())))},
 papers(p,a0,a1,y0,y1){row(a0,a1,.42,x=>{for(let s=0;s<3;s++)if(p.R()<.7)p.r(x-.15,x+.15,y0+.1+s*.55,y0+.5+s*.55,-.2,pick([0xf6efda,0xe6dcc6,0xc9705a,0xe0b04a,0x9fb7c0],p.R()))})},
 cakes(p,a0,a1,y0){p.r(a0,a1,y0,y0+.4,-.2,0xf6efda);row(a0+.1,a1-.1,.66,(x,i)=>{const c=pick([0xf3d9d0,0xf6efda,0x7a4a38,0xe8b8b0,0xd9e0b8],p.R());p.r(x-.24,x+.24,y0+.4,y0+.62,-.18,c);p.r(x-.16,x+.16,y0+.62,y0+.82,-.18,mix(c,.95));if(i%2)p.r(x-.09,x+.09,y0+.82,y0+.98,-.18,c);p.r(x-.03,x+.03,y0+.98,y0+1.04,-.17,0xc9503f)})},
 drums(p,a0,a1,y0,y1){p.r(a0,a1,y0-.2,y0+1.5,-.3,0xe6e6e0);const two=y1-y0>1.6;row(a0+.05,a1-.05,.72,(x,i)=>{for(let s=0;s<(two?2:1);s++){const y=y0+.35+s*.75;p.o(x,y,.26,-.28,0x9aa3a6);p.o(x,y,.19,-.26,pick([0x4f7f93,0xc9705a,0xf1e6cb,0x3a4452,0xe0b04a],p.R()))}})},
 pole(p,a0,a1,y0,y1){const x=a0+.3;for(let s=0;s<6;s++)p.r(x-.1,x+.1,y0+.3+s*.2,y0+.5+s*.2,-.1,[0xc9503f,0xf6efda,0x3f5f8f][s%3]);row(a0+.7,a1,1.1,x=>{p.r(x-.3,x+.3,y0+.1,y0+.35,-.3,0x9a3a33);p.r(x-.28,x+.28,y0+.35,y0+1,-.32,0xa9443a);p.r(x-.05,x+.05,y0-.2,y0+.1,-.3,0xb8bcbc);p.r(x-.32,x+.32,y0+1.05,y0+1.75,-.44,0xbfd2d6)})},
 heads(p,a0,a1,y0){p.r(a0,a1,y0+.3,y0+.36,-.2,WOOD);row(a0,a1,.62,x=>{const c=pick([0x3a2f2a,0xb5683f,0xe0b878,0x7a4a5a,0xd9cdb8,0x8a5230],p.R());p.r(x-.05,x+.05,y0+.36,y0+.6,-.2,0xe8c9a8);p.o(x,y0+.76,.17,-.2,0xe8c9a8);p.r(x-.2,x+.2,y0+.8,y0+1,-.18,c);p.r(x-.28,x+.28,y0+.78,y0+.84,-.17,c)})},
 bar(p,a0,a1,y0,y1){p.r(a0,a1,y0,y0+.55,-.2,0x6a4632);p.r(a0,a1,y0+.55,y0+.62,-.16,0xa9714a);p.r(a0,a1,y0+1.15,y0+1.2,-.36,0x8a5f42);row(a0,a1,.24,x=>p.R()<.8&&p.r(x-.05,x+.05,y0+1.2,y0+1.5,-.35,pick([0x3f6a4a,0xb5683f,0xe6c65a,0x8a2f38,0xb8d0c0],p.R())));row(a0,a1,1.2,x=>p.r(x-.14,x+.14,y1-.4,y1-.2,-.12,0xf6d08a))},
 tables(p,a0,a1,y0,y1){const c=pick([0xf6efda,0xc9503f,0x9fb7a4,0xe8c9a0],p.R());row(a0,a1,1.15,x=>{p.r(x-.34,x+.34,y0+.18,y0+.26,-.2,c);p.r(x-.04,x+.04,y0-.3,y0+.18,-.22,IRON);p.r(x-.52,x-.4,y0-.3,y0+.6,-.24,WOOD);p.r(x+.4,x+.52,y0-.3,y0+.6,-.24,WOOD);p.r(x-.05,x+.05,y0+.26,y0+.42,-.19,0xf6efda);p.o(x,y1-.35,.15,-.2,0xffd9a0)})},
 stools(p,a0,a1,y0,y1){p.r(a0,a1,y0+.3,y0+.4,-.14,0xd9b48a);row(a0,a1,.62,x=>{p.o(x,y0+.02,.16,-.1,pick([0xc9503f,0x3f6f6a,0xe0b04a],p.v));p.r(x-.03,x+.03,y0-.3,y0-.1,-.1,0xb8bcbc)});p.r(a0,a1,y1-.62,y1-.2,-.4,0xf6efda);row(a0+.1,a1-.1,.5,x=>p.r(x-.16,x+.16,y1-.45,y1-.4,-.38,0x6a4632))},
 menu(p,a0,a1,y0,y1){p.r(a0,a1,y0,y0+.5,-.1,0xd9d2c4);p.r(a0,a1,y0+.5,y0+.56,-.06,0xb8bcbc);const m=a0+(a1-a0)*.3;p.r(m,a1-.08,y1-.75,y1-.12,-.4,0x3a4a46);for(let i=0;i<4;i++)p.r(m+.1,m+.1+(a1-m-.3)*(.4+p.R()*.5),y1-.26-i*.14,y1-.21-i*.14,-.38,0xf6efda);p.r(a0+.1,a0+.5,y0+.56,y0+.95,-.2,0xb8bcbc);p.r(a0+.16,a0+.44,y0+.95,y0+1.15,-.2,0xc9cfcf)},
 cones(p,a0,a1,y0,y1){p.r(a0,a1,y0,y0+.45,-.12,0xf3d9d0);row(a0,a1,.36,x=>p.o(x,y0+.5,.14,-.14,pick([0xf6c9c0,0xf6efda,0xb8d9b0,0x8a5a48,0xf0d070,0xd9a0c0],p.R())));const x=(a0+a1)/2;p.o(x,y0+1.35,.24,-.2,0xf6c9c0);p.r(x-.12,x+.12,y0+.85,y0+1.15,-.22,0xd9a05a)},
 slab(p,a0,a1,y0){p.r(a0,a1,y0,y0+.5,-.12,0xe6ece9);p.r(a0,a1,y0+.5,y0+.75,-.3,0xd0e0e2);row(a0+.1,a1-.1,.44,(x,i)=>{const c=pick([0x8fa9b8,0xc98a7a,0xb8bcbc,0x6f8794],p.R()),y=y0+.55+(i%2)*.1;p.r(x-.17,x+.1,y,y+.11,-.1,c);p.r(x+.1,x+.17,y-.02,y+.13,-.1,mix(c,.85))});p.r(a0,a1,y0+1.3,y0+1.33,-.3,0x5f6466)},
 wheels(p,a0,a1,y0){shelf(p,a0,a1,[y0+.1,y0+.85]);for(const s of[0,1])row(a0,a1,.52,x=>p.o(x,y0+.32+s*.75,.21,-.26,pick([0xe6c65a,0xf0dca0,0xc98a4a,0xb5533f],p.R())))},
 sacks(p,a0,a1,y0){row(a0,a1,.55,x=>{const c=pick([0xc9a678,0xd9bd92,0xb8935f],p.R());p.r(x-.24,x+.24,y0-.05,y0+.5,-.18,c);p.r(x-.17,x+.17,y0+.44,y0+.6,-.2,pick([0x5f4a36,0xe6c65a,0xf1e6cb,0x7a5a3a,0x6f7a4a],p.R()));if(p.R()<.4)p.r(x-.2,x+.2,y0+.6,y0+1.1,-.32,mix(c,.9))})},
 barrels(p,a0,a1,y0){row(a0,a1,.75,x=>{p.r(x-.28,x+.28,y0-.1,y0+.75,-.2,0x9a6a42);for(const y of[.05,.5])p.r(x-.29,x+.29,y0+y,y0+y+.07,-.18,0x4a4a48);p.r(x-.24,x+.24,y0+.75,y0+.82,-.22,0x7a5238)})},
 frost(p,a0,a1,y0,y1){p.r(a0,a1,y0,y0+(y1-y0)*.66,-.06,0xdfe6e2);p.r(a0,a1,y0+(y1-y0)*.66,y0+(y1-y0)*.69,-.05,p.c);if(p.R()<.5)p.r(a0+.2,a0+.5,y0+(y1-y0)*.69,y0+(y1-y0)*.69+.3,-.2,0x5f8f55)},
 posters(p,a0,a1,y0,y1){row(a0,a1,.78,x=>{const c=pick(MIX,p.R()),h=.8+p.R()*.4,y=y0+.15+p.R()*.25;p.r(x-.3,x+.3,y,y+h,-.08,c);p.r(x-.2,x+.2,y+h*.4,y+h*.8,-.06,pick(MIX,p.R()));p.r(x-.24,x+.24,y+.08,y+.16,-.06,0xf6efda)})},
 guitars(p,a0,a1,y0,y1){row(a0,a1,.6,(x,i)=>{const c=pick([0xb5683f,0xd9a05a,0x7a2f38,0x3a3438,0xe6c65a],p.R()),y=y0+.4+(i%2)*.12;p.o(x,y,.2,-.24,c);p.o(x,y+.26,.14,-.24,c);p.r(x-.03,x+.03,y+.3,y+.95,-.22,0x5a3f30);p.r(x-.06,x+.06,y+.95,y+1.08,-.22,0x3a2f2a)})},
 piano(p,a0,a1,y0){const m=(a0+a1)/2,w=Math.min(1,(a1-a0)*.42);p.r(m-w,m+w,y0-.2,y0+1,-.3,0x3a2f2a);p.r(m-w,m+w,y0+.32,y0+.42,-.2,0xf6efda);p.r(m-w,m+w,y0+.24,y0+.32,-.18,0x4a3a32);row(m-w,m+w,.16,x=>p.r(x-.03,x+.03,y0+.36,y0+.42,-.18,0x2b2a31));p.r(m-.25,m+.25,y0+.55,y0+.85,-.27,0xf6efda)},
 toys(p,a0,a1,y0,y1){shelf(p,a0,a1,[y0+.85]);p.o(a0+.35,y0+.25,.22,-.2,pick(MIX,p.R()));row(a0+.65,a1,.5,x=>{const c=pick(MIX,p.R());p.r(x-.18,x+.18,y0+.05,y0+.3,-.2,c);p.r(x-.1,x+.12,y0+.3,y0+.48,-.2,pick(MIX,p.R()))});row(a0,a1,.55,x=>{const c=pick([0xa9754a,0xd9bd92,0x8a6f9a],p.R());p.r(x-.12,x+.12,y0+.85,y0+1.12,-.26,c);p.o(x,y0+1.22,.11,-.25,c)})},
 cabinets(p,a0,a1,y0,y1){row(a0,a1,.7,x=>{const c=pick([0x3a3458,0x7a2f5a,0x2f5a6a,0x3a3438],p.R());p.r(x-.28,x+.28,y0-.3,y0+1.3,-.3,c);p.r(x-.2,x+.2,y0+.6,y0+1,-.28,pick([0x7fe0d0,0xf09ac0,0xa9c8ff,0xf6e27a],p.R()),1.1);p.r(x-.28,x+.28,y0+1.1,y0+1.3,-.28,pick([0xf0b04a,0xf07a6a,0x9ad0f0],p.R()),1)})},
 tools(p,a0,a1,y0,y1){p.r(a0,a1,y0+.5,y1-.1,-.4,0xc9a678);row(a0+.05,a1-.05,.3,(x,i)=>{const y=y0+.85+(i%3)*.12;p.r(x-.025,x+.025,y,y+.5,-.36,0x8a5230);p.r(x-.1,x+.1,y+.5,y+.62,-.35,pick([0x8f9698,0xa9443a,0x5f6466],p.R()))});row(a0,a1,.5,x=>p.r(x-.18,x+.18,y0,y0+.3,-.2,pick([0xc9503f,0x3f7a93,0xe0b04a,0xb8bcbc],p.R())))},
 frames(p,a0,a1,y0,y1){row(a0,a1,.85,x=>{const w=.2+p.R()*.16,h=.28+p.R()*.24,y=y0+.75+p.R()*.25;p.r(x-w-.07,x+w+.07,y-h-.07,y+h+.07,-.3,pick([0xd9b45f,0x3a2f2a,0xf1e6cb],p.R()));p.r(x-w,x+w,y-h,y+h,-.28,pick([0x7fa0a8,0xd98f5a,0x8f9f6a,0xe6c9b0,0x5f6f8a],p.R()));p.r(x-w,x+w,y-h,y-h*.3,-.27,pick([0x6f7a5a,0xa9805a,0x3f5f6f],p.R()))})},
 basin(p,a0,a1,y0){row(a0,a1,1,(x,i)=>{if(i%2){p.r(x-.42,x+.42,y0+.05,y0+.5,-.2,0xf6f4ee);p.r(x-.46,x+.46,y0+.46,y0+.54,-.17,0xffffff)}else{p.r(x-.22,x+.22,y0+.5,y0+.72,-.2,0xf6f4ee);p.r(x-.06,x+.06,y0,y0+.5,-.22,0xe6e2d8);p.r(x-.03,x+.03,y0+.72,y0+.92,-.2,0xb8bcbc);p.r(x-.18,x+.18,y0+1.1,y0+1.55,-.42,0xbfd2d6)}})},
 tv(p,a0,a1,y0){shelf(p,a0,a1,[y0+.05,y0+.85]);const c=pick([0xa9c8ff,0xbfe0e8,0xd0d8ff],p.R());for(const s of[0,1])row(a0,a1,.72,x=>{const w=.2+p.R()*.1;p.r(x-w,x+w,y0+.05+s*.8,y0+.5+s*.8,-.24,pick([0x5a4030,0x3a3438,0x8a5f42],p.R()));p.r(x-w+.05,x+w-.09,y0+.12+s*.8,y0+.44+s*.8,-.22,p.R()<.7?c:0x4a5a5a,1)})},
 phones(p,a0,a1,y0){p.r(a0,a1,y0,y0+.4,-.2,0xe6ece9);row(a0,a1,.32,x=>{for(const s of[0,1,2])p.r(x-.07,x+.07,y0+.5+s*.36,y0+.75+s*.36,-.3,pick([0x2b2a31,0xa9c8ff,0xf09ac0,0xf6efda,0x7fc0b0],p.R()))})},
 letters(p,a0,a1,y0,y1){const w=a1-a0,n=Math.min(4,w/.6|0)||1;for(let i=0;i<n;i++)p.t('ABKRSEOH?&'[p.R()*10|0],a0+w*(i+.5)/n,y0+.35+p.R()*.3,.1+p.R()*.05,-.2,pick(MIX,p.R()))},
 forms(p,a0,a1,y0){row(a0,a1,.85,x=>{const c=pick([0xf6efda,0xc9705a,0x3f6f6a,0xe8b8b0,0x5f4a6a,0xe0b04a,0x9fb7c0],p.R());p.r(x-.03,x+.03,y0-.2,y0+.3,-.24,0x5a4030);p.quad([[x-.32,y0+.12],[x+.32,y0+.12],[x+.14,y0+.75],[x-.14,y0+.75]],-.2,c);p.r(x-.19,x+.19,y0+.75,y0+1.2,-.2,mix(c,1.04));p.r(x-.05,x+.05,y0+1.2,y0+1.34,-.21,0xd9c2a0)})},
 bolts(p,a0,a1,y0){row(a0,a1,.24,x=>{const c=pick(MIX,p.R()),h=.9+p.R()*.5;p.r(x-.1,x+.1,y0,y0+h,-.26,c);p.r(x-.1,x+.1,y0+h*.5,y0+h*.58,-.25,mix(c,.8))})},
 clocks(p,a0,a1,y0,y1){row(a0,a1,.5,(x,i)=>{for(const s of[0,1]){const y=y0+.4+s*.7+(i%2)*.12,r=.13+p.R()*.07;p.o(x,y,r+.03,-.32,pick([0x5a4030,0xd9b45f,0x3a4a46],p.R()));p.o(x,y,r,-.3,0xf6efda);p.r(x-.012,x+.012,y,y+r*.7,-.28,0x2b2a31);p.r(x,x+r*.6,y-.012,y+.012,-.28,0x2b2a31)}})},
 chairs(p,a0,a1,y0){row(a0,a1,.8,(x,i)=>{const c=pick([0x8a5230,0x6a7a5a,0xa9543f,0xc9a06a,0x4f6f7a],p.R()),y=y0-.1+(i%3===2?.5:0);p.r(x-.24,x+.24,y+.4,y+.5,-.18,c);p.r(x-.22,x-.16,y,y+.4,-.2,mix(c,.8));p.r(x+.16,x+.22,y,y+.4,-.2,mix(c,.8));p.r(x-.22,x+.22,y+.7,y+1,-.3,c);if(i%3===2)p.r(x-.36,x+.36,y0-.1,y,-.2,WOOD)})},
 mattress(p,a0,a1,y0){p.r(a0+.1,a1-.1,y0-.1,y0+.15,-.2,0x8a5f42);p.r(a0+.1,a1-.1,y0+.15,y0+.45,-.16,0xf6efda);p.r(a0+.15,a0+.6,y0+.45,y0+.6,-.18,0xffffff);p.r(a0+.7,a1-.1,y0+.42,y0+.5,-.15,p.c);p.r(a0+.05,a0+.12,y0-.1,y0+1,-.22,0x8a5f42)},
 rugs(p,a0,a1,y0,y1){const m=lerp(a0,a1,.36);p.r(a0+.1,m,y0,y1-.15,-.36,0xa9443a);p.r(a0+.2,m-.1,y0+.15,y1-.3,-.34,0xe0b04a);p.r(a0+.3,m-.2,y0+.3,y1-.45,-.32,0x3f5f6f);row(m+.05,a1,.26,x=>{const c=pick([0xa9443a,0x3f5f6f,0xc9a06a,0x6f5a7a,0x5f7a5a],p.R());p.r(x-.1,x+.1,y0,y0+1.2+p.R()*.4,-.2,c)})},
 flowers(p,a0,a1,y0){for(const s of[0,1])row(a0,a1,.42,x=>{const y=y0+.05+s*.55,c=pick([0xe8788a,0xf6d060,0xf6efda,0xc95a9a,0xe07a4a,0x9a7ad0],p.R());p.r(x-.1,x+.1,y-.1,y+.16,-.18-s*.12,0x8f9698);p.r(x-.17,x+.17,y+.14,y+.34,-.19-s*.12,0x6f9a4e);p.r(x-.15,x+.15,y+.28,y+.5,-.17-s*.12,c)})},
 plants(p,a0,a1,y0,y1){row(a0,a1,.5,x=>{const h=.35+p.R()*.9,c=pick([0x5f8f55,0x6f9a4e,0x4f7f5a,0x8aa54a],p.R());p.r(x-.13,x+.13,y0,y0+.22,-.2,0xb5683f);p.r(x-.2,x+.2,y0+.22,y0+.22+h*.6,-.2,c);p.r(x-.12,x+.14,y0+.2+h*.5,y0+.22+h,-.18,mix(c,1.12))});row(a0,a1,.9,x=>{p.r(x-.15,x+.15,y1-.5,y1-.15,-.3,0x6f9a4e)})},
 tank(p,a0,a1,y0){for(const s of[0,1])row(a0,a1,.95,x=>{const y=y0+.05+s*.72;p.r(x-.42,x+.42,y,y+.52,-.26,0x4f9ab0,1);p.r(x-.42,x+.42,y-.06,y,-.24,0x3a4a46);for(let i=0;i<2;i++){const u=x-.25+p.R()*.5,v=y+.14+p.R()*.26;p.r(u-.06,u+.06,v-.03,v+.03,-.23,pick([0xf0a04a,0xf6e27a,0xf07a6a],p.R()),1)}p.r(x+.2,x+.3,y,y+.24,-.24,0x5f9a5a)})},
 specs(p,a0,a1,y0){for(const s of[0,1,2])row(a0,a1,.5,x=>{const y=y0+.3+s*.42,c=pick([0x2b2a31,0x8a5230,0xc9503f,0x4f7f93],p.R());p.r(x-.17,x-.03,y-.05,y+.05,-.24,c);p.r(x+.03,x+.17,y-.05,y+.05,-.24,c);p.r(x-.03,x+.03,y+.01,y+.03,-.24,c)});p.r(a0,a1,y0,y0+.08,-.2,WOOD)},
 lobby(p,a0,a1,y0,y1){p.r(a0,a1,y0-.1,y0+.3,-.3,0x7a4a38);const m=lerp(a0,a1,.6);p.r(m-.5,m+.45,y0+.3,y0+.38,-.24,0xa9714a);row(m-.45,m+.4,.2,x=>{for(const s of[0,1])p.r(x-.05,x+.05,y0+.9+s*.25,y0+1.05+s*.25,-.42,0xe6c65a)});p.r(a0+.12,a0+.34,y0-.1,y0+.15,-.2,0xb5683f);p.r(a0+.03,a0+.45,y0+.15,y0+.9,-.2,0x5f8f55);p.r(a0,a0+.1,y0,y1,-.1,p.c);p.r(a1-.1,a1,y0,y1,-.1,p.c)},
 bank(p,a0,a1,y0,y1){p.r(a0,a1,y0,y0+.6,-.36,0x8a6f52);row(a0,a1,.6,x=>{p.r(x-.02,x+.02,y0+.6,y0+1.4,-.34,0xd9b45f)});p.r(a0,a1,y0+1.4,y0+1.48,-.34,0xd9b45f);p.r(a0,a1,y0+.02,y0+.12,-.04,0xd9b45f)},
 blind(p,a0,a1,y0,y1){const t=.35+p.R()*.35,c=pick([0xe6dcc6,0xd9cdb4,0xc9d2c4],p.R());for(let y=y1;y>y1-(y1-y0)*t;y-=.16)p.r(a0,a1,y-.12,y,-.08,c);p.r(a0,a1,y0,y0+.25,-.36,0x8a5f42);p.r(a1-.6,a1-.25,y0+.25,y0+.5,-.34,0x5f6466);p.r(a0+.2,a0+.42,y0+.25,y0+.6,-.34,0x5f8f55)},
 cards(p,a0,a1,y0,y1){p.r(a0,a1,y0+.2,y1-.2,-.12,0xd9cdb4);row(a0,a1,.34,x=>{for(const s of[0,1,2])if(p.R()<.6){const y=y0+.32+s*.44;p.r(x-.12,x+.12,y,y+.3,-.1,0xf6efda);p.r(x-.09,x+.09,y+.13,y+.27,-.08,pick([0x9fb7c0,0xd98f5a,0x8f9f6a,0xe8c9a0],p.R()))}})},
 globe(p,a0,a1,y0,y1){const x=lerp(a0,a1,.3);p.o(x,y0+.7,.3,-.2,0x5f93a8);p.r(x-.14,x+.1,y0+.68,y0+.86,-.18,0x8f9f5a);p.r(x-.05,x+.16,y0+.52,y0+.64,-.18,0x8f9f5a);p.r(x-.04,x+.04,y0,y0+.42,-.22,0x8a5f42);p.r(x-.16,x+.16,y0,y0+.06,-.2,0x8a5f42);row(x+.45,a1,.6,u=>{p.r(u-.24,u+.24,y0+.4,y0+1.15,-.3,pick([0x7fb0c0,0xe0a05a,0xd98f8a],p.R()));p.r(u-.24,u+.24,y0+.4,y0+.62,-.28,pick([0xe6d5a8,0x6f9a72,0x3f6f8a],p.R()))})},
 bikes(p,a0,a1,y0){row(a0,a1,1.35,x=>{const c=pick(MIX,p.R());for(const s of[-1,1]){p.o(x+s*.36,y0+.2,.27,-.24,0x2b2a31);p.o(x+s*.36,y0+.2,.21,-.22,0xb9c4c4)}p.r(x-.3,x+.28,y0+.42,y0+.47,-.2,c);p.r(x-.03,x+.03,y0+.2,y0+.6,-.2,c);p.r(x-.12,x+.08,y0+.6,y0+.65,-.19,0x2b2a31);p.r(x+.26,x+.3,y0+.3,y0+.72,-.2,c)})},
 tyres(p,a0,a1,y0){for(const s of[0,1])row(a0,a1,.62,x=>{const y=y0+.18+s*.62;p.o(x,y,.28,-.24-s*.06,0x26282c);p.o(x,y,.13,-.22-s*.06,s?0xb8bcbc:0x8a5f42)})},
 garage(p,a0,a1,y0,y1){p.r(a0,a1,y0-.2,y0+1.1,-.36,0x6a7a80);const m=(a0+a1)/2;p.r(m-.8,m+.8,y0-.1,y0+.35,-.2,p.c);p.r(m-.5,m+.45,y0+.35,y0+.7,-.22,0x6d8794);for(const s of[-.5,.5])p.o(m+s,y0-.1,.18,-.18,0x26282c)},
 surf(p,a0,a1,y0,y1){row(a0,a1,.42,x=>{const c=pick([0xf6efda,0x7fc0b0,0xf0b04a,0xe8788a,0x6fa8c8],p.R());p.quad([[x-.08,y0],[x+.08,y0],[x+.16,y0+.7],[x-.16,y0+.7]],-.2,c);p.quad([[x-.16,y0+.7],[x+.16,y0+.7],[x+.02,y1-.08],[x-.02,y1-.08]],-.2,c);p.r(x-.015,x+.015,y0+.1,y1-.3,-.18,0x8a5230)})},
 kites(p,a0,a1,y0,y1){row(a0,a1,.7,x=>{const c=pick(MIX,p.R()),y=y0+.6+p.R()*.4;p.quad([[x,y-.4],[x+.26,y],[x,y+.28],[x-.26,y]],-.2,c);p.r(x-.012,x+.012,y-.8,y-.4,-.2,0xf6efda)})},
 trophies(p,a0,a1,y0){shelf(p,a0,a1,[y0+.05,y0+.75]);for(const s of[0,1])row(a0,a1,.42,x=>{const c=pick([0xe6c65a,0xd9b45f,0xb8bcbc],p.R()),y=y0+.05+s*.7;p.r(x-.09,x+.09,y,y+.1,-.24,0x3a2f2a);p.r(x-.025,x+.025,y+.1,y+.25,-.24,c);p.r(x-.12,x+.12,y+.25,y+.45,-.23,c)})},
 tiles(p,a0,a1,y0,y1){row(a0,a1,.46,(x,i)=>{for(let s=0;s<3;s++)p.r(x-.2,x+.2,y0+.05+s*.58,y0+.57+s*.58,-.3,pick([0x3f7f93,0xf6efda,0xe0b04a,0xb5533f,0x6f9a72,0xd9cdb4],p.R()))})},
 doors(p,a0,a1,y0,y1){row(a0,a1,.75,x=>{const c=pick([0xa9543f,0x3f6f6a,0xd9b45f,0x5f4a6a,0xf1e6cb,0x4f6f8a],p.R());p.r(x-.31,x+.31,y0-.3,y1-.12,-.26,c);p.r(x-.2,x+.2,y0+.6,y1-.35,-.24,mix(c,.86));p.r(x+.2,x+.25,y0+.4,y0+.46,-.23,0xe6c65a)})},
 curtain(p,a0,a1,y0,y1){p.r(a0,a1,y0,y1-.1,-.14,p.c);row(a0,a1,.45,x=>p.r(x-.05,x+.05,y0,y1-.1,-.12,mix(p.c,.82)));p.r(a0,a1,y1-.1,y1,-.08,0xd9b45f)},
 tanks(p,a0,a1,y0,y1){p.r(a0,a1,y0-.2,y1,-.42,0xbfd8dc);row(a0,a1,.55,x=>{const c=pick([0xf6f4ee,0x7fb0c8,0xb8bcbc],p.R());p.r(x-.18,x+.18,y0,y0+.75,-.24,c);p.r(x-.07,x+.07,y0+.75,y0+.88,-.24,mix(c,.8))})}
};
// one shop window, cut into the wall: [a0,a1,y0,y1] is the hole
function showcase(q,B,a0,a1,y0,y1,k){const{g,F,P}=q,lit=B.lit,D=.46,wc=B.inner,gl=lit?{g:B.cool?0xe6f2ee:0xffdca8,gk:.52}:null;told(F,a0,a1,y0,y1);if(!q.near){g.rect(F,a0,a1,y0,y1,.03,tint(wc,0x5a6468,.45),lit?{g:B.cool?0xd0e6e6:0xffd9a0,gk:.62}:null);return}
 g.rect(F,a0,a1,y0,y1,-D,lit?wc:mix(wc,.86),gl);reveal(g,F,a0,a1,y0,y1,D,B.frame,1);
 const s=dice(q.l.seed*7+k*31+q.i+B.seed),o=lit?c=>({g:c,gk:.5}):()=>null,p={R:s,v:s(),c:B.c1,r:(b0,b1,z0,z1,d,c,gk)=>g.rect(F,Math.max(a0,b0),Math.min(a1,b1),z0,Math.min(y1,z1),d,c,lit?{g:c,gk:gk||.5}:null),o:(a,y,r,d,c,gk)=>hex(g,F,a,y,r,d,c,lit?{g:c,gk:gk||.5}:null),quad:(L,d,c)=>g.quad(F,...L.map(e=>[e[0],e[1],d]),c,o(c)),t:(ch,a,y,z,d,c)=>g.text(F,a,y,d,z,ch,c,lit?{g:c,gk:.5}:{g:null})};
 (SHOW[B.b===OFFI&&k%2?['blind','plants','cards','frames'][B.seed%4]:B.b===DEPT?['forms','bags','heads','lamps','chairs','suits','pots','toys'][(B.seed+k*3+q.i)%8]:B.b.show]||SHOW.jars)(p,a0+.04,a1-.04,Math.max(y0+.02,q.y+.5),y1);
 // the frame in front: thick or thin, with a pane line now and then
 const f=B.frame,w=a1-a0;g.rect(F,a0,a1,y1-.08,y1,-.02,f);const n=w>2.2?B.bars+1:B.bars;for(let i=1;i<=n;i++){const x=a0+w*i/(n+1);g.rect(F,x-.025,x+.025,y0,y1,-.022,f)}if(B.top)g.rect(F,a0,a1,y1-.48,y1-.43,-.019,f)}
/* ==================== WHAT STANDS WHERE ==================== */
const BRICK=[0xa9543f,0xb5683f,0x9a4a3a,0xc27a55,0x8a4a3c,0xb9805f,0xa8624a,0x7a4438,0xcf9468,0xd0a870,0xc99a5f,0x93594a],STONE=[0xd6c8ae,0xc9b89c,0xbfb6a6,0xd9cdb8,0xb8a890,0xcfc0a8,0xe0d4bc,0xa69c8c,0xcbb592,0xb5afa4],CONC=[0xc9c4b8,0xb8b8b0,0xd9d2c4,0xa9aca8,0xe0d8c4,0xc4b8a4,0xb0b9b4],
 PAINTS={old:[0xe0c9a0,0xd0a07a,0xc98a68,0xe6d8bc,0xb9b08f,0x9fb0a8,0xd9b878,0xc2775a,0x8fa3a8,0xe8dcc8],arch:[0xb89a7a,0xc9a888,0xa98a6a,0xd0b89a,0xb5785a,0x9a9080,0xc4b48f,0x8f8a7a,0xc98f5f,0xa3a08c],sun:[0xe6c9a0,0xd9b68c,0xe8b890,0xcfa882,0xd9c7a8,0xc9b89a,0xe0a884,0xb8c0a8,0xdcbf7f,0xa9b8b8,0xe8d8c0],pastel:[0xf0c9b8,0xbfd9cf,0xf3e0b0,0xb8d0dc,0xe8b8b0,0xf6ead0,0xd9d0e6,0xa9cfc0,0xf0d9a0,0xf6f0e2],bright:[0xd08258,0x4a8a88,0xdcb050,0xb05a48,0x6a8fb0,0x7f9a5a,0xbf8478,0xe8d0a0,0x84709a,0x5f9a8a,0xf0e0c0,0x3f6f9a],night:[0x7a5a78,0x4f6a7a,0xb5683f,0x8a4a4a,0xd0a060,0x5f6f5a,0xa98a9a,0x3f5f6a,0xc98a6a,0x6a5a4a,0xd9c4a0],pale:[0xe0dccf,0xcfd6d2,0xd9cdb8,0xbfcac8,0xe6dcc0,0xc9c0b4,0xb8c4c0,0xe8d6c4,0xd0c4d0],leaf:[0xa9b890,0xe6dcb8,0x8fa58a,0xd0c49a,0xc9a88a,0xf0e6cc,0x7f9a8a,0xd9b08a,0xb9c9c0,0xa8765a],hill:[0xf1e6d0,0xe0b98a,0xd9c4a0,0xcf9a70,0xe6d0b0,0xb9c4b8,0xd98f6a,0xc9b08f,0xe8c8b0,0x9fb0b0]},
 HP=['old','arch','arch','pale','pale','sun','pale','sun','arch','arch','arch','hill','bright','leaf','night','pale','leaf','pastel','leaf'];
const MAIN=new Set(['Shore Road','Ferry Avenue','River Road','Ridge Road','Ropewalk','Commerce Street','Halfmoon Street']);
// Ways to build. where: letters as above. mat: what the wall is made of. win: windows to choose from. top: how it ends against the sky. up: what is added to the upper floors. n: floors, L: width it takes. (what each word draws is further down)
const SCH={r:[
 {id:'walkup',where:'CFeGkOpab',mat:'brick',win:'sash seg',top:'bracket corbel dentil',up:'escape bands',n:[3,9],L:[5,15],w:5},
 {id:'town',where:'CGSPlo',mat:'brick paint',win:'sash head slim',top:'mansard',up:'quoins',n:[3,5],L:[4,8.5],w:4},
 {id:'turret',where:'cGSMORpqf',mat:'brick paint',win:'sash framed head',top:'bracket coping skirt',up:'turret bands',n:[2,9],L:[4,24],corner:1,w:9},
 {id:'bays',where:'SMcGLPq',mat:'timber paint',win:'framed slim',top:'bracket dentil',up:'bay boards',n:[2,5],L:[4.6,16],w:5},
 {id:'strip',where:'FOeHikrpg',mat:'conc paint',win:'strip',top:'slab coping',up:'',n:[2,9],L:[6,24],w:3},
 {id:'loft',where:'EKiCo',mat:'brick',win:'loft',top:'coping corbel step',up:'hoist piers',n:[2,9],L:[5,24],w:6},
 {id:'arcade',where:'LRFQnm',mat:'paint',win:'arch french',top:'skirt',up:'archway',n:[2,4],L:[5,24],w:4},
 {id:'falsefront',where:'HNQRfmjos',mat:'timber',win:'framed pair',top:'false',up:'boards',n:[2,2],L:[4,13],w:5},
 {id:'tileshut',where:'MArLNbcqf',mat:'paint',win:'shut',top:'coping skirt cove',up:'dado',n:[2,5],L:[4,15],w:4},
 {id:'gallery',where:'RMOLfq',mat:'paint timber',win:'french shut',top:'slab skirt',up:'gallery',n:[2,5],L:[4.6,14],w:4},
 {id:'gable',where:'QHNMSclgr',mat:'timber paint',win:'framed sash pair',top:'gable',up:'boards',n:[2,3],L:[4,9],four:1,w:4},
 {id:'saltbox',where:'MQNhScp',mat:'timber paint',win:'framed shut',top:'ridge',up:'boards',n:[2,3],L:[4,14],four:1,w:4},
 {id:'deco',where:'OFRgpm',mat:'paint',win:'pair framed port',top:'deco',up:'speed',n:[2,6],L:[5,24],w:3},
 {id:'dingbat',where:'FHRoim',mat:'paint',win:'jal wide',top:'coping slab',up:'star',n:[2,3],L:[6,24],w:4},
 {id:'mission',where:'LFRHQn',mat:'paint',win:'deep arch shut',top:'mission',up:'',n:[2,3],L:[5,14],w:4},
 {id:'decker',where:'CGNKSpq',mat:'timber',win:'framed',top:'slab bracket',up:'porches boards',n:[2,4],L:[4.6,11],w:4},
 {id:'crowstep',where:'BACKme',mat:'brick',win:'seg sash',top:'crow',up:'ties bands',n:[2,5],L:[4,8.5],four:1,w:4},
 {id:'classic',where:'GPScdlr',mat:'stone paint',win:'head sash french',top:'balus pedim',up:'pilaster quoins',n:[2,9],L:[5,24],w:3},
 {id:'panel',where:'PFIHKg',mat:'conc',win:'panel',top:'slab coping rail',up:'',n:[2,9],L:[5,24],w:3},
 {id:'lanai',where:'RMHqf',mat:'timber paint',win:'jal wide',top:'hip',up:'boards',n:[2,3],L:[5,20],w:3},
 {id:'roman',where:'EKGcbo',mat:'brick stone',win:'roman',top:'corbel dentil',up:'piers',n:[3,9],L:[5,24],w:4}
],o:[
 {id:'plaster',where:'AB',mat:'paint',win:'shut',top:'skirt coping cove',up:'crooked',n:[2,4],L:[2,18],w:4},
 {id:'jetty',where:'AB',mat:'paint',win:'framed',top:'gable ridge',up:'beams',over:.4,n:[2,4],L:[3,10],four:1,w:5},
 {id:'netloft',where:'Ab',mat:'timber brick',win:'seg framed',top:'gable coping',up:'doors boards',n:[2,4],L:[4,14],w:4},
 {id:'rubble',where:'aB',mat:'stone',win:'deep',top:'coping ridge2',up:'rocks',n:[2,4],L:[2,18],w:4},
 {id:'tarred',where:'Ab',mat:'tar',win:'framed sash',top:'ridge2 false',up:'boards',n:[2,3],L:[3,14],w:4},
 {id:'carriage',where:'aB',mat:'brick paint',win:'seg',top:'corbel cove',up:'bands ties',arch:1,n:[2,4],L:[5.6,18],w:6},
 {id:'narrow',where:'AB',mat:'paint',win:'framed slim',top:'gable2',up:'quoins',n:[2,4],L:[2,8],w:4},
 {id:'loggia',where:'Ab',mat:'paint stone',win:'shut arch',top:'skirt',up:'loggia',n:[3,5],L:[3.4,18],w:5},
 {id:'scales',where:'ab',mat:'paint',win:'pair framed',top:'ridge2 mansard',up:'scales',n:[2,4],L:[3,14],w:3},
 {id:'oldbrick',where:'aB',mat:'brick',win:'sash arch',top:'crow2 bracket',up:'ties',n:[2,4],L:[2,18],w:4}
],t:[
 {id:'bank',where:'D',mat:'stone',win:'head slim',top:'pedim balus',up:'pilaster',n:[3,9],L:[6,24],w:3,only:'bank'},
 {id:'hotel',where:'D',mat:'brick paint',win:'french sash',top:'bracket balus',up:'vert bands',n:[4,9],L:[5,24],w:3,only:'small hotel'},
 {id:'store',where:'D',mat:'stone conc',win:'wide',top:'dentil deco',up:'flags bands',n:[3,9],L:[8,24],w:6,only:'department store'},
 {id:'chicago',where:'D',mat:'brick stone',win:'wide pair',top:'bracket dentil',up:'piers',n:[4,9],L:[6.5,24],w:4},
 {id:'castiron',where:'D',mat:'iron',win:'slim',top:'bracket balus',up:'columns',n:[3,9],L:[4,24],w:4},
 {id:'oldwalk',where:'D',mat:'brick',win:'sash seg',top:'corbel bracket',up:'escape',n:[3,9],L:[4,11],w:4},
 {id:'fins',where:'D',mat:'stone conc',win:'slim',top:'deco',up:'fins',n:[5,9],L:[5,24],w:4},
 {id:'grid',where:'D',mat:'conc',win:'panel',top:'slab coping',up:'',n:[4,9],L:[6,24],w:3},
 {id:'ribbon',where:'D',mat:'conc paint',win:'strip',top:'slab rail',up:'',n:[4,9],L:[6,24],w:2},
 {id:'club',where:'D',mat:'stone',win:'french head',top:'mansard',up:'quoins',n:[3,7],L:[4,10],w:3},
 {id:'exchange',where:'D',mat:'brick stone',win:'roman',top:'corbel dentil',up:'piers',n:[4,9],L:[6,24],w:3},
 {id:'offices',where:'D',mat:'brick stone',win:'pair sash',top:'letters balus',up:'quoins bands',n:[4,9],L:[5,24],w:4},
 {id:'slot',where:'D',mat:'paint brick',win:'bigbay',top:'coping deco',up:'',n:[3,9],L:[4,7],w:5}
]};
for(const t in SCH)for(const s of SCH[t]){s.by=HOOD.split('').map(h=>s.where.includes(h.toUpperCase())?3:s.where.includes(h)?1:0);for(const k of['mat','win','top','up'])s[k]=s[k].split(' ').filter(Boolean)}
const more=(noun,signs,show,ins)=>{const b={id:SHOPS.length,noun,signs,show,sym:'',hoods:'',w:0,out:['none'],ins};SHOPS.push(b);return b};
const DEPT=more('department store',['STORE'],'forms','perfume by the door, gloves, a lift with a person in it'),OFFI=more('offices',['OFFICES'],'lobby','a lobby, a board of names, a porter behind a newspaper'),CLUB=more('private club',['MEMBERS'],'curtain','a hall, a fire, chairs nobody may move');
const BIZ={};for(const b of SHOPS)BIZ[b.noun]=b;
const BYH=HOOD.split('').map(h=>{const L=[];let s=0;for(const b of SHOPS){const w=b.w*(b.hoods.includes(h.toUpperCase())?3:b.hoods.includes(h)?1.6:b.hoods[0]==='*'?1:0);if(w){s+=w;L.push([b,s])}}L.sum=s;return L});
const FIRM='Meridian Mutual;Harbor and Inland Insurance;Lowell Paper Company;Eastbank Steam and Power;Ames, Ames and Okoro;The Tin Trust;Corvane Shipping;Union Lamp;Northern Grain;Pinnacle Boiler;Halden Freight;The Button Exchange;Civic Water;Trundle and Rao;Bright Star Matches;Overland Parcels;Quayside Holdings;The Umbrella Fund;Western Wire;Kestrel Press;Arden Tile;Longacre Seeds;Mutual Bread;Sable and Finch;The Clerks Society;Orpheum Bookings;Calder Bridge Works;Standard Ink;Tidewater Ice;Rook and Castle;Marlowe Elevators;Second City Fire;Amber Oil;Hopewell Pensions;Linden Glass;Coastwise Radio;Delta Cork;Pike Surveyors;The Map House;Fairweather Loans;Gull Line;Moss and Moss;Ostrander Cement;Plain Dealing Company'.split(';'),
 STORE='Pemberton and Lowe;Arkwrights;Fennimore;Calloway;Harrow and Daughters;Lindgrens;Marchbanks;Osgood;Tillmans;Vandermeer;Kipling Row;The Emporium;Bellamy;Winterbourne;Aldous;Greenaway;Paragon;Rosenthal;The Bazaar;Dunmore'.split(';'),
 OFFLINE='bookkeepers in rows;a shipping agent, a map with string;two lawyers who share a kettle;an advertising firm, paper everywhere;a room of telephones;an importer of cork;a tailor to the trade;an engineer and a drawing board;the archive, nobody goes;an insurance floor, forty desks;a news bureau, one wire;a stamp company;the typing pool;a dentist for the building;an architect, models on sills;a publisher of timetables;a coffee broker, small spoons;the pension office, a long bench;a diamond cutter behind two doors;an empty suite, one chair;a patent agent, odd machines;a music publisher, a thin wall;the union of clerks;a map printer;a detective of lost luggage;a button importer;the consul of somewhere small;an accountant and a parrot;a radio advertiser;translators, nine languages'.split(';');
const CROWD=new Map(),ck=(x,z)=>Math.floor(x/30)*997+Math.floor(z/30),SPREAD={},NAMES=new Set();
const near2=(x,z,fn)=>{for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const e of CROWD.get(ck(x+i*30,z+j*30))||[])fn(e,hyp(e.x-x,e.z-z))};
const plural=s=>/(s|z|x|ch)$/.test(s)?s+'es':s+'s',own=s=>/s$/.test(s)?s+"'":s+"'s",road=l=>l.street.replace(/ (Street|Road|Avenue|Lane|Row)$/,'')||'Corner';
const fresh=(R,fn)=>{let n='';for(let i=0;i<40;i++){n=fn(i);if(n&&!NAMES.has(n))break}while(NAMES.has(n))n=pick(FIRST,R())+' and '+n;NAMES.add(n);return n};
const OWNED={};
function shopName(b,l,R){const o=OWN[b.noun];if(o&&R()<.8){const u=OWNED[b.noun]=OWNED[b.noun]||new Set();for(let i=0;i<9;i++){const t=pick(o,R());if(u.has(t))continue;u.add(t);const n=b.noun==='small hotel'?/Hotel/.test(t)?t:t+' Hotel':b.noun==='bank'||b===CLUB?t:b.noun==='church in a shop'?t+', a church in a shop':t.replace(/^The /,'the ')+' '+b.noun;if(NAMES.has(n))continue;NAMES.add(n);return[n[0].toUpperCase()+n.slice(1),b===CLUB?'MEMBERS':b.noun==='church in a shop'&&R()<.6?'ALL WELCOME':t.toUpperCase()]}}
 if(b===OFFI||b===DEPT)for(const t of b===OFFI?FIRM:STORE){if(!NAMES.has(t)&&R()<.4){NAMES.add(t);return[t,(t.replace(/^The /,'').split(/ and |,/)[0]).toUpperCase()]}}
 let S='',r=0;const n=fresh(R,i=>{S=pick(LAST,R());r=R();return r<.5?own(S)+' '+b.noun:r<.62?S+' and '+S+', '+b.noun:r<.72?S+' and '+(R()<.5?'Daughter':'Son')+', '+b.noun:r<.88&&i<3?road(l)+' '+b.noun:own(pick(FIRST,R()))+' '+b.noun});
 const g=pick(b.signs,R());return[n,r<.72&&S.length<9&&R()<.34?S.toUpperCase():r>.72&&r<.88&&R()<.3&&road(l).length<9&&n.startsWith(road(l))?road(l).toUpperCase():g]}
const homeName=(R)=>fresh(R,()=>{const S=pick(LAST,R()),T=pick(LAST,R()),A=pick(FIRST,R()),B=pick(FIRST,R()),r=R();if(A===B||S===T)return'';return r<.26?'The '+plural(S):r<.5?A+' '+S:r<.6?'The '+plural(S)+' and a lodger':r<.72?A+' and '+B+' '+S:r<.77?'Two '+S+' sisters':r<.82?'Old '+A+' '+S:r<.92?'The '+plural(S)+' and the '+plural(T):A+' '+S+' and a '+pick(['cat','dog','piano','parrot','nephew','tortoise'],R())});
const isCorner=l=>l.k[1]==='s'||l.k[l.k.length-1]==='s';
// One walk over the whole city, once, so that nothing is next to its own copy, no shop has the same shop round the corner, and no name comes twice. Takes a few milliseconds
const touch=(p,q)=>Math.abs(p[0]-q[0])<.4&&Math.abs(p[1]-q[1])<.4;
let done=false;function cast(){done=true;for(const b of C.BLOCKS){if(b.hood>18)continue;let p1=null,p2=null;for(const l of b.lots){if(!'rot'.includes(l.t))continue;const R=dice(l.seed*3+11),L=hyp(l.c[1][0]-l.c[0][0],l.c[1][1]-l.c[0][1]),cor=isCorner(l),four=l.c.length===4,side=b.lots.filter(o=>o!==l&&o.K&&(touch(o.c[0],l.c[1])||touch(o.c[1],l.c[0]))).map(o=>o.K),K=l.K={},h=HOOD[l.hood],e=b.e,x=l.cx,z=l.cz;
  // the way it's built
  if(p1&&!side.includes(p1))side.push(p1);const opts=[];let sum=0;const cnt={};const close=[];near2(x,z,(q,d)=>{if(d<32)cnt[q.S.id]=(cnt[q.S.id]||0)+(d<20?2:1);if(d<18)close.push(q.wall)});
  for(const pass of[0,1,2]){for(const s of SCH[l.t]){if(L<s.L[0]||L>s.L[1]||l.floors<s.n[0]||l.floors>s.n[1]||s.four&&!four||s.corner&&!cor)continue;if(s.arch&&l.hood===11)continue;if(side.some(o=>o.S===s)||pass<2&&p2&&p2.S===s)continue;if(s.only&&pass<2&&(SPREAD[BIZ[s.only].id]||[]).some(o=>hyp(o[0]-x,o[1]-z)<140))continue;const w=s.w*(s.by[l.hood]+(pass?.5:0))/(1+(cnt[s.id]||0)*1.6);if(w>0){sum+=w;opts.push([s,sum])}}if(opts.length)break}
  const r=R()*sum;const S=K.S=(opts.find(o=>o[1]>=r)||opts[0]||[SCH[l.t].find(s=>!p1||p1.S!==s)])[0];
  const mat=K.mat=pick(S.mat,R()),pal=mat==='brick'?BRICK:mat==='stone'?STONE:mat==='conc'?CONC:mat==='iron'?[0x5f6f6a,0xd9d2c0,0x8a9a94,0xc9b48f,0x4f5a66,0xb8a07a]:mat==='tar'?[0x3f3a38,0x4a4440,0x35393c,0x54483f]:PAINTS[HP[l.hood]];
  let w=0;for(let i=0;i<14;i++){w=mix(pick(pal,R()),.94+R()*.1);const lim=i<8?86:40;let ok=!(side.some(o=>far2(o.wall,w)<lim)||p2&&far2(p2.wall,w)<lim*.6);if(ok&&i<6&&close.some(c=>far2(c,w)<44))ok=false;if(ok)break}K.wall=w;for(const k of['win','top']){K[k]=pick(S[k],R());for(let i=0;i<4&&side.some(o=>o[k]===K[k]);i++)K[k]=pick(S[k],R())}
  // a shop, or homes all the way down
  const main=MAIN.has(l.street),P=l.t==='t'?.96:l.t==='o'?(main||cor?.8:.42):main?.9:cor?.66*clamp(.25+e,.3,1.05):({e:.38,o:.36,r:.2,f:.17,m:.2,p:.16,k:.2}[h]||.1)*clamp(e*1.2,.15,1);
  K.biz=[];if(R()<P||S.only){const two=L>12.5&&l.hood!==11&&!S.only&&l.t!=='t'&&R()<.8?2:1;for(let u=0;u<two;u++){const T=BYH[l.hood];let B=null;if(S.only)B=BIZ[S.only];else if(l.t==='t'&&R()<(S.id==='club'?.6:S.id==='slot'||S.id==='oldwalk'?0:.42))B=S.id==='club'?CLUB:OFFI;else for(let i=0;i<70;i++){const r=R()*T.sum;let lo=0,hi=T.length-1;while(lo<hi){const m=lo+hi>>1;if(T[m][1]<r)lo=m+1;else hi=m}const c=T[lo][0],far=(c.w>=8?115:c.w>=5?170:300)*(i>60?.45:i>40?.75:1);if(K.biz.some(k=>k.b.show===c.show)||side.some(o=>o.biz.some(k=>k.b.show===c.show)))continue;if((SPREAD[c.id]||[]).some(o=>hyp(o[0]-x,o[1]-z)<far))continue;B=c;break}
    if(!B){let m=-1;for(const[c]of T){const d=Math.min(500,...(SPREAD[c.id]||[]).map(o=>hyp(o[0]-x,o[1]-z)))-(side.concat(K).some(o=>o.biz.some(k=>k.b.show===c.show))?200:0);if(d>m){m=d;B=c}}B=B||T[0][0]}(SPREAD[B.id]=SPREAD[B.id]||[]).push([x,z]);const[name,sign]=shopName(B,l,R);K.biz.push({b:B,name,sign})}}
  K.home=homeName(R);{const H=(C.byHand||{})[l.id];if(H){if(H.scheme)K.S=SCH[l.t].find(s=>s.id===H.scheme)||K.S;for(const k of['mat','wall','win','top','home'])if(H[k]!==undefined)K[k]=H[k];if(H.biz)K.biz=H.biz.map(o=>({b:BIZ[o.noun]||SHOPS[0],name:o.name,sign:o.sign}))}}K.x=x;K.z=z;const q=ck(x,z);(CROWD.get(q)||CROWD.set(q,[]).get(q)).push(K);p2=p1;p1=K}}CROWD.clear()}
/* ==================== THE PLAN OF ONE BUILDING ==================== */
const BOARD=[0x2f5a4a,0x2f3f5a,0x7a2f38,0xf1e6cb,0xd9a040,0x2b2a31,0x2f6a70,0xb5533f,0x5a4a6a,0xe8d8b0,0x4a3a30,0x8a9a5a,0xc9705a,0x3f7a93],INNER=[0xf3e2bf,0xe6c9a0,0xd9e0d0,0xe0c0a0,0xf0dcc0,0xc9d8d6,0xe8d0c0,0xf3e6cd,0xd0b48a],NEONS=[0xff8a7a,0x7fe0d0,0xffd27a,0xf09ac0,0x9ad0ff,0xb8f09a];
const COOLISH=new Set(['frost','drums','menu','slab','tank','phones','blind','tools','specs']);
// things that stand on the pavement: [along, out from the wall, high]
const THING={crates:[1.7,.62,.95],crates2:[2.6,.62,.8],bin:[.5,.5,1],ice:[1,.62,1.5],board:[.55,.5,.95],bench:[1.6,.45,.85],cart:[.7,.55,1],pots:[1,.35,1],pots2:[1.9,.4,1.1],stools:[1.6,.4,.7],table:[1.7,.62,.95],sacks:[1.2,.45,.7],barrel:[.6,.58,.9],scale:[.45,.45,1.4],rack:[1.3,.4,1.35],rack2:[1.6,.45,1.6],cratesb:[1.1,.42,.55],ladders:[.6,.4,2.3],bins2:[1,.45,.6],panes:[1,.35,1.5],pipes:[.5,.35,2],washer:[.65,.6,.9],bales:[1.1,.55,.8],bolts:[1.2,.4,1.3],chairs2:[1.4,.55,1.1],planks:[.8,.35,2.3],rugs:[.9,.4,1.5],flowers:[1.9,.6,.9],bikes:[1.7,.5,1.05],tyres:[.7,.65,.9],boxes:[1,.55,.9],ropes:[.9,.5,.6],nets:[1.5,.5,.6],surf:[.8,.4,2.1],chair:[.5,.55,.95],bike:[1.7,.5,1.05],pot:[.45,.42,.9],crate:[.5,.4,.35],shoes:[.6,.3,.15],scooter:[.9,.35,.9]};
const HOMEY=['none','none','pots','pot','chair','bike','bin','crate','bench','scooter','pots','shoes','pots2','none'];
const gap=(P,a0,a1)=>{P.used.push([a0,a1])},free=(P,a0,a1)=>P.used.every(u=>a1<u[0]||a0>u[1]);
// a kind nobody has filled in yet falls back to here: a plain block, so the page still runs
const bare=(l,R)=>{const h=l.floors*FH+.5;return{h,wall:pick(PAINTS.sun,R()),roof:0x8d8a84,solids:l.c.map((p,i)=>wall(p,l.c[(i+1)%l.c.length],.3,l.y0-1,l.y+h))}};
function plan(l,R){if(!done)cast();if(!l.K)return bare(l,R);const K=l.K,S=K.S,v=[];for(let i=0;i<10;i++)v.push(R());const L=l.L,N=Math.max(2,l.floors),hd=l.hood,n=l.c.length,kk=l.k,hand=(C.byHand||{})[l.id]||{};if(hand.plan){const P=hand.plan(l,R);P.byHand=hand;return P}
 const slope=hd===11?land(...l.c[1])-land(...l.c[0]):0,hill=Math.abs(slope)>.22;
 const P={S,scheme:S.id,v,N,wall:K.wall,mat:K.mat,used:[],doors:[],hill,over:S.over||0};
 P.win=K.win;P.top=K.top;if(n!==4&&/gable|ridge|crow/.test(P.top))P.top=l.t==='o'?'skirt':'coping';if(/^(gable|crow)/.test(P.top)&&(L>9.6||isCorner(l)&&P.top==='crow'))P.top=/crow/.test(P.top)?'corbel':'ridge';P.top=P.top.replace(/2$/,'');
 // colors that go with the wall
 const lum=((P.wall>>16&255)*.3+(P.wall>>8&255)*.59+(P.wall&255)*.11),dark=lum<118,m=K.mat;
 P.trim=pick(m==='brick'?[CREAM,0xd9c8a8,0xe6dcc6,mix(P.wall,.72),0xcfbfa0,0x5a4a42]:m==='tar'?[0xf3ead6,0xe6e0d0,0x9fc0c4,0xe0b04a]:m==='stone'||m==='conc'?[mix(P.wall,1.1),mix(P.wall,.82),CREAM,0x8a8478]:dark?[CREAM,0xe6d5b0,0xf6efe2,mix(P.wall,1.45)]:[0xfaf3e4,mix(P.wall,.74),0xf6efe2,0x8a5f48,0x5f7a78,mix(P.wall,1.12)],v[2]);
 P.sash=pick([0xf6efe2,0xf1e6cb,0x3a4a46,0x5a3f34,0x2f4a5a,0xf6efe2],v[3]);P.rev=mix(P.wall,.78);
 P.accent=pick(m==='brick'?[0x7a3f34,0xd9b48a,0x3f5f55,0x8f5140,0xe0c9a0]:[0x3f6f6a,0x4f6f93,0x7f9a72,0xa9543f,0x5f7a4a,0x8a5a48,0x2f4f5a,0xc98f4a,0x7a8f9a],v[4]);if(far2(P.accent,P.wall)<70)P.accent=dark?0xe0b87a:0x3f5f5a;P.accent2=mix(P.accent,.84);
 P.doorc=pick([0x3f6f6a,0xa9443a,0x2f4a5a,0xe0a83f,0x7a4a38,0x4a6a42,0x5a3f5a,0x8a5230,0xd97a5a,0x2b3a44,0x7fa0a0],R());
 P.lit=.26+R()*.26+(hd===14?.08:0);
 // how high
 const pitched=/gable|ridge|hip|mansard/.test(P.top);P.tall=P.top==='mansard'?N-1:N;P.h=F0+P.tall*FH+({gable:.1,ridge:.1,hip:.05,mansard:.15,skirt:.1,slab:.35,false:1.25,mission:.75,deco:.95,crow:.1,letters:1.2,balus:.95,rail:.25}[P.top]??.55+v[5]*.5);P.eave=pitched||P.top==='skirt'||P.top==='crow';
 P.tile=pick(P.top==='mansard'?[0x56616b,0x4f5a5a,0x6a5a5a,0x5f6f6a,0x7a5048]:/skirt|hip/.test(P.top)&&m!=='timber'?[0xb5583a,0xa84f38,0xc2694a,0xb8764a,0x9a5a40]:[0x7a5f4f,0x6a6a62,0x56616b,0x9a4f3a,0x7f8f86,0xa8583c,0x5f5650,0x8a7a62],v[6]);
 if(!/skirt|hip|mansard|gable|ridge|crow/.test(P.top))P.ry=l.y+F0+P.tall*FH+.02;P.roof=P.eave&&P.top!=='skirt'?P.tile:pick([0x8d8a84,0x6f6c66,0xa89a86,0xb0a898,0x7a7872,0xa07c68,0x9aa090,0x847e76],R());
 // the ground floor, front
 const y=l.y+F0,shop=K.biz.length>0,big=l.t==='t',above=shop&&(hill||L<4.7||N<=2&&v[7]<.45||big);P.side=kk[1]==='s'?0:kk[n-1]==='s'?1:v[8]<.5?0:1;P.stairs=shop&&above&&!big?(v[8]<.5?'left':'right'):P.side?'right':'left';const segs=P.segs=[];let A0=.3,A1=L-.3;
 // in a sharp corner nobody gets past the door: it stands far enough along
 {const[e0,e1]=C.sharp(l.c),room=L-1.35,k=Math.min(1,room/Math.max(.1,e0+e1));A0=Math.max(.3,e0*k);A1=L-Math.max(.3,e1*k)}
 const door=(t,a,w=1,o)=>{const s=Object.assign({t,a0:a,a1:a+w,y0:0,y1:2.5},o);segs.push(s);P.doors.push({a,side:0,w,to:t});gap(P,a-.35,a+w+.35);return s},win=(t,a0,a1,o)=>{segs.push(Object.assign({t,a0,a1,y0:.5,y1:2.5},o))};
 P.B=K.biz.map((k,u)=>makeB(l,P,k,u,R));
 if(shop){if(!above){if(P.side){door('home',A1-1);A1-=1.32}else{door('home',A0);A0+=1.32}}
  const nU=P.B.length,cut=nU>1?lerp(A0,A1,.42+R()*.2):A1;P.B.forEach((B,u)=>{let a0=u?cut+.18:A0,a1=nU>1&&!u?cut-.18:A1,w=a1-a0;B.a0=a0;B.a1=a1;const o={u},dw=w>5.5&&v[9]>.75?1.5:1,sl=B.sill;
   if(hill){const c=clamp(L/2-.5,a0,a1-1);if(c-a0>1)win('show',a0,c-.18,{...o,y0:sl});door('shop',c,1,o);if(a1-c-1>1)win('show',c+1.18,a1,{...o,y0:sl});return}
   const r=R();if(w<2.15){door('shop',w<1.25?a0+Math.max(0,(w-1)/2):P.side?a0:a1-1,Math.min(1,w),o);if(w>=1.95)win('show',P.side?a0+1.12:a0,P.side?a1:a1-1.12,{...o,y0:sl});return}
   const spots=w>4.6&&r<.42?'mid':r<.72===!P.side?'l':'r',dn=spots==='l'?a0:spots==='r'?a1-dw:lerp(a0,a1-dw,.35+R()*.3);const put=(b0,b1)=>{const q=b1-b0;if(q<.7)return;const k=Math.ceil(q/4.3);for(let i=0;i<k;i++)win('show',b0+q*i/k+(i?.14:0),b0+q*(i+1)/k-(i<k-1?.14:0),{...o,y0:sl})};
   if(spots!=='l')put(a0,dn-.18);door('shop',dn,dw,{...o,rec:v[9]<.4});if(spots!=='r')put(dn+dw+.18,a1)});
  }else{const W0=S.arch?2.2:1,lane=S.arch||false;let a;if(hill)a=clamp(L/2-.5,.3,L-1.3);else a=L<3.4?clamp(L/2-.5,.2,L-1.2):P.side?A1-W0:A0;if(lane&&!hill)door('lane',a,W0,{y1:2.75});else door('home',a);const car=!hill&&L>6.6&&(S.id==='dingbat'||'hflnqi'.includes(HOOD[hd])&&v[9]<.3);
   const fill=(b0,b1)=>{let q=b1-b0;if(car&&q>3&&!P.car){P.car=1;const g0=P.side?b0:b1-2.5;segs.push({t:'garage',a0:g0,a1:g0+2.5,y0:0,y1:2.3});gap(P,g0,g0+2.5);if(P.side)b0+=2.8;else b1-=2.8;q=b1-b0}const st=WIN[P.win==='strip'||P.win==='panel'||P.win==='roman'||P.win==='loft'||P.win==='french'||P.win==='bigbay'||P.win==='port'?'framed':P.win],w=Math.min(st.w,1.6),n=Math.max(0,Math.floor((q+.5)/(w+1)));for(let i=0;i<n;i++){const c=b0+q*(i+.5)/n;win('win',c-w/2,c+w/2,{y0:.95,y1:Math.min(2.55,.95+st.h)})}};
   fill(.35,a-.35);fill(a+W0+.35,L-.35)}
 segs.sort((a,b)=>a.a0-b.a0);
 // on the hill the pavement climbs past the front: windows start above it, or are left out
 if(hill)for(const s of segs)if(s.t!=='shop'&&s.t!=='home'&&s.t!=='lane'){const F=(a)=>land(lerp(l.c[0][0],l.c[1][0],a/L),lerp(l.c[0][1],l.c[1][1],a/L))-l.y;s.y0=Math.max(s.y0,Math.max(F(s.a0),F(s.a1))+.3);if(s.y1-s.y0<.7)s.t='none'}P.segs=segs.filter(s=>s.t!=='none');
 if(l.id==='b585.2'){/* a cut-off corner: the house door stands clear of it */const h=P.segs[0],w=P.segs[1],m=1.35;h.a0+=m;h.a1+=m;w.a0+=m;P.doors.find(d=>d.to==='home').a+=m}
 const main=P.doors.find(d=>d.to==='shop')||P.doors[0];P.door={a:main.a,side:0,w:main.w};
 // the sides on other streets
 P.sideSegs=[];P.gone=[];for(let i=1;i<n;i++){const s=P.sideSegs[i]=[];if(kk[i]!=='s')continue;const a=l.c[i],b=l.c[(i+1)%n],Ls=hyp(b[0]-a[0],b[1]-a[1]);if(Ls<1.5)continue;const at0=i===1,at1=i===n-1,B=P.B[at1?0:P.B.length-1],G=t=>land(lerp(a[0],b[0],t/Ls),lerp(a[1],b[1],t/Ls))-l.y,add=(t,a0,a1,o)=>{const q=Object.assign({t,a0,a1,y0:.5,y1:2.5,u:P.B.indexOf(B)},o);if(/home|back/.test(t)&&Math.abs(G((a0+a1)/2))>.25)return;const g=hd===11?Math.max(G(a0),G(a1)):0;if(hd===11){if(!/back/.test(t))q.y0=Math.max(q.y0,g+.35);if(q.y1-q.y0<.6)return}s.push(q)};
  const wins=(b0,b1,hi)=>{const q=b1-b0,k=Math.floor(q/(hi?2.6:2.2));for(let j=0;j<k;j++){const c=b0+q*(j+.5)/k,w=hi?.55:.5;if(hs(l.seed,i,j,51)<.12)continue;add('win',c-w,c+w,hi?{y0:1.5,y1:2.3}:{y0:.95,y1:2.5})}};
  let e0=.35,e1=Ls-.35;const third=Math.min(3.4,(Ls-.7)*(big?.9:.62));
  if(shop&&(at0||at1)&&!hill&&Ls>2){if(at0){add('show',e0,e0+third,{y0:B.sill});e0+=third+.4}else{add('show',e1-third,e1,{y0:B.sill});e1-=third+.4}if(e1-e0>1.8&&v[7]<.6){let K=BACKS[l.id.slice(1)+'/'+i];if(K&&(K<e0||K+1>e1))K=0;if(K!==undefined)P.gone.push({a:at0?e1-1:e0,side:i,w:1});const d=K||(at0?e1-1:e0);if(K!==0){add('back',d,d+1,{y0:0});if(Math.abs(G(d+.5))<=.25)P.doors.push({a:d,side:i,w:1,to:'back'});if(K){if(d-.4-e0>e1-d-1.4)e1=d-.4;else e0=d+1.4}else if(at0)e1-=1.4;else e0+=1.4}}wins(e0,e1,1)}
  else if(!at0&&!at1&&Ls>2.4){const K=BACKS[l.id.slice(1)+'/'+i],d=K||(v[7]<.5?e0:e1-1),gar=shop&&Ls>5&&v[4]<.4,dw=gar?2.4:1;if(K!==undefined)P.gone.push({a:v[7]<.5?e0:e1-dw,side:i,w:dw});if(K===0)wins(e0,e1,shop);else{add('back',d,d+dw,{y0:0,gar});if(Math.abs(G(d+dw/2))<=.25)P.doors.push({a:d,side:i,w:dw,to:'back'});if(K){wins(e0,d-.4,shop);wins(d+dw+.4,e1,shop)}else{if(v[7]<.5)e0+=dw+.4;else e1-=dw+.4;wins(e0,e1,shop)}}}
  else wins(e0,e1);s.sort((p,q)=>p.a0-q.a0)}
 // on the pavement
 P.out=[];const F={x:l.c[0][0],z:l.c[0][1],ux:(l.c[1][0]-l.c[0][0])/L,uz:(l.c[1][1]-l.c[0][1])/L};F.nx=-F.uz;F.nz=F.ux;const post=[];/* not beside a lamp or a tree: room to walk past */for(const[X,Z]of[...C.street(l.block).trees,...C.street(l.block).lamps.map(q=>[q[4],q[5]])]){const u=X-F.x,v=Z-F.z,a=u*F.ux+v*F.uz,d=u*F.nx+v*F.nz;if(d>-.5&&d<3.2&&a>-1&&a<L+1)post.push(a)}
 const set=(k,b0,b1,B)=>{const T=THING[k];if(!T||b1-b0<T[0]+.1)return;for(let i=0;i<4;i++){const a=lerp(b0,b1-T[0],R());if(!free(P,a,a+T[0])||post.some(x=>x>a-.6&&x<a+T[0]+.6)||[a,a+T[0]].some(x=>!C.inside(l.block.c,F.x+F.ux*x+F.nx*(T[1]+1.14),F.z+F.uz*x+F.nz*(T[1]+1.14))))continue;gap(P,a-.1,a+T[0]+.1);P.out.push({k,a0:a,a1:a+T[0],d:T[1],h:T[2],r:R(),B});return}};
 if(!hill){for(const B of P.B){for(const k of[pick(B.b.out,R()),R()<.4?pick(B.b.out,R()):'none'])set(k,B.a0-.2,B.a1+.2,B)}if(!shop){set(pick(HOMEY,R()),.15,L-.15);if(L>8)set(pick(HOMEY,R()),.15,L-.15)}}
 // what you can't walk through
 const top=l.y+P.h;P.solids=l.c.map((p,i)=>wall(p,l.c[(i+1)%n],.3,l.y0-1,top));for(const o of P.out){const m=(o.a0+o.a1)/2,d=.04+o.d/2;P.solids.push(ob(F.x+F.ux*m+F.nx*d,F.z+F.uz*m+F.nz*d,(o.a1-o.a0)/2,o.d/2,F.ux,F.uz,l.y,y+o.h,{nocam:1}))}
 if(hill){const a=P.door.a+P.door.w/2,d=.45;P.stoop=[a-.8,a+.8,.9];P.solids.push(ob(F.x+F.ux*a+F.nx*d,F.z+F.uz*a+F.nz*d,.8,.45,F.ux,F.uz,l.y0-1,y,{nocam:1}))}
 // and who is inside
 const ins=P.inside=[];if(shop){ins.push('0: '+P.B.map(B=>B.name+', '+B.b.ins).join('; next door ')+(above?'':'; street door and stairs on the '+P.stairs));P.name=P.B[0].name;if(P.B[1])P.name2=P.B[1].name;P.home=K.home}else{P.name=K.home;ins.push('0: '+(S.arch?'a way through to the yard, ':'hall and stairs on the '+P.stairs+', ')+line(l,0,R))}
 const only=S.only;for(let f=1;f<N;f++){let t;if(only==='small hotel')t=pick(['six rooms and a bath at the end','five rooms, one with a balcony','seven rooms, linen in the hall','the owner and four rooms','rooms by the month','eight small rooms'],R());else if(only==='department store')t=pick(['gloves and hats','shirts, collars, a man with a tape','linens','china and lamps','toys','coats','the tea room','carpets','offices and lost property','shoes, forty chairs'],R());else if(big&&(S.id==='bank'||P.B[0]&&P.B[0].b===OFFI||R()<.62)){for(let i=0;i<5;i++){t=pick(OFFLINE,R());if(!ins.some(s=>s.includes(t)))break}}else if((f===1||big)&&R()<(big?.5:MAIN.has(l.street)?.24:shop?.13:.03)&&!P.up){P.up=pick(UPS,R());P.upf=f;t=P.up[1]}else if(shop&&above&&f===1&&!big)t='over the shop, '+K.home+', '+pick(ROOMS,R());else t=(shop&&f===1&&!big?K.home+', ':'')+line(l,f,R);ins.push(f+': '+t)}
 if(big&&P.B[0])P.home=undefined;delete P.used;
 if(P.eave)P.low=(g,l)=>{ready(l,P);roof(g,l,P,1)};return P}
const line=(l,f,R)=>{const b=pick(BITS,R());return pick(ROOMS,R())+', '+pick(WHO,R())+(b?', '+b:'')};
function makeB(l,P,k,u,R){const b=k.b,show=b.show,lit=R()<(l.hood===14?.85:MAIN.has(l.street)?.74:.6),c1=pick(BOARD,R()),light=((c1>>16&255)*.3+(c1>>8&255)*.59+(c1&255)*.11)>135,neon=R()<(l.hood===14?.5:/bar|stools|menu|cabinets|posters/.test(show)?.3:.07);
 const B={b,name:k.name,sign:k.sign,u,lit,seed:u*977+b.id,cool:COOLISH.has(show)&&R()<.7,inner:pick(INNER,R()),c1,light,ink:light?pick([0x2b2a31,0x7a2f38,0x2f4a5a],R()):pick([0xf6ecd0,0xf0d890,0xffffff],R()),frame:pick([CREAM,0x3a4a46,0x5a3f34,c1,0xb8bcbc,0x2f4a5a,c1],R()),bars:R()*3|0,top:R()<.45,sill:pick([.45,.55,.3,.7,.5],R()),neon:neon?pick(NEONS,R()):0,glow:lit||R()<.25,awn:R()<(/crates|loaves|roast|slab|flowers|tables|cakes|jars|menu|cones/.test(show)?.52:.22),stripe:R()<.55,sym:b.sym&&R()<.62?b.sym:'',front:R()<.42?pick([c1,0x3f5a52,0x7a4a38,0x2f4a5a,0xc9b48f,0x8a5a48,0x5a6a5a,0xe6dcc6],R()):0,tile:R()<.4,riser:pick([mix(c1,.8),0x4a5a55,0xb5533f,0xe6dcc6,0x3f6f8a,0x6a5a4a,0x8fa9a0],R())};
 if(/garage/.test(show))B.sill=0;if(P.S.id==='bank'){B.awn=0;B.front=0;B.neon=0;B.sym=''}if(P.S.id==='store'){B.awn=1;B.stripe=0;B.front=0;B.sill=.45}if(b===OFFI||b===CLUB){B.awn=0;B.neon=0}
 B.style=B.neon?'neon':B.awn?'awn':pick(P.mat==='brick'||P.mat==='stone'?['band','band','letters','wood']:['band','wall','wall','band','wood'],R());if(P.win==='french'&&B.awn&&P.S.id!=='store')B.style='awnt';return B}
/* ==================== THE GROUND FLOOR ==================== */
// remember which pieces are the leaf of a door, so that it can be taken away when the door opens. deep: how far back it hangs
const leaf=(q,s,m0,deep)=>{s.deep=deep;if(Array.isArray(q.g.marks))q.g.marks.push({l:q.l,i:q.i,a0:s.a0,a1:s.a1,t:s.t,m0,m1:q.g.q.length})};
const box=(q,a0,a1,y0,y1,d0,d1,c,o)=>q.g.box(q.F,a0,a1,y0,y1,d0,d1,c,o),rect=(q,a0,a1,y0,y1,d,c,o)=>q.g.rect(q.F,a0,a1,y0,y1,d,c,o);
function homeDoor(q,s){const{g,F,P,l,y}=q,a0=s.a0,a1=s.a1,m=(a0+a1)/2,c=s.t==='back'?mix(P.doorc,.8):P.doorc,sty=s.t==='back'?9:hs(l.seed,q.i,61)*7|0,litT=hs(l.seed,q.i,62)<.45;
 if(s.gar){rollDoor(q,s);return}if(s.t==='back'&&q.near){for(const[b0,b1,z]of[[a0-.1,a0,2.35],[a1,a1+.1,2.35]])rect(q,b0,b1,y,y+z,.02,P.trim);rect(q,a0,a1,y+2.2,y+2.35,.02,P.trim);const m0=g.q.length;rect(q,a0,a1,y,y+2.2,.034,c);rect(q,a0+.15,a1-.15,y+1.2,y+2,.048,0x6d8794,litT?{g:0xffd9a0,gk:.5}:null);rect(q,a1-.2,a1-.1,y+.95,y+1.05,.05,0xe6c65a);leaf(q,s,m0,0);return}if(!q.near){rect(q,a0,a1,y,y+2.2,.03,c);if(sty===1||sty===3)box(q,a0-.2,a1+.2,y+2.6,y+2.75,0,.6,P.trim,{f:'ftb'});return}
 const D=s.t==='lane'?.5:.3;reveal(g,F,a0,a1,y,y+s.y1,D,P.rev,0);const m0=g.q.length;rect(q,a0,a1,y,y+2.2,-D,c);
 if(s.t==='lane'){for(let i=2;i<6;i+=2)rect(q,lerp(a0,a1,i/6)-.015,lerp(a0,a1,i/6)+.015,y,y+2.2,-D+.012,mix(c,.7));rect(q,m-.45,m+.45,y+.1,y+2,-D+.014,mix(c,.88));bow(g,F,a0,a1,y+2.2,y+2.2,.55,-D+.01,mix(c,.8),null,2);bow(g,F,a0-.2,a1+.2,y+2.75,y+2.75,.3,.03,P.trim,null,2)}
 else{const k=hs(l.seed,q.i,63);if(k<.35){rect(q,a0+.14,a1-.14,y+1.1,y+2.04,-D+.012,0x7b939c,litT?{g:0xffd9a0,gk:.5}:null);rect(q,a0+.14,a1-.14,y+.2,y+.9,-D+.012,mix(c,.84))}else if(k<.8){for(const[h0,h1]of[[.2,.95],[1.1,2.02]])rect(q,a0+.14,a1-.14,y+h0,y+h1,-D+.012,mix(c,.84))}else for(const i of[1.4,3.6])rect(q,a0+i*.2-.012,a0+i*.2+.012,y+.05,y+2.15,-D+.012,mix(c,.75));
  rect(q,a0,a1,y+2.28,y+s.y1,-D+.005,0x5f7a88,litT?{g:0xffd9a0,gk:.75}:null)}
 box(q,s.t==='lane'?m+.1:P.side?a0+.1:a1-.16,s.t==='lane'?m+.16:P.side?a0+.16:a1-.1,y+1,y+1.08,-D,-D+.06,0xe6c65a,{f:'f'});leaf(q,s,m0,D);
 const y1=y+s.y1;if(sty===0||sty===5){rect(q,a0-.16,a0,y,y1+.14,.02,P.trim);rect(q,a1,a1+.16,y,y1+.14,.02,P.trim);rect(q,a0,a1,y1,y1+.14,.02,P.trim)}else if(sty===1){box(q,a0-.25,a1+.25,y1+.1,y1+.24,0,.75,P.trim,{f:'flrtb',s:1});for(const a of[a0-.18,a1+.1])g.quad(F,[a,y1-.35,.02],[a+.08,y1-.35,.02],[a+.08,y1+.1,.6],[a,y1+.1,.6],mix(P.trim,.85))}else if(sty===2){for(const a of[a0-.22,a1+.02])box(q,a,a+.2,y,y1+.1,0,.14,P.trim,{f:'flr'});box(q,a0-.3,a1+.3,y1+.1,y1+.24,0,.24,P.trim,{f:'flrtb'});g.quad(F,[a0-.3,y1+.24,.12],[a1+.3,y1+.24,.12],[m,y1+.62,.12],[m,y1+.62,.12],P.trim)}
 else if(sty===3){const c2=P.accent;g.quad(F,[a0-.2,y1+.05,.8],[a1+.2,y1+.05,.8],[a1+.2,y1+.45,.02],[a0-.2,y1+.45,.02],c2,{s:1});box(q,a0-.2,a1+.2,y1-.1,y1+.05,.78,.8,mix(c2,.85),{f:'f'})}else if(sty===4)bow(g,F,a0-.14,a1+.14,y1,y1,.4,.02,P.trim,null,2);
 if(s.t!=='back'){box(q,a0-.12,a1+.12,l.y0-.1,y+.02,0,.26,0xb8ad9c,{f:'ft'});if(l.no&&hs(l.seed,64)<.6)g.text(F,P.side?a0-.3:a1+.3,y+1.75,.03,.035,''+l.no,q.dark?CREAM:0x2f3f4a,{g:null});if(hs(l.seed,65)<.4)box(q,m-.09,m+.09,y1-.2,y1-.03,-.12,.1,0xf6ecd0,{f:'flrb',g:0xffe2a8,gk:1});
  if(q.i===0&&P.N>2&&hs(l.seed,66)<.5&&!P.hill){const a=P.side?a0-.42:a1+.28;rect(q,a,a+.14,y+1.2,y+1.45,.025,0x9a8a5a)}}}
function rollDoor(q,s){const{g,F,P,y,l}=q,c=pick([P.accent,mix(P.wall,1.12),0x8fa0a0,P.doorc,0xd9d2c4],hs(l.seed,q.i,67)),yb=q.i?y:y-.05;if(!q.near){rect(q,s.a0,s.a1,yb,y+s.y1,.03,c);return}reveal(g,F,s.a0,s.a1,yb,y+s.y1,.22,P.rev,0);const m0=g.q.length;rect(q,s.a0,s.a1,yb,y+s.y1,-.22,c);for(let i=1;i<5;i++)rect(q,s.a0,s.a1,y+i*.45,y+i*.45+.035,-.208,mix(c,.78));rect(q,(s.a0+s.a1)/2-.15,(s.a0+s.a1)/2+.15,y+.25,y+.32,-.2,0x4a4a48);leaf(q,s,m0,.22);s.roll=1}
function shopDoor(q,s,B){const{g,F,P,y}=q,D=s.rec?.48:.2,lit=B.lit,c=B.frame;if(!q.near){rect(q,s.a0,s.a1,y,y+2.2,.03,B.front||c);rect(q,s.a0+.12,s.a1-.12,y+.8,y+2.45,.045,0x6d8794,lit?{g:0xffd9a0,gk:.62}:null);return}
 reveal(g,F,s.a0,s.a1,y,y+2.5,D,B.front||P.rev,0);const m0=g.q.length,two=s.a1-s.a0>1.2,m=(s.a0+s.a1)/2;rect(q,s.a0,s.a1,y,y+2.5,-D,c);for(const[a0,a1]of two?[[s.a0,m],[m,s.a1]]:[[s.a0,s.a1]]){rect(q,a0+.12,a1-.12,y+(B.bars?.75:.3),y+2.08,-D+.012,lit?B.inner:0x5f7a88,lit?{g:0xffdca8,gk:.55}:null)}rect(q,s.a0+.08,s.a1-.08,y+2.22,y+2.46,-D+.012,0x7b939c,lit?{g:0xffdca8,gk:.6}:null);
 rect(q,s.a1-.26,s.a1-.2,y+.95,y+1.3,-D+.03,0xe6c65a);const r=hs(B.seed,q.l.seed,71);if(r<.6)rect(q,s.a0+.32,s.a0+.68,y+1.4,y+1.62,-D+.03,lit?0xf6efda:0xc9503f);leaf(q,s,m0,D);rect(q,s.a0+.05,s.a1-.05,y+.004,y+.02,-.1,0x5f4a40)}
// the sign over a shop: painted board, letters on the wall, awning, a light, something hanging
function shopSign(q,B,a0,a1){const{g,F,y,P}=q,w=a1-a0,m=(a0+a1)/2,tw=g.textW(1,B.sign),near=q.near,st=B.style,gl=B.glow,o=gl&&(!B.light||B.neon)?{g:B.neon||0xffe2a8,gk:B.neon?1.15:.75}:{g:null},lb=gl&&B.light&&!B.neon?{g:tint(B.c1,0xffd9a0,.4),gk:.42}:null; // a light board is lit itself, a dark one has lit letters
 const low=/gallery|porches/.test(P.S.up.join())||P.over;let y0=y+2.6,y1=y+3.06;const aw=st==='awn'||st==='awnt';if(aw&&!low&&st==='awn'){y0=y+3.02;y1=y+3.44}
 const dot=clamp((w-.4)/tw,.03,(y1-y0-.14)/5),txt=(yy,d,c,s=dot)=>{if(near&&!B.mute)g.text(F,m,yy,d,s,B.sign,c,o);else rect(q,m-tw*s/2,m+tw*s/2,yy+s,yy+s*4,d+.01,tint(c,B.c1,.35),o.g?{g:o.g,gk:.45}:null)};
 if(aw){if(near&&W.AWN)W.AWN(F,a0,a1,y+2.98,low?.7:.95);const c=B.c1===B.ink?0x3f6f6a:B.c1,c2=B.light?mix(c,.8):0xf1e6cb,d=low?.7:.95,h0=y+2.44,h1=y+2.68,h2=y+(low?2.94:2.98),n=near&&B.stripe?Math.min(7,Math.max(3,w/.7|0)):1;for(let i=0;i<n;i++){const b0=lerp(a0,a1,i/n),b1=lerp(a0,a1,(i+1)/n);g.quad(F,[b0,h1,d],[b1,h1,d],[b1,h2,.03],[b0,h2,.03],i%2?c2:c,near?{s:1}:null);if(st==='awn'&&!low)rect(q,b0,b1,h0,h1,d,mix(i%2?c2:c,.9),gl?{g:i%2?c2:c,gk:.12}:null)}if(st!=='awn'||low)rect(q,a0,a1,h0,h1,d,mix(B.c1,.95),lb);if(near)for(const a of[a0,a1])g.quad(F,...(a===a0?[[a,h1,0],[a,h1,d],[a,h2,.03],[a,h2,.03]]:[[a,h1,d],[a,h1,0],[a,h2,.03],[a,h2,.03]]),mix(c,.8));
  if(st==='awnt'||low){const s=Math.min(.036,(w-.3)/tw);if(near&&!B.mute)g.text(F,m,h0+.03,d+.012,s,B.sign,B.ink,o);if(near)return void hangSign(q,B,a0,a1);return}}
 if(st==='letters'){const lt=lumi(B.front||P.ground)>128;if(lt)Object.assign(o,{g:null});txt(y0+.06,.05,lt?0x3a3034:CREAM)}else if(st==='wall'){rect(q,a0,a1,y0,y1,near?.018:.04,B.c1,lb);txt(y0+(y1-y0-dot*5)/2,near?.032:.05,B.ink)}
 else if(st==='neon'){box(q,m-tw*dot/2-.22,m+tw*dot/2+.22,y0,y1,0,.12,0x2b2a34,{f:near?'flrb':'ft'});txt(y0+(y1-y0-dot*5)/2,.135,tint(B.neon,0xffffff,.25));if(near){const b=[m-tw*dot/2-.17,m+tw*dot/2+.17],oo={g:B.neon,gk:gl?1:.05};rect(q,b[0],b[1],y0+.02,y0+.05,.132,B.neon,oo);rect(q,b[0],b[1],y1-.05,y1-.02,.132,B.neon,oo)}}
 else{box(q,a0-(aw?0:.06),a1+(aw?0:.06),y0,y1,0,st==='wood'?.16:.09,B.c1,{f:near?'flrb':'ft',...lb});if(st==='wood'&&near){box(q,a0-.1,a1+.1,y1,y1+.09,0,.24,mix(B.c1,.85),{f:'flrt'});for(const a of[a0-.1,a1-.06])box(q,a,a+.16,y0-.12,y1,.02,.2,mix(B.c1,.85),{f:'flr'})}txt(y0+(y1-y0-dot*5)/2,st==='wood'?.175:.105,B.ink)}
 hangSign(q,B,a0,a1)}
function hangSign(q,B,a0,a1){const{g,F,y,P}=q;if(!B.sym||P.over||/gallery|porches|bay/.test(P.S.up.join())||P.win==='bigbay')return;const a=hs(B.seed,72)<.5?a0+.1:a1-.1,h0=y+(B.awn?3.5:3.14),h1=h0+.66;if(!q.near){box(q,a-.03,a+.03,h0,h1,.14,.86,B.c1,{f:'flr'});return}box(q,a-.02,a+.02,h1+.02,h1+.06,0,.9,IRON,{f:'lr'});const o=B.glow&&!B.light?{g:0xffe2a8,gk:.7}:{g:null};box(q,a-.035,a+.035,h0,h1,.14,.86,B.c1,{f:'flr',...(B.glow&&B.light?{g:tint(B.c1,0xffd9a0,.4),gk:.42}:null)});for(const X of across(g,{...F,x:F.x+F.ux*(a),z:F.z+F.uz*(a)},0,.14,.86)){const Y={...X,x:X.x+X.nx*.035,z:X.z+X.nz*.035};sym(g,Y,.36,h0+.05,.08,B.sym,B.ink,o)}}
function ground(q){q.hi=0;const{g,F,L,P,l,y,i,near}=q,segs=i?P.sideSegs[i]||[]:P.segs,yb=l.y0-.3,yt=y+FH,sty=WIN[/strip|panel|roman|loft|bigbay|port/.test(P.win)?'framed':P.win]||WIN.framed,wh=s=>s.t==='win'&&!sty.hole;
 const Z=[];if(i===0&&P.B.length){let a=0;for(const B of P.B){const z0=B.a0-.18,z1=B.a1+.18;if(B.front&&near){if(z0>a+.02)Z.push([a,z0,P.ground]);Z.push([Math.max(0,z0),Math.min(L,z1),B.front,B]);a=z1}}if(a<L-.02)Z.push([a,L,P.ground])}else Z.push([0,L,P.ground]);
 for(const[a0,a1,c,B]of Z){const H=near?segs.filter(s=>!wh(s)&&(s.t!=='back'||s.gar)&&s.a0>=a0-.01&&s.a1<=a1+.01).map(s=>[s.a0,s.a1,s.t==='home'||s.t==='shop'||s.t==='garage'||s.gar||s.t==='lane'?y:y+s.y0,y+s.y1]):[];strip(g,F,a0,a1,yb,yt,H,c,{k0:.84,k1:1});if(B){rect(q,a0+.05,a1-.05,y+2.52,y+2.6,.03,mix(c,1.15));if(a0>.05)rect(q,a0,a0+.12,y,y+2.6,.03,mix(c,.85));rect(q,a1-.12,a1,y,y+2.6,.03,mix(c,.85))}}
 for(let k=0;k<segs.length;k++){const s=segs[k],B=P.B[s.u];if(s.t==='show'){if(near&&!B.front&&s.y0>.35)rect(q,s.a0-.05,s.a1+.05,y,y+s.y0,.018,B.riser);showcase(q,B,s.a0,s.a1,y+s.y0,y+s.y1,k)}else if(s.t==='shop')shopDoor(q,s,B);else if(s.t==='garage')rollDoor(q,s);else if(s.t==='win'){if(s.y1-s.y0>1.2||sty.hole)(s.y1-s.y0>1.2?sty:WIN.deep).draw(q,s.a0,s.a1,y+s.y0,y+s.y1,0,k+1);else pane(q,s.a0,s.a1,y+s.y0,y+s.y1,.03,0,k+1,2);if(near&&i===0&&P.grille)for(let u=1;u<6;u++)rect(q,lerp(s.a0,s.a1,u/6)-.012,lerp(s.a0,s.a1,u/6)+.012,y+s.y0,y+s.y1,.1,IRON)}else homeDoor(q,s)}
 // bottom of the wall
 if(near&&P.dado){const c=P.dado;let a=0;for(const s of[...segs.filter(s=>s.y0<.6),{a0:L,a1:L}]){if(s.a0>a+.05)rect(q,a,s.a0,yb,y+P.dadoh,.02,c);a=s.a1}}
 if(near&&P.band===1)box(q,-q.e0*.07,L+q.e1*.07,yt-.12,yt+.05,0,.07,P.trim,{f:'ft'});else if(P.band===1)rect(q,0,L,yt-.12,yt+.05,.03,P.trim);
 if(i===0)for(const B of P.B){if(P.S.id==='bank'||B.b===OFFI||B.b===CLUB){plate(q,B)}else shopSign(q,B,B.a0,B.a1)}else if(P.B.length&&segs.some(s=>s.t==='show')){const s=segs.find(s=>s.t==='show'),B=P.B[s.u],K=Object.assign({},B,{sym:'',mute:B.sign.length>7,style:B.style==='awn'||B.style==='awnt'?B.style:B.style==='neon'?'wall':B.style});shopSign(q,K,s.a0,s.a1)}}
// a quiet name cut over the door
function plate(q,B){const{g,F,y,P}=q,d=P.segs.find(s=>s.t==='shop')||{a0:0,a1:q.L},w=Math.min(q.L-.6,Math.max(2,g.textW(.07,B.sign)+.4)),m=clamp((d.a0+d.a1)/2,w/2+.2,q.L-w/2-.2);if(!q.near){rect(q,m-w/2,m+w/2,y+2.62,y+3.02,.045,P.trim);return}box(q,m-w/2,m+w/2,y+2.62,y+3.04,0,.08,P.trim,{f:'flrtb'});g.text(F,m,y+2.68,.095,Math.min(.06,(w-.2)/g.textW(1,B.sign)),B.sign,0x3a3034,{g:B.glow?0xffe2a8:null,gk:.5})}
/* ==================== THE FLOORS ABOVE ==================== */
const bays=(L,st,k=1)=>{if(L<1.05)return[];const w=Math.min(st.w,L-.5);if(L<1.6)return[[L/2,Math.min(.55,w)]];const m=L<2.6?0:.3,n=Math.max(1,Math.floor((L-2*m+.35)/(st.sp*k))),o=[];for(let i=0;i<n;i++)o.push([m+(L-2*m)*(i+.5)/n,w]);return o};
function upper(q){const{g,F,L,P,l,y,i,near}=q,y0=y+FH,Y=q.Y,N=P.tall,S=P.S,V=P.win;q.X=[];
 if(L<1.05||V==='strip'&&L<2||V==='panel'&&L<2){rect(q,0,L,y0,Y,0,P.wall);return}
 const buried=(f,a,s)=>l.hood===11&&land(F.x+F.ux*a,F.z+F.uz*a)+F0>y+f*FH+s-.25;
 if(V==='strip'){const m=.3,H0=.95,H1=2.4,c2=P.band2;let yy=y0;for(let f=1;f<N;f++){const a=y+f*FH+H0,b=y+f*FH+H1;rect(q,0,L,yy,a,0,c2&&f>1&&f%2?c2:P.wall);const n=Math.max(1,Math.round((L-2*m)/(l.t==='t'?2:1.5)));const dd=near&&f<3?-.14:.03;if(dd<0){rect(q,0,m,a,b,0,P.wall);rect(q,L-m,L,a,b,0,P.wall);g.quad(F,[m,b,-.14],[L-m,b,-.14],[L-m,b,0],[m,b,0],P.rev);g.quad(F,[m,a,0],[L-m,a,0],[L-m,a,-.14],[m,a,-.14],P.trim)}else rect(q,0,L,a,b,0,P.wall);q.hi=f<3?0:2;const st=near?1:Math.max(1,Math.ceil(n/3));for(let k=0;k<n;k+=st)if(!buried(f,L/2,H0))pane(q,lerp(m,L-m,k/n),lerp(m,L-m,Math.min(n,k+st)/n)-(near?.05:0),a,b,dd,f,k,0);if(near)rect(q,m,L-m,a,b,dd-.012,P.sash);yy=b}rect(q,0,L,yy,Y,0,P.wall);if(near&&P.v[3]<.6)for(let f=1;f<=N;f++)if(y+f*FH<Y-.1)box(q,0,L,y+f*FH-.06,y+f*FH+.1,0,.12,P.trim,{f:'fb'});return}
 if(V==='panel'){rect(q,0,L,y0,Y,0,P.wall);const n=Math.max(1,Math.round((L-.3)/(l.t==='t'?2.2:1.75))),w=(L-.3)/n;for(let f=1;f<N;f++){const z=y+f*FH;q.hi=f<3?0:2;if(!near||f>3)rect(q,.15,L-.15,z+.12,z+.88,near?.02:.03,f%2?P.accent:P.accent2);for(let k=0;k<n;k++){const a=.15+w*k+.12,b=a+w-.24;if(near&&f<4)rect(q,a,b,z+.12,z+.88,.02,(k+f*2)%5===hs(l.seed,f)*5|0?P.accent2:P.accent);if(!buried(f,(a+b)/2,.95)){pane(q,a,b,z+.95,z+2.75,near?.025:.03,f,k,hs(l.seed,f,k,81)<.5?2:0);if(near&&hs(l.seed,f,k,82)<.12)box(q,a+.2,a+.75,z+.98,z+1.36,0,.32,0xc9cdc8,{f:'flrt'})}}}if(near)for(let k=0;k<=n;k++){const a=.15+w*k;box(q,Math.max(0,a-.07),Math.min(L,a+.07),y0,y+N*FH,0,.13,P.trim2,{f:'flr'})}return}
 if(V==='roman'){const n=Math.max(1,Math.round((L-.4)/3)),w=(L-.4)/n;rect(q,0,L,y0,Y,0,P.wall);const top=N>3?N-1:N;for(let k=0;k<n;k++){const a=.2+w*k+.35,b=a+w-.7,r=Math.min((b-a)/2,1.1),yt=y+top*FH-.45-r;if(near)bow(g,F,a-.16,b+.16,y0+.35,yt,r+.16,.02,P.trim,null,3);for(let f=1;f<top;f++){const z0=y+f*FH+.45,z1=f===top-1?yt:y+(f+1)*FH-.05;pane(q,a,b,z0,z1,near?.035:.03,f,k,near?6:0);if(near&&f<top-1)rect(q,a,b,z1,z1+.5,.036,P.accent)}const G=glass(q,top-1,k+50);bow(g,F,a,b,yt,yt,r,near?.035:.03,G.c,G.o,near?3:2);if(near){rect(q,a,b,yt-.04,yt+.04,.06,P.sash)}}
  if(top<N){const st=WIN.slim,xs=bays(L,st);for(const[x,w]of xs){const z=y+(N-1)*FH;if(near)rect(q,x-w/2-.08,x+w/2+.08,z+.62,z+2.3,.02,P.trim);pane(q,x-w/2,x+w/2,z+.7,z+2.2,near?.034:.03,N-1,x*3|0,1)}}return}
 if(V==='bigbay'){const a=.45,b=L-.45,d=.7;rect(q,0,L,y0,Y,0,P.wall);const y2=y+N*FH-.35;bayBox(q,a,b,d,y0-.05,y2,N,Math.max(2,Math.round((L-1.6)/1.1)));return}
 const V1=V==='port'?'framed':V,st=WIN[V1],xs=bays(L,st,l.t==='t'?1.22:i?1.2:1),j=P.S.up.includes('crooked'),skipMid=P.S.up.includes('doors')&&i===0&&L>4;q.X=xs;
 const bayS=S.up.includes('bay')&&i===0&&L>3.6;if(bayS){rect(q,0,L,y0,Y,0,P.wall);const n=Math.max(1,Math.floor((L-.4)/3.7)),w=Math.min(2.3,L/n-.9),y2=y+N*FH-(P.v[4]<.5?.3:-.05);for(let k=0;k<n;k++){const m=L*(k+.5)/n;bayBox(q,m-w/2,m+w/2,.68,y0-.12,y2,N,0,k)}for(let k=0;k<=n;k++){const m=k===0?L/n/2-w/2:L/n*k,x=k===0?m/2:k===n?L-(L/n-w)/4:m,room=k===0||k===n?(L/n-w)/2:L/n-w;if(room>.95)for(let f=1;f<N;f++){const z=y+f*FH;if(near)rect(q,x-.36,x+.36,z+.72,z+2.42,.02,P.trim);pane(q,x-.27,x+.27,z+.8,z+2.32,.034,f,k+60,1)}}return}
 let yy=y0;const wins=[];for(let f=1;f<N;f++){const z=y+f*FH,top=f===N-1,logg=top&&S.up.includes('loggia')&&i===0;const H=[];if(logg){loggia(q,z,yy,Y);yy=null;break}
  xs.forEach(([x,w],k)=>{if(buried(f,x,st.s))return;const mid=skipMid&&(xs.length%2?k===xs.length>>1:0);if(mid)return;const dy=j?(hs(l.seed,f,k,41)-.5)*.34:0,dx=j&&xs.length>1?(hs(l.seed,f,k,42)-.5)*.3:0;if(j&&xs.length>1&&hs(l.seed,f,k,43)<.13)return;const h=st.h*(P.short&&top?.72:1);const a0=x+dx-w/2,a1=x+dx+w/2;H.push([a0,a1,z+st.s+dy,z+st.s+dy+h,k])});
  q.hi=!near?0:f<2?(i?P.big?2:1:P.big===2?1:0):f<3&&!i&&!P.big?1:2;q.hole=st.hole;if(near&&st.hole&&!q.hi){const e=f===N-1?Y:z+FH;strip(g,F,0,L,yy,e,H,P.wall);yy=e}for(const h of H)(V==='port'&&top&&(h[4]+f)%2===0?WIN.port:st).draw(q,h[0],h[1],h[2],h[3],f,h[4])}
 if(yy!==null&&yy<Y)rect(q,0,L,yy,Y,0,P.wall);if(skipMid)lofty(q)}
// a window that stands out from the wall, floor over floor: straight front, slanting sides
function bayBox(q,a0,a1,d,y0,y1,N,panes,key=0){const{g,F,P,y,near}=q,s=Math.min(.5,(a1-a0)*.22),c=P.bayc||P.wall,f0=a0+s,f1=a1-s,D=.05;g.quad(F,[a0,y0,D-D],[f0,y0,d],[f0,y1,d],[a0,y1,0],c,{k0:.92});g.rect(F,f0,f1,y0,y1,d,c);g.quad(F,[f1,y0,d],[a1,y0,0],[a1,y1,0],[f1,y1,d],c,{k0:.92});g.quad(F,[a0,y1,0],[f0,y1,d],[f1,y1,d],[a1,y1,0],P.trim,near?{s:1}:null);if(near)g.quad(F,[a1,y0,0],[f1,y0,d],[f0,y0,d],[a0,y0,0],mix(c,.7));
 const sl=(u0,u1,e0,e1,z0,z1,col,o,lift)=>g.quad(F,[lerp(a0,f0,u0)-lift,z0,lerp(0,d,u0)+lift*.6],[lerp(a0,f0,u1)-lift,z0,lerp(0,d,u1)+lift*.6],[lerp(a0,f0,u1)-lift,z1,lerp(0,d,u1)+lift*.6],[lerp(a0,f0,u0)-lift,z1,lerp(0,d,u0)+lift*.6],col,o),sr=(u0,u1,z0,z1,col,o,lift)=>g.quad(F,[lerp(a1,f1,u1)+lift,z0,lerp(0,d,u1)+lift*.6],[lerp(a1,f1,u0)+lift,z0,lerp(0,d,u0)+lift*.6],[lerp(a1,f1,u0)+lift,z1,lerp(0,d,u0)+lift*.6],[lerp(a1,f1,u1)+lift,z1,lerp(0,d,u1)+lift*.6],col,o);
 for(let f=1;f<N;f++){const z=y+f*FH,z0=z+.75,z1=z+2.4,n=panes||(f1-f0>1.5?2:1),k=key*7;if(near&&P.trim!==c){rect(q,f0+.02,f1-.02,z0-.12,z1+.12,d+.012,P.trim)}for(let i=0;i<n;i++){const u=lerp(f0+.08,f1-.08,i/n),w=lerp(f0+.08,f1-.08,(i+1)/n);pane(q,u+.03,w-.03,z0,z1,d+(near?.026:.03),f,k+i,1)}const A=glass(q,f,k+5),B=glass(q,f,k+6),lf=near?.02:.03;sl(.16,.88,0,0,z0,z1,A.c,A.o,lf);sr(.16,.88,z0,z1,B.c,B.o,lf);if(near&&f>1){rect(q,f0,f1,z-.02,z+.12,d+.015,P.accent)}}}
// the top floor open to the air, with posts
function loggia(q,z,yy,Y){const{g,F,L,P,near}=q;rect(q,0,L,yy,z+.95,0,P.wall);rect(q,0,L,z+2.5,Y,0,P.wall);if(near){g.quad(F,[0,z+2.5,-.5],[L,z+2.5,-.5],[L,z+2.5,0],[0,z+2.5,0],WOOD);rect(q,0,L,z+.95,z+2.5,-.5,mix(P.wall,.72));box(q,0,L,z+.9,z+1,-.08,.08,WOOD,{f:'ft'})}else rect(q,0,L,z+.95,z+2.5,0,mix(P.wall,.6));const n=Math.max(2,Math.round(L/1.9));for(let i=0;i<=n;i++){const a=clamp(L*i/n,.08,L-.08);if(near)box(q,a-.08,a+.08,z+.95,z+2.5,-.1,.04,WOOD,{f:'flr'});else rect(q,a-.08,a+.08,z+.95,z+2.5,.03,WOOD)}const k=P.v[6]*n|0;pane(q,L*k/n+.3,L*k/n+1.15,z+.95,z+2.35,near?-.485:.03,9,k,2);if(near){const b=L*((k+1)%n)/n+.2;for(let i=0;i<3;i++)rect(q,b+i*.4,b+i*.4+.3,z+1.35,z+2.15,-.2-i*.02,pick(CURT,hs(q.l.seed,i,44)));rect(q,b,b+1.3,z+2.14,z+2.17,-.19,0xe6dcc6)}}
// loading doors one over the other, and the beam with the hook
function lofty(q){const{L,P,y,near,g,F}=q,m=L/2,c=P.accent;for(let f=1;f<P.tall;f++){const z=y+f*FH+.1;if(near){rect(q,m-.8,m+.8,z,z+2.35,.02,P.trim);rect(q,m-.68,m+.68,z+.05,z+2.23,.035,c);rect(q,m-.02,m+.02,z+.05,z+2.23,.05,mix(c,.7));for(const u of[.4,1.7])rect(q,m-.62,m+.62,z+u,z+u+.09,.048,mix(c,.75))}else rect(q,m-.7,m+.7,z,z+2.3,.03,c)}const h=q.Y+(P.rise?P.rise*.32:-.5);box(q,m-.09,m+.09,h,h+.2,0,1.05,0x5a4030,{f:near?'flrtb':'fl'});if(near){box(q,m-.015,m+.015,h-1.1,h,.9,.93,0x4a4a48,{f:'flr'});box(q,m-.08,m+.08,h-1.25,h-1.1,.84,.99,IRON,{f:'flrb'})}}
/* ==================== WHAT IS ADDED TO A FRONT ==================== */
const NICE=['THE PALOMA','STARLITE','MOONGATE','THE CABANA','SUN COURT','THE ORCHID','FERN VILLA','BLUE HAVEN','THE TIARE','WAVERLY','THE DOVER','LAS PLUMAS','THE LOTUS','PARADISE','THE MARLIN','SEA FAN','ALOHA ARMS','THE ROSITA'];
const rail=(q,a0,a1,z,d,c=IRON,n=.42)=>{if(!q.near){rect(q,a0,a1,z+.9,z+1,d,c);return}box(q,a0,a1,z+.94,z+1,d-.05,d,c,{f:'ft'});rect(q,a0,a1,z+.08,z+.12,d,c);const k=Math.min(q.hi?5:8,Math.max(2,Math.round((a1-a0)/n)));for(let i=0;i<=k;i++){const a=lerp(a0+.02,a1-.02,i/k);rect(q,a-.018,a+.018,z,z+.95,d-.01,c)}};
const lift=q=>q.i===0&&q.P.B.some(B=>B.style==='awn')?.55:0; // room for a sign that sits above its awning
const UP={
 bands(q){const{P,L,y}=q;for(let f=2;f<P.tall;f++){const z=y+f*FH+.02;if(q.near)box(q,-q.e0*.06,L+q.e1*.06,z,z+.14,0,.06,P.trim,{f:'ft'});else if(f===2)rect(q,0,L,z,z+.14,.03,P.trim)}if(q.near&&P.mat==='brick')for(let i=0;i<3;i++){const a=hs(q.l.seed,i,91)*(L-.7),z=y+FH+.2+hs(q.l.seed,i,92)*(P.tall-1.4)*FH;rect(q,a,a+.35+.3*hs(q.l.seed,i,93),z,z+.12,.008,mix(P.wall,i%2?.86:1.14))}},
 quoins(q){if(!q.near)return;const{P,L,y}=q,z1=y+P.tall*FH-.3;if(L<2.4)return;for(let z=y+FH+.15,i=0;z<z1&&i<10;z+=.98,i++){const w=i%2?.28:.44;rect(q,0,w,z,Math.min(z1,z+.62),.014,P.trim);rect(q,L-w,L,z,Math.min(z1,z+.62),.014,P.trim)}},
 boards(q){if(!q.near||P0(q))return;const{P,L,y}=q,c=mix(P.wall,.9),n=(P.tall-1)*3;if(q.X.length&&WIN[P.win].hole||P.big===2)return;for(let i=0;i<n;i++){const z=y+FH+.35+i*FH/3;rect(q,0,L,z,z+.035,.009,c)}rect(q,0,.13,y+FH,y+P.tall*FH,.02,P.trim);rect(q,L-.13,L,y+FH,y+P.tall*FH,.02,P.trim)},
 // the iron stairs down the front
 escape(q){if(q.i||q.L<4.6)return;const{g,F,P,L,y,near,X}=q;if(X.length<2)return;const s=X.length>3?1:0,a0=Math.max(.1,X[s][0]-.75),a1=Math.min(L-.1,X[s+1][0]+.75),d=.92,c=P.v[4]<.7?IRON:mix(P.accent,.7);for(let f=1;f<P.tall;f++){const z=y+f*FH+.42;if(!near){rect(q,a0,a1,z-.06,z+.03,d,c);rect(q,a0,a1,z+.85,z+.92,d,c);continue}box(q,a0,a1,z-.05,z,.02,d,c,{f:'flrtb',s:1});rail(q,a0,a1,z,d,c,.7);for(const a of[a0,a1-.03])box(q,a,a+.03,z+.88,z+.94,.02,d,c,{f:'lrt'});if(f<P.tall-1){const w=a1-a0,u=f%2?[a0+.3,a1-.5]:[a1-.3,a0+.5],e=.34;for(const dd of[e+.42]){g.quad(F,[u[0]-.09,z,dd],[u[0]+.09,z,dd],[u[1]+.09,z+FH-.05,dd],[u[1]-.09,z+FH-.05,dd],c)}for(let i=1;i<6;i++){const t=i/6,x=lerp(u[0],u[1],t),h=z+t*(FH-.05);box(q,x-.13,x+.13,h-.03,h,e,e+.4,c,{f:'b'})}{const A=[u[0],z,e+.41],B=[u[1],z+FH-.05,e+.41],D=[u[1],z+FH-.05,e],E=[u[0],z,e];u[0]<u[1]?g.quad(F,A,D,D,E,c):0}}}
  if(near){const r=hs(q.l.seed,95),z=y+(1+(r*7|0)%(P.tall-1))*FH+.42;box(q,a1-.6,a1-.3,z,z+.26,.5,.8,0xb5683f,{f:'flrt'});box(q,a1-.66,a1-.24,z+.26,z+.62,.44,.86,0x6f9a4e,{f:'flrt'})}},
 hoist(q){if(q.i||q.L<4||q.P.v[5]<.35)return;const{P,L}=q,m=P.side?L*.3:L*.7,h=q.Y-.75;box(q,m-.1,m+.1,h,h+.22,0,1.05,0x4a3a30,{f:q.near?'flrtb':'flr'});if(q.near){box(q,m-.015,m+.015,h-.9,h,.88,.91,IRON,{f:'flr'});box(q,m-.09,m+.09,h-1.05,h-.9,.8,.99,IRON,{f:'flrb'})}},
 piers(q){const{P,L,y,near,X}=q,z0=y+FH-.1+lift(q),z1=y+P.tall*FH-.1,c=P.trim2;if(L<2.6)return;const A=[.16];if(P.win==='roman'){const n=Math.max(1,Math.round((L-.4)/3));for(let k=1;k<n;k++)A.push(.2+(L-.4)/n*k)}else for(let i=0;i+1<X.length;i++)A.push((X[i][0]+X[i+1][0])/2);A.push(L-.16);for(const a of A){if(near)box(q,a-.16,a+.16,z0,z1,0,.13,c,{f:'flr'});else rect(q,a-.16,a+.16,z0,z1,.04,c)}if(near&&P.S.id==='loft'&&P.v[7]<.4&&q.i===0&&P.tall>2){const s=Math.min(.11,(L-1.4)/q.g.textW(1,'WORKS'));}},
 columns(q){const{P,L,y,near,X}=q;for(let f=1;f<P.tall;f++){const z=y+f*FH;if(near)box(q,0,L,z-.12,z+.22,0,.2,P.trim2,{f:'ftb'});else rect(q,0,L,z-.12,z+.22,.05,P.trim2);if(near){const A=[.12,...X.slice(1).map((x,i)=>(x[0]+X[i][0])/2),L-.12];for(const a of A){if(f>2){rect(q,a-.09,a+.09,z+.22,z+FH-.12,.12,P.trim);continue}box(q,a-.09,a+.09,z+.22,z+FH-.12,0,.16,P.trim,{f:'flr'});box(q,a-.14,a+.14,z+FH-.34,z+FH-.12,0,.2,P.trim,{f:'fb'})}}}},
 fins(q){const{P,L,y,near,X}=q,z0=y+FH+lift(q),z1=q.Y+.2;const A=[.15,...X.slice(1).map((x,i)=>(x[0]+X[i][0])/2),L-.15];A.forEach((a,i)=>{if(!near&&A.length>5&&i%2)return;const h=z1+(i===A.length>>1?.8:i%2?.25:0);if(near)box(q,a-.13,a+.13,z0,h,0,.22,P.trim2,{f:'flrt'});else rect(q,a-.13,a+.13,z0,h,.05,P.trim2)});if(near)for(let f=1;f<P.tall;f++)for(const[x]of X)rect(q,x-.38,x+.38,y+f*FH+.08,y+f*FH+.58,.02,P.accent)},
 pilaster(q){const{P,L,y,near,X}=q;if(L<3)return;const z0=P.S.id==='bank'?y:y+FH+.05,z1=y+P.tall*FH-.25,big=P.S.id==='bank'?.2:.14,A=X.length>4?[.25,...X.filter((_,i)=>i&&i%2===0).map((x)=>{const i=X.indexOf(x);return(x[0]+X[i-1][0])/2}),L-.25]:[.25,L-.25];for(const a of A){if(near){const lowc=P.S.id==='bank'&&q.i===0&&P.segs.some(s=>a+.2>s.a0&&a-.2<s.a1);box(q,a-.2,a+.2,lowc?y+FH:z0,z1,0,big,P.trim,{f:'flr'});box(q,a-.27,a+.27,z1-.22,z1,0,big+.08,P.trim,{f:'flrb'})}else rect(q,a-.2,a+.2,z0,z1,.04,P.trim)}},
 // rounded ends and lines along the front
 speed(q){const{P,L,y,near}=q,c=P.trim;for(let f=1;f<P.tall;f++){const z=y+f*FH;for(const u of near?[.45,.62,2.72]:[.5])rect(q,0,L,z+u,z+u+.07,near?.014:.03,c)}if(q.i===0&&L>4.5){const m=P.v[4]<.5?L/2:P.side?L-.9:.9,w=.42;if(near){box(q,m-w,m+w,y+FH+.36,q.Y+.7,0,.2,P.accent,{f:'flrtk'});for(const u of[-.22,0,.22])rect(q,m+u-.04,m+u+.04,y+FH+.55,q.Y+.5,.215,P.trim)}else box(q,m-w,m+w,y+FH+.36,q.Y+.7,0,.2,P.accent,{f:'flrt'})}},
 star(q){if(q.i)return;const{g,F,P,L,y,near,l}=q,s=P.side?-1:1,c=P.accent,z=y+FH*(P.tall-1);if(P.v[3]<.6){rect(q,P.side?L*.62:0,P.side?L:L*.38,y+FH,q.Y,near?.01:.03,P.band2||mix(P.wall,.86))}const a=P.side?L*.8:L*.2;if(!near)return;if(P.v[4]<.6){for(const[r,w]of[[.62,.03],[.44,.05]])for(const t of[0,.785,1.571,2.356]){const e=t+(r<.5?.39:0),dx=Math.cos(e)*r,dz=Math.sin(e)*r;g.quad(F,[a-dx-dz/r*w,z+.35-dz+dx/r*w,.03],[a-dx+dz/r*w,z+.35-dz-dx/r*w,.03],[a+dx+dz/r*w,z+.35+dz-dx/r*w,.03],[a+dx-dz/r*w,z+.35+dz+dx/r*w,.03],c)}}
  if(!P.B.length||P.tall>2){const t=pick(NICE,hs(l.seed,96)),tl=P.v[4]<.6,dd=Math.min(.062,(L*(tl?.62:1)-.8)/g.textW(1,t));g.text(F,tl?P.side?L*.33:L*.67:L/2,y+FH*(P.tall-1)-.05,.03,dd,t,q.dark?CREAM:c,{g:hs(l.seed,97)<.5?0xffe2a8:null,gk:.6})}},
 // balconies the whole width, and what hangs on them
 gallery(q){const{g,F,P,L,y,near,l}=q;if(L<2.4)return;const d=.95,a0=q.e0?-q.e0*d:.04,a1=q.e1?L+q.e1*d:L-.04,wd=P.v[3]<.5,c=wd?P.trim2:IRON;for(let f=1;f<P.tall;f++){const z=y+f*FH;q.hi=f>1?1:0;if(near)box(q,a0,a1,z-.16,z+.02,0,d,wd?WOOD:0xd9d2c4,{f:'flrtb',s:1});else box(q,a0,a1,z-.16,z+.02,0,d,wd?WOOD:0xd9d2c4,{f:'ftb'});if(P.v[4]<.25&&near)box(q,a0,a1,z,z+.95,d-.08,d,mix(P.wall,1.08),{f:'ftk'});else rail(q,a0,a1,z,d-.02,c,.34);if(near)for(const a of[q.e0?9e9:a0,q.e1?9e9:a1-.04])if(a<9e8)box(q,a,a+.04,z+.9,z+.96,0,d,c,{f:'lrt'});if(wd){const n=Math.max(1,Math.round(L/2.6));for(let i=0;i<=n;i++){const a=clamp(L*i/n,a0+.06,a1-.06);if(near)box(q,a-.06,a+.06,z,z+FH-.16,d-.12,d,P.trim2,{f:'flr'});else rect(q,a-.05,a+.05,z,z+FH-.16,d,P.trim2)}}if(near)livein(q,a0+.2,a1-.2,z,d,f)}},
 porches(q){UP.gallery(q)},
 archway(q){if(!q.near)return;const{P,y,L}=q;if(q.X.length&&q.i===0)rect(q,0,L,y+FH-.06,y+FH+.06,.025,P.trim)},
 dado(q){if(!q.near)return;const{P,L,y,l}=q,c=P.accent;for(let a=0,i=0;a<L-.3;a+=.62,i++)rect(q,a,Math.min(L,a+.31),y+FH-.02,y+FH+.24,.02,i%2?mix(c,1.25):c);rect(q,0,L,y+FH+.24,y+FH+.31,.022,P.trim)},
 crooked(q){if(!q.near)return;const{P,L,y,l}=q;for(let i=0;i<2;i++){const a=hs(l.seed,i,98)*(L-1),z=y+FH+.1+hs(l.seed,i,99)*(P.tall-1.5)*FH;rect(q,a,a+.5+hs(l.seed,i,100)*.4,z,z+.35,.006,mix(P.wall,i?.92:1.07))}},
 beams(q){const{g,F,P,L,y,near}=q,c=P.mat==='paint'&&P.v[3]<.6?0x5a4030:mix(P.accent,.8);for(let f=1;f<=P.tall;f++){const z=y+f*FH-(f>1?.12:0);if(near)box(q,0,L,z,z+.2,0,.05,c,{f:'ftb'});else rect(q,0,L,z,z+.2,.03,c)}if(!near)return;const X=[0,...q.X.map(x=>[x[0]-x[1]/2-.24,x[0]+x[1]/2+.12]).flat(),L-.14];for(const a of X)if(a>=0&&a<=L-.1)rect(q,a,a+.13,y+FH,q.Y,.018,c);for(let f=1;f<P.tall;f++){const z=y+f*FH+.2,w=Math.min(.9,(q.X[0]||[1.2])[0]-(q.X[0]||[0,1])[1]/2-.3);if(w>.35&&f%2){g.quad(F,[.13,z,.019],[.3,z,.019],[.13+w,z+2.6,.019],[w-.04,z+2.6,.019],c)}}},
 doors(){},loggia(){},turret(){},bay(){},vert(){},
 rocks(q){if(!q.near)return;const{P,L,y,l}=q,n=Math.min(22,L*(P.tall)*1.1|0);for(let i=0;i<n;i++){const a=hs(l.seed,i,101,q.i)*(L-.7)+.05,z=l.y0+.4+hs(l.seed,i,102,q.i)*(q.Y-l.y0-1);if(P.segs&&q.i===0&&z<y+2.8&&P.segs.some(s=>a+.6>s.a0-.15&&a<s.a1+.15))continue;if(z>y+FH&&q.X.some(x=>{const u=(z-y)%FH;return u>.6&&u<2.6&&a+.6>x[0]-.6&&a<x[0]+.6}))continue;rect(q,a,Math.min(L,a+.3+hs(l.seed,i,103)*.3),z,z+.2+hs(l.seed,i,104)*.12,.01,mix(P.wall,.84+hs(l.seed,i,105)*.3))}},
 ties(q){if(!q.near||q.L<2.6)return;const{P,L,y}=q;for(let f=2;f<=P.tall;f++)for(const a of[.45,L-.45]){const z=y+f*FH-.35;rect(q,a-.035,a+.035,z-.28,z+.28,.03,0x2f3436);rect(q,a-.16,a+.16,z-.035,z+.035,.032,0x2f3436)}},
 scales(q){const{P,L,y,near}=q;for(let f=1;f<P.tall;f++){const z=y+f*FH;if(!near){rect(q,0,L,z+.05,z+.7,.03,P.accent);continue}for(let r=0;r<3;r++){const c=r%2?P.accent2:P.accent,n=Math.min(14,L/.5|0);rect(q,0,L,z+.05+r*.22,z+.27+r*.22,.012,c);for(let i=0;i<n;i++)if((i+r)%2)rect(q,L*i/n,L*(i+1)/n-.05,z+.01+r*.22,z+.07+r*.22,.016,c)}}},
 flags(q){if(q.i)return;const{g,F,P,L,y,near}=q,z=y+FH+1.2;for(const u of L>9?[.2,.5,.8]:[.3,.7]){const a=L*u;if(near)g.quad(F,[a-.03,z,.05],[a+.03,z,.05],[a+.03,z+1.3,1.1],[a-.03,z+1.3,1.1],0xe6dcc6);if(near)box(q,a-.02,a+.02,z+.55,z+1.35,.55,1.12,pick([0xa9443a,0x3f6f6a,0xe0b04a],u),{f:'lr'})}},
};
const P0=q=>/loft|strip|panel/.test(q.P.win);
// what people keep on a balcony
function livein(q,a0,a1,z,d,f){const{g,F,P,l}=q,w=a1-a0;for(let k=0;k<(w>5?2:1);k++){const r=hs(l.seed,f,k,111+q.i),a=a0+hs(l.seed,f,k,112)*(w-1.4);if(r<.34){const c=2+(hs(l.seed,f,k,113)*3|0);rect(q,a-.1,a+c*.42,z+1.86,z+1.88,d-.3,0xe6dcc6);for(let i=0;i<c;i++)box(q,a+i*.42,a+i*.42+.32,z+1.05+hs(l.seed,i,f,114)*.3,z+1.86,d-.32,d-.3,pick(CURT,hs(l.seed,i+k,f,115)),{f:'fk'})}else if(r<.6){box(q,a,a+.3,z+.02,z+.28,d-.45,d-.15,0xb5683f,{f:'flrt'});box(q,a-.08,a+.38,z+.28,z+.8+r*.5,d-.5,d-.1,pick([0x6f9a4e,0x5f8f55,0x8aa54a],r*1.6),{f:'flrt'})}else if(r<.78){const c=pick([0xc9503f,0x3f7a93,0xe0b04a,0x8a5230],hs(l.seed,f,k,116));box(q,a,a+.45,z+.36,z+.42,.2,.62,c,{f:'flrt'});box(q,a,a+.45,z+.42,z+.9,.18,.24,c,{f:'flrt'})}else if(r<.86)rect(q,a,a+1,z+.2,z+.92,d+.01,pick(CURT,hs(l.seed,f,k,117)))}}
/* ==================== WHERE IT MEETS THE SKY ==================== */
const crn=(q,z0,z1,d,c,f='ftb')=>{const{L,e0,e1}=q;box(q,-e0*d,L+e1*d,z0,z1,0,d,c,{f:q.near?(e0?'':'l')+(e1?'':'r')+f:'ft',s:q.near?1:0})};
const CREST={
 coping(q){crn(q,q.Y-.02,q.Y+.1,.08,q.P.trim,'ft')},
 slab(q){crn(q,q.Y-.05,q.Y+.17,.6,q.P.trim)},
 bracket(q){const{P,L,Y,near}=q;crn(q,Y-.22,Y+.05,.5,P.trim);if(!near)return;rect(q,0,L,Y-.95,Y-.22,.02,P.trim2);const n=Math.max(2,Math.min(5,Math.round(L/1.5)));for(let i=0;i<n;i++){const a=lerp(.2,L-.2,i/(n-1));box(q,a-.08,a+.08,Y-.68,Y-.22,0,.34,P.trim,{f:'flr'})}},
 corbel(q){const{P,L,Y,near}=q,c=P.v[4]<.5?P.wall:P.trim;crn(q,Y-.3,Y+.04,.2,c);if(near){crn(q,Y-.5,Y-.3,.1,c,'fb');const n=Math.min(9,L/.8|0);for(let i=0;i<n;i++)rect(q,L*(i+.25)/n,L*(i+.75)/n,Y-.78,Y-.5,.05,mix(c,.88))}},
 dentil(q){const{P,L,Y,near}=q;crn(q,Y-.16,Y+.08,.36,P.trim);if(near){crn(q,Y-.6,Y-.36,.12,P.trim,'fb');const n=Math.min(10,L/.7|0);for(let i=0;i<n;i++)rect(q,L*(i+.2)/n,L*(i+.7)/n,Y-.35,Y-.17,.16,P.trim)}},
 cove(q){const{g,F,P,L,Y}=q;g.quad(F,[0,Y-.45,.02],[L,Y-.45,.02],[L+q.e1*.45,Y+.1,.45],[-q.e0*.45,Y+.1,.45],P.trim);g.quad(F,[-q.e0*.45,Y+.1,.45],[L+q.e1*.45,Y+.1,.45],[L,Y+.12,-.2],[0,Y+.12,-.2],mix(P.trim,.9))},
 balus(q){const{P,L,Y,near}=q;crn(q,Y-.95,Y-.72,.34,P.trim);if(!near)return;crn(q,Y-.02,Y+.1,.12,P.trim,'ft');rect(q,.25,L-.25,Y-.62,Y-.06,.006,mix(P.wall,.6));const n=Math.min(10,L/.7|0);for(let i=0;i<n;i++)rect(q,.25+(L-.5)*(i+.25)/n,.25+(L-.5)*(i+.75)/n,Y-.62,Y-.06,.03,P.trim)},
 pedim(q){const{g,F,P,L,Y,near}=q;crn(q,Y-.2,Y+.05,.38,P.trim);if(q.i&&L<5)return;const w=Math.min(L/2-.1,3.2),m=L/2,h=w*.36+.2;g.quad(F,[m-w,Y+.05,.3],[m+w,Y+.05,.3],[m,Y+h,.3],[m,Y+h,.3],P.trim,near?{s:1}:null);if(near){g.quad(F,[m-w*.7,Y+.12,.312],[m+w*.7,Y+.12,.312],[m,Y+h*.78,.312],[m,Y+h*.78,.312],P.trim2);g.quad(F,[m+w,Y+.05,0],[m-w,Y+.05,0],[m,Y+h,0],[m,Y+h,0],P.wall);g.quad(F,[m-w,Y+.05,0],[m-w,Y+.05,.3],[m,Y+h,.3],[m,Y+h,0],P.tile);g.quad(F,[m+w,Y+.05,.3],[m+w,Y+.05,0],[m,Y+h,0],[m,Y+h,.3],P.tile)}},
 rail(q){crn(q,q.Y-.04,q.Y+.06,.1,q.P.trim,'ft');rail(q,.05,q.L-.05,q.Y+.05,-.02,IRON,.6)},
 step(q){const{P,L,Y}=q;crn(q,Y-.02,Y+.1,.08,P.trim,'ft');if(L>3)for(const[a,b,h]of[[L*.25,L*.75,.5],[L*.38,L*.62,.9]]){box(q,a,b,Y,Y+h,-.22,.012,P.wall,{f:q.near?'flrtk':'fk'});box(q,a-.04,b+.04,Y+h,Y+h+.09,-.26,.08,P.trim,{f:'flrtk'})}},
 false(q){const{g,F,P,L,Y,near}=q,h=1.15;if(q.i){CREST.coping(q);return}const k=P.v[5];rect(q,0,L,Y,Y+h*.6,.0,P.wall);const X=k<.4?[[L*.18,L*.82,h]]:k<.7?[[L*.12,L*.88,h*.85],[L*.32,L*.68,h*1.25]]:[];if(k>=.7)g.quad(F,[0,Y+h*.6,0],[L,Y+h*.6,0],[L*.72,Y+h*1.2,0],[L*.28,Y+h*1.2,0],P.wall);for(const[a,b,z]of X)rect(q,a,b,Y+h*.6,Y+z,0,P.wall);const H=k<.4?h:k<.7?h*1.25:h*1.2,m0=k<.4?.18:k<.7?.32:.28;box(q,L*m0-.06,L*(1-m0)+.06,Y+H,Y+H+.12,-.12,.2,P.trim,{f:'flrtbk'});if(near){g.rect(INW(q),0,L,Y,Y+h*.6,.12,mix(P.wall,.8));g.rect(INW(q),L*m0,L*(1-m0),Y+h*.6,Y+H,.12,mix(P.wall,.8))}
  if(near&&P.v[7]<.6){const t=P.B[0]?P.B[0].sign:''+(1890+(q.l.seed%60)),s=Math.min(.1,(L*.6)/g.textW(1,t));g.text(F,L/2,Y+.18,.02,s,t,mix(P.wall,P.v[6]<.5?.66:1.3),{g:null})}},
 mission(q){const{g,F,P,L,Y,near}=q;if(q.i||L<3.5){CREST.coping(q);return}const m=L/2,w=Math.min(2.2,L*.34),s=w*.62;const B=(FF,c,mm,d)=>{g.rect(FF,mm-w,mm+w,Y,Y+.35,d,c);bow(g,FF,mm-s,mm+s,Y+.35,Y+.35,s*.72,d,c,null,near?4:2)};B(F,P.wall,m,0);if(near){B(INW(q),mix(P.wall,.85),m,.2);bow(g,F,m-s-.08,m+s+.08,Y+.35,Y+.35,s*.72+.09,-.1,P.trim,null,4);hex(g,F,m,Y+.42,.24,.02,P.accent)}for(const[a,b]of[[0,m-w],[m+w,L]])box(q,a,b,Y,Y+.12,-.2,.14,P.tile,{f:'ftb'});box(q,m-w-.02,m-s,Y+.35,Y+.45,-.2,.1,P.tile,{f:'flt'});box(q,m+s,m+w+.02,Y+.35,Y+.45,-.2,.1,P.tile,{f:'frt'})},
 deco(q){const{P,L,Y,near}=q;crn(q,Y-.02,Y+.1,.06,P.trim,'ft');if(q.i||L<4)return;const m=L/2,A=P.v[4]<.5?[[1.3,.35],[.8,.75],[.35,1.2]]:[[L*.36,.4],[L*.18,.7]];if(P.S.up.includes('speed')&&P.v[4]>=.5)return;for(const[w,h]of A)box(q,m-w,m+w,Y,Y+h,-.3,.05+w*.001,P.wall,{f:near?'flrtk':'flrt'});if(near)for(const u of[-.5,-.17,.17,.5])rect(q,m+u-.05,m+u+.05,Y-.5,Y+.3,.07,P.accent)},
 letters(q){const{g,F,P,L,Y,near}=q;crn(q,Y-.9,Y-.7,.3,P.trim);crn(q,Y-.02,Y+.08,.08,P.trim,'ft');if(q.i||!P.B[0])return;const t=P.B[0].b===OFFI?P.B[0].sign:pick(['EXCHANGE','CHAMBERS','LEDGER','NOTARY HALL','BROKERS','ASSURANCE'],hs(q.l.seed,121)),s=Math.min(.12,(L-.8)/g.textW(1,t)),w=g.textW(s,t);if(near)g.text(F,L/2,Y-.62+(.55-s*5)/2,.03,s,t,q.dark?CREAM:0x3a3034,{g:hs(q.l.seed,122)<.5?0xffe2a8:null,gk:.7});else rect(q,L/2-w/2,L/2+w/2,Y-.5,Y-.2,.03,mix(P.wall,.7))}
};
const INW=q=>({x:q.F.x+q.F.ux*q.L,z:q.F.z+q.F.uz*q.L,ux:-q.F.ux,uz:-q.F.uz,nx:-q.F.nx,nz:-q.F.nz,L:q.L});
/* ==================== ROOFS ==================== */
const upq=(g,a,b,c,d,co,o)=>{const nx=(b[1]-a[1])*(d[2]-a[2])-(b[2]-a[2])*(d[1]-a[1]),ny=(b[2]-a[2])*(d[0]-a[0])-(b[0]-a[0])*(d[2]-a[2]);return ny<0?g.face(d,c,b,a,co,o):g.face(a,b,c,d,co,o)};
// a sloping edge all round: out over the street, in over the walls it shares not at all, flat in the middle
function cap(g,l,P,lod,{o,i,r,pi=0,dn=0}){const Y=l.y+P.h,k=l.k,U=P.U||l.c,sc=Math.min(1,Math.sqrt(Math.abs(C.area(U)))/6.5);i*=sc;pi*=sc;r=r*(P.top==='mansard'?1:lerp(.6,1,sc));const A=inset(U,[...k].map(c=>c==='p'?0:-o)),B=inset(U,[...k].map(c=>c==='p'?pi:i)),n=U.length,y1=Y+r;
 for(let j=0;j<n;j++){const h=(j+1)%n,p=k[j]==='p',co=p&&!pi?mix(P.wall,.9):P.tile;if(o&&lod===0&&!p){g.face([U[j][0],Y-dn-.01,U[j][1]],[U[h][0],Y-dn-.01,U[h][1]],[A[h][0],Y-dn,A[h][1]],[A[j][0],Y-dn,A[j][1]],mix(P.trim,.7));g.face([A[j][0],Y-dn,A[j][1]],[A[h][0],Y-dn,A[h][1]],[A[h][0],Y-dn+.12,A[h][1]],[A[j][0],Y-dn+.12,A[j][1]],mix(P.tile,.8))}
  g.face([A[j][0],Y-dn+(p?0:.12),A[j][1]],[A[h][0],Y-dn+(p?0:.12),A[h][1]],[B[h][0],y1,B[h][1]],[B[j][0],y1,B[j][1]],co,p?{k0:1}:{k0:.9,k1:1.06,s:lod===0?1:0})}
 g.poly(B,y1,P.top==='hip'?P.tile:P.roof);P.T=B;P.ty=y1;if(lod===0&&P.top==='skirt'){}return B}
function gableRoof(g,l,P,lod){const c=P.U||l.c,Y=l.y+P.h,L=l.L,front=P.top==='gable'||P.top==='crow',a=front?c:[c[1],c[2],c[3],c[0]],W0=hyp(a[1][0]-a[0][0],a[1][1]-a[0][1]),r=P.rise,mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2],M=mid(a[0],a[1]),K=mid(a[2],a[3]),near=lod===0,sd=front?'fb':'pp';
 // the two slopes, a little over the street
 const oF=front&&P.top==='gable'?.22:0,F=g.frame(a[0],a[1]),e=[F.nx*oF,F.nz*oF],s=near?{s:1,k0:.92,k1:1.05}:{k0:.92,k1:1.05};let p0=a[0],p1=a[1],p2=a[2],p3=a[3],yd=Y;if(!front){const G=g.frame(c[0],c[1]),q=.34;/* eaves hang over the street */p0=a[0];p3=a[3];const f0=[c[0][0]+G.nx*q,c[0][1]+G.nz*q],f1=[c[1][0]+G.nx*q,c[1][1]+G.nz*q];p0=f1;p3=f0;yd=Y-.16}
 if(front){upq(g,[p0[0]+e[0],Y,p0[1]+e[1]],[M[0]+e[0],Y+r,M[1]+e[1]],[K[0],Y+r,K[1]],[p3[0],Y,p3[1]],P.tile,s);upq(g,[M[0]+e[0],Y+r,M[1]+e[1]],[p1[0]+e[0],Y,p1[1]+e[1]],[p2[0],Y,p2[1]],[K[0],Y+r,K[1]],mix(P.tile,.93),s)}
 else{upq(g,[p0[0],yd,p0[1]],[M[0],Y+r,M[1]],[K[0],Y+r,K[1]],[p3[0],yd,p3[1]],P.tile,s);upq(g,[M[0],Y+r,M[1]],[p1[0],Y,p1[1]],[p2[0],Y,p2[1]],[K[0],Y+r,K[1]],mix(P.tile,.93),s);if(near){const G=g.frame(c[0],c[1]);g.rect(G,0,G.L,Y-.28,Y-.12,.33,P.trim)}}
 // the ends
 const tri=(A,B,co)=>{const G=g.frame(A,B);g.quad(G,[0,Y,0],[G.L,Y,0],[G.L/2,Y+r,0],[G.L/2,Y+r,0],co)},w2=mix(P.wall,.92);tri(a[0],a[1],front?P.wall:w2);tri(a[2],a[3],w2);
 if(front){const q={g,F,l,P,L:F.L,near,i:0,y:l.y+F0};if(P.top==='gable'&&near)for(const m of[0,1]){const x0=m?F.L:0,x1=F.L/2,t=.2,A=[[x0,Y-t,.23],[x1,Y+r-t,.23],[x1,Y+r+.02,.23],[x0,Y+.02,.23]];g.quad(F,...(m?[A[1],A[0],A[3],A[2]]:A),P.trim);const E=[[x0,Y-t,0],[x1,Y+r-t,0],[x1,Y+r-t,.23],[x0,Y-t,.23]];g.quad(F,...(m?[E[1],E[0],E[3],E[2]]:E),mix(P.trim,.7))}
  if(r>1.5&&!P.S.up.includes('doors')){const z=Y+r*.18,h=Math.min(1.1,r*.42);if(P.win==='port'||P.v[5]<.35){if(near)hex(g,F,F.L/2,z+h/2,.5,.02,P.trim);const G=glass(q,8,0);hex(g,F,F.L/2,z+h/2,.38,.034,G.c,G.o)}else{if(near)rect(q,F.L/2-.5,F.L/2+.5,z-.08,z+h+.1,.02,P.trim);pane(q,F.L/2-.4,F.L/2+.4,z,z+h,.034,8,0,3)}}
  if(P.top==='crow'){const n=near?Math.min(5,Math.max(3,L/1.5|0)):3;for(const[A,B]of near?[[c[0],c[1]],[c[2],c[3]]]:[[c[0],c[1]]]){const G=g.frame(A,B),w=G.L/2/n;for(let i=0;i<n;i++){const h=Y+r*(i+1)/n+.18,h0=Y+r*i/n-.1;for(const m of i===n-1?[0]:[0,1]){const x0=m?G.L-w*(i+1):w*i,x1=m?G.L-w*i:i===n-1?G.L-w*i:w*(i+1);g.box(G,x0,x1,h0,h,-.3,.012,P.wall,{f:near?'flrk':'fk'});g.box(G,x0-.03,x1+.03,h,h+.09,-.34,.06,P.trim,{f:near?'ftk':'t'})}}}}}
 else if(P.S.id!=='tarred'&&L>3&&r>1.2){const n=L>8?2:1,G=g.frame(c[0],c[1]);for(let i=0;i<n;i++)dormer(g,l,P,G,L*(i+.5)/n,Y+.12,Math.min(1.3,r*.62),-.25,lod,i,1.6)}
 // a chimney
 if(near||P.v[8]<.5){const u=.3+P.v[8]*.4,x=lerp(M[0],K[0],u)+F.ux*.5,z=lerp(M[1],K[1],u)+F.uz*.5;g.block(x,z,.28,.28,F.ux,F.uz,Y+r*.4,Y+r+.75,P.mat==='brick'?mix(P.wall,.85):0x9a5f4a);if(near)g.block(x,z,.12,.12,F.ux,F.uz,Y+r+.75,Y+r+1.05,0xb5683f)}}
function dormer(g,l,P,F,a,y0,h,d1,lod,i,depth=1.3){const w=.62,near=lod===0,c=P.S.id==='town'||P.S.id==='club'?P.tile:P.wall,q={g,F,l,P,near,i:0,L:F.L};g.box(F,a-w,a+w,y0,y0+h,d1-depth,d1,near?mix(c,1.04):c,{f:'flr'});if(near){g.quad(F,[a-w-.1,y0+h,d1+.1],[a,y0+h+.38,d1+.1],[a,y0+h+.38,d1-depth],[a-w-.1,y0+h,d1-depth],P.tile);g.quad(F,[a,y0+h+.38,d1+.1],[a+w+.1,y0+h,d1+.1],[a+w+.1,y0+h,d1-depth],[a,y0+h+.38,d1-depth],mix(P.tile,.9));g.quad(F,[a-w-.1,y0+h,d1+.1],[a+w+.1,y0+h,d1+.1],[a,y0+h+.38,d1+.1],[a,y0+h+.38,d1+.1],P.trim);rect(q,a-w+.06,a+w-.06,y0+.1,y0+h-.02,d1+.012,P.trim)}else g.quad(F,[a-w,y0+h,d1],[a+w,y0+h,d1],[a+w,y0+h,d1-depth],[a-w,y0+h,d1-depth],P.tile);pane(q,a-w+.16,a+w-.16,y0+.2,y0+h-.1,d1+(near?.026:.03),7,i+3,3)}
// things on roofs. big: also seen from further off
const RT={
 tank(g,x,z,c,s,y,R,near){const r=1.05+R()*.35,h=1.7+R()*.5,co=pick([0x8a5f42,0x9a6a48,0x7a5a4a,0x9aa3a0],R());if(near)for(const u of[-1,1])g.block(x+c*u*r*.55,z+s*u*r*.55,.07,r*.6,c,s,y,y+1.3,IRON,{f:'flrk'});else g.block(x,z,.5,.5,c,s,y,y+1.3,0x4a4a48,{f:'flrk'});g.round(x,z,r,r*.95,y+1.3,y+1.3+h,co,near?7:5,{open:1});g.round(x,z,r*1.12,.08,y+1.3+h,y+2.05+h,mix(co,.8),near?7:5,{open:1})},
 head(g,x,z,c,s,y,R,near,P){const co=mix(P.wall,.94),h=2.35;g.block(x,z,.95,1.25,c,s,y,y+h,co,near?{s:1}:null);if(near){g.block(x,z,1.05,1.35,c,s,y+h,y+h+.1,P.trim);const F={x:x-c*.95-s*1.25,z:z-s*.95+c*1.25,ux:c,uz:s,nx:-s,nz:c};g.rect(F,.45,1.45,y+.05,y+2.05,.02,P.doorc);g.rect(F,1.25,1.32,y+1,y+1.08,.04,0xe6c65a)}},
 loft(g,x,z,c,s,y,R,near){g.block(x,z,1,.7,c,s,y+.5,y+1.9,0x9a7a5c);if(near){g.block(x,z,1.15,.85,c,s,y+1.9,y+2,0x6a7a6a);for(const u of[-.8,.8])g.block(x+c*u,z+s*u,.06,.6,c,s,y,y+.5,0x5a4030);for(let i=0;i<3;i++)g.block(x+c*(i*.6-.6)-s*.72,z+s*(i*.6-.6)+c*.72,.16,.03,c,s,y+1.1,y+1.45,0x2f2a28)}},
 sky(g,x,z,c,s,y,R,near,P){const F={x:x-c*1.1-s*.6,z:z-s*1.1+c*.6,ux:c,uz:s,nx:-s,nz:c},lit=R()<P.lit+.1,o=lit?{g:0xffd9a0,gk:.7}:null;g.quad(F,[0,y+.25,0],[2.2,y+.25,0],[2.2,y+.8,-.6],[0,y+.8,-.6],0x7b939c,o);g.quad(F,[2.2,y+.25,-1.2],[0,y+.25,-1.2],[0,y+.8,-.6],[2.2,y+.8,-.6],0x6d8794,o);g.block(x,z,1.15,.65,c,s,y,y+.25,0xb8b4a8,{f:'flrk'});for(const a of[0,2.2])g.quad(F,...(a?[[a,y+.25,0],[a,y+.25,-1.2],[a,y+.8,-.6],[a,y+.8,-.6]]:[[a,y+.25,-1.2],[a,y+.25,0],[a,y+.8,-.6],[a,y+.8,-.6]]),0x8f9a9c)},
 vents(g,x,z,c,s,y,R){const n=2;for(let i=0;i<n;i++){const u=i*.75-.7,v=R()*.8-.4,h=.5+R()*.6;g.block(x+c*u-s*v,z+s*u+c*v,.14,.14,c,s,y,y+h,0x9aa3a0,{f:'flrk'});g.block(x+c*u-s*v,z+s*u+c*v,.2,.2,c,s,y+h,y+h+.1,0x7a8280)}},
 stack(g,x,z,c,s,y,R,near,P){g.block(x,z,.55,.28,c,s,y,y+1.5,P.mat==='brick'?mix(P.wall,.85):0xa8624a);for(const u of[-.25,.25])g.block(x+c*u,z+s*u,.09,.09,c,s,y+1.5,y+1.85,0xc9805a)},
 aerial(g,x,z,c,s,y,R){const h=2.2+R()*1.2;g.block(x,z,.025,.025,c,s,y,y+h,0x4a4a48,{f:'flrk'});for(let i=0;i<3;i++)g.block(x,z,.55-i*.13,.018,c,s,y+h-.1-i*.28,y+h-.05-i*.28,0x4a4a48,{f:'fk'})},
 garden(g,x,z,c,s,y,R){for(let i=0;i<2;i++){const u=i*1.05-.5,h=.3+R()*.7,G=pick([0x6f9a4e,0x5f8f55,0x8aa54a],R());g.block(x+c*u,z+s*u,.42,.32,c,s,y,y+.38,pick([0x9a7a5c,0xb5683f,0x8f9698],R()));g.block(x+c*u,z+s*u,.34,.26,c,s,y+.38,y+.38+h,G,{k0:.85,k1:1.1});if(R()<.5)g.block(x+c*u+.1,z+s*u,.08,.08,c,s,y+.38+h,y+.5+h,pick([0xe8788a,0xf6d060,0xc9503f],R()))}},
 chair(g,x,z,c,s,y,R){const co=pick([0xc9503f,0x3f7a93,0xe0b04a,0x6f9a72,0xf1e6cb],R());g.block(x,z,.26,.26,c,s,y+.34,y+.42,co);g.block(x+s*.24,z-c*.24,.26,.03,c,s,y+.42,y+.95,co);g.block(x,z,.2,.2,c,s,y,y+.34,mix(co,.6),{f:'flrk'});g.block(x+c*.6,z+s*.6,.16,.16,c,s,y,y+.4,0x9a7a5c)},
 line(g,x,z,c,s,y,R){for(const u of[-1.4,1.4])g.block(x+c*u,z+s*u,.04,.04,c,s,y,y+1.9,0x8a7a62);g.block(x,z,1.4,.008,c,s,y+1.8,y+1.82,0xe6dcc6,{f:'fk'});const n=2+R()*3|0;for(let i=0;i<n;i++){const u=-1.1+i*.62,w=.18+R()*.1,h=.5+R()*.5;g.block(x+c*u,z+s*u,w,.012,c,s,y+1.8-h,y+1.8,pick(CURT,R()),{f:'fk'})}},
 cool(g,x,z,c,s,y,R){g.block(x,z,.6,.45,c,s,y+.15,y+1,0xc9cdc8);g.block(x,z,.4,.3,c,s,y+1,y+1.06,0x4a5052)},
 shade(g,x,z,c,s,y,R){const co=pick([0xc9503f,0xe0b04a,0x3f7a93,0x6f9a72],R());g.block(x,z,.03,.03,c,s,y,y+2,0xe6dcc6);g.round(x,z,1.15,.05,y+1.75,y+2.15,co,6,{open:1});g.block(x+c*.7,z+s*.7,.25,.25,c,s,y,y+.42,0x8a5f42)},
 dish(g,x,z,c,s,y){g.block(x,z,.03,.03,c,s,y,y+.7,0x8a8f90);g.block(x+c*.1,z+s*.1,.3,.04,c,s,y+.6,y+1.15,0xd9dcd8)},
 crates(g,x,z,c,s,y,R){g.block(x,z,.3,.25,c,s,y,y+.32,0xa9805a);g.block(x+c*.1,z+s*.1,.26,.22,-s,c,y+.32,y+.6,0xc9a06a)}
};
// the small house over the top of the stairs, with its door to the roof
function hut(g,l,P,lod,H){const co=mix(P.wall,.94),h=2.42,R=H.ring;g.prism(R[0]&&C.area(R)>0?R.slice().reverse():R,H.y-.1,H.y+h,co,lod===0?{s:1}:null);g.poly(R,H.y+h,P.roof);const F=g.frame(H.a,H.b);if(lod===0){const q={g,F,l,P,near:true,i:'roof',L:F.L,y:H.y};for(const[a,b,z]of[[-.09,0,2.12],[F.L,F.L+.09,2.12]])rect(q,a,b,H.y,H.y+z,.02,P.trim);rect(q,0,F.L,H.y+2.04,H.y+2.12,.02,P.trim);const m0=g.q.length;rect(q,0,F.L,H.y+.02,H.y+2.04,.03,P.doorc);rect(q,F.L-.16,F.L-.09,H.y+1,H.y+1.07,.05,0xe6c65a);leaf(q,{a0:0,a1:F.L,t:'roof'},m0,.03);box(q,-.2,F.L+.2,H.y+2.2,H.y+2.26,0,.5,P.trim,{f:'flrtb'})}else rect({g,F,l,P,near:false,i:0,L:F.L},0,F.L,H.y,H.y+2.04,.03,P.doorc)}
function rooftop(g,l,P,lod,T,y,H){const L=l.L,F=g.frame(l.c[0],l.c[1]),D=Math.abs(C.area(l.c))/Math.max(L,1),R=dice(l.seed*5+3),near=lod===0,A=Math.abs(C.area(T)),L4=[];if(A<14)return;const N=P.N,hd=l.hood,big=l.t==='t';
 const want=[];if(P.top!=='hip'&&P.top!=='mansard'){if(N>=(big?3:4)&&R()<(big?.5:.42)&&P.S.id!=='strip')want.push('tank');if(N>=3&&A>42&&R()<.5&&!H)want.push('head')}const S=['vents','aerial','stack','chair','line','garden','sky','cool','dish','shade','crates','loft'],w=[4,3,3,1.6,2.2,2,big||hd===4?3:1,big||hd===5?3:1.2,1.2,hd===17||hd===14?2:.6,1,hd<3||hd===12?1.5:.4],s=w.reduce((a,b)=>a+b);const n=want.length>1?0:A<40||want.length||P.big?1:2;for(let i=0;i<n;i++){let r=R()*s,k=0;while(r>w[k]&&k<w.length-1)r-=w[k++];if(!want.includes(S[k]))want.push(S[k])}
 const RAD={tank:1.35,head:1.6,loft:1.3,sky:1.3,line:1.6,shade:1.2,garden:1.4,vents:1,cool:.8};for(const k of want){const r=RAD[k]||.7;for(let t=0;t<7;t++){const a=1+R()*(L-2),d=-(k==='head'?D*.55+R()*D*.3:1+R()*(D-2)),p=g.at(F,a,0,d),x=p[0],z=p[2];if(L4.some(o=>hyp(o[0]-x,o[1]-z)<o[2]+r))continue;if(H){const m=H.ring.reduce((s,p)=>[s[0]+p[0]/H.ring.length,s[1]+p[1]/H.ring.length],[0,0]),e=Math.max(...H.ring.map(p=>hyp(p[0]-m[0],p[1]-m[1])));if(hyp(m[0]-x,m[1]-z)<e+r*.8||hyp((H.a[0]+H.b[0])/2-x,(H.a[1]+H.b[1])/2-z)<r+1)continue}if(![[1,1],[1,-1],[-1,1],[-1,-1]].every(([u,v])=>C.inside(T,x+(F.ux*u-F.uz*v)*r*.8,z+(F.uz*u+F.ux*v)*r*.8)))continue;L4.push([x,z,r]);if(near||k==='tank'||k==='head'||k==='loft')RT[k](g,x,z,F.ux,F.uz,y,dice(l.seed+k.length*77+t),near,P);break}}}
// a roof without the piece under the hut, where the stairs come up
function around(U,H){if(!H)return[U];const R=C.area(H.ring)>0?H.ring:H.ring.slice().reverse(),out=[];let left=U;for(let i=0;i<R.length&&left.length>2;i++){const a=R[i],b=R[(i+1)%R.length],side=p=>(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]),half=k=>{const o=[];for(let j=0;j<left.length;j++){const p=left[j],q=left[(j+1)%left.length],s=side(p)*k,t=side(q)*k;if(s>=0)o.push(p);if(s>=0!==t>=0){const f=s/(s-t);o.push([p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f])}}return o},x=half(-1);if(x.length>2&&Math.abs(C.area(x))>.002)out.push(x);left=half(1)}return out}
function roof(g,l,P,lod,H){const U=P.U||l.c,near=lod===0,y=l.y+F0,Y=l.y+P.h;
 if(P.top==='skirt'){const T=cap(g,l,P,lod,{o:.5,i:.85,r:.55,dn:.12});return[T,P.ty]}
 if(P.top==='hip'){const T=cap(g,l,P,lod,{o:.6,i:2.7,r:1.35,dn:.1});return[T,P.ty]}
 if(P.top==='mansard'){const T=cap(g,l,P,lod,{o:.14,i:.85,r:FH-.35});const F=g.frame(U[0],U[1]),n=Math.max(1,Math.round((F.L-.6)/2.1));for(let i=0;i<U.length;i++){if(l.k[i]!=='s')continue;const G=g.frame(U[i],U[(i+1)%U.length]);if(G.L<2)continue;const m=Math.max(1,Math.round((G.L-.8)/2.2));for(let k=0;k<m;k++)dormer(g,l,P,G,.4+(G.L-.8)*(k+.5)/m,Y+.45,1.45,-.12,lod,k+i*9,1)}return[T,P.ty]}
 if(/gable|ridge|crow/.test(P.top)){gableRoof(g,l,P,lod);return null}
 if(!near){g.poly(U,Y,P.roof);return[U,Y]}
 const ry=y+P.tall*FH+.02;for(const q of around(U,H))g.poly(q,Math.min(ry,Y-.02),P.roof);const n=U.length;for(let i=0;i<n;i++){const F=INWARD(g,U,i);if(F.L<.3||l.k[i]==='p'&&beside(l,P,i)>=Y-.01)continue;if(Y-ry>.1)g.rect(F,0,F.L,ry,Y,.18,mix(P.wall,.86));g.quad(F,[0,Y,0],[0,Y,.18],[F.L,Y,.18],[F.L,Y,0],l.k[i]==='p'?mix(P.wall,.95):P.trim);}return[U,ry]}
/* ==================== WALLS NOBODY DRESSED ==================== */
const GHOST=['SOAP','TEA','COAL','RYE BREAD','PIANOS','INK','BOOTS','ROOMS','TWINE','MUSTARD','FURS','LAMP OIL','SEEDS','HATS','COCOA','STARCH','CORDS','ALE','GLUE','MATCHES','CIGARS','BUTTONS','YEAST','NAILS'];
const edge=(l,i)=>{const n=l.c.length,a=l.c[i],b=l.c[(i+1)%n],mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2;for(const o of l.block.lots){if(o===l||mx<o.bb[0]-.3||mx>o.bb[1]+.3||mz<o.bb[2]-.3||mz>o.bb[3]+.3)continue;const u=l.cx-mx,v=l.cz-mz,d=hyp(u,v)||1;if(C.inside(o.c,mx-u/d*.4,mz-v/d*.4))return o}return null};
const beside=(l,P,i)=>{const N=P.nb=P.nb||[];if(N[i]===undefined){const o=edge(l,i),t=o&&C.lotPlan(o);N[i]=!t||!t.h||t.foot||t.over?-99:o.y+t.h}return N[i]};
function party(g,l,P,F,i,lod){const Y=l.y+P.h,yb=l.y0-.3,c=mix(P.wall,.9),bh=beside(l,P,i);if(bh>=Y-.01)return;if(lod===0&&F.L>3.4){const r=hs(l.seed,i,131);if(r<.42){const h=Math.max(bh,l.y0),over=Y-h-.6;if(over>2.2){g.rect(F,0,F.L,yb,Y,0,c);const q={g,F,l,P,near:true,i,L:F.L};if(r<.2){const w=GHOST[hs(l.seed,i,132)*GHOST.length|0],ph=Math.min(over-.2,3.4),pw=Math.min(F.L-.8,ph*2),m=F.L/2,z=h+.5,b=tint(c,pick([0x3f5f7a,0xe6d5a8,0x8a3f34,0x3f5a4a,0xd9a040],hs(l.seed,i,133)),.62),s=Math.min((pw-.5)/g.textW(1,w),(ph-.4)/7);rect(q,m-pw/2,m+pw/2,z,z+ph,.012,b);g.text(F,m,z+ph*.5-s*1.6,.024,s,w,tint(c,((b>>8)&255)>150?0x3a3438:0xf6efda,.7),{g:null});rect(q,m-pw/2+.15,m+pw/2-.15,z+.18,z+.26,.024,tint(b,0xf6efda,.5))}
   else if(r<.32){for(let k=0;k<3;k++){const a=hs(l.seed,i,k,134)*(F.L-1.5),z=h+.3+hs(l.seed,i,k,135)*(over-1);rect(q,a,a+1+hs(l.seed,k,136),z,z+.5+hs(l.seed,k,137)*.6,.01,mix(c,k%2?1.1:.88))}}
   else{const a=.8+hs(l.seed,i,138)*(F.L-2.2);if(over>2.6){rect(q,a-.08,a+.78,h+.9,h+2.2,.02,mix(c,.8));pane(q,a,a+.7,h+1,h+2.1,.034,5,i,2)}rect(q,F.L-.6,F.L-.5,h,Y-.2,.03,0x6a6f70)}return}}}
 g.rect(F,0,F.L,yb,Y,0,c)}
function backside(g,l,P,F,i,lod){const Y=l.y+P.h,yb=l.y0-.3,y=l.y+F0,near=lod===0,q={g,F,l,P,near,i,L:F.L};g.rect(F,0,F.L,yb,Y,0,mix(P.wall,.94));if(F.L<1.7)return;const n=Math.max(1,Math.floor((F.L-.4)/2.6));for(let f=0;f<P.tall;f++)for(let k=0;k<n;k++){if(hs(l.seed,f,k,141+i)<.2)continue;const x=F.L*(k+.5)/n,z=y+f*FH;if(f===0&&k===0){rect(q,x-.5,x+.5,y,y+2.1,.02,mix(P.doorc,.8));continue}if(near)rect(q,x-.45,x+.45,z+.92,z+2.3,.02,P.trim);pane(q,x-.36,x+.36,z+1,z+2.2,.034,f,k+20,3);if(near&&f&&hs(l.seed,f,k,142)<.16){box(q,x-.8,x+.8,z-.1,z,0,.9,0xb8ad9c,{f:'flrtb'});rail(q,x-.8,x+.8,z,.9,IRON,.5)}}if(near)for(const a of[.18,F.L-.3])box(q,a,a+.1,y,Y-.2,.02,.12,0x7a8280,{f:'flr'})}
/* ==================== ON THE PAVEMENT ==================== */
const OUTS={
 crates(b,R,o){for(let i=0;i<3;i++){const a=i*.56;b(a,a+.52,0,.5,.05,.55,0xa9805a);b(a+.04,a+.48,.5,.62,.09,.5,pick(FOOD,R()));if(R()<.5)b(a+.1,a+.4,.62,.72,.14,.42,pick(FOOD,R()))}},
 crates2(b,R){for(let i=0;i<4;i++){const a=i*.65;b(a,a+.6,.35,.5,.05,.6,0x9a7a5c);b(a+.04,a+.56,.5,.64,.08,.56,pick(FOOD,R()))}for(const a of[.05,2.4])b(a,a+.08,0,.35,.1,.5,0x5a4030)},
 bin(b,R){const c=pick([0x4f5a55,0x5f7a6a,0x3f5f7a,0x8a8f90],R());b(0,.46,0,.85,.05,.5,c);b(-.02,.48,.85,.95,.03,.52,mix(c,.8))},
 ice(b){b(0,.95,0,1.45,.05,.6,0xe6ecec);b(.08,.44,.5,1.35,.6,.62,0x9fc4d0);b(.52,.88,.5,1.35,.6,.62,0x9fc4d0)},
 board(b,R){b(.02,.5,.05,.9,.2,.26,0x5a4030);b(.07,.45,.18,.84,.26,.275,0x2b3a34);for(let i=0;i<3;i++)b(.12,.2+R()*.22,.32+i*.16,.36+i*.16,.275,.285,0xf6efda,'f')},
 bench(b,R){const c=pick([0xa9714a,0x5f7a6a,0x8a5230,0x7f9aa0],R());b(0,1.55,.38,.45,.08,.44,c);b(0,1.55,.6,.8,.04,.09,c);for(const a of[.1,1.35])b(a,a+.08,0,.38,.1,.4,IRON,'flr')},
 cart(b,R){b(0,.66,.3,.85,.08,.5,pick([0xb8bcbc,0x8a9aa0,0xc9a06a],R()));b(.05,.6,.85,1,.12,.46,pick(CURT,R()));for(const a of[.04,.54])b(a,a+.1,0,.14,.1,.2,0x2b2a31);b(.02,.06,0,.95,.08,.5,0x8a8f90)},
 pots(b,R){for(let i=0;i<2;i++){const a=i*.55,h=.35+R()*.45;b(a,a+.34,0,.32,.02,.34,pick([0xb5683f,0x8f9698,0x3f6f7a],R()));b(a-.05,a+.4,.32,.32+h,0,.38,pick([0x6f9a4e,0x5f8f55,0x8aa54a],R()))}},
 pots2(b,R){for(let i=0;i<4;i++){const a=i*.48,h=.25+R()*.7;b(a,a+.3,0,.3,.04,.34,pick([0xb5683f,0xc98a5a,0x5a4030],R()));b(a-.04,a+.34,.3,.3+h,0,.38,pick([0x6f9a4e,0x5f8f55,0x8aa54a,0x7f9f5f],R()));if(R()<.5)b(a+.05,a+.24,.3+h,.38+h,.08,.28,pick([0xe8788a,0xf6d060,0xf6efda],R()))}},
 pot(b,R){const h=.4+R()*.5;b(.04,.4,0,.36,.02,.38,pick([0xb5683f,0x3f6f7a,0xe6dcc6],R()));b(0,.44,.36,.36+h,-.0,.42,pick([0x6f9a4e,0x5f8f55,0x8aa54a],R()))},
 stools(b,R){const c=pick([0xc9503f,0x3f7a93,0xe0b04a,0x8a5230],R());for(let i=0;i<3;i++){const a=i*.56;b(a,a+.32,.42,.48,.05,.37,c);b(a+.05,a+.27,0,.42,.1,.32,mix(c,.55),'flr')}},
 table(b,R){const c=pick([0xc9503f,0x3f6f6a,0xf1e6cb,0x5f7a93],R());b(.55,1.15,.68,.74,.04,.6,0xf1e6cb);b(.82,.88,0,.68,.28,.34,IRON,'flr');for(const a of[0,1.32]){b(a,a+.36,.4,.46,.12,.5,c);b(a?a+.32:0,a?a+.36:.04,.46,.88,.12,.5,c);b(a+.06,a+.3,0,.4,.18,.44,mix(c,.5),'flr')}},
 sacks(b,R){for(let i=0;i<2;i++){const a=i*.55,c=pick([0xc9a678,0xd9bd92,0xb8935f],R());b(a,a+.48,0,.5+R()*.1,.03,.42,c);b(a+.07,a+.41,.5,.62,.08,.36,mix(c,.75))}},
 barrel(b,R){b(.02,.56,0,.8,.03,.56,0x9a6a42);for(const y of[.14,.56])b(0,.58,y,y+.07,.01,.58,0x4a4a48,'flr');b(.08,.5,.8,.86,.09,.5,pick([0x7a5238,0x6f9a4e,0xb8bcbc],R()))},
 scale(b){b(.05,.4,0,.12,.05,.4,0xc9503f);b(.16,.28,.12,1.1,.08,.2,0xf1e6cb);b(.08,.36,1.1,1.4,.06,.22,0xc9503f);b(.12,.32,1.14,1.34,.22,.23,0xf6efda,'f')},
 rack(b,R){b(0,1.25,.2,1.3,.05,.12,0x5a4a42);for(let s=0;s<3;s++)for(let i=0;i<4;i++)b(.05+i*.3,.29+i*.3,.28+s*.35,.55+s*.35,.12+(2-s)*.04,.16+(2-s)*.04,pick(MIX,R()),'ft');b(.1,.16,0,.2,.05,.35,IRON);b(1.1,1.16,0,.2,.05,.35,IRON)},
 rack2(b,R){for(const a of[0,1.5])b(a,a+.05,0,1.55,.18,.24,0x8a8f90);b(0,1.55,1.5,1.55,.19,.23,0x8a8f90);for(let i=0;i<6;i++)b(.1+i*.24,.28+i*.24,.55+R()*.25,1.5,.08,.36,pick(MIX,R()),'flr')},
 cratesb(b,R){for(let i=0;i<2;i++){const a=i*.55;b(a,a+.48,0,.32,.04,.4,0xa9805a);for(let k=0;k<3;k++)b(a+.04+k*.14,a+.15+k*.14,.32,.44,.08,.36,pick(MIX,R()))}},
 ladders(b,R){const c=pick([0xc9a06a,0xb8bcbc,0xc9503f],R());for(const a of[0,.42])b(a,a+.06,0,2.2,.05,.12,c);for(let i=1;i<7;i++)b(.06,.42,i*.32,i*.32+.05,.06,.1,c,'ft')},
 bins2(b,R){for(let i=0;i<2;i++)b(i*.5,i*.5+.42,0,.45,.03,.42,pick([0x3f7a93,0xc9503f,0xe0b04a,0xb8bcbc],R()));for(let i=0;i<4;i++)b(.05+i*.2,.09+i*.2,.45,1+R()*.4,.15,.2,0xa9805a,'flr')},
 panes(b){b(0,.95,.05,1.4,.05,.1,0xbfd8dc);b(.08,.88,.1,1.25,.12,.16,0x9fc0c4);b(0,.95,0,.06,.04,.3,WOOD)},
 pipes(b,R){for(let i=0;i<5;i++)b(i*.09,i*.09+.06,0,1.3+R()*.6,.06+(i%2)*.08,.12+(i%2)*.08,pick([0x8a8f90,0xb8733f,0xc9cdc8],R()),'flrt')},
 washer(b,R){b(0,.6,0,.85,.03,.58,pick([0xf1efe6,0xd9d2c4],R()));b(.15,.45,.25,.58,.58,.59,0x5f6a70,'f');b(.05,.55,.72,.8,.58,.59,0x9aa3a0,'f')},
 bales(b,R){for(let i=0;i<2;i++)b(i*.55,i*.55+.5,0,.5+R()*.2,.04,.5,pick([0xe6dcc6,0xc9a678],R()))},
 bolts(b,R){for(let i=0;i<5;i++)b(i*.23,i*.23+.18,0,.9+R()*.3,.08,.28,pick(MIX,R()))},
 chairs2(b,R){for(let i=0;i<2;i++){const a=i*.75,c=pick([0x8a5230,0xc9a06a,0x6a7a5a,0xa9543f],R());b(a,a+.42,.4,.47,.08,.5,c);b(a,a+.42,.47,.95,.06,.11,c);b(a+.04,a+.38,0,.4,.12,.46,mix(c,.6),'flr')}},
 planks(b,R){for(let i=0;i<4;i++)b(i*.18,i*.18+.15,0,1.7+R()*.6,.04,.1,pick([0xc9a06a,0xb8935f,0xd9b48a],R()))},
 rugs(b,R){for(let i=0;i<3;i++)b(i*.28,i*.28+.24,0,1.1+R()*.35,.05,.3,pick([0xa9443a,0x3f5f6f,0xc9a06a,0x6f5a7a],R()))},
 flowers(b,R){for(let i=0;i<4;i++){const a=i*.46,c=pick([0xe8788a,0xf6d060,0xf6efda,0xc95a9a,0xe07a4a,0x9a7ad0],R()),h=i%2?.28:0;b(a+.04,a+.34,0,.3+h,.1,.42,0x8f9698);b(a,a+.38,.3+h,.45+h,.06,.46,0x6f9a4e);b(a+.03,a+.35,.45+h,.6+h,.09,.43,c)}},
 bike(b,R){const c=pick(MIX,R());b.w(.32,.32,.31);b.w(1.36,.32,.31);b(.4,1.26,.6,.65,.2,.24,c);b(.78,.83,.25,.85,.2,.24,c);b(.68,.95,.85,.9,.14,.3,0x2b2a31);b(1.28,1.33,.3,.98,.2,.24,c);b(1.2,1.42,.98,1.02,.04,.42,0x4a4a48);if(R()<.4)b(1.4,1.62,.7,.9,.1,.36,0xc9a06a)},
 bikes(b,R){OUTS.bike(b,R)},
 tyres(b){for(let i=0;i<4;i++)b(.02+(i%2)*.04,.64+(i%2)*.04,i*.21,i*.21+.19,.03,.62,i%2?0x2b2d31:0x33363a)},
 boxes(b,R){b(0,.55,0,.45,.04,.5,0xc9a678);b(.05,.45,.45,.8,.08,.45,0xb8935f);b(.58,.95,0,.35,.05,.42,0xd9bd92)},
 ropes(b){for(let i=0;i<3;i++)b(.02+i*.06,.6-i*.06,i*.12,i*.12+.11,.03+i*.05,.48-i*.05,i%2?0xb8935f:0xc9a678);b(.64,.9,0,.3,.1,.36,0xe07a4a)},
 nets(b,R){b(0,1.4,0,.35,.03,.45,0x4f7a6a);b(.25,1.15,.35,.55,.08,.4,0x5f8a78);for(let i=0;i<4;i++)b(.15+i*.3,.26+i*.3,.38,.5,.38,.48,0xe07a4a)},
 surf(b,R){for(let i=0;i<2;i++)b(i*.4,i*.4+.34,.05,1.9+R()*.2,.06+i*.05,.12+i*.05,pick([0xf6efda,0x7fc0b0,0xf0b04a,0xe8788a],R()))},
 chair(b,R){const c=pick([0x8a5230,0x3f7a93,0xf1e6cb,0xa9543f,0x6f9a72],R());b(.02,.46,.42,.48,.06,.5,c);b(.02,.46,.48,.95,.03,.08,c);b(.06,.42,0,.42,.1,.46,mix(c,.6),'flr')},
 crate(b,R){b(0,.45,0,.3,.03,.36,pick([0x3f6f8a,0xc9503f,0xa9805a],R()))},
 shoes(b,R){for(let i=0;i<2;i++)b(i*.3,i*.3+.1,0,.1,.03,.28,pick([0x3a2f2a,0xc9503f,0x4f7f93],R()));b(0,.55,0,.012,.0,.42,0x7a5a3a,'ft')},
 scooter(b,R){const c=pick(MIX,R());b(0,.75,.1,.15,.14,.26,c);b(.7,.75,.1,.85,.18,.22,c);b.w(.04,.09,.09);b.w(.76,.09,.09);b(.68,.78,.8,.85,.04,.36,0x2b2a31)}
};
function pavement(g,l,P){const F=g.frame(l.c[0],l.c[1]),y=l.y+F0;for(const o of P.out){const m=(o.a0+o.a1)/2,by=l.hood===11?land(F.x+F.ux*m,F.z+F.uz*m)+F0:y,fn=OUTS[o.k];if(!fn)continue;const b=(a0,a1,y0,y1,d0,d1,c,f)=>g.box(F,o.a0+a0,o.a0+a1,by+y0,by+y1,d0,d1,c,{f:f||'flrt'});b.w=(a,yy,r)=>{hex(g,F,o.a0+a,by+yy,r,.23,0x2b2a31);hex(g,F,o.a0+a,by+yy,r*.78,.238,0xb9c4c4)};fn(b,dice(l.seed+o.k.length+(o.r*99|0)),o)}
 if(P.stoop){const[a0,a1,d]=P.stoop;g.box(F,a0,a1,l.y0-.3,y,0,d,0xb8ad9c,{f:'flrt'});}
}
/* ==================== THE WHOLE BUILDING ==================== */
// what only the drawing needs, worked out the first time it is drawn
function ready(l,P){if(P.ground)return;const k=l.k,n=l.c.length,S=P.S;const s=l.seed,r=hs(s,161),w=P.wall;P.dark=((w>>16&255)*.3+(w>>8&255)*.59+(w&255)*.11)<125;P.ground=r<.42||P.over?w:r<.6?mix(w,.85):r<.78&&P.mat!=='timber'?tint(w,0xd6c8ae,.7):r<.9&&P.mat==='paint'?tint(w,P.accent,.5):mix(w,1.08);{const A=l.c.reduce((s,a,i)=>{const b=l.c[(i+1)%n];return s+(k[i]==='s'?hyp(b[0]-a[0],b[1]-a[1])*P.tall:0)},0);P.big=A>90?2:A>42?1:0}P.shade=mix(P.rev,.55);P.trim2=hs(s,162)<.5?mix(P.wall,P.dark?1.18:.88):tint(P.wall,P.trim,.4);P.band=hs(s,163)<.55&&!/gallery|porches/.test(S.up.join())?1:0;P.dado=hs(s,164)<.45?pick([mix(P.ground,.7),0x4f6a70,0x7a4a3f,0x3f5f55,P.accent],hs(s,165)):0;P.dadoh=pick([.45,.7,1.05],hs(s,166));P.grille=!P.B.length&&hs(s,167)<.3;P.band2=hs(s,168)<.55?tint(P.wall,P.accent,.55):0;P.bayc=hs(s,169)<.4?P.trim2:0;P.short=S.id==='classic'||S.id==='offices';P.rise=/gable|crow/.test(P.top)?Math.min(3,Math.max(1.3,l.L*.4)):P.top==='ridge'?clamp(Math.abs(C.area(l.c))/l.L*.2,1.2,2.5):0;P.U=P.over?inset(l.c,[...k].map(c=>c==='s'?-P.over:0)):l.c;
  P.turn=l.c.map((a,i)=>{const b=l.c[(i+1)%n],p=l.c[(i+n-1)%n];if(k[i]!=='s'||k[(i+n-1)%n]!=='s')return 0;const u=[a[0]-p[0],a[1]-p[1]],v=[b[0]-a[0],b[1]-a[1]],lu=hyp(...u)||1,lv=hyp(...v)||1,s=(v[0]*u[1]-v[1]*u[0])/lu/lv,c=(u[0]*v[0]+u[1]*v[1])/lu/lv;return clamp(s/(1+c+.01),0,1.3)})}
function draw(g,l,P,lod){if(P.byHand){P.byHand.draw(g,l,P,lod);return}const near=lod===0,k=l.k,n=l.c.length,y=l.y+F0,Y=l.y+P.h,S=P.S;
 ready(l,P);
 const U=P.U;for(let i=0;i<n;i++){const j=(i+1)%n,F=g.frame(U[i],U[j]),t=k[i];if(F.L<.05)continue;if(t==='p'){party(g,l,P,F,i,lod);continue}if(t==='b'){backside(g,l,P,F,i,lod);continue}
  const F1=P.over?g.frame(l.c[i],l.c[j]):F,q={g,l,P,near,i,F,L:F.L,y,Y,e0:P.turn[i],e1:P.turn[j],dark:P.dark,X:[]};ground({...q,F:F1,L:F1.L});if(P.over)g.quad(F1,[0,y+FH,0],[F1.L,y+FH,0],[F1.L,y+FH,P.over],[0,y+FH,P.over],mix(P.wall,.6));upper(q);if(F.L>1.05)for(const u of S.up)UP[u]&&UP[u](q);const T=CREST[P.top==='rail'?'rail':P.top];if(T)T(q)}
 const H=P.ry!==undefined&&W.INS&&W.INS.hutOf?(lod===0?W.INS.hutOf(l):l.hut):null,T=roof(g,l,P,lod,H);if(T){if(H)hut(g,l,P,lod,H);rooftop(g,l,P,lod,T[0],T[1],H)}
 if(S.up.includes('turret'))turret(g,l,P,lod);if(S.up.includes('vert')&&P.B[0])vertical(g,l,P,lod);if(near)pavement(g,l,P);
 if(P.up){const w=P.up[0],F=g.frame(U[0],U[1]),z=y+P.upf*FH+.34,s=Math.min(.062,(l.L-.8)/g.textW(1,w)),tw=g.textW(s,w)/2+.12,m=S.up.includes('speed')&&P.v[4]<.5?tw+.25:l.L/2;if(!/gallery|porches|bay|loggia/.test(S.up.join())&&!/strip|bigbay|roman|panel/.test(P.win)){if(near){g.rect(F,m-tw,m+tw,z-.02,z+s*5+.08,.13,0xf6efda);g.text(F,m,z+.03,.145,s,w,pick([0x7a2f38,0x2f4a5a,0x2b2a31,0x3f6a4a],P.v[6]),{g:0xffe2a8,gk:hs(l.seed,170)<.4?.5:.0})}else g.rect(F,m-tw,m+tw,z-.02,z+s*5+.08,.13,0xd9cdb8)}}}
// a round corner that stands out over the crossing, with its own little roof
function turret(g,l,P,lod){const n=l.c.length,k=l.k,j=k[1]==='s'?1:k[n-1]==='s'?0:-1;if(j<0||P.turn[j]<.35)return;const a=l.c[j],p=l.c[(j+n-1)%n],b=l.c[(j+1)%n],y=l.y+F0,near=lod===0;const lu=hyp(a[0]-p[0],a[1]-p[1])||1,lv=hyp(b[0]-a[0],b[1]-a[1])||1,ux=(a[0]-p[0])/lu,uz=(a[1]-p[1])/lu,vx=(b[0]-a[0])/lv,vz=(b[1]-a[1])/lv,r=Math.min(1.35,lu*.3,lv*.3),t=r*.52,x=a[0]-ux*t+vx*t,z=a[1]-uz*t+vz*t,m=8,y0=y+FH-.1,y1=y+P.tall*FH+(P.v[3]<.5?.9:.3),c=P.bayc||P.wall,pts=[];const ph=Math.atan2(uz,ux)+Math.PI/8;for(let i=0;i<m;i++)pts.push([x+Math.cos(ph-i*Math.PI/4)*r,z+Math.sin(ph-i*Math.PI/4)*r]);const q={g,l,P,near,i:7};
 for(let i=0;i<m;i++){const A=pts[i],B=pts[(i+1)%m],F=g.frame(A,B),mx=(A[0]+B[0])/2+F.nx*.1,mz=(A[1]+B[1])/2+F.nz*.1;q.F=F;const wid=F.L;if(C.inside(l.c,mx,mz)){g.rect(F,0,wid,l.y+P.h-.2,y1,0,c);continue}g.rect(F,0,wid,y0,y1,0,c);if(near)g.quad(F,[wid*.75,y0-.4,-r*.4],[wid*.25,y0-.4,-r*.4],[0,y0,0],[wid,y0,0],c,{k0:.7});for(let f=1;f<P.tall;f++){const e=y+f*FH;if(near)rect(q,.1,wid-.1,e+.7,e+2.5,.014,P.trim);pane(q,.17,wid-.17,e+.8,e+2.4,near?.028:.03,f,i,1)}if(near)rect(q,0,wid,y1-.3,y1-.1,.016,P.trim)}
 if(near)g.round(x,z,r*.6,r,y0-.5,y0,mix(c,.75),8,{open:1});const h=P.v[4]<.5?1.9:1.1;g.round(x,z,r+.22,.06,y1,y1+h,P.tile,near?8:6,{open:1});if(near){g.block(x,z,.03,.03,1,0,y1+h-.1,y1+h+.8,IRON);g.block(x+.15,z,.18,.012,1,0,y1+h+.4,y1+h+.62,0xd9b45f,{f:'fk'})}}
// a tall sign with the letters one over the other
function vertical(g,l,P,lod){const F=g.frame(l.c[0],l.c[1]),L=l.L,y=l.y+F0,t=P.B[0].sign.length>9?'HOTEL':P.B[0].sign,n=[...t].filter(c=>c!==' ').length,s=Math.min(.12,(P.tall-1.4)*FH/n/6.6),h=n*s*6.6+.3,a=P.side?.5:L-.5,y0=y+FH+.5,c=pick([0x7a2f38,0x2f3f5a,0x2f5a4a,0x2b2a34],P.v[5]),k=pick(NEONS,P.v[6]);g.box(F,a-.09,a+.09,y0,y0+h,.2,1.1,c,{f:'flrtb',s:lod?0:1});if(lod){for(const X of across(g,{...F,x:F.x+F.ux*a,z:F.z+F.uz*a},0,.2,1.1))g.rect({...X,x:X.x+X.nx*.09,z:X.z+X.nz*.09},.3,.6,y0+.3,y0+h-.3,.03,tint(k,c,.4),{g:k,gk:.6});return}
 for(const X of across(g,{...F,x:F.x+F.ux*a,z:F.z+F.uz*a},0,.2,1.1)){const Y={...X,x:X.x+X.nx*.09,z:X.z+X.nz*.09};let i=0;for(const ch of t)if(ch!==' '){g.text(Y,.45,y0+h-.2-(++i)*s*6.6+s*1.2,.015,s,ch,tint(k,0xffffff,.4),{g:k,gk:1})}}for(const u of[.4,h-.4])g.box(F,a-.03,a+.03,y0+u,y0+u+.06,0,.2,IRON,{f:'lrt'})}
/* ==================== YARDS BEHIND ==================== */
const YARD={plan(l,R){const v=[R(),R(),R(),R()],P={h:0,scheme:null,v,wall:0x9a8f80,roof:0x8d9a70,solids:[]};const[a,b]=l.c,L=l.L,F={ux:(b[0]-a[0])/L,uz:(b[1]-a[1])/L},D=Math.abs(C.area(l.c))/L;P.shed=v[0]<.7&&L>4&&D>5?[a[0]+F.ux*1.6+F.uz*(D-1.6),a[1]+F.uz*1.6-F.ux*(D-1.6),F.ux,F.uz]:null;if(P.shed&&[[-1.3,-1],[1.3,-1],[1.3,1],[-1.3,1]].some(([p,q])=>!C.inside(l.c,P.shed[0]+F.ux*p-F.uz*q,P.shed[1]+F.uz*p+F.ux*q)))P.shed=null;/* it has to fit in the yard */if(P.shed)W.SHED?W.SHED.plan(P.sf={x:P.shed[0],z:P.shed[1],ux:F.ux,uz:F.uz,nx:-F.uz,nz:F.ux},l.y+F0,1.2,.9,P.solids,l.c):P.solids.push(ob(P.shed[0],P.shed[1],1.2,.9,F.ux,F.uz,l.y0-1,l.y+F0+2.2));P.tree=v[1]<.75?[a[0]+F.ux*(L-1.8)+F.uz*D*.5,a[1]+F.uz*(L-1.8)-F.ux*D*.5]:null;if(P.tree&&!C.inside(l.c,...P.tree)){/* in its own yard, whichever way round the yard was measured */const q=[a[0]+F.ux*(L-1.8)-F.uz*D*.5,a[1]+F.uz*(L-1.8)+F.ux*D*.5];P.tree=C.inside(l.c,...q)?q:null}if(P.tree)P.solids.push(rod(P.tree[0],P.tree[1],.2,l.y0-1,l.y+3));return P},
 draw(g,l,P,lod){const y=l.y+F0,[a,b]=l.c,c=(b[0]-a[0])/l.L,s=(b[1]-a[1])/l.L,D=Math.abs(C.area(l.c))/l.L,R=dice(l.seed);g.poly(l.c,y+(lod?.045:.02),P.v[2]<.5?0x9a9f7c:0xb0a58f);if(P.shed&&!(!lod&&P.sf&&W.SHED.draw(g,P.sf))){const[x,z]=P.shed;g.block(x,z,1.2,.9,c,s,y,y+2,pick([0x8a7a5c,0x7f8f86,0xa8583c],P.v[3]));g.block(x,z,1.35,1.05,c,s,y+2,y+2.12,0x6a6a62)}if(P.tree){const[x,z]=P.tree,G=pick([0x6f9a4e,0x5f8f55,0x8aa54a],P.v[2]);g.block(x,z,.16,.16,c,s,y,y+2.4,0x7a5a43,{f:'flrk'});g.block(x,z,1.3,1.3,c,s,y+2.2,y+4.1,G,{f:'flrktb',k0:.82,k1:1.08,s:1});if(!lod)g.block(x+.7,z+.5,.8,.8,s,c,y+3,y+4.8,mix(G,1.06),{f:'flrktb',k0:.85,k1:1.08})}if(!lod){const x=a[0]+c*l.L*.5+s*D*.45,z=a[1]+s*l.L*.5-c*D*.45;RT.line(g,x,z,c,s,y,R);RT.garden(g,a[0]+c*l.L*.5+s*1.2,a[1]+s*l.L*.5-c*1.2,c,s,y,R);RT.chair(g,x+c*1.4,z+s*1.4,c,s,y,R)}}};
C.kinds.r=C.kinds.o=C.kinds.t={plan,draw};C.kinds.y=YARD;C.fronts={SHOPS,SCH,WIN,SHOW,UP,CREST,RT,OUTS,cast};
})(typeof window!=='undefined'?window:globalThis);
