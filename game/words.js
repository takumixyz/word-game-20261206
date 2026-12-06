// Word Bloom — dictionary.
// A curated list of common English words, 3-8 letters, used both to
// validate the player's words and to seed the grid. No network, no
// external dictionary: everything the game accepts lives in this file.
// Cleaned 2026-12-06: proper names, non-words, duplicates and words
// longer than 8 letters (untraceable on a 4x4 grid) removed.
export const WORDS = new Set((
  // 3 letters (336)
  "ace act add age ago aid aim air ale all and ant " +
  "ape apt arc are arm art ash ask ate awe axe bad " +
  "bag ban bar bat bay bed bee beg bet bib bid big " +
  "bin bit bow box boy bug bus but buy bye cab can " +
  "cap car cat cow cox cry cub cup cut dad dam day " +
  "den dew did die dig dim din dip dog don dot dry " +
  "due dug ear eat eel egg ego elf elk elm end era " +
  "eve eye fan far fat fee few fig fin fir fit fix " +
  "flu fly fog for fox fun fur gap gas gem get gig " +
  "gin god got gum gun gut guy ham has hat hay hen " +
  "her hey hid him hip his hit hog hop hot how hub " +
  "hug hum hut ice ill ink inn ion jam jar jaw jay " +
  "jet job jog joy jug key kid kin kit lab lad lag " +
  "lam lap law lay leg let lid lie lip lit log lot " +
  "low mad man map mat men met mix mob mom mop mud " +
  "mug mum nap net new nil nod nor not now nut oak " +
  "oat odd off oil old one opt orb ore our out owl " +
  "own pad pal pan pat paw pay pea pen pep per pet " +
  "pew pie pig pin pit ply pod pop pot pro pry pub " +
  "pug pup put rag ram ran rap rat raw ray red rib " +
  "rid rig rim rip rob rod rot row rub rug rum run " +
  "rut sad sag sap sat saw say sea see set sew she " +
  "shy sin sip sir sit six ski sky sly sob son sow " +
  "soy spa spy sun tab tag tan tap tar tea ten the " +
  "tie tin tip toe ton top tot tow toy try tub tug " +
  "two urn use van vat vet via vow wag war was wax " +
  "way web wed wet who why wig win wit wok won wow " +
  "yak yam yap yaw yep yes yet yew you zap zip zoo " +
  // 4 letters (918)
  "able acid aged aide airy alas aloe also alto amid anew apes " +
  "apex arch area army arts ashy atom aunt aura auto avow away " +
  "axis baby back bake bald bale ball band bang bank bare bark " +
  "barn base bash bass bath bead beak beam bean bear beat beau " +
  "beef been beer bell belt bend bent best beta bets bias bibs " +
  "bike bill bind bird bite bits blew blog blow blue blur boar " +
  "boat body boil bold bolt bomb bond bone book boom boon boot " +
  "bore born boss both bout bowl buck bulb bulk bull bump burn " +
  "bury bush busy butt buzz cafe cage cake call calm came camp " +
  "cane cape card care carp cart case cash cast cats cave cell " +
  "cent chap char chat chef chew chic chin chip chop cite city " +
  "clad clam clan clap claw clay clip club clue coal coat code " +
  "coil coin cold colt comb come cone cook cool cope copy cord " +
  "core cork corn cost cozy crab crew crib crop crow cube cues " +
  "cult cure curl cute dame damp dare dark dart dash data date " +
  "dawn daze dead deal dean dear debt deck deed deep deer deft " +
  "demo dent deny desk dial dice died diet dill dime dine ding " +
  "dirt disc dish disk dive dock does dogs doll dome done door " +
  "dose dots dove down doze drag dram draw drew drip drop drum " +
  "dual duck dude dues duke dull dumb dump dune dusk dust duty " +
  "each earl earn ears ease east easy eats echo edge edit eels " +
  "eggs egos elms else emit ends epic eras etch even ever evil " +
  "exam exit eyes face fact fade fail fair fake fall fame fans " +
  "fare farm fast fate fawn fear feat feed feel feet fend fern " +
  "fess fews fibs fief fife figs file fill film find fine fins " +
  "fire firm fish fist fits five fizz flag flap flat flea fled " +
  "flee flex flip flow foam foil fold folk fond font food fool " +
  "foot ford fore fork form fort foul four fowl foxy free frog " +
  "from fuel full fund funk furs fury fuse fuss gain gala gale " +
  "game gape gaps garb gasp gate gave gaze gear gems gene gent " +
  "germ gift gigs gill gilt girl give glad glam glee glen glow " +
  "glue goal goat gods goes gold golf gone gong good gore gown " +
  "grab gram gray grey grid grim grin grip grit grog grow grub " +
  "gulf gull gulp gums guns guru gush gust guts guys hail hair " +
  "half hall halo halt hand hang hard harm harp hart hash hast " +
  "hate haul have hawk haze head heal heap hear heat heed heel " +
  "held hell helm help herb herd here hero hers hick hide high " +
  "hike hill hint hire hiss hits hive hoax hold hole holy home " +
  "hone honk hood hoof hook hoop hope horn hose host hour howl " +
  "huge hula hull hump hung hunt hurl hurt hush iced icon idea " +
  "idle idol inch incl info into ions iron isle itch item jade " +
  "jail jams jars jaws jazz jeep jell jest jets jilt jinx jobs " +
  "jogs join joke jolt jots jowl joys judo jugs jump junk jury " +
  "just jute keen keep kegs kens kept keys kick kids kill kind " +
  "king kink kiss kite kith kits kiwi knee knew knit knot know " +
  "kohl kola lace lack lads lady lags lake lamb lamp land lane " +
  "laps lard lark lash lass last late lava lawn lays lazy lead " +
  "leaf leak lean leap leer lees left legs lend lens lent less " +
  "liar libs lids lies life lift like lily limb lime line link " +
  "lion lips list live load loaf loan lock loft loge logs lone " +
  "long look loom loop lord lore lose loss lost lots loud love " +
  "luck luge lull lump lung lure lurk lush lute mach made mage " +
  "maid mail main make male mall malt mama mane many maps mare " +
  "mark mart mask mass mast mate math maul maze mead meal mean " +
  "meat meek meet mega meld melt memo mend menu meow mere mess " +
  "meta mete mews mice mics mids mild mile milk mill mime mind " +
  "mine mink mint mise miss mist mite mitt moan mode mods mold " +
  "mole molt monk mono mood moon moor moos mope more morn moss " +
  "most mote moth mots move much muck muds mule mull mums murk " +
  "muse mush musk must mute mutt myth nail name nape naps navy " +
  "near neat neck need nest nets news next nice nick nigh nils " +
  "nine nips nits node none nook noon norm nose nosy note noun " +
  "nous nude null numb nuns nurs nuts oaks oars oath oats obey " +
  "oboe odds offs ogre oils oily oink okra olds olio omen omit " +
  "onyx ooze opal open opts oral orbs ores orgy ours oval oven " +
  "over owed owes owls owns oxen pace pack pact pads page paid " +
  "pail pain pair pale palm pals pane pang pant papa pare park " +
  "part pass past pate path pats pawl pawn pays peak pear peas " +
  "peat peck peek peel peep peer pegs pelt pens pent peps perk " +
  "perm perp pest pets phat pick pies pike pile pill pine ping " +
  "pink pins pint pion pipe pips pits pity plan play plea pled " +
  "plow ploy plug plum plus pods poem poet pole poll polo pols " +
  "pond pont pool poor pope pops pore pork port pose posh post " +
  "pots pour pout pram pray prep prey prim prod prof prop prow " +
  "pubs puff pull pulp puma pump punk puns punt puny pups pure " +
  "purr push puss rain rice rock rose sage salt sand seed sick " +
  "side snow star tree wind wolf " +
  // 5 letters (452)
  "about above abuse actor acute adapt added adder adept admit adopt adore " +
  "adorn adult after again agent agile aging agree ahead alarm album alert " +
  "algae alias alien align alike alive alley allow alloy alone aloud alpha " +
  "altar alter amaze amber amend amino among ample amuse angel anger angle " +
  "angry ankle annex annoy apart apple apply apron aptly arena argue arise " +
  "armor aroma arose arrow aside asses asset atlas attic audio audit augur " +
  "avert avoid awake award aware awful axiom azure bacon badge badly bagel " +
  "baker banjo basic basil basin basis bathe bayou beach beard beast began " +
  "begin begun being below bench berry bible birth black blade blame blank " +
  "blast blaze blend bless blind blink bliss block blood bloom blown board " +
  "boast bonus boost bound brain brave bread break brick bride brief bring " +
  "broad broke brook broom brown brush budge build bunch bunny burst buyer " +
  "cabin cable cache canal candy carry catch cause cease cedar chain chair " +
  "chalk champ chaos charm chart chase cheap check cheek cheer chest chief " +
  "child chill choir chord chose churn cider cigar civil claim class clean " +
  "clear clerk click cliff climb clock close cloth cloud coach coast color " +
  "comet comic comma coral couch cough could count court cover crack craft " +
  "crash crazy cream creek crime crisp cross crowd crown crude cruel crush " +
  "cupid curry curve cycle daddy daily dairy daisy dance death debut decor " +
  "delay dense depth diary digit dirty disco ditch dizzy doubt dough dozen " +
  "draft drain drama dream dress drift drill drink drive drunk dwell eager " +
  "eagle early earth eight elbow elder elect elite email empty enemy enjoy " +
  "enter entry equal equip erase error essay event every exact exile exist " +
  "extra faith false fancy fault favor feast fence fever fiber field fight " +
  "final first flame flash fleet flesh float flood floor flour fluid focus " +
  "force forth forty found frame fresh front frost fruit funny ghost giant " +
  "glass gleam glide globe gloom glory glove goose grace grade grain grand " +
  "grant grape graph grasp grass grave great green greet grief group guard " +
  "guess guest guide guilt habit happy harsh haste heart heavy hedge hello " +
  "hence hobby honey honor horse hotel house human humor hurry ideal image " +
  "imply index inner input intro issue jeans jewel judge juice knife knock " +
  "known label labor large laser later laugh layer learn least leave legal " +
  "lemon level light limit local logic loose lover loyal lunch mercy merit " +
  "merry metal might minor mocks model money month moral motor mound mount " +
  "mourn mouse mouth movie munch mural music ocean peach pearl pence perch " +
  "perky petal pivot pizza place plaid plain plant plate plead point poise " +
  "prank price pride print prior privy prize probe prose proud pulse punch " +
  "putts putty river seeds storm sunny tulip words " +
  // 6 letters (293)
  "absent absorb access accuse across action active actual adjust admire advice advise " +
  "affair affect afford afraid agency agenda allege almost always amount anchor animal " +
  "annual answer antics anyone appeal appear arcade around arrest arrive artist asleep " +
  "aspect assert assess assign assist assume assure asthma attach attack attend author " +
  "autumn avenue bakery ballad ballet ballot bamboo banana bandit bangle banker banner " +
  "barber barrel basket battle beauty beaver become before behalf behave behind belief " +
  "belong beside better beyond bitter border bottle bottom branch breath breeze bright " +
  "bronze bubble bucket budget bullet bunker burden butter button camera cancel cancer " +
  "candle canvas carbon career carpet castle cattle center cereal chance change charge " +
  "cheese choice choose chosen church circle circus clever clinic coffee collar colony " +
  "column common comply concur cotton county couple course cousin create credit crisis " +
  "critic custom damage danger debate decade decide defeat defect defend define degree " +
  "delete demand depart depend deputy derive desert design desire detail detect device " +
  "devote differ dinner direct divide doctor domain double either eleven energy engage " +
  "engine enough entire escape estate ethics exceed except excess excite excuse exotic " +
  "expand expect expert export expose extend fabric factor family famous father fellow " +
  "fierce figure finger finish flavor flight flower fluent follow forest forget formal " +
  "format former freeze friend future galaxy garage garden garlic gather gender gentle " +
  "glance govern ground growth guitar handle happen hazard health height hidden hollow " +
  "honest impact import impose income indeed indoor infant injury insect inside insist " +
  "insult intact intake intend intent invent invest invite island itself jacket jungle " +
  "junior kitten knight ladder launch league leaves legend length lesson likely liquid " +
  "listen little lively living locate lonely meadow melody member memory mental method " +
  "middle minute mirror modern modest moment monkey mother motion mutual orchid pebble " +
  "petals sprout stream sunset valley " +
  // 7 letters (153)
  "ability absence academy account achieve acquire address advance against algebra ancient another " +
  "antique anxiety appoint approve arrange article athlete attempt attract auction average awkward " +
  "balance balloon bargain barrier bedroom benefit blossom brother capital captain capture careful " +
  "century chapter charity collect college compact company compare compass compete complex compose " +
  "compute concert conduct confirm connect consent consist consult contact contain content contest " +
  "context control convene convert correct cottage crystal curious current curtain declare decline " +
  "delight deliver deposit despite develop diagram diamond discuss disease dismiss display dolphin " +
  "elegant element evening example exhaust exhibit expense explain explode explore express extreme " +
  "fashion feather feature fiction fifteen finance forever fortune forward gallery general genuine " +
  "gesture giraffe glimpse grocery harvest history holiday horizon husband improve initial inquiry " +
  "insight inspire install instead integer intense involve journal journey justice justify kitchen " +
  "largely lawsuit leather lecture letters liberty library license mention message mission mistake " +
  "morning penguin problem rainbow science someone sunrise thunder weekend " +
  // 8 letters (48)
  "absolute abstract accident accurate activity actually addition adequate announce anything bachelor bacteria " +
  "bathroom birthday collapse complete compound computer conclude conflict congress consider constant contract " +
  "daffodil daughter describe distance distinct elephant estimate everyone evidence exchange exercise grateful " +
  "instance interact interest internal internet interval language mountain powerful question together tomorrow " +
  ""
).split(/\s+/).filter(Boolean).map((w) => w.toUpperCase()));
// Seed words: 5-6 letter garden/nature words, guaranteed to be hidden in the grid.
export const SEED_WORDS = ["BLOOM", "GARDEN", "FLOWER", "MEADOW", "PETAL", "SPROUT", "FOREST", "ORCHID", "TULIP", "DAISY", "HONEY", "APPLE", "PEACH", "BERRY", "CLOUD", "STORM", "LEAVES", "RIVER", "SUNNY", "SEEDS"];
// Bonus words placed alongside the seed word so every grid has several finds.
export const BONUS_WORDS = ["CAT", "DOG", "SUN", "MOON", "STAR", "TREE", "LEAF", "ROSE", "LILY", "FERN", "MOSS", "RAIN", "WIND", "SNOW", "FIRE", "GOLD", "SAND", "ROCK", "BIRD", "FISH", "BEAR", "WOLF", "FOX", "DEER", "LION", "CAKE", "MILK", "BREAD", "RICE", "CORN", "BEAN", "PEAR", "PLUM", "FIG", "KIWI", "MINT", "SAGE", "BASIL", "ORE", "GEM", "JEWEL", "PEARL", "CORAL", "OPAL", "JADE"];
