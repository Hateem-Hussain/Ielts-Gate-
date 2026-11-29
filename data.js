// Engnovate test data — ALL content is original Engnovate material.
// Catalogue structure follows the spec: Cambridge-style listings are
// practice tests written by Engnovate in the same format (never copied
// Cambridge/IDP content). Tests without finished content are honestly
// marked "inProduction" and cannot be started.
"use strict";

const BAND_TABLES = {
  listening: [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4], [0, 2.5]],
  reading: [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [0, 2.5]]
};
function bandFor(module, raw) {
  for (const [min, band] of BAND_TABLES[module]) if (raw >= min) return band;
  return 2.5;
}

const CATALOGUE = [
  { id: "listening-1", module: "listening", tab: "cambridge", provider: "Cambridge-style Practice", book: "Book 21", testNo: 1, title: "Listening Test 1", playable: true },
  { id: "listening-2", module: "listening", tab: "cambridge", provider: "Cambridge-style Practice", book: "Book 21", testNo: 2, title: "Listening Test 2", playable: true },
  { id: "listening-3", module: "listening", tab: "cambridge", provider: "Cambridge-style Practice", book: "Book 22", testNo: 1, title: "Listening Test 1", playable: true },
  { id: "listening-idp-1", module: "listening", tab: "other", provider: "IDP-style Practice", book: "", testNo: 1, title: "Listening Test 1", playable: true },
  { id: "listening-4", module: "listening", tab: "cambridge", provider: "Cambridge-style Practice", book: "Book 22", testNo: 2, title: "Listening Test 2", playable: true },
  { id: "listening-idp-2", module: "listening", tab: "other", provider: "IDP-style Practice", book: "", testNo: 2, title: "Listening Test 2", playable: true },
  { id: "listening-pers-1", module: "listening", tab: "personalized", provider: "Engnovate Original", book: "", testNo: 1, title: "Personalized Listening 1", playable: true },
  { id: "reading-1", module: "reading", tab: "cambridge", provider: "Cambridge-style Practice", book: "Book 21", testNo: 1, title: "Reading Test 1", playable: true },
  { id: "reading-2", module: "reading", tab: "cambridge", provider: "Cambridge-style Practice", book: "Book 21", testNo: 2, title: "Reading Test 2", playable: true },
  { id: "reading-3", module: "reading", tab: "cambridge", provider: "Cambridge-style Practice", book: "Book 22", testNo: 1, title: "Reading Test 1", playable: false, inProduction: true },
  { id: "reading-idp-1", module: "reading", tab: "other", provider: "IDP-style Practice", book: "", testNo: 1, title: "Reading Test 1", playable: false, inProduction: true },
  { id: "reading-pers-1", module: "reading", tab: "personalized", provider: "Engnovate Original", book: "", testNo: 1, title: "Personalized Reading 1", playable: true }
];

/* ================= LISTENING TEST 1 =================
   Audio = segment list (Section 19 architecture). Segment types:
   intro / announce / instruct / pause{seconds} / speech{speaker, text}
   Speakers: narrator (British female), f (female), m (male), m2 (male 2). */
const LISTENING_1 = {
  id: "listening-1",
  title: "Listening Test 1",
  prepSeconds: { 1: 30, 2: 30, 3: 30, 4: 30 },
  sections: [
    {
      no: 1, range: [1, 10], title: "A cookery class booking",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the booking form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "Hilltop Community Centre — Cookery Class Booking" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "Tom first heard about the cookery classes from", opts: ["a friend.", "a newspaper.", "the centre's website."], a: 0, trap: "Tom mentions the website and a newspaper, but says his friend Priya told him first. First-mentioned is not always the answer — listen for 'first heard'.", anchor: 4 },
        { n: 2, type: "mcq", q: "Tom chooses the class on", opts: ["Tuesday evenings.", "Thursday evenings.", "Saturday mornings."], a: 2, trap: "Tuesday and Thursday are both discussed and rejected (work, football). The trap is picking a day you heard clearly instead of the day he finally chooses.", anchor: 6 },
        { n: 3, type: "mcq", q: "The Italian cooking class starts on", opts: ["the 14th of June.", "the 15th of June.", "the 21st of June."], a: 1, trap: "Classic self-correction: the receptionist says the 14th, then corrects herself — the class was moved to the 15th. Always wait for the correction.", anchor: 7 },
        { n: 4, type: "mcq", q: "Tom needs to bring", opts: ["his own knives.", "an apron.", "ingredients for the first class."], a: 1, trap: "Knives and ingredients are mentioned — but the centre provides both. Only the apron is needed. Negatives ('we provide...', 'you don't need...') flip the answer.", anchor: 8 },
        { n: 5, type: "text", label: "Name:", a: ["tom baker", "baker"], trap: "The surname is spelled out: B-A-K-E-R. Spelling questions are gifts — write exactly what is spelled.", anchor: 9 },
        { n: 6, type: "text", label: "Phone number:", a: ["07700963481", "07700 963481"], trap: "The number is read twice; the second reading corrects one digit (…3481, not …3418). Changed numbers are the most common Listening trap.", anchor: 10 },
        { n: 7, type: "text", label: "Number of places booked:", a: ["2", "two"], trap: "Tom books for himself and Priya — two places, although three friends were interested. Count who is actually booked, not who was mentioned.", anchor: 11 },
        { n: 8, type: "text", label: "Price per person (£):", a: ["40", "£40", "40 pounds"], trap: "£45 is the normal price; £40 is the member price, and Tom is a member. Two prices are always a trap — match the price to the person's situation.", anchor: 12 },
        { n: 9, type: "text", label: "Class time starts at:", a: ["10.30", "10:30", "1030"], trap: "The class before it ends at 10.15 and doors open at 10.00 — the class itself starts at 10.30. Similar times are distractors.", anchor: 13 },
        { n: 10, type: "text", label: "Room number:", a: ["6", "six"], trap: "Room 4 is where the office is; the class is in Room 6. Locations mentioned in passing are distractors.", anchor: 14 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a telephone conversation between a receptionist at a community centre and a man who wants to book a cookery class. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "f", text: "Hilltop Community Centre, good morning. How can I help you?" },
        { t: "speech", sp: "m", text: "Good morning. My friend Priya told me about your cookery classes. I saw them on the website too, and in the newspaper, but Priya mentioned them first, so I thought I would call." },
        { t: "speech", sp: "f", text: "Of course. We have Italian cooking on Tuesday and Thursday evenings, and on Saturday mornings." },
        { t: "speech", sp: "m", text: "Evenings are difficult — I work late on Tuesdays, and Thursday is football night. Saturday morning would be perfect." },
        { t: "speech", sp: "f", text: "The Saturday class starts on the fourteenth of June. Oh, wait — no, it has been moved. It starts on the fifteenth of June." },
        { t: "speech", sp: "m", text: "The fifteenth. Fine. Do I need to bring anything? Knives, or ingredients?" },
        { t: "speech", sp: "f", text: "We provide knives and all the ingredients. You only need to bring an apron." },
        { t: "speech", sp: "m", text: "Good. My name is Tom Baker. That's B, A, K, E, R." },
        { t: "speech", sp: "f", text: "And a phone number, please." },
        { t: "speech", sp: "m", text: "It's oh double seven, double oh, nine six, three four, one eight. Sorry — three four, eight one. So, 07700 963481." },
        { t: "speech", sp: "f", text: "Thank you. How many places would you like?" },
        { t: "speech", sp: "m", text: "Three of us were interested, but only Priya and I can come, so two places, please." },
        { t: "speech", sp: "f", text: "That's fine. It's forty-five pounds per person, but members pay forty pounds. You are a member, Mr Baker, so forty pounds each." },
        { t: "speech", sp: "m", text: "And what time does it start?" },
        { t: "speech", sp: "f", text: "Doors open at ten. The class before finishes at ten fifteen, and your class starts at ten thirty, in Room 6. Our office is in Room 4 if you need us." },
        { t: "speech", sp: "m", text: "Room 6, ten thirty. Thank you very much." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A lighthouse visitor centre",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "map", instr: "Label the map below. Choose the correct letter, A–H, next to Questions 16–20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "The lighthouse was built in", opts: ["1820.", "1874.", "1901."], a: 1, trap: "1820 was when the first wooden tower was planned, and 1901 was the new lamp. The lighthouse itself was built in 1874. Three dates, three different events.", anchor: 4 },
        { n: 12, type: "mcq", q: "Visitors can climb to the top", opts: ["every day.", "only at weekends.", "only on guided tours."], a: 2, trap: "'Every day' describes the centre opening, not the climb. The climb is only on guided tours — match the fact to the right activity.", anchor: 5 },
        { n: 13, type: "mcq", q: "The boat trip leaves from", opts: ["the harbour office.", "the pier next to the café.", "the beach."], a: 1, trap: "The harbour office is where you book, the beach is where it lands in summer — but it leaves from the pier next to the café.", anchor: 6 },
        { n: 14, type: "mcq", q: "Children under five", opts: ["pay half price.", "travel free.", "cannot take the boat trip."], a: 1, trap: "Half price is for children under twelve. Under fives travel free — age bands are a classic matching trap.", anchor: 7 },
        { n: 15, type: "mcq", q: "The talk about storms is in", opts: ["the museum.", "the education room.", "the lighthouse itself."], a: 1, trap: "The museum holds the storm exhibition; the talk is in the education room. Similar topics in different places — listen for the exact event.", anchor: 8 },
        { n: 16, type: "map", q: "Ticket office", a: "B", trap: "The ticket office is the small building on your right as you enter — not the big museum building. Follow the directions in order from the entrance.", anchor: 10 },
        { n: 17, type: "map", q: "Café", a: "E", trap: "The café is beyond the lighthouse, overlooking the sea — people often mark the gift shop by mistake. Keep walking in the description.", anchor: 11 },
        { n: 18, type: "map", q: "Gift shop", a: "C", trap: "The gift shop is inside the corner of the museum building, with its own door. It shares a building but has a different letter.", anchor: 10 },
        { n: 19, type: "map", q: "First aid point", a: "G", trap: "First aid is at the boat pier hut, not at the ticket office. Safety points are usually at the activity location.", anchor: 12 },
        { n: 20, type: "map", q: "Picnic area", a: "H", trap: "The picnic area is the grass field behind the car park — the last place described. Do not stop listening early on map questions.", anchor: 13 }
      ],
      map: {
        title: "Seabird Lighthouse Visitor Centre",
        places: [
          { L: "A", label: "Car park", x: 60, y: 300 },
          { L: "B", label: "?", x: 170, y: 300 },
          { L: "C", label: "?", x: 300, y: 300 },
          { L: "D", label: "Museum", x: 330, y: 300 },
          { L: "E", label: "?", x: 520, y: 90 },
          { L: "F", label: "Lighthouse", x: 430, y: 90 },
          { L: "G", label: "?", x: 560, y: 220 },
          { L: "H", label: "?", x: 60, y: 380 }
        ]
      },
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a guide talking to visitors at a lighthouse visitor centre. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "f", text: "Welcome to Seabird Lighthouse. A wooden tower was first planned here in 1820, but the stone lighthouse you see today was built in 1874. The lamp was replaced much later, in 1901." },
        { t: "speech", sp: "f", text: "The visitor centre is open every day, but please note: you can only climb to the top of the lighthouse on a guided tour. Tours leave at eleven and at two." },
        { t: "speech", sp: "f", text: "Our boat trips can be booked at the harbour office, and in summer the boat lands on the beach, but it always leaves from the pier next to the café." },
        { t: "speech", sp: "f", text: "Tickets: children under twelve pay half price, and children under five travel completely free." },
        { t: "speech", sp: "f", text: "This afternoon there is a talk about famous storms. The exhibition about storms is in the museum, but the talk itself is in the education room, at three o'clock." },
        { t: "instruct", text: "Now look at the map of the centre." },
        { t: "speech", sp: "f", text: "You enter through the main gate at the bottom. The car park is on your left. On your right is a small building — that is the ticket office, letter B. Next to it is the museum, and in the corner of the museum building, with its own door, is the gift shop, letter C." },
        { t: "speech", sp: "f", text: "Follow the path up to the lighthouse, letter F. Just beyond it, overlooking the sea, is the café, letter E." },
        { t: "speech", sp: "f", text: "Down at the pier there is a small hut — that is the first aid point, letter G. And finally, behind the car park there is a grass field with tables: the picnic area, letter H." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Planning a presentation about bees",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who will be responsible for each task? Choose A (Aisha), B (Ben) or C (the tutor) next to Questions 26–30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "The students chose bees as their topic because", opts: ["the tutor suggested it.", "Aisha keeps bees herself.", "it links to their last project."], a: 2, trap: "The tutor suggested birds, and Aisha's uncle — not Aisha — keeps bees. The real reason is the link to their last project on farming.", anchor: 4 },
        { n: 22, type: "mcq", q: "Their presentation must last", opts: ["ten minutes.", "fifteen minutes.", "twenty minutes."], a: 1, trap: "Ten minutes was last term's rule; twenty includes questions. The talk itself is fifteen minutes. Numbers with conditions are always traps.", anchor: 5 },
        { n: 23, type: "mcq", q: "The main problem with their first plan was", opts: ["too much information.", "no clear structure.", "too few pictures."], a: 0, trap: "The tutor praises their structure and pictures, but says they are trying to cover too much. Positive comments can hide the actual criticism.", anchor: 6 },
        { n: 24, type: "mcq", q: "They will interview a beekeeper", opts: ["at his farm.", "by video call.", "at the university."], a: 1, trap: "The farm visit was the first idea but the farm is too far; he will not come to the university either. The video call is the agreed solution.", anchor: 7 },
        { n: 25, type: "mcq", q: "The slides must be sent to the tutor by", opts: ["Monday.", "Wednesday.", "Friday."], a: 1, trap: "Monday is the class test, Friday is the presentation day. The slides are due Wednesday — three days, three different purposes.", anchor: 8 },
        { n: 26, type: "match", q: "Designing the slides", opts: ["Aisha", "Ben", "the tutor"], a: 0, trap: "Ben offers, but Aisha says design is her strength and takes it. The person who offers first is not always the person who ends up doing it.", anchor: 10 },
        { n: 27, type: "match", q: "Writing the introduction", opts: ["Aisha", "Ben", "the tutor"], a: 1, trap: "Ben wrote the introduction last time too — and he agrees to do it again because Aisha is doing the design.", anchor: 10 },
        { n: 28, type: "match", q: "Checking the facts", opts: ["Aisha", "Ben", "the tutor"], a: 2, trap: "Fact-checking is the one job the tutor keeps for herself. In matching tasks, the third person is used less often — but not never.", anchor: 11 },
        { n: 29, type: "match", q: "Booking the room", opts: ["Aisha", "Ben", "the tutor"], a: 1, trap: "Ben books the room because he works at the library desk. Small practical details decide these answers.", anchor: 11 },
        { n: 30, type: "match", q: "Printing the handouts", opts: ["Aisha", "Ben", "the tutor"], a: 0, trap: "Aisha prints the handouts on her way to class. The last task often goes to whoever is passing the place.", anchor: 12 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two students, Aisha and Ben, talking to their tutor about a presentation on bees. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "f2", text: "So, we have chosen bees. I know you suggested birds, Dr Lee, but bees link perfectly with our last project on farming. And my uncle keeps bees, so we can get real photos." },
        { t: "speech", sp: "f", text: "Good choice. Now, the presentation must last fifteen minutes. Last term it was ten, I know, and with questions you will have twenty in total, but the talk itself is fifteen." },
        { t: "speech", sp: "m2", text: "We have made a plan with six sections and lots of pictures." },
        { t: "speech", sp: "f", text: "Your structure is clear, and the pictures are lovely. But honestly, you are trying to cover too much information. Six sections is too many — cut it to four." },
        { t: "speech", sp: "f2", text: "We also wanted to interview a beekeeper at his farm, but it is three hours away." },
        { t: "speech", sp: "f", text: "Then do it by video call. He cannot travel to the university, and you cannot travel to him. A video call solves it." },
        { t: "speech", sp: "m2", text: "When do you need the slides? The test is on Monday, and the presentation is Friday..." },
        { t: "speech", sp: "f", text: "Send me the slides by Wednesday, please. Now — who is doing what?" },
        { t: "speech", sp: "m2", text: "I can design the slides..." },
        { t: "speech", sp: "f2", text: "Actually, design is my strength — I will design them. Ben, you write well: you do the introduction, like last time." },
        { t: "speech", sp: "f", text: "I will check all the facts myself — that is my job. Ben, can you book the room? You work at the library desk." },
        { t: "speech", sp: "m2", text: "Sure. And the handouts?" },
        { t: "speech", sp: "f2", text: "I pass the print shop on my way to class, so I will print the handouts." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: Why cities need trees",
      groups: [
        { range: [31, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "Urban Trees — Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "Trees lower city temperatures by providing ______.", a: ["shade"], trap: "The lecturer mentions cooling the air in several ways, but the note sentence needs the word used with 'providing' — shade. Match the grammar of the note, not just the topic.", anchor: 4 },
        { n: 32, type: "text", label: "A large tree can absorb as much ______ as a small car produces.", a: ["carbon", "co2"], trap: "Oxygen is what trees release; carbon is what they absorb. Opposite-direction words are a favourite lecture trap.", anchor: 5 },
        { n: 33, type: "text", label: "Tree roots help prevent ______ after heavy rain.", a: ["flooding"], trap: "Erosion is mentioned for hillsides; in cities the problem named is flooding. Same lecture, different place, different answer.", anchor: 6 },
        { n: 34, type: "text", label: "Studies show lower ______ levels in streets with trees.", a: ["stress"], trap: "Noise and crime are also mentioned as reduced — but the studies sentence is about stress. Listen for the word 'studies' to find the right line.", anchor: 7 },
        { n: 35, type: "text", label: "The best time to plant a tree is ______.", a: ["autumn"], trap: "Spring is when most people plant, says the lecturer — but autumn is best because roots grow in warm soil. 'Most people' vs 'best' is the trap.", anchor: 8 },
        { n: 36, type: "text", label: "Young trees need regular ______ in their first two years.", a: ["watering", "water"], trap: "Pruning and feeding are for older trees. The first two years need watering. Time phrases decide the answer.", anchor: 9 },
        { n: 37, type: "text", label: "A common mistake is planting trees too close to ______.", a: ["buildings", "houses"], trap: "Roads and pipes are mentioned later for roots; the planting mistake is about buildings. Keep the order of the lecture in mind.", anchor: 10 },
        { n: 38, type: "text", label: "One city increased its trees by 20% by planting on ______ tops.", a: ["roof", "rooftops"], trap: "Parks and gardens were already full — the new space was roof tops. The surprising detail is usually the answer.", anchor: 11 },
        { n: 39, type: "text", label: "Volunteers can join the city's tree ______ programme.", a: ["care"], trap: "Planting days are finished; the programme that continues is tree care. Listen to what is still running, not what has ended.", anchor: 12 },
        { n: 40, type: "text", label: "The talk ends by saying trees are an ______ in the future.", a: ["investment"], trap: "The final word of the lecture is the key summary word: investment, not a cost. Endings often carry the last answer.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about the importance of trees in cities. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "Good morning. Today I want to talk about urban trees. First, temperature. On a hot day, a street with trees can be five degrees cooler, mainly because trees lower temperatures by providing shade." },
        { t: "speech", sp: "m", text: "Second, air. Trees release oxygen, of course, but more importantly, a large tree can absorb as much carbon in a year as a small car produces." },
        { t: "speech", sp: "m", text: "Third, water. On hillsides, roots prevent erosion. In cities, the big problem after heavy rain is flooding, and tree roots help prevent it by slowing the water down." },
        { t: "speech", sp: "m", text: "Trees also affect people. Noise falls, and some areas report less crime. But the strongest evidence is from studies, which show lower stress levels in streets with trees." },
        { t: "speech", sp: "m", text: "So, practical advice. Most people plant trees in spring, but the best time to plant a tree is actually autumn, because the soil is still warm and roots can grow." },
        { t: "speech", sp: "m", text: "Young trees need regular watering in their first two years. Pruning and feeding matter later, when the tree is older." },
        { t: "speech", sp: "m", text: "A common mistake is planting trees too close to buildings. Later, roots can damage pipes and roads, but the planting mistake itself is about distance from buildings." },
        { t: "speech", sp: "m", text: "One city increased its trees by twenty percent — not in parks, which were full — but by planting on roof tops." },
        { t: "speech", sp: "m", text: "Our planting days have now finished, but volunteers can still join the city's tree care programme, looking after the trees we have." },
        { t: "speech", sp: "m", text: "To finish: a tree is not a cost. A tree is an investment in the future. Thank you." },
        { t: "announce", text: "That is the end of Section 4. You now have two minutes to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

/* ================= READING TEST 1 ================= */
const READING_1 = {
  id: "reading-1",
  title: "Reading Test 1",
  passages: [
    {
      no: 1, range: [1, 13], title: "A Short History of the Public Library",
      paras: [
        { tag: "A", text: "For most of history, books were rare and expensive objects, locked away in monasteries, universities and the houses of the rich. Ordinary people almost never saw one. Reading was a privilege of the few, and knowledge travelled mainly by word of mouth." },
        { tag: "B", text: "The first libraries that anyone could enter appeared in the nineteenth century. In Britain, the Public Libraries Act of 1850 allowed towns to spend a small local tax on free libraries. Many factory owners opposed the idea at first, fearing that workers who read would ask difficult questions." },
        { tag: "C", text: "Money for buildings often came from wealthy businessmen. The Scottish-American steel maker Andrew Carnegie paid for more than 2,500 library buildings around the world. His rule was simple: he would build the library, but the town had to provide the land and the books, and promise to keep it free." },
        { tag: "D", text: "Early public libraries were not the relaxed places we know today. Readers stood at high desks, silence was strictly enforced, and in many libraries children were not allowed in at all. Books were kept behind counters, and staff fetched them one at a time." },
        { tag: "E", text: "The twentieth century slowly changed all this. Open shelves let readers choose books themselves. Children's corners, story hours and, later, computers turned libraries into community centres as much as book stores. During hard economic times, visitor numbers rose, because libraries offered warmth, light and information for free." },
        { tag: "F", text: "Today some people ask whether libraries have a future in the age of the internet. Yet the buildings keep changing their job: they lend tools and musical instruments, host job clubs and language classes, and offer free internet to people who have none at home. The book, it turns out, was only the beginning." }
      ],
      headings: ["i. A gift with conditions attached", "ii. Why the internet ended libraries", "iii. When reading belonged to the rich", "iv. Rules that kept readers away", "v. A new law and its enemies", "vi. Libraries become places for everyone", "vii. The first libraries in monasteries", "viii. Carnegie builds in Scotland only", "ix. New jobs for old buildings"],
      groups: [
        { range: [1, 6], type: "headings", instr: "Choose the correct heading for each paragraph from the list of headings." },
        { range: [7, 10], type: "tfng", instr: "Do the following statements agree with the information given in the text? Write TRUE, FALSE or NOT GIVEN." },
        { range: [11, 13], type: "text", instr: "Complete the summary below. Choose ONE WORD from the text for each answer." }
      ],
      questions: [
        { n: 1, type: "headings", q: "Paragraph A", a: 2, trap: "Paragraph A is about books being locked away for the rich — not about monasteries as libraries (vii is the distractor: monasteries are mentioned, but they are not the main idea).", anchor: { p: 0 } },
        { n: 2, type: "headings", q: "Paragraph B", a: 4, trap: "The paragraph covers both the 1850 law AND the factory owners who opposed it — heading v is the only one that covers both halves.", anchor: { p: 1 } },
        { n: 3, type: "headings", q: "Paragraph C", a: 0, trap: "Carnegie gave buildings 'with conditions attached' — the town had to provide land, books and keep it free. Heading viii ('Scotland only') is false: he built around the world.", anchor: { p: 2 } },
        { n: 4, type: "headings", q: "Paragraph D", a: 3, trap: "Standing desks, silence, no children, books behind counters — all are rules that restricted readers. That is heading iv.", anchor: { p: 3 } },
        { n: 5, type: "headings", q: "Paragraph E", a: 5, trap: "Open shelves, children's corners, computers, community centres — the change is libraries becoming places for everyone (vi).", anchor: { p: 4 } },
        { n: 6, type: "headings", q: "Paragraph F", a: 8, trap: "Heading ii says the internet ENDED libraries — the paragraph argues the opposite. The real idea is new jobs for old buildings (ix).", anchor: { p: 5 } },
        { n: 7, type: "tfng", q: "The Public Libraries Act was passed in 1850.", a: "TRUE", trap: "Stated directly in paragraph B. Easy — but check the year carefully: 1850, not 1580 or 1950.", anchor: { p: 1, quote: "the Public Libraries Act of 1850" } },
        { n: 8, type: "tfng", q: "Carnegie paid for the books in the libraries he built.", a: "FALSE", trap: "The text says the TOWN had to provide the books. Carnegie paid for buildings only. This is the classic 'who did what' swap.", anchor: { p: 2, quote: "the town had to provide the land and the books" } },
        { n: 9, type: "tfng", q: "Children were welcome in all early public libraries.", a: "FALSE", trap: "Paragraph D says in many libraries children were not allowed in at all — the opposite of the statement.", anchor: { p: 3, quote: "children were not allowed in at all" } },
        { n: 10, type: "tfng", q: "Library staff in the nineteenth century were well paid.", a: "NOT GIVEN", trap: "Pay is never mentioned. Staff fetching books is mentioned — but nothing about their wages. If the text is silent, the answer is NOT GIVEN, however likely it seems.", anchor: { p: 3 } },
        { n: 11, type: "text", q: "Summary: In early libraries, books were kept behind ______, and staff fetched them for readers.", a: ["counters"], trap: "The summary copies the sentence pattern of paragraph D — the missing word is 'counters'. Summary answers always come from one place in the text; find the matching sentence.", anchor: { p: 3, quote: "Books were kept behind counters" } },
        { n: 12, type: "text", q: "In hard economic times, more people visited libraries because they offered warmth, light and ______ for free.", a: ["information"], trap: "Three things are listed: warmth, light and information. The summary already uses the first two — the third is the answer.", anchor: { p: 4, quote: "warmth, light and information for free" } },
        { n: 13, type: "text", q: "Modern libraries also lend ______ and musical instruments.", a: ["tools"], trap: "The sentence in paragraph F is 'they lend tools and musical instruments'. The summary swaps the order — the missing word comes FIRST in the text.", anchor: { p: 5, quote: "they lend tools and musical instruments" } }
      ]
    },
    {
      no: 2, range: [14, 26], title: "Why We Sleep",
      paras: [
        { tag: "A", text: "Humans spend roughly a third of their lives asleep, yet for most of history nobody could explain why. Sleep was treated as a kind of shutdown — a passive state in which the body and brain simply stopped. Modern research has destroyed that idea. The sleeping brain is almost as active as the waking one; it is simply doing different work." },
        { tag: "B", text: "One of sleep's clearest jobs is memory. During the day, the brain records far more than it can keep. At night, especially during deep sleep, it replays the day's important experiences and moves them into long-term storage, while letting unimportant details fade. Students who sleep after studying consistently remember more than students who stay up all night — a finding repeated in dozens of experiments." },
        { tag: "C", text: "Sleep also cleans the brain. A system of tiny channels, discovered only recently, opens during sleep and washes away waste chemicals that build up while we are awake. Some of these chemicals are linked to diseases of old age, which is one reason scientists suspect that years of poor sleep may damage the brain permanently." },
        { tag: "D", text: "The body uses sleep as well. Growth hormone is released mainly at night, which is why children and teenagers need so much sleep. The immune system also depends on it: people who sleep less than six hours a night are far more likely to catch a cold than people who sleep eight hours, as one well-known experiment showed when volunteers were deliberately exposed to a cold virus." },
        { tag: "E", text: "Modern life attacks sleep from every side: electric light, screens, shift work and caffeine all push bedtime later. Public health experts now argue that sleep should be treated like diet or exercise — something societies must protect, not a luxury for people with spare time. Some schools have already delayed their start times, and teenage students' grades and mood have improved as a result." }
      ],
      groups: [
        { range: [14, 18], type: "matchinginfo", instr: "Which paragraph contains the following information? Choose the correct letter, A–E." },
        { range: [19, 22], type: "mcq", instr: "Choose the correct answer." },
        { range: [23, 26], type: "ynng", instr: "Do the following statements agree with the views of the writer? Write YES, NO or NOT GIVEN." }
      ],
      questions: [
        { n: 14, type: "matchinginfo", q: "a comparison between two groups of students", a: "B", trap: "Paragraph B compares students who sleep after studying with students who stay up all night. Look for the comparison, not just the word 'students', which appears in E as well.", anchor: { p: 1, quote: "Students who sleep after studying" } },
        { n: 15, type: "matchinginfo", q: "a system that removes waste from the brain", a: "C", trap: "Only paragraph C describes the washing channels. 'Chemicals' also appears in C — same paragraph, same idea.", anchor: { p: 2, quote: "washes away waste chemicals" } },
        { n: 16, type: "matchinginfo", q: "an experiment in which people were given a virus", a: "D", trap: "The cold-virus experiment is in D, inside the immune-system discussion. Experiments are also mentioned in B — but no virus there.", anchor: { p: 3, quote: "volunteers were deliberately exposed to a cold virus" } },
        { n: 17, type: "matchinginfo", q: "a change made by some schools", a: "E", trap: "Delayed start times are in the final paragraph. Schools appear in B too (students studying) — but no change is described there.", anchor: { p: 4, quote: "Some schools have already delayed their start times" } },
        { n: 18, type: "matchinginfo", q: "a substance the body produces during the night", a: "D", trap: "Growth hormone, released mainly at night — paragraph D. C mentions chemicals, but those are waste being removed, not a substance produced.", anchor: { p: 3, quote: "Growth hormone is released mainly at night" } },
        { n: 19, type: "mcq", q: "The writer says the sleeping brain is", opts: ["completely inactive.", "nearly as busy as when awake.", "only active in children."], a: 1, trap: "The old belief was 'shutdown' — the writer says modern research destroyed that idea. The first option is the OLD view, presented to be rejected.", anchor: { p: 0, quote: "The sleeping brain is almost as active as the waking one" } },
        { n: 20, type: "mcq", q: "During deep sleep, the brain", opts: ["stops recording new information.", "decides what to keep from the day.", "produces growth hormone."], a: 1, trap: "Growth hormone belongs to paragraph D, not the memory paragraph. Each MCQ option usually comes from a different paragraph — match the topic first.", anchor: { p: 1, quote: "moves them into long-term storage" } },
        { n: 21, type: "mcq", q: "Scientists suspect poor sleep may harm the brain because", opts: ["waste chemicals may build up.", "people forget their dreams.", "the channels close during the day."], a: 0, trap: "The link is: sleep washes away chemicals linked to disease; without sleep they may build up. Dreams are never mentioned — an invented reason.", anchor: { p: 2, quote: "years of poor sleep may damage the brain" } },
        { n: 22, type: "mcq", q: "People who sleep under six hours are more likely to", opts: ["release growth hormone.", "catch a cold.", "work night shifts."], a: 1, trap: "Straight from the experiment in D. Night shifts appear in E as a CAUSE of poor sleep, not a result of it — cause and effect are swapped in the distractor.", anchor: { p: 3, quote: "far more likely to catch a cold" } },
        { n: 23, type: "ynng", q: "Sleep is as important to health as food and exercise.", a: "YES", trap: "Paragraph E: experts argue sleep 'should be treated like diet or exercise'. That is the writer reporting a view he supports — YES.", anchor: { p: 4, quote: "sleep should be treated like diet or exercise" } },
        { n: 24, type: "ynng", q: "All schools should start later in the morning.", a: "NOT GIVEN", trap: "Some schools HAVE delayed starts and results improved — but the writer never says ALL schools should. A fact about some is not a view about all.", anchor: { p: 4 } },
        { n: 25, type: "ynng", q: "Caffeine is the main reason modern people sleep badly.", a: "NO", trap: "Caffeine is one of FOUR causes listed (light, screens, shift work, caffeine) — the writer does not call it the main one, and listing it among equals contradicts 'main'.", anchor: { p: 4, quote: "electric light, screens, shift work and caffeine" } },
        { n: 26, type: "ynng", q: "Teenagers need more sleep than adults.", a: "NOT GIVEN", trap: "The text says children and teenagers need 'so much sleep' because of growth hormone — but never compares them directly with adults' needs. Plausible is not the same as stated.", anchor: { p: 3 } }
      ]
    },
    {
      no: 3, range: [27, 40], title: "Trams Return to the City",
      paras: [
        { tag: "A", text: "A century ago, almost every large city in the world had trams. Then, from the 1930s onwards, city after city tore up the tracks. Cars and buses seemed modern and flexible, and trams were dismissed as slow, noisy and old-fashioned. By 1970, most British and American cities had removed them completely." },
        { tag: "B", text: "The removal, many transport historians now argue, was a serious mistake. Trams can carry far more passengers than buses — a single tram replaces about 150 cars — and because they run on electricity, they produce no exhaust fumes on the street. Cities that kept their trams, such as Zurich and Melbourne, avoided the worst of the traffic jams that filled other cities with noise and polluted air." },
        { tag: "C", text: "The turning point came in France. In 1985, Nantes opened the first modern tramway, and its success surprised even its supporters: passenger numbers were 30 percent higher than predicted. Strasbourg followed in 1994 with a tramway designed by famous architects, and the image of the tram changed almost overnight from old-fashioned to fashionable." },
        { tag: "D", text: "Building a tramway is expensive. Laying tracks through a city centre can cost hundreds of millions, and construction usually blocks streets for years, angering shopkeepers. In Edinburgh, the tram project finished years late and cost nearly double the original budget of £375 million — a warning that is still quoted in every transport debate in Britain." },
        { tag: "E", text: "Supporters reply that the full comparison favours trams. A bus system needs new vehicles every twelve years or so, while a tram lasts thirty to forty years. Tracks, once built, guide development: businesses invest along tram routes because the route cannot quietly be cancelled next year, as bus routes often are." },
        { tag: "F", text: "Technology has also removed the tram's oldest problem: the wires. In Bordeaux, trams take power from a rail in the ground through the historic centre, so no wires cross the sky in front of the cathedral. Elsewhere, battery trams now run for several kilometres away from the wires and recharge at stops." },
        { tag: "G", text: "Today more than 400 cities operate tramways, and dozens more are building them. The vehicle that was thrown away as yesterday's transport has become a symbol of the modern green city. As one French mayor put it, 'We did not bring back the past. We brought back the future, running on rails.'" }
      ],
      groups: [
        { range: [27, 30], type: "text", instr: "Complete the sentences below. Choose ONE WORD from the text for each answer." },
        { range: [31, 35], type: "mcq", instr: "Choose the correct answer." },
        { range: [36, 40], type: "short", instr: "Answer the questions below. Choose ONE WORD AND/OR A NUMBER from the text for each answer." }
      ],
      questions: [
        { n: 27, type: "text", q: "In the mid-twentieth century, trams were seen as slow, noisy and ______.", a: ["old-fashioned"], trap: "Three adjectives are listed: slow, noisy and old-fashioned. The sentence already gives two — the third is the answer, copied exactly (hyphen included).", anchor: { p: 0, quote: "slow, noisy and old-fashioned" } },
        { n: 28, type: "text", q: "One tram can replace about ______ cars.", a: ["150"], trap: "The number is in paragraph B: about 150 cars. Other numbers in the text (400 cities, 30 percent) belong to different facts.", anchor: { p: 1, quote: "replaces about 150 cars" } },
        { n: 29, type: "text", q: "The success of the Nantes tramway changed the ______ of the tram almost overnight.", a: ["image"], trap: "Paragraph C: 'the image of the tram changed'. The summary copies the sentence but drops the middle words — scan for 'changed almost overnight'.", anchor: { p: 2, quote: "the image of the tram changed almost overnight" } },
        { n: 30, type: "text", q: "Unlike bus routes, tram routes cannot easily be ______.", a: ["cancelled"], trap: "Paragraph E: a route 'cannot quietly be cancelled next year'. The word is cancelled — 'removed' appears in A but does not fit this sentence's grammar.", anchor: { p: 4, quote: "cannot quietly be cancelled" } },
        { n: 31, type: "mcq", q: "Why did cities remove their trams in the twentieth century?", opts: ["Trams were too expensive to build.", "Cars and buses seemed more modern.", "Trams could not carry many passengers."], a: 1, trap: "Expense is the argument in D about BUILDING tramways today, not why they were removed. The removal reason is in A: cars and buses seemed modern and flexible.", anchor: { p: 0, quote: "Cars and buses seemed modern and flexible" } },
        { n: 32, type: "mcq", q: "Cities that kept their trams", opts: ["had cleaner air than other cities.", "removed them later anyway.", "built the first modern tramway."], a: 0, trap: "Zurich and Melbourne 'avoided the worst of the traffic jams that filled other cities with noise and polluted air' — so by comparison their air was cleaner. The first modern tramway was Nantes (C), not a keeper city.", anchor: { p: 1, quote: "avoided the worst of the traffic jams" } },
        { n: 33, type: "mcq", q: "The Nantes tramway was surprising because", opts: ["it was designed by famous architects.", "more people used it than expected.", "it opened earlier than planned."], a: 1, trap: "Famous architects belong to Strasbourg, the NEXT city. Nantes surprised people with passenger numbers 30 percent higher than predicted.", anchor: { p: 2, quote: "passenger numbers were 30 percent higher than predicted" } },
        { n: 34, type: "mcq", q: "The Edinburgh example is used to show that tram projects can", opts: ["anger local people permanently.", "go far beyond their planned cost.", "be cancelled by the government."], a: 1, trap: "Edinburgh finished late and cost 'nearly double the original budget'. Shopkeepers' anger is a general point; the Edinburgh detail is about cost and time.", anchor: { p: 3, quote: "cost nearly double the original budget" } },
        { n: 35, type: "mcq", q: "Businesses like tram routes because", opts: ["trams last thirty years.", "the routes are permanent.", "buses are unreliable."], a: 1, trap: "The thirty-year life is about the VEHICLES (E, first half). Businesses invest because the route cannot be cancelled — permanence is their reason.", anchor: { p: 4, quote: "because the route cannot quietly be cancelled" } },
        { n: 36, type: "short", q: "In which year did Nantes open its modern tramway?", a: ["1985"], trap: "1985 = Nantes; 1994 = Strasbourg. Two French cities, two dates — match the city first.", anchor: { p: 2, quote: "In 1985, Nantes opened" } },
        { n: 37, type: "short", q: "How many years does a typical tram last? (Give the range as written, e.g. 'X to Y years' → write the two numbers.)", a: ["thirty to forty", "30 to 40", "thirty to forty years"], trap: "Paragraph E: 'a tram lasts thirty to forty years' — while buses need replacing every twelve years. The twelve is the bus number, planted as a distractor.", anchor: { p: 4, quote: "a tram lasts thirty to forty years" } },
        { n: 38, type: "short", q: "In which city do trams take power from a rail in the ground?", a: ["bordeaux"], trap: "Bordeaux is the ground-rail city. Battery trams are 'elsewhere' — no city is named for them.", anchor: { p: 5, quote: "In Bordeaux, trams take power from a rail in the ground" } },
        { n: 39, type: "short", q: "What do battery trams do at stops?", a: ["recharge"], trap: "One word from the text: 'recharge at stops'. They run several kilometres from the wires first — the question asks only what happens AT stops.", anchor: { p: 5, quote: "recharge at stops" } },
        { n: 40, type: "short", q: "More than how many cities operate tramways today?", a: ["400"], trap: "Final paragraph: 'more than 400 cities'. Do not confuse it with the 150 cars or the £375 million — every number in a text belongs to exactly one fact.", anchor: { p: 6, quote: "more than 400 cities operate tramways" } }
      ]
    }
  ]
};

/* ================= PERSONALIZED LISTENING 1 (Engnovate Original) ================= */
const LISTENING_P1 = {
  id: "listening-pers-1",
  title: "Personalized Listening 1",
  sections: [
    {
      no: 1, range: [1, 10], title: "Joining a climbing wall centre",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the membership form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "Peak Climbing Centre — Membership Form" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "Sara wants to join mainly because she", opts: ["wants to lose weight.", "is training for a competition.", "wants an indoor activity for winter."], a: 2, trap: "Weight and competition are both mentioned and rejected. Her real reason is winter: her usual sport, cycling, is impossible in the snow.", anchor: 4 },
        { n: 2, type: "mcq", q: "The beginners' course runs on", opts: ["Monday and Wednesday.", "Tuesday and Thursday.", "Saturday and Sunday."], a: 0, trap: "All three pairs are named. The weekend course is full and the Tuesday course is for improvers — beginners are Monday and Wednesday.", anchor: 5 },
        { n: 3, type: "mcq", q: "Sara decides to start", opts: ["this week.", "next week.", "next month."], a: 1, trap: "She wants to start this week, but the instructor says the group is full until next week. What she wants vs what is possible — the answer is what is agreed.", anchor: 6 },
        { n: 4, type: "mcq", q: "Climbing shoes", opts: ["must be bought at the centre.", "can be borrowed free the first time.", "are included in the course price forever."], a: 1, trap: "Free only the FIRST time — after that you rent or buy. 'Forever' is the trap word in option C.", anchor: 7 },
        { n: 5, type: "text", label: "Full name:", a: ["sara lindqvist", "lindqvist"], trap: "The surname is spelled L-I-N-D-Q-V-I-S-T. Unusual spellings are always spelled out — copy them exactly.", anchor: 8 },
        { n: 6, type: "text", label: "Age:", a: ["19", "nineteen"], trap: "Her brother is 17 and cannot join alone; Sara herself is 19. Two ages — match the age to the right person.", anchor: 9 },
        { n: 7, type: "text", label: "Course fee (£):", a: ["60", "£60"], trap: "£75 is the normal fee; students pay £60, and Sara is a student. Price traps always give you two numbers.", anchor: 10 },
        { n: 8, type: "text", label: "Session starts at:", a: ["6.30", "6:30", "1830"], trap: "The centre opens at 6.00 and the warm-up is at 6.15 — the session itself starts at 6.30.", anchor: 11 },
        { n: 9, type: "text", label: "Locker number:", a: ["12", "twelve"], trap: "Locker 21 is broken; she is given locker 12. The broken one is the distractor.", anchor: 12 },
        { n: 10, type: "text", label: "Bring a ______ for the locker.", a: ["padlock", "lock"], trap: "Towels and water bottles are provided. The one thing to bring is a padlock.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a woman and an instructor at a climbing centre. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "m", text: "Peak Climbing Centre. Can I help you?" },
        { t: "speech", sp: "f", text: "I hope so. I usually cycle, but in winter the snow makes that impossible, so I am looking for an indoor activity. I am not training for a competition, and it is not about losing weight — I just want to stay active." },
        { t: "speech", sp: "m", text: "Then our beginners' course is perfect. It runs on Monday and Wednesday evenings. We also have a course on Tuesday and Thursday, but that is for improvers, and the weekend course is completely full." },
        { t: "speech", sp: "f", text: "Monday and Wednesday suits me. Can I start this week?" },
        { t: "speech", sp: "m", text: "This week's group is full, I am afraid. You can start next week, on Monday." },
        { t: "speech", sp: "f", text: "Next week, then. Do I need special shoes?" },
        { t: "speech", sp: "m", text: "You can borrow climbing shoes free the first time. After that, most people rent them, or buy their own." },
        { t: "speech", sp: "f", text: "My name is Sara Lindqvist. That's L, I, N, D, Q, V, I, S, T." },
        { t: "speech", sp: "m", text: "And are you over eighteen? Your brother, for example, at seventeen, would need an adult with him." },
        { t: "speech", sp: "f", text: "I am nineteen, so that is fine." },
        { t: "speech", sp: "m", text: "The course fee is seventy-five pounds, but students pay sixty pounds." },
        { t: "speech", sp: "f", text: "I am a student, good. What time?" },
        { t: "speech", sp: "m", text: "We open at six. The warm-up starts at six fifteen, and the session itself starts at six thirty." },
        { t: "speech", sp: "f", text: "And can I use a locker?" },
        { t: "speech", sp: "m", text: "Of course. Locker twenty-one is broken, so take locker twelve. Please bring your own padlock — we provide towels and water." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A farmers' market talk",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "Which stall sells each item? Choose A (the bakery stall), B (the cheese stall) or C (the flower stall) next to Questions 16–20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "The market is held", opts: ["every day.", "on Saturdays only.", "on Saturdays and Sundays."], a: 2, trap: "It used to be Saturdays only — the speaker says it NOW runs on Sundays too. Old information vs new information is a classic trap.", anchor: 4 },
        { n: 12, type: "mcq", q: "The market started in", opts: ["1998.", "2005.", "2012."], a: 1, trap: "1998 was the first food fair in the town; 2012 was when the market moved. The market itself started in 2005.", anchor: 5 },
        { n: 13, type: "mcq", q: "Parking at the market is", opts: ["free before 9 a.m.", "always £2.", "only for stall holders."], a: 0, trap: "£2 is the normal price — but before 9 a.m. it is free. Time conditions change prices.", anchor: 6 },
        { n: 14, type: "mcq", q: "The cooking demonstration is at", opts: ["10 a.m.", "11.30 a.m.", "1 p.m."], a: 1, trap: "The children's activity is at 10 and the music at 1. The cooking is at 11.30 — three times, three events.", anchor: 7 },
        { n: 15, type: "mcq", q: "Visitors should bring their own", opts: ["chairs.", "bags.", "cups."], a: 1, trap: "Chairs are provided and cups are sold at the coffee stall. Bags are the thing to bring, because stalls no longer give plastic ones.", anchor: 8 },
        { n: 16, type: "match", q: "Sourdough bread", opts: ["the bakery stall", "the cheese stall", "the flower stall"], a: 0, trap: "Bread is at the bakery stall — but listen carefully: the cheese stall also sells bread rolls for its tastings. The sourdough loaves are bakery only.", anchor: 10 },
        { n: 17, type: "match", q: "Goat's cheese", opts: ["the bakery stall", "the cheese stall", "the flower stall"], a: 1, trap: "Straightforward — but note the flower stall sells cheese-shaped soap! The real goat's cheese is at the cheese stall.", anchor: 10 },
        { n: 18, type: "match", q: "Dried lavender", opts: ["the bakery stall", "the cheese stall", "the flower stall"], a: 2, trap: "Lavender is a flower product — flower stall. The bakery uses lavender in one cake, but does not sell the dried bunches.", anchor: 11 },
        { n: 19, type: "match", q: "Honey cakes", opts: ["the bakery stall", "the cheese stall", "the flower stall"], a: 0, trap: "Honey comes from the farm stall, but the cakes are baked and sold by the bakery stall. Ingredient source vs seller — the question asks who SELLS it.", anchor: 11 },
        { n: 20, type: "match", q: "Cheese-shaped soap", opts: ["the bakery stall", "the cheese stall", "the flower stall"], a: 2, trap: "The funniest trap in the test: soap that looks like cheese is sold at the FLOWER stall, not the cheese stall. Listen to the end of each description.", anchor: 12 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about a farmers' market. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "f", text: "Welcome to Millfield Farmers' Market. The market used to be held on Saturdays only, but I am pleased to say it now runs on Saturdays and Sundays." },
        { t: "speech", sp: "f", text: "Our town held its first food fair back in 1998, and the market itself started a few years later, in 2005. In 2012 we moved to this larger field." },
        { t: "speech", sp: "f", text: "Parking normally costs two pounds, but if you arrive before nine in the morning, parking is completely free." },
        { t: "speech", sp: "f", text: "Today's programme: children's activities at ten, our cooking demonstration at eleven thirty, and live music from one o'clock." },
        { t: "speech", sp: "f", text: "Please bring your own bags — our stalls no longer give out plastic bags. Chairs are provided near the stage, and the coffee stall sells reusable cups." },
        { t: "instruct", text: "Now let me tell you about three of our stalls." },
        { t: "speech", sp: "f", text: "The bakery stall sells wonderful sourdough bread and honey cakes — the honey comes from a local farm, but the cakes are baked by the bakery team. The cheese stall, next door, is famous for its goat's cheese, and it also offers bread rolls with its tastings." },
        { t: "speech", sp: "f", text: "Finally, the flower stall sells dried lavender bunches — the bakery uses lavender in one cake, but the bunches are only sold here. And children love the flower stall's cheese-shaped soap — it looks exactly like cheese, but please do not eat it!" },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Planning a school science fair project",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who suggests each idea? Choose A (Mia), B (Leo) or C (their teacher) next to Questions 26–30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "Their project is about", opts: ["growing plants without soil.", "building a robot.", "cleaning river water."], a: 0, trap: "The robot was last year's project and the river was another team's idea. Their project is plants without soil.", anchor: 4 },
        { n: 22, type: "mcq", q: "They chose the topic because", opts: ["it is cheap to do.", "the teacher required it.", "it won a prize last year."], a: 0, trap: "The teacher suggested two topics; this one they chose themselves because it costs almost nothing. 'Required' is the opposite of what happened.", anchor: 5 },
        { n: 23, type: "mcq", q: "The fair is on", opts: ["the 3rd of May.", "the 10th of May.", "the 17th of May."], a: 1, trap: "Self-correction: the teacher first says the 3rd, then corrects it to the 10th. The 17th is the results day.", anchor: 6 },
        { n: 24, type: "mcq", q: "Their display board must be", opts: ["A3 size.", "one metre wide.", "as tall as possible."], a: 1, trap: "A3 is the size of the REPORT pages. The board rule is one metre wide — match the measurement to the right object.", anchor: 7 },
        { n: 25, type: "mcq", q: "They will get the seeds from", opts: ["the school garden.", "a shop in town.", "Leo's grandmother."], a: 2, trap: "The school garden has no seeds left and the shop is too expensive. Leo's grandmother provides them.", anchor: 8 },
        { n: 26, type: "match", q: "Using coloured lights", opts: ["Mia", "Leo", "their teacher"], a: 1, trap: "Leo suggests coloured lights because he has some at home. Mia wanted plain white light only.", anchor: 10 },
        { n: 27, type: "match", q: "Keeping a daily photo diary", opts: ["Mia", "Leo", "their teacher"], a: 0, trap: "The photo diary is Mia's idea — she has the camera. Leo wanted a written diary instead.", anchor: 10 },
        { n: 28, type: "match", q: "Testing three different liquids", opts: ["Mia", "Leo", "their teacher"], a: 2, trap: "The three-liquids test is the teacher's suggestion to make the project 'real science'. The students wanted just water.", anchor: 11 },
        { n: 29, type: "match", q: "Making a model of the roots", opts: ["Mia", "Leo", "their teacher"], a: 0, trap: "Mia offers to build the root model from wire. Leo says models are boring — but he does not have to build it.", anchor: 11 },
        { n: 30, type: "match", q: "Inviting a farmer to the fair", opts: ["Mia", "Leo", "their teacher"], a: 2, trap: "Inviting the farmer is the teacher's idea at the very end. End-of-conversation suggestions are easy to miss — keep listening.", anchor: 12 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two students, Mia and Leo, talking to their teacher about a science fair project. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "f2", text: "Our project this year is growing plants without soil. Last year we built a robot, and the river-cleaning project is another team's, not ours." },
        { t: "speech", sp: "f", text: "And why this topic? I suggested two others." },
        { t: "speech", sp: "m2", text: "Honestly, because it costs almost nothing. We chose it ourselves — it was not required." },
        { t: "speech", sp: "f", text: "Good. Now, the fair is on the third of May — no wait, it has been moved. The fair is on the tenth of May, and the results are announced on the seventeenth." },
        { t: "speech", sp: "f", text: "Remember the rules: your report pages are A3, and your display board must be exactly one metre wide — no wider." },
        { t: "speech", sp: "f2", text: "Where will we get seeds? The school garden has none left, and the shop in town is expensive." },
        { t: "speech", sp: "m2", text: "My grandmother has plenty. She will give us the seeds." },
        { t: "speech", sp: "f", text: "Excellent. Any special ideas?" },
        { t: "speech", sp: "m2", text: "I have coloured lights at home — let us use coloured lights for some plants. Mia wanted only white light, but colour is more interesting." },
        { t: "speech", sp: "f2", text: "And I will keep a daily photo diary — I have a camera. Leo wanted a written diary, but photos show growth better. I will also make a model of the roots from wire." },
        { t: "speech", sp: "f", text: "Good ideas. One more from me: test three different liquids, not just water — that makes it real science. And I suggest we invite a local farmer to the fair to see your work." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: The history of chocolate",
      groups: [
        { range: [31, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "The History of Chocolate — Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "Chocolate first came from Central and South ______.", a: ["america"], trap: "Africa is where most cocoa grows TODAY. The origin is America — the question asks where it FIRST came from.", anchor: 4 },
        { n: 32, type: "text", label: "The Maya used cocoa beans as ______.", a: ["money", "currency"], trap: "They drank chocolate and traded with beans — the beans were used as money. Drinks are mentioned, but the note asks what the BEANS were used as.", anchor: 5 },
        { n: 33, type: "text", label: "The first chocolate drink in Europe was bitter and ______.", a: ["spicy"], trap: "Sweet came later, when sugar was added. The FIRST drink was bitter and spicy — time order decides.", anchor: 6 },
        { n: 34, type: "text", label: "In the 1800s, a machine separated cocoa ______ from the beans.", a: ["butter"], trap: "The press separated cocoa butter from the powder. Both words appear — the note's verb 'separated' points to butter.", anchor: 7 },
        { n: 35, type: "text", label: "The first chocolate bar was made in ______.", a: ["1847"], trap: "1875 is milk chocolate; 1847 is the first bar. Two dates again — match the event.", anchor: 8 },
        { n: 36, type: "text", label: "Milk chocolate was invented in ______.", a: ["switzerland"], trap: "The inventor was Swiss and the country named is Switzerland. Belgium is famous for chocolate shops, not this invention.", anchor: 9 },
        { n: 37, type: "text", label: "During the Second World War, soldiers carried chocolate as ______ food.", a: ["emergency"], trap: "The note needs the adjective used with soldiers' chocolate: emergency food. 'Energy' is a general claim made earlier.", anchor: 10 },
        { n: 38, type: "text", label: "Today, most cocoa comes from West ______.", a: ["africa"], trap: "The mirror of Question 31: origin America, today's source West Africa. The lecture deliberately swaps them.", anchor: 11 },
        { n: 39, type: "text", label: "Dark chocolate contains a high level of ______.", a: ["antioxidants", "antioxidant"], trap: "Caffeine is present in small amounts; the health research is about antioxidants. Listen for 'high level'.", anchor: 12 },
        { n: 40, type: "text", label: "The lecturer ends by calling chocolate a ______ industry.", a: ["global"], trap: "The final summary word is 'global'. 'Billion-dollar' is a tempting phrase from earlier in the sentence, but the note's gap takes the last adjective.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about the history of chocolate. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "Today, the history of chocolate. Although most cocoa now grows in Africa, chocolate first came from Central and South America, where people grew cocoa trees over three thousand years ago." },
        { t: "speech", sp: "m", text: "The Maya drank a cocoa drink at ceremonies — and they also used the beans as money, trading them in markets like coins." },
        { t: "speech", sp: "m", text: "When chocolate reached Europe in the 1500s, the first chocolate drink was bitter and spicy. Only later did Europeans add sugar and make it sweet." },
        { t: "speech", sp: "m", text: "In the 1800s, a new machine — a press — separated cocoa butter from the beans, leaving a dry powder. Solid chocolate became possible." },
        { t: "speech", sp: "m", text: "The first chocolate bar was made in 1847 in England. Milk chocolate came later, in 1875." },
        { t: "speech", sp: "m", text: "Milk chocolate was invented in Switzerland, by Daniel Peter — Belgium became famous for chocolate shops, but the invention was Swiss." },
        { t: "speech", sp: "m", text: "Chocolate gives energy, of course. But during the Second World War, soldiers carried chocolate specially made as emergency food, designed to survive heat." },
        { t: "speech", sp: "m", text: "Today the picture has reversed: most cocoa comes from West Africa, while the eating happens everywhere." },
        { t: "speech", sp: "m", text: "Modern research focuses on dark chocolate, which contains a small amount of caffeine but a high level of antioxidants." },
        { t: "speech", sp: "m", text: "So, from sacred drink to billion-dollar business, chocolate is now a truly global industry. Thank you." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

/* ================= PERSONALIZED READING 1 (Engnovate Original) ================= */
const READING_P1 = {
  id: "reading-pers-1",
  title: "Personalized Reading 1",
  passages: [
    {
      no: 1, range: [1, 13], title: "The Story of the Postcard",
      paras: [
        { tag: "A", text: "The postcard was born in Austria in 1869, when a professor suggested a cheap way to send short messages without an envelope. The idea spread with astonishing speed: within a few years, millions of cards were moving through the post in Britain, Germany and America. For the first time, ordinary people could send a picture and a message together for less than the price of a letter." },
        { tag: "B", text: "At first, only the address could be written on the back of the card; the message had to squeeze onto the front, around the picture. This rule produced the tiny, crowded handwriting seen on early cards. In 1902 Britain became the first country to allow the now-familiar divided back — address on the right, message on the left — and other countries quickly copied the design." },
        { tag: "C", text: "The years before the First World War are called the golden age of the postcard. Some towns had six postal deliveries a day, so a card posted in the morning could invite a friend to tea the same afternoon — the text message of its time. Collecting cards became a national hobby, and publishers produced cards for every possible occasion, including birthdays, jokes and even advertisements." },
        { tag: "D", text: "War changed the postcard's job. Soldiers at the front were given free postcards to send home, and governments quickly realised the cards could carry encouraging messages and images. Families treasured these cards as proof that a son or husband was alive, and many were kept for decades in drawers and albums." },
        { tag: "E", text: "After the war, the telephone slowly took over the postcard's everyday role, but the holiday postcard survived. Seaside towns sold bright cards showing beaches and hotels, and sending them became part of the holiday itself — a small proof that you had been there, and that the weather was, as everyone wrote, lovely." },
        { tag: "F", text: "Today the postcard is enjoying an unexpected second life. Online communities swap cards with strangers around the world, and millions of cards are registered and tracked as they travel. In an age of instant messages that vanish, a card that takes two weeks to arrive — carrying a real stamp and a stranger's handwriting — feels strangely precious." }
      ],
      headings: ["i. A wartime duty", "ii. The back of the card causes problems", "iii. A cheap idea travels fast", "iv. The card as a holiday ritual", "v. Why the postcard disappeared forever", "vi. Six deliveries a day", "vii. A surprising return", "viii. The first cards in Germany", "ix. Cards become collectable money"],
      groups: [
        { range: [1, 6], type: "headings", instr: "Choose the correct heading for each paragraph from the list of headings." },
        { range: [7, 10], type: "tfng", instr: "Do the following statements agree with the information given in the text? Write TRUE, FALSE or NOT GIVEN." },
        { range: [11, 13], type: "text", instr: "Complete the summary below. Choose ONE WORD from the text for each answer." }
      ],
      questions: [
        { n: 1, type: "headings", q: "Paragraph A", a: 2, trap: "The paragraph is about a cheap new idea spreading fast. Heading viii ('first cards in Germany') is wrong — the idea was Austrian; Germany is only listed as a country it spread to.", anchor: { p: 0 } },
        { n: 2, type: "headings", q: "Paragraph B", a: 1, trap: "The whole paragraph is about the problem of writing on the back and the divided-back solution — heading ii.", anchor: { p: 1 } },
        { n: 3, type: "headings", q: "Paragraph C", a: 5, trap: "Collecting is mentioned (ix is tempting) but the paragraph's centre is the six deliveries a day and same-day messages — heading vi.", anchor: { p: 2 } },
        { n: 4, type: "headings", q: "Paragraph D", a: 0, trap: "Soldiers, free cards, proof of life — the postcard's wartime duty, heading i.", anchor: { p: 3 } },
        { n: 5, type: "headings", q: "Paragraph E", a: 3, trap: "Heading v claims the postcard disappeared forever — the paragraph says the holiday card SURVIVED. The ritual is heading iv.", anchor: { p: 4 } },
        { n: 6, type: "headings", q: "Paragraph F", a: 6, trap: "An 'unexpected second life' — a surprising return, heading vii.", anchor: { p: 5 } },
        { n: 7, type: "tfng", q: "The postcard was invented in Germany.", a: "FALSE", trap: "It was invented in Austria (1869). Germany is named only as an early adopter — a place-name swap.", anchor: { p: 0, quote: "born in Austria in 1869" } },
        { n: 8, type: "tfng", q: "Britain was the first country to allow messages on the back of postcards.", a: "TRUE", trap: "Stated directly: in 1902 Britain became the first country to allow the divided back.", anchor: { p: 1, quote: "Britain became the first country to allow the now-familiar divided back" } },
        { n: 9, type: "tfng", q: "Soldiers had to pay for the postcards they sent home.", a: "FALSE", trap: "The text says soldiers were GIVEN FREE postcards. The statement flips the fact.", anchor: { p: 3, quote: "given free postcards to send home" } },
        { n: 10, type: "tfng", q: "Postcard collecting was more popular in Britain than in Germany.", a: "NOT GIVEN", trap: "Collecting is described as 'a national hobby' without comparing countries. No comparison is made — NOT GIVEN.", anchor: { p: 2 } },
        { n: 11, type: "text", q: "Summary: Early postcards were cheaper than a ______, which helped them spread quickly.", a: ["letter"], trap: "Paragraph A: 'for less than the price of a letter'. The summary paraphrases 'less than the price of' as 'cheaper than'.", anchor: { p: 0, quote: "less than the price of a letter" } },
        { n: 12, type: "text", q: "During the golden age, a card posted in the morning could invite a friend to ______ the same afternoon.", a: ["tea"], trap: "A very British detail: 'invite a friend to tea'. It is stated plainly in paragraph C — find the matching sentence.", anchor: { p: 2, quote: "invite a friend to tea" } },
        { n: 13, type: "text", q: "Modern card-swapping communities register and ______ cards as they travel.", a: ["track"], trap: "The text says cards 'are registered and tracked'. The summary uses the active form — the verb is track.", anchor: { p: 5, quote: "registered and tracked as they travel" } }
      ]
    },
    {
      no: 2, range: [14, 26], title: "Gardens on the Roof",
      paras: [
        { tag: "A", text: "Look down on any modern city from the air and you will see a desert of grey roofs. Yet a growing number of those roofs are turning green. Rooftop gardens — soil, plants and even small trees on top of buildings — have moved from architects' experiments to normal practice in cities from Toronto to Tokyo." },
        { tag: "B", text: "The environmental argument is strong. A green roof absorbs rainwater that would otherwise rush into drains, and in heavy storms this can cut the water leaving a building by more than half. Plants also cool the air around them: on a hot day, a planted roof can be 30 degrees cooler on its surface than a black roof, and the rooms below need far less air conditioning." },
        { tag: "C", text: "Food is the second argument. City farms on roofs now supply restaurants and markets with vegetables that travel metres rather than miles. Because the produce is picked in the morning and sold the same day, it is fresher than anything a supermarket can offer — and customers, restaurants report, are willing to pay more for it." },
        { tag: "D", text: "There are real obstacles. Soil and water are heavy, so many older buildings simply cannot carry a garden without expensive strengthening. Waterproofing must be perfect, because a leak under half a metre of soil is a builder's nightmare. And someone must actually garden: a neglected green roof quickly becomes a brown one." },
        { tag: "E", text: "Governments have begun to push. Toronto was the first North American city to require green roofs on large new buildings, and several European cities now pay part of the cost for owners who plant their roofs. Supporters say the next step is to treat roofs as public space — the 'fifth façade' of the city — rather than wasted area." }
      ],
      groups: [
        { range: [14, 18], type: "matchinginfo", instr: "Which paragraph contains the following information? Choose the correct letter, A–E." },
        { range: [19, 22], type: "mcq", instr: "Choose the correct answer." },
        { range: [23, 26], type: "ynng", instr: "Do the following statements agree with the views of the writer? Write YES, NO or NOT GIVEN." }
      ],
      questions: [
        { n: 14, type: "matchinginfo", q: "a comparison of roof temperatures", a: "B", trap: "Only B compares temperatures (30 degrees cooler). A also mentions roofs from the air — but no temperatures.", anchor: { p: 1, quote: "30 degrees cooler on its surface" } },
        { n: 15, type: "matchinginfo", q: "a reason customers pay extra", a: "C", trap: "Restaurants report customers pay more because the food is fresher — paragraph C. Money also appears in D (costs), but that is about building, not customers.", anchor: { p: 2, quote: "willing to pay more for it" } },
        { n: 16, type: "matchinginfo", q: "a problem caused by the weight of gardens", a: "D", trap: "Paragraph D: soil and water are heavy and older buildings cannot carry them. Weight is the key word.", anchor: { p: 3, quote: "Soil and water are heavy" } },
        { n: 17, type: "matchinginfo", q: "a city that made green roofs compulsory", a: "E", trap: "Toronto 'require green roofs on large new buildings' — paragraph E. Toronto is also named in A as a place with gardens, but the LAW is in E.", anchor: { p: 4, quote: "require green roofs on large new buildings" } },
        { n: 18, type: "matchinginfo", q: "an effect on the water system during storms", a: "B", trap: "Rainwater rushing into drains is reduced by more than half — paragraph B's storm point.", anchor: { p: 1, quote: "cut the water leaving a building by more than half" } },
        { n: 19, type: "mcq", q: "A planted roof helps the rooms below because it", opts: ["blocks all sunlight.", "reduces the need for cooling.", "collects drinking water."], a: 1, trap: "The text says rooms need 'far less air conditioning' — reduced cooling. Drinking water is never claimed; the rainwater goes to drains more slowly, not into taps.", anchor: { p: 1, quote: "the rooms below need far less air conditioning" } },
        { n: 20, type: "mcq", q: "Roof vegetables are popular with restaurants because they are", opts: ["cheaper than supermarket food.", "grown without soil.", "extremely fresh."], a: 2, trap: "Customers pay MORE, not less — so 'cheaper' is backwards. Freshness is the stated reason.", anchor: { p: 2, quote: "it is fresher than anything a supermarket can offer" } },
        { n: 21, type: "mcq", q: "A leaking green roof is a serious problem because", opts: ["the water is dirty.", "the leak is under deep soil.", "plants die quickly."], a: 1, trap: "'A leak under half a metre of soil is a builder's nightmare' — depth of soil is the reason. Plant death belongs to the neglect point, a different sentence.", anchor: { p: 3, quote: "a leak under half a metre of soil" } },
        { n: 22, type: "mcq", q: "Some European cities help owners by", opts: ["building the gardens for them.", "paying part of the cost.", "training their gardeners."], a: 1, trap: "They 'pay part of the cost'. Building and training are invented helpers — plausible, but not in the text.", anchor: { p: 4, quote: "pay part of the cost for owners who plant their roofs" } },
        { n: 23, type: "ynng", q: "Rooftop gardens should be seen as part of the city's public space.", a: "YES", trap: "Supporters (whose view the writer presents approvingly) say roofs should be treated as public space — the 'fifth façade'.", anchor: { p: 4, quote: "treat roofs as public space" } },
        { n: 24, type: "ynng", q: "Every building in a city can support a green roof.", a: "NO", trap: "Paragraph D directly contradicts this: many older buildings cannot carry a garden without strengthening.", anchor: { p: 3, quote: "many older buildings simply cannot carry a garden" } },
        { n: 25, type: "ynng", q: "Green roofs are more popular in Tokyo than in Toronto.", a: "NOT GIVEN", trap: "Both cities are named as places where gardens exist — but their popularity is never compared.", anchor: { p: 0 } },
        { n: 26, type: "ynng", q: "Neglected rooftop gardens lose their benefits.", a: "YES", trap: "'A neglected green roof quickly becomes a brown one' — the writer's clear view is that upkeep is essential to keep the benefits.", anchor: { p: 3, quote: "a neglected green roof quickly becomes a brown one" } }
      ]
    },
    {
      no: 3, range: [27, 40], title: "The Bicycle: A Simple Machine That Changed the World",
      paras: [
        { tag: "A", text: "The first machine we can call a bicycle appeared in 1817: a wooden frame with two wheels, no pedals, and a rider who pushed himself along with his feet. It was heavy and slow, but it proved a thrilling idea — a person, balanced on two wheels, could travel three times faster than walking, using no horse and no fuel." },
        { tag: "B", text: "Pedals arrived in the 1860s, fixed to the front wheel. To go faster, makers simply made the front wheel bigger — which produced the famous 'penny-farthing', with a front wheel up to 1.5 metres high. Riding one required skill and courage: a stop too sudden, and the rider flew over the top, a crash known cheerfully as a 'header'." },
        { tag: "C", text: "The breakthrough came in 1885 with the 'safety bicycle': two equal wheels, pedals driving the back wheel by a chain, and brakes a rider could trust. Within five years, the pneumatic tyre — a tube filled with air, invented by John Boyd Dunlop for his son's tricycle — made the ride comfortable as well. The modern bicycle was complete, and its design has barely changed since." },
        { tag: "D", text: "The effects reached far beyond transport. For women, the bicycle meant freedom: they could travel alone, wear practical clothes instead of heavy skirts, and visit friends without permission. 'It has done more to free women than anything else in the world,' said the American reformer Susan B. Anthony in 1896. Map-makers, too, had to work harder — cyclists demanded good maps and smooth roads years before car drivers did." },
        { tag: "E", text: "The bicycle also built the car industry. Many early car makers began as bicycle firms, and the skills of the bicycle workshop — light tubes, ball bearings, chains and gears — passed directly into the first cars and even into the Wright brothers' first aeroplane, which was built in a bicycle shop." },
        { tag: "F", text: "Today there are roughly a billion bicycles in the world — about twice the number of cars. The Netherlands leads the way: around a quarter of all journeys there are made by bike, and the average Dutch person cycles about 900 kilometres a year. In a world worried about air and health, the oldest machine of the modern age is suddenly the most modern of all." }
      ],
      groups: [
        { range: [27, 30], type: "text", instr: "Complete the sentences below. Choose ONE WORD from the text for each answer." },
        { range: [31, 35], type: "mcq", instr: "Choose the correct answer." },
        { range: [36, 40], type: "short", instr: "Answer the questions below. Choose ONE WORD AND/OR A NUMBER from the text for each answer." }
      ],
      questions: [
        { n: 27, type: "text", q: "The rider of the 1817 machine moved it by pushing with his ______.", a: ["feet"], trap: "No pedals — he pushed with his feet. 'Hands' is the guess most people make; the text says feet.", anchor: { p: 0, quote: "pushed himself along with his feet" } },
        { n: 28, type: "text", q: "On a penny-farthing, a sudden stop could throw the rider over the ______.", a: ["top"], trap: "The crash is described as flying 'over the top'. The word needed is top.", anchor: { p: 1, quote: "the rider flew over the top" } },
        { n: 29, type: "text", q: "On the safety bicycle, the back wheel was driven by a ______.", a: ["chain"], trap: "Pedals + chain drive the back wheel. 'Chain' is the mechanism word in paragraph C.", anchor: { p: 2, quote: "pedals driving the back wheel by a chain" } },
        { n: 30, type: "text", q: "Dunlop invented the air-filled tyre for his son's ______.", a: ["tricycle"], trap: "Not a bicycle — a tricycle. The detail is small and easy to misread under time pressure.", anchor: { p: 2, quote: "invented by John Boyd Dunlop for his son's tricycle" } },
        { n: 31, type: "mcq", q: "The first bicycle was important because it showed that a person could", opts: ["ride without any practice.", "travel much faster than on foot.", "carry heavy loads."], a: 1, trap: "'Three times faster than walking' is the point of paragraph A. Loads are never mentioned.", anchor: { p: 0, quote: "travel three times faster than walking" } },
        { n: 32, type: "mcq", q: "Makers enlarged the front wheel in order to", opts: ["make the bicycle safer.", "increase its speed.", "make it easier to stop."], a: 1, trap: "'To go faster, makers simply made the front wheel bigger.' Safety is the opposite — the big wheel caused the crashes.", anchor: { p: 1, quote: "To go faster, makers simply made the front wheel bigger" } },
        { n: 33, type: "mcq", q: "The safety bicycle was a breakthrough mainly because of its", opts: ["equal wheels and reliable brakes.", "wooden frame.", "air-filled tyres."], a: 0, trap: "The tyres came within five years AFTER, as a separate improvement. The breakthrough itself = equal wheels, chain drive, trustworthy brakes.", anchor: { p: 2, quote: "two equal wheels, pedals driving the back wheel by a chain, and brakes a rider could trust" } },
        { n: 34, type: "mcq", q: "According to Susan B. Anthony, the bicycle gave women", opts: ["better health.", "more freedom.", "new jobs."], a: 1, trap: "Her quote is about freeing women — freedom. Health and jobs belong to other parts of the text (or nowhere).", anchor: { p: 3, quote: "It has done more to free women than anything else in the world" } },
        { n: 35, type: "mcq", q: "The first aeroplane was built", opts: ["by two car makers.", "in a bicycle workshop.", "in the Netherlands."], a: 1, trap: "The Wright brothers built it in their bicycle shop. Car makers are the previous sentence's subject — a topic-swap distractor.", anchor: { p: 4, quote: "built in a bicycle shop" } },
        { n: 36, type: "short", q: "In what year did the safety bicycle appear?", a: ["1885"], trap: "1885 = safety bicycle; 1817 = first machine; 1860s = pedals. Match the date to the machine.", anchor: { p: 2, quote: "The breakthrough came in 1885" } },
        { n: 37, type: "short", q: "How high could a penny-farthing's front wheel be? (Write the measurement as in the text.)", a: ["1.5 metres", "1.5", "1.5 metres high"], trap: "'Up to 1.5 metres high.' Other numbers (three times faster, a billion bikes) belong to other facts.", anchor: { p: 1, quote: "a front wheel up to 1.5 metres high" } },
        { n: 38, type: "short", q: "Roughly how many bicycles are there in the world today?", a: ["a billion", "one billion", "1 billion", "billion"], trap: "Paragraph F: 'roughly a billion bicycles — about twice the number of cars'. The 'twice' describes cars, not the count.", anchor: { p: 5, quote: "roughly a billion bicycles in the world" } },
        { n: 39, type: "short", q: "In which country is about a quarter of all journeys made by bicycle?", a: ["netherlands", "the netherlands", "holland"], trap: "The Netherlands. Other countries are named earlier (America, and Dunlop's story) — the quarter-of-journeys fact belongs to the Netherlands.", anchor: { p: 5, quote: "The Netherlands leads the way: around a quarter of all journeys" } },
        { n: 40, type: "short", q: "About how many kilometres a year does the average Dutch person cycle?", a: ["900", "900 kilometres"], trap: "900 kilometres a year — the last number in the text, attached to the average Dutch person.", anchor: { p: 5, quote: "cycles about 900 kilometres a year" } }
      ]
    }
  ]
};

/* ================= LISTENING TEST 2 (original, Cambridge-style) ================= */
const LISTENING_2 = {
  id: "listening-2",
  title: "Listening Test 2",
  sections: [
    {
      no: 1, range: [1, 10], title: "Booking a train journey",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the booking details below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "Rail Booking — Customer Details" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "David is travelling to", opts: ["Bristol.", "Bath.", "Cardiff."], a: 1, trap: "He works in Bristol and his sister lives in Cardiff — but this trip is to Bath, to visit a friend. Three cities, three different reasons.", anchor: 4 },
        { n: 2, type: "mcq", q: "He wants to travel on", opts: ["Friday morning.", "Friday evening.", "Saturday morning."], a: 2, trap: "Friday evening is fully booked and Friday morning he is at work. Saturday morning is what is agreed — not what he first asked for.", anchor: 5 },
        { n: 3, type: "mcq", q: "He chooses the cheaper ticket because it", opts: ["is faster.", "does not allow changes.", "includes a seat reservation."], a: 1, trap: "The flexible ticket allows changes; the cheaper one does not. The clerk explains the restriction — listen for what the cheap ticket CANNOT do.", anchor: 6 },
        { n: 4, type: "mcq", q: "David will pay by", opts: ["cash.", "card.", "cheque."], a: 1, trap: "He asks about cash and cheques; the clerk accepts cards only, and he agrees to pay by card.", anchor: 7 },
        { n: 5, type: "text", label: "Surname:", a: ["okonkwo"], trap: "The name is spelled O-K-O-N-K-W-O. Spelled-out names must be copied exactly.", anchor: 8 },
        { n: 6, type: "text", label: "Train departs at:", a: ["9.45", "9:45", "0945"], trap: "The 8.45 is full and the 10.45 is too late. His train is the 9.45.", anchor: 9 },
        { n: 7, type: "text", label: "Platform:", a: ["7", "seven"], trap: "Platform 11 is for the Bristol train; the Bath train leaves from platform 7.", anchor: 10 },
        { n: 8, type: "text", label: "Ticket price (£):", a: ["34", "£34", "34.00"], trap: "£48 is the flexible fare; his advance ticket is £34. Two prices — match the ticket he actually buys.", anchor: 11 },
        { n: 9, type: "text", label: "Seat number:", a: ["22a", "22 a"], trap: "Seat 22B is taken by another passenger in the same booking story; David's seat is 22A.", anchor: 12 },
        { n: 10, type: "text", label: "Collect tickets from the ______.", a: ["machine", "ticket machine"], trap: "The ticket office is closed for repairs — he must use the machine. The office is the place you expect, which is exactly why it is the trap.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a customer and a railway booking clerk. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "f", text: "Good afternoon, Central Rail bookings. How can I help?" },
        { t: "speech", sp: "m", text: "Hello. I work in Bristol, and my sister lives in Cardiff, but this trip is different — I need a ticket to Bath, to visit a friend." },
        { t: "speech", sp: "f", text: "Certainly. When would you like to travel?" },
        { t: "speech", sp: "m", text: "Friday evening, if possible. I am at work on Friday morning." },
        { t: "speech", sp: "f", text: "I am sorry, Friday evening is fully booked. The first available seat is Saturday morning." },
        { t: "speech", sp: "m", text: "Saturday morning, then." },
        { t: "speech", sp: "f", text: "There are two fares. The flexible ticket is forty-eight pounds and allows changes. The advance ticket is cheaper, but it does not allow changes at all." },
        { t: "speech", sp: "m", text: "I will take the cheaper advance ticket. Can I pay in cash, or by cheque?" },
        { t: "speech", sp: "f", text: "We accept cards only, I am afraid." },
        { t: "speech", sp: "m", text: "Card is fine. My surname is Okonkwo — O, K, O, N, K, W, O." },
        { t: "speech", sp: "f", text: "Thank you. The eight forty-five train is full, and the ten forty-five may be too late for you, so let us book the nine forty-five." },
        { t: "speech", sp: "m", text: "Nine forty-five is perfect. Which platform?" },
        { t: "speech", sp: "f", text: "Platform eleven is for Bristol. Your Bath train leaves from platform seven." },
        { t: "speech", sp: "m", text: "And the price is forty-eight pounds?" },
        { t: "speech", sp: "f", text: "No — forty-eight is the flexible fare. Your advance ticket is thirty-four pounds." },
        { t: "speech", sp: "m", text: "Can I sit next to the window?" },
        { t: "speech", sp: "f", text: "Seat twenty-two B is already taken, but twenty-two A, the window seat, is free. It is yours." },
        { t: "speech", sp: "m", text: "Where do I collect the tickets — the ticket office?" },
        { t: "speech", sp: "f", text: "The ticket office is closed for repairs this week. Please collect them from the ticket machine at the entrance." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about a city library",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "map", instr: "Label the plan below. Choose the correct letter, A–H, next to Questions 16–20.", map: {
          svg: `<svg viewBox="0 0 640 400" class="mapsvg" role="img" aria-label="Library ground floor plan">
<rect x="10" y="10" width="620" height="380" class="maproom"/><text x="320" y="36" class="maptitle">CITY LIBRARY — GROUND FLOOR</text>
<rect x="30" y="60" width="170" height="110" class="mapbox"/><text x="115" y="108" class="maplab">Children's Area</text><text x="115" y="130" class="maplab2">A</text>
<rect x="235" y="60" width="170" height="110" class="mapbox"/><text x="320" y="108" class="maplab">Café</text><text x="320" y="130" class="maplab2">B</text>
<rect x="440" y="60" width="170" height="110" class="mapbox"/><text x="525" y="108" class="maplab">Computer Room</text><text x="525" y="130" class="maplab2">C</text>
<rect x="30" y="205" width="170" height="110" class="mapbox"/><text x="115" y="253" class="maplab">Study Room</text><text x="115" y="275" class="maplab2">D</text>
<rect x="235" y="205" width="170" height="110" class="mapbox"/><text x="320" y="253" class="maplab">Main Hall</text><text x="320" y="275" class="maplab2">E</text>
<rect x="440" y="205" width="170" height="110" class="mapbox"/><text x="525" y="253" class="maplab">Book Returns</text><text x="525" y="275" class="maplab2">F</text>
<rect x="235" y="335" width="170" height="40" class="mapbox"/><text x="320" y="360" class="maplab">ENTRANCE</text></svg>`,
          note: "Plan: A Children's Area · B Café · C Computer Room · D Study Room · E Main Hall · F Book Returns" } }
      ],
      questions: [
        { n: 11, type: "mcq", q: "The new library opened", opts: ["last year.", "two years ago.", "five years ago."], a: 0, trap: "The OLD library closed five years ago and the building work took two years. The new library opened last year — three time facts, three different events.", anchor: 4 },
        { n: 12, type: "mcq", q: "Membership is free for", opts: ["everyone.", "people who live in the city.", "students only."], a: 1, trap: "Students are mentioned as heavy users, not as the free group. Free membership is for city residents; visitors pay.", anchor: 5 },
        { n: 13, type: "mcq", q: "The library closes at", opts: ["8 p.m.", "9 p.m.", "10 p.m."], a: 1, trap: "Self-correction: the speaker says ten, then corrects to nine. Eight is the café's closing time.", anchor: 6 },
        { n: 14, type: "mcq", q: "Story time for children is on", opts: ["Wednesday.", "Friday.", "Saturday."], a: 2, trap: "Wednesday is homework club and Friday is film night. Story time is Saturday morning.", anchor: 7 },
        { n: 15, type: "mcq", q: "Visitors are asked not to", opts: ["talk in the study room.", "bring food into the reading areas.", "use phones anywhere."], a: 1, trap: "Phones are allowed on silent and talking is fine in the café. The rule is about food in the reading areas.", anchor: 8 },
        { n: 16, type: "map", q: "Café", opts: ["A", "B", "C", "D", "E", "F"], a: 1, trap: "The café is B, in the middle at the top — between the children's area and the computer room.", anchor: 10 },
        { n: 17, type: "map", q: "Study Room", opts: ["A", "B", "C", "D", "E", "F"], a: 3, trap: "The study room is D, bottom left — do not confuse it with the main hall in the centre (E).", anchor: 10 },
        { n: 18, type: "map", q: "Computer Room", opts: ["A", "B", "C", "D", "E", "F"], a: 2, trap: "Computers are C, top right corner.", anchor: 11 },
        { n: 19, type: "map", q: "Book Returns", opts: ["A", "B", "C", "D", "E", "F"], a: 5, trap: "Returns is F, bottom right — near the entrance so you can drop books quickly.", anchor: 11 },
        { n: 20, type: "map", q: "Children's Area", opts: ["A", "B", "C", "D", "E", "F"], a: 0, trap: "Children's area is A, top left — the first room you see on entering that side.", anchor: 10 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about a city library. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "f", text: "Welcome to our new city library. The old library closed five years ago, building work took two years, and we finally opened our doors last year." },
        { t: "speech", sp: "f", text: "Membership is free for everyone who lives in the city. Visitors from outside pay a small fee. Students, who use us a lot, follow the same rule as other residents." },
        { t: "speech", sp: "f", text: "We close at ten — no, forgive me, at nine in the evening. The café closes earlier, at eight." },
        { t: "speech", sp: "f", text: "For families: Wednesday is homework club, Friday is film night, and story time for young children is on Saturday morning." },
        { t: "speech", sp: "f", text: "Two requests: phones are welcome if they are on silent, and please do not bring food into the reading areas. Talking is fine in the café." },
        { t: "instruct", text: "Now let me describe the ground floor plan." },
        { t: "speech", sp: "f", text: "At the top left is the children's area, A. In the middle at the top is the café, B, and in the top right corner, the computer room, C. Below the children's area is the study room, D. The main hall, E, is in the centre, and book returns, F, is at the bottom right, near the entrance." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Students discuss a group presentation",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who will do each task? Choose A (Priya), B (Tom) or C (both of them) next to Questions 26–30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "Their presentation is about", opts: ["electric cars.", "urban farming.", "wind energy."], a: 1, trap: "Wind energy was their first idea and electric cars is another group's topic. They settled on urban farming.", anchor: 4 },
        { n: 22, type: "mcq", q: "The presentation must last", opts: ["10 minutes.", "15 minutes.", "20 minutes."], a: 1, trap: "Last term's limit was 10 minutes and the exam is 20. This presentation is 15 — old rules vs new rules.", anchor: 5 },
        { n: 23, type: "mcq", q: "They will practise the presentation", opts: ["on Monday.", "on Wednesday.", "on Friday."], a: 1, trap: "Monday Tom has football and Friday is the real presentation day. Practice is Wednesday.", anchor: 6 },
        { n: 24, type: "mcq", q: "The tutor asked them to include more", opts: ["pictures.", "statistics.", "interviews."], a: 1, trap: "They already have pictures and one interview. The tutor's comment was: more statistics.", anchor: 7 },
        { n: 25, type: "mcq", q: "They disagree about", opts: ["the title.", "using video.", "the ending."], a: 1, trap: "They agree quickly on the title and the ending. Video is the disagreement — Priya wants it, Tom does not.", anchor: 8 },
        { n: 26, type: "match", q: "Writing the introduction", opts: ["Priya", "Tom", "both of them"], a: 0, trap: "Priya takes the introduction because she wrote the outline. Tom only offers — listen to who finally agrees to do it.", anchor: 10 },
        { n: 27, type: "match", q: "Finding statistics", opts: ["Priya", "Tom", "both of them"], a: 1, trap: "Tom takes statistics — he is good with numbers. Priya will check them afterwards, but finding them is Tom's job.", anchor: 10 },
        { n: 28, type: "match", q: "Designing the slides", opts: ["Priya", "Tom", "both of them"], a: 2, trap: "Slides are shared — they will design them together on Wednesday. 'Both' answers are easy to miss.", anchor: 11 },
        { n: 29, type: "match", q: "Answering questions at the end", opts: ["Priya", "Tom", "both of them"], a: 2, trap: "They decide to answer questions together, in case one of them gets stuck.", anchor: 11 },
        { n: 30, type: "match", q: "Printing the handouts", opts: ["Priya", "Tom", "both of them"], a: 1, trap: "Tom prints the handouts because the printer is in his building. Priya only designs them — printing is Tom.", anchor: 12 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two students, Priya and Tom, planning a group presentation. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "f2", text: "So, our presentation. We dropped the wind energy idea, and electric cars is the other group's topic — ours is urban farming." },
        { t: "speech", sp: "m2", text: "Right. And remember, last term the limit was ten minutes, but this one must be fifteen. The exam is twenty, but that is different." },
        { t: "speech", sp: "f2", text: "When shall we practise? I cannot do Monday." },
        { t: "speech", sp: "m2", text: "Monday I have football anyway. Friday is the real thing. Let us practise on Wednesday." },
        { t: "speech", sp: "f2", text: "Good. The tutor liked our pictures and the interview, but she said we need more statistics." },
        { t: "speech", sp: "m2", text: "Agreed. We still disagree about one thing though — you want a video in the middle, and I think it is risky." },
        { t: "speech", sp: "f2", text: "We agree on the title and the ending at least. Now tasks. I wrote the outline, so I will write the introduction." },
        { t: "speech", sp: "m2", text: "And I am good with numbers, so I will find the statistics. You can check them later." },
        { t: "speech", sp: "f2", text: "Slides — let us design them together on Wednesday. And questions at the end, we should answer together, in case one of us gets stuck." },
        { t: "speech", sp: "m2", text: "Fine. I will print the handouts too — the printer is in my building. You just design them." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: How bees communicate",
      groups: [
        { range: [31, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "How Bees Communicate — Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "A honey bee colony can contain up to ______ bees.", a: ["60000", "60,000", "sixty thousand"], trap: "A small colony has 20,000; a large one up to 60,000. The note says 'up to' — take the maximum, not the first number.", anchor: 4 },
        { n: 32, type: "text", label: "Scout bees search for new sources of ______.", a: ["food", "nectar", "flowers"], trap: "The scouts look for food; water and shelter are needs of the colony but not the scouts' search. The verb 'search for' points to food.", anchor: 5 },
        { n: 33, type: "text", label: "The waggle dance tells other bees the ______ of the food.", a: ["direction"], trap: "The dance gives direction AND distance. The next note takes distance, so this one is direction — read both gaps before answering.", anchor: 6 },
        { n: 34, type: "text", label: "The length of the dance shows the ______ to the food.", a: ["distance"], trap: "Paired with Question 33: angle = direction, length = distance. Swapping them is the designed trap.", anchor: 6 },
        { n: 35, type: "text", label: "If food is near, bees do a ______ dance instead.", a: ["round"], trap: "Two dances: round for near, waggle for far. The note says 'near', so the answer is round.", anchor: 7 },
        { n: 36, type: "text", label: "Bees also communicate using chemical signals called ______.", a: ["pheromones"], trap: "One-word answer from the lecture: pheromones. 'Smells' is the everyday word used in the next sentence, but the technical term is the one the note wants.", anchor: 8 },
        { n: 37, type: "text", label: "The queen's special pheromone keeps the colony ______.", a: ["calm", "together", "united"], trap: "The queen's pheromone keeps the colony calm. Workers staying 'busy' is a different claim in the same sentence area.", anchor: 9 },
        { n: 38, type: "text", label: "Alarmed bees release a pheromone that smells of ______.", a: ["bananas", "banana"], trap: "A famous detail: the alarm smell is like bananas. Lemons are mentioned as a comparison people guess — the lecture says bananas.", anchor: 10 },
        { n: 39, type: "text", label: "Scientists decoded the waggle dance in the ______ century.", a: ["twentieth", "20th", "twentieth century"], trap: "Von Frisch decoded it in the twentieth century; the bees were first described in the nineteenth. Two centuries, two events.", anchor: 11 },
        { n: 40, type: "text", label: "Today, tiny ______ are attached to bees to track their flights.", a: ["sensors", "tags", "trackers"], trap: "The final point: tiny sensors are attached to bees. Cameras watch the hive entrance, but the things ATTACHED are sensors.", anchor: 12 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about how bees communicate. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "A honey bee colony is a city in miniature. A small colony holds about twenty thousand bees, and a large one can contain up to sixty thousand." },
        { t: "speech", sp: "m", text: "The colony needs water and shelter, of course, but its scout bees have one job: to search for new sources of food." },
        { t: "speech", sp: "m", text: "When a scout finds food far away, she performs the famous waggle dance. The angle of the dance tells the other bees the direction of the food, and the length of the dance shows the distance." },
        { t: "speech", sp: "m", text: "If the food is near the hive, the scout does something simpler — a round dance, going in circles." },
        { t: "speech", sp: "m", text: "Bees also communicate chemically, using signals called pheromones — smells, in everyday language, but each with a precise meaning." },
        { t: "speech", sp: "m", text: "The queen produces a special pheromone that keeps the whole colony calm, while other pheromones keep the workers busy at their tasks." },
        { t: "speech", sp: "m", text: "When bees are alarmed, they release a pheromone that, surprisingly, smells of bananas. People often guess lemons — but it is bananas." },
        { t: "speech", sp: "m", text: "Bees were described by scientists in the nineteenth century, but the waggle dance was only decoded in the twentieth century, by Karl von Frisch." },
        { t: "speech", sp: "m", text: "Today, researchers attach tiny sensors to bees to track their flights, while cameras watch the hive entrance." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

/* ================= READING TEST 2 (original) ================= */
const READING_2 = {
  id: "reading-2",
  title: "Reading Test 2",
  passages: [
    {
      no: 1, range: [1, 13], title: "The History of the Hotel",
      paras: [
        { tag: "A", text: "For most of history, travellers slept where they could: in monasteries, in private houses, or in rough inns beside the road. The inn was not a business in the modern sense — the innkeeper fed his guests whatever the family was eating, and strangers often shared a bed. Privacy, cleanliness and a bill at the end were ideas that belonged to the future." },
        { tag: "B", text: "The railway changed everything. When trains began carrying thousands of passengers in the 1840s, huge hotels rose beside the stations of industrial cities. These railway hotels were palaces of a new kind: hundreds of rooms, lifts, electric light and dining rooms that could serve five hundred people at once. For the first time, a traveller could expect the same standard of room in a strange city as at home." },
        { tag: "C", text: "One invention mattered more than any other: the private bathroom. Early hotels shared a few bathrooms between floors, and guests queued with their towels. When the American hotelier Ellsworth Statler opened his Buffalo hotel in 1908 with a bathroom in every room, rivals called it madness — the cost would ruin him. Instead it made him rich, because travellers chose his hotel precisely for that luxury, and within twenty years no new hotel dared to open without one." },
        { tag: "D", text: "The twentieth century put the hotel on the road. As families bought cars, the 'motor hotel' — soon shortened to motel — spread across America: a row of rooms around a car park, where you could park outside your own door and leave without ceremony. What the railway hotel did for train passengers, the motel did for drivers, at a tenth of the price." },
        { tag: "E", text: "After the Second World War, American chains carried the hotel around the world. Their promise was sameness: a room in Bangkok would match a room in Boston, with the same bed, the same shower and the same breakfast. Business travellers loved the certainty. Critics complained that the traveller now went everywhere and saw nothing — the hotel had become a bubble that protected guests from the very places they had come to visit." },
        { tag: "F", text: "The newest chapter is a reaction against that sameness. Small 'lifestyle' hotels now compete on difference: local art, neighbourhood food, staff who act as guides rather than servants. At the same time, platforms that let people rent rooms in private homes have forced the big chains to ask what a hotel really is. The answer, after two thousand years, is still changing." }
      ],
      headings: ["i. The bathroom that changed hotels", "ii. Why the first hotels failed", "iii. The car creates a new kind of hotel", "iv. Travelling in the age of the inn", "v. Hotels built for the train age", "vi. The value of being different", "vii. The same room, everywhere on earth", "viii. Hotels and the Second World War"],
      groups: [
        { range: [1, 6], type: "headings", instr: "Choose the correct heading for each paragraph from the list of headings." },
        { range: [7, 10], type: "tfng", instr: "Do the following statements agree with the information given in the text? Write TRUE, FALSE or NOT GIVEN." },
        { range: [11, 13], type: "text", instr: "Complete the summary below. Choose ONE WORD from the text for each answer." }
      ],
      questions: [
        { n: 1, type: "headings", q: "Paragraph A", a: 3, trap: "Paragraph A describes travel in the age of the inn — shared beds, family food. Heading ii ('why the first hotels failed') invents a failure the text never mentions.", anchor: { p: 0 } },
        { n: 2, type: "headings", q: "Paragraph B", a: 4, trap: "Railway hotels beside stations — hotels built for the train age, heading v.", anchor: { p: 1 } },
        { n: 3, type: "headings", q: "Paragraph C", a: 0, trap: "The whole paragraph is the private bathroom story — heading i.", anchor: { p: 2 } },
        { n: 4, type: "headings", q: "Paragraph D", a: 2, trap: "Cars and the motel — heading iii. The war heading (viii) belongs to the NEXT paragraph's opening, not this one.", anchor: { p: 3 } },
        { n: 5, type: "headings", q: "Paragraph E", a: 6, trap: "Chains promising the SAME room everywhere — heading vii.", anchor: { p: 4 } },
        { n: 6, type: "headings", q: "Paragraph F", a: 5, trap: "Small hotels competing on DIFFERENCE — heading vi, 'the value of being different'.", anchor: { p: 5 } },
        { n: 7, type: "tfng", q: "In early inns, guests usually had a private room.", a: "FALSE", trap: "The text says strangers often SHARED a bed. Private rooms are the opposite of the picture given.", anchor: { p: 0, quote: "strangers often shared a bed" } },
        { n: 8, type: "tfng", q: "Statler's rivals believed his Buffalo hotel would fail.", a: "TRUE", trap: "Rivals 'called it madness — the cost would ruin him'. That is a belief the hotel would fail.", anchor: { p: 2, quote: "the cost would ruin him" } },
        { n: 9, type: "tfng", q: "Motels were more expensive than railway hotels.", a: "FALSE", trap: "The motel did the same job 'at a tenth of the price' — far cheaper, not more expensive.", anchor: { p: 3, quote: "at a tenth of the price" } },
        { n: 10, type: "tfng", q: "Business travellers disliked the sameness of chain hotels.", a: "FALSE", trap: "Business travellers LOVED the certainty; it was critics who complained. The statement gives the critics' view to the wrong people.", anchor: { p: 4, quote: "Business travellers loved the certainty" } },
        { n: 11, type: "text", q: "Summary: Railway hotels appeared beside ______ in industrial cities.", a: ["stations"], trap: "Paragraph B: 'huge hotels rose beside the stations'. One word, straight from the text.", anchor: { p: 1, quote: "huge hotels rose beside the stations" } },
        { n: 12, type: "text", q: "Statler's hotel was unusual because every room had its own ______.", a: ["bathroom"], trap: "A bathroom in every room — the paragraph's central invention.", anchor: { p: 2, quote: "a bathroom in every room" } },
        { n: 13, type: "text", q: "The word 'motel' is a shortened form of 'motor ______'.", a: ["hotel"], trap: "'Motor hotel — soon shortened to motel.' The missing word is hotel.", anchor: { p: 3, quote: "the 'motor hotel' — soon shortened to motel" } }
      ]
    },
    {
      no: 2, range: [14, 26], title: "Why Do We Yawn?",
      paras: [
        { tag: "A", text: "Everyone yawns — babies, old people, even fish and snakes. A yawn lasts about six seconds: the mouth opens wide, air rushes in, and for a moment the senses seem to sharpen. Yet for such a familiar act, yawning has kept its secrets well. Scientists still argue about why we do it, and the argument has produced some surprising experiments." },
        { tag: "B", text: "The oldest explanation is also the simplest: we yawn because our blood needs more oxygen, or carries too much carbon dioxide. It sounds sensible, but tests in the 1980s largely killed the idea. Volunteers who breathed extra oxygen yawned just as much, and so did volunteers breathing extra carbon dioxide. If gases controlled yawning, the results should have been very different." },
        { tag: "C", text: "A newer idea says the yawn is a cooling system for the brain. Like a computer, the brain works best within a narrow temperature range, and the rush of air and blood during a yawn may act as a radiator. The theory predicts that people yawn less in cold weather — and studies of pedestrians in winter and summer found exactly that: yawning dropped sharply when the air outside was colder than the body." },
        { tag: "D", text: "Then there is the mystery of the contagious yawn. Reading about yawning — including this sentence — makes about half of all adults yawn. Contagion seems linked to empathy: people who score highly on empathy tests 'catch' yawns most easily, and we catch yawns from friends far more readily than from strangers. Children under about four, whose empathy is still developing, rarely catch yawns at all." },
        { tag: "E", text: "What seems certain is that yawning is connected to change: we yawn when we are waking up, falling asleep, bored, anxious or about to compete. Many Olympic athletes yawn before a race. Rather than a single cause, yawning may be the body's general way of pressing a reset button — shifting the brain from one state to another." }
      ],
      groups: [
        { range: [14, 18], type: "matchinginfo", instr: "Which paragraph contains the following information? Choose the correct letter, A–E." },
        { range: [19, 22], type: "mcq", instr: "Choose the correct answer." },
        { range: [23, 26], type: "ynng", instr: "Do the following statements agree with the views of the writer? Write YES, NO or NOT GIVEN." }
      ],
      questions: [
        { n: 14, type: "matchinginfo", q: "an experiment that disproved an early theory", a: "B", trap: "The 1980s breathing tests are in B — they 'largely killed' the oxygen idea.", anchor: { p: 1, quote: "tests in the 1980s largely killed the idea" } },
        { n: 15, type: "matchinginfo", q: "a comparison between the brain and a machine", a: "C", trap: "'Like a computer, the brain works best...' — paragraph C. Machines are not compared anywhere else.", anchor: { p: 2, quote: "Like a computer, the brain works best" } },
        { n: 16, type: "matchinginfo", q: "a link between yawning and feelings for other people", a: "D", trap: "Empathy — feelings for others — is paragraph D's whole subject.", anchor: { p: 3, quote: "Contagion seems linked to empathy" } },
        { n: 17, type: "matchinginfo", q: "yawning among sportspeople", a: "E", trap: "Olympic athletes yawning before a race — paragraph E.", anchor: { p: 4, quote: "Many Olympic athletes yawn before a race" } },
        { n: 18, type: "matchinginfo", q: "the length of a typical yawn", a: "A", trap: "'A yawn lasts about six seconds' — the opening paragraph A.", anchor: { p: 0, quote: "A yawn lasts about six seconds" } },
        { n: 19, type: "mcq", q: "The oxygen theory was weakened because", opts: ["volunteers refused to breathe the gases.", "changing the gases did not change yawning.", "the tests were done in the wrong decade."], a: 1, trap: "Extra oxygen AND extra carbon dioxide left yawning unchanged — so gases do not control it.", anchor: { p: 1, quote: "Volunteers who breathed extra oxygen yawned just as much" } },
        { n: 20, type: "mcq", q: "The cooling theory is supported by the finding that people yawn", opts: ["more in winter.", "less when the air is very cold.", "only indoors."], a: 1, trap: "Yawning DROPPED when outside air was colder than the body — less yawning in cold air, the opposite of option A.", anchor: { p: 2, quote: "yawning dropped sharply when the air outside was colder than the body" } },
        { n: 21, type: "mcq", q: "We are most likely to catch a yawn from", opts: ["a stranger.", "a young child.", "a friend."], a: 2, trap: "'We catch yawns from friends far more readily than from strangers' — and young children rarely catch them at all.", anchor: { p: 3, quote: "we catch yawns from friends far more readily than from strangers" } },
        { n: 22, type: "mcq", q: "The writer's final view is that yawning probably", opts: ["has one simple cause.", "helps the brain change state.", "is a sign of illness."], a: 1, trap: "The last paragraph rejects a single cause: yawning is a 'reset button' shifting the brain between states.", anchor: { p: 4, quote: "shifting the brain from one state to another" } },
        { n: 23, type: "ynng", q: "The oxygen explanation is probably wrong.", a: "YES", trap: "The writer says the tests 'largely killed the idea' — the writer's view is that it is wrong.", anchor: { p: 1, quote: "largely killed the idea" } },
        { n: 24, type: "ynng", q: "Yawning is more common in summer than in winter.", a: "YES", trap: "From the cooling studies: yawning dropped when air was colder than the body — so it is more common in warm conditions. This follows from C.", anchor: { p: 2, quote: "yawning dropped sharply when the air outside was colder than the body" } },
        { n: 25, type: "ynng", q: "Scientists have proved that empathy causes contagious yawning.", a: "NOT GIVEN", trap: "The text says contagion 'seems linked' to empathy — a link is suggested, never proved. 'Proved' is stronger than anything the writer claims.", anchor: { p: 3 } },
        { n: 26, type: "ynng", q: "Yawning before a competition shows that athletes are bored.", a: "NO", trap: "Athletes yawn before races, but the writer links it to state change and readiness — boredom is only one of several triggers listed, and the racing example is about preparing, not boredom.", anchor: { p: 4, quote: "bored, anxious or about to compete" } }
      ]
    },
    {
      no: 3, range: [27, 40], title: "The Return of the Seaside Pier",
      paras: [
        { tag: "A", text: "In the nineteenth century, Britain built more than a hundred seaside piers — long iron platforms stretching out to sea, where holidaymakers could walk, breathe the sea air and listen to music. The pier was the palace of the working-class holiday: for a penny or two, anyone could feel, for an hour, like a passenger on a great ship." },
        { tag: "B", text: "The twentieth century was cruel to piers. Storms smashed them, fires gutted their theatres, and two world wars saw many cut in half so that enemy soldiers could not land on them. Worst of all, cheap flights took the holidaymakers away to Spain. By the 1980s dozens of piers had closed, and some towns pulled theirs down entirely, calling them dangerous relics." },
        { tag: "C", text: "The survivors owe their lives to an unlikely alliance: local campaigners and the law. Many piers are now protected buildings, which cannot be demolished without permission. When Hastings Pier burned down in 2010, the town refused to accept its death: after a six-year campaign, it reopened in 2016, deliberately plain — an empty deck that hosts markets, concerts and, one famous summer, a full-size circus." },
        { tag: "D", text: "Money remains the hard question. A pier earns from cafés, rides and events for perhaps five months a year, but the sea attacks its iron legs for twelve. Restoration of a single pier can cost over £10 million, and the money increasingly comes from a mixture of lottery funds, local business and community shares — in Hastings, hundreds of residents own a small piece of their pier." },
        { tag: "E", text: "The newest piers are not being restored but reimagined. In several towns, architects propose piers that generate their own power from the waves below, carry gardens instead of amusement arcades, and stay open all year as places to work and learn, not just to stroll. Whether these designs are ever built, they show how completely the pier's image has changed: from dying relic to a symbol of what a coastal town wants to become." }
      ],
      groups: [
        { range: [27, 30], type: "text", instr: "Complete the sentences below. Choose ONE WORD from the text for each answer." },
        { range: [31, 35], type: "mcq", instr: "Choose the correct answer." },
        { range: [36, 40], type: "short", instr: "Answer the questions below. Choose ONE WORD AND/OR A NUMBER from the text for each answer." }
      ],
      questions: [
        { n: 27, type: "text", q: "Piers were built so that holidaymakers could walk out to ______.", a: ["sea"], trap: "Paragraph A: platforms 'stretching out to sea'. The gap takes the place word — sea.", anchor: { p: 0, quote: "stretching out to sea" } },
        { n: 28, type: "text", q: "During the wars, many piers were cut so that enemy ______ could not land on them.", a: ["soldiers"], trap: "Enemy soldiers — the war sentence in B. 'Sailors' is the tempting sea-word, but the text says soldiers.", anchor: { p: 1, quote: "enemy soldiers could not land on them" } },
        { n: 29, type: "text", q: "Hastings Pier was destroyed by ______ in 2010.", a: ["fire"], trap: "It 'burned down' — the word is fire. Storms damaged OTHER piers; Hastings was fire.", anchor: { p: 2, quote: "When Hastings Pier burned down in 2010" } },
        { n: 30, type: "text", q: "The reopened Hastings Pier is deliberately ______, hosting markets and concerts.", a: ["plain"], trap: "'Deliberately plain — an empty deck'. The adjective is plain.", anchor: { p: 2, quote: "deliberately plain" } },
        { n: 31, type: "mcq", q: "In the nineteenth century, a pier visit was popular because it was", opts: ["free for workers.", "cheap and felt grand.", "recommended by doctors."], a: 1, trap: "It cost 'a penny or two' (not free) and made anyone feel like a ship's passenger — cheap and grand.", anchor: { p: 0, quote: "for a penny or two, anyone could feel" } },
        { n: 32, type: "mcq", q: "The biggest single blow to piers in the twentieth century was", opts: ["storm damage.", "wartime cutting.", "cheap air travel."], a: 2, trap: "The text lists storms and wars, then says 'Worst of all, cheap flights...' — the writer's own ranking makes air travel the biggest blow.", anchor: { p: 1, quote: "Worst of all, cheap flights took the holidaymakers away" } },
        { n: 33, type: "mcq", q: "Protected-building status helps piers because it", opts: ["provides restoration money.", "prevents demolition without permission.", "attracts more visitors."], a: 1, trap: "Protection blocks demolition; money comes from lottery funds and shares — a different paragraph. Keep each fact with its own mechanism.", anchor: { p: 2, quote: "cannot be demolished without permission" } },
        { n: 34, type: "mcq", q: "A pier's finances are difficult because income is seasonal but", opts: ["staff must be paid all year.", "the sea damages it all year.", "rent is charged monthly."], a: 1, trap: "'Earns for five months, but the sea attacks its legs for twelve' — the mismatch is earning vs damage, not staff or rent.", anchor: { p: 3, quote: "the sea attacks its iron legs for twelve" } },
        { n: 35, type: "mcq", q: "The proposed new piers would produce power from", opts: ["the sun.", "the wind.", "the waves."], a: 2, trap: "'Generate their own power from the waves below.' Sun and wind are the usual guesses — the text says waves.", anchor: { p: 4, quote: "generate their own power from the waves below" } },
        { n: 36, type: "short", q: "How many piers did Britain build in the nineteenth century? (Write 'more than' plus the number as in the text.)", a: ["more than a hundred", "more than 100", "a hundred"], trap: "'More than a hundred' — the qualifier matters; exactly a hundred is not what the text says.", anchor: { p: 0, quote: "more than a hundred seaside piers" } },
        { n: 37, type: "short", q: "In which year did Hastings Pier reopen?", a: ["2016"], trap: "Burned 2010, six-year campaign, reopened 2016. The fire year is the distractor.", anchor: { p: 2, quote: "it reopened in 2016" } },
        { n: 38, type: "short", q: "For how many months a year can a pier earn money from events?", a: ["five", "5", "five months"], trap: "'For perhaps five months a year' — twelve is the damage figure, five is the earning figure.", anchor: { p: 3, quote: "for perhaps five months a year" } },
        { n: 39, type: "short", q: "Restoring one pier can cost over how many pounds?", a: ["£10 million", "10 million", "£10m", "ten million"], trap: "'Over £10 million' — the only cost figure in the text.", anchor: { p: 3, quote: "can cost over £10 million" } },
        { n: 40, type: "short", q: "In Hastings, who owns small shares in the pier? (One word.)", a: ["residents"], trap: "'Hundreds of residents own a small piece of their pier.' The owners are residents.", anchor: { p: 3, quote: "hundreds of residents own a small piece of their pier" } }
      ]
    }
  ]
};

/* ================= LISTENING TEST 3 (original, Book 22 Test 1) ================= */
const LISTENING_3 = {
  id: "listening-3",
  title: "Listening Test 1",
  sections: [
    {
      no: 1, range: [1, 10], title: "Renting a flat",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the rental form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "City Lets — Rental Application" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "Emma is looking for a flat because she", opts: ["has a new job in the city.", "is starting university.", "wants to live alone."], a: 0, trap: "University finished last year and she already lives alone in a shared house. The move is for a new job.", anchor: 4 },
        { n: 2, type: "mcq", q: "The flat in Bridge Street costs", opts: ["£650 a month.", "£700 a month.", "£750 a month."], a: 1, trap: "£650 is the smaller flat and £750 includes bills. Bridge Street itself is £700, bills extra.", anchor: 5 },
        { n: 3, type: "mcq", q: "Emma can move in from", opts: ["the 1st of June.", "the 15th of June.", "the 1st of July."], a: 1, trap: "She wants the 1st, the agent first says July, and they settle on the 15th of June when the current tenant leaves early.", anchor: 6 },
        { n: 4, type: "mcq", q: "The flat is", opts: ["unfurnished.", "partly furnished.", "fully furnished."], a: 2, trap: "A washing machine is missing, which sounds 'partly' — but beds, sofas and tables are all included: fully furnished.", anchor: 7 },
        { n: 5, type: "text", label: "Full name:", a: ["emma hartley", "hartley"], trap: "Hartley is spelled H-A-R-T-L-E-Y. The agent first writes 'Hartley' wrong as 'Heartley' — the spelling given aloud is the correct one.", anchor: 8 },
        { n: 6, type: "text", label: "Deposit (£):", a: ["700", "£700"], trap: "The deposit equals one month's rent: £700. The £350 figure is the holding fee, a different payment.", anchor: 9 },
        { n: 7, type: "text", label: "Viewing time on Saturday:", a: ["11.30", "11:30"], trap: "The office opens at 10 and another viewing is at 12.30. Emma's slot is 11.30.", anchor: 10 },
        { n: 8, type: "text", label: "Flat is on the ______ floor.", a: ["third", "3rd"], trap: "The building has five floors and the lift is mentioned; the flat itself is on the third floor.", anchor: 11 },
        { n: 9, type: "text", label: "Parking space number:", a: ["9", "nine"], trap: "Space 6 belongs to the flat below; Emma's space is number 9.", anchor: 12 },
        { n: 10, type: "text", label: "Agent will send the ______ by email today.", a: ["contract"], trap: "Photos and the inventory were already sent. The contract is what he promises to send today.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a woman and a letting agent about renting a flat. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "m", text: "City Lets, good morning." },
        { t: "speech", sp: "f", text: "Hello. I finished university last year, and I am moving to the city for a new job. I live in a shared house now, so I am looking for a flat of my own." },
        { t: "speech", sp: "m", text: "The Bridge Street flat may suit you. The smaller flat is six hundred and fifty pounds a month, Bridge Street is seven hundred — bills are extra — and the large one at seven fifty includes bills." },
        { t: "speech", sp: "f", text: "Bridge Street, please. Can I move in on the first of June?" },
        { t: "speech", sp: "m", text: "The tenant leaves at the end of June, so I first thought the first of July. But she has agreed to leave early — you can move in on the fifteenth of June." },
        { t: "speech", sp: "f", text: "Is it furnished?" },
        { t: "speech", sp: "m", text: "Fully furnished — beds, sofas, tables. There is no washing machine, but everything else is there." },
        { t: "speech", sp: "f", text: "My name is Emma Hartley. H, A, R, T, L, E, Y — not Heartley." },
        { t: "speech", sp: "m", text: "Thank you. The holding fee is three hundred and fifty pounds, and the deposit is one month's rent — seven hundred pounds." },
        { t: "speech", sp: "f", text: "Can I view it on Saturday? The office opens at ten, I think." },
        { t: "speech", sp: "m", text: "We have a viewing at twelve thirty, but I can give you eleven thirty." },
        { t: "speech", sp: "f", text: "Which floor is it on? The building has five floors." },
        { t: "speech", sp: "m", text: "The third floor — and there is a lift. Your parking space is number nine; number six belongs to the flat below." },
        { t: "speech", sp: "f", text: "You already sent the photos and the inventory. What else will you send?" },
        { t: "speech", sp: "m", text: "I will email you the contract today." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about a walking club",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "Which walk is best for each person? Choose A (the river walk), B (the hill walk) or C (the forest walk) next to Questions 16–20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "The club was founded", opts: ["in 1985.", "in 1995.", "in 2005."], a: 1, trap: "The founder was born in 1985 and the club's big anniversary walk was 2005. The club itself began in 1995.", anchor: 4 },
        { n: 12, type: "mcq", q: "Walks take place on", opts: ["Sundays only.", "Saturdays and Sundays.", "every day of the week."], a: 1, trap: "Originally Sundays only — now Saturdays too. 'Every day' describes the office being open, not the walks.", anchor: 5 },
        { n: 13, type: "mcq", q: "New members must first", opts: ["pay the yearly fee.", "complete a short walk.", "buy walking boots."], a: 1, trap: "Boots are recommended and the fee comes later. The rule is: a short trial walk first.", anchor: 6 },
        { n: 14, type: "mcq", q: "The club's longest walk is", opts: ["12 kilometres.", "18 kilometres.", "24 kilometres."], a: 2, trap: "12 is the most popular distance and 18 is the hill walk. The longest, once a year, is 24.", anchor: 7 },
        { n: 15, type: "mcq", q: "Dogs are", opts: ["not allowed.", "allowed on all walks.", "allowed on some walks."], a: 2, trap: "Not all and not none: dogs are welcome on the river and forest walks, but not the hill walk. 'Some' is the careful answer.", anchor: 8 },
        { n: 16, type: "match", q: "A family with a pushchair", opts: ["the river walk", "the hill walk", "the forest walk"], a: 0, trap: "The river path is flat and smooth — the only one suitable for a pushchair.", anchor: 10 },
        { n: 17, type: "match", q: "An experienced climber wanting a challenge", opts: ["the river walk", "the hill walk", "the forest walk"], a: 1, trap: "The hill walk is the steep, challenging one.", anchor: 10 },
        { n: 18, type: "match", q: "A photographer who loves trees", opts: ["the river walk", "the hill walk", "the forest walk"], a: 2, trap: "Trees mean the forest walk — even though the river walk also has some trees at its start, the photography group uses the forest.", anchor: 11 },
        { n: 19, type: "match", q: "Someone who wants to bring a dog", opts: ["the river walk", "the hill walk", "the forest walk"], a: 0, trap: "Dogs are allowed on river and forest — but the speaker recommends the river walk for dogs because of the open space. Listen for the recommendation, not just permission.", anchor: 11 },
        { n: 20, type: "match", q: "A beginner who wants shade on a hot day", opts: ["the river walk", "the hill walk", "the forest walk"], a: 2, trap: "Shade means trees — the forest walk. The river walk is sunny and open.", anchor: 12 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about a walking club. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "m", text: "Welcome to the Valley Walking Club. Our founder was born in 1985, and he started this club in 1995. Our big anniversary walk in 2005 is still famous." },
        { t: "speech", sp: "m", text: "We used to walk on Sundays only, but now walks take place on Saturdays and Sundays. Our office is open every day." },
        { t: "speech", sp: "m", text: "New members: walking boots are recommended, and the yearly fee comes later. The one rule is that everyone first completes a short trial walk with us." },
        { t: "speech", sp: "m", text: "Our most popular walk is twelve kilometres, the hill walk is eighteen, and once a year we do our longest — twenty-four kilometres." },
        { t: "speech", sp: "m", text: "Dogs are welcome on some walks — the river walk and the forest walk — but not on the hill walk, where the path is narrow." },
        { t: "instruct", text: "Now, our three regular walks." },
        { t: "speech", sp: "m", text: "The river walk is flat and smooth — perfect for families with pushchairs, and we recommend it for dogs because of the open space. The hill walk is steep and challenging, for experienced walkers." },
        { t: "speech", sp: "m", text: "The forest walk is shaded and cool on hot days, and our photography group loves its trees. Beginners enjoy it too." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Discussing a dissertation topic",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Which source does each comment describe? Choose A (the journal article), B (the government report) or C (the interviews) next to Questions 26–30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "Nadia's dissertation is about", opts: ["school meals.", "food waste in homes.", "restaurant kitchens."], a: 1, trap: "School meals was her essay last term; restaurants are her part-time job. The dissertation is food waste in homes.", anchor: 4 },
        { n: 22, type: "mcq", q: "Her supervisor advised her to", opts: ["study one city only.", "compare three countries.", "interview chefs."], a: 0, trap: "Comparing countries was Nadia's own first plan — the supervisor said narrow it to one city. Advice vs the student's own idea.", anchor: 5 },
        { n: 23, type: "mcq", q: "The dissertation deadline is", opts: ["the end of March.", "the end of April.", "the end of May."], a: 1, trap: "The first draft is due end of March and the presentation is in May. The dissertation itself: end of April.", anchor: 6 },
        { n: 24, type: "mcq", q: "Nadia will collect her main data by", opts: ["questionnaire.", "observation.", "experiments."], a: 0, trap: "Observation was rejected as too slow and experiments are for the science students. She will use a questionnaire.", anchor: 7 },
        { n: 25, type: "mcq", q: "She is most worried about", opts: ["the word limit.", "finding enough families.", "the statistics software."], a: 1, trap: "She is confident about words and software. Her worry is finding enough families to take part.", anchor: 8 },
        { n: 26, type: "match", q: "It is very recent.", opts: ["the journal article", "the government report", "the interviews"], a: 0, trap: "The journal article came out last month. The report is five years old — old vs new sources.", anchor: 10 },
        { n: 27, type: "match", q: "It is very long.", opts: ["the journal article", "the government report", "the interviews"], a: 1, trap: "The government report is 300 pages — the long one.", anchor: 10 },
        { n: 28, type: "match", q: "It gives people's real opinions.", opts: ["the journal article", "the government report", "the interviews"], a: 2, trap: "Real opinions come from the interviews she did herself.", anchor: 11 },
        { n: 29, type: "match", q: "It disagrees with her argument.", opts: ["the journal article", "the government report", "the interviews"], a: 0, trap: "The journal article argues the opposite — she must answer it in her discussion chapter.", anchor: 11 },
        { n: 30, type: "match", q: "It is free to access.", opts: ["the journal article", "the government report", "the interviews"], a: 1, trap: "The government report is free online. The journal needs a subscription — free vs paid sources.", anchor: 12 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear a student, Nadia, talking to a tutor about her dissertation. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "f2", text: "My dissertation is about food waste in homes. My essay last term was on school meals, and I work in a restaurant kitchen, but the dissertation is about families at home." },
        { t: "speech", sp: "f", text: "Good topic. You wanted to compare three countries, but my advice is to narrow it — study one city only." },
        { t: "speech", sp: "f2", text: "Agreed. My first draft is due at the end of March, and the presentation is in May." },
        { t: "speech", sp: "f", text: "And the dissertation itself is due at the end of April. How will you collect data?" },
        { t: "speech", sp: "f2", text: "Observation would take too long, and experiments are not suitable. I will use a questionnaire." },
        { t: "speech", sp: "f", text: "And what worries you most — the word limit? The statistics software?" },
        { t: "speech", sp: "f2", text: "Neither, really. I am worried about finding enough families to take part." },
        { t: "speech", sp: "f", text: "Let us look at your sources." },
        { t: "speech", sp: "f2", text: "The journal article came out last month, so it is very recent — but it argues the opposite of my position, so I must answer it. The government report is five years old and very long — three hundred pages — but it is free to access online, unlike the journal, which needs a subscription. And my interviews give me people's real opinions." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: The science of sleep",
      groups: [
        { range: [31, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "The Science of Sleep — Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "Sleep is controlled by a ______ clock inside the brain.", a: ["biological", "internal", "body"], trap: "The lecture's term is 'biological clock'. 'Alarm' is the joke the lecturer makes — the notes want the science word.", anchor: 4 },
        { n: 32, type: "text", label: "During deep sleep, the brain moves memories into long-term ______.", a: ["storage"], trap: "Memories move into long-term storage. 'Dreams' happen in a different stage — the note's verb 'moves into' points to storage.", anchor: 5 },
        { n: 33, type: "text", label: "Dreams mostly happen during ______ sleep.", a: ["rem", "rapid eye movement"], trap: "REM sleep is when dreams happen. Deep sleep is the stage BEFORE this point in the lecture — order matters.", anchor: 6 },
        { n: 34, type: "text", label: "Teenagers naturally fall asleep later because of a hormone called ______.", a: ["melatonin"], trap: "Melatonin is released later in teenagers. Caffeine is mentioned as a problem, not a hormone the body makes for sleep timing.", anchor: 7 },
        { n: 35, type: "text", label: "Light from ______ can delay sleep by an hour.", a: ["screens", "phones", "tablets"], trap: "Screens delay sleep. Lamps are mentioned as weak by comparison — the strong effect is from screens.", anchor: 8 },
        { n: 36, type: "text", label: "A short afternoon nap should last no more than ______ minutes.", a: ["20", "twenty"], trap: "Twenty minutes is the recommended maximum. Ninety minutes is a full cycle — the trap number for a different claim.", anchor: 9 },
        { n: 37, type: "text", label: "People who work at night have a higher risk of ______ problems.", a: ["health", "heart"], trap: "The lecture says 'health problems' generally, then gives heart disease as one example. The note copies the lecture's first phrase: health problems.", anchor: 10 },
        { n: 38, type: "text", label: "Exercise helps sleep, but not within ______ hours of bedtime.", a: ["three", "3"], trap: "Three hours is the gap advised. One hour is about caffeine — numbers belong to different rules.", anchor: 11 },
        { n: 39, type: "text", label: "The bedroom should be cool, dark and ______.", a: ["quiet"], trap: "The classic trio: cool, dark and quiet. All three are in one sentence — the gap is the third word.", anchor: 12 },
        { n: 40, type: "text", label: "The lecturer calls sleep the cheapest form of ______.", a: ["medicine"], trap: "The closing line: sleep is 'the cheapest form of medicine'. 'Therapy' is close in meaning but not the word used.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about the science of sleep. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "Sleep is controlled by a biological clock inside the brain — not an alarm clock, whatever students may wish." },
        { t: "speech", sp: "m", text: "During deep sleep, the brain does its filing: it moves the day's memories into long-term storage." },
        { t: "speech", sp: "m", text: "Later in the night comes REM sleep — rapid eye movement — and this is when most dreams happen." },
        { t: "speech", sp: "m", text: "Teenagers are not lazy: their bodies release the hormone melatonin later in the evening, so they naturally fall asleep later." },
        { t: "speech", sp: "m", text: "Ordinary lamps have a weak effect, but light from screens — phones and tablets — can delay sleep by a full hour." },
        { t: "speech", sp: "m", text: "A full sleep cycle lasts ninety minutes, but a short afternoon nap should last no more than twenty minutes, or you wake feeling worse." },
        { t: "speech", sp: "m", text: "People who work at night have a higher risk of health problems — heart disease is one example among several." },
        { t: "speech", sp: "m", text: "Caffeine within one hour of bed is a mistake, of course. Exercise helps sleep greatly — but not within three hours of bedtime." },
        { t: "speech", sp: "m", text: "Keep the bedroom cool, dark and quiet." },
        { t: "speech", sp: "m", text: "I end with this: sleep is the cheapest form of medicine we have. Thank you." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

/* ================= IDP-STYLE LISTENING 1 (original) ================= */
const LISTENING_IDP_1 = {
  id: "listening-idp-1",
  title: "Listening Test 1",
  sections: [
    {
      no: 1, range: [1, 10], title: "Joining a gym",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the membership details below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "FitLife Gym — New Member Form" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "Jack wants to join the gym mainly to", opts: ["train for a marathon.", "recover from an injury.", "get fit for his wedding."], a: 1, trap: "The marathon is his brother's goal and the wedding is next year. Jack is recovering from a knee injury — his own reason.", anchor: 4 },
        { n: 2, type: "mcq", q: "The gym opens at", opts: ["5 a.m.", "6 a.m.", "7 a.m."], a: 1, trap: "The pool opens at 7 and the café at 5 was the OLD time. The gym itself opens at 6.", anchor: 5 },
        { n: 3, type: "mcq", q: "A standard membership costs", opts: ["£25 a month.", "£30 a month.", "£40 a month."], a: 1, trap: "£25 is the student rate and £40 is premium. Standard is £30.", anchor: 6 },
        { n: 4, type: "mcq", q: "Jack's first session will be", opts: ["a fitness test.", "a swimming lesson.", "a yoga class."], a: 0, trap: "Yoga is what he wants later; every new member starts with a fitness test.", anchor: 7 },
        { n: 5, type: "text", label: "Full name:", a: ["jack moriarty", "moriarty"], trap: "Moriarty is spelled M-O-R-I-A-R-T-Y — listen to the spelling, not your guess.", anchor: 8 },
        { n: 6, type: "text", label: "Membership starts on:", a: ["monday"], trap: "He joins on Friday but the membership starts on Monday — joining day vs start day.", anchor: 9 },
        { n: 7, type: "text", label: "Locker key deposit (£):", a: ["10", "£10"], trap: "The towel hire is £2 and the guest pass £15. The locker key deposit is £10.", anchor: 10 },
        { n: 8, type: "text", label: "Fitness test at ______ p.m.", a: ["4.30", "4:30"], trap: "Tests run at 3.30 and 5.30 too; Jack books 4.30 because of work.", anchor: 11 },
        { n: 9, type: "text", label: "Bring a ______ and a water bottle.", a: ["towel"], trap: "Water bottle and towel are the two things to bring; trainers are worn, not brought separately in the list.", anchor: 12 },
        { n: 10, type: "text", label: "Car park code:", a: ["4821"], trap: "The code is 4821. The membership number 4281 is said just before — two similar numbers, a classic trap.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a man and a gym receptionist. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "f", text: "FitLife Gym, how can I help?" },
        { t: "speech", sp: "m", text: "I would like to join. My brother is training for a marathon, but I am recovering from a knee injury, so I need gentle exercise. My wedding is next year, but that is not the reason." },
        { t: "speech", sp: "f", text: "We can help with that. The café opens at five — that was the old time, it is six now, like the gym. The gym opens at six in the morning; the pool opens later, at seven." },
        { t: "speech", sp: "m", text: "What are the prices?" },
        { t: "speech", sp: "f", text: "Students pay twenty-five pounds a month, premium is forty, and standard membership is thirty pounds a month." },
        { t: "speech", sp: "m", text: "Standard, please. I would love to try yoga." },
        { t: "speech", sp: "f", text: "Yoga can come later — every new member starts with a fitness test. Your name, please?" },
        { t: "speech", sp: "m", text: "Jack Moriarty. M, O, R, I, A, R, T, Y." },
        { t: "speech", sp: "f", text: "You are joining today, Friday, and your membership starts on Monday. Towel hire is two pounds, a guest pass is fifteen, and the locker key deposit is ten pounds." },
        { t: "speech", sp: "m", text: "When is my fitness test? I work until four." },
        { t: "speech", sp: "f", text: "Tests are at three thirty, four thirty and five thirty. Let us book four thirty." },
        { t: "speech", sp: "m", text: "What should I bring?" },
        { t: "speech", sp: "f", text: "A towel and a water bottle. And for the car park: your membership number is 4281, but the car park code is different — 4821." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about a food festival",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "Which stall is in each place? Choose A (by the entrance), B (by the stage) or C (by the river) next to Questions 16–20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "The festival lasts", opts: ["one day.", "two days.", "three days."], a: 2, trap: "It began as a one-day event and the market runs two days. The festival itself is now three days.", anchor: 4 },
        { n: 12, type: "mcq", q: "Entry to the festival is", opts: ["free.", "£3.", "£5."], a: 0, trap: "Parking is £3 and the programme is £5 — but entry itself is free.", anchor: 5 },
        { n: 13, type: "mcq", q: "The cooking competition is judged by", opts: ["local chefs.", "the mayor.", "festival visitors."], a: 0, trap: "The mayor opens the festival and visitors vote for a different prize. The cooking competition is judged by local chefs.", anchor: 6 },
        { n: 14, type: "mcq", q: "The children's area closes at", opts: ["4 p.m.", "5 p.m.", "6 p.m."], a: 1, trap: "The festival closes at 6 and the last bus is at 4. The children's area closes at 5.", anchor: 7 },
        { n: 15, type: "mcq", q: "Visitors should note that the stalls", opts: ["take cards only.", "take cash only.", "take both cash and cards."], a: 1, trap: "Surprising but stated: the stalls take cash only — the card machine belongs to the ticket office story from last year.", anchor: 8 },
        { n: 16, type: "match", q: "The bread stall", opts: ["by the entrance", "by the stage", "by the river"], a: 0, trap: "Bread is by the entrance, so visitors can buy it on their way in — and out.", anchor: 10 },
        { n: 17, type: "match", q: "The ice-cream stall", opts: ["by the entrance", "by the stage", "by the river"], a: 2, trap: "Ice cream is by the river, near the picnic tables — not by the stage, where the noise is.", anchor: 10 },
        { n: 18, type: "match", q: "The cheese stall", opts: ["by the entrance", "by the stage", "by the river"], a: 1, trap: "Cheese is by the stage this year; it was by the river last year. Year-to-year changes are classic traps.", anchor: 11 },
        { n: 19, type: "match", q: "The fruit stall", opts: ["by the entrance", "by the stage", "by the river"], a: 0, trap: "Fruit is also by the entrance, next to the bread stall.", anchor: 11 },
        { n: 20, type: "match", q: "The coffee stall", opts: ["by the entrance", "by the stage", "by the river"], a: 1, trap: "Coffee is by the stage, for the music crowds in the evening.", anchor: 12 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about a food festival. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "f", text: "Welcome to the Riverside Food Festival. We began as a one-day event; the farmers' market still runs for two days, but the festival itself now lasts three days." },
        { t: "speech", sp: "f", text: "Entry is completely free. Parking costs three pounds, and the printed programme is five pounds." },
        { t: "speech", sp: "f", text: "The mayor will open the festival, and visitors can vote for the best-decorated stall. But the cooking competition is judged by local chefs." },
        { t: "speech", sp: "f", text: "The last bus leaves at four, the children's area closes at five, and the festival closes at six." },
        { t: "speech", sp: "f", text: "One important note: our stalls take cash only this year, so please bring coins and notes." },
        { t: "instruct", text: "Now, where to find the stalls." },
        { t: "speech", sp: "f", text: "By the entrance you will find the bread stall and the fruit stall side by side. Down by the river, near the picnic tables, is the ice-cream stall." },
        { t: "speech", sp: "f", text: "The cheese stall has moved — it was by the river last year, but this year it is by the stage, together with the coffee stall, which serves the evening music crowds." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Students plan a charity run",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who is responsible for each job? Choose A (Sam), B (Ruth) or C (their teacher) next to Questions 26–30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "The run will raise money for", opts: ["the school library.", "a children's hospital.", "an animal shelter."], a: 1, trap: "Last year was the animal shelter and the library is next year's plan. This year: a children's hospital.", anchor: 4 },
        { n: 22, type: "mcq", q: "The run is", opts: ["3 kilometres.", "5 kilometres.", "10 kilometres."], a: 1, trap: "The teachers' race is 3k and the city marathon is 10k. The charity run is 5 kilometres.", anchor: 5 },
        { n: 23, type: "mcq", q: "Each runner must raise at least", opts: ["£20.", "£30.", "£50."], a: 0, trap: "£50 is the team target per class and £30 was last year's amount. This year the minimum is £20.", anchor: 6 },
        { n: 24, type: "mcq", q: "The run takes place in", opts: ["the school field.", "the city park.", "the sports stadium."], a: 1, trap: "Training is on the school field and the finish-line photo is at the stadium gates. The run itself is in the city park.", anchor: 7 },
        { n: 25, type: "mcq", q: "If it rains, the run will", opts: ["be cancelled.", "move indoors.", "still go ahead."], a: 2, trap: "Only lightning cancels. Rain means the run still goes ahead — bring a jacket.", anchor: 8 },
        { n: 26, type: "match", q: "Designing the poster", opts: ["Sam", "Ruth", "their teacher"], a: 1, trap: "Ruth designs the poster — she is the artist. Sam only prints it.", anchor: 10 },
        { n: 27, type: "match", q: "Collecting the money", opts: ["Sam", "Ruth", "their teacher"], a: 2, trap: "Money is handled by the teacher, for safety. The students only record the amounts.", anchor: 10 },
        { n: 28, type: "match", q: "Booking the park", opts: ["Sam", "Ruth", "their teacher"], a: 0, trap: "Sam books the park because his father works at the council office.", anchor: 11 },
        { n: 29, type: "match", q: "Buying the drinks", opts: ["Sam", "Ruth", "their teacher"], a: 0, trap: "Sam buys drinks with the class fund; Ruth brings cups from home — cups vs drinks.", anchor: 11 },
        { n: 30, type: "match", q: "Taking photographs", opts: ["Sam", "Ruth", "their teacher"], a: 1, trap: "Ruth takes the photographs — she has the good camera. Her second job in the list.", anchor: 12 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two students, Sam and Ruth, planning a charity run. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "m2", text: "Our charity run this year is for a children's hospital. Last year we ran for the animal shelter, and the library is next year's plan." },
        { t: "speech", sp: "f2", text: "And it is five kilometres — not the teachers' three-kilometre race, and not the ten-kilometre city marathon." },
        { t: "speech", sp: "m2", text: "Each class has a team target of fifty pounds, but each runner must raise at least twenty pounds. Last year it was thirty." },
        { t: "speech", sp: "f2", text: "We train on the school field, and the finish photos are at the stadium gates — but the run itself is in the city park." },
        { t: "speech", sp: "m2", text: "And if it rains? Only lightning cancels the run. Rain means we still go ahead — bring a jacket." },
        { t: "speech", sp: "f2", text: "Jobs, then. I will design the poster — Sam, you can print it. Our teacher will collect the money, for safety; we only record the amounts." },
        { t: "speech", sp: "m2", text: "I will book the park — my father works at the council office. And I will buy the drinks with the class fund." },
        { t: "speech", sp: "f2", text: "I will bring the cups from home, and I will take the photographs — I have the good camera." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: Volcanoes",
      groups: [
        { range: [31, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "Volcanoes — Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "Most volcanoes are found around the edge of the ______ Ocean.", a: ["pacific"], trap: "The 'Ring of Fire' circles the Pacific Ocean. The Atlantic has famous islands, but the ring belongs to the Pacific.", anchor: 4 },
        { n: 32, type: "text", label: "Liquid rock below the surface is called ______.", a: ["magma"], trap: "Below ground it is magma; above ground it becomes lava. The note says 'below the surface' — that one word decides it.", anchor: 5 },
        { n: 33, type: "text", label: "When magma reaches the surface, it is called ______.", a: ["lava"], trap: "The mirror of Question 32: on the surface, the name changes to lava.", anchor: 5 },
        { n: 34, type: "text", label: "The largest volcano on Earth is Mauna Loa in ______.", a: ["hawaii"], trap: "Mauna Loa is in Hawaii. Iceland is the lecture's other famous volcanic place — match the volcano to its home.", anchor: 6 },
        { n: 35, type: "text", label: "Volcanic ash can make soil very ______ for farming.", a: ["rich", "fertile", "good"], trap: "Ash makes soil rich — that is why people farm near volcanoes despite the danger.", anchor: 7 },
        { n: 36, type: "text", label: "Scientists measure tiny movements in the ______ to predict eruptions.", a: ["ground"], trap: "They measure the ground swelling and moving. Gas is also measured, but the note's word 'movements' points to the ground.", anchor: 8 },
        { n: 37, type: "text", label: "The eruption of Mount St Helens happened in ______.", a: ["1980"], trap: "1980 is St Helens; 2010 is the Icelandic eruption that stopped flights. Two eruptions, two dates.", anchor: 9 },
        { n: 38, type: "text", label: "The Icelandic ash cloud stopped ______ across Europe.", a: ["flights", "planes", "air travel"], trap: "The ash stopped flights. Trains and ferries carried MORE people because of it — the opposite effect.", anchor: 10 },
        { n: 39, type: "text", label: "Some homes in Iceland are heated by volcanic ______.", a: ["energy", "heat", "steam"], trap: "Geothermal energy heats the homes. The lecture's phrase is 'volcanic energy' in the notes' wording — listen for 'heat their homes with energy from below the ground'.", anchor: 11 },
        { n: 40, type: "text", label: "The lecturer calls volcanoes 'dangerous ______'.", a: ["neighbours"], trap: "The closing metaphor: volcanoes are 'dangerous neighbours' — people live beside them because of the benefits.", anchor: 12 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about volcanoes. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "Most of the world's volcanoes are found around the edge of the Pacific Ocean — the famous Ring of Fire." },
        { t: "speech", sp: "m", text: "Deep below a volcano is liquid rock. While it is below the surface, we call it magma. The moment it reaches the surface, its name changes: it becomes lava." },
        { t: "speech", sp: "m", text: "The largest volcano on Earth is Mauna Loa, in Hawaii. Iceland, our other example today, has smaller but very active volcanoes." },
        { t: "speech", sp: "m", text: "Why do people live near volcanoes? Because volcanic ash, over time, makes soil very rich for farming." },
        { t: "speech", sp: "m", text: "To predict eruptions, scientists measure gases, and they measure tiny movements in the ground as it swells." },
        { t: "speech", sp: "m", text: "The eruption of Mount St Helens, in America, happened in 1980." },
        { t: "speech", sp: "m", text: "Thirty years later, in 2010, an eruption in Iceland sent ash across Europe and stopped flights for days — trains and ferries had never been busier." },
        { t: "speech", sp: "m", text: "In Iceland, many homes are heated with energy from below the ground — volcanic energy, clean and cheap." },
        { t: "speech", sp: "m", text: "So we live beside volcanoes, farm beside them, and take their energy — they are, in the end, our dangerous neighbours." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

/* ================= LISTENING TEST 4 (original, Book 22 Test 2) ================= */
const LISTENING_4 = {
  id: "listening-4",
  title: "Listening Test 2",
  sections: [
    {
      no: 1, range: [1, 10], title: "Booking a children's party",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the party booking below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "FunZone — Party Booking" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "The party is for a child who is turning", opts: ["six.", "seven.", "eight."], a: 1, trap: "Her son is six now and her daughter is eight. The birthday child is turning seven.", anchor: 4 },
        { n: 2, type: "mcq", q: "The mother chooses the party package with", opts: ["food only.", "food and games.", "food, games and a cake."], a: 1, trap: "She will bake the cake herself, so the full package is refused. Food and games is the middle package she takes.", anchor: 5 },
        { n: 3, type: "mcq", q: "The party will be on", opts: ["Saturday morning.", "Saturday afternoon.", "Sunday afternoon."], a: 1, trap: "Saturday morning is booked by another family and Sunday the centre is closed. Saturday afternoon it is.", anchor: 6 },
        { n: 4, type: "mcq", q: "The party room holds a maximum of", opts: ["15 children.", "20 children.", "25 children."], a: 1, trap: "The small room holds 15 and the hall 25. She books the party room: 20.", anchor: 7 },
        { n: 5, type: "text", label: "Mother's surname:", a: ["delacroix"], trap: "Delacroix is spelled D-E-L-A-C-R-O-I-X. French names are always spelled out — copy it exactly.", anchor: 8 },
        { n: 6, type: "text", label: "Number of children invited:", a: ["18", "eighteen"], trap: "Twenty are in the class, but two are away on holiday — 18 are invited.", anchor: 9 },
        { n: 7, type: "text", label: "Party starts at ______ p.m.", a: ["2.30", "2:30"], trap: "The room is free from 2, the games begin at 3, but the party itself starts at 2.30.", anchor: 10 },
        { n: 8, type: "text", label: "Total cost (£):", a: ["160", "£160"], trap: "£190 is the price with the cake; without the cake her package is £160.", anchor: 11 },
        { n: 9, type: "text", label: "Theme of the party:", a: ["pirates", "pirate"], trap: "Dinosaurs was last year's theme and space is her son's idea for next year. This year: pirates.", anchor: 12 },
        { n: 10, type: "text", label: "Bring your own ______ for the music.", a: ["phone", "mobile phone", "mobile"], trap: "The centre provides speakers; she must bring her own phone for the music. Speakers vs the device that plays — listen carefully.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a mother and a party centre assistant. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "m", text: "FunZone party centre, can I help you?" },
        { t: "speech", sp: "f", text: "I would like to book a party for my daughter. My son is six, my older daughter is eight, and this one is turning seven." },
        { t: "speech", sp: "m", text: "We have three packages: food only; food and games; or everything including a cake." },
        { t: "speech", sp: "f", text: "I will bake the cake myself, so food and games, please." },
        { t: "speech", sp: "m", text: "Saturday morning is taken by another family, and we are closed on Sundays. Saturday afternoon is free." },
        { t: "speech", sp: "f", text: "Saturday afternoon, then. How many children fit in the party room?" },
        { t: "speech", sp: "m", text: "The small room holds fifteen and the hall twenty-five. The party room holds a maximum of twenty." },
        { t: "speech", sp: "f", text: "My surname is Delacroix — D, E, L, A, C, R, O, I, X." },
        { t: "speech", sp: "m", text: "And how many children are invited? Twenty in her class, I think you said." },
        { t: "speech", sp: "f", text: "Twenty in the class, but two are away on holiday, so eighteen are invited." },
        { t: "speech", sp: "m", text: "The room is free from two o'clock, and the games begin at three. The party starts at two thirty." },
        { t: "speech", sp: "f", text: "And the cost?" },
        { t: "speech", sp: "m", text: "With a cake it would be one hundred and ninety pounds. Without the cake, your package is one hundred and sixty pounds." },
        { t: "speech", sp: "f", text: "Last year we did dinosaurs, and my son wants space next year. This year the theme is pirates." },
        { t: "speech", sp: "m", text: "Lovely. We provide the speakers — just bring your own phone for the music." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about a night market",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "Which area is best for each thing? Choose A (the food street), B (the craft square) or C (the music garden) next to Questions 16–20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "The night market is held", opts: ["every Friday.", "on the first Friday of each month.", "every weekend."], a: 1, trap: "The farmers' market is every Friday; the night market is monthly — the first Friday of each month.", anchor: 4 },
        { n: 12, type: "mcq", q: "The market opens at", opts: ["5 p.m.", "6 p.m.", "7 p.m."], a: 1, trap: "Stalls set up from 5 and the music starts at 7. The market opens at 6.", anchor: 5 },
        { n: 13, type: "mcq", q: "The best way to reach the market is by", opts: ["car.", "bus.", "train."], a: 1, trap: "Parking is described as 'a nightmare' and the station is a long walk. The free shuttle bus is the recommendation.", anchor: 6 },
        { n: 14, type: "mcq", q: "This month's special theme is", opts: ["chocolate.", "cheese.", "spices."], a: 2, trap: "Chocolate was last month and cheese is next month. This month: spices.", anchor: 7 },
        { n: 15, type: "mcq", q: "Children under 12", opts: ["pay half price.", "enter free with an adult.", "cannot enter after 9 p.m."], a: 1, trap: "Entry is free for everyone anyway — the point is children must be WITH an adult. The 'after 9' rule applies to the music garden only.", anchor: 8 },
        { n: 16, type: "match", q: "Hot meals", opts: ["the food street", "the craft square", "the music garden"], a: 0, trap: "Hot meals are the food street's whole purpose.", anchor: 10 },
        { n: 17, type: "match", q: "Handmade jewellery", opts: ["the food street", "the craft square", "the music garden"], a: 1, trap: "Jewellery is a craft — the craft square.", anchor: 10 },
        { n: 18, type: "match", q: "Listening to live bands", opts: ["the food street", "the craft square", "the music garden"], a: 2, trap: "Bands play in the music garden — the name gives it away if you listen to the end.", anchor: 11 },
        { n: 19, type: "match", q: "Buying a birthday present", opts: ["the food street", "the craft square", "the music garden"], a: 1, trap: "Presents come from the craft square's handmade goods — the speaker's own example.", anchor: 11 },
        { n: 20, type: "match", q: "Sweet desserts", opts: ["the food street", "the craft square", "the music garden"], a: 0, trap: "Desserts are food — the food street has a whole row of dessert stalls at its end.", anchor: 12 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about a night market. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "f", text: "Welcome to the Old Town Night Market. The farmers' market is here every Friday, but the night market is special — it is held on the first Friday of each month." },
        { t: "speech", sp: "f", text: "Stalls set up from five o'clock, the market opens at six, and the live music begins at seven." },
        { t: "speech", sp: "f", text: "Please do not drive here — parking is a nightmare, and the station is a long walk away. Take the free shuttle bus from the town centre." },
        { t: "speech", sp: "f", text: "Last month our theme was chocolate, next month it will be cheese, and this month our special theme is spices, from all over the world." },
        { t: "speech", sp: "f", text: "Entry is free for everyone. Children under twelve must be with an adult, and after nine in the evening the music garden is adults only." },
        { t: "instruct", text: "The market has three areas." },
        { t: "speech", sp: "f", text: "The food street is for hot meals, with a whole row of dessert stalls at its end. The craft square sells handmade goods — jewellery, pots, pictures — perfect for birthday presents." },
        { t: "speech", sp: "f", text: "And the music garden is where our live bands play all evening." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Planning a podcast",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who suggests each idea? Choose A (Omar), B (Lena) or C (their producer) next to Questions 26–30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "Their podcast is about", opts: ["true crime.", "local history.", "comedy films."], a: 1, trap: "True crime is the podcast they both listen to; comedy is Omar's old show. Their new podcast is local history.", anchor: 4 },
        { n: 22, type: "mcq", q: "Each episode will be", opts: ["20 minutes.", "30 minutes.", "45 minutes."], a: 1, trap: "Omar wanted 45 and Lena 20; they compromise on 30. Compromise answers need the FINAL agreement.", anchor: 5 },
        { n: 23, type: "mcq", q: "Episodes will come out", opts: ["every Monday.", "every two weeks.", "once a month."], a: 1, trap: "Weekly was impossible with their jobs and monthly too slow for listeners. Every two weeks is the decision.", anchor: 6 },
        { n: 24, type: "mcq", q: "They will record in", opts: ["a professional studio.", "Lena's kitchen.", "the local library."], a: 2, trap: "The studio is too expensive and the kitchen too noisy. The library has a free recording room.", anchor: 7 },
        { n: 25, type: "mcq", q: "The first episode will feature", opts: ["the old castle.", "the railway station.", "the market square."], a: 0, trap: "The station and square are planned for later episodes. The first episode is the castle.", anchor: 8 },
        { n: 26, type: "match", q: "Interviewing listeners", opts: ["Omar", "Lena", "their producer"], a: 1, trap: "Interviewing listeners is Lena's idea — she wants real voices in every episode.", anchor: 10 },
        { n: 27, type: "match", q: "A quiz at the end", opts: ["Omar", "Lena", "their producer"], a: 0, trap: "The closing quiz is Omar's suggestion.", anchor: 10 },
        { n: 28, type: "match", q: "Shorter titles", opts: ["Omar", "Lena", "their producer"], a: 2, trap: "The producer insists on shorter titles — advice from the professional, easy to attribute wrongly to the hosts.", anchor: 11 },
        { n: 29, type: "match", q: "A theme song by a local band", opts: ["Omar", "Lena", "their producer"], a: 0, trap: "Omar knows the band — the theme song is his idea.", anchor: 11 },
        { n: 30, type: "match", q: "Asking the museum for old recordings", opts: ["Omar", "Lena", "their producer"], a: 2, trap: "The museum recordings are the producer's suggestion at the very end.", anchor: 12 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two friends, Omar and Lena, planning a podcast with their producer. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "m2", text: "We both love true-crime podcasts, and my old show was about comedy films — but our new podcast together is about local history." },
        { t: "speech", sp: "f2", text: "Length: you wanted forty-five minutes, Omar, and I wanted twenty. Let us compromise on thirty minutes an episode." },
        { t: "speech", sp: "m2", text: "Agreed. Weekly episodes are impossible with our jobs, and monthly is too slow. Every two weeks, then." },
        { t: "speech", sp: "f2", text: "Where do we record? A professional studio is too expensive, and my kitchen is too noisy." },
        { t: "speech", sp: "f", text: "The local library has a free recording room — many podcasters use it." },
        { t: "speech", sp: "m2", text: "Perfect. Episodes: the railway station and the market square come later. The first episode must be the old castle." },
        { t: "speech", sp: "f2", text: "My idea: interview listeners in every episode — real voices. And Omar, your idea of a quiz at the end is good." },
        { t: "speech", sp: "m2", text: "And I know a local band who can make our theme song." },
        { t: "speech", sp: "f", text: "Two suggestions from me as producer: keep the titles much shorter, and ask the museum for their old recordings — they would be gold for a history podcast." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: The history of maps",
      groups: [
        { range: [31, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "The History of Maps — Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "The oldest maps were drawn on ______ tablets.", a: ["clay"], trap: "Clay tablets came first; stone and skin are later materials in the lecture. First mention wins the 'oldest' note.", anchor: 4 },
        { n: 32, type: "text", label: "Early sailors used maps mainly to find safe ______.", a: ["harbours", "harbors", "ports"], trap: "Sailors needed safe harbours. Treasure is the storybook answer the lecturer jokes about.", anchor: 5 },
        { n: 33, type: "text", label: "Medieval maps often placed ______ at the centre of the world.", a: ["jerusalem"], trap: "Jerusalem was placed at the centre for religious reasons — Rome is the distractor city named just before.", anchor: 6 },
        { n: 34, type: "text", label: "The invention of ______ made maps cheap and common.", a: ["printing"], trap: "Printing made maps cheap. The compass made them more accurate — cheap vs accurate, two different inventions.", anchor: 7 },
        { n: 35, type: "text", label: "Mercator's map was designed to help ______ navigate.", a: ["sailors", "ships"], trap: "Mercator drew for sailors. His map distorts land sizes, which is the next point — do not swap the facts.", anchor: 8 },
        { n: 36, type: "text", label: "On Mercator's map, Greenland appears as large as ______.", a: ["africa"], trap: "Greenland LOOKS as large as Africa but is really much smaller — the lecture's famous distortion example.", anchor: 9 },
        { n: 37, type: "text", label: "In the 1900s, planes allowed maps to be made from ______.", a: ["photographs", "photos"], trap: "Aerial photographs. Satellites come later in the lecture — keep the order right.", anchor: 10 },
        { n: 38, type: "text", label: "Modern maps are updated using ______ in space.", a: ["satellites"], trap: "Satellites update today's maps — the final technology in the sequence.", anchor: 11 },
        { n: 39, type: "text", label: "A digital map can show live ______ conditions.", a: ["traffic"], trap: "Live traffic is the digital advantage named at the end. Weather appears on many maps, but the lecture's word is traffic.", anchor: 12 },
        { n: 40, type: "text", label: "The lecturer says a map is never just a picture — it is an ______.", a: ["argument"], trap: "The closing line: every map is an argument about the world. A memorable final word — listen to the very end.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about the history of maps. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "The oldest maps we have were drawn on clay tablets, thousands of years ago. Later came stone, and later still, animal skin." },
        { t: "speech", sp: "m", text: "Early sailors — whatever the storybooks say about treasure — used maps mainly to find safe harbours." },
        { t: "speech", sp: "m", text: "Medieval maps were drawn for religion, not travel. Rome was important, but the city placed at the centre of the world was Jerusalem." },
        { t: "speech", sp: "m", text: "Two inventions changed maps. The compass made them more accurate — but it was printing that made maps cheap and common." },
        { t: "speech", sp: "m", text: "In 1569 Mercator produced his famous map, designed to help sailors navigate in straight lines." },
        { t: "speech", sp: "m", text: "The price was distortion: on Mercator's map, Greenland appears as large as Africa, though in reality it is many times smaller." },
        { t: "speech", sp: "m", text: "In the twentieth century, aeroplanes allowed maps to be made from photographs taken from the air." },
        { t: "speech", sp: "m", text: "Today, maps are updated continuously using satellites in space." },
        { t: "speech", sp: "m", text: "And a digital map can do what no paper map could: show live traffic conditions, changing minute by minute." },
        { t: "speech", sp: "m", text: "Remember this: a map is never just a picture. Every map is an argument about the world. Thank you." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

/* ================= IDP-STYLE LISTENING 2 (original) ================= */
const LISTENING_IDP_2 = {
  id: "listening-idp-2",
  title: "Listening Test 2",
  sections: [
    {
      no: 1, range: [1, 10], title: "A driving lesson booking",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the booking notes below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "SafeDrive School — Booking Notes" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "Ben wants to learn to drive because", opts: ["his job requires it.", "he is moving to the countryside.", "his friends all drive."], a: 1, trap: "His job is in the city centre and his friends driving is only pressure. The real reason: he is moving to the countryside, where there are no buses.", anchor: 4 },
        { n: 2, type: "mcq", q: "He chooses lessons in", opts: ["a manual car.", "an automatic car.", "his own car."], a: 0, trap: "Automatic is easier and his uncle offered his own car, but Ben chooses manual so he can drive any car later.", anchor: 5 },
        { n: 3, type: "mcq", q: "Lessons cost", opts: ["£28 an hour.", "£32 an hour.", "£35 an hour."], a: 1, trap: "£28 is the price for booking twenty lessons at once; the single-lesson price he pays now is £32. £35 is weekends.", anchor: 6 },
        { n: 4, type: "mcq", q: "His first lesson is on", opts: ["Tuesday.", "Thursday.", "Saturday."], a: 1, trap: "Tuesday the instructor is away and Saturday is fully booked. Thursday is the booking.", anchor: 7 },
        { n: 5, type: "text", label: "Student's surname:", a: ["petrov"], trap: "Petrov is spelled P-E-T-R-O-V at the end of the call — names are confirmed by spelling.", anchor: 13 },
        { n: 6, type: "text", label: "Lesson starts at ______ p.m.", a: ["5.30", "5:30"], trap: "Lessons end at 7 and the office closes at 6 — his lesson starts at 5.30, after his work.", anchor: 8 },
        { n: 7, type: "text", label: "Lesson length: ______ hours.", a: ["2", "two"], trap: "He first asks for one hour; the instructor recommends two, and he agrees. Final agreement wins.", anchor: 9 },
        { n: 8, type: "text", label: "Instructor's name:", a: ["mr ahmed", "ahmed"], trap: "Mrs Ahmed is fully booked; Mr Ahmed is his instructor. Same surname, different person — listen for Mr/Mrs.", anchor: 10 },
        { n: 9, type: "text", label: "Pick-up point: outside the ______.", a: ["station"], trap: "Pick-up is outside the station, not his office or home — those were his two suggestions that were refused.", anchor: 11 },
        { n: 10, type: "text", label: "Bring your licence and a pair of ______.", a: ["glasses"], trap: "He wears glasses for distance — the instructor reminds him to bring them. The licence is the given word in the note.", anchor: 12 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a man and a driving school receptionist. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "f", text: "SafeDrive School, good afternoon." },
        { t: "speech", sp: "m", text: "Hello. My job is in the city centre, and all my friends drive, but the real reason I need lessons is that I am moving to the countryside, where there are no buses." },
        { t: "speech", sp: "f", text: "Would you like an automatic car? It is easier. Or your uncle's car, as you mentioned?" },
        { t: "speech", sp: "m", text: "No — a manual car, please, so I can drive any car in future." },
        { t: "speech", sp: "f", text: "Lessons are thirty-five pounds an hour at weekends. If you book twenty at once, they are twenty-eight. A single lesson is thirty-two pounds an hour." },
        { t: "speech", sp: "m", text: "I will start with single lessons at thirty-two. Is Tuesday possible?" },
        { t: "speech", sp: "f", text: "Tuesday our instructors are away, and Saturday is fully booked. Thursday is free." },
        { t: "speech", sp: "m", text: "Thursday, then. I finish work at five — our lessons end at seven and your office closes at six, I think." },
        { t: "speech", sp: "f", text: "Your lesson will start at five thirty. One hour?" },
        { t: "speech", sp: "m", text: "I was thinking one hour." },
        { t: "speech", sp: "f", text: "I recommend two hours — you learn much faster." },
        { t: "speech", sp: "m", text: "Two hours, agreed. Who is my instructor — Mrs Ahmed?" },
        { t: "speech", sp: "f", text: "Mrs Ahmed is fully booked. Mr Ahmed will teach you." },
        { t: "speech", sp: "m", text: "Can he pick me up from my office, or from home?" },
        { t: "speech", sp: "f", text: "Neither, I am afraid — pick-up is outside the station, for all students. And bring your licence, and your glasses — you said you wear them for distance." },
        { t: "speech", sp: "m", text: "Of course. My surname is Petrov — P, E, T, R, O, V." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about a community garden",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "Which plot grows each thing? Choose A (the sunny plot), B (the shady plot) or C (the wet plot) next to Questions 16–20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "The garden was created on land that was previously", opts: ["a school playground.", "a car park.", "a factory."], a: 1, trap: "The school is next door and the factory is across the road. The garden itself stands on an old car park.", anchor: 4 },
        { n: 12, type: "mcq", q: "A small plot costs", opts: ["£15 a year.", "£20 a year.", "£30 a year."], a: 0, trap: "£30 is the large plot and £20 was last year's small-plot price. This year a small plot is £15.", anchor: 5 },
        { n: 13, type: "mcq", q: "Tools are kept in a shed that is open", opts: ["all day.", "in the mornings only.", "when a volunteer is present."], a: 2, trap: "'All day' is what people assume; the shed opens only when a volunteer is present, for security.", anchor: 6 },
        { n: 14, type: "mcq", q: "The garden's open day is in", opts: ["May.", "June.", "July."], a: 1, trap: "Planting day is in May and the harvest show is in July. The open day is in June.", anchor: 7 },
        { n: 15, type: "mcq", q: "Members must give the garden", opts: ["two hours a month of shared work.", "all their extra vegetables.", "a new tool each year."], a: 0, trap: "Extra vegetables MAY be shared, but the RULE is two hours a month of shared work.", anchor: 8 },
        { n: 16, type: "match", q: "Tomatoes", opts: ["the sunny plot", "the shady plot", "the wet plot"], a: 0, trap: "Tomatoes need full sun — the sunny plot.", anchor: 10 },
        { n: 17, type: "match", q: "Lettuce", opts: ["the sunny plot", "the shady plot", "the wet plot"], a: 1, trap: "Lettuce burns in strong sun — it grows in the shady plot.", anchor: 10 },
        { n: 18, type: "match", q: "Rice", opts: ["the sunny plot", "the shady plot", "the wet plot"], a: 2, trap: "The garden's experiment: rice in the wet plot by the pond.", anchor: 11 },
        { n: 19, type: "match", q: "Herbs for the kitchen", opts: ["the sunny plot", "the shady plot", "the wet plot"], a: 0, trap: "Herbs join the tomatoes in the sunny plot, near the gate.", anchor: 11 },
        { n: 20, type: "match", q: "Mushrooms", opts: ["the sunny plot", "the shady plot", "the wet plot"], a: 1, trap: "Mushrooms need dark and shade — the shady plot, under the trees.", anchor: 12 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about a community garden. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "f", text: "Welcome to the Mill Lane Community Garden. The school is on our left and the old factory is across the road — but this garden itself was built on a disused car park." },
        { t: "speech", sp: "f", text: "A large plot costs thirty pounds a year. Last year a small plot was twenty pounds; this year we have reduced it to fifteen pounds a year." },
        { t: "speech", sp: "f", text: "Tools are kept in the shed. For security, the shed is open only when a volunteer is present — not all day, I am afraid." },
        { t: "speech", sp: "f", text: "Our year: planting day is in May, our open day — when everyone is welcome — is in June, and the harvest show is in July." },
        { t: "speech", sp: "f", text: "Members may share extra vegetables, of course. But the one rule for everyone is two hours a month of shared work — watering, weeding, paths." },
        { t: "instruct", text: "We have three kinds of plot." },
        { t: "speech", sp: "f", text: "The sunny plot grows tomatoes, and our kitchen herbs beside them, near the gate. The shady plot, under the trees, is for lettuce, which burns in strong sun — and for mushrooms, which love the dark." },
        { t: "speech", sp: "f", text: "And our experiment this year: rice, growing in the wet plot beside the pond." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Discussing a survey project",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Which problem does each student mention? Choose A (Hannah), B (George) or C (both) next to Questions 26–30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "Their survey is about how students", opts: ["spend their money.", "travel to college.", "choose their courses."], a: 1, trap: "Money was George's first idea and courses was another group's. Their survey is about travel to college.", anchor: 4 },
        { n: 22, type: "mcq", q: "They need answers from at least", opts: ["50 students.", "100 students.", "200 students."], a: 1, trap: "200 is the dream and 50 is what they have so far. The requirement is 100.", anchor: 5 },
        { n: 23, type: "mcq", q: "They will hand out the survey", opts: ["in the library.", "at the college gates.", "in classes."], a: 1, trap: "The library refused permission and classes are too disruptive. The college gates at lunchtime is the plan.", anchor: 6 },
        { n: 24, type: "mcq", q: "The survey has", opts: ["10 questions.", "15 questions.", "20 questions."], a: 0, trap: "It began with 20 and the tutor cut it to 15, then they cut it themselves to 10. Final number wins.", anchor: 7 },
        { n: 25, type: "mcq", q: "Results will be presented as", opts: ["a written report only.", "charts in a presentation.", "a class debate."], a: 1, trap: "The report is also required, but the question asks about presentation: charts in a presentation to the class.", anchor: 8 },
        { n: 26, type: "match", q: "Not enough time", opts: ["Hannah", "George", "both"], a: 2, trap: "Both of them complain about time — exams are coming for both.", anchor: 10 },
        { n: 27, type: "match", q: "A broken laptop", opts: ["Hannah", "George", "both"], a: 1, trap: "George's laptop is broken; Hannah lends him hers. Owner vs helper.", anchor: 10 },
        { n: 28, type: "match", q: "Difficulty writing good questions", opts: ["Hannah", "George", "both"], a: 0, trap: "Hannah finds writing clear questions hard; George says his were fine.", anchor: 11 },
        { n: 29, type: "match", q: "Worry about honest answers", opts: ["Hannah", "George", "both"], a: 2, trap: "Both worry students will not answer honestly about travel habits.", anchor: 11 },
        { n: 30, type: "match", q: "A part-time job in the evenings", opts: ["Hannah", "George", "both"], a: 0, trap: "Hannah works evenings in a café — that is why she cannot survey after college.", anchor: 12 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two students, Hannah and George, planning a survey project. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "f2", text: "Our survey is about how students travel to college. George, your first idea was spending money, and the courses topic belongs to another group." },
        { t: "speech", sp: "m2", text: "Right. We dream of two hundred answers, and we have fifty so far — but the requirement is at least one hundred students." },
        { t: "speech", sp: "f2", text: "Where do we hand it out? The library refused permission, and classes are too disruptive." },
        { t: "speech", sp: "m2", text: "The college gates at lunchtime, then." },
        { t: "speech", sp: "f2", text: "The survey began with twenty questions, the tutor cut it to fifteen, and we have cut it again — ten questions now." },
        { t: "speech", sp: "m2", text: "And results: a written report is required, but we present them as charts in a presentation to the class." },
        { t: "speech", sp: "f2", text: "Problems? Time — exams are coming, we both have no time. And writing good, clear questions is really hard for me." },
        { t: "speech", sp: "m2", text: "My questions were fine, but my laptop is broken — thank you for lending me yours. We both worry students will not answer honestly, too." },
        { t: "speech", sp: "f2", text: "And I cannot survey after college — I have my part-time job in a café in the evenings." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: The deep ocean",
      groups: [
        { range: [31, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "The Deep Ocean — Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "Below 200 metres, there is almost no ______.", a: ["light", "sunlight"], trap: "No light below 200 metres. Oxygen is present in deep water — the note is about light.", anchor: 4 },
        { n: 32, type: "text", label: "Many deep-sea fish make their own light, called ______.", a: ["bioluminescence"], trap: "The technical term is bioluminescence. 'Glow' is the everyday description used in the next sentence.", anchor: 5 },
        { n: 33, type: "text", label: "The deepest place on Earth is the Mariana ______.", a: ["trench"], trap: "The Mariana Trench. 'Ocean' is too general — the note needs the feature's name.", anchor: 6 },
        { n: 34, type: "text", label: "The trench is deeper than Mount ______ is tall.", a: ["everest"], trap: "Deeper than Everest is tall — the famous comparison. Other mountains are named as distractor peaks earlier in courses, not here.", anchor: 7 },
        { n: 35, type: "text", label: "The first people reached the bottom in the year ______.", a: ["1960"], trap: "1960 was the first descent. A robot reached it again in 2012 — two dates, two events.", anchor: 8 },
        { n: 36, type: "text", label: "Deep-sea creatures grow very ______.", a: ["slowly"], trap: "They grow slowly and live long. Fast growth belongs to surface fish in the comparison.", anchor: 9 },
        { n: 37, type: "text", label: "Some deep fish have enormous ______ to catch scarce food.", a: ["mouths", "teeth"], trap: "Enormous mouths — the lecture's word. Teeth are mentioned for one species only.", anchor: 10 },
        { n: 38, type: "text", label: "Hot water rises from cracks in the sea floor, called ______.", a: ["vents"], trap: "Hydrothermal vents. 'Cracks' is the description; 'vents' is the name the note wants.", anchor: 11 },
        { n: 39, type: "text", label: "Around these cracks live giant ______.", a: ["worms", "tube worms"], trap: "Giant tube worms live at the vents — no sunlight, yet a whole community.", anchor: 12 },
        { n: 40, type: "text", label: "The lecturer says we know more about the ______ than the deep ocean.", a: ["moon"], trap: "The closing comparison: we know more about the Moon than our own deep ocean.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about the deep ocean. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "Dive below two hundred metres, and the sun disappears. In the deep ocean there is almost no light at all." },
        { t: "speech", sp: "m", text: "So the animals make their own. Many deep-sea fish produce light by chemistry — bioluminescence. They glow in the darkness." },
        { t: "speech", sp: "m", text: "The deepest place on Earth is the Mariana Trench, in the Pacific." },
        { t: "speech", sp: "m", text: "It is so deep that if you placed Mount Everest inside it, the summit would still be under water. The trench is deeper than Everest is tall." },
        { t: "speech", sp: "m", text: "The first people reached the bottom in 1960, in a special vessel. A robot vessel visited again in 2012." },
        { t: "speech", sp: "m", text: "Life down there is slow. Surface fish grow fast, but deep-sea creatures grow very slowly — and live for a very long time." },
        { t: "speech", sp: "m", text: "Food is scarce, so some deep fish have enormous mouths — one species also has huge teeth — ready for any meal that passes." },
        { t: "speech", sp: "m", text: "In some places, hot water rises from cracks in the sea floor. These are called hydrothermal vents." },
        { t: "speech", sp: "m", text: "And around these vents, without any sunlight at all, live giant tube worms, two metres long." },
        { t: "speech", sp: "m", text: "I finish with a humbling thought: we have better maps of the Moon than of our own deep ocean. Thank you." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};
