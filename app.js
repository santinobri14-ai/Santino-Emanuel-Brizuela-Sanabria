const clubsSeed = [
  { id: 1, name: "Boca Juniors", short: "BOC", division: "Primera", budget: 75, color: "#1e56ad", secondary: "#f5d000", stadium: "La Bombonera", founded: 1905, played: 3, won: 2, drawn: 1, lost: 0, gf: 6, ga: 2 },
  { id: 2, name: "River Plate", short: "RIV", division: "Primera", budget: 82, color: "#f2f2f2", secondary: "#d52131", stadium: "Monumental", founded: 1901, played: 3, won: 2, drawn: 0, lost: 1, gf: 5, ga: 3 },
  { id: 3, name: "Racing Club", short: "RAC", division: "Primera", budget: 48, color: "#78c8ec", secondary: "#ffffff", stadium: "El Cilindro", founded: 1903, played: 3, won: 1, drawn: 2, lost: 0, gf: 4, ga: 2 },
  { id: 4, name: "Independiente", short: "IND", division: "Primera", budget: 42, color: "#d52131", secondary: "#ffffff", stadium: "Libertadores de América", founded: 1905, played: 3, won: 1, drawn: 1, lost: 1, gf: 4, ga: 4 },
  { id: 5, name: "San Lorenzo", short: "SAN", division: "Primera", budget: 35, color: "#20335f", secondary: "#d52131", stadium: "Nuevo Gasómetro", founded: 1908, played: 3, won: 1, drawn: 1, lost: 1, gf: 3, ga: 3 },
  { id: 6, name: "Estudiantes", short: "EST", division: "Primera", budget: 31, color: "#d52131", secondary: "#ffffff", stadium: "UNO", founded: 1905, played: 3, won: 1, drawn: 0, lost: 2, gf: 3, ga: 5 },
  { id: 7, name: "Newell's Old Boys", short: "NOB", division: "Primera", budget: 28, color: "#d52131", secondary: "#181818", stadium: "Coloso Marcelo Bielsa", founded: 1903, played: 3, won: 0, drawn: 2, lost: 1, gf: 2, ga: 4 },
  { id: 8, name: "Rosario Central", short: "RC", division: "Primera", budget: 27, color: "#20335f", secondary: "#f5d000", stadium: "Gigante de Arroyito", founded: 1889, played: 3, won: 0, drawn: 1, lost: 2, gf: 1, ga: 5 }
];

const additionalClubs = [
  ["Primera","Argentinos Juniors","ARG","Estadio Diego Armando Maradona",1904,"#d71920","#ffffff"],
  ["Primera","Atlético Tucumán","ATU","Monumental José Fierro",1902,"#5aa7dc","#ffffff"],
  ["Primera","Banfield","BAN","Florencio Sola",1896,"#0c5b35","#ffffff"],
  ["Primera","Barracas Central","BAR","Claudio Tapia",1904,"#d71920","#ffffff"],
  ["Primera","Belgrano","BEL","Gigante de Alberdi",1905,"#74c6e9","#ffffff"],
  ["Primera","Central Córdoba","CCO","Alfredo Terrera",1919,"#161616","#ffffff"],
  ["Primera","Defensa y Justicia","DYJ","Norberto Tomaghello",1935,"#f9c74f","#1b4a2a"],
  ["Primera","Deportivo Madryn","DMA","Abel Gustavo Sastre",1924,"#f2c94c","#161616"],
  ["Primera","Deportivo Riestra","DRI","Guillermo Laza",1931,"#161616","#ffffff"],
  ["Primera","Gimnasia y Esgrima La Plata","GEL","Juan Carmelo Zerillo",1887,"#1c5e91","#ffffff"],
  ["Primera","Godoy Cruz","GOD","Malvinas Argentinas",1921,"#1c5e91","#ffffff"],
  ["Primera","Huracán","HUR","Tomás Adolfo Ducó",1908,"#d71920","#ffffff"],
  ["Primera","Instituto","INS","Juan Domingo Perón",1918,"#d71920","#ffffff"],
  ["Primera","Lanús","LAN","Ciudad de Lanús",1915,"#7a173a","#ffffff"],
  ["Primera","Platense","PLA","Ciudad de Vicente López",1905,"#5b3a29","#ffffff"],
  ["Primera","Sarmiento","SAR","Eva Perón",1911,"#1c5e91","#ffffff"],
  ["Primera","Talleres","TAL","Mario Alberto Kempes",1913,"#4c4c4c","#ffffff"],
  ["Primera","Tigre","TIG","José Dellagiovanna",1902,"#1c5e91","#ffffff"],
  ["Primera","Unión","UNI","15 de Abril",1907,"#d71920","#ffffff"],
  ["Primera","Vélez Sarsfield","VEL","José Amalfitani",1910,"#1c5e91","#ffffff"],
  ["Primera","Gimnasia y Esgrima Mendoza","GEM","Víctor Legrotaglie",1908,"#161616","#ffffff"],
  ["Primera Nacional","All Boys","ALL","Islas Malvinas",1913,"#161616","#ffffff"],
  ["Primera Nacional","Almagro","ALM","Tres de Febrero",1911,"#1c5e91","#ffffff"],
  ["Primera Nacional","Atlanta","ATL","Don León Kolbowsky",1904,"#f2c94c","#1c5e91"],
  ["Primera Nacional","Arsenal","ARS","Julio Humberto Grondona",1957,"#d71920","#1c5e91"],
  ["Primera Nacional","Brown de Adrogué","BRO","Lorenzo Arandilla",1945,"#1c5e91","#ffffff"],
  ["Primera Nacional","Chacarita Juniors","CHA","Chacarita Juniors",1906,"#d71920","#161616"],
  ["Primera Nacional","Chaco For Ever","CHF","Juan Alberto García",1913,"#161616","#ffffff"],
  ["Primera Nacional","Colón","COL","Brigadier Estanislao López",1905,"#d71920","#161616"],
  ["Primera Nacional","Defensores de Belgrano","DBE","Juan Pasquale",1906,"#d71920","#161616"],
  ["Primera Nacional","Defensores Unidos","DUN","Gigante de Cadillac",1914,"#d71920","#ffffff"],
  ["Primera Nacional","Deportivo Madryn","DMA","Abel Gustavo Sastre",1924,"#f2c94c","#161616"],
  ["Primera Nacional","Estudiantes de Río Cuarto","ERC","Ciudad de Río Cuarto",1912,"#161616","#ffffff"],
  ["Primera Nacional","Ferro Carril Oeste","FCO","Arquitecto Ricardo Etcheverri",1904,"#1c5e91","#ffffff"],
  ["Primera Nacional","Gimnasia y Tiro","GYT","El Gigante del Norte",1902,"#1c5e91","#ffffff"],
  ["Primera Nacional","Guillermo Brown","GBR","Raúl Conti",1945,"#1c5e91","#ffffff"],
  ["Primera Nacional","Los Andes","LAN","Eduardo Gallardón",1917,"#d71920","#ffffff"],
  ["Primera Nacional","Nueva Chicago","NCH","República de Mataderos",1911,"#161616","#1c5e91"],
  ["Primera Nacional","Patronato","PAT","Presbítero Bartolomé Grella",1931,"#d71920","#161616"],
  ["Primera Nacional","Quilmes","QUI","Centenario",1887,"#1c5e91","#ffffff"],
  ["Primera Nacional","Racing de Córdoba","RAC","Miguel Sancho",1924,"#1c5e91","#ffffff"],
  ["Primera Nacional","San Martín de Tucumán","SMT","La Ciudadela",1909,"#d71920","#ffffff"],
  ["Primera Nacional","Temperley","TEM","Alfredo Beranger",1912,"#83cee6","#161616"],
  ["Primera Nacional","Tristán Suárez","TSU","20 de Octubre",1929,"#1c5e91","#ffffff"],
  ["Primera Nacional","Agropecuario","AGR","Ofelia Rosenzuaig",1955,"#1c5e91","#ffffff"],
  ["Primera Nacional","Almirante Brown","ALB","Fragata Presidente Sarmiento",1922,"#161616","#f2c94c"],
  ["Primera Nacional","Central Norte","CNO","Padre Ernesto Martearena",1921,"#161616","#ffffff"],
  ["Primera Nacional","Deportivo Maipú","DMA","Higinio Sperdutti",1927,"#161616","#ffffff"],
  ["Primera Nacional","Deportivo Morón","DMO","Nuevo Francisco Urbano",1947,"#d71920","#ffffff"],
  ["Primera Nacional","Gimnasia y Esgrima Jujuy","GEJ","23 de Agosto",1931,"#1c5e91","#ffffff"],
  ["Primera Nacional","Sarmiento de Junín","SAR","Eva Perón",1911,"#1c5e91","#ffffff"],
  ["Primera Nacional","Talleres de Remedios de Escalada","TRE","Pablo Comelli",1906,"#d71920","#ffffff"],
  ["Primera Nacional","Mitre","MIT","José y Antonio Castillo",1919,"#f2c94c","#161616"],
  ["B Metropolitana","Acassuso","ACA","La Quema",1922,"#1c5e91","#ffffff"],
  ["B Metropolitana","Argentino de Quilmes","AQI","Argentino de Quilmes",1899,"#83cee6","#ffffff"],
  ["B Metropolitana","Cañuelas","CAN","Jorge Alfredo Arín",1911,"#d71920","#ffffff"],
  ["B Metropolitana","Comunicaciones","COM","Alfredo Ramos",1931,"#d71920","#161616"],
  ["B Metropolitana","Deportivo Armenio","DAR","Armenio",1962,"#d71920","#ffffff"],
  ["B Metropolitana","Deportivo Español","DES","Estadio Nueva España",1956,"#d71920","#ffffff"],
  ["B Metropolitana","Deportivo Laferrere","DLF","José María Moraños",1956,"#1c5e91","#ffffff"],
  ["B Metropolitana","Flandria","FLA","Carlos V",1941,"#f2c94c","#1c5e91"],
  ["B Metropolitana","Justo José de Urquiza","JJU","Ramón Roque Martín",1936,"#d71920","#ffffff"],
  ["B Metropolitana","Los Andes","LAN","Eduardo Gallardón",1917,"#d71920","#ffffff"],
  ["B Metropolitana","Real Pilar","RPI","Carlos Barraza",2017,"#1c5e91","#ffffff"],
  ["B Metropolitana","San Miguel","SMI","Malvinas Argentinas",1922,"#1c5e91","#ffffff"],
  ["B Metropolitana","Sportivo Italiano","SPI","República de Italia",1955,"#1c5e91","#ffffff"],
  ["B Metropolitana","Villa Dálmine","VDM","El Coliseo de Campana",1935,"#d71920","#ffffff"],
  ["B Metropolitana","Villa San Carlos","VSC","Genacio Sálice",1925,"#1c5e91","#ffffff"],
  ["B Metropolitana","UAI Urquiza","UAI","Monumental de Villa Lynch",1956,"#1c5e91","#ffffff"],
  ["B Metropolitana","Sacachispas","SAC","Beto Larrosa",1948,"#f2c94c","#7a173a"],
  ["B Metropolitana","Dock Sud","DSU","De Los Inmigrantes",1916,"#d71920","#ffffff"],
  ["B Metropolitana","Liniers","LIN","Juan Antonio Arias",1931,"#1c5e91","#ffffff"],
  ["Federal A","Argentino de Merlo","AME","Argentino de Merlo",1929,"#d71920","#ffffff"],
  ["Federal A","Cipolletti","CIP","La Visera de Cemento",1926,"#161616","#ffffff"],
  ["Federal A","Germinal","GER","El Fortín",1922,"#f2c94c","#161616"],
  ["Primera","Independiente Rivadavia","IRV","Bautista Gargantini",1913,"#1c5e91","#ffffff"],
  ["Federal A","Juventud Antoniana","JUA","Fray Honorato Pistoia",1916,"#1c5e91","#ffffff"],
  ["Federal A","Olimpo","OLI","Roberto Carminatti",1910,"#161616","#ffffff"],
  ["Federal A","San Martín de Mendoza","SMM","La Barbarita",1927,"#d71920","#ffffff"],
  ["Federal A","Sportivo Belgrano","SBE","Oscar C. Boero",1919,"#1c5e91","#ffffff"],
  ["Federal A","Sportivo Las Parejas","SLP","Fortín de las Parejas",1922,"#d71920","#ffffff"],
  ["Federal A","Sol de Mayo","SDM","Sol de Mayo",1920,"#1c5e91","#ffffff"],
  ["Federal A","Villa Mitre","VMI","El Fortín",1922,"#1c5e91","#ffffff"],
  ["Federal A","Sarmiento de Resistencia","SAO","Centenario",1910,"#d71920","#ffffff"],
  ["Primera C","Claypole","CLA","Rodolfo Vicente Capocasa",1923,"#d71920","#ffffff"],
  ["Primera C","Defensores Cambaceres","CAM","12 de Octubre",1921,"#d71920","#ffffff"],
  ["Primera C","Deportivo Merlo","DME","José Manuel Moreno",1954,"#d71920","#ffffff"],
  ["Primera C","Excursionistas","EXC","Excursionistas",1910,"#161616","#ffffff"],
  ["Primera C","General Lamadrid","LAM","Enrique Sexto",1937,"#1c5e91","#ffffff"],
  ["Primera C","Ituzaingó","ITU","Carlos Sacaan",1912,"#1c5e91","#ffffff"],
  ["Primera C","Leandro N. Alem","LNA","Leandro N. Alem",1929,"#1c5e91","#ffffff"],
  ["Primera C","Lugano","LUG","José María Moraños",1931,"#1c5e91","#ffffff"],
  ["Primera C","Muñiz","MUN","La Cantera",1932,"#1c5e91","#ffffff"],
  ["Primera C","Puerto Nuevo","PNU","Municipal de Campana",1937,"#d71920","#ffffff"],
  ["Primera C","Sportivo Barracas","SBA","República de Lafinur",1913,"#d71920","#ffffff"],
  ["Primera C","Yupanqui","YUP","La Paternal",1935,"#d71920","#ffffff"]
];

const firstNationalClubs = [
  ["Agropecuario","AGR","Carlos Sara",2014,"#1c5e91","#ffffff"],
  ["Aldosivi","ALD","José María Minella",1953,"#f0c419","#2e7b5b"],
  ["All Boys","ALL","Islas Malvinas",1913,"#161616","#ffffff"],
  ["Almagro","ALM","Tres de Febrero",1911,"#1c5e91","#ffffff"],
  ["Alte. Brown","ALB","Fragata Presidente Sarmiento",1922,"#161616","#f2c94c"],
  ["Arsenal","ARS","Julio Humberto Grondona",1957,"#d71920","#1c5e91"],
  ["Central Norte","CNO","Padre Ernesto Martearena",1921,"#161616","#ffffff"],
  ["Chaco For Ever","CHF","Juan Alberto García",1913,"#161616","#ffffff"],
  ["Deportivo Morón","DMO","Nuevo Francisco Urbano",1947,"#d71920","#ffffff"],
  ["Excursionistas","EXC","Excursionistas",1910,"#161616","#ffffff"],
  ["Ferro Carril Oeste","FCO","Arquitecto Ricardo Etcheverri",1904,"#1c5e91","#ffffff"],
  ["Gimnasia y Esgrima (Jujuy)","GEJ","23 de Agosto",1931,"#1c5e91","#ffffff"],
  ["CA Mitre","MIT","José y Antonio Castillo",1919,"#f2c94c","#161616"],
  ["Patronato","PAT","Presbítero Bartolomé Grella",1931,"#d71920","#161616"],
  ["Quilmes","QUI","Centenario",1887,"#1c5e91","#ffffff"],
  ["San Martín (San Juan)","SMS","Hilario Sánchez",1907,"#1c5e91","#ffffff"],
  ["Racing (Córdoba)","RAC","Miguel Sancho",1924,"#1c5e91","#ffffff"],
  ["Temperley","TEM","Alfredo Beranger",1912,"#83cee6","#161616"],
  ["Atlanta","ATL","Don León Kolbowsky",1904,"#f2c94c","#1c5e91"],
  ["Atlético Rafaela","ARA","Nuevo Monumental",1907,"#1c5e91","#ffffff"],
  ["Chacarita Juniors","CHA","Chacarita Juniors",1906,"#d71920","#161616"],
  ["Cipolletti","CIP","La Visera de Cemento",1926,"#161616","#ffffff"],
  ["Ciudad de Bolívar","CDB","Municipal Eva Perón",1923,"#1c5e91","#ffffff"],
  ["Colegiales","COL","Libertarios Unidos",1909,"#1c5e91","#ffffff"],
  ["Colón","COL","Brigadier Estanislao López",1905,"#d71920","#161616"],
  ["Defensores de Belgrano","DBE","Juan Pasquale",1906,"#d71920","#161616"],
  ["San Martín (Formosa)","SMF","17 de Octubre",1926,"#d71920","#ffffff"],
  ["Deportivo Maipú","DMA","Higinio Sperdutti",1927,"#161616","#ffffff"],
  ["Estudiantes (Río Cuarto)","ERC","Ciudad de Río Cuarto",1912,"#161616","#ffffff"],
  ["Estudiantes (Buenos Aires)","EBA","Ciudad de Caseros",1898,"#161616","#ffffff"],
  ["Gimnasia y Tiro","GYT","El Gigante del Norte",1902,"#1c5e91","#ffffff"],
  ["Los Andes","LAN","Eduardo Gallardón",1917,"#d71920","#ffffff"],
  ["Midland","MID","Ciudad de Libertad",1914,"#1c5e91","#ffffff"],
  ["San Martín (Tucumán)","SMT","La Ciudadela",1909,"#d71920","#ffffff"],
  ["San Telmo","STE","Dr. Osvaldo Baletto",1904,"#1c5e91","#ffffff"],
  ["Tristán Suárez","TSU","20 de Octubre",1929,"#1c5e91","#ffffff"]
];

const metropolitanBClubs = [
  ["Acassuso","ACA","La Quema",1922,"#1c5e91","#ffffff"],
  ["Argentino de Merlo","AME","Argentino de Merlo",1929,"#d71920","#ffffff"],
  ["Argentino de Quilmes","AQI","Argentino de Quilmes",1899,"#83cee6","#ffffff"],
  ["Berazategui","BER","Norman Lee",1975,"#f2c94c","#1c5e91"],
  ["Brown de Adrogué","BRO","Lorenzo Arandilla",1945,"#1c5e91","#ffffff"],
  ["Comunicaciones","COM","Alfredo Ramos",1931,"#d71920","#161616"],
  ["Defensores Unidos","DUN","Gigante de Cadillac",1914,"#d71920","#ffffff"],
  ["Deportivo Armenio","DAR","Armenio",1962,"#d71920","#ffffff"],
  ["Camioneros","CAM","Hugo Moyano",2009,"#1c5e91","#ffffff"],
  ["Deportivo Laferrere","DLF","José María Moraños",1956,"#1c5e91","#ffffff"],
  ["Deportivo Merlo","DME","José Manuel Moreno",1954,"#d71920","#ffffff"],
  ["Dock Sud","DSU","De Los Inmigrantes",1916,"#d71920","#ffffff"],
  ["Flandria","FLA","Carlos V",1941,"#f2c94c","#1c5e91"],
  ["Liniers","LIN","Juan Antonio Arias",1931,"#1c5e91","#ffffff"],
  ["Luján","LUJ","Municipal de Luján",1934,"#1c5e91","#ffffff"],
  ["Nueva Chicago","NCH","República de Mataderos",1911,"#161616","#1c5e91"],
  ["Real Pilar","RPI","Carlos Barraza",2017,"#1c5e91","#ffffff"],
  ["San Martín de Burzaco","SMB","Francisco Boga",1954,"#d71920","#ffffff"],
  ["San Miguel","SMI","Malvinas Argentinas",1922,"#1c5e91","#ffffff"],
  ["Sportivo Italiano","SPI","República de Italia",1955,"#1c5e91","#ffffff"],
  ["Talleres de Remedios de Escalada","TRE","Pablo Comelli",1906,"#d71920","#ffffff"],
  ["Villa Dálmine","VDM","El Coliseo de Campana",1935,"#d71920","#ffffff"],
  ["Villa San Carlos","VSC","Genacio Sálice",1925,"#1c5e91","#ffffff"]
];

const primeraCClubs = [
  ["Cañuelas","CAN","Jorge Alfredo Arín",1911,"#d71920","#ffffff"],
  ["Argentino de Rosario","ARO","José Martín Olaeta",1912,"#1c5e91","#ffffff"],
  ["Deportivo Español","DES","Estadio Nueva España",1956,"#d71920","#ffffff"],
  ["Club Atlético Deportivo Paraguayo","CAP","Paraguayo",1928,"#d71920","#ffffff"],
  ["Estrella del Sur","EDS","Estrella del Sur",1909,"#1c5e91","#ffffff"],
  ["Fénix","FEN","Estadio Municipal de Pilar",1948,"#1c5e91","#ffffff"],
  ["General Lamadrid","LAM","Enrique Sexto",1937,"#1c5e91","#ffffff"],
  ["Leandro N. Alem","LNA","Leandro N. Alem",1929,"#1c5e91","#ffffff"],
  ["Lugano","LUG","José María Moraños",1931,"#1c5e91","#ffffff"],
  ["Mercedes","MER","Mercedes",2009,"#1c5e91","#ffffff"],
  ["Ituzaingó","ITU","Carlos Sacaan",1912,"#1c5e91","#ffffff"],
  ["UAI Urquiza","UAI","Monumental de Villa Lynch",1956,"#1c5e91","#ffffff"],
  ["Victoriano Arenas","VAR","Saturnino Moure",1928,"#1c5e91","#ffffff"],
  ["Sportivo Barracas","SBA","República de Lafinur",1913,"#d71920","#ffffff"],
  ["Barrancas","BAR","Barrancas",2016,"#1c5e91","#ffffff"],
  ["Central Córdoba (Rosario)","CCR","Central Córdoba",1906,"#161616","#ffffff"],
  ["Central Ballester","CBL","Central Ballester",1997,"#1c5e91","#ffffff"],
  ["Centro Español","CES","Centro Español",1958,"#d71920","#ffffff"],
  ["Atlas","ATL","Ricardo Puga",1951,"#1c5e91","#ffffff"],
  ["Claypole","CLA","Rodolfo Vicente Capocasa",1923,"#d71920","#ffffff"],
  ["Defensores Cambaceres","CAM","12 de Octubre",1921,"#d71920","#ffffff"],
  ["El Porvenir","POR","Gildo Francisco Ghersinich",1915,"#161616","#ffffff"],
  ["JJ Urquiza","JJU","Ramón Roque Martín",1936,"#d71920","#ffffff"],
  ["Juventud Unida","JUS","Ciudad de San Miguel",1971,"#1c5e91","#ffffff"],
  ["Leones de Rosario","LDR","Leones de Rosario",2004,"#1c5e91","#ffffff"],
  ["Puerto Nuevo","PNU","Municipal de Campana",1937,"#d71920","#ffffff"],
  ["Sacachispas","SAC","Beto Larrosa",1948,"#f2c94c","#7a173a"],
  ["Yupanqui","YUP","La Paternal",1935,"#d71920","#ffffff"]
];

clubsSeed.push(...additionalClubs.filter(c => c[0] !== "Primera Nacional" && c[0] !== "B Metropolitana" && c[0] !== "Primera C" && c[0] !== "Federal A").map((c, i) => ({
  id: 100 + i,
  name: c[1],
  short: c[2],
  division: c[0],
  stadium: c[3],
  founded: c[4],
  color: c[5],
  secondary: c[6],
  budget: 8 + (i % 12),
  played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0
})));

clubsSeed.push(...firstNationalClubs.map((c, i) => ({
  id: 300 + i,
  name: c[0],
  short: c[1],
  division: "Primera Nacional",
  stadium: c[2],
  founded: c[3],
  color: c[4],
  secondary: c[5],
  budget: 8 + (i % 10),
  played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0
})));

clubsSeed.push(...metropolitanBClubs.map((c, i) => ({
  id: 400 + i,
  name: c[0],
  short: c[1],
  division: "B Metropolitana",
  stadium: c[2],
  founded: c[3],
  color: c[4],
  secondary: c[5],
  budget: 6 + (i % 8),
  played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0
})));

clubsSeed.push(...primeraCClubs.map((c, i) => ({
  id: 500 + i,
  name: c[0],
  short: c[1],
  division: "Primera C",
  stadium: c[2],
  founded: c[3],
  color: c[4],
  secondary: c[5],
  budget: 5 + (i % 6),
  played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0
})));

clubsSeed.push({
  id: 600,
  name: "Argentino Juvenil Club",
  short: "AJC",
  division: "Primera C",
  stadium: "Por definir",
  founded: new Date().getFullYear(),
  color: "#1c5e91",
  secondary: "#ffffff",
  budget: 5,
  played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0
});

clubsSeed.push({
  id: 601,
  name: "Tolosano",
  short: "TOL",
  division: "Primera C",
  stadium: "Por definir",
  founded: new Date().getFullYear(),
  color: "#1c5e91",
  secondary: "#ffffff",
  budget: 5,
  played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0
});

const playersSeed = [
  { id: 1, name: "Miguel Merentiel", clubId: 1, position: "Delantero", age: 29, overall: 78, marketValue: 8.5, goals: 12, assists: 5 },
  { id: 2, name: "Franco Mastantuono", clubId: 2, position: "Extremo", age: 17, overall: 82, marketValue: 22, goals: 8, assists: 9 },
  { id: 3, name: "Facundo Cambeses", clubId: 3, position: "Arquero", age: 27, overall: 76, marketValue: 6, goals: 0, assists: 1 },
  { id: 4, name: "Álex Vigo", clubId: 4, position: "Defensor", age: 24, overall: 74, marketValue: 4.2, goals: 1, assists: 3 },
  { id: 5, name: "Adam Bareiro", clubId: 5, position: "Delantero", age: 29, overall: 75, marketValue: 5.1, goals: 10, assists: 2 },
  { id: 6, name: "Gabriel Neves", clubId: 6, position: "Mediocampo", age: 28, overall: 77, marketValue: 7.8, goals: 4, assists: 6 },
  { id: 7, name: "Juan Carlos García", clubId: 7, position: "Mediocampo", age: 22, overall: 71, marketValue: 3.5, goals: 3, assists: 4 },
  { id: 8, name: "Jaminton Campaz", clubId: 8, position: "Extremo", age: 25, overall: 73, marketValue: 4.8, goals: 5, assists: 7 }
];

const suppliedRanking = {
  "Primera": [
    ["Boca Juniors",32,21,7,4,23,46,23,["G","G","E","G","G"]],["Rosario Central",32,18,8,6,18,46,28,["G","G","E","G","G"]],
    ["Argentinos Juniors",32,17,9,6,10,37,27],["Independiente Rivadavia",32,16,9,7,11,50,39],
    ["Gimnasia y Esgrima La Plata",32,17,6,9,5,44,39],["Vélez Sarsfield",32,14,14,4,14,32,18],
    ["River Plate",32,17,4,11,17,43,26],["Instituto",32,16,7,9,11,43,32],
    ["Lanús",32,13,11,8,10,37,27],["Belgrano",32,13,10,9,6,34,28],
    ["Estudiantes",32,13,8,11,11,40,29],["Barracas Central",32,12,11,9,4,28,24],
    ["Independiente",32,12,11,9,3,39,36],["Defensa y Justicia",32,12,11,9,3,39,36],
    ["Huracán",32,11,11,10,2,31,29],["Unión",32,11,9,12,4,44,40],
    ["Gimnasia y Esgrima Mendoza",32,11,8,13,-7,39,46],["San Lorenzo",32,10,11,11,-7,30,37],
    ["Sarmiento",32,12,4,16,-8,44,52],["Tigre",32,9,12,11,3,31,28],
    ["Talleres",32,10,9,13,-2,36,38],["Newell's Old Boys",32,8,14,10,-9,40,49],
    ["Racing Club",32,9,9,14,-6,39,45],["Platense",32,8,12,12,-7,35,42],
    ["Banfield",32,8,9,15,-9,44,53],["Atlético Tucumán",32,7,11,14,-6,37,43],
    ["Central Córdoba",32,6,9,17,-24,34,58],["Deportivo Riestra",32,3,14,15,-15,31,46],
    ["Aldosivi",32,3,10,19,-23,45,68],["Estudiantes de Río Cuarto",32,3,5,24,-32,47,79]
  ],
  "Primera Nacional · Zona A": [
    ["Godoy Cruz",36,19,9,8,20,33,13],["Ferro",36,19,9,8,20,33,13],
    ["Deportivo Morón",36,18,7,11,16,33,17],["Deportivo Madryn",36,16,12,8,20,31,11],
    ["Colón",36,16,12,8,18,31,13],["Almirante Brown",36,13,12,11,4,30,26],
    ["Ciudad de Bolívar",36,13,12,11,-3,30,33],["Estudiantes de Buenos Aires",36,13,10,13,3,35,32],
    ["Chaco For Ever",36,12,10,14,2,39,37],["Los Andes",36,9,16,11,1,27,26],
    ["All Boys",36,8,17,11,-8,22,30],["San Telmo",36,10,11,15,-11,30,41],
    ["Mitre",36,8,16,12,-11,31,42],["Racing de Córdoba",36,10,10,16,-13,32,45],
    ["Defensores de Belgrano",36,8,15,13,-9,34,43],["Central Norte",36,7,17,12,-9,32,41],
    ["Acassuso",36,8,11,17,-10,25,35],["San Miguel",36,6,15,15,-15,27,42]
  ],
  "Primera Nacional · Zona B": [
    ["Tristán Suárez",36,16,16,4,18,41,23],["Atlanta",36,19,5,12,8,34,26],
    ["Temperley",36,16,13,7,12,33,21],["Gimnasia y Esgrima Jujuy",36,16,10,10,4,49,45],
    ["Midland",36,15,10,11,14,32,18],["Deportivo Maipú",36,14,10,12,9,34,25],
    ["Colegiales",36,14,10,12,4,32,28],["Gimnasia y Tiro",36,14,10,12,2,35,33],
    ["San Martín de San Juan",36,13,12,11,6,36,30],["San Martín de Tucumán",36,11,14,11,2,37,35],
    ["Atlético Rafaela",36,12,11,13,-6,35,41],["Agropecuario",36,12,10,14,-8,39,47],
    ["Quilmes",36,12,9,15,3,30,27],["Chacarita Juniors",36,12,6,18,-6,35,41],
    ["Almagro",36,11,9,16,-11,34,45],["Patronato",36,7,17,12,-6,35,41],
    ["Nueva Chicago",36,9,10,17,-11,26,37],["Güemes",36,6,9,21,-34,28,62]
  ],
  "B Metropolitana": [
    ["Excursionistas",42,24,9,9,36,69,33],["Arsenal",42,21,14,7,28,56,28],
    ["Sportivo Italiano",42,20,12,10,15,48,33],["Talleres de Remedios de Escalada",42,20,11,11,19,46,27],
    ["Camioneros",42,19,13,10,15,50,35],["Villa Dálmine",42,18,14,10,12,40,28],
    ["Real Pilar",42,18,12,12,4,45,41],["Deportivo Armenio",42,17,12,13,3,43,40],
    ["Comunicaciones",42,15,15,12,5,40,35],["Deportivo Laferrere",42,15,14,13,-2,51,53],
    ["Villa San Carlos",42,12,15,15,-5,41,46],["San Martín de Burzaco",42,12,15,15,-6,43,49],
    ["Argentino de Merlo",42,13,11,18,-6,39,45],["Flandria",42,13,10,19,-10,40,50],
    ["Deportivo Merlo",42,11,16,15,-15,40,55],["Liniers",42,11,15,16,-7,36,43],
    ["Argentino de Quilmes",42,10,17,15,-8,33,41],["Dock Sud",42,11,14,17,-9,42,51],
    ["Defensores Unidos",42,10,16,16,-6,35,41],["Brown de Adrogué",42,10,16,16,-12,26,38],
    ["UAI Urquiza",42,8,21,13,-10,28,38],["Ituzaingó",42,11,4,27,-41,28,69]
  ],
  "Primera C · Zona A": [
    ["Berazategui",32,13,12,7,16,40,24],["Sacachispas",32,14,8,10,7,26,19],
    ["Estrella del Sur",32,12,12,8,3,30,27],["Centro Español",32,12,11,9,13,30,17],
    ["Mercedes",32,12,11,9,7,24,17],["Victoriano Arenas",32,11,14,7,7,19,12],
    ["Lugano",32,11,13,8,6,29,23],["Juventud Unida",32,12,9,11,6,33,27],
    ["Puerto Nuevo",32,10,11,11,-6,36,42],["Defensores Cambaceres",32,9,9,14,-9,34,43],
    ["JJ Urquiza",32,7,14,11,-5,26,31],["Club Atlético Deportivo Paraguayo",32,7,11,14,-18,41,59],
    ["Leandro N. Alem",32,8,7,17,-28,58,86],["Argentino de Rosario",32,4,15,13,-12,42,54]
  ],
  "Primera C · Zona B": [
    ["Luján",32,19,7,6,24,46,22],["Cañuelas",32,17,10,5,21,32,11],
    ["Deportivo Español",32,12,16,4,10,26,16],["Leones de Rosario",32,13,12,7,6,25,19],
    ["Central Córdoba",32,13,10,9,9,23,14],["General Lamadrid",32,9,14,9,-4,27,31],
    ["Sportivo Barracas",32,11,7,14,0,32,32],["El Porvenir",32,8,16,8,-4,32,36],
    ["Central Ballester",32,10,8,14,-5,34,39],["Atlas",32,9,10,13,-5,29,34],
    ["Claypole",32,9,9,14,-13,40,53],["Yupanqui",32,8,11,13,-3,36,39],
    ["Fénix",32,8,10,14,-8,32,40],["Muñiz",32,6,11,15,-15,38,53]
  ]
};

const state = {
  clubs: structuredClone(clubsSeed),
  players: structuredClone(playersSeed),
  coaches: [
    { id: 1, name: "Fernando Gago", clubId: 3, specialty: "Posesión", age: 38 },
    { id: 2, name: "Martín Demichelis", clubId: 2, specialty: "Presión alta", age: 44 }
  ],
  divisions: ["Primera", "Primera Nacional", "B Metropolitana", "Primera C"],
  promotionRules: {
    "Primera": { promoted: 0, relegated: 2 },
    "Primera Nacional": { promoted: 2, relegated: 3 },
    "B Metropolitana": { promoted: 2, relegated: 3 },
    "Primera C": { promoted: 4, relegated: 0, promotedTo: ["Primera Nacional", "B Metropolitana", "B Metropolitana", "B Metropolitana"] }
  },
  leagues: [
    { id: 1, name: "Primera", teams: 8, divisions: ["Primera"] },
    { id: 2, name: "Primera Nacional", teams: 0, divisions: ["Primera Nacional"] },
    { id: 3, name: "B Metropolitana", teams: 0, divisions: ["B Metropolitana"] },
    { id: 4, name: "Primera C", teams: 0, divisions: ["Primera C"] }
  ],
  activeLeagueId: 1,
  matchMode: "manual",
  transferCounter: 0,
  seasonYear: 2026,
  movementHistory: [],
  cups: [
    { id: 1, name: "Copa Argentina", format: "Eliminación directa", teams: 16, champion: "Boca Juniors" },
    { id: 2, name: "Supercopa Argentina", format: "Final única", teams: 2, champion: "River Plate" }
  ],
  copaArgentina: {
    participants: [],
    rounds: [],
    roundIndex: 0,
    byeIds: [],
    championId: null
  },
  fixtures: [
    [1, 2, null, null], [3, 4, null, null], [5, 6, null, null], [7, 8, null, null],
    [1, 3, null, null], [2, 5, null, null], [4, 7, null, null], [6, 8, null, null]
  ],
  jornada: 4,
  champions: [{ season: "2024/25", name: "River Plate" }, { season: "2023/24", name: "Boca Juniors" }]
};
state.selectedClubId = 1;

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#039;" }[c]));
const clubById = id => state.clubs.find(c => c.id === Number(id));
const points = c => c.won * 3 + c.drawn;
const money = n => `$ ${Number(n).toFixed(1).replace(".", ",")} M`;
let toastTimer;
const defaultTournament = {
  name: "Torneo competitivo",
  date: new Date().toISOString().slice(0, 10),
  teams: ["Equipo Alfa", "Equipo Bravo", "Equipo Charlie", "Equipo Delta"],
  placementPoints: [25, 20, 15, 12, 10, 8, 6, 5, 4, 3, 2, 1],
  eliminationPoints: 1,
  rounds: []
};

let tournamentTracker = structuredClone(defaultTournament);
try {
  const saved = JSON.parse(localStorage.getItem("tournamentTracker"));
  if (saved) tournamentTracker = saved;
} catch (_) {}

function placementScore(placement) {
  return tournamentTracker.placementPoints[placement - 1] ?? 0;
}

function calculateTrackerStandings() {
  const totals = Object.fromEntries(tournamentTracker.teams.map(team => [team, { team, points: 0, elims: 0, placements: [] }]));
  tournamentTracker.rounds.forEach(round => round.results.forEach(result => {
    if (!totals[result.team]) totals[result.team] = { team: result.team, points: 0, elims: 0, placements: [] };
    totals[result.team].elims += Number(result.elims);
    totals[result.team].placements.push(Number(result.placement));
    totals[result.team].points += placementScore(Number(result.placement)) + Number(result.elims) * tournamentTracker.eliminationPoints;
  }));
  return Object.values(totals).sort((a, b) => b.points - a.points || b.elims - a.elims || a.placements.at(-1) - b.placements.at(-1));
}

function renderTournamentTracker() {
  const standings = calculateTrackerStandings();
  const leader = standings.find(team => team.placements.length > 0) || standings[0];
  $("#trackerTournamentName").textContent = tournamentTracker.name;
  $("#trackerTournamentDate").textContent = new Date(`${tournamentTracker.date}T12:00:00`).toLocaleDateString("es-AR", { dateStyle: "long" });
  $("#trackerScoring").textContent = `${placementScore(1)} pts por 1º · ${tournamentTracker.eliminationPoints} pt por eliminación`;
  $("#trackerRounds").textContent = tournamentTracker.rounds.length;
  $("#trackerTeams").textContent = tournamentTracker.teams.length;
  $("#trackerLeader").textContent = leader?.placements.length ? leader.team : "—";

  $("#trackerStandings").innerHTML = standings.length
    ? `<table><thead><tr><th>#</th><th>Equipo</th><th class="num">Colocaciones</th><th class="num">Eliminaciones</th><th class="num">Puntos</th></tr></thead><tbody>${standings.map((team, index) => `<tr><td>${index + 1}</td><td>${esc(team.team)}</td><td class="num">${team.placements.join(", ") || "—"}</td><td class="num">${team.elims}</td><td class="num points">${team.points}</td></tr>`).join("")}</tbody></table>`
    : '<div class="tracker-empty">Todavía no hay equipos.</div>';

  $("#trackerHistory").innerHTML = tournamentTracker.rounds.length
    ? `<table><thead><tr><th>Partida</th><th>Equipo</th><th class="num">Colocación</th><th class="num">Eliminaciones</th><th class="num">Puntos</th></tr></thead><tbody>${tournamentTracker.rounds.flatMap(round => round.results.map(result => `<tr><td>${round.number}</td><td>${esc(result.team)}</td><td class="num">#${result.placement}</td><td class="num">${result.elims}</td><td class="num points">${placementScore(result.placement) + result.elims * tournamentTracker.eliminationPoints}</td></tr>`)).join("")}</tbody></table>`
    : '<div class="tracker-empty">Agregá resultados para comenzar la clasificación.</div>';
}

function saveTournamentTracker() {
  localStorage.setItem("tournamentTracker", JSON.stringify(tournamentTracker));
  renderTournamentTracker();
}

function openTournamentSetup() {
  openModal("Nuevo torneo", `
    <form id="tournamentSetupForm" class="form-grid">
      <div class="form-field full"><label>Nombre del torneo</label><input class="form-control" name="name" required value="${esc(tournamentTracker.name)}"></div>
      <div class="form-field"><label>Fecha</label><input class="form-control" type="date" name="date" required value="${esc(tournamentTracker.date)}"></div>
      <div class="form-field"><label>Puntos por eliminación</label><input class="form-control" type="number" min="0" name="eliminationPoints" value="${tournamentTracker.eliminationPoints}"></div>
      <div class="form-field full"><label>Puntos por colocación (1º, 2º, 3º... separados por comas)</label><input class="form-control" name="placementPoints" value="${tournamentTracker.placementPoints.join(",")}"></div>
      <div class="form-field full"><label>Equipos (uno por línea)</label><textarea class="form-control" name="teams" rows="6" required>${esc(tournamentTracker.teams.join("\n"))}</textarea></div>
      <div class="modal-actions full"><button type="button" class="secondary-btn" id="cancelTournamentSetup">Cancelar</button><button class="primary-btn">Guardar torneo</button></div>
    </form>`);
  $("#cancelTournamentSetup").onclick = closeModal;
  $("#tournamentSetupForm").onsubmit = event => {
    event.preventDefault();
    const data = new FormData(event.target);
    tournamentTracker = {
      name: data.get("name").trim(),
      date: data.get("date"),
      teams: data.get("teams").split("\n").map(team => team.trim()).filter(Boolean),
      placementPoints: data.get("placementPoints").split(",").map(Number).filter(Number.isFinite),
      eliminationPoints: Number(data.get("eliminationPoints")),
      rounds: []
    };
    saveTournamentTracker();
    closeModal();
  };
}

function openTournamentResult() {
  if (!tournamentTracker.teams.length) return openTournamentSetup();
  const roundNumber = tournamentTracker.rounds.length + 1;
  openModal(`Agregar partida ${roundNumber}`, `
    <form id="tournamentResultForm" class="form-grid">
      <div class="form-field full"><label>Resultados: equipo | colocación | eliminaciones (uno por línea)</label><textarea class="form-control" name="results" rows="8" required placeholder="${esc(tournamentTracker.teams[0])} | 1 | 3"></textarea></div>
      <div class="modal-actions full"><button type="button" class="secondary-btn" id="cancelTournamentResult">Cancelar</button><button class="primary-btn">Guardar partida</button></div>
    </form>`);
  $("#cancelTournamentResult").onclick = closeModal;
  $("#tournamentResultForm").onsubmit = event => {
    event.preventDefault();
    const results = new FormData(event.target).get("results").split("\n").map(line => {
      const [team, placement, elims] = line.split("|").map(value => value.trim());
      return { team, placement: Number(placement), elims: Number(elims) };
    }).filter(result => tournamentTracker.teams.includes(result.team) && result.placement > 0);
    if (!results.length) return toast("Ingresá al menos un resultado válido");
    tournamentTracker.rounds.push({ number: roundNumber, results });
    saveTournamentTracker();
    closeModal();
  };
}

function toast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

function crest(club, extraClass = "") {
  const isLight = club.color?.toLowerCase() === "#f2f2f2" || club.color?.toLowerCase() === "#ffffff";
  const textColor = isLight ? (club.secondary || "#111111") : club.secondary;
  const realCrest = clubCrestUrl(club);
  const content = realCrest ? `<img src="${esc(realCrest)}" alt="Escudo de ${esc(club.name)}" loading="lazy">` : esc(club.short.slice(0, 3));
  return `<span class="mini-crest ${extraClass} ${realCrest ? "has-image" : ""}" data-club-crest="${esc(club.name)}" style="background:${realCrest ? "transparent" : esc(club.color)};color:${realCrest ? "transparent" : esc(textColor)};border:${realCrest ? "0" : `2px solid ${esc(club.secondary)}`}" aria-label="Escudo de ${esc(club.name)}">${content}</span>`;
}

function clubCrestUrl(club) {
  return primeraCrestUrls[club.name]
    || majorClubCrests[club.name]
    || segundaCrestUrls[club.name]
    || terceraCrestUrls[club.name]
    || null;
}

function recentForm(club) {
  const form = Array.isArray(club.form) ? club.form.filter(result => ["G", "E", "P"].includes(result)).slice(-5) : [];
  return form.length
    ? [...Array(5 - form.length).fill("-"), ...form]
    : Array(5).fill("-");
}

function tableRows(clubs) {
  const sorted = [...clubs].sort((a,b) => points(b)-points(a) || (b.gf-b.ga)-(a.gf-a.ga));
  return `<table><thead><tr><th>#</th><th>Club</th><th class="num">PJ</th><th class="num">PG</th><th class="num">PE</th><th class="num">PP</th><th class="num">DG</th><th class="num">PTS</th></tr></thead><tbody>
    ${sorted.map((c,i) => `<tr><td class="rank">${i+1}</td><td><div class="team-cell">${crest(c)} ${esc(c.name)}</div></td><td class="num">${c.played}</td><td class="num">${c.won}</td><td class="num">${c.drawn}</td><td class="num">${c.lost}</td><td class="num">${c.gf-c.ga}</td><td class="num points">${points(c)}</td></tr>`).join("")}
  </tbody></table>`;
}

function renderAll() {
  const activeDivision = $("#divisionSelect").value || "Primera";
  const clubs = state.clubs.filter(c => c.division === activeDivision);
  const selectedClub = clubById(state.selectedClubId) || state.clubs[0];
  $("#headerBudget").textContent = money(selectedClub.budget);
  $("#heroPoints").textContent = points(selectedClub);
  const activeLeague = state.leagues.find(l => l.id === state.activeLeagueId) || state.leagues[0];
  $("#afaDivisionCount").textContent = state.divisions.length;
  $("#afaClubCount").textContent = state.clubs.length;
  $("#afaLeagueCount").textContent = state.leagues.length;
  $("#pageTitle").textContent = $("#inicio").classList.contains("active") ? "Panel de mando" : $("#pageTitle").textContent;
  const ligaTitle = $(".section-toolbar h2", $("#liga"));
  if (ligaTitle) ligaTitle.textContent = activeLeague.name;
  const leagueTitle = $("#liga .panel-heading h3");
  if (leagueTitle) leagueTitle.textContent = "Tabla de posiciones";
  $("#miniTable").innerHTML = tableRows(clubs.slice(0, 5));
  $("#fullTable").innerHTML = tableRows(clubs);
  $("#divisionSelect").innerHTML = state.divisions.map(d => `<option ${d === activeDivision ? "selected" : ""}>${esc(d)}</option>`).join("");
  renderFixtures();
  renderClubs();
  renderMarket();
  renderPlayers();
  renderCups();
  renderCopaArgentina();
  renderMovementHistory();
  renderCoaches();
  renderAfaCompetitions();
  renderPromotionRules();
  renderAverages();
  const next = state.fixtures.find(f => f[2] === null) || state.fixtures[0];
  const home = clubById(next[0]), away = clubById(next[1]);
  $("#homeTeam").textContent = home.name;
  $("#awayTeam").textContent = away.name;
  hydrateClubCrests();
}

const crestCache = {};
const majorClubCrests = {
  "Boca Juniors": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Boca_Juniors_logo_2026.svg/langes-330px-Boca_Juniors_logo_2026.svg.png",
  "River Plate": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Club_Atl%C3%A9tico_River_Plate_logo.svg/langes-330px-Club_Atl%C3%A9tico_River_Plate_logo.svg.png",
  "Racing Club": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Escudo_de_Racing_Club_%282014%29.svg/langes-330px-Escudo_de_Racing_Club_%282014%29.svg.png",
  "Independiente": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Escudo_del_Club_Atl%C3%A9tico_Independiente.svg/langes-330px-Escudo_del_Club_Atl%C3%A9tico_Independiente.svg.png",
  "San Lorenzo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Escudo_San_Lorenzo_2026.svg/langes-330px-Escudo_San_Lorenzo_2026.svg.png",
  "Estudiantes": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Estudiantes_de_la_Plata_crest_%282025%29.svg/langes-330px-Estudiantes_de_la_Plata_crest_%282025%29.svg.png",
  "Newell's Old Boys": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Escudo_del_Club_Atl%C3%A9tico_Newell%27s_Old_Boys_de_Rosario.svg/langes-330px-Escudo_del_Club_Atl%C3%A9tico_Newell%27s_Old_Boys_de_Rosario.svg.png",
  "Rosario Central": "https://commons.wikimedia.org/wiki/Special:FilePath/Escudo_del_Club_Atl%C3%A9tico_Rosario_Central.svg",
  "Lanús": "assets/escudos/lanus.png"
};

const primeraCrestUrls = {
  "Boca Juniors": "assets/escudos/boca.png",
  "River Plate": "assets/escudos/river.png",
  "Racing Club": "assets/escudos/racing.png",
  "Independiente": "assets/escudos/independiente.png",
  "San Lorenzo": "assets/escudos/san-lorenzo.png",
  "Estudiantes": "assets/escudos/estudiantes.png",
  "Newell's Old Boys": "assets/escudos/newells.png",
  "Rosario Central": "assets/escudos/rosario-central.png",
  "Argentinos Juniors": "assets/escudos/argentinos-juniors.png",
  "Atlético Tucumán": "assets/escudos/atletico-tucuman.png",
  "Banfield": "assets/escudos/banfield.png",
  "Barracas Central": "assets/escudos/barracas-central.png",
  "Belgrano": "assets/escudos/belgrano.png",
  "Central Córdoba": "assets/escudos/central-cordoba.png",
  "Defensa y Justicia": "assets/escudos/defensa-y-justicia.png",
  "Deportivo Madryn": "assets/escudos/deportivo-madryn.png",
  "Deportivo Riestra": "assets/escudos/deportivo-riestra.png",
  "Gimnasia y Esgrima La Plata": "assets/escudos/gimnasia-lp.png",
  "Godoy Cruz": "assets/escudos/godoy-cruz.png",
  "Huracán": "assets/escudos/huracan.png",
  "Instituto": "assets/escudos/instituto.png",
  "Lanús": "assets/escudos/lanus.png",
  "Platense": "assets/escudos/platense.png",
  "Sarmiento": "assets/escudos/sarmiento-junin.png",
  "Talleres": "assets/escudos/talleres.png",
  "Tigre": "assets/escudos/tigre.svg",
  "Unión": "assets/escudos/union.png",
  "Vélez Sarsfield": "assets/escudos/velez.png",
  "Gimnasia y Esgrima Mendoza": "assets/escudos/gimnasia-mendoza.png",
  "Independiente Rivadavia": "assets/escudos/independiente-rivadavia.png",
};

const segundaCrestUrls = {
  "Agropecuario": "assets/escudos/agropecuario.png",
  "Aldosivi": "assets/escudos/aldosivi.webp",
  "All Boys": "assets/escudos/all-boys.png",
  "Almagro": "assets/escudos/almagro.png",
  "Almirante Brown": "assets/escudos/almirante-brown.png",
  "Alte. Brown": "assets/escudos/almirante-brown.png",
  "Arsenal": "assets/escudos/arsenal-sarandi.png",
  "Central Norte": "assets/escudos/central-norte.png",
  "Chaco For Ever": "assets/escudos/chaco-for-ever.png",
  "Deportivo Morón": "assets/escudos/deportivo-moron.png",
  "Excursionistas": "assets/escudos/excursionistas.png",
  "Ferro Carril Oeste": "assets/escudos/ferro-carril-oeste.png",
  "Gimnasia y Esgrima (Jujuy)": "assets/escudos/gimnasia-y-esgrima-jujuy.png",
  "CA Mitre": "assets/escudos/ca-mitre.png",
  "Patronato": "assets/escudos/patronato.png",
  "Quilmes": "assets/escudos/quilmes.png",
  "San Martín (San Juan)": "assets/escudos/san-martin-san-juan.png",
  "Racing (Córdoba)": "assets/escudos/racing-cordoba.png",
  "Temperley": "assets/escudos/temperley.png",
  "Atlanta": "assets/escudos/atlanta.png",
  "Atlético Rafaela": "assets/escudos/atletico-rafaela.png",
  "Chacarita Juniors": "assets/escudos/chacarita-juniors.png",
  "Cipolletti": "assets/escudos/cipolletti.png",
  "Ciudad de Bolívar": "assets/escudos/ciudad-bolivar.png",
  "Colegiales": "assets/escudos/colegiales.png",
  "Colón": "assets/escudos/colon.png",
  "Defensores de Belgrano": "assets/escudos/defensores-de-belgrano.png",
  "San Martín (Formosa)": "assets/escudos/san-martin-formosa.png",
  "Deportivo Maipú": "assets/escudos/deportivo-maipu.png",
  "Estudiantes (Río Cuarto)": "assets/escudos/estudiantes-rio-cuarto.png",
  "Estudiantes (Buenos Aires)": "assets/escudos/estudiantes-buenos-aires.png",
  "Gimnasia y Tiro": "assets/escudos/gimnasia-y-tiro.png",
  "Los Andes": "assets/escudos/los-andes.png",
  "Midland": "assets/escudos/midland.png",
  "San Martín (Tucumán)": "assets/escudos/san-martin-tucuman.png",
  "San Telmo": "assets/escudos/san-telmo.png",
  "Tristán Suárez": "assets/escudos/tristan-suarez.png"
};

const terceraCrestUrls = {
  "Argentino Juvenil Club": "assets/escudos/argentino-juvenil-club.jpg",
  "Tolosano": "assets/escudos/tolosano.jpg"
};

try {
  Object.assign(crestCache, JSON.parse(localStorage.getItem("mfw-crest-cache") || "{}"));
} catch {}

async function hydrateClubCrests() {
  const nodes = $$("[data-club-crest], [data-club-card]");
  const unique = [...new Map(nodes.map(node => [node.dataset.clubCrest, node])).values()];
  for (const node of unique) {
    const name = node.dataset.clubCrest || node.dataset.clubCard;
    const club = clubById(state.clubs.find(c => c.name === name)?.id);
    if (!club) continue;
    if (clubCrestUrl(club)) continue;
    if (crestCache[name]) {
      applyClubCrest(node, crestCache[name]);
      continue;
    }
    try {
      const response = await fetch(`https://es.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(name.replaceAll(" ", "_"))}`);
      if (!response.ok) continue;
      const data = await response.json();
      const url = data.thumbnail?.source;
      if (!url) continue;
      crestCache[name] = url;
      localStorage.setItem("mfw-crest-cache", JSON.stringify(crestCache));
      applyClubCrest(node, url);
    } catch {}
  }
}

function applyClubCrest(node, url) {
  const img = document.createElement("img");
  img.src = url;
  img.alt = `Escudo de ${node.dataset.clubCrest || node.dataset.clubCard}`;
  img.loading = "lazy";
  node.replaceChildren(img);
  node.classList.add("has-image");
  node.style.background = "transparent";
  node.style.border = "0";
  node.style.color = "transparent";
}

function renderFixtures() {
  const rounds = state.fixtureRounds?.length ? state.fixtureRounds : [state.fixtures];
  const roundIndex = Math.max(0, Math.min((state.activeRoundIndex || 0), rounds.length - 1));
  const fixtures = rounds[roundIndex] || [];
  $("#fixtureTitle").textContent = `Fecha ${roundIndex + 1}`;
  $("#previousFixtureBtn").disabled = roundIndex === 0;
  $("#nextFixtureBtn").disabled = roundIndex >= rounds.length - 1;
  $("#fixtureList").innerHTML = fixtures.map((f,i) => {
    const home = clubById(f[0]), away = clubById(f[1]);
    const score = f[2] === null ? "VS" : `${f[2]} - ${f[3]}`;
    return `<div class="fixture"><span>${esc(home.short)}</span><button data-fixture="${i}">${score}</button><span>${esc(away.short)}</span>${f[2] !== null ? `<button class="secondary-btn" data-edit-fixture="${i}" style="padding:6px 8px;font-size:9px">Editar</button>` : ""}</div>`;
  }).join("");
  $$("[data-fixture]", $("#fixtureList")).forEach(btn => btn.addEventListener("click", () => {
    const fixture = rounds[roundIndex][Number(btn.dataset.fixture)];
    const index = state.fixtures.indexOf(fixture);
    if (state.matchMode === "manual") openResult(index);
    else {
      simulateFixture(fixture);
      advanceFixtureRound();
      renderAll();
      toast("Partido simulado");
    }
  }));
  $$("[data-edit-fixture]", $("#fixtureList")).forEach(btn => btn.addEventListener("click", () => {
    const fixture = rounds[roundIndex][Number(btn.dataset.editFixture)];
    openResult(state.fixtures.indexOf(fixture), true);
  }));
}

function toggleMatchMode() {
  state.matchMode = state.matchMode === "manual" ? "simulation" : "manual";
  $("#matchModeBtn").textContent = state.matchMode === "manual" ? "Modo: Resultado manual" : "Modo: Simulación";
  toast(state.matchMode === "manual" ? "Los partidos se cargarán manualmente" : "Los partidos se simularán");
}

function changeFixtureRound(offset) {
  const rounds = state.fixtureRounds?.length ? state.fixtureRounds : [state.fixtures];
  const current = Math.max(0, Math.min(state.activeRoundIndex || 0, rounds.length - 1));
  const next = Math.max(0, Math.min(current + offset, rounds.length - 1));
  state.activeRoundIndex = next;
  state.jornada = next + 1;
  renderFixtures();
}

function renderClubs() {
  $("#clubGrid").innerHTML = state.clubs.map(c => `
    <article class="entity-card">
      <div class="crest ${clubCrestUrl(c) ? "has-image" : ""}" data-club-card="${esc(c.name)}" style="background:${clubCrestUrl(c) ? "transparent" : esc(c.color)};color:${esc(c.secondary)}">${clubCrestUrl(c) ? `<img src="${esc(clubCrestUrl(c))}" alt="Escudo de ${esc(c.name)}">` : esc(c.short)}</div>
      <h3>${esc(c.name)}</h3>
      <p>${esc(c.stadium)} · Fundado ${c.founded} · ${esc(c.division)}</p>
      <div class="entity-meta"><div><small>Presupuesto</small><strong>${money(c.budget)}</strong></div><div><small>Puntos</small><strong>${points(c)}</strong></div></div>
      <div class="card-actions"><button class="secondary-btn" data-edit-club="${c.id}">Editar</button><button class="primary-btn" data-select-club="${c.id}">Gestionar</button></div>
    </article>`).join("");
  $$("[data-edit-club]").forEach(b => b.addEventListener("click", () => openClubForm(clubById(b.dataset.editClub))));
  $$("[data-select-club]").forEach(b => b.addEventListener("click", () => {
    state.selectedClubId = Number(b.dataset.selectClub);
    localStorage.setItem("mfw-selected", b.dataset.selectClub);
    renderAll();
    toast(`${clubById(b.dataset.selectClub).name} seleccionado`);
  }));
}

function renderMarket() {
  const query = ($("#marketSearch").value || "").toLowerCase();
  const players = state.players.filter(p => p.name.toLowerCase().includes(query));
  $("#marketGrid").innerHTML = players.length ? players.map(p => {
    const club = clubById(p.clubId);
    return `<article class="entity-card market-card"><div class="player-photo">♟</div><div><h3>${esc(p.name)}</h3><p>${esc(p.position)} · ${esc(club.name)} · ${p.age} años</p><strong>${money(p.marketValue)}</strong></div><span class="secondary-btn" style="margin-left:auto;cursor:default">Fichaje automático</span></article>`;
  }).join("") : `<div class="empty-state">No hay jugadores que coincidan.</div>`;
}

function renderPlayers() {
  $("#playerGrid").innerHTML = state.players.map(p => {
    const club = clubById(p.clubId);
    return `<article class="entity-card"><div class="player-photo">♟</div><h3>${esc(p.name)}</h3><p>${esc(p.position)} · ${esc(club.name)} · ${p.age} años</p><div class="entity-meta"><div><small>Valoración</small><strong>${p.overall}</strong></div><div><small>Goles</small><strong>${p.goals}</strong></div><div><small>Asistencias</small><strong>${p.assists}</strong></div></div><div class="card-actions"><button class="secondary-btn" data-edit-player="${p.id}">Editar</button></div></article>`;
  }).join("");
  $$("[data-edit-player]").forEach(b => b.addEventListener("click", () => openPlayerForm(state.players.find(p => p.id === Number(b.dataset.editPlayer)))));
}

function renderCups() {
  $("#cupGrid").innerHTML = state.cups.map(c => `
    <article class="entity-card cup-card"><div class="cup-icon">♛</div><h3>${esc(c.name)}</h3><p>${esc(c.format)} · ${c.teams} equipos</p><div class="entity-meta"><div><small>Campeón actual</small><strong>${esc(c.champion)}</strong></div></div></article>`).join("");
  const history = state.champions.map(c => `<article class="entity-card"><h3>${esc(c.season)}</h3><p>Campeón</p><strong>${esc(c.name)}</strong></article>`).join("");
  $("#cupGrid").insertAdjacentHTML("beforeend", history);
}

function copaArgentinaClubs() {
  const divisions = ["Primera", "Primera Nacional", "B Metropolitana", "Primera C"];
  return state.clubs.filter(club => divisions.includes(club.division));
}

function renderCopaArgentina() {
  const participants = copaArgentinaClubs();
  $("#copaArgentinaCount").textContent = `${participants.length} clubes`;
  $("#copaArgentinaParticipants").innerHTML = participants.map(club => `
    <article class="entity-card">
      ${crest(club)}
      <h3>${esc(club.name)}</h3>
      <p>${esc(club.division)}</p>
    </article>`).join("");

  const tournament = state.copaArgentina || { rounds: [], roundIndex: 0, championId: null };
  if (tournament.championId) {
    const champion = clubById(tournament.championId);
    $("#copaArgentinaStatus").textContent = `Campeón: ${champion?.name || "Definido"}`;
  } else if (tournament.rounds.length) {
    $("#copaArgentinaStatus").textContent = `Ronda ${tournament.roundIndex + 1} de ${tournament.rounds.length}`;
  } else {
    $("#copaArgentinaStatus").textContent = "Llaves pendientes";
  }

  const rounds = tournament.rounds || [];
  $("#copaArgentinaBrackets").innerHTML = rounds.length ? `
    <div class="copa-bracket">
      ${rounds.map((round, roundIndex) => `
        <section class="copa-round ${roundIndex === tournament.roundIndex ? "current" : ""}">
          <h4>${roundIndex === rounds.length - 1 ? "Final" : `Ronda ${roundIndex + 1}`}</h4>
          <div class="copa-round-matches">
            ${round.map((match, matchIndex) => {
              const home = clubById(match[0]);
              const away = clubById(match[1]);
              const result = match[2];
              return `<article class="copa-match" data-copa-match="${matchIndex}" data-copa-round="${roundIndex}">
                <div class="${result && result[0] >= result[1] ? "winner" : ""}">
                  ${crest(home)}<span>${esc(home?.name || "-")}</span><strong>${result ? result[0] : "-"}</strong>
                </div>
                <div class="${result && result[1] > result[0] ? "winner" : ""}">
                  ${crest(away)}<span>${esc(away?.name || "-")}</span><strong>${result ? result[1] : "-"}</strong>
                </div>
              </article>`;
            }).join("")}
          </div>
        </section>`).join("")}
    </div>` : `<div class="empty-state">Generá las llaves para comenzar la Copa Argentina.</div>`;
  $$("[data-copa-match]", $("#copaArgentinaBrackets")).forEach(matchNode => {
    matchNode.onclick = () => openCopaArgentinaResult(
      Number(matchNode.dataset.copaRound),
      Number(matchNode.dataset.copaMatch)
    );
  });
}

function generateCopaArgentina() {
  let clubs = [...copaArgentinaClubs()].sort(() => Math.random() - 0.5);
  if (!clubs.length) return toast("No hay clubes participantes");
  const matches = [];
  const byeIds = [];
  if (clubs.length % 2) byeIds.push(clubs.pop().id);
  while (clubs.length > 1) {
    const home = clubs.pop();
    const away = clubs.pop();
    matches.push([home.id, away.id, null]);
  }
  state.copaArgentina = {
    participants: copaArgentinaClubs().map(club => club.id),
    rounds: [matches],
    roundIndex: 0,
    byeIds,
    championId: null
  };
  renderCopaArgentina();
  saveGame();
  toast("Llaves de la Copa Argentina generadas");
}

function simulateCopaArgentinaRound() {
  const tournament = state.copaArgentina;
  if (!tournament.rounds.length) return toast("Primero generá las llaves");
  if (tournament.championId) return toast("La Copa Argentina ya tiene campeón");

  const round = tournament.rounds[tournament.roundIndex];
  const winners = [...(tournament.byeIds || [])];
  round.forEach(match => {
    if (match[2]) {
      winners.push(match[2][2]);
      return;
    }
    const homeGoals = Math.floor(Math.random() * 4);
    const awayGoals = Math.floor(Math.random() * 4);
    const winnerId = homeGoals === awayGoals
      ? (Math.random() < 0.5 ? match[0] : match[1])
      : homeGoals > awayGoals ? match[0] : match[1];
    match[2] = [homeGoals, awayGoals, winnerId];
    winners.push(winnerId);
  });

  if (winners.length === 1) {
    tournament.championId = winners[0];
  } else {
    const next = [];
    if (winners.length % 2) tournament.byeIds = [winners.pop()];
    for (let i = 0; i < winners.length; i += 2) {
      next.push([winners[i], winners[i + 1], null]);
    }
    tournament.rounds.push(next);
    tournament.roundIndex++;
  }
  renderCopaArgentina();
  saveGame();
  toast(tournament.championId ? "La Copa Argentina terminó" : "Ronda simulada");
}

function openCopaArgentinaResult(roundIndex, matchIndex) {
  const tournament = state.copaArgentina;
  const match = tournament.rounds[roundIndex]?.[matchIndex];
  if (!match) return;
  const home = clubById(match[0]);
  const away = clubById(match[1]);
  const existing = match[2];
  openModal("Ingresar resultado de Copa Argentina", `
    <form id="copaResultForm">
      <div style="display:flex;align-items:center;justify-content:center;gap:18px;margin:10px 0 20px">
        <strong>${esc(home.name)}</strong>
        <input class="form-control" name="home" type="number" min="0" max="99" value="${existing?.[0] ?? 0}" style="width:65px;text-align:center" required>
        <b>–</b>
        <input class="form-control" name="away" type="number" min="0" max="99" value="${existing?.[1] ?? 0}" style="width:65px;text-align:center" required>
        <strong>${esc(away.name)}</strong>
      </div>
      <div class="form-field full" id="copaPenaltyField" style="display:none">
        <label>GANADOR SI HAY EMPATE</label>
        <select class="form-control" name="winner">
          <option value="${home.id}">${esc(home.name)}</option>
          <option value="${away.id}">${esc(away.name)}</option>
        </select>
      </div>
      <div class="modal-actions"><button type="button" class="secondary-btn" id="cancelModal">Cancelar</button><button class="primary-btn">Confirmar resultado</button></div>
    </form>`);
  $("#cancelModal").onclick = closeModal;
  const form = $("#copaResultForm");
  const penaltyField = $("#copaPenaltyField");
  const updatePenalty = () => {
    penaltyField.style.display = Number(form.home.value) === Number(form.away.value) ? "block" : "none";
  };
  form.home.oninput = updatePenalty;
  form.away.oninput = updatePenalty;
  updatePenalty();
  form.onsubmit = event => {
    event.preventDefault();
    const homeGoals = Number(form.home.value);
    const awayGoals = Number(form.away.value);
    const winnerId = homeGoals === awayGoals ? Number(form.winner.value) : homeGoals > awayGoals ? home.id : away.id;
    match[2] = [homeGoals, awayGoals, winnerId];
    closeModal();
    renderCopaArgentina();
    saveGame();
    toast("Resultado registrado");
  };
}

function advanceCopaArgentinaManual() {
  const tournament = state.copaArgentina;
  if (!tournament.rounds.length) return toast("Primero generá las llaves");
  if (tournament.championId) return toast("La Copa Argentina ya tiene campeón");
  const round = tournament.rounds[tournament.roundIndex];
  const matchIndex = round.findIndex(match => !match[2]);
  if (matchIndex === -1) {
    const winners = round.map(match => match[2][2]);
    tournament.byeIds = tournament.byeIds || [];
    const allWinners = [...tournament.byeIds, ...winners];
    tournament.byeIds = [];
    if (allWinners.length === 1) tournament.championId = allWinners[0];
    else {
      if (allWinners.length % 2) tournament.byeIds = [allWinners.pop()];
      tournament.rounds.push(allWinners.reduce((matches, id, i) => {
        if (i % 2 === 0) matches.push([id, allWinners[i + 1], null]);
        return matches;
      }, []));
      tournament.roundIndex++;
    }
    renderCopaArgentina();
    saveGame();
    toast(tournament.championId ? "La Copa Argentina terminó" : "Ronda avanzada");
    return;
  }
  openCopaArgentinaResult(tournament.roundIndex, matchIndex);
}

function renderAfaCompetitions() {
  const grid = $("#afaCompetitionGrid");
  grid.innerHTML = state.leagues.map(league => {
    const clubs = state.clubs.filter(c => league.divisions.includes(c.division));
    league.teams = clubs.length;
    return `<article class="quick-card" style="border-bottom:1px solid var(--border)"><span>▤</span><strong>${esc(league.name)}</strong><small>${clubs.length} clubes</small><button class="text-btn" data-manage-league="${league.id}" style="margin-top:10px">Gestionar →</button></article>`;
  }).join("");
  $$("[data-manage-league]").forEach(btn => btn.addEventListener("click", () => openCompetitionManager(Number(btn.dataset.manageLeague))));
}

function renderPromotionRules() {
  const labels = {
    "Primera": "2 descensos",
    "Primera Nacional": "2 ascensos · 3 descensos",
    "B Metropolitana": "2 ascensos · 3 descensos",
    "Primera C": "4 ascensos (1 a Primera Nacional)"
  };
  $("#promotionRules").innerHTML = Object.entries(labels).map(([division, rule]) => `
    <article class="quick-card" style="border-bottom:1px solid var(--border)">
      <span>⇅</span><strong>${esc(division)}</strong><small>${esc(rule)}</small>
    </article>`).join("");
}

function renderAverages() {
  const select = $("#averageDivision");
  if (!select) return;
  const current = select.value || "Primera";
  select.innerHTML = state.divisions.map(d => `<option ${d === current ? "selected" : ""}>${esc(d)}</option>`).join("");
  const clubs = state.clubs
    .filter(c => c.division === current)
    .map(c => ({
      club: c,
      seasonsPlayed: c.averageSeasons || 3,
      accumulatedPoints: c.averagePoints ?? ((c.won * 3 + c.drawn) + (c.id % 7) * 18 + 24),
      average: ((c.averagePoints ?? ((c.won * 3 + c.drawn) + (c.id % 7) * 18 + 24)) / (c.averageSeasons || 3))
    }))
    .sort((a,b) => b.average - a.average);

  $("#averagesTable").innerHTML = `<table>
    <thead><tr><th>#</th><th>Club</th><th class="num">Temporadas</th><th class="num">Puntos acumulados</th><th class="num">Promedio</th></tr></thead>
    <tbody>${clubs.map((row,i) => `<tr><td class="rank">${i+1}</td><td><div class="team-cell">${crest(row.club)}${esc(row.club.name)}</div></td><td class="num">${row.seasonsPlayed}</td><td class="num">${row.accumulatedPoints}</td><td class="num points">${row.average.toFixed(3)}</td></tr>`).join("")}</tbody>
  </table>`;
}

function renderRanking() {
  const select = $("#rankingSelect");
  if (!select) return;
  const combinedRanking = {
    "Primera Nacional": [
      ...(suppliedRanking["Primera Nacional · Zona A"] || []),
      ...(suppliedRanking["Primera Nacional · Zona B"] || [])
    ],
    "Primera C": [
      ...(suppliedRanking["Primera C · Zona A"] || []),
      ...(suppliedRanking["Primera C · Zona B"] || [])
    ]
  };
  Object.assign(suppliedRanking, combinedRanking);
  const availableNames = ["Primera", "Primera Nacional", "B Metropolitana", "Primera C"];
  if (select.options.length === 0) select.innerHTML = availableNames.map(n => `<option>${esc(n)}</option>`).join("");
  const name = select.value || "Primera";
  $("#rankingTitle").textContent = name;
  const rows = suppliedRanking[name] || [];
  $("#rankingTable").innerHTML = `<table>
    <thead><tr><th>#</th><th>Equipo</th><th class="num">PTS</th><th class="num">PJ</th><th class="num">PG</th><th class="num">PE</th><th class="num">PP</th><th class="num">DG</th><th class="num">GF</th><th class="num">GC</th></tr></thead>
    <tbody>${rows.map((r,i) => {
      const pts = r[2] * 3 + r[3];
      const rankingClub = state.clubs.find(c => c.name === r[0]);
      const crestHtml = rankingClub ? crest(rankingClub) : `<span class="mini-crest">${esc(r[0].slice(0,3))}</span>`;
      return `<tr><td class="rank">${i+1}</td><td><div class="team-cell">${crestHtml}<strong>${esc(r[0])}</strong></div></td><td class="num points">${pts}</td><td class="num">${r[1]}</td><td class="num">${r[2]}</td><td class="num">${r[3]}</td><td class="num">${r[4]}</td><td class="num">${r[5] > 0 ? "+" : ""}${r[5]}</td><td class="num">${r[6]}</td><td class="num">${r[7]}</td></tr>`;
    }).join("")}</tbody>
  </table>`;
  hydrateClubCrests();
}

function renderCoaches() {
  $("#coachGrid").innerHTML = state.coaches.map(c => {
    const club = clubById(c.clubId);
    return `<article class="entity-card"><div class="player-photo">DT</div><h3>${esc(c.name)}</h3><p>Entrenador · ${esc(club.name)} · ${c.age} años</p><div class="entity-meta"><div><small>Especialidad</small><strong>${esc(c.specialty)}</strong></div></div></article>`;
  }).join("");
}

function openModal(title, html) {
  $("#modalTitle").textContent = title;
  $("#modalBody").innerHTML = html;
  $("#modal").classList.add("open");
  $("#modal").setAttribute("aria-hidden", "false");
}

function closeModal() {
  $("#modal").classList.remove("open");
  $("#modal").setAttribute("aria-hidden", "true");
}

function openClubForm(club = null) {
  openModal(club ? "Editar club" : "Crear nuevo club", `
    <form id="clubForm" class="form-grid">
      <input type="hidden" name="id" value="${club?.id || ""}">
      <div class="form-field full"><label>NOMBRE DEL CLUB</label><input class="form-control" name="name" value="${esc(club?.name || "")}" required></div>
      <div class="form-field"><label>ABREVIACIÓN</label><input class="form-control" name="short" maxlength="3" value="${esc(club?.short || "")}" required></div>
      <div class="form-field"><label>DIVISIÓN</label><select class="form-control" name="division">${state.divisions.map(d => `<option ${club?.division === d ? "selected" : ""}>${esc(d)}</option>`).join("")}</select></div>
      <div class="form-field"><label>ESTADIO</label><input class="form-control" name="stadium" value="${esc(club?.stadium || "")}" required></div>
      <div class="form-field"><label>PRESUPUESTO (M)</label><input class="form-control" type="number" min="1" step=".1" name="budget" value="${club?.budget || 10}" required></div>
      <div class="form-field full"><label>COLORES DEL ESCUDO</label><div class="color-row"><input type="color" name="color" value="${club?.color || "#00d084"}"><input type="color" name="secondary" value="${club?.secondary || "#ffffff"}"></div></div>
      <div class="form-field full"><label>COLOR DE CAMISETA</label><input type="color" name="kitColor" value="${club?.kitColor || club?.color || "#00d084"}"></div>
      <div class="modal-actions full"><button type="button" class="secondary-btn" id="cancelModal">Cancelar</button><button class="primary-btn">Guardar club</button></div>
    </form>`);
  $("#cancelModal").onclick = closeModal;
  $("#clubForm").onsubmit = event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.target));
    if (club) Object.assign(club, data, { budget: Number(data.budget), founded: club.founded });
    else state.clubs.push({ ...data, id: Date.now(), budget:Number(data.budget), kitColor:data.kitColor, founded:new Date().getFullYear(), played:0,won:0,drawn:0,lost:0,gf:0,ga:0 });
    closeModal(); renderAll(); toast(club ? "Club actualizado" : "Club creado");
  };
}

function openPlayerForm(player = null) {
  openModal(player ? "Editar jugador" : "Crear jugador", `
    <form id="playerForm" class="form-grid">
      <div class="form-field full"><label>NOMBRE</label><input class="form-control" name="name" value="${esc(player?.name || "")}" required></div>
      <div class="form-field"><label>POSICIÓN</label><select class="form-control" name="position">${["Arquero","Defensor","Mediocampo","Extremo","Delantero"].map(p => `<option ${player?.position===p?"selected":""}>${p}</option>`).join("")}</select></div>
      <div class="form-field"><label>EDAD</label><input class="form-control" type="number" min="15" max="45" name="age" value="${player?.age || 20}" required></div>
      <div class="form-field"><label>CLUB</label><select class="form-control" name="clubId">${state.clubs.map(c => `<option value="${c.id}" ${player?.clubId===c.id?"selected":""}>${esc(c.name)}</option>`).join("")}</select></div>
      <div class="form-field"><label>VALORACIÓN</label><input class="form-control" type="number" min="1" max="99" name="overall" value="${player?.overall || 70}" required></div>
      <div class="modal-actions full"><button type="button" class="secondary-btn" id="cancelModal">Cancelar</button><button class="primary-btn">Guardar jugador</button></div>
    </form>`);
  $("#cancelModal").onclick = closeModal;
  $("#playerForm").onsubmit = event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.target));
    data.age = Number(data.age); data.overall = Number(data.overall); data.clubId = Number(data.clubId);
    if (player) Object.assign(player, data);
    else state.players.push({ ...data, id:Date.now(), marketValue: Number((data.overall/10).toFixed(1)), goals:0, assists:0 });
    closeModal(); renderAll(); toast(player ? "Jugador actualizado" : "Jugador creado");
  };
}

function openResult(index, editing = false) {
  const f = state.fixtures[index];
  const home = clubById(f[0]), away = clubById(f[1]);
  openModal(editing ? "Editar resultado" : "Ingresar resultado", `
    <form id="resultForm">
      <div style="display:flex;align-items:center;justify-content:center;gap:18px;margin:10px 0 25px">
        <strong>${esc(home.name)}</strong><input class="form-control" name="home" type="number" min="0" max="99" value="${f[2] ?? 0}" style="width:65px;text-align:center" required><b>–</b><input class="form-control" name="away" type="number" min="0" max="99" value="${f[3] ?? 0}" style="width:65px;text-align:center" required><strong>${esc(away.name)}</strong>
      </div>
      <p style="color:var(--muted);font-size:11px;text-align:center">Vos decidís el resultado. También podés simular la jornada.</p>
      <div class="modal-actions"><button type="button" class="secondary-btn" id="cancelModal">Cancelar</button><button class="primary-btn">Confirmar resultado</button></div>
    </form>`);
  $("#cancelModal").onclick = closeModal;
  $("#resultForm").onsubmit = event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.target));
    if (editing) revertResult(f);
    applyResult(f, Number(data.home), Number(data.away));
    advanceFixtureRound();
    closeModal(); renderAll(); toast("Resultado registrado");
  };
}

function revertResult(f) {
  const oldHome = f[2], oldAway = f[3];
  if (oldHome === null || oldAway === null) return;
  const home = clubById(f[0]), away = clubById(f[1]);
  home.played--; away.played--; home.gf -= oldHome; home.ga -= oldAway; away.gf -= oldAway; away.ga -= oldHome;
  if (oldHome > oldAway) { home.won--; away.lost--; }
  else if (oldHome < oldAway) { away.won--; home.lost--; }
  else { home.drawn--; away.drawn--; }
  home.form = (home.form || []).slice(0, -1);
  away.form = (away.form || []).slice(0, -1);
  f[2] = null; f[3] = null;
}

function applyResult(f, hg, ag) {
  f[2] = hg; f[3] = ag;
  const home = clubById(f[0]), away = clubById(f[1]);
  home.played++; away.played++; home.gf += hg; home.ga += ag; away.gf += ag; away.ga += hg;
  home.form ||= [];
  away.form ||= [];
  if (hg > ag) {
    home.won++; away.lost++;
    home.form.push("G");
    away.form.push("P");
  } else if (hg < ag) {
    away.won++; home.lost++;
    away.form.push("G");
    home.form.push("P");
  } else {
    home.drawn++; away.drawn++;
    home.form.push("E");
    away.form.push("E");
  }
  home.form = home.form.slice(-5);
  away.form = away.form.slice(-5);
}

function syncRecentFormFromFixtures() {
  const rounds = state.fixtureRounds?.length ? state.fixtureRounds : [state.fixtures];
  const forms = new Map();
  state.clubs.forEach(club => forms.set(club.id, []));

  rounds.forEach(round => {
    round.forEach(fixture => {
      if (fixture[2] === null || fixture[3] === null) return;
      const homeForm = forms.get(fixture[0]) || [];
      const awayForm = forms.get(fixture[1]) || [];
      const homeGoals = fixture[2];
      const awayGoals = fixture[3];
      if (homeGoals > awayGoals) {
        homeForm.push("G");
        awayForm.push("P");
      } else if (homeGoals < awayGoals) {
        homeForm.push("P");
        awayForm.push("G");
      } else {
        homeForm.push("E");
        awayForm.push("E");
      }
      forms.set(fixture[0], homeForm);
      forms.set(fixture[1], awayForm);
    });
  });

  state.clubs.forEach(club => {
    const results = (forms.get(club.id) || []).slice(-5);
    club.form = results.length ? results : [];
  });
}

function advanceFixtureRound() {
  const rounds = state.fixtureRounds?.length ? state.fixtureRounds : [state.fixtures];
  if (!rounds.length) return;
  const current = rounds[state.activeRoundIndex || 0];
  if (current?.every(f => f[2] !== null)) {
    state.activeRoundIndex = (state.activeRoundIndex || 0) + 1;
    state.jornada = (state.activeRoundIndex || 0) + 1;
  }
}

function simulateFixture(f) {
  const home = clubById(f[0]), away = clubById(f[1]);
  const ranking = suppliedRanking[home.division] || suppliedRanking.Primera || [];
  const homePosition = Math.max(1, ranking.findIndex(row => row[0] === home.name) + 1);
  const awayPosition = Math.max(1, ranking.findIndex(row => row[0] === away.name) + 1);
  const homeAdvantage = (awayPosition - homePosition) / 10;
  const hg = Math.max(0, Math.round(Math.random() * 3 + homeAdvantage));
  const ag = Math.max(0, Math.round(Math.random() * 3));
  applyResult(f,hg,ag);
}

function simulateRound() {
  const rounds = state.fixtureRounds?.length ? state.fixtureRounds : [state.fixtures];
  let roundIndex = Math.max(0, Math.min(state.activeRoundIndex || 0, rounds.length - 1));
  const pending = rounds[roundIndex].filter(f => f[2] === null);
  if (!pending.length) {
    roundIndex++;
    state.activeRoundIndex = roundIndex;
    if (roundIndex >= rounds.length) {
      toast("El torneo terminó");
      return;
    }
  }
  rounds[state.activeRoundIndex].filter(f => f[2] === null).forEach(simulateFixture);
  syncRecentFormFromFixtures();
  state.jornada = (state.activeRoundIndex || 0) + 1;
  processScheduledTransfers();
  renderAll();
  toast(`Jornada ${state.jornada} simulada`);
}

function simulateEntireLeague() {
  const rounds = state.fixtureRounds?.length ? state.fixtureRounds : [state.fixtures];
  let simulated = 0;
  rounds.forEach(round => {
    round.forEach(fixture => {
      if (fixture[2] === null) {
        simulateFixture(fixture);
        simulated++;
      }
    });
    processScheduledTransfers();
  });
  syncRecentFormFromFixtures();
  state.activeRoundIndex = Math.max(0, rounds.length - 1);
  state.jornada = rounds.length;
  renderAll();
  toast(simulated ? `Liga simulada: ${simulated} partidos` : "La liga ya estaba simulada");
}

function processAutomaticTransfers() {
  const candidates = state.players.filter(p => p.overall >= 72);
  if (!candidates.length) return;
  const moves = Math.min(2, candidates.length);
  const changed = [];
  for (let i = 0; i < moves; i++) {
    const player = candidates[Math.floor(Math.random() * candidates.length)];
    const eligibleClubs = state.clubs.filter(c => c.budget >= player.marketValue && c.id !== player.clubId);
    if (!eligibleClubs.length) continue;
    const club = eligibleClubs[Math.floor(Math.random() * eligibleClubs.length)];
    club.budget -= player.marketValue;
    player.clubId = club.id;
    changed.push(`${player.name} -> ${club.name}`);
  }
  if (changed.length) toast(`Fichajes automáticos: ${changed.join(", ")}`);
}

function processScheduledTransfers() {
  state.transferCounter++;
  if (state.transferCounter % 10 !== 0) return;
  processAutomaticTransfers();
}

function openCupForm() {
  openModal("Crear copa", `
    <form id="cupForm" class="form-grid">
      <div class="form-field full"><label>NOMBRE DE LA COPA</label><input class="form-control" name="name" required></div>
      <div class="form-field"><label>FORMATO</label><select class="form-control" name="format"><option>Eliminación directa</option><option>Fase de grupos</option><option>Dobles partidos</option></select></div>
      <div class="form-field"><label>CANTIDAD DE EQUIPOS</label><select class="form-control" name="teams">${[4,8,16,32].map(n => `<option>${n}</option>`).join("")}</select></div>
      <div class="modal-actions full"><button type="button" class="secondary-btn" id="cancelModal">Cancelar</button><button class="primary-btn">Crear copa</button></div>
    </form>`);
  $("#cancelModal").onclick = closeModal;
  $("#cupForm").onsubmit = event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.target));
    state.cups.push({ id:Date.now(), name:data.name, format:data.format, teams:Number(data.teams), champion:"Por definir" });
    closeModal(); renderAll(); toast("Copa creada");
  };
}

function openLeagueForm() {
  openModal("Crear liga", `
    <form id="leagueForm" class="form-grid">
      <div class="form-field full"><label>NOMBRE DE LA LIGA</label><input class="form-control" name="name" required></div>
      <div class="form-field"><label>CANTIDAD DE EQUIPOS</label><select class="form-control" name="teams">${[4,8,12,16,20,24,32].map(n => `<option>${n}</option>`).join("")}</select></div>
      <div class="form-field"><label>DIVISIÓN INICIAL</label><select class="form-control" name="division">${state.divisions.map(d => `<option>${esc(d)}</option>`).join("")}</select></div>
      <div class="modal-actions full"><button type="button" class="secondary-btn" id="cancelModal">Cancelar</button><button class="primary-btn">Crear liga</button></div>
    </form>`);
  $("#cancelModal").onclick = closeModal;
  $("#leagueForm").onsubmit = event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.target));
    const league = { id: Date.now(), name: data.name, teams: Number(data.teams), divisions: [data.division] };
    state.leagues.push(league);
    state.activeLeagueId = league.id;
    generateFixtures(Number(data.teams));
    closeModal();
    renderAll();
    toast("Liga creada");
  };
}

function generateFixtures(teamCount) {
  while (state.clubs.length < teamCount) {
    const index = state.clubs.length + 1;
    state.clubs.push({
      id: Date.now() + index, name:`Club ${index}`, short:`C${index}`.slice(0,3),
      division:"Primera", budget:15, color:"#334a6d", secondary:"#ffffff",
      stadium:`Estadio ${index}`, founded:2000+index, played:0, won:0, drawn:0, lost:0, gf:0, ga:0
    });
  }
  const available = state.clubs.slice(0, teamCount);
  state.fixtures = [];
  for (let i = 0; i < available.length; i += 2) {
    if (available[i + 1]) state.fixtures.push([available[i].id, available[i + 1].id, null, null]);
  }
  state.jornada = 1;
}

function generateRoundRobin(clubList) {
  const teams = [...clubList];
  if (teams.length < 2) return [];
  if (teams.length % 2) teams.push(null);
  const rounds = [];
  const count = teams.length;
  for (let round = 0; round < count - 1; round++) {
    const fixtures = [];
    for (let i = 0; i < count / 2; i++) {
      const home = teams[i];
      const away = teams[count - 1 - i];
      if (home && away) fixtures.push([home.id, away.id, null, null]);
    }
    rounds.push(fixtures);
    teams.splice(1, 0, teams.pop());
  }
  return rounds;
}

function generateAllRoundFixtures(division) {
  const clubs = state.clubs.filter(c => c.division === division);
  const rounds = generateRoundRobin(clubs);
  state.fixtures = rounds.flat();
  state.fixtureRounds = rounds;
  state.jornada = 1;
  state.transferCounter = 0;
  state.activeRoundIndex = 0;
  renderAll();
  toast(`Calendario creado: ${rounds.length} jornadas`);
}

function loadDivisionFixtures(division) {
  const clubs = state.clubs.filter(c => c.division === division);
  const rounds = generateRoundRobin(clubs);
  state.fixtureRounds = rounds;
  state.fixtures = rounds.flat();
  state.activeRoundIndex = 0;
  state.jornada = 1;
  renderAll();
}

function openFixtureEditor() {
  const division = $("#divisionSelect").value || "Primera";
  const clubs = state.clubs.filter(c => c.division === division);
  openModal("Crear fechas propias", `
    <form id="fixtureEditorForm" class="form-grid">
      <div class="form-field full"><label>MODO DE GENERACIÓN</label><select class="form-control" name="mode"><option value="automatic">Automático (todos contra todos)</option><option value="zones">Zonas</option><option value="custom">Personalizado</option></select></div>
      <div class="form-field"><label>DIVISIÓN</label><select class="form-control" name="division">${state.divisions.map(d => `<option ${d === division ? "selected" : ""}>${esc(d)}</option>`).join("")}</select></div>
      <div class="form-field"><label>CANTIDAD DE ZONAS</label><input class="form-control" type="number" name="zones" min="2" max="8" value="2"></div>
      <div class="form-field full"><label>PARTIDOS PERSONALIZADOS</label><textarea class="form-control" name="custom" rows="7" placeholder="Ejemplo: Boca Juniors:River Plate&#10;Racing Club:Independiente"></textarea><small style="color:var(--muted);display:block;margin-top:6px">Una línea por partido. Usar “Local:Visitante”.</small></div>
      <div class="modal-actions full"><button type="button" class="secondary-btn" id="cancelModal">Cancelar</button><button class="primary-btn">Generar fechas</button></div>
    </form>
    <p style="color:var(--muted);font-size:11px;margin-top:16px">Clubes disponibles: ${clubs.length}. Se generan jornadas equilibradas sin partidos repetidos en la misma vuelta.</p>`);
  $("#cancelModal").onclick = closeModal;
  $("#fixtureEditorForm").onsubmit = event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.target));
    const selectedClubs = state.clubs.filter(c => c.division === data.division);
    if (data.mode === "custom") {
      const lines = data.custom.split("\n").map(l => l.trim()).filter(Boolean);
      const parsed = lines.map(line => {
        const parts = line.split(":").map(x => x.trim());
        const home = state.clubs.find(c => c.name.toLowerCase() === parts[0]?.toLowerCase());
        const away = state.clubs.find(c => c.name.toLowerCase() === parts[1]?.toLowerCase());
        return home && away ? [home.id, away.id, null, null] : null;
      }).filter(Boolean);
      if (!parsed.length) return toast("Ingresá partidos válidos con nombres de clubes");
      state.fixtures = parsed;
    } else if (data.mode === "zones") {
      const zoneCount = Math.max(2, Math.min(8, Number(data.zones)));
      const grouped = Array.from({ length: zoneCount }, (_, i) => selectedClubs.filter((c, index) => index % zoneCount === i));
      state.fixtures = grouped.flatMap(zone => {
        const pairs = [];
        for (let i = 0; i < zone.length; i += 2) if (zone[i + 1]) pairs.push([zone[i].id, zone[i + 1].id, null, null]);
        return pairs;
      });
    } else {
      const rounds = generateRoundRobin(selectedClubs);
      state.fixtureRounds = rounds;
      state.activeRoundIndex = 0;
      state.fixtures = rounds.flat();
    }
    state.jornada = 1;
    closeModal();
    renderAll();
    toast("Fechas creadas correctamente");
  };
}

function applyPromotionRelegation() {
  const divisions = ["Primera", "Primera Nacional", "B Metropolitana", "Primera C"];
  const movements = [];
  const standingsByDivision = {};
  divisions.forEach(division => {
    standingsByDivision[division] = state.clubs
      .filter(c => c.division === division)
      .sort((a,b) => points(b)-points(a) || (b.gf-b.ga)-(a.gf-a.ga));
  });

  const moved = new Set();
  const relegated = {};
  ["Primera", "Primera Nacional", "B Metropolitana"].forEach(division => {
    const count = state.promotionRules[division].relegated;
    relegated[division] = standingsByDivision[division].slice(-count);
  });

  const targets = {
    "Primera": "Primera Nacional",
    "Primera Nacional": "B Metropolitana",
    "B Metropolitana": "Primera C"
  };
  ["Primera", "Primera Nacional", "B Metropolitana"].forEach(division => {
    (relegated[division] || []).forEach(club => {
      club.division = targets[division];
      moved.add(club.id);
      movements.push(`${club.name}: descendió a ${targets[division]}`);
    });
  });

  const promotionSource = ["Primera Nacional", "B Metropolitana", "Primera C"];
  promotionSource.forEach(source => {
    const rule = state.promotionRules[source];
    const candidates = standingsByDivision[source]
      .filter(c => !moved.has(c.id))
      .slice(0, rule.promoted);
    candidates.forEach((club, index) => {
      const destination = source === "Primera C"
        ? rule.promotedTo[index]
        : source === "Primera Nacional" ? "Primera" : "Primera Nacional";
      club.division = destination;
      moved.add(club.id);
      movements.push(`${club.name}: ascendió a ${destination}`);
    });
  });

  state.clubs.forEach(c => {
    c.averageSeasons = (c.averageSeasons || 3) + 1;
    c.averagePoints = (c.averagePoints ?? ((c.won * 3 + c.drawn) + (c.id % 7) * 18 + 24)) + points(c);
    c.played = 0; c.won = 0; c.drawn = 0; c.lost = 0; c.gf = 0; c.ga = 0;
    c.form = [];
  });
  state.jornada = 1;
  state.fixtures = [];
  state.seasonYear ||= 2026;
  state.movementHistory ||= [];
  state.movementHistory.unshift({ year: state.seasonYear, movements: [...movements] });
  state.seasonYear++;
  renderAll();
  toast(movements.length ? movements.slice(0, 3).join(" · ") : "No hubo movimientos");
  openModal("Resultados de ascensos y descensos", `
    <div style="max-height:60vh;overflow:auto">
      ${movements.length ? movements.map(m => `<div class="fixture"><strong>${esc(m)}</strong></div>`).join("") : `<p style="color:var(--muted)">No hubo movimientos por completar la temporada.</p>`}
    </div>
    <div class="modal-actions"><button class="primary-btn" id="closeRulesResult">Cerrar</button></div>`);
  $("#closeRulesResult").onclick = closeModal;
}

function renderMovementHistory() {
  const container = $("#movementHistory");
  if (!container) return;
  const history = [...(state.movementHistory || [])].sort((a, b) => b.year - a.year);
  container.innerHTML = history.length
    ? history.map(entry => `
        <article class="movement-season">
          <h4>Temporada ${esc(entry.year)}</h4>
          ${entry.movements.length
            ? [...entry.movements]
                .sort((a, b) => {
                  const divisionOrder = ["Primera", "Primera Nacional", "B Metropolitana", "Primera C"];
                  const divisionA = divisionOrder.findIndex(division => a.includes(division));
                  const divisionB = divisionOrder.findIndex(division => b.includes(division));
                  const categoryA = a.includes("ascendió") ? 0 : 1;
                  const categoryB = b.includes("ascendió") ? 0 : 1;
                  return categoryA - categoryB || (divisionA === -1 ? 99 : divisionA) - (divisionB === -1 ? 99 : divisionB);
                })
                .map(item => `<p>${esc(item)}</p>`).join("")
            : "<p>No hubo movimientos.</p>"}
        </article>`).join("")
    : '<div class="empty-state">Todavía no hay ascensos ni descensos registrados.</div>';
}

function openDivisionManager() {
  openModal("Divisiones, ascensos y descensos", `
    <form id="divisionForm" class="form-grid">
      <div class="form-field full"><label>NUEVA DIVISIÓN</label><input class="form-control" name="division" placeholder="Ej. Primera C" required></div>
      <div class="modal-actions full"><button type="button" class="secondary-btn" id="cancelModal">Cancelar</button><button class="primary-btn">Crear división</button></div>
    </form>
    <hr style="border-color:var(--border);margin:22px 0">
    <form id="moveForm" class="form-grid">
      <div class="form-field"><label>CLUB</label><select class="form-control" name="club">${state.clubs.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join("")}</select></div>
      <div class="form-field"><label>MOVER A</label><select class="form-control" name="division">${state.divisions.map(d => `<option>${esc(d)}</option>`).join("")}</select></div>
      <div class="modal-actions full"><button class="primary-btn">Confirmar ascenso/descenso</button></div>
    </form>`);
  $("#cancelModal").onclick = closeModal;
  $("#divisionForm").onsubmit = event => {
    event.preventDefault();
    const name = new FormData(event.target).get("division").trim();
    if (!state.divisions.includes(name)) state.divisions.push(name);
    closeModal(); renderAll(); toast("División creada");
  };
  $("#moveForm").onsubmit = event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.target));
    clubById(data.club).division = data.division;
    closeModal(); renderAll(); toast("Club movido de división");
  };
}

function openCompetitionManager(leagueId = null) {
  const league = leagueId ? state.leagues.find(l => l.id === leagueId) : state.leagues[0];
  openModal(`Gestionar clubes · ${league.name}`, `
    <form id="competitionForm" class="form-grid">
      <input type="hidden" name="leagueId" value="${league.id}">
      <div class="form-field full"><label>LIGA / DIVISIÓN</label><select class="form-control" name="division">${state.divisions.map(d => `<option ${league.divisions.includes(d) ? "selected" : ""}>${esc(d)}</option>`).join("")}</select></div>
      <div class="form-field full"><label>CLUB ASIGNADO</label><select class="form-control" name="club">${state.clubs.map(c => `<option value="${c.id}" ${league.divisions.includes(c.division) ? "selected" : ""}>${esc(c.name)} · ${esc(c.division)}</option>`).join("")}</select></div>
      <div class="modal-actions full"><button type="button" class="secondary-btn" id="cancelModal">Cancelar</button><button class="primary-btn">Asignar club</button></div>
    </form>
    <hr style="border-color:var(--border);margin:22px 0">
    <div id="leagueClubList"></div>`);
  $("#cancelModal").onclick = closeModal;
  const renderList = () => {
    const clubs = state.clubs.filter(c => league.divisions.includes(c.division));
    $("#leagueClubList").innerHTML = clubs.length ? `<p style="color:var(--muted);font-size:11px;margin-bottom:10px">Clubes asignados</p>${clubs.map(c => `<div class="fixture"><strong>${esc(c.name)}</strong><span>${esc(c.division)}</span></div>`).join("")}` : `<p style="color:var(--muted);font-size:11px">No hay clubes asignados.</p>`;
  };
  renderList();
  $("#competitionForm").onsubmit = event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.target));
    const club = clubById(data.club);
    club.division = data.division;
    league.divisions = [data.division];
    renderList();
    renderAll();
    toast(`${club.name} asignado a ${data.division}`);
  };
}

function openCoachForm() {
  openModal("Crear entrenador", `
    <form id="coachForm" class="form-grid">
      <div class="form-field full"><label>NOMBRE</label><input class="form-control" name="name" required></div>
      <div class="form-field"><label>CLUB</label><select class="form-control" name="clubId">${state.clubs.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join("")}</select></div>
      <div class="form-field"><label>EDAD</label><input class="form-control" type="number" min="25" max="75" name="age" value="45" required></div>
      <div class="form-field full"><label>ESPECIALIDAD</label><input class="form-control" name="specialty" value="Táctica" required></div>
      <div class="modal-actions full"><button type="button" class="secondary-btn" id="cancelModal">Cancelar</button><button class="primary-btn">Guardar entrenador</button></div>
    </form>`);
  $("#cancelModal").onclick = closeModal;
  $("#coachForm").onsubmit = event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.target));
    state.coaches.push({ id: Date.now(), name:data.name, clubId:Number(data.clubId), age:Number(data.age), specialty:data.specialty });
    closeModal(); renderAll(); toast("Entrenador creado");
  };
}

function saveGame() {
  localStorage.setItem("mfw-save", JSON.stringify(state));
  toast("Partida guardada correctamente");
}

function loadGame() {
  const raw = localStorage.getItem("mfw-save");
  if (!raw) return toast("No hay partidas guardadas");
  const saved = JSON.parse(raw);
  Object.assign(state, saved);
  state.clubs.forEach(club => {
    club.form = Array.isArray(club.form)
      ? club.form.filter(result => ["G", "E", "P"].includes(result)).slice(-5)
      : [];
  });
  syncRecentFormFromFixtures();
  renderAll();
  toast("Partida cargada");
}

function resetGame() {
  openModal("Reiniciar partida", `
    <p style="color:var(--muted);line-height:1.7">Elegí qué querés reiniciar. Esta acción no se puede deshacer.</p>
    <div class="form-grid" style="margin-top:18px">
      <button class="secondary-btn" id="resetSeasonBtn">Nueva temporada</button>
      <button class="primary-btn" id="resetAllBtn" style="background:var(--danger);color:white">Partida completa</button>
    </div>
    <div class="modal-actions"><button class="secondary-btn" id="cancelModal">Cancelar</button></div>`);
  $("#cancelModal").onclick = closeModal;
  $("#resetSeasonBtn").onclick = () => {
    const initialClubs = structuredClone(clubsSeed);
    initialClubs.forEach(c => {
        c.played = 0; c.won = 0; c.drawn = 0; c.lost = 0; c.gf = 0; c.ga = 0; c.form = [];
    });
    state.clubs = initialClubs;
    state.players = structuredClone(playersSeed);
    state.jornada = 1;
    const rounds = generateRoundRobin(initialClubs.filter(c => c.division === "Primera"));
    state.fixtureRounds = rounds;
    state.fixtures = rounds.flat();
    state.activeRoundIndex = 0;
    state.selectedClubId = 1;
    closeModal();
    renderAll();
    saveGame();
    toast("Partida reiniciada a la tabla inicial");
  };
  $("#resetAllBtn").onclick = () => {
    localStorage.removeItem("mfw-save");
    location.reload();
  };
}

function resetCurrentStatistics() {
  state.clubs.forEach(c => {
    c.played = 0;
    c.won = 0;
    c.drawn = 0;
    c.lost = 0;
    c.gf = 0;
    c.ga = 0;
    c.form = [];
  });
  state.fixtures.forEach(f => {
    f[2] = null;
    f[3] = null;
  });
  state.jornada = 1;
  state.activeRoundIndex = 0;
  renderAll();
  saveGame();
  toast("Estadísticas reiniciadas a cero");
}

$$(".nav-item[data-view]").forEach(btn => btn.addEventListener("click", () => {
  $$(".nav-item[data-view]").forEach(b => b.classList.toggle("active", b === btn));
  $$(".view").forEach(v => v.classList.toggle("active", v.id === btn.dataset.view));
  $("#pageTitle").textContent = ({inicio:"Panel de mando",clubes:"Mis clubes",liga:"Liga",ranking:"Ranking",mercado:"Mercado",jugadores:"Jugadores",copas:"Copas","copa-argentina":"Copa Argentina",juego:"Torneo por puntos",afa:"Presidencia de la AFA"})[btn.dataset.view];
}));

$$("[data-go]").forEach(b => b.addEventListener("click", () => $(`.nav-item[data-view="${b.dataset.go}"]`).click()));
$("#gameResetBtn").onclick = openTournamentSetup;
$("#addResultBtn").onclick = openTournamentResult;
$("#closeModal").onclick = closeModal;
$("#modal").addEventListener("click", e => { if (e.target === $("#modal")) closeModal(); });
$("#newClubBtn").onclick = () => openClubForm();
$("#createClubBtn").onclick = () => openClubForm();
$("#createPlayerBtn").onclick = () => openPlayerForm();
$("#createCoachBtn").onclick = openCoachForm;
$("#createLeagueBtn").onclick = openLeagueForm;
$("#fixtureEditorBtn").onclick = openFixtureEditor;
$("#applyRulesBtn").onclick = applyPromotionRelegation;
$("#nextSeasonBtn").onclick = applyPromotionRelegation;
$("#averageDivision").onchange = renderAverages;
$("#rankingSelect").onchange = renderRanking;
$("#manageDivisionsBtn").onclick = openDivisionManager;
$("#afaDivisionBtn").onclick = openDivisionManager;
$("#afaCompetitionsBtn").onclick = () => openCompetitionManager(state.leagues[0].id);
$("#createCupBtn").onclick = openCupForm;
$("#generateCopaArgentinaBtn").onclick = generateCopaArgentina;
$("#manualCopaArgentinaBtn").onclick = advanceCopaArgentinaManual;
$("#simulateCopaArgentinaBtn").onclick = simulateCopaArgentinaRound;
$("#resetCopaArgentinaBtn").onclick = () => {
  state.copaArgentina = { participants: [], rounds: [], roundIndex: 0, byeIds: [], championId: null };
  renderCopaArgentina();
  saveGame();
  toast("Copa Argentina reiniciada");
};
$("#saveBtn").onclick = saveGame;
$("#loadBtn").onclick = loadGame;
$("#resetBtn").onclick = resetGame;
resetCurrentStatistics();
loadDivisionFixtures("Primera");
["#heroSimBtn","#dashboardSimBtn","#leagueSimBtn"].forEach(sel => $(sel).onclick = simulateRound);
$("#manualResultBtn").onclick = () => {
  const index = state.fixtures.findIndex(f => f[2] === null);
  if (index === -1) return toast("No quedan partidos pendientes");
  openResult(index);
};
$("#previousFixtureBtn").onclick = () => changeFixtureRound(-1);
$("#nextFixtureBtn").onclick = () => changeFixtureRound(1);
$("#matchModeBtn").onclick = toggleMatchMode;
$("#simulateLeagueBtn").onclick = simulateEntireLeague;
$("#divisionSelect").onchange = event => loadDivisionFixtures(event.target.value);
$("#marketSearch").oninput = renderMarket;
$("#notificationBtn").onclick = () => toast("No hay nuevas notificaciones");

renderAll();
renderRanking();
renderTournamentTracker();
