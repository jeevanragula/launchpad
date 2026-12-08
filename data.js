(function(){
const mathBook='https://ncert.nic.in/textbook.php?gegp1=0-11';
const scienceBook='https://ncert.nic.in/textbook.php?fecu1=0-12';
const ciet='https://ciet.ncert.gov.in/activity/grade6';
const mathCourse='https://www.khanacademy.org/math/class-6-ncf';
const mathFoundation='https://www.khanacademy.org/math/in-in-math-foundations/in-class-6-math-foundation';
const scienceBookAlt='https://ncert.philoid.app/book/fecu1';
const dikshaMath=[
'https://diksha.gov.in/play/collection/do_3135898415885271041284?contentId=do_3145800137516154881586',
'https://diksha.gov.in/play/collection/do_3135898415885271041284?contentId=do_3145800299033722881610',
'https://diksha.gov.in/play/content/do_314629495641702400179',
'https://diksha.gov.in/play/collection/do_3135898415885271041284?contentId=do_3146295643653734401207',
'https://diksha.gov.in/play/collection/do_3135898415885271041284?contentId=do_31464855997666099211',
'https://diksha.gov.in/play/collection/do_3135898415885271041284?contentId=do_314648581181145088126',
'https://diksha.gov.in/play/collection/do_3135898415885271041284?contentId=do_3146812620247695361203',
'https://diksha.gov.in/play/content/do_314695305782730752184',
'https://diksha.gov.in/play/content/do_3146953752544870401107',
'https://diksha.gov.in/play/content/do_314629563433959424120',
'https://diksha.gov.in/play/content/do_3146394923390402561183',
'https://diksha.gov.in/play/collection/do_3135898415885271041284?contentId=do_31441073693204480017',
'https://diksha.gov.in/play/collection/do_3135898415885271041284?contentId=do_3143861370471219201545',
'https://diksha.gov.in/play/collection/do_3135898415885271041284?contentId=do_3145998152983019521428',
'https://diksha.gov.in/play/collection/do_3135898415885271041284?contentId=do_3146004686335508481478',
'https://diksha.gov.in/play/collection/do_3135898415885271041284?contentId=do_3146004383738757121466',
'https://diksha.gov.in/play/collection/do_3135898415885271041284?contentId=do_3146006059690885121530',
'https://diksha.gov.in/play/collection/do_3135898415885271041284?contentId=do_314601232584671232126',
'https://diksha.gov.in/play/content/do_31460406701010944015530',
'https://diksha.gov.in/play/content/do_3146288989258301441591',
'https://diksha.gov.in/play/content/do_314629612638617600123',
'https://diksha.gov.in/play/content/do_31458709860992614411789',
'https://diksha.gov.in/play/content/do_3146287924356055041489',
'https://diksha.gov.in/play/collection/do_3135898415885271041284?contentId=do_31458709860992614411789',
'https://diksha.gov.in/play/collection/do_3135898415885271041284?contentId=do_314405879175143424177',
'https://diksha.gov.in/play/collection/do_3135898415885271041284?contentId=do_31459405499278131211128',
'https://diksha.gov.in/play/collection/do_3135898415885271041284?contentId=do_3146288720786063361496',
'https://diksha.gov.in/play/collection/do_3135898415885271041284?contentId=do_3146288614036520961331',
'https://diksha.gov.in/play/content/do_3146288940389580801497',
'https://diksha.gov.in/play/collection/do_3135898415885271041284?contentId=do_314648590956740608125',
'https://diksha.gov.in/play/collection/do_3135898415885271041284?contentId=do_31464865968455680013',
'https://diksha.gov.in/play/collection/do_3135898415885271041284?contentId=do_314450362498310144110753',
'https://diksha.gov.in/play/content/do_31459615356214476814067',
'https://diksha.gov.in/play/collection/do_3135898415885271041284?contentId=do_314405897525764096188',
'https://diksha.gov.in/play/collection/do_3135898415885271041284?contentId=do_31429971363444326415490',
'https://diksha.gov.in/play/collection/do_3135898415885271041284?contentId=do_3145800080881254401579',
'https://diksha.gov.in/play/collection/do_3135898415885271041284?contentId=do_31429972697634406415506',
'https://diksha.gov.in/play/collection/do_3135898415885271041284?contentId=do_31429971328632422415707',
'https://diksha.gov.in/play/collection/do_3135898415885271041284?contentId=do_31439585422258995212023',
'https://diksha.gov.in/play/collection/do_3135898415885271041284?contentId=do_31439251350777036812825',
'https://diksha.gov.in/play/collection/do_3135898415885271041284?contentId=do_3145912062577295361179',
'https://diksha.gov.in/play/collection/do_3135898415885271041284?contentId=do_31439585263307161612022',
'https://diksha.gov.in/play/collection/do_3135898415885271041284?contentId=do_3146012199407288321576',
'https://diksha.gov.in/play/content/do_314618919844708352179',
'https://diksha.gov.in/play/content/do_31461891112716697613725',
'https://diksha.gov.in/play/collection/do_3135898415885271041284?contentId=do_3145800204037980161703',
'https://diksha.gov.in/play/collection/do_3135898415885271041284?contentId=do_3143866467960995841436',
'https://diksha.gov.in/play/collection/do_3135898415885271041284?contentId=do_3143866517523251201593',
'https://diksha.gov.in/play/collection/do_3135898415885271041284?contentId=do_3146501120777502721524'
];
const dikshaScience=[
'https://diksha.gov.in/play/collection/do_3135905411962470401499?contentId=do_31394411995405516816050',
'https://diksha.gov.in/play/collection/do_3135905411962470401499?contentId=do_31394412456982118416051',
'https://diksha.gov.in/play/content/do_3146402028646400001348',
'https://diksha.gov.in/play/content/do_3146536471439441921408',
'https://diksha.gov.in/play/content/do_3146394745987153921578',
'https://diksha.gov.in/play/collection/do_3135905411962470401499?contentId=do_31394300795714764814667',
'https://diksha.gov.in/play/collection/do_3135905411962470401499?contentId=do_31464091506271027216',
'https://diksha.gov.in/play/collection/do_3135905411962470401499?contentId=do_31467065594718617611',
'https://diksha.gov.in/play/collection/do_3135905411962470401499?contentId=do_31394412947681280016052',
'https://diksha.gov.in/play/collection/do_3135905411962470401499?contentId=do_3146599215784345601171',
'https://diksha.gov.in/play/content/do_3146747863353098241159',
'https://diksha.gov.in/play/content/do_3146952484348067841169',
'https://diksha.gov.in/play/content/do_3146952484348067841169',
'https://diksha.gov.in/play/collection/do_3135905411962470401499?contentId=do_31394301169323212814666',
'https://diksha.gov.in/play/collection/do_3135905411962470401499?contentId=do_31394301701788467214669',
'https://diksha.gov.in/play/collection/do_3135905411962470401499?contentId=do_31394510855682457616096',
'https://diksha.gov.in/play/content/do_3146015823651307521607',
'https://diksha.gov.in/play/collection/do_3135905411962470401499?contentId=do_31394511482525286416098',
'https://diksha.gov.in/play/content/do_3146742223328133121125',
'https://diksha.gov.in/play/collection/do_3135905411962470401499?contentId=do_31394301372061286414668',
'https://diksha.gov.in/play/collection/do_3135905411962470401499?contentId=do_3145912240903045121202',
'https://diksha.gov.in/play/collection/do_3135905411962470401499?contentId=do_31457157937331404813692',
'https://diksha.gov.in/play/collection/do_3135905411962470401499?contentId=do_3139719489541898241123',
'https://diksha.gov.in/play/collection/do_3135905411962470401499?contentId=do_3139571928871157761542',
'https://diksha.gov.in/play/collection/do_3135905411962470401499?contentId=do_3139648602862714881565'
];
const chapters=[
{ id:'m1',subject:'Mathematics',number:1,title:'Patterns in Mathematics',book:mathBook,course:mathCourse,summary:'Discover how numbers and shapes follow rules, and learn to describe, extend and explain patterns.',topics:[
['Number sequences',['Recognise a sequence','Find the rule between terms','Extend and create number patterns'],dikshaMath[0]],
['Visualising number patterns',['Triangular numbers','Square numbers','Cube numbers','Hexagonal numbers'],dikshaMath[2]],
['Patterns in shapes',['Repeat and grow patterns','Describe a shape sequence','Predict a missing figure'],dikshaMath[7]],
['Relations between sequences',['Compare two sequences','Connect visual and numerical patterns','Explain why a pattern works'],dikshaMath[8]],
['Patterns in everyday life',['Calendar and clock patterns','Repeating designs','Create a pattern puzzle'],null]]},
{ id:'m2',subject:'Mathematics',number:2,title:'Lines and Angles',book:mathBook,course:mathCourse,summary:'Build geometric language and use instruments and paper-folding to explore angles.',topics:[
['Geometrical building blocks',['Point, line, line segment and ray','Parallel and intersecting lines','Name and draw geometric objects'],dikshaMath[9]],
['Understanding angles',['Vertex and arms','Acute, right, obtuse, straight and reflex angles','Identify angles in objects'],dikshaMath[10]],
['Measuring and comparing angles',['Estimate angle size','Use a protractor','Compare and classify angles'],dikshaMath[13]],
['Constructing angles',['Draw a given angle','Bisect an angle by folding','Make a simple paper protractor'],dikshaMath[11]]]},
{ id:'m3',subject:'Mathematics',number:3,title:'Number Play',book:mathBook,course:mathCourse,summary:'Use place value, mental strategies, estimation and playful number puzzles to reason with whole numbers.',topics:[
['Large numbers and place value',['Read and write large numbers','Compare and order numbers','Place value and expanded form'],null],
['Playing with digits',['Digit sums','Palindromic numbers','Kaprekar constant exploration'],dikshaMath[15]],
['Mental mathematics',['Estimation before calculation','Flexible addition and subtraction','Multiplication strategies'],dikshaMath[20]],
['Number puzzles and reasoning',['Supercells','Patterns in clocks and calendars','Collatz sequence exploration'],dikshaMath[14]],
['Operations and properties',['Commutative and associative ideas','Distributive property','Use properties to calculate efficiently'],dikshaMath[18]]]},
{ id:'m4',subject:'Mathematics',number:4,title:'Data Handling and Presentation',book:mathBook,course:mathCourse,summary:'Collect, organise, represent and interpret data using tables, pictographs and bar graphs.',topics:[
['Collecting and organising data',['Ask a statistical question','Tally marks and frequency tables','Sort and classify observations'],dikshaMath[21]],
['Pictographs',['Choose a symbol key','Read a pictograph','Create a pictograph and interpret it'],dikshaMath[22]],
['Bar graphs',['Choose a suitable scale','Read and compare bars','Draw a bar graph from data'],dikshaMath[23]],
['Interpreting data',['Compare categories','Answer multi-step questions','Identify what a graph does not tell us'],dikshaMath[24]]]},
{ id:'m5',subject:'Mathematics',number:5,title:'Prime Time',book:mathBook,course:mathCourse,summary:'Explore factors, multiples, divisibility, prime numbers and prime factorisation.',topics:[
['Factors and multiples',['Factor pairs','Common factors and common multiples','Odd and even numbers'],dikshaMath[25]],
['Divisibility tests',['Tests for 2, 3, 5, 9 and 10','Use divisibility to check a number','Explain why a test works'],dikshaMath[26]],
['Prime and composite numbers',['Prime versus composite','Sieve of Eratosthenes','Prime puzzles'],dikshaMath[28]],
['Prime factorisation',['Write a number as a product of primes','Factor trees','Use prime factors to find HCF and LCM'],dikshaMath[30]]]},
{ id:'m6',subject:'Mathematics',number:6,title:'Perimeter and Area',book:mathBook,course:mathCourse,summary:'Measure boundaries and surfaces, then use patterns to understand formulas for familiar shapes.',topics:[
['Understanding perimeter',['Boundary length','Perimeter of polygons','Perimeter in real-life situations'],dikshaMath[16]],
['Understanding area',['Cover a surface with unit squares','Count squares on a grid','Compare areas'],dikshaMath[31]],
['Area of rectangles and squares',['Build the area formula','Use length × breadth','Solve missing-side problems'],dikshaMath[31]],
['Area and perimeter together',['Same perimeter, different area','Same area, different perimeter','Choose units and estimate'],null]]},
{ id:'m7',subject:'Mathematics',number:7,title:'Fractions',book:mathBook,course:mathCourse,summary:'Represent fractions, compare them and perform operations using visual models and number lines.',topics:[
['Meaning of fractions',['Equal parts of a whole','Numerator and denominator','Fractions greater than one'],null],
['Equivalent fractions',['Equivalent fractions using models','Simplify a fraction','Compare fractions with related denominators'],dikshaMath[34]],
['Comparing and ordering fractions',['Use benchmarks such as 0, 1/2 and 1','Compare unlike denominators','Place fractions on a number line'],dikshaMath[35]],
['Adding and subtracting fractions',['Like denominators','Unlike denominators','Estimate and check an answer'],dikshaMath[36]]]},
{ id:'m8',subject:'Mathematics',number:8,title:'Playing with Constructions',book:mathBook,course:mathCourse,summary:'Use ruler, compass and set squares to construct and investigate geometric figures.',topics:[
['Tools and geometric constructions',['Use ruler and compass safely','Draw circles and arcs','Construct perpendicular and parallel lines'],dikshaMath[40]],
['Constructing shapes',['Squares and rectangles','Parallelograms and trapeziums','Check properties after construction'],dikshaMath[41]],
['Circles and patterns',['Centre, radius and diameter','Construct circles of given radius','Create designs using arcs'],dikshaMath[42]]]},
{ id:'m9',subject:'Mathematics',number:9,title:'Symmetry',book:mathBook,course:mathCourse,summary:'Investigate line symmetry and rotational symmetry in shapes, patterns and the world around us.',topics:[
['Line symmetry',['Lines of symmetry','Fold and test a shape','Complete a symmetric figure'],dikshaMath[7]],
['Rotational symmetry',['Rotation and order','Identify rotational symmetry','Create a rotational pattern'],dikshaMath[7]],
['Symmetry in designs',['Use tiles and motifs','Symmetry in nature and architecture','Explain a design rule'],dikshaMath[7]]]},
{ id:'m10',subject:'Mathematics',number:10,title:'The Other Side of Zero',book:mathBook,course:mathCourse,summary:'Understand negative numbers, represent integers on a number line and reason about their order and operations.',topics:[
['Integers in everyday contexts',['Temperature below zero','Floor levels and elevation','Represent positive and negative quantities'],dikshaMath[45]],
['Ordering integers',['Number line representation','Compare and order integers','Distance from zero'],dikshaMath[46]],
['Adding and subtracting integers',['Addition on a number line','Subtraction as movement','Use patterns to find a rule'],dikshaMath[47]],
['Integer games and problem solving',['Integer snakes and ladders','Multi-step word problems','Explain a strategy'],dikshaMath[48]]]},
{ id:'s1',subject:'Science',number:1,title:'The Wonderful World of Science',book:scienceBook,course:null,summary:'Learn how science begins with curiosity, careful observation, questions, fair tests and evidence.',topics:[
['Science all around us',['Observe everyday phenomena','Ask testable questions','Distinguish observation from inference'],null],
['Exploring and investigating',['Plan a simple investigation','Identify what to change and measure','Record observations clearly'],null],
['Evidence and explanations',['Use evidence to support a claim','Compare explanations','Communicate findings'],null]]},
{ id:'s2',subject:'Science',number:2,title:'Diversity in the Living World',book:scienceBook,course:null,summary:'Explore the variety of plants and animals, their features, habitats and ways of grouping living things.',topics:[
['Exploring biodiversity',['Observe local plants and animals','Describe similarities and differences','Why biodiversity matters'],dikshaScience[0]],
['Grouping plants',['Herbs, shrubs and trees','Roots, stems and leaves','Leaf venation and seed patterns'],dikshaScience[1]],
['Grouping animals',['Body features and movement','Habitats and adaptations','Vertebrates and invertebrates'],dikshaScience[2]],
['Life cycles and conservation',['Seed germination','Life cycles and growth','Endangered species and protection'],dikshaScience[4]]]},
{ id:'s3',subject:'Science',number:3,title:'Mindful Eating: A Path to a Healthy Body',book:scienceBook,course:null,summary:'Understand food groups, nutrients, balanced diets, food labels and healthy everyday choices.',topics:[
['Food and nutrients',['Carbohydrates, proteins and fats','Vitamins and minerals','Water and dietary fibre'],dikshaScience[5]],
['Testing food components',['Test for starch','Test for fats and proteins','Record observations safely'],dikshaScience[6]],
['Balanced diet and health',['Plan a balanced meal','Deficiency diseases','Food choices and food miles'],dikshaScience[7]]]},
{ id:'s4',subject:'Science',number:4,title:'Exploring Magnets',book:scienceBook,course:null,summary:'Investigate magnetic and non-magnetic materials, poles, attraction, repulsion and compasses.',topics:[
['Magnetic and non-magnetic materials',['Test common materials','Sort magnetic and non-magnetic objects','Use magnets safely'],dikshaScience[9]],
['Poles of a magnet',['North and south poles','Like and unlike poles','Where magnetic force is strongest'],dikshaScience[8]],
['Magnets in daily life',['Compass and direction','Magnetic separation','Make a simple magnetic toy'],dikshaScience[10]]]},
{ id:'s5',subject:'Science',number:5,title:'Measurement of Length and Motion',book:scienceBook,course:null,summary:'Measure length with standard units and describe different kinds of motion.',topics:[
['Measuring length',['SI unit of length','Choose suitable measuring tools','Measure curved lines'],dikshaScience[11]],
['Accuracy in measurement',['Avoid parallax error','Use a broken scale','Estimate and record measurements'],dikshaScience[12]],
['Describing motion',['Rectilinear motion','Circular motion','Periodic and oscillatory motion'],null]]},
{ id:'s6',subject:'Science',number:6,title:'Materials Around Us',book:scienceBook,course:null,summary:'Classify materials by observable properties and connect those properties to their uses.',topics:[
['Grouping materials',['Appearance and lustre','Hardness and texture','Transparent, translucent and opaque'],dikshaScience[13]],
['Solubility and floating',['Soluble and insoluble materials','Float or sink','Choose materials for a purpose'],dikshaScience[14]],
['Materials and their sources',['Natural and human-made materials','Fibres and fabrics','Reuse and responsible choices'],dikshaScience[15]]]},
{ id:'s7',subject:'Science',number:7,title:'Temperature and its Measurement',book:scienceBook,course:null,summary:'Distinguish heat from temperature and measure temperature with suitable thermometers.',topics:[
['Understanding temperature',['Hot and cold are relative','Temperature as a measurable quantity','Celsius scale'],dikshaScience[17]],
['Using a thermometer',['Read a thermometer correctly','Measure water temperature','Safety and precautions'],dikshaScience[17]],
['Temperature around us',['Daily temperature records','Compare materials and conditions','Interpret simple temperature data'],null]]},
{ id:'s8',subject:'Science',number:8,title:'A Journey through States of Water',book:scienceBook,course:null,summary:'Investigate solid, liquid and gaseous states of water and the changes between them.',topics:[
['States of water',['Ice, liquid water and water vapour','Particle model introduction','Changes of state'],dikshaScience[18]],
['Evaporation and condensation',['Evaporation in daily life','Condensation on cool surfaces','Factors affecting evaporation'],dikshaScience[18]],
['Water cycle',['Evaporation, condensation and precipitation','Cloud formation and rainfall','Water conservation'],null]]},
{ id:'s9',subject:'Science',number:9,title:'Methods of Separation in Everyday Life',book:scienceBook,course:null,summary:'Choose appropriate techniques to separate mixtures based on their physical properties.',topics:[
['Why mixtures are separated',['Useful and unwanted components','Properties used for separation','Choose a suitable method'],dikshaScience[19]],
['Common separation methods',['Handpicking and threshing','Sieving and winnowing','Sedimentation, decantation and filtration'],dikshaScience[19]],
['Evaporation and multiple steps',['Evaporation to recover dissolved solids','Separate a mixture of sand, salt and iron','Plan a sequence of methods'],dikshaScience[19]]]},
{ id:'s10',subject:'Science',number:10,title:'Living Creatures: Exploring their Characteristics',book:scienceBook,course:null,summary:'Identify characteristics of living organisms, life processes, growth and responses to surroundings.',topics:[
['Living and non-living',['Characteristics of living things','Growth and reproduction','Responding to stimuli'],dikshaScience[21]],
['Movement and response',['Movement in plants and animals','Response to light and touch','Observe and record evidence'],dikshaScience[21]],
['Life cycles',['Stages in an animal life cycle','Metamorphosis','Compare different life cycles'],dikshaScience[22]]]},
{ id:'s11',subject:'Science',number:11,title:'Nature’s Treasures',book:scienceBook,course:null,summary:'Understand natural resources, ecosystems, conservation and responsible use of materials.',topics:[
['Natural resources',['Air, water, soil and forests','Renewable and non-renewable resources','Interdependence in ecosystems'],dikshaScience[22]],
['Reduce, reuse and recycle',['Waste segregation','Recycling paper','Composting and reducing waste'],dikshaScience[23]],
['Protecting the environment',['Local biodiversity','Human impact on ecosystems','Small conservation actions'],dikshaScience[24]]]},
{ id:'s12',subject:'Science',number:12,title:'Beyond Earth',book:scienceBook,course:null,summary:'Explore the Sun, Moon, planets, stars and patterns in the night sky.',topics:[
['The night sky',['Stars and constellations','Apparent movement of the sky','Observe the Moon over time'],null],
['The Solar System',['Sun, planets and dwarf planets','Order and scale of planets','Moons, asteroids and comets'],null],
['Earth in space',['Rotation and day/night','Revolution and seasons','Why we see phases of the Moon'],null]]}
];

const socialBook='https://ncert.nic.in/textbook.php?fees1=1-14';
const englishBook='https://ncert.nic.in/textbook.php?gepr1=ps-2';
chapters.push(
{ id:'ss1',subject:'Social Science',number:1,title:'Locating Places on the Earth',book:socialBook,summary:'Read maps and globes, use directions and coordinates, and understand how location is represented.',topics:[['Maps and globes',['Globe versus map','Physical and political maps','Map symbols and legends'],null],['Directions, scale and distance',['Cardinal directions','Map scale and distance','Use a map to describe a route'],null],['Latitudes and longitudes',['Equator and hemispheres','Latitude and longitude','Locate a place using coordinates and time zones'],null]]},
{ id:'ss2',subject:'Social Science',number:2,title:'Oceans and Continents',book:socialBook,summary:'Explore the major landmasses and oceans and understand their place in Earth’s geography.',topics:[['Continents and oceans',['Seven continents','Five oceans','Locate them on a world map'],null],['Earth’s surface',['Land and water distribution','Continental and ocean features','Compare regions using maps'],null]]},
{ id:'ss3',subject:'Social Science',number:3,title:'Landforms and Life',book:socialBook,summary:'Connect mountains, plateaus, plains and other landforms with climate, settlement and livelihoods.',topics:[['Major landforms',['Mountains, plateaus and plains','Valleys, deserts and coasts','How landforms are formed'],null],['Landforms and people',['Settlement patterns','Food, transport and occupations','How people adapt to environments'],null]]},
{ id:'ss4',subject:'Social Science',number:4,title:'Timeline and Sources of History',book:socialBook,summary:'Understand chronology and use material, written and oral sources to investigate the past.',topics:[['Reading timelines',['Before Common Era and Common Era','Sequence events','Calculate elapsed time'],null],['Sources of history',['Archaeological sources','Inscriptions, manuscripts and coins','Oral histories and evidence'],null],['Interpreting the past',['Compare sources','Separate evidence from assumption','Build a historical explanation'],null]]},
{ id:'ss5',subject:'Social Science',number:5,title:'India, That Is Bharat',book:socialBook,summary:'Explore the names, geographical identity and long historical continuities associated with India.',topics:[['Names and identity',['India, Bharat and historical references','Sources that mention the subcontinent','Understand names in context'],null],['Geographical foundations',['The Indian subcontinent','Natural boundaries and connections','Geography and cultural exchange'],null]]},
{ id:'ss6',subject:'Social Science',number:6,title:'The Beginnings of Indian Civilisation',book:socialBook,summary:'Investigate early settlements and the material evidence of the Indus-Sarasvati or Harappan civilisation.',topics:[['Early settlements',['From villages to towns','Agriculture and crafts','Why settlements developed'],null],['Harappan cities',['Town planning and drainage','Weights, seals and craft production','Trade and exchange'],null],['Learning from artefacts',['What objects can tell us','Archaeological interpretation','Continuity and change'],null]]},
{ id:'ss7',subject:'Social Science',number:7,title:'India’s Cultural Roots',book:socialBook,summary:'Explore ideas, traditions, texts and practices that have shaped India’s cultural heritage.',topics:[['Cultural traditions',['Oral and written traditions','Stories, texts and practices','Regional diversity'],null],['Ideas and philosophies',['Questions about life and society','Schools of thought and teachings','How ideas travel and change'],null]]},
{ id:'ss8',subject:'Social Science',number:8,title:'Unity in Diversity, or Many in the One',book:socialBook,summary:'Understand how languages, food, festivals, art and shared experiences express diversity and belonging.',topics:[['Understanding diversity',['Language, food, clothing and festivals','Regional and local identities','Respectful comparison'],null],['Shared culture and belonging',['Common practices across regions','Cultural exchange','Unity without uniformity'],null]]},
{ id:'ss9',subject:'Social Science',number:9,title:'Family and Community',book:socialBook,summary:'Explore relationships, cooperation, shared responsibilities and the role of communities.',topics:[['Families and relationships',['Different family structures','Care and responsibilities','Changing roles'],null],['Community life',['Shared spaces and institutions','Cooperation and mutual support','Community responses to common needs'],null]]},
{ id:'ss10',subject:'Social Science',number:10,title:'Grassroots Democracy — Part 1: Governance',book:socialBook,summary:'Understand why societies need rules and institutions and how democratic governance works.',topics:[['Why do we need government?',['Collective decisions','Rules, laws and public services','Levels of government'],null],['Democratic participation',['Representation and elections','Rights and responsibilities','Accountability and public voice'],null]]},
{ id:'ss11',subject:'Social Science',number:11,title:'Grassroots Democracy — Part 2: Local Government in Rural Areas',book:socialBook,summary:'Study village-level governance, Gram Sabha and Panchayati Raj institutions.',topics:[['Village governance',['Gram Sabha and Gram Panchayat','Elected representatives','Local decision-making'],null],['Local services and participation',['Water, roads and sanitation','Village development plans','How citizens raise local issues'],null]]},
{ id:'ss12',subject:'Social Science',number:12,title:'Grassroots Democracy — Part 3: Local Government in Urban Areas',book:socialBook,summary:'Explore municipalities, urban services and citizen participation in city governance.',topics:[['Urban local bodies',['Municipal corporation and municipality','Ward and councillor','Local administration'],null],['City services and citizenship',['Waste, water, roads and public spaces','Budgets and civic responsibilities','Participate in neighbourhood improvement'],null]]},
{ id:'ss13',subject:'Social Science',number:13,title:'The Value of Work',book:socialBook,summary:'Recognise different forms of work and understand dignity, contribution and interdependence.',topics:[['Types of work',['Paid and unpaid work','Care work and household work','Skilled and unskilled work'],null],['Dignity and contribution',['Respect for every occupation','Interdependence in society','Fairness and shared responsibility'],null]]},
{ id:'ss14',subject:'Social Science',number:14,title:'Economic Activities Around Us',book:socialBook,summary:'Understand how people produce, distribute and consume goods and services in everyday life.',topics:[['Economic activities',['Production of goods','Providing services','Needs, wants and resources'],null],['How markets connect people',['Buyers and sellers','Transport and exchange','Local livelihoods and supply chains'],null]]},
{ id:'e1',subject:'English',number:1,title:'Fables and Folk Tales',book:englishBook,summary:'Read stories and fables closely, identify a central message and develop expressive reading and writing.',topics:[['A Bottle of Dew',['Sequence events','Character motivation and perseverance','Retell the story in your own words'],null],['The Raven and the Fox',['Fable and moral','Voice, dialogue and inference','Compare the characters’ choices'],null],['Rama to the Rescue',['Plot and problem solving','Clues and prediction','Write a short response'],null]]},
{ id:'e2',subject:'English',number:2,title:'Friendship',book:englishBook,summary:'Explore friendship through stories and poems while building empathy, interpretation and expression.',topics:[['The Unlikely Best Friends',['Character and setting','Friendship across differences','Describe a character with evidence'],null],['A Friend’s Prayer',['Poetic voice and feeling','Meaning and imagery','Read aloud with expression'],null],['The Chair',['Point of view','Inference and humour','Write a personal reflection'],null]]},
{ id:'e3',subject:'English',number:3,title:'Nurturing Nature',book:englishBook,summary:'Read texts about plants, birds and traditional knowledge while developing environmental vocabulary.',topics:[['Neem Baba',['Informational reading','Traditional knowledge and evidence','Summarise key information'],null],['What a Bird Thought',['Speaker and perspective','Observation in nature','Use descriptive language'],null],['Spices That Heal Us',['Fact and explanation','Vocabulary in context','Separate claim from supporting detail'],null]]},
{ id:'e4',subject:'English',number:4,title:'Sports and Wellness',book:englishBook,summary:'Read about sport, resilience and yoga and practise clear spoken and written communication.',topics:[['Change of Heart',['Character development','Conflict and resolution','Write a narrative response'],null],['The Winner',['Theme and motivation','Compare perspectives','Summarise a story'],null],['Yoga — A Way of Life',['Informational text features','Sequence instructions','Explain a healthy habit'],null]]},
{ id:'e5',subject:'English',number:5,title:'Culture and Tradition',book:englishBook,summary:'Explore Indian culture and heritage through descriptive, narrative and reflective texts.',topics:[['Hamara Bharat — Incredible India!',['Descriptive language','Cultural and geographical references','Write a short descriptive paragraph'],null],['The Kites',['Poetic imagery and rhythm','Visualise and interpret','Read with expression'],null],['Ila Sachani: Embroidering Dreams with her Feet',['Biography and chronology','Perseverance and achievement','Write a profile'],null],['National War Memorial',['Purpose and symbolism','Read informational text','Write a respectful reflection'],null]]}
);
const subjects=[
{name:'Mathematics',book:'Ganita Prakash',chapters:10,course:mathCourse},
{name:'Science',book:'Curiosity',chapters:12,course:null},
{name:'Social Science',book:'Exploring Society: India and Beyond',chapters:14,course:null},
{name:'English',book:'Poorvi',chapters:5,course:null}
];
window.LAUNCHPAD_DATA={subjects,chapters,resources:{mathBook,scienceBook,scienceBookAlt,mathCourse,mathFoundation,ciet},curriculumVersion:'NCERT Grade 6 · 2026–27'};
})();