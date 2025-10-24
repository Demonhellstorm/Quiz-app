const quizData = [
            {
                question: '"Science of relationships between organisms and their environments" is the definition of:',
                options: ["conservation", "preservation", "environmentalism", "ecology"],
                correct: 3
            },
            {
                question: "The Trinity explosion of 1945 is taken as the beginning of the",
                options: ["Holocene", "Cenocene", "Anthropocene", "Eocene"],
                correct: 2
            },
            {
                question: "Sustainable harvest of resources falls under the category of:",
                options: ["conservation", "preservation", "environmentalism", "none of the above"],
                correct: 0
            },
            {
                question: "The quantum of human impacts can be written as",
                options: ["I = P + A + T", "I = P X A + T", "I = P X A X T", "I = P + A X T"],
                correct: 2
            },
            {
                question: "The discipline of Demography is most closely related to:",
                options: ["Phytogeography", "Zoogeography", "Population Geography", "Economic Geography"],
                correct: 2
            },
            {
                question: '"The rate of any biological process is limited by that factor in least amount relative to requirement, so there is a single limiting factor." This is the statement for',
                options: ["Liebig's law of the minimum", "Liebig's law of the maximum", "Shelford's law of tolerance", "Shelford's law of intolerance"],
                correct: 0
            },
            {
                question: '"The geographical distribution of a species will be controlled by that environmental factor for which the organism has the narrowest range of tolerance." This is the statement for',
                options: ["Liebig's law of the minimum", "Liebig's law of the maximum", "Shelford's law of tolerance", "Shelford's law of intolerance"],
                correct: 2
            },
            {
                question: "The regional approach to Geography was developed by:",
                options: ["Alexander von Humboldt", "Karl Ritter", "Rene Descartes", "Eratosthenes"],
                correct: 1
            },
            {
                question: "Good climate is a",
                options: ["chemical factor", "demographic factor", "push factor", "pull factor"],
                correct: 3
            },
            {
                question: "Scarcity of food is a",
                options: ["chemical factor", "demographic factor", "push factor", "pull factor"],
                correct: 2
            },
            {
                question: "In an undisturbed sedimentary strata, bottom layers are older than layers above them. This is known as",
                options: ["Principle of superposition", "Principle of original horizontality", "Principle of lateral continuity", "Principle of inclusions"],
                correct: 0
            },
            {
                question: "Mount Vesuvius is an example of",
                options: ["Shield volcano", "Composite volcano", "Caldera", "Flood basalt province"],
                correct: 1
            },
            {
                question: "Krakatoa eruption resulted in the formation of",
                options: ["Shield volcano", "Stratovolcano", "Caldera", "Flood basalt province"],
                correct: 2
            },
            {
                question: "Which of these is not a method of absolute dating?",
                options: ["radioisotope dating", "thermoluminescence dating", "inclusion study", "fission track dating"],
                correct: 2
            },
            {
                question: "Which of these is true about S waves?",
                options: ["They are longitudinal in nature", "They are transverse in nature", "They cannot move through solids, liquids and gases", "They are the first to reach the surface of the Earth"],
                correct: 1
            },
            {
                question: "Hawaiian volcanoes are an example of",
                options: ["Shield volcano", "Stratovolcano", "Caldera", "Flood basalt province"],
                correct: 0
            },
            {
                question: "Within a depositional basin, strata are laterally continuous in all directions till the edge of the basin. This is known as",
                options: ["Principle of superposition", "Principle of original horizontality", "Principle of lateral continuity", "Principle of inclusions"],
                correct: 2
            },
            {
                question: "Which of these is a gas giant?",
                options: ["Mercury", "Venus", "Mars", "Saturn"],
                correct: 3
            },
            {
                question: "Assemblage of fossils are unique to the time that they lived in, and so can be used to age rocks across a wide geographic distribution. This is known as",
                options: ["Principle of fossil succession", "Principle of original horizontality", "Principle of superposition", "Principle of cross-cutting relationships"],
                correct: 0
            },
            {
                question: "Which of these is an example of direct source of information about the Earth?",
                options: ["earthquake", "volcanic eruption", "magnetic survey", "gravity anomaly"],
                correct: 1
            },
            {
                question: '"the points where three or more cirques meet" is the definition of',
                options: ["cirque", "arete", "horn", "hanging valley"],
                correct: 2
            },
            {
                question: "Which of these is an example of endogenic process?",
                options: ["weathering", "mass movement", "erosion", "folding"],
                correct: 3
            },
            {
                question: "Sandstone is an example of",
                options: ["siliciclastic rock", "carbonate rock", "evaporite rock", "phosphatic rock"],
                correct: 0
            },
            {
                question: '"smooth oval-shaped ridge-like features comprised of glacial till, gravel and sand arranged parallel to the direction of ice movement" is the definition of',
                options: ["glacial till", "outwash deposit", "esker", "drumlin"],
                correct: 3
            },
            {
                question: "Which of these is an example of exogenic process?",
                options: ["volcanism", "earthquake", "plate tectonics", "deposition"],
                correct: 3
            },
            {
                question: '"white or colourless hard mineral virtually insoluble in water" is a description of',
                options: ["amphiboles", "quartz", "feldspar", "pyroxene"],
                correct: 1
            },
            {
                question: "Dolomite is an example of",
                options: ["siliciclastic rock", "carbonate rock", "evaporite rock", "phosphatic rock"],
                correct: 1
            },
            {
                question: '"green or black coloured inosilicate minerals forming prism or needle-like crystals" is a description of',
                options: ["amphiboles", "feldspar", "mica", "pyroxene"],
                correct: 0
            },
            {
                question: '"deep, long and wide troughs or basins with very steep concave to vertically dropping high walls as its head and sides" is the definition of',
                options: ["cirque", "arete", "horn", "hanging valley"],
                correct: 0
            },
            {
                question: '"magnesium iron silicate; a primary component of the Earth\'s upper mantle" is a description of',
                options: ["amphiboles", "feldspar", "quartz", "olivine"],
                correct: 3
            },
            {
                question: "Which of these air masses is generally cool and moist?",
                options: ["cP", "cT", "mP", "mT"],
                correct: 2
            },
            {
                question: "Which of these air masses is generally cold and dry?",
                options: ["cP", "cT", "mP", "mT"],
                correct: 0
            },
            {
                question: "The ISS orbits in which layer?",
                options: ["Troposphere", "Stratosphere", "Mesosphere", "Thermosphere"],
                correct: 3
            },
            {
                question: "The government came up with a regulation that incandescent bulbs be replaced by LED bulbs, so that electricity consumption and release of carbon dioxide from power plants is reduced. In the context of climate change, such an action would be called",
                options: ["adaptation", "mitigation", "deceleration", "maladaptation"],
                correct: 1
            },
            {
                question: "Surplus seed and sperm banking is an adaptation option to facilitate",
                options: ["resistance to climate changes", "resilience to climate changes", "response to climate changes", "none of these"],
                correct: 1
            },
            {
                question: "The classical period for taking averages for climate is",
                options: ["10 years", "20 years", "30 years", "40 years"],
                correct: 2
            },
            {
                question: "Noctilucent clouds are present in which layer?",
                options: ["Troposphere", "Stratosphere", "Mesosphere", "Thermosphere"],
                correct: 2
            },
            {
                question: "Because of climate change, Mudumalai Tiger Reserve is suffering from frequent droughts. The management has built several artificial water holes for animals, and fills them up regularly with tankers. In the context of climate change, such an action would be called",
                options: ["adaptation", "mitigation", "deceleration", "maladaptation"],
                correct: 0
            },
            {
                question: "Which of these is home to the ozone layer?",
                options: ["Troposphere", "Stratosphere", "Mesosphere", "Thermosphere"],
                correct: 1
            },
            {
                question: "Most of the weather phenomena occur in",
                options: ["Troposphere", "Stratosphere", "Mesosphere", "Thermosphere"],
                correct: 0
            },
            {
                question: "Equal density curves are called",
                options: ["isopycnal curves", "isohaline curves", "isotherm curves", "isobuoyant curves"],
                correct: 0
            },
            {
                question: "Which of these is a minor feature of the ocean floor?",
                options: ["continental shelf", "continental slope", "guyot", "abyssal plain"],
                correct: 2
            },
            {
                question: '"mountains with pointed summits rising from the sea floor, but not reaching the surface of the ocean" is a description of',
                options: ["oceanic deep / trench", "mid-oceanic ridge", "seamount", "atoll"],
                correct: 2
            },
            {
                question: "Which of these is the largest habitat on the Earth?",
                options: ["continental shelf", "continental slope", "guyot", "abyssal plain"],
                correct: 3
            },
            {
                question: "Which of these are the largest mountain ranges on Earth?",
                options: ["oceanic deep / trench", "mid-oceanic ridge", "seamount", "atoll"],
                correct: 1
            },
            {
                question: '"deep valleys, often cutting across continental shelves and slopes" is a description of',
                options: ["oceanic deep / trench", "mid-oceanic ridge", "guyot", "submarine canyon"],
                correct: 3
            },
            {
                question: "Continental slope has a gradient of",
                options: ["0-1 degree", "1-2 degree", "2-5 degree", "5-10 degree"],
                correct: 2
            },
            {
                question: "Which of these is not a prominent tidal pattern?",
                options: ["diurnal", "mixed diurnal", "semidiurnal", "mixed semidiurnal"],
                correct: 1
            },
            {
                question: '"relatively steep-sided, narrow, deep basins" is a description of',
                options: ["oceanic deep / trench", "mid-oceanic ridge", "seamount", "atoll"],
                correct: 0
            },
            {
                question: "In the sea, a layer where the temperature decreases rapidly from the mixed upper layer to the cold deeper layer is called",
                options: ["isopycnal", "thermophil", "thermohaline", "thermocline"],
                correct: 3
            },
            {
                question: "In Koeppen classification, which is hot summer temperature?",
                options: ["h", "k", "a", "b"],
                correct: 2
            },
            {
                question: "In Koeppen classification, which is desert precipitation?",
                options: ["W", "S", "f", "s"],
                correct: 0
            },
            {
                question: "India's location is",
                options: ["Equatorial in South, Tropical in North", "Tropical in South, Equatorial in North", "Tropical in South, Sub-tropical in North", "Sub-tropical in South, Tropical in North"],
                correct: 2
            },
            {
                question: "In Koeppen classification, which is cold arid temperature?",
                options: ["h", "k", "a", "b"],
                correct: 1
            },
            {
                question: "In Koeppen classification, which is winter dry precipitation?",
                options: ["w", "S", "f", "s"],
                correct: 0
            },
            {
                question: "In Koeppen classification, which is cool summer temperature?",
                options: ["c", "d", "F", "T"],
                correct: 0
            },
            {
                question: "Which of these is the correct sequence of seasons in India?",
                options: ["Hot weather season → Retreating monsoon season → South-West monsoon season → Cold weather season", "Hot weather season → South-West monsoon season → Retreating monsoon season → Cold weather season", "Hot weather season → Cold weather season → South-West monsoon season → Retreating monsoon season", "Hot weather season → South-West monsoon season → Cold weather season → Retreating monsoon season"],
                correct: 1
            },
            {
                question: "In Koeppen classification, which is monsoonal precipitation?",
                options: ["W", "S", "m", "s"],
                correct: 2
            },
            {
                question: "Physiography is the outcome of",
                options: ["structure", "process", "stage of development", "all of these"],
                correct: 3
            },
            {
                question: "In Koeppen classification, which is equatorial climate?",
                options: ["A", "B", "C", "D"],
                correct: 0
            },
            {
                question: "Soil formation is dependent upon",
                options: ["vegetation", "time", "climate", "all of the above"],
                correct: 3
            },
            {
                question: "Which of these is not a characteristic of pioneer species",
                options: ["ability to grow on bare rocks", "ability to tolerate extreme temperatures", "large size", "short life span"],
                correct: 2
            },
            {
                question: '"groups of actually or potentially interbreeding natural populations, which are reproductively isolated from other such groups" is a definition of',
                options: ["cells", "species", "ecosystems", "biomes"],
                correct: 1
            },
            {
                question: "Mechanical action of ocean waves is an example of",
                options: ["chemical weathering", "physical weathering", "biological weathering", "none of the above"],
                correct: 1
            },
            {
                question: "The climax near Tindni village is being controlled by disturbance by cattle. This is an example of",
                options: ["climatic climax", "edaphic climax", "disclimax", "catastrophic climax"],
                correct: 2
            },
            {
                question: "Carbonation is an example of",
                options: ["chemical weathering", "physical weathering", "biological weathering", "none of the above"],
                correct: 0
            },
            {
                question: "In soil profile, C refers to",
                options: ["organic surface layer", "topsoil layer", "subsoil layer", "substratum layer"],
                correct: 3
            },
            {
                question: "A climax caused by wildfires is an example of",
                options: ["climatic climax", "edaphic climax", "disclimax", "catastrophic climax"],
                correct: 3
            },
            {
                question: "Regur is a term for",
                options: ["black cotton soil", "alluvial soil", "saline soil", "red and yellow soil"],
                correct: 0
            },
            {
                question: '"the diversity that exists among different geographies" is',
                options: ["alpha (α) biodiversity", "beta (β) biodiversity", "gamma (γ) biodiversity", "delta (δ) biodiversity"],
                correct: 2
            },
            {
                question: "The fig tree bears fruits in times when animals do not have much access to food. In this context, it would be a good example of",
                options: ["least concern species", "keystone species", "flagship species", "extinct species"],
                correct: 1
            },
            {
                question: 'The "subset of physical and biotic environmental factors that permit an animal (or plant) to survive and reproduce" is the definition of',
                options: ["habitat", "ecosystem", "biome", "biosphere"],
                correct: 0
            },
            {
                question: "Which of these correctly represents the process of habitat fragmentation and loss?",
                options: ["Original forest → Dissection → Perforation → Fragmentation → Attrition", "Original forest → Dissection → Attrition → Fragmentation → Perforation", "Original forest → Dissection → Perforation → Attrition → Fragmentation", "Original forest → Dissection → Fragmentation → Perforation → Attrition"],
                correct: 0
            },
            {
                question: "Soil formation is an example of",
                options: ["provisioning service", "regulating service", "supporting service", "cultural service"],
                correct: 2
            },
            {
                question: "Biological control of pest populations is an example of",
                options: ["provisioning service", "regulating service", "supporting service", "cultural service"],
                correct: 1
            },
            {
                question: "The acronym HIPPO does not include",
                options: ["habitat loss", "invasive species", "pollination", "pollution"],
                correct: 2
            },
            {
                question: "The tiger has a home range of several square kilometres, regulates the ecosystem through controlling herbivore populations and trophic cascades, and people come to tiger reserves to watch tigers. Thus, the tiger can be called as",
                options: ["umbrella species", "keystone species", "flagship species", "all of the above"],
                correct: 3
            },
            {
                question: "People come to Sessa orchid sanctuary in Arunachal Pradesh to witness orchids, which in this context would be classified as",
                options: ["umbrella species", "keystone species", "flagship species", "extinct species"],
                correct: 2
            },
            {
                question: "Captive breeding is an example of",
                options: ["in-situ conservation", "ex-situ conservation", "in-situ preservation", "ex-situ preservation"],
                correct: 1
            },
            {
                question: "We prefer those areas for the creation of a conservation reserve where the level of threat is",
                options: ["very high", "medium", "very low", "non-existent"],
                correct: 1
            },
            {
                question: "According to Malthusian model,",
                options: ["Population grows in geometric progression, food supply increases in arithmetic progression", "Population grows in geometric progression, food supply increases in geometric progression", "Population grows in arithmetic progression, food supply increases in arithmetic progression", "Population grows in arithmetic progression, food supply increases in geometric progression"],
                correct: 0
            },
            {
                question: "Which of these is commonly observed during humanising of nature?",
                options: ["environmental determinism", "possibilism", "neodeterminism", "stop and go determinism"],
                correct: 1
            },
            {
                question: "Which of these is a pillar of sustainability",
                options: ["social sustainability", "industrial sustainability", "agricultural sustainability", "trans-boundary sustainability"],
                correct: 0
            },
            {
                question: "Which of these is commonly observed in primitive societies?",
                options: ["environmental determinism", "possibilism", "neodeterminism", "stop and go determinism"],
                correct: 0
            },
            {
                question: "The demographic transition sees a society move from",
                options: ["high birth rate, low death rate to low birth rate, high death rate", "low birth rate, high death rate to low birth rate, low death rate", "high birth rate, high death rate to low birth rate, low death rate", "high birth rate, high death rate to low birth rate, high death rate"],
                correct: 2
            },
            {
                question: "The logistic growth equation curve is",
                options: ["I-shaped", "J-shaped", "S-shaped", "U-shaped"],
                correct: 2
            },
            {
                question: "Which of these is a preventive check according to Malthus?",
                options: ["foresight", "vice", "misery", "flood"],
                correct: 0
            },
            {
                question: "Which of these is not a pillar of sustainability?",
                options: ["environmental sustainability", "economic sustainability", "trans-boundary sustainability", "social sustainability"],
                correct: 2
            },
            {
                question: 'The book "An Essay on the Principle of Population" was written by',
                options: ["Darwin", "Malthus", "Spencer", "Owens"],
                correct: 1
            },
            {
                question: "Which of these is a positive check according to Malthus?",
                options: ["late marriage", "war", "celibacy", "moral restraint"],
                correct: 1
            },
            {
                question: "Hydrogen for nuclear fusion comes under the category of",
                options: ["potential resources", "actual resources", "reserve resources", "stock resources"],
                correct: 3
            },
            {
                question: "Which of these is the largest source of ammonia (NH3) in the atmosphere?",
                options: ["animal manure", "mineral fertiliser", "crops and their decomposition", "human waste"],
                correct: 0
            },
            {
                question: '"the part of actual resources that can be developed profitably in the future" is a definition of',
                options: ["potential resources", "actual resources", "reserve resources", "stock resources"],
                correct: 2
            },
            {
                question: "Timber from forests that is being harvested can be categorised under",
                options: ["potential resources", "actual resources", "reserve resources", "stock resources"],
                correct: 1
            },
            {
                question: "Rain gardens are primarily meant to",
                options: ["reduce water usage", "increase recharge to groundwater", "protect existing water sources", "increase water flow to streams"],
                correct: 1
            },
            {
                question: "Oil that has not been drilled can be categorised under",
                options: ["potential resources", "actual resources", "reserve resources", "stock resources"],
                correct: 0
            },
            {
                question: "Which of these is the largest source of nitrogen oxides in the atmosphere?",
                options: ["electricity generation", "mobile sources", "industrial processes", "waste disposal"],
                correct: 1
            },
            {
                question: '"those resources that are currently being used after surveying, quantification and qualification" is a definition of',
                options: ["potential resources", "actual resources", "reserve resources", "stock resources"],
                correct: 1
            },
            {
                question: '"those resources that may be used in the future" is a definition of',
                options: ["potential resources", "actual resources", "reserve resources", "stock resources"],
                correct: 0
            },
            {
                question: "Low concentration ores come in the category of",
                options: ["potential resources", "actual resources", "reserve resources", "stock resources"],
                correct: 2
            },
            {
                question: "New Delhi can best be categorised as",
                options: ["administrative town", "industrial town", "transport town", "commercial town"],
                correct: 0
            },
            {
                question: "Which of these is a factor governing barrier effect of roads?",
                options: ["traffic intensity", "speed of vehicles", "driver sensitivity", "all of these"],
                correct: 3
            },
            {
                question: "Which of these is a factor governing barrier effect of roads?",
                options: ["presence and location of animal crossings", "movement pattern of species", "species specific preference of road use", "all of these"],
                correct: 3
            },
            {
                question: "Varanasi can best be categorised as",
                options: ["mining town", "garrison town", "educational town", "religious town"],
                correct: 3
            },
            {
                question: '"the ability to produce a good using fewer inputs than another producer" is',
                options: ["comparative advantage", "absolute advantage", "production advantage", "resource advantage"],
                correct: 1
            },
            {
                question: '"the price of a good that prevails in the world market for that good" is the definition of',
                options: ["export price", "import price", "world price", "domestic price"],
                correct: 2
            },
            {
                question: "Visakhapatnam can best be categorised as",
                options: ["administrative town", "industrial town", "transport town", "commercial town"],
                correct: 2
            },
            {
                question: "Which of these is / are example(s) of mitigation measures to mitigate impacts of linear infrastructure on wildlife?",
                options: ["land bridges", "canopy bridges", "glider poles", "all of these"],
                correct: 3
            },
            {
                question: "Bhilai can best be categorised as",
                options: ["administrative town", "industrial town", "transport town", "commercial town"],
                correct: 1
            },
            {
                question: '"the ability to produce a good at a lower opportunity cost than another producer" is a definition of',
                options: ["real advantage", "monetary advantage", "comparative advantage", "opportunity advantage"],
                correct: 2
            },
            {
                question: "The time of flight for LiDAR is 0.00001 sec. Find the distance of the object from the instrument.",
                options: ["500 m", "1000 m", "1500 m", "2000 m"],
                correct: 2
            },
            {
                question: "Which of these uses imputed willingness to pay?",
                options: ["market price method", "replacement cost method", "travel cost method", "contingent valuation method"],
                correct: 1
            },
            {
                question: '"The situation of people, infrastructure, housing, production capacities and other tangible human assets located in hazard-prone areas." is a definition for',
                options: ["hazard", "exposure", "vulnerability", "disaster"],
                correct: 1
            },
            {
                question: '"A process, phenomenon or human activity that may cause loss of life, injury or other health impacts, property damage, social and economic disruption or environmental degradation." is a definition for',
                options: ["hazard", "exposure", "vulnerability", "disaster"],
                correct: 0
            },
            {
                question: '"A serious disruption of the functioning of a community or a society at any scale due to hazardous events interacting with conditions of exposure, vulnerability and capacity, leading to one or more of the following: human, material, economic and environmental losses and impacts." is a definition for',
                options: ["hazard", "exposure", "vulnerability", "disaster"],
                correct: 3
            },
            {
                question: '"The combination of all the strengths, attributes and resources available within an organisation, community or society to manage and reduce disaster risks and strengthen resilience." is a definition for',
                options: ["contingency", "disaster management", "vulnerability", "capacity"],
                correct: 3
            },
            {
                question: "Bathymetric LiDAR uses",
                options: ["far infrared light", "near infrared light", "orange light", "green light"],
                correct: 3
            },
            {
                question: "IMU stands for",
                options: ["Imperial metering unit", "Inertial metering unit", "Imperial measurement unit", "Inertial measurement unit"],
                correct: 3
            },
            {
                question: "Which of these is not a consumptive value?",
                options: ["timber", "firewood", "non-timber forest products", "education"],
                correct: 3
            },
            {
                question: "The frequency of flyovers is an indicator of",
                options: ["spatial resolution", "temporal resolution", "spectral resolution", "radiometric resolution"],
                correct: 1
            }
        ];

        let currentQuestion = 0;
        let score = 0;
        let userAnswers = [];
        let answerSubmitted = [];
        let quizQuestions = [];

        function shuffleArray(array) {
            const shuffled = [...array];
            for (let i = shuffled.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
            }
            return shuffled;
        }

        function startQuiz(shuffle = false) {
            if (shuffle) {
                quizQuestions = shuffleArray(quizData);
            } else {
                quizQuestions = [...quizData];
            }
            
            document.getElementById('startScreen').style.display = 'none';
            document.getElementById('quizScreen').style.display = 'block';
            loadQuestion();
        }

        function loadQuestion() {
            const question = quizQuestions[currentQuestion];
            document.getElementById('questionText').textContent = question.question;
            document.getElementById('questionNumber').textContent = `Question ${currentQuestion + 1} of ${quizQuestions.length}`;
            document.getElementById('score').textContent = `Score: ${score}`;
            
            const optionsContainer = document.getElementById('optionsContainer');
            optionsContainer.innerHTML = '';
            
            question.options.forEach((option, index) => {
                const optionDiv = document.createElement('div');
                optionDiv.className = 'option';
                optionDiv.textContent = option;
                
                if (answerSubmitted[currentQuestion]) {
                    optionDiv.classList.add('disabled');
                    if (index === question.correct) {
                        optionDiv.classList.add('correct');
                    } else if (index === userAnswers[currentQuestion]) {
                        optionDiv.classList.add('incorrect');
                    }
                } else {
                    optionDiv.onclick = () => selectOption(index);
                    if (userAnswers[currentQuestion] === index) {
                        optionDiv.classList.add('selected');
                    }
                }
                
                optionsContainer.appendChild(optionDiv);
            });

            if (answerSubmitted[currentQuestion]) {
                showFeedback();
            } else {
                hideFeedback();
            }

            updateProgressBar();
            updateNavigationButtons();
        }

        function selectOption(index) {
            if (answerSubmitted[currentQuestion]) return;
            
            const question = quizQuestions[currentQuestion];
            userAnswers[currentQuestion] = index;
            answerSubmitted[currentQuestion] = true;
            
            const options = document.querySelectorAll('.option');
            options.forEach((opt, i) => {
                opt.classList.remove('selected');
                opt.classList.add('disabled');
                opt.onclick = null;
                
                if (i === question.correct) {
                    opt.classList.add('correct');
                }
                if (i === index && index !== question.correct) {
                    opt.classList.add('incorrect');
                }
            });

            if (index === question.correct) {
                score++;
                document.getElementById('score').textContent = `Score: ${score}`;
            }

            showFeedback();
        }

        function showFeedback() {
            const question = quizQuestions[currentQuestion];
            const feedbackContainer = document.getElementById('feedbackContainer');
            const feedbackMessage = document.getElementById('feedbackMessage');
            const showAnswerBtn = document.getElementById('showAnswerBtn');
            const correctAnswerText = document.getElementById('correctAnswerText');
            
            feedbackContainer.classList.remove('correct-feedback', 'incorrect-feedback');
            feedbackContainer.classList.add('show');
            
            if (userAnswers[currentQuestion] === question.correct) {
                feedbackContainer.classList.add('correct-feedback');
                feedbackMessage.textContent = '✓ Correct! Well done!';
                showAnswerBtn.style.display = 'none';
                correctAnswerText.classList.remove('show');
            } else {
                feedbackContainer.classList.add('incorrect-feedback');
                feedbackMessage.textContent = '✗ Incorrect!';
                showAnswerBtn.style.display = 'block';
                correctAnswerText.classList.remove('show');
            }
        }

        function hideFeedback() {
            const feedbackContainer = document.getElementById('feedbackContainer');
            feedbackContainer.classList.remove('show');
        }

        function showCorrectAnswer() {
            const question = quizQuestions[currentQuestion];
            const correctAnswerText = document.getElementById('correctAnswerText');
            correctAnswerText.textContent = `Correct Answer: ${question.options[question.correct]}`;
            correctAnswerText.classList.add('show');
        }

        function nextQuestion() {
            if (userAnswers[currentQuestion] === undefined) {
                alert('Please select an answer before proceeding!');
                return;
            }

            if (currentQuestion < quizQuestions.length - 1) {
                currentQuestion++;
                loadQuestion();
            } else {
                showResults();
            }
        }

        function previousQuestion() {
            if (currentQuestion > 0) {
                currentQuestion--;
                loadQuestion();
            }
        }

        function updateProgressBar() {
            const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;
            document.getElementById('progressBar').style.width = progress + '%';
        }

        function updateNavigationButtons() {
            const prevBtn = document.getElementById('prevBtn');
            const nextBtn = document.getElementById('nextBtn');
            
            prevBtn.style.visibility = currentQuestion === 0 ? 'hidden' : 'visible';
            nextBtn.textContent = currentQuestion === quizQuestions.length - 1 ? 'Submit' : 'Next';
        }

        function showResults() {
            score = 0;
            userAnswers.forEach((answer, index) => {
                if (answer === quizQuestions[index].correct) {
                    score++;
                }
            });

            const percentage = (score / quizQuestions.length) * 100;
            const incorrect = quizQuestions.length - score;

            document.getElementById('quizScreen').style.display = 'none';
            document.getElementById('resultsScreen').style.display = 'block';
            document.getElementById('finalScore').textContent = score;
            document.getElementById('correctCount').textContent = score;
            document.getElementById('incorrectCount').textContent = incorrect;
            document.getElementById('percentage').textContent = percentage.toFixed(1);

            let message = '';
            if (percentage >= 90) {
                message = '🌟 Excellent! Outstanding performance!';
            } else if (percentage >= 70) {
                message = '👍 Great job! Well done!';
            } else if (percentage >= 50) {
                message = '👌 Good effort! Keep learning!';
            } else {
                message = '📚 Keep practicing! You can do better!';
            }
            document.getElementById('resultsMessage').textContent = message;
        }

        function restartQuiz() {
            currentQuestion = 0;
            score = 0;
            userAnswers = [];
            answerSubmitted = [];
            quizQuestions = [];
            document.getElementById('resultsScreen').style.display = 'none';
            document.getElementById('startScreen').style.display = 'block';
        }

function addCredit() {
    const credit = document.createElement('div');
    credit.innerHTML = 'Made by Himanshu';
    credit.innerHTML = '<a href="https://www.instagram.com/this_side_hp/" target="_blank" style="text-decoration: none; color: inherit;">Made by Himanshu</a>';
    credit.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        font-size:20px;         
        color: #0b0f17ff;
        font-style: italic;
        z-index: 1000;
        background-color: rgba(255, 255, 255, 0.8);
        padding: 5px 10px;
        border-radius: 4px;
        cursor: pointer;
        transition: opacity 0.3s;
    `;
    credit.addEventListener('mouseenter', () => credit.style.opacity = '0.8');
    credit.addEventListener('mouseleave', () => credit.style.opacity = '1');
    document.body.appendChild(credit);
}

restartQuiz();
addCredit();