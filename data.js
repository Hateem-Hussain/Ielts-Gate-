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
  { id: "listening-2", module: "listening", tab: "cambridge", provider: "Cambridge-style Practice", book: "Book 21", testNo: 2, title: "Listening Test 2", playable: false, inProduction: true },
  { id: "listening-3", module: "listening", tab: "cambridge", provider: "Cambridge-style Practice", book: "Book 22", testNo: 1, title: "Listening Test 1", playable: false, inProduction: true },
  { id: "listening-idp-1", module: "listening", tab: "other", provider: "IDP-style Practice", book: "", testNo: 1, title: "Listening Test 1", playable: false, inProduction: true },
  { id: "listening-pers-1", module: "listening", tab: "personalized", provider: "Engnovate Original", book: "", testNo: 1, title: "Personalized Listening 1", playable: false, inProduction: true },
  { id: "reading-1", module: "reading", tab: "cambridge", provider: "Cambridge-style Practice", book: "Book 21", testNo: 1, title: "Reading Test 1", playable: true },
  { id: "reading-2", module: "reading", tab: "cambridge", provider: "Cambridge-style Practice", book: "Book 21", testNo: 2, title: "Reading Test 2", playable: false, inProduction: true },
  { id: "reading-3", module: "reading", tab: "cambridge", provider: "Cambridge-style Practice", book: "Book 22", testNo: 1, title: "Reading Test 1", playable: false, inProduction: true },
  { id: "reading-idp-1", module: "reading", tab: "other", provider: "IDP-style Practice", book: "", testNo: 1, title: "Reading Test 1", playable: false, inProduction: true },
  { id: "reading-pers-1", module: "reading", tab: "personalized", provider: "Engnovate Original", book: "", testNo: 1, title: "Personalized Reading 1", playable: false, inProduction: true }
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
        { t: "pause", sec: 30 },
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
        { t: "pause", sec: 20 }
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
        { t: "pause", sec: 30 },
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
        { t: "pause", sec: 20 }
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
        { t: "pause", sec: 30 },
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
        { t: "pause", sec: 20 }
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
        { t: "pause", sec: 30 },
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
