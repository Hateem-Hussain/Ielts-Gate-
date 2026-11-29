// Engnovate test data - ALL content is original Engnovate material.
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
  { id: "listening-5", module: "listening", tab: "cambridge", provider: "Cambridge-style Practice", book: "Book 23", testNo: 1, title: "Listening Test 1", playable: true },
  { id: "listening-6", module: "listening", tab: "cambridge", provider: "Cambridge-style Practice", book: "Book 23", testNo: 2, title: "Listening Test 2", playable: true },
  { id: "listening-7", module: "listening", tab: "cambridge", provider: "Cambridge-style Practice", book: "Book 23", testNo: 3, title: "Listening Test 3", playable: true },
  { id: "listening-8", module: "listening", tab: "cambridge", provider: "Cambridge-style Practice", book: "Book 23", testNo: 4, title: "Listening Test 4", playable: true },
  { id: "listening-idp-3", module: "listening", tab: "other", provider: "IDP-style Practice", book: "", testNo: 3, title: "Listening Test 3", playable: true },
  { id: "listening-9", module: "listening", tab: "cambridge", provider: "Cambridge-style Practice", book: "Book 24", testNo: 1, title: "Listening Test 1", playable: true },
  { id: "listening-10", module: "listening", tab: "cambridge", provider: "Cambridge-style Practice", book: "Book 24", testNo: 2, title: "Listening Test 2", playable: true },
  { id: "listening-idp-4", module: "listening", tab: "other", provider: "IDP-style Practice", book: "", testNo: 4, title: "Listening Test 4", playable: true },
  { id: "listening-idp-5", module: "listening", tab: "other", provider: "IDP-style Practice", book: "", testNo: 5, title: "Listening Test 5", playable: true },
  { id: "listening-11", module: "listening", tab: "cambridge", provider: "Cambridge-style Practice", book: "Book 24", testNo: 3, title: "Listening Test 3", playable: true },
  { id: "listening-12", module: "listening", tab: "cambridge", provider: "Cambridge-style Practice", book: "Book 24", testNo: 4, title: "Listening Test 4", playable: true },
  { id: "listening-idp-6", module: "listening", tab: "other", provider: "IDP-style Practice", book: "", testNo: 6, title: "Listening Test 6", playable: true },
  { id: "listening-idp-7", module: "listening", tab: "other", provider: "IDP-style Practice", book: "", testNo: 7, title: "Listening Test 7", playable: true },
  { id: "listening-13", module: "listening", tab: "cambridge", provider: "Cambridge-style Practice", book: "Book 25", testNo: 1, title: "Listening Test 1", playable: true },
  { id: "listening-14", module: "listening", tab: "cambridge", provider: "Cambridge-style Practice", book: "Book 25", testNo: 2, title: "Listening Test 2", playable: true },
  { id: "listening-idp-8", module: "listening", tab: "other", provider: "IDP-style Practice", book: "", testNo: 8, title: "Listening Test 8", playable: true },
  { id: "listening-idp-9", module: "listening", tab: "other", provider: "IDP-style Practice", book: "", testNo: 9, title: "Listening Test 9", playable: true },
  { id: "listening-pers-6", module: "listening", tab: "personalized", provider: "Engnovate Original", book: "", testNo: 6, title: "Personalized Listening 6", playable: true },
  { id: "listening-pers-7", module: "listening", tab: "personalized", provider: "Engnovate Original", book: "", testNo: 7, title: "Personalized Listening 7", playable: true },
  { id: "listening-15", module: "listening", tab: "cambridge", provider: "Cambridge-style Practice", book: "Book 25", testNo: 3, title: "Listening Test 3", playable: true },
  { id: "listening-16", module: "listening", tab: "cambridge", provider: "Cambridge-style Practice", book: "Book 25", testNo: 4, title: "Listening Test 4", playable: true },
  { id: "listening-idp-10", module: "listening", tab: "other", provider: "IDP-style Practice", book: "", testNo: 10, title: "Listening Test 10", playable: true },
  { id: "listening-idp-11", module: "listening", tab: "other", provider: "IDP-style Practice", book: "", testNo: 11, title: "Listening Test 11", playable: true },
  { id: "listening-pers-8", module: "listening", tab: "personalized", provider: "Engnovate Original", book: "", testNo: 8, title: "Personalized Listening 8", playable: true },
  { id: "listening-pers-9", module: "listening", tab: "personalized", provider: "Engnovate Original", book: "", testNo: 9, title: "Personalized Listening 9", playable: true },
  { id: "listening-17", module: "listening", tab: "cambridge", provider: "Cambridge-style Practice", book: "Book 26", testNo: 1, title: "Listening Test 1", playable: true },
  { id: "listening-18", module: "listening", tab: "cambridge", provider: "Cambridge-style Practice", book: "Book 26", testNo: 2, title: "Listening Test 2", playable: true },
  { id: "listening-idp-12", module: "listening", tab: "other", provider: "IDP-style Practice", book: "", testNo: 12, title: "Listening Test 12", playable: true },
  { id: "listening-idp-13", module: "listening", tab: "other", provider: "IDP-style Practice", book: "", testNo: 13, title: "Listening Test 13", playable: true },
  { id: "listening-pers-10", module: "listening", tab: "personalized", provider: "Engnovate Original", book: "", testNo: 10, title: "Personalized Listening 10", playable: true },
  { id: "listening-pers-11", module: "listening", tab: "personalized", provider: "Engnovate Original", book: "", testNo: 11, title: "Personalized Listening 11", playable: true },
  { id: "listening-pers-4", module: "listening", tab: "personalized", provider: "Engnovate Original", book: "", testNo: 4, title: "Personalized Listening 4", playable: true },
  { id: "listening-pers-5", module: "listening", tab: "personalized", provider: "Engnovate Original", book: "", testNo: 5, title: "Personalized Listening 5", playable: true },
  { id: "listening-pers-2", module: "listening", tab: "personalized", provider: "Engnovate Original", book: "", testNo: 2, title: "Personalized Listening 2", playable: true },
  { id: "listening-pers-3", module: "listening", tab: "personalized", provider: "Engnovate Original", book: "", testNo: 3, title: "Personalized Listening 3", playable: true },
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
        { range: [5, 10], type: "text", instr: "Complete the booking form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "Hilltop Community Centre - Cookery Class Booking" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "Tom first heard about the cookery classes from", opts: ["a friend.", "a newspaper.", "the centre's website."], a: 0, trap: "Tom mentions the website and a newspaper, but says his friend Priya told him first. First-mentioned is not always the answer - listen for 'first heard'.", anchor: 4 },
        { n: 2, type: "mcq", q: "Tom chooses the class on", opts: ["Tuesday evenings.", "Thursday evenings.", "Saturday mornings."], a: 2, trap: "Tuesday and Thursday are both discussed and rejected (work, football). The trap is picking a day you heard clearly instead of the day he finally chooses.", anchor: 6 },
        { n: 3, type: "mcq", q: "The Italian cooking class starts on", opts: ["the 14th of June.", "the 15th of June.", "the 21st of June."], a: 1, trap: "Classic self-correction: the receptionist says the 14th, then corrects herself - the class was moved to the 15th. Always wait for the correction.", anchor: 7 },
        { n: 4, type: "mcq", q: "Tom needs to bring", opts: ["his own knives.", "an apron.", "ingredients for the first class."], a: 1, trap: "Knives and ingredients are mentioned - but the centre provides both. Only the apron is needed. Negatives ('we provide...', 'you don't need...') flip the answer.", anchor: 8 },
        { n: 5, type: "text", label: "Name:", a: ["tom baker", "baker"], trap: "The surname is spelled out: B-A-K-E-R. Spelling questions are gifts - write exactly what is spelled.", anchor: 9 },
        { n: 6, type: "text", label: "Phone number:", a: ["07700963481", "07700 963481"], trap: "The number is read twice; the second reading corrects one digit (…3481, not …3418). Changed numbers are the most common Listening trap.", anchor: 10 },
        { n: 7, type: "text", label: "Number of places booked:", a: ["2", "two"], trap: "Tom books for himself and Priya - two places, although three friends were interested. Count who is actually booked, not who was mentioned.", anchor: 11 },
        { n: 8, type: "text", label: "Price per person (£):", a: ["40", "£40", "40 pounds"], trap: "£45 is the normal price; £40 is the member price, and Tom is a member. Two prices are always a trap - match the price to the person's situation.", anchor: 12 },
        { n: 9, type: "text", label: "Class time starts at:", a: ["10.30", "10:30", "1030"], trap: "The class before it ends at 10.15 and doors open at 10.00 - the class itself starts at 10.30. Similar times are distractors.", anchor: 13 },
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
        { t: "speech", sp: "m", text: "Evenings are difficult - I work late on Tuesdays, and Thursday is football night. Saturday morning would be perfect." },
        { t: "speech", sp: "f", text: "The Saturday class starts on the fourteenth of June. Oh, wait - no, it has been moved. It starts on the fifteenth of June." },
        { t: "speech", sp: "m", text: "The fifteenth. Fine. Do I need to bring anything? Knives, or ingredients?" },
        { t: "speech", sp: "f", text: "We provide knives and all the ingredients. You only need to bring an apron." },
        { t: "speech", sp: "m", text: "Good. My name is Tom Baker. That's B, A, K, E, R." },
        { t: "speech", sp: "f", text: "And a phone number, please." },
        { t: "speech", sp: "m", text: "It's oh double seven, double oh, nine six, three four, one eight. Sorry - three four, eight one. So, 07700 963481." },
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
        { range: [16, 20], type: "map", instr: "Label the map below. Choose the correct letter, A-H, next to Questions 16-20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "The lighthouse was built in", opts: ["1820.", "1874.", "1901."], a: 1, trap: "1820 was when the first wooden tower was planned, and 1901 was the new lamp. The lighthouse itself was built in 1874. Three dates, three different events.", anchor: 4 },
        { n: 12, type: "mcq", q: "Visitors can climb to the top", opts: ["every day.", "only at weekends.", "only on guided tours."], a: 2, trap: "'Every day' describes the centre opening, not the climb. The climb is only on guided tours - match the fact to the right activity.", anchor: 5 },
        { n: 13, type: "mcq", q: "The boat trip leaves from", opts: ["the harbour office.", "the pier next to the café.", "the beach."], a: 1, trap: "The harbour office is where you book, the beach is where it lands in summer - but it leaves from the pier next to the café.", anchor: 6 },
        { n: 14, type: "mcq", q: "Children under five", opts: ["pay half price.", "travel free.", "cannot take the boat trip."], a: 1, trap: "Half price is for children under twelve. Under fives travel free - age bands are a classic matching trap.", anchor: 7 },
        { n: 15, type: "mcq", q: "The talk about storms is in", opts: ["the museum.", "the education room.", "the lighthouse itself."], a: 1, trap: "The museum holds the storm exhibition; the talk is in the education room. Similar topics in different places - listen for the exact event.", anchor: 8 },
        { n: 16, type: "map", q: "Ticket office", a: "B", trap: "The ticket office is the small building on your right as you enter - not the big museum building. Follow the directions in order from the entrance.", anchor: 10 },
        { n: 17, type: "map", q: "Café", a: "E", trap: "The café is beyond the lighthouse, overlooking the sea - people often mark the gift shop by mistake. Keep walking in the description.", anchor: 11 },
        { n: 18, type: "map", q: "Gift shop", a: "C", trap: "The gift shop is inside the corner of the museum building, with its own door. It shares a building but has a different letter.", anchor: 10 },
        { n: 19, type: "map", q: "First aid point", a: "G", trap: "First aid is at the boat pier hut, not at the ticket office. Safety points are usually at the activity location.", anchor: 12 },
        { n: 20, type: "map", q: "Picnic area", a: "H", trap: "The picnic area is the grass field behind the car park - the last place described. Do not stop listening early on map questions.", anchor: 13 }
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
        { t: "speech", sp: "f", text: "You enter through the main gate at the bottom. The car park is on your left. On your right is a small building - that is the ticket office, letter B. Next to it is the museum, and in the corner of the museum building, with its own door, is the gift shop, letter C." },
        { t: "speech", sp: "f", text: "Follow the path up to the lighthouse, letter F. Just beyond it, overlooking the sea, is the café, letter E." },
        { t: "speech", sp: "f", text: "Down at the pier there is a small hut - that is the first aid point, letter G. And finally, behind the car park there is a grass field with tables: the picnic area, letter H." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Planning a presentation about bees",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who will be responsible for each task? Choose A (Aisha), B (Ben) or C (the tutor) next to Questions 26-30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "The students chose bees as their topic because", opts: ["the tutor suggested it.", "Aisha keeps bees herself.", "it links to their last project."], a: 2, trap: "The tutor suggested birds, and Aisha's uncle - not Aisha - keeps bees. The real reason is the link to their last project on farming.", anchor: 4 },
        { n: 22, type: "mcq", q: "Their presentation must last", opts: ["ten minutes.", "fifteen minutes.", "twenty minutes."], a: 1, trap: "Ten minutes was last term's rule; twenty includes questions. The talk itself is fifteen minutes. Numbers with conditions are always traps.", anchor: 5 },
        { n: 23, type: "mcq", q: "The main problem with their first plan was", opts: ["too much information.", "no clear structure.", "too few pictures."], a: 0, trap: "The tutor praises their structure and pictures, but says they are trying to cover too much. Positive comments can hide the actual criticism.", anchor: 6 },
        { n: 24, type: "mcq", q: "They will interview a beekeeper", opts: ["at his farm.", "by video call.", "at the university."], a: 1, trap: "The farm visit was the first idea but the farm is too far; he will not come to the university either. The video call is the agreed solution.", anchor: 7 },
        { n: 25, type: "mcq", q: "The slides must be sent to the tutor by", opts: ["Monday.", "Wednesday.", "Friday."], a: 1, trap: "Monday is the class test, Friday is the presentation day. The slides are due Wednesday - three days, three different purposes.", anchor: 8 },
        { n: 26, type: "match", q: "Designing the slides", opts: ["Aisha", "Ben", "the tutor"], a: 0, trap: "Ben offers, but Aisha says design is her strength and takes it. The person who offers first is not always the person who ends up doing it.", anchor: 10 },
        { n: 27, type: "match", q: "Writing the introduction", opts: ["Aisha", "Ben", "the tutor"], a: 1, trap: "Ben wrote the introduction last time too - and he agrees to do it again because Aisha is doing the design.", anchor: 10 },
        { n: 28, type: "match", q: "Checking the facts", opts: ["Aisha", "Ben", "the tutor"], a: 2, trap: "Fact-checking is the one job the tutor keeps for herself. In matching tasks, the third person is used less often - but not never.", anchor: 11 },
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
        { t: "speech", sp: "f", text: "Your structure is clear, and the pictures are lovely. But honestly, you are trying to cover too much information. Six sections is too many - cut it to four." },
        { t: "speech", sp: "f2", text: "We also wanted to interview a beekeeper at his farm, but it is three hours away." },
        { t: "speech", sp: "f", text: "Then do it by video call. He cannot travel to the university, and you cannot travel to him. A video call solves it." },
        { t: "speech", sp: "m2", text: "When do you need the slides? The test is on Monday, and the presentation is Friday..." },
        { t: "speech", sp: "f", text: "Send me the slides by Wednesday, please. Now - who is doing what?" },
        { t: "speech", sp: "m2", text: "I can design the slides..." },
        { t: "speech", sp: "f2", text: "Actually, design is my strength - I will design them. Ben, you write well: you do the introduction, like last time." },
        { t: "speech", sp: "f", text: "I will check all the facts myself - that is my job. Ben, can you book the room? You work at the library desk." },
        { t: "speech", sp: "m2", text: "Sure. And the handouts?" },
        { t: "speech", sp: "f2", text: "I pass the print shop on my way to class, so I will print the handouts." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: Why cities need trees",
      groups: [
        { range: [31, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "Urban Trees - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "Trees lower city temperatures by providing ______.", a: ["shade"], trap: "The lecturer mentions cooling the air in several ways, but the note sentence needs the word used with 'providing' - shade. Match the grammar of the note, not just the topic.", anchor: 4 },
        { n: 32, type: "text", label: "A large tree can absorb as much ______ as a small car produces.", a: ["carbon", "co2"], trap: "Oxygen is what trees release; carbon is what they absorb. Opposite-direction words are a favourite lecture trap.", anchor: 5 },
        { n: 33, type: "text", label: "Tree roots help prevent ______ after heavy rain.", a: ["flooding"], trap: "Erosion is mentioned for hillsides; in cities the problem named is flooding. Same lecture, different place, different answer.", anchor: 6 },
        { n: 34, type: "text", label: "Studies show lower ______ levels in streets with trees.", a: ["stress"], trap: "Noise and crime are also mentioned as reduced - but the studies sentence is about stress. Listen for the word 'studies' to find the right line.", anchor: 7 },
        { n: 35, type: "text", label: "The best time to plant a tree is ______.", a: ["autumn"], trap: "Spring is when most people plant, says the lecturer - but autumn is best because roots grow in warm soil. 'Most people' vs 'best' is the trap.", anchor: 8 },
        { n: 36, type: "text", label: "Young trees need regular ______ in their first two years.", a: ["watering", "water"], trap: "Pruning and feeding are for older trees. The first two years need watering. Time phrases decide the answer.", anchor: 9 },
        { n: 37, type: "text", label: "A common mistake is planting trees too close to ______.", a: ["buildings", "houses"], trap: "Roads and pipes are mentioned later for roots; the planting mistake is about buildings. Keep the order of the lecture in mind.", anchor: 10 },
        { n: 38, type: "text", label: "One city increased its trees by 20% by planting on ______ tops.", a: ["roof", "rooftops"], trap: "Parks and gardens were already full - the new space was roof tops. The surprising detail is usually the answer.", anchor: 11 },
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
        { t: "speech", sp: "m", text: "One city increased its trees by twenty percent - not in parks, which were full - but by planting on roof tops." },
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
        { n: 1, type: "headings", q: "Paragraph A", a: 2, trap: "Paragraph A is about books being locked away for the rich - not about monasteries as libraries (vii is the distractor: monasteries are mentioned, but they are not the main idea).", anchor: { p: 0 } },
        { n: 2, type: "headings", q: "Paragraph B", a: 4, trap: "The paragraph covers both the 1850 law AND the factory owners who opposed it - heading v is the only one that covers both halves.", anchor: { p: 1 } },
        { n: 3, type: "headings", q: "Paragraph C", a: 0, trap: "Carnegie gave buildings 'with conditions attached' - the town had to provide land, books and keep it free. Heading viii ('Scotland only') is false: he built around the world.", anchor: { p: 2 } },
        { n: 4, type: "headings", q: "Paragraph D", a: 3, trap: "Standing desks, silence, no children, books behind counters - all are rules that restricted readers. That is heading iv.", anchor: { p: 3 } },
        { n: 5, type: "headings", q: "Paragraph E", a: 5, trap: "Open shelves, children's corners, computers, community centres - the change is libraries becoming places for everyone (vi).", anchor: { p: 4 } },
        { n: 6, type: "headings", q: "Paragraph F", a: 8, trap: "Heading ii says the internet ENDED libraries - the paragraph argues the opposite. The real idea is new jobs for old buildings (ix).", anchor: { p: 5 } },
        { n: 7, type: "tfng", q: "The Public Libraries Act was passed in 1850.", a: "TRUE", trap: "Stated directly in paragraph B. Easy - but check the year carefully: 1850, not 1580 or 1950.", anchor: { p: 1, quote: "the Public Libraries Act of 1850" } },
        { n: 8, type: "tfng", q: "Carnegie paid for the books in the libraries he built.", a: "FALSE", trap: "The text says the TOWN had to provide the books. Carnegie paid for buildings only. This is the classic 'who did what' swap.", anchor: { p: 2, quote: "the town had to provide the land and the books" } },
        { n: 9, type: "tfng", q: "Children were welcome in all early public libraries.", a: "FALSE", trap: "Paragraph D says in many libraries children were not allowed in at all - the opposite of the statement.", anchor: { p: 3, quote: "children were not allowed in at all" } },
        { n: 10, type: "tfng", q: "Library staff in the nineteenth century were well paid.", a: "NOT GIVEN", trap: "Pay is never mentioned. Staff fetching books is mentioned - but nothing about their wages. If the text is silent, the answer is NOT GIVEN, however likely it seems.", anchor: { p: 3 } },
        { n: 11, type: "text", q: "Summary: In early libraries, books were kept behind ______, and staff fetched them for readers.", a: ["counters"], trap: "The summary copies the sentence pattern of paragraph D - the missing word is 'counters'. Summary answers always come from one place in the text; find the matching sentence.", anchor: { p: 3, quote: "Books were kept behind counters" } },
        { n: 12, type: "text", q: "In hard economic times, more people visited libraries because they offered warmth, light and ______ for free.", a: ["information"], trap: "Three things are listed: warmth, light and information. The summary already uses the first two - the third is the answer.", anchor: { p: 4, quote: "warmth, light and information for free" } },
        { n: 13, type: "text", q: "Modern libraries also lend ______ and musical instruments.", a: ["tools"], trap: "The sentence in paragraph F is 'they lend tools and musical instruments'. The summary swaps the order - the missing word comes FIRST in the text.", anchor: { p: 5, quote: "they lend tools and musical instruments" } }
      ]
    },
    {
      no: 2, range: [14, 26], title: "Why We Sleep",
      paras: [
        { tag: "A", text: "Humans spend roughly a third of their lives asleep, yet for most of history nobody could explain why. Sleep was treated as a kind of shutdown - a passive state in which the body and brain simply stopped. Modern research has destroyed that idea. The sleeping brain is almost as active as the waking one; it is simply doing different work." },
        { tag: "B", text: "One of sleep's clearest jobs is memory. During the day, the brain records far more than it can keep. At night, especially during deep sleep, it replays the day's important experiences and moves them into long-term storage, while letting unimportant details fade. Students who sleep after studying consistently remember more than students who stay up all night - a finding repeated in dozens of experiments." },
        { tag: "C", text: "Sleep also cleans the brain. A system of tiny channels, discovered only recently, opens during sleep and washes away waste chemicals that build up while we are awake. Some of these chemicals are linked to diseases of old age, which is one reason scientists suspect that years of poor sleep may damage the brain permanently." },
        { tag: "D", text: "The body uses sleep as well. Growth hormone is released mainly at night, which is why children and teenagers need so much sleep. The immune system also depends on it: people who sleep less than six hours a night are far more likely to catch a cold than people who sleep eight hours, as one well-known experiment showed when volunteers were deliberately exposed to a cold virus." },
        { tag: "E", text: "Modern life attacks sleep from every side: electric light, screens, shift work and caffeine all push bedtime later. Public health experts now argue that sleep should be treated like diet or exercise - something societies must protect, not a luxury for people with spare time. Some schools have already delayed their start times, and teenage students' grades and mood have improved as a result." }
      ],
      groups: [
        { range: [14, 18], type: "matchinginfo", instr: "Which paragraph contains the following information? Choose the correct letter, A-E." },
        { range: [19, 22], type: "mcq", instr: "Choose the correct answer." },
        { range: [23, 26], type: "ynng", instr: "Do the following statements agree with the views of the writer? Write YES, NO or NOT GIVEN." }
      ],
      questions: [
        { n: 14, type: "matchinginfo", q: "a comparison between two groups of students", a: "B", trap: "Paragraph B compares students who sleep after studying with students who stay up all night. Look for the comparison, not just the word 'students', which appears in E as well.", anchor: { p: 1, quote: "Students who sleep after studying" } },
        { n: 15, type: "matchinginfo", q: "a system that removes waste from the brain", a: "C", trap: "Only paragraph C describes the washing channels. 'Chemicals' also appears in C - same paragraph, same idea.", anchor: { p: 2, quote: "washes away waste chemicals" } },
        { n: 16, type: "matchinginfo", q: "an experiment in which people were given a virus", a: "D", trap: "The cold-virus experiment is in D, inside the immune-system discussion. Experiments are also mentioned in B - but no virus there.", anchor: { p: 3, quote: "volunteers were deliberately exposed to a cold virus" } },
        { n: 17, type: "matchinginfo", q: "a change made by some schools", a: "E", trap: "Delayed start times are in the final paragraph. Schools appear in B too (students studying) - but no change is described there.", anchor: { p: 4, quote: "Some schools have already delayed their start times" } },
        { n: 18, type: "matchinginfo", q: "a substance the body produces during the night", a: "D", trap: "Growth hormone, released mainly at night - paragraph D. C mentions chemicals, but those are waste being removed, not a substance produced.", anchor: { p: 3, quote: "Growth hormone is released mainly at night" } },
        { n: 19, type: "mcq", q: "The writer says the sleeping brain is", opts: ["completely inactive.", "nearly as busy as when awake.", "only active in children."], a: 1, trap: "The old belief was 'shutdown' - the writer says modern research destroyed that idea. The first option is the OLD view, presented to be rejected.", anchor: { p: 0, quote: "The sleeping brain is almost as active as the waking one" } },
        { n: 20, type: "mcq", q: "During deep sleep, the brain", opts: ["stops recording new information.", "decides what to keep from the day.", "produces growth hormone."], a: 1, trap: "Growth hormone belongs to paragraph D, not the memory paragraph. Each MCQ option usually comes from a different paragraph - match the topic first.", anchor: { p: 1, quote: "moves them into long-term storage" } },
        { n: 21, type: "mcq", q: "Scientists suspect poor sleep may harm the brain because", opts: ["waste chemicals may build up.", "people forget their dreams.", "the channels close during the day."], a: 0, trap: "The link is: sleep washes away chemicals linked to disease; without sleep they may build up. Dreams are never mentioned - an invented reason.", anchor: { p: 2, quote: "years of poor sleep may damage the brain" } },
        { n: 22, type: "mcq", q: "People who sleep under six hours are more likely to", opts: ["release growth hormone.", "catch a cold.", "work night shifts."], a: 1, trap: "Straight from the experiment in D. Night shifts appear in E as a CAUSE of poor sleep, not a result of it - cause and effect are swapped in the distractor.", anchor: { p: 3, quote: "far more likely to catch a cold" } },
        { n: 23, type: "ynng", q: "Sleep is as important to health as food and exercise.", a: "YES", trap: "Paragraph E: experts argue sleep 'should be treated like diet or exercise'. That is the writer reporting a view he supports - YES.", anchor: { p: 4, quote: "sleep should be treated like diet or exercise" } },
        { n: 24, type: "ynng", q: "All schools should start later in the morning.", a: "NOT GIVEN", trap: "Some schools HAVE delayed starts and results improved - but the writer never says ALL schools should. A fact about some is not a view about all.", anchor: { p: 4 } },
        { n: 25, type: "ynng", q: "Caffeine is the main reason modern people sleep badly.", a: "NO", trap: "Caffeine is one of FOUR causes listed (light, screens, shift work, caffeine) - the writer does not call it the main one, and listing it among equals contradicts 'main'.", anchor: { p: 4, quote: "electric light, screens, shift work and caffeine" } },
        { n: 26, type: "ynng", q: "Teenagers need more sleep than adults.", a: "NOT GIVEN", trap: "The text says children and teenagers need 'so much sleep' because of growth hormone - but never compares them directly with adults' needs. Plausible is not the same as stated.", anchor: { p: 3 } }
      ]
    },
    {
      no: 3, range: [27, 40], title: "Trams Return to the City",
      paras: [
        { tag: "A", text: "A century ago, almost every large city in the world had trams. Then, from the 1930s onwards, city after city tore up the tracks. Cars and buses seemed modern and flexible, and trams were dismissed as slow, noisy and old-fashioned. By 1970, most British and American cities had removed them completely." },
        { tag: "B", text: "The removal, many transport historians now argue, was a serious mistake. Trams can carry far more passengers than buses - a single tram replaces about 150 cars - and because they run on electricity, they produce no exhaust fumes on the street. Cities that kept their trams, such as Zurich and Melbourne, avoided the worst of the traffic jams that filled other cities with noise and polluted air." },
        { tag: "C", text: "The turning point came in France. In 1985, Nantes opened the first modern tramway, and its success surprised even its supporters: passenger numbers were 30 percent higher than predicted. Strasbourg followed in 1994 with a tramway designed by famous architects, and the image of the tram changed almost overnight from old-fashioned to fashionable." },
        { tag: "D", text: "Building a tramway is expensive. Laying tracks through a city centre can cost hundreds of millions, and construction usually blocks streets for years, angering shopkeepers. In Edinburgh, the tram project finished years late and cost nearly double the original budget of £375 million - a warning that is still quoted in every transport debate in Britain." },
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
        { n: 27, type: "text", q: "In the mid-twentieth century, trams were seen as slow, noisy and ______.", a: ["old-fashioned"], trap: "Three adjectives are listed: slow, noisy and old-fashioned. The sentence already gives two - the third is the answer, copied exactly (hyphen included).", anchor: { p: 0, quote: "slow, noisy and old-fashioned" } },
        { n: 28, type: "text", q: "One tram can replace about ______ cars.", a: ["150"], trap: "The number is in paragraph B: about 150 cars. Other numbers in the text (400 cities, 30 percent) belong to different facts.", anchor: { p: 1, quote: "replaces about 150 cars" } },
        { n: 29, type: "text", q: "The success of the Nantes tramway changed the ______ of the tram almost overnight.", a: ["image"], trap: "Paragraph C: 'the image of the tram changed'. The summary copies the sentence but drops the middle words - scan for 'changed almost overnight'.", anchor: { p: 2, quote: "the image of the tram changed almost overnight" } },
        { n: 30, type: "text", q: "Unlike bus routes, tram routes cannot easily be ______.", a: ["cancelled"], trap: "Paragraph E: a route 'cannot quietly be cancelled next year'. The word is cancelled - 'removed' appears in A but does not fit this sentence's grammar.", anchor: { p: 4, quote: "cannot quietly be cancelled" } },
        { n: 31, type: "mcq", q: "Why did cities remove their trams in the twentieth century?", opts: ["Trams were too expensive to build.", "Cars and buses seemed more modern.", "Trams could not carry many passengers."], a: 1, trap: "Expense is the argument in D about BUILDING tramways today, not why they were removed. The removal reason is in A: cars and buses seemed modern and flexible.", anchor: { p: 0, quote: "Cars and buses seemed modern and flexible" } },
        { n: 32, type: "mcq", q: "Cities that kept their trams", opts: ["had cleaner air than other cities.", "removed them later anyway.", "built the first modern tramway."], a: 0, trap: "Zurich and Melbourne 'avoided the worst of the traffic jams that filled other cities with noise and polluted air' - so by comparison their air was cleaner. The first modern tramway was Nantes (C), not a keeper city.", anchor: { p: 1, quote: "avoided the worst of the traffic jams" } },
        { n: 33, type: "mcq", q: "The Nantes tramway was surprising because", opts: ["it was designed by famous architects.", "more people used it than expected.", "it opened earlier than planned."], a: 1, trap: "Famous architects belong to Strasbourg, the NEXT city. Nantes surprised people with passenger numbers 30 percent higher than predicted.", anchor: { p: 2, quote: "passenger numbers were 30 percent higher than predicted" } },
        { n: 34, type: "mcq", q: "The Edinburgh example is used to show that tram projects can", opts: ["anger local people permanently.", "go far beyond their planned cost.", "be cancelled by the government."], a: 1, trap: "Edinburgh finished late and cost 'nearly double the original budget'. Shopkeepers' anger is a general point; the Edinburgh detail is about cost and time.", anchor: { p: 3, quote: "cost nearly double the original budget" } },
        { n: 35, type: "mcq", q: "Businesses like tram routes because", opts: ["trams last thirty years.", "the routes are permanent.", "buses are unreliable."], a: 1, trap: "The thirty-year life is about the VEHICLES (E, first half). Businesses invest because the route cannot be cancelled - permanence is their reason.", anchor: { p: 4, quote: "because the route cannot quietly be cancelled" } },
        { n: 36, type: "short", q: "In which year did Nantes open its modern tramway?", a: ["1985"], trap: "1985 = Nantes; 1994 = Strasbourg. Two French cities, two dates - match the city first.", anchor: { p: 2, quote: "In 1985, Nantes opened" } },
        { n: 37, type: "short", q: "How many years does a typical tram last? (Give the range as written, e.g. 'X to Y years' → write the two numbers.)", a: ["thirty to forty", "30 to 40", "thirty to forty years"], trap: "Paragraph E: 'a tram lasts thirty to forty years' - while buses need replacing every twelve years. The twelve is the bus number, planted as a distractor.", anchor: { p: 4, quote: "a tram lasts thirty to forty years" } },
        { n: 38, type: "short", q: "In which city do trams take power from a rail in the ground?", a: ["bordeaux"], trap: "Bordeaux is the ground-rail city. Battery trams are 'elsewhere' - no city is named for them.", anchor: { p: 5, quote: "In Bordeaux, trams take power from a rail in the ground" } },
        { n: 39, type: "short", q: "What do battery trams do at stops?", a: ["recharge"], trap: "One word from the text: 'recharge at stops'. They run several kilometres from the wires first - the question asks only what happens AT stops.", anchor: { p: 5, quote: "recharge at stops" } },
        { n: 40, type: "short", q: "More than how many cities operate tramways today?", a: ["400"], trap: "Final paragraph: 'more than 400 cities'. Do not confuse it with the 150 cars or the £375 million - every number in a text belongs to exactly one fact.", anchor: { p: 6, quote: "more than 400 cities operate tramways" } }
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
        { range: [5, 10], type: "text", instr: "Complete the membership form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "Peak Climbing Centre - Membership Form" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "Sara wants to join mainly because she", opts: ["wants to lose weight.", "is training for a competition.", "wants an indoor activity for winter."], a: 2, trap: "Weight and competition are both mentioned and rejected. Her real reason is winter: her usual sport, cycling, is impossible in the snow.", anchor: 4 },
        { n: 2, type: "mcq", q: "The beginners' course runs on", opts: ["Monday and Wednesday.", "Tuesday and Thursday.", "Saturday and Sunday."], a: 0, trap: "All three pairs are named. The weekend course is full and the Tuesday course is for improvers - beginners are Monday and Wednesday.", anchor: 5 },
        { n: 3, type: "mcq", q: "Sara decides to start", opts: ["this week.", "next week.", "next month."], a: 1, trap: "She wants to start this week, but the instructor says the group is full until next week. What she wants vs what is possible - the answer is what is agreed.", anchor: 6 },
        { n: 4, type: "mcq", q: "Climbing shoes", opts: ["must be bought at the centre.", "can be borrowed free the first time.", "are included in the course price forever."], a: 1, trap: "Free only the FIRST time - after that you rent or buy. 'Forever' is the trap word in option C.", anchor: 7 },
        { n: 5, type: "text", label: "Full name:", a: ["sara lindqvist", "lindqvist"], trap: "The surname is spelled L-I-N-D-Q-V-I-S-T. Unusual spellings are always spelled out - copy them exactly.", anchor: 8 },
        { n: 6, type: "text", label: "Age:", a: ["19", "nineteen"], trap: "Her brother is 17 and cannot join alone; Sara herself is 19. Two ages - match the age to the right person.", anchor: 9 },
        { n: 7, type: "text", label: "Course fee (£):", a: ["60", "£60"], trap: "£75 is the normal fee; students pay £60, and Sara is a student. Price traps always give you two numbers.", anchor: 10 },
        { n: 8, type: "text", label: "Session starts at:", a: ["6.30", "6:30", "1830"], trap: "The centre opens at 6.00 and the warm-up is at 6.15 - the session itself starts at 6.30.", anchor: 11 },
        { n: 9, type: "text", label: "Locker number:", a: ["12", "twelve"], trap: "Locker 21 is broken; she is given locker 12. The broken one is the distractor.", anchor: 12 },
        { n: 10, type: "text", label: "Bring a ______ for the locker.", a: ["padlock", "lock"], trap: "Towels and water bottles are provided. The one thing to bring is a padlock.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a woman and an instructor at a climbing centre. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "m", text: "Peak Climbing Centre. Can I help you?" },
        { t: "speech", sp: "f", text: "I hope so. I usually cycle, but in winter the snow makes that impossible, so I am looking for an indoor activity. I am not training for a competition, and it is not about losing weight - I just want to stay active." },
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
        { t: "speech", sp: "m", text: "Of course. Locker twenty-one is broken, so take locker twelve. Please bring your own padlock - we provide towels and water." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A farmers' market talk",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "Which stall sells each item? Choose A (the bakery stall), B (the cheese stall) or C (the flower stall) next to Questions 16-20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "The market is held", opts: ["every day.", "on Saturdays only.", "on Saturdays and Sundays."], a: 2, trap: "It used to be Saturdays only - the speaker says it NOW runs on Sundays too. Old information vs new information is a classic trap.", anchor: 4 },
        { n: 12, type: "mcq", q: "The market started in", opts: ["1998.", "2005.", "2012."], a: 1, trap: "1998 was the first food fair in the town; 2012 was when the market moved. The market itself started in 2005.", anchor: 5 },
        { n: 13, type: "mcq", q: "Parking at the market is", opts: ["free before 9 a.m.", "always £2.", "only for stall holders."], a: 0, trap: "£2 is the normal price - but before 9 a.m. it is free. Time conditions change prices.", anchor: 6 },
        { n: 14, type: "mcq", q: "The cooking demonstration is at", opts: ["10 a.m.", "11.30 a.m.", "1 p.m."], a: 1, trap: "The children's activity is at 10 and the music at 1. The cooking is at 11.30 - three times, three events.", anchor: 7 },
        { n: 15, type: "mcq", q: "Visitors should bring their own", opts: ["chairs.", "bags.", "cups."], a: 1, trap: "Chairs are provided and cups are sold at the coffee stall. Bags are the thing to bring, because stalls no longer give plastic ones.", anchor: 8 },
        { n: 16, type: "match", q: "Sourdough bread", opts: ["the bakery stall", "the cheese stall", "the flower stall"], a: 0, trap: "Bread is at the bakery stall - but listen carefully: the cheese stall also sells bread rolls for its tastings. The sourdough loaves are bakery only.", anchor: 10 },
        { n: 17, type: "match", q: "Goat's cheese", opts: ["the bakery stall", "the cheese stall", "the flower stall"], a: 1, trap: "Straightforward - but note the flower stall sells cheese-shaped soap! The real goat's cheese is at the cheese stall.", anchor: 10 },
        { n: 18, type: "match", q: "Dried lavender", opts: ["the bakery stall", "the cheese stall", "the flower stall"], a: 2, trap: "Lavender is a flower product - flower stall. The bakery uses lavender in one cake, but does not sell the dried bunches.", anchor: 11 },
        { n: 19, type: "match", q: "Honey cakes", opts: ["the bakery stall", "the cheese stall", "the flower stall"], a: 0, trap: "Honey comes from the farm stall, but the cakes are baked and sold by the bakery stall. Ingredient source vs seller - the question asks who SELLS it.", anchor: 11 },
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
        { t: "speech", sp: "f", text: "Please bring your own bags - our stalls no longer give out plastic bags. Chairs are provided near the stage, and the coffee stall sells reusable cups." },
        { t: "instruct", text: "Now let me tell you about three of our stalls." },
        { t: "speech", sp: "f", text: "The bakery stall sells wonderful sourdough bread and honey cakes - the honey comes from a local farm, but the cakes are baked by the bakery team. The cheese stall, next door, is famous for its goat's cheese, and it also offers bread rolls with its tastings." },
        { t: "speech", sp: "f", text: "Finally, the flower stall sells dried lavender bunches - the bakery uses lavender in one cake, but the bunches are only sold here. And children love the flower stall's cheese-shaped soap - it looks exactly like cheese, but please do not eat it!" },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Planning a school science fair project",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who suggests each idea? Choose A (Mia), B (Leo) or C (their teacher) next to Questions 26-30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "Their project is about", opts: ["growing plants without soil.", "building a robot.", "cleaning river water."], a: 0, trap: "The robot was last year's project and the river was another team's idea. Their project is plants without soil.", anchor: 4 },
        { n: 22, type: "mcq", q: "They chose the topic because", opts: ["it is cheap to do.", "the teacher required it.", "it won a prize last year."], a: 0, trap: "The teacher suggested two topics; this one they chose themselves because it costs almost nothing. 'Required' is the opposite of what happened.", anchor: 5 },
        { n: 23, type: "mcq", q: "The fair is on", opts: ["the 3rd of May.", "the 10th of May.", "the 17th of May."], a: 1, trap: "Self-correction: the teacher first says the 3rd, then corrects it to the 10th. The 17th is the results day.", anchor: 6 },
        { n: 24, type: "mcq", q: "Their display board must be", opts: ["A3 size.", "one metre wide.", "as tall as possible."], a: 1, trap: "A3 is the size of the REPORT pages. The board rule is one metre wide - match the measurement to the right object.", anchor: 7 },
        { n: 25, type: "mcq", q: "They will get the seeds from", opts: ["the school garden.", "a shop in town.", "Leo's grandmother."], a: 2, trap: "The school garden has no seeds left and the shop is too expensive. Leo's grandmother provides them.", anchor: 8 },
        { n: 26, type: "match", q: "Using coloured lights", opts: ["Mia", "Leo", "their teacher"], a: 1, trap: "Leo suggests coloured lights because he has some at home. Mia wanted plain white light only.", anchor: 10 },
        { n: 27, type: "match", q: "Keeping a daily photo diary", opts: ["Mia", "Leo", "their teacher"], a: 0, trap: "The photo diary is Mia's idea - she has the camera. Leo wanted a written diary instead.", anchor: 10 },
        { n: 28, type: "match", q: "Testing three different liquids", opts: ["Mia", "Leo", "their teacher"], a: 2, trap: "The three-liquids test is the teacher's suggestion to make the project 'real science'. The students wanted just water.", anchor: 11 },
        { n: 29, type: "match", q: "Making a model of the roots", opts: ["Mia", "Leo", "their teacher"], a: 0, trap: "Mia offers to build the root model from wire. Leo says models are boring - but he does not have to build it.", anchor: 11 },
        { n: 30, type: "match", q: "Inviting a farmer to the fair", opts: ["Mia", "Leo", "their teacher"], a: 2, trap: "Inviting the farmer is the teacher's idea at the very end. End-of-conversation suggestions are easy to miss - keep listening.", anchor: 12 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two students, Mia and Leo, talking to their teacher about a science fair project. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "f2", text: "Our project this year is growing plants without soil. Last year we built a robot, and the river-cleaning project is another team's, not ours." },
        { t: "speech", sp: "f", text: "And why this topic? I suggested two others." },
        { t: "speech", sp: "m2", text: "Honestly, because it costs almost nothing. We chose it ourselves - it was not required." },
        { t: "speech", sp: "f", text: "Good. Now, the fair is on the third of May - no wait, it has been moved. The fair is on the tenth of May, and the results are announced on the seventeenth." },
        { t: "speech", sp: "f", text: "Remember the rules: your report pages are A3, and your display board must be exactly one metre wide - no wider." },
        { t: "speech", sp: "f2", text: "Where will we get seeds? The school garden has none left, and the shop in town is expensive." },
        { t: "speech", sp: "m2", text: "My grandmother has plenty. She will give us the seeds." },
        { t: "speech", sp: "f", text: "Excellent. Any special ideas?" },
        { t: "speech", sp: "m2", text: "I have coloured lights at home - let us use coloured lights for some plants. Mia wanted only white light, but colour is more interesting." },
        { t: "speech", sp: "f2", text: "And I will keep a daily photo diary - I have a camera. Leo wanted a written diary, but photos show growth better. I will also make a model of the roots from wire." },
        { t: "speech", sp: "f", text: "Good ideas. One more from me: test three different liquids, not just water - that makes it real science. And I suggest we invite a local farmer to the fair to see your work." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: The history of chocolate",
      groups: [
        { range: [31, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "The History of Chocolate - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "Chocolate first came from Central and South ______.", a: ["america"], trap: "Africa is where most cocoa grows TODAY. The origin is America - the question asks where it FIRST came from.", anchor: 4 },
        { n: 32, type: "text", label: "The Maya used cocoa beans as ______.", a: ["money", "currency"], trap: "They drank chocolate and traded with beans - the beans were used as money. Drinks are mentioned, but the note asks what the BEANS were used as.", anchor: 5 },
        { n: 33, type: "text", label: "The first chocolate drink in Europe was bitter and ______.", a: ["spicy"], trap: "Sweet came later, when sugar was added. The FIRST drink was bitter and spicy - time order decides.", anchor: 6 },
        { n: 34, type: "text", label: "In the 1800s, a machine separated cocoa ______ from the beans.", a: ["butter"], trap: "The press separated cocoa butter from the powder. Both words appear - the note's verb 'separated' points to butter.", anchor: 7 },
        { n: 35, type: "text", label: "The first chocolate bar was made in ______.", a: ["1847"], trap: "1875 is milk chocolate; 1847 is the first bar. Two dates again - match the event.", anchor: 8 },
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
        { t: "speech", sp: "m", text: "The Maya drank a cocoa drink at ceremonies - and they also used the beans as money, trading them in markets like coins." },
        { t: "speech", sp: "m", text: "When chocolate reached Europe in the 1500s, the first chocolate drink was bitter and spicy. Only later did Europeans add sugar and make it sweet." },
        { t: "speech", sp: "m", text: "In the 1800s, a new machine - a press - separated cocoa butter from the beans, leaving a dry powder. Solid chocolate became possible." },
        { t: "speech", sp: "m", text: "The first chocolate bar was made in 1847 in England. Milk chocolate came later, in 1875." },
        { t: "speech", sp: "m", text: "Milk chocolate was invented in Switzerland, by Daniel Peter - Belgium became famous for chocolate shops, but the invention was Swiss." },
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
        { tag: "B", text: "At first, only the address could be written on the back of the card; the message had to squeeze onto the front, around the picture. This rule produced the tiny, crowded handwriting seen on early cards. In 1902 Britain became the first country to allow the now-familiar divided back - address on the right, message on the left - and other countries quickly copied the design." },
        { tag: "C", text: "The years before the First World War are called the golden age of the postcard. Some towns had six postal deliveries a day, so a card posted in the morning could invite a friend to tea the same afternoon - the text message of its time. Collecting cards became a national hobby, and publishers produced cards for every possible occasion, including birthdays, jokes and even advertisements." },
        { tag: "D", text: "War changed the postcard's job. Soldiers at the front were given free postcards to send home, and governments quickly realised the cards could carry encouraging messages and images. Families treasured these cards as proof that a son or husband was alive, and many were kept for decades in drawers and albums." },
        { tag: "E", text: "After the war, the telephone slowly took over the postcard's everyday role, but the holiday postcard survived. Seaside towns sold bright cards showing beaches and hotels, and sending them became part of the holiday itself - a small proof that you had been there, and that the weather was, as everyone wrote, lovely." },
        { tag: "F", text: "Today the postcard is enjoying an unexpected second life. Online communities swap cards with strangers around the world, and millions of cards are registered and tracked as they travel. In an age of instant messages that vanish, a card that takes two weeks to arrive - carrying a real stamp and a stranger's handwriting - feels strangely precious." }
      ],
      headings: ["i. A wartime duty", "ii. The back of the card causes problems", "iii. A cheap idea travels fast", "iv. The card as a holiday ritual", "v. Why the postcard disappeared forever", "vi. Six deliveries a day", "vii. A surprising return", "viii. The first cards in Germany", "ix. Cards become collectable money"],
      groups: [
        { range: [1, 6], type: "headings", instr: "Choose the correct heading for each paragraph from the list of headings." },
        { range: [7, 10], type: "tfng", instr: "Do the following statements agree with the information given in the text? Write TRUE, FALSE or NOT GIVEN." },
        { range: [11, 13], type: "text", instr: "Complete the summary below. Choose ONE WORD from the text for each answer." }
      ],
      questions: [
        { n: 1, type: "headings", q: "Paragraph A", a: 2, trap: "The paragraph is about a cheap new idea spreading fast. Heading viii ('first cards in Germany') is wrong - the idea was Austrian; Germany is only listed as a country it spread to.", anchor: { p: 0 } },
        { n: 2, type: "headings", q: "Paragraph B", a: 1, trap: "The whole paragraph is about the problem of writing on the back and the divided-back solution - heading ii.", anchor: { p: 1 } },
        { n: 3, type: "headings", q: "Paragraph C", a: 5, trap: "Collecting is mentioned (ix is tempting) but the paragraph's centre is the six deliveries a day and same-day messages - heading vi.", anchor: { p: 2 } },
        { n: 4, type: "headings", q: "Paragraph D", a: 0, trap: "Soldiers, free cards, proof of life - the postcard's wartime duty, heading i.", anchor: { p: 3 } },
        { n: 5, type: "headings", q: "Paragraph E", a: 3, trap: "Heading v claims the postcard disappeared forever - the paragraph says the holiday card SURVIVED. The ritual is heading iv.", anchor: { p: 4 } },
        { n: 6, type: "headings", q: "Paragraph F", a: 6, trap: "An 'unexpected second life' - a surprising return, heading vii.", anchor: { p: 5 } },
        { n: 7, type: "tfng", q: "The postcard was invented in Germany.", a: "FALSE", trap: "It was invented in Austria (1869). Germany is named only as an early adopter - a place-name swap.", anchor: { p: 0, quote: "born in Austria in 1869" } },
        { n: 8, type: "tfng", q: "Britain was the first country to allow messages on the back of postcards.", a: "TRUE", trap: "Stated directly: in 1902 Britain became the first country to allow the divided back.", anchor: { p: 1, quote: "Britain became the first country to allow the now-familiar divided back" } },
        { n: 9, type: "tfng", q: "Soldiers had to pay for the postcards they sent home.", a: "FALSE", trap: "The text says soldiers were GIVEN FREE postcards. The statement flips the fact.", anchor: { p: 3, quote: "given free postcards to send home" } },
        { n: 10, type: "tfng", q: "Postcard collecting was more popular in Britain than in Germany.", a: "NOT GIVEN", trap: "Collecting is described as 'a national hobby' without comparing countries. No comparison is made - NOT GIVEN.", anchor: { p: 2 } },
        { n: 11, type: "text", q: "Summary: Early postcards were cheaper than a ______, which helped them spread quickly.", a: ["letter"], trap: "Paragraph A: 'for less than the price of a letter'. The summary paraphrases 'less than the price of' as 'cheaper than'.", anchor: { p: 0, quote: "less than the price of a letter" } },
        { n: 12, type: "text", q: "During the golden age, a card posted in the morning could invite a friend to ______ the same afternoon.", a: ["tea"], trap: "A very British detail: 'invite a friend to tea'. It is stated plainly in paragraph C - find the matching sentence.", anchor: { p: 2, quote: "invite a friend to tea" } },
        { n: 13, type: "text", q: "Modern card-swapping communities register and ______ cards as they travel.", a: ["track"], trap: "The text says cards 'are registered and tracked'. The summary uses the active form - the verb is track.", anchor: { p: 5, quote: "registered and tracked as they travel" } }
      ]
    },
    {
      no: 2, range: [14, 26], title: "Gardens on the Roof",
      paras: [
        { tag: "A", text: "Look down on any modern city from the air and you will see a desert of grey roofs. Yet a growing number of those roofs are turning green. Rooftop gardens - soil, plants and even small trees on top of buildings - have moved from architects' experiments to normal practice in cities from Toronto to Tokyo." },
        { tag: "B", text: "The environmental argument is strong. A green roof absorbs rainwater that would otherwise rush into drains, and in heavy storms this can cut the water leaving a building by more than half. Plants also cool the air around them: on a hot day, a planted roof can be 30 degrees cooler on its surface than a black roof, and the rooms below need far less air conditioning." },
        { tag: "C", text: "Food is the second argument. City farms on roofs now supply restaurants and markets with vegetables that travel metres rather than miles. Because the produce is picked in the morning and sold the same day, it is fresher than anything a supermarket can offer - and customers, restaurants report, are willing to pay more for it." },
        { tag: "D", text: "There are real obstacles. Soil and water are heavy, so many older buildings simply cannot carry a garden without expensive strengthening. Waterproofing must be perfect, because a leak under half a metre of soil is a builder's nightmare. And someone must actually garden: a neglected green roof quickly becomes a brown one." },
        { tag: "E", text: "Governments have begun to push. Toronto was the first North American city to require green roofs on large new buildings, and several European cities now pay part of the cost for owners who plant their roofs. Supporters say the next step is to treat roofs as public space - the 'fifth façade' of the city - rather than wasted area." }
      ],
      groups: [
        { range: [14, 18], type: "matchinginfo", instr: "Which paragraph contains the following information? Choose the correct letter, A-E." },
        { range: [19, 22], type: "mcq", instr: "Choose the correct answer." },
        { range: [23, 26], type: "ynng", instr: "Do the following statements agree with the views of the writer? Write YES, NO or NOT GIVEN." }
      ],
      questions: [
        { n: 14, type: "matchinginfo", q: "a comparison of roof temperatures", a: "B", trap: "Only B compares temperatures (30 degrees cooler). A also mentions roofs from the air - but no temperatures.", anchor: { p: 1, quote: "30 degrees cooler on its surface" } },
        { n: 15, type: "matchinginfo", q: "a reason customers pay extra", a: "C", trap: "Restaurants report customers pay more because the food is fresher - paragraph C. Money also appears in D (costs), but that is about building, not customers.", anchor: { p: 2, quote: "willing to pay more for it" } },
        { n: 16, type: "matchinginfo", q: "a problem caused by the weight of gardens", a: "D", trap: "Paragraph D: soil and water are heavy and older buildings cannot carry them. Weight is the key word.", anchor: { p: 3, quote: "Soil and water are heavy" } },
        { n: 17, type: "matchinginfo", q: "a city that made green roofs compulsory", a: "E", trap: "Toronto 'require green roofs on large new buildings' - paragraph E. Toronto is also named in A as a place with gardens, but the LAW is in E.", anchor: { p: 4, quote: "require green roofs on large new buildings" } },
        { n: 18, type: "matchinginfo", q: "an effect on the water system during storms", a: "B", trap: "Rainwater rushing into drains is reduced by more than half - paragraph B's storm point.", anchor: { p: 1, quote: "cut the water leaving a building by more than half" } },
        { n: 19, type: "mcq", q: "A planted roof helps the rooms below because it", opts: ["blocks all sunlight.", "reduces the need for cooling.", "collects drinking water."], a: 1, trap: "The text says rooms need 'far less air conditioning' - reduced cooling. Drinking water is never claimed; the rainwater goes to drains more slowly, not into taps.", anchor: { p: 1, quote: "the rooms below need far less air conditioning" } },
        { n: 20, type: "mcq", q: "Roof vegetables are popular with restaurants because they are", opts: ["cheaper than supermarket food.", "grown without soil.", "extremely fresh."], a: 2, trap: "Customers pay MORE, not less - so 'cheaper' is backwards. Freshness is the stated reason.", anchor: { p: 2, quote: "it is fresher than anything a supermarket can offer" } },
        { n: 21, type: "mcq", q: "A leaking green roof is a serious problem because", opts: ["the water is dirty.", "the leak is under deep soil.", "plants die quickly."], a: 1, trap: "'A leak under half a metre of soil is a builder's nightmare' - depth of soil is the reason. Plant death belongs to the neglect point, a different sentence.", anchor: { p: 3, quote: "a leak under half a metre of soil" } },
        { n: 22, type: "mcq", q: "Some European cities help owners by", opts: ["building the gardens for them.", "paying part of the cost.", "training their gardeners."], a: 1, trap: "They 'pay part of the cost'. Building and training are invented helpers - plausible, but not in the text.", anchor: { p: 4, quote: "pay part of the cost for owners who plant their roofs" } },
        { n: 23, type: "ynng", q: "Rooftop gardens should be seen as part of the city's public space.", a: "YES", trap: "Supporters (whose view the writer presents approvingly) say roofs should be treated as public space - the 'fifth façade'.", anchor: { p: 4, quote: "treat roofs as public space" } },
        { n: 24, type: "ynng", q: "Every building in a city can support a green roof.", a: "NO", trap: "Paragraph D directly contradicts this: many older buildings cannot carry a garden without strengthening.", anchor: { p: 3, quote: "many older buildings simply cannot carry a garden" } },
        { n: 25, type: "ynng", q: "Green roofs are more popular in Tokyo than in Toronto.", a: "NOT GIVEN", trap: "Both cities are named as places where gardens exist - but their popularity is never compared.", anchor: { p: 0 } },
        { n: 26, type: "ynng", q: "Neglected rooftop gardens lose their benefits.", a: "YES", trap: "'A neglected green roof quickly becomes a brown one' - the writer's clear view is that upkeep is essential to keep the benefits.", anchor: { p: 3, quote: "a neglected green roof quickly becomes a brown one" } }
      ]
    },
    {
      no: 3, range: [27, 40], title: "The Bicycle: A Simple Machine That Changed the World",
      paras: [
        { tag: "A", text: "The first machine we can call a bicycle appeared in 1817: a wooden frame with two wheels, no pedals, and a rider who pushed himself along with his feet. It was heavy and slow, but it proved a thrilling idea - a person, balanced on two wheels, could travel three times faster than walking, using no horse and no fuel." },
        { tag: "B", text: "Pedals arrived in the 1860s, fixed to the front wheel. To go faster, makers simply made the front wheel bigger - which produced the famous 'penny-farthing', with a front wheel up to 1.5 metres high. Riding one required skill and courage: a stop too sudden, and the rider flew over the top, a crash known cheerfully as a 'header'." },
        { tag: "C", text: "The breakthrough came in 1885 with the 'safety bicycle': two equal wheels, pedals driving the back wheel by a chain, and brakes a rider could trust. Within five years, the pneumatic tyre - a tube filled with air, invented by John Boyd Dunlop for his son's tricycle - made the ride comfortable as well. The modern bicycle was complete, and its design has barely changed since." },
        { tag: "D", text: "The effects reached far beyond transport. For women, the bicycle meant freedom: they could travel alone, wear practical clothes instead of heavy skirts, and visit friends without permission. 'It has done more to free women than anything else in the world,' said the American reformer Susan B. Anthony in 1896. Map-makers, too, had to work harder - cyclists demanded good maps and smooth roads years before car drivers did." },
        { tag: "E", text: "The bicycle also built the car industry. Many early car makers began as bicycle firms, and the skills of the bicycle workshop - light tubes, ball bearings, chains and gears - passed directly into the first cars and even into the Wright brothers' first aeroplane, which was built in a bicycle shop." },
        { tag: "F", text: "Today there are roughly a billion bicycles in the world - about twice the number of cars. The Netherlands leads the way: around a quarter of all journeys there are made by bike, and the average Dutch person cycles about 900 kilometres a year. In a world worried about air and health, the oldest machine of the modern age is suddenly the most modern of all." }
      ],
      groups: [
        { range: [27, 30], type: "text", instr: "Complete the sentences below. Choose ONE WORD from the text for each answer." },
        { range: [31, 35], type: "mcq", instr: "Choose the correct answer." },
        { range: [36, 40], type: "short", instr: "Answer the questions below. Choose ONE WORD AND/OR A NUMBER from the text for each answer." }
      ],
      questions: [
        { n: 27, type: "text", q: "The rider of the 1817 machine moved it by pushing with his ______.", a: ["feet"], trap: "No pedals - he pushed with his feet. 'Hands' is the guess most people make; the text says feet.", anchor: { p: 0, quote: "pushed himself along with his feet" } },
        { n: 28, type: "text", q: "On a penny-farthing, a sudden stop could throw the rider over the ______.", a: ["top"], trap: "The crash is described as flying 'over the top'. The word needed is top.", anchor: { p: 1, quote: "the rider flew over the top" } },
        { n: 29, type: "text", q: "On the safety bicycle, the back wheel was driven by a ______.", a: ["chain"], trap: "Pedals + chain drive the back wheel. 'Chain' is the mechanism word in paragraph C.", anchor: { p: 2, quote: "pedals driving the back wheel by a chain" } },
        { n: 30, type: "text", q: "Dunlop invented the air-filled tyre for his son's ______.", a: ["tricycle"], trap: "Not a bicycle - a tricycle. The detail is small and easy to misread under time pressure.", anchor: { p: 2, quote: "invented by John Boyd Dunlop for his son's tricycle" } },
        { n: 31, type: "mcq", q: "The first bicycle was important because it showed that a person could", opts: ["ride without any practice.", "travel much faster than on foot.", "carry heavy loads."], a: 1, trap: "'Three times faster than walking' is the point of paragraph A. Loads are never mentioned.", anchor: { p: 0, quote: "travel three times faster than walking" } },
        { n: 32, type: "mcq", q: "Makers enlarged the front wheel in order to", opts: ["make the bicycle safer.", "increase its speed.", "make it easier to stop."], a: 1, trap: "'To go faster, makers simply made the front wheel bigger.' Safety is the opposite - the big wheel caused the crashes.", anchor: { p: 1, quote: "To go faster, makers simply made the front wheel bigger" } },
        { n: 33, type: "mcq", q: "The safety bicycle was a breakthrough mainly because of its", opts: ["equal wheels and reliable brakes.", "wooden frame.", "air-filled tyres."], a: 0, trap: "The tyres came within five years AFTER, as a separate improvement. The breakthrough itself = equal wheels, chain drive, trustworthy brakes.", anchor: { p: 2, quote: "two equal wheels, pedals driving the back wheel by a chain, and brakes a rider could trust" } },
        { n: 34, type: "mcq", q: "According to Susan B. Anthony, the bicycle gave women", opts: ["better health.", "more freedom.", "new jobs."], a: 1, trap: "Her quote is about freeing women - freedom. Health and jobs belong to other parts of the text (or nowhere).", anchor: { p: 3, quote: "It has done more to free women than anything else in the world" } },
        { n: 35, type: "mcq", q: "The first aeroplane was built", opts: ["by two car makers.", "in a bicycle workshop.", "in the Netherlands."], a: 1, trap: "The Wright brothers built it in their bicycle shop. Car makers are the previous sentence's subject - a topic-swap distractor.", anchor: { p: 4, quote: "built in a bicycle shop" } },
        { n: 36, type: "short", q: "In what year did the safety bicycle appear?", a: ["1885"], trap: "1885 = safety bicycle; 1817 = first machine; 1860s = pedals. Match the date to the machine.", anchor: { p: 2, quote: "The breakthrough came in 1885" } },
        { n: 37, type: "short", q: "How high could a penny-farthing's front wheel be? (Write the measurement as in the text.)", a: ["1.5 metres", "1.5", "1.5 metres high"], trap: "'Up to 1.5 metres high.' Other numbers (three times faster, a billion bikes) belong to other facts.", anchor: { p: 1, quote: "a front wheel up to 1.5 metres high" } },
        { n: 38, type: "short", q: "Roughly how many bicycles are there in the world today?", a: ["a billion", "one billion", "1 billion", "billion"], trap: "Paragraph F: 'roughly a billion bicycles - about twice the number of cars'. The 'twice' describes cars, not the count.", anchor: { p: 5, quote: "roughly a billion bicycles in the world" } },
        { n: 39, type: "short", q: "In which country is about a quarter of all journeys made by bicycle?", a: ["netherlands", "the netherlands", "holland"], trap: "The Netherlands. Other countries are named earlier (America, and Dunlop's story) - the quarter-of-journeys fact belongs to the Netherlands.", anchor: { p: 5, quote: "The Netherlands leads the way: around a quarter of all journeys" } },
        { n: 40, type: "short", q: "About how many kilometres a year does the average Dutch person cycle?", a: ["900", "900 kilometres"], trap: "900 kilometres a year - the last number in the text, attached to the average Dutch person.", anchor: { p: 5, quote: "cycles about 900 kilometres a year" } }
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
        { range: [5, 10], type: "text", instr: "Complete the booking details below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "Rail Booking - Customer Details" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "David is travelling to", opts: ["Bristol.", "Bath.", "Cardiff."], a: 1, trap: "He works in Bristol and his sister lives in Cardiff - but this trip is to Bath, to visit a friend. Three cities, three different reasons.", anchor: 4 },
        { n: 2, type: "mcq", q: "He wants to travel on", opts: ["Friday morning.", "Friday evening.", "Saturday morning."], a: 2, trap: "Friday evening is fully booked and Friday morning he is at work. Saturday morning is what is agreed - not what he first asked for.", anchor: 5 },
        { n: 3, type: "mcq", q: "He chooses the cheaper ticket because it", opts: ["is faster.", "does not allow changes.", "includes a seat reservation."], a: 1, trap: "The flexible ticket allows changes; the cheaper one does not. The clerk explains the restriction - listen for what the cheap ticket CANNOT do.", anchor: 6 },
        { n: 4, type: "mcq", q: "David will pay by", opts: ["cash.", "card.", "cheque."], a: 1, trap: "He asks about cash and cheques; the clerk accepts cards only, and he agrees to pay by card.", anchor: 7 },
        { n: 5, type: "text", label: "Surname:", a: ["okonkwo"], trap: "The name is spelled O-K-O-N-K-W-O. Spelled-out names must be copied exactly.", anchor: 8 },
        { n: 6, type: "text", label: "Train departs at:", a: ["9.45", "9:45", "0945"], trap: "The 8.45 is full and the 10.45 is too late. His train is the 9.45.", anchor: 9 },
        { n: 7, type: "text", label: "Platform:", a: ["7", "seven"], trap: "Platform 11 is for the Bristol train; the Bath train leaves from platform 7.", anchor: 10 },
        { n: 8, type: "text", label: "Ticket price (£):", a: ["34", "£34", "34.00"], trap: "£48 is the flexible fare; his advance ticket is £34. Two prices - match the ticket he actually buys.", anchor: 11 },
        { n: 9, type: "text", label: "Seat number:", a: ["22a", "22 a"], trap: "Seat 22B is taken by another passenger in the same booking story; David's seat is 22A.", anchor: 12 },
        { n: 10, type: "text", label: "Collect tickets from the ______.", a: ["machine", "ticket machine"], trap: "The ticket office is closed for repairs - he must use the machine. The office is the place you expect, which is exactly why it is the trap.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a customer and a railway booking clerk. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "f", text: "Good afternoon, Central Rail bookings. How can I help?" },
        { t: "speech", sp: "m", text: "Hello. I work in Bristol, and my sister lives in Cardiff, but this trip is different - I need a ticket to Bath, to visit a friend." },
        { t: "speech", sp: "f", text: "Certainly. When would you like to travel?" },
        { t: "speech", sp: "m", text: "Friday evening, if possible. I am at work on Friday morning." },
        { t: "speech", sp: "f", text: "I am sorry, Friday evening is fully booked. The first available seat is Saturday morning." },
        { t: "speech", sp: "m", text: "Saturday morning, then." },
        { t: "speech", sp: "f", text: "There are two fares. The flexible ticket is forty-eight pounds and allows changes. The advance ticket is cheaper, but it does not allow changes at all." },
        { t: "speech", sp: "m", text: "I will take the cheaper advance ticket. Can I pay in cash, or by cheque?" },
        { t: "speech", sp: "f", text: "We accept cards only, I am afraid." },
        { t: "speech", sp: "m", text: "Card is fine. My surname is Okonkwo - O, K, O, N, K, W, O." },
        { t: "speech", sp: "f", text: "Thank you. The eight forty-five train is full, and the ten forty-five may be too late for you, so let us book the nine forty-five." },
        { t: "speech", sp: "m", text: "Nine forty-five is perfect. Which platform?" },
        { t: "speech", sp: "f", text: "Platform eleven is for Bristol. Your Bath train leaves from platform seven." },
        { t: "speech", sp: "m", text: "And the price is forty-eight pounds?" },
        { t: "speech", sp: "f", text: "No - forty-eight is the flexible fare. Your advance ticket is thirty-four pounds." },
        { t: "speech", sp: "m", text: "Can I sit next to the window?" },
        { t: "speech", sp: "f", text: "Seat twenty-two B is already taken, but twenty-two A, the window seat, is free. It is yours." },
        { t: "speech", sp: "m", text: "Where do I collect the tickets - the ticket office?" },
        { t: "speech", sp: "f", text: "The ticket office is closed for repairs this week. Please collect them from the ticket machine at the entrance." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about a city library",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "map", instr: "Label the plan below. Choose the correct letter, A-H, next to Questions 16-20.", map: {
          svg: `<svg viewBox="0 0 640 400" class="mapsvg" role="img" aria-label="Library ground floor plan">
<rect x="10" y="10" width="620" height="380" class="maproom"/><text x="320" y="36" class="maptitle">CITY LIBRARY - GROUND FLOOR</text>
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
        { n: 11, type: "mcq", q: "The new library opened", opts: ["last year.", "two years ago.", "five years ago."], a: 0, trap: "The OLD library closed five years ago and the building work took two years. The new library opened last year - three time facts, three different events.", anchor: 4 },
        { n: 12, type: "mcq", q: "Membership is free for", opts: ["everyone.", "people who live in the city.", "students only."], a: 1, trap: "Students are mentioned as heavy users, not as the free group. Free membership is for city residents; visitors pay.", anchor: 5 },
        { n: 13, type: "mcq", q: "The library closes at", opts: ["8 p.m.", "9 p.m.", "10 p.m."], a: 1, trap: "Self-correction: the speaker says ten, then corrects to nine. Eight is the café's closing time.", anchor: 6 },
        { n: 14, type: "mcq", q: "Story time for children is on", opts: ["Wednesday.", "Friday.", "Saturday."], a: 2, trap: "Wednesday is homework club and Friday is film night. Story time is Saturday morning.", anchor: 7 },
        { n: 15, type: "mcq", q: "Visitors are asked not to", opts: ["talk in the study room.", "bring food into the reading areas.", "use phones anywhere."], a: 1, trap: "Phones are allowed on silent and talking is fine in the café. The rule is about food in the reading areas.", anchor: 8 },
        { n: 16, type: "map", q: "Café", opts: ["A", "B", "C", "D", "E", "F"], a: 1, trap: "The café is B, in the middle at the top - between the children's area and the computer room.", anchor: 10 },
        { n: 17, type: "map", q: "Study Room", opts: ["A", "B", "C", "D", "E", "F"], a: 3, trap: "The study room is D, bottom left - do not confuse it with the main hall in the centre (E).", anchor: 10 },
        { n: 18, type: "map", q: "Computer Room", opts: ["A", "B", "C", "D", "E", "F"], a: 2, trap: "Computers are C, top right corner.", anchor: 11 },
        { n: 19, type: "map", q: "Book Returns", opts: ["A", "B", "C", "D", "E", "F"], a: 5, trap: "Returns is F, bottom right - near the entrance so you can drop books quickly.", anchor: 11 },
        { n: 20, type: "map", q: "Children's Area", opts: ["A", "B", "C", "D", "E", "F"], a: 0, trap: "Children's area is A, top left - the first room you see on entering that side.", anchor: 10 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about a city library. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "f", text: "Welcome to our new city library. The old library closed five years ago, building work took two years, and we finally opened our doors last year." },
        { t: "speech", sp: "f", text: "Membership is free for everyone who lives in the city. Visitors from outside pay a small fee. Students, who use us a lot, follow the same rule as other residents." },
        { t: "speech", sp: "f", text: "We close at ten - no, forgive me, at nine in the evening. The café closes earlier, at eight." },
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
        { range: [26, 30], type: "match", instr: "Who will do each task? Choose A (Priya), B (Tom) or C (both of them) next to Questions 26-30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "Their presentation is about", opts: ["electric cars.", "urban farming.", "wind energy."], a: 1, trap: "Wind energy was their first idea and electric cars is another group's topic. They settled on urban farming.", anchor: 4 },
        { n: 22, type: "mcq", q: "The presentation must last", opts: ["10 minutes.", "15 minutes.", "20 minutes."], a: 1, trap: "Last term's limit was 10 minutes and the exam is 20. This presentation is 15 - old rules vs new rules.", anchor: 5 },
        { n: 23, type: "mcq", q: "They will practise the presentation", opts: ["on Monday.", "on Wednesday.", "on Friday."], a: 1, trap: "Monday Tom has football and Friday is the real presentation day. Practice is Wednesday.", anchor: 6 },
        { n: 24, type: "mcq", q: "The tutor asked them to include more", opts: ["pictures.", "statistics.", "interviews."], a: 1, trap: "They already have pictures and one interview. The tutor's comment was: more statistics.", anchor: 7 },
        { n: 25, type: "mcq", q: "They disagree about", opts: ["the title.", "using video.", "the ending."], a: 1, trap: "They agree quickly on the title and the ending. Video is the disagreement - Priya wants it, Tom does not.", anchor: 8 },
        { n: 26, type: "match", q: "Writing the introduction", opts: ["Priya", "Tom", "both of them"], a: 0, trap: "Priya takes the introduction because she wrote the outline. Tom only offers - listen to who finally agrees to do it.", anchor: 10 },
        { n: 27, type: "match", q: "Finding statistics", opts: ["Priya", "Tom", "both of them"], a: 1, trap: "Tom takes statistics - he is good with numbers. Priya will check them afterwards, but finding them is Tom's job.", anchor: 10 },
        { n: 28, type: "match", q: "Designing the slides", opts: ["Priya", "Tom", "both of them"], a: 2, trap: "Slides are shared - they will design them together on Wednesday. 'Both' answers are easy to miss.", anchor: 11 },
        { n: 29, type: "match", q: "Answering questions at the end", opts: ["Priya", "Tom", "both of them"], a: 2, trap: "They decide to answer questions together, in case one of them gets stuck.", anchor: 11 },
        { n: 30, type: "match", q: "Printing the handouts", opts: ["Priya", "Tom", "both of them"], a: 1, trap: "Tom prints the handouts because the printer is in his building. Priya only designs them - printing is Tom.", anchor: 12 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two students, Priya and Tom, planning a group presentation. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "f2", text: "So, our presentation. We dropped the wind energy idea, and electric cars is the other group's topic - ours is urban farming." },
        { t: "speech", sp: "m2", text: "Right. And remember, last term the limit was ten minutes, but this one must be fifteen. The exam is twenty, but that is different." },
        { t: "speech", sp: "f2", text: "When shall we practise? I cannot do Monday." },
        { t: "speech", sp: "m2", text: "Monday I have football anyway. Friday is the real thing. Let us practise on Wednesday." },
        { t: "speech", sp: "f2", text: "Good. The tutor liked our pictures and the interview, but she said we need more statistics." },
        { t: "speech", sp: "m2", text: "Agreed. We still disagree about one thing though - you want a video in the middle, and I think it is risky." },
        { t: "speech", sp: "f2", text: "We agree on the title and the ending at least. Now tasks. I wrote the outline, so I will write the introduction." },
        { t: "speech", sp: "m2", text: "And I am good with numbers, so I will find the statistics. You can check them later." },
        { t: "speech", sp: "f2", text: "Slides - let us design them together on Wednesday. And questions at the end, we should answer together, in case one of us gets stuck." },
        { t: "speech", sp: "m2", text: "Fine. I will print the handouts too - the printer is in my building. You just design them." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: How bees communicate",
      groups: [
        { range: [31, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "How Bees Communicate - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "A honey bee colony can contain up to ______ bees.", a: ["60000", "60,000", "sixty thousand"], trap: "A small colony has 20,000; a large one up to 60,000. The note says 'up to' - take the maximum, not the first number.", anchor: 4 },
        { n: 32, type: "text", label: "Scout bees search for new sources of ______.", a: ["food", "nectar", "flowers"], trap: "The scouts look for food; water and shelter are needs of the colony but not the scouts' search. The verb 'search for' points to food.", anchor: 5 },
        { n: 33, type: "text", label: "The waggle dance tells other bees the ______ of the food.", a: ["direction"], trap: "The dance gives direction AND distance. The next note takes distance, so this one is direction - read both gaps before answering.", anchor: 6 },
        { n: 34, type: "text", label: "The length of the dance shows the ______ to the food.", a: ["distance"], trap: "Paired with Question 33: angle = direction, length = distance. Swapping them is the designed trap.", anchor: 6 },
        { n: 35, type: "text", label: "If food is near, bees do a ______ dance instead.", a: ["round"], trap: "Two dances: round for near, waggle for far. The note says 'near', so the answer is round.", anchor: 7 },
        { n: 36, type: "text", label: "Bees also communicate using chemical signals called ______.", a: ["pheromones"], trap: "One-word answer from the lecture: pheromones. 'Smells' is the everyday word used in the next sentence, but the technical term is the one the note wants.", anchor: 8 },
        { n: 37, type: "text", label: "The queen's special pheromone keeps the colony ______.", a: ["calm", "together", "united"], trap: "The queen's pheromone keeps the colony calm. Workers staying 'busy' is a different claim in the same sentence area.", anchor: 9 },
        { n: 38, type: "text", label: "Alarmed bees release a pheromone that smells of ______.", a: ["bananas", "banana"], trap: "A famous detail: the alarm smell is like bananas. Lemons are mentioned as a comparison people guess - the lecture says bananas.", anchor: 10 },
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
        { t: "speech", sp: "m", text: "If the food is near the hive, the scout does something simpler - a round dance, going in circles." },
        { t: "speech", sp: "m", text: "Bees also communicate chemically, using signals called pheromones - smells, in everyday language, but each with a precise meaning." },
        { t: "speech", sp: "m", text: "The queen produces a special pheromone that keeps the whole colony calm, while other pheromones keep the workers busy at their tasks." },
        { t: "speech", sp: "m", text: "When bees are alarmed, they release a pheromone that, surprisingly, smells of bananas. People often guess lemons - but it is bananas." },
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
        { tag: "A", text: "For most of history, travellers slept where they could: in monasteries, in private houses, or in rough inns beside the road. The inn was not a business in the modern sense - the innkeeper fed his guests whatever the family was eating, and strangers often shared a bed. Privacy, cleanliness and a bill at the end were ideas that belonged to the future." },
        { tag: "B", text: "The railway changed everything. When trains began carrying thousands of passengers in the 1840s, huge hotels rose beside the stations of industrial cities. These railway hotels were palaces of a new kind: hundreds of rooms, lifts, electric light and dining rooms that could serve five hundred people at once. For the first time, a traveller could expect the same standard of room in a strange city as at home." },
        { tag: "C", text: "One invention mattered more than any other: the private bathroom. Early hotels shared a few bathrooms between floors, and guests queued with their towels. When the American hotelier Ellsworth Statler opened his Buffalo hotel in 1908 with a bathroom in every room, rivals called it madness - the cost would ruin him. Instead it made him rich, because travellers chose his hotel precisely for that luxury, and within twenty years no new hotel dared to open without one." },
        { tag: "D", text: "The twentieth century put the hotel on the road. As families bought cars, the 'motor hotel' - soon shortened to motel - spread across America: a row of rooms around a car park, where you could park outside your own door and leave without ceremony. What the railway hotel did for train passengers, the motel did for drivers, at a tenth of the price." },
        { tag: "E", text: "After the Second World War, American chains carried the hotel around the world. Their promise was sameness: a room in Bangkok would match a room in Boston, with the same bed, the same shower and the same breakfast. Business travellers loved the certainty. Critics complained that the traveller now went everywhere and saw nothing - the hotel had become a bubble that protected guests from the very places they had come to visit." },
        { tag: "F", text: "The newest chapter is a reaction against that sameness. Small 'lifestyle' hotels now compete on difference: local art, neighbourhood food, staff who act as guides rather than servants. At the same time, platforms that let people rent rooms in private homes have forced the big chains to ask what a hotel really is. The answer, after two thousand years, is still changing." }
      ],
      headings: ["i. The bathroom that changed hotels", "ii. Why the first hotels failed", "iii. The car creates a new kind of hotel", "iv. Travelling in the age of the inn", "v. Hotels built for the train age", "vi. The value of being different", "vii. The same room, everywhere on earth", "viii. Hotels and the Second World War"],
      groups: [
        { range: [1, 6], type: "headings", instr: "Choose the correct heading for each paragraph from the list of headings." },
        { range: [7, 10], type: "tfng", instr: "Do the following statements agree with the information given in the text? Write TRUE, FALSE or NOT GIVEN." },
        { range: [11, 13], type: "text", instr: "Complete the summary below. Choose ONE WORD from the text for each answer." }
      ],
      questions: [
        { n: 1, type: "headings", q: "Paragraph A", a: 3, trap: "Paragraph A describes travel in the age of the inn - shared beds, family food. Heading ii ('why the first hotels failed') invents a failure the text never mentions.", anchor: { p: 0 } },
        { n: 2, type: "headings", q: "Paragraph B", a: 4, trap: "Railway hotels beside stations - hotels built for the train age, heading v.", anchor: { p: 1 } },
        { n: 3, type: "headings", q: "Paragraph C", a: 0, trap: "The whole paragraph is the private bathroom story - heading i.", anchor: { p: 2 } },
        { n: 4, type: "headings", q: "Paragraph D", a: 2, trap: "Cars and the motel - heading iii. The war heading (viii) belongs to the NEXT paragraph's opening, not this one.", anchor: { p: 3 } },
        { n: 5, type: "headings", q: "Paragraph E", a: 6, trap: "Chains promising the SAME room everywhere - heading vii.", anchor: { p: 4 } },
        { n: 6, type: "headings", q: "Paragraph F", a: 5, trap: "Small hotels competing on DIFFERENCE - heading vi, 'the value of being different'.", anchor: { p: 5 } },
        { n: 7, type: "tfng", q: "In early inns, guests usually had a private room.", a: "FALSE", trap: "The text says strangers often SHARED a bed. Private rooms are the opposite of the picture given.", anchor: { p: 0, quote: "strangers often shared a bed" } },
        { n: 8, type: "tfng", q: "Statler's rivals believed his Buffalo hotel would fail.", a: "TRUE", trap: "Rivals 'called it madness - the cost would ruin him'. That is a belief the hotel would fail.", anchor: { p: 2, quote: "the cost would ruin him" } },
        { n: 9, type: "tfng", q: "Motels were more expensive than railway hotels.", a: "FALSE", trap: "The motel did the same job 'at a tenth of the price' - far cheaper, not more expensive.", anchor: { p: 3, quote: "at a tenth of the price" } },
        { n: 10, type: "tfng", q: "Business travellers disliked the sameness of chain hotels.", a: "FALSE", trap: "Business travellers LOVED the certainty; it was critics who complained. The statement gives the critics' view to the wrong people.", anchor: { p: 4, quote: "Business travellers loved the certainty" } },
        { n: 11, type: "text", q: "Summary: Railway hotels appeared beside ______ in industrial cities.", a: ["stations"], trap: "Paragraph B: 'huge hotels rose beside the stations'. One word, straight from the text.", anchor: { p: 1, quote: "huge hotels rose beside the stations" } },
        { n: 12, type: "text", q: "Statler's hotel was unusual because every room had its own ______.", a: ["bathroom"], trap: "A bathroom in every room - the paragraph's central invention.", anchor: { p: 2, quote: "a bathroom in every room" } },
        { n: 13, type: "text", q: "The word 'motel' is a shortened form of 'motor ______'.", a: ["hotel"], trap: "'Motor hotel - soon shortened to motel.' The missing word is hotel.", anchor: { p: 3, quote: "the 'motor hotel' - soon shortened to motel" } }
      ]
    },
    {
      no: 2, range: [14, 26], title: "Why Do We Yawn?",
      paras: [
        { tag: "A", text: "Everyone yawns - babies, old people, even fish and snakes. A yawn lasts about six seconds: the mouth opens wide, air rushes in, and for a moment the senses seem to sharpen. Yet for such a familiar act, yawning has kept its secrets well. Scientists still argue about why we do it, and the argument has produced some surprising experiments." },
        { tag: "B", text: "The oldest explanation is also the simplest: we yawn because our blood needs more oxygen, or carries too much carbon dioxide. It sounds sensible, but tests in the 1980s largely killed the idea. Volunteers who breathed extra oxygen yawned just as much, and so did volunteers breathing extra carbon dioxide. If gases controlled yawning, the results should have been very different." },
        { tag: "C", text: "A newer idea says the yawn is a cooling system for the brain. Like a computer, the brain works best within a narrow temperature range, and the rush of air and blood during a yawn may act as a radiator. The theory predicts that people yawn less in cold weather - and studies of pedestrians in winter and summer found exactly that: yawning dropped sharply when the air outside was colder than the body." },
        { tag: "D", text: "Then there is the mystery of the contagious yawn. Reading about yawning - including this sentence - makes about half of all adults yawn. Contagion seems linked to empathy: people who score highly on empathy tests 'catch' yawns most easily, and we catch yawns from friends far more readily than from strangers. Children under about four, whose empathy is still developing, rarely catch yawns at all." },
        { tag: "E", text: "What seems certain is that yawning is connected to change: we yawn when we are waking up, falling asleep, bored, anxious or about to compete. Many Olympic athletes yawn before a race. Rather than a single cause, yawning may be the body's general way of pressing a reset button - shifting the brain from one state to another." }
      ],
      groups: [
        { range: [14, 18], type: "matchinginfo", instr: "Which paragraph contains the following information? Choose the correct letter, A-E." },
        { range: [19, 22], type: "mcq", instr: "Choose the correct answer." },
        { range: [23, 26], type: "ynng", instr: "Do the following statements agree with the views of the writer? Write YES, NO or NOT GIVEN." }
      ],
      questions: [
        { n: 14, type: "matchinginfo", q: "an experiment that disproved an early theory", a: "B", trap: "The 1980s breathing tests are in B - they 'largely killed' the oxygen idea.", anchor: { p: 1, quote: "tests in the 1980s largely killed the idea" } },
        { n: 15, type: "matchinginfo", q: "a comparison between the brain and a machine", a: "C", trap: "'Like a computer, the brain works best...' - paragraph C. Machines are not compared anywhere else.", anchor: { p: 2, quote: "Like a computer, the brain works best" } },
        { n: 16, type: "matchinginfo", q: "a link between yawning and feelings for other people", a: "D", trap: "Empathy - feelings for others - is paragraph D's whole subject.", anchor: { p: 3, quote: "Contagion seems linked to empathy" } },
        { n: 17, type: "matchinginfo", q: "yawning among sportspeople", a: "E", trap: "Olympic athletes yawning before a race - paragraph E.", anchor: { p: 4, quote: "Many Olympic athletes yawn before a race" } },
        { n: 18, type: "matchinginfo", q: "the length of a typical yawn", a: "A", trap: "'A yawn lasts about six seconds' - the opening paragraph A.", anchor: { p: 0, quote: "A yawn lasts about six seconds" } },
        { n: 19, type: "mcq", q: "The oxygen theory was weakened because", opts: ["volunteers refused to breathe the gases.", "changing the gases did not change yawning.", "the tests were done in the wrong decade."], a: 1, trap: "Extra oxygen AND extra carbon dioxide left yawning unchanged - so gases do not control it.", anchor: { p: 1, quote: "Volunteers who breathed extra oxygen yawned just as much" } },
        { n: 20, type: "mcq", q: "The cooling theory is supported by the finding that people yawn", opts: ["more in winter.", "less when the air is very cold.", "only indoors."], a: 1, trap: "Yawning DROPPED when outside air was colder than the body - less yawning in cold air, the opposite of option A.", anchor: { p: 2, quote: "yawning dropped sharply when the air outside was colder than the body" } },
        { n: 21, type: "mcq", q: "We are most likely to catch a yawn from", opts: ["a stranger.", "a young child.", "a friend."], a: 2, trap: "'We catch yawns from friends far more readily than from strangers' - and young children rarely catch them at all.", anchor: { p: 3, quote: "we catch yawns from friends far more readily than from strangers" } },
        { n: 22, type: "mcq", q: "The writer's final view is that yawning probably", opts: ["has one simple cause.", "helps the brain change state.", "is a sign of illness."], a: 1, trap: "The last paragraph rejects a single cause: yawning is a 'reset button' shifting the brain between states.", anchor: { p: 4, quote: "shifting the brain from one state to another" } },
        { n: 23, type: "ynng", q: "The oxygen explanation is probably wrong.", a: "YES", trap: "The writer says the tests 'largely killed the idea' - the writer's view is that it is wrong.", anchor: { p: 1, quote: "largely killed the idea" } },
        { n: 24, type: "ynng", q: "Yawning is more common in summer than in winter.", a: "YES", trap: "From the cooling studies: yawning dropped when air was colder than the body - so it is more common in warm conditions. This follows from C.", anchor: { p: 2, quote: "yawning dropped sharply when the air outside was colder than the body" } },
        { n: 25, type: "ynng", q: "Scientists have proved that empathy causes contagious yawning.", a: "NOT GIVEN", trap: "The text says contagion 'seems linked' to empathy - a link is suggested, never proved. 'Proved' is stronger than anything the writer claims.", anchor: { p: 3 } },
        { n: 26, type: "ynng", q: "Yawning before a competition shows that athletes are bored.", a: "NO", trap: "Athletes yawn before races, but the writer links it to state change and readiness - boredom is only one of several triggers listed, and the racing example is about preparing, not boredom.", anchor: { p: 4, quote: "bored, anxious or about to compete" } }
      ]
    },
    {
      no: 3, range: [27, 40], title: "The Return of the Seaside Pier",
      paras: [
        { tag: "A", text: "In the nineteenth century, Britain built more than a hundred seaside piers - long iron platforms stretching out to sea, where holidaymakers could walk, breathe the sea air and listen to music. The pier was the palace of the working-class holiday: for a penny or two, anyone could feel, for an hour, like a passenger on a great ship." },
        { tag: "B", text: "The twentieth century was cruel to piers. Storms smashed them, fires gutted their theatres, and two world wars saw many cut in half so that enemy soldiers could not land on them. Worst of all, cheap flights took the holidaymakers away to Spain. By the 1980s dozens of piers had closed, and some towns pulled theirs down entirely, calling them dangerous relics." },
        { tag: "C", text: "The survivors owe their lives to an unlikely alliance: local campaigners and the law. Many piers are now protected buildings, which cannot be demolished without permission. When Hastings Pier burned down in 2010, the town refused to accept its death: after a six-year campaign, it reopened in 2016, deliberately plain - an empty deck that hosts markets, concerts and, one famous summer, a full-size circus." },
        { tag: "D", text: "Money remains the hard question. A pier earns from cafés, rides and events for perhaps five months a year, but the sea attacks its iron legs for twelve. Restoration of a single pier can cost over £10 million, and the money increasingly comes from a mixture of lottery funds, local business and community shares - in Hastings, hundreds of residents own a small piece of their pier." },
        { tag: "E", text: "The newest piers are not being restored but reimagined. In several towns, architects propose piers that generate their own power from the waves below, carry gardens instead of amusement arcades, and stay open all year as places to work and learn, not just to stroll. Whether these designs are ever built, they show how completely the pier's image has changed: from dying relic to a symbol of what a coastal town wants to become." }
      ],
      groups: [
        { range: [27, 30], type: "text", instr: "Complete the sentences below. Choose ONE WORD from the text for each answer." },
        { range: [31, 35], type: "mcq", instr: "Choose the correct answer." },
        { range: [36, 40], type: "short", instr: "Answer the questions below. Choose ONE WORD AND/OR A NUMBER from the text for each answer." }
      ],
      questions: [
        { n: 27, type: "text", q: "Piers were built so that holidaymakers could walk out to ______.", a: ["sea"], trap: "Paragraph A: platforms 'stretching out to sea'. The gap takes the place word - sea.", anchor: { p: 0, quote: "stretching out to sea" } },
        { n: 28, type: "text", q: "During the wars, many piers were cut so that enemy ______ could not land on them.", a: ["soldiers"], trap: "Enemy soldiers - the war sentence in B. 'Sailors' is the tempting sea-word, but the text says soldiers.", anchor: { p: 1, quote: "enemy soldiers could not land on them" } },
        { n: 29, type: "text", q: "Hastings Pier was destroyed by ______ in 2010.", a: ["fire"], trap: "It 'burned down' - the word is fire. Storms damaged OTHER piers; Hastings was fire.", anchor: { p: 2, quote: "When Hastings Pier burned down in 2010" } },
        { n: 30, type: "text", q: "The reopened Hastings Pier is deliberately ______, hosting markets and concerts.", a: ["plain"], trap: "'Deliberately plain - an empty deck'. The adjective is plain.", anchor: { p: 2, quote: "deliberately plain" } },
        { n: 31, type: "mcq", q: "In the nineteenth century, a pier visit was popular because it was", opts: ["free for workers.", "cheap and felt grand.", "recommended by doctors."], a: 1, trap: "It cost 'a penny or two' (not free) and made anyone feel like a ship's passenger - cheap and grand.", anchor: { p: 0, quote: "for a penny or two, anyone could feel" } },
        { n: 32, type: "mcq", q: "The biggest single blow to piers in the twentieth century was", opts: ["storm damage.", "wartime cutting.", "cheap air travel."], a: 2, trap: "The text lists storms and wars, then says 'Worst of all, cheap flights...' - the writer's own ranking makes air travel the biggest blow.", anchor: { p: 1, quote: "Worst of all, cheap flights took the holidaymakers away" } },
        { n: 33, type: "mcq", q: "Protected-building status helps piers because it", opts: ["provides restoration money.", "prevents demolition without permission.", "attracts more visitors."], a: 1, trap: "Protection blocks demolition; money comes from lottery funds and shares - a different paragraph. Keep each fact with its own mechanism.", anchor: { p: 2, quote: "cannot be demolished without permission" } },
        { n: 34, type: "mcq", q: "A pier's finances are difficult because income is seasonal but", opts: ["staff must be paid all year.", "the sea damages it all year.", "rent is charged monthly."], a: 1, trap: "'Earns for five months, but the sea attacks its legs for twelve' - the mismatch is earning vs damage, not staff or rent.", anchor: { p: 3, quote: "the sea attacks its iron legs for twelve" } },
        { n: 35, type: "mcq", q: "The proposed new piers would produce power from", opts: ["the sun.", "the wind.", "the waves."], a: 2, trap: "'Generate their own power from the waves below.' Sun and wind are the usual guesses - the text says waves.", anchor: { p: 4, quote: "generate their own power from the waves below" } },
        { n: 36, type: "short", q: "How many piers did Britain build in the nineteenth century? (Write 'more than' plus the number as in the text.)", a: ["more than a hundred", "more than 100", "a hundred"], trap: "'More than a hundred' - the qualifier matters; exactly a hundred is not what the text says.", anchor: { p: 0, quote: "more than a hundred seaside piers" } },
        { n: 37, type: "short", q: "In which year did Hastings Pier reopen?", a: ["2016"], trap: "Burned 2010, six-year campaign, reopened 2016. The fire year is the distractor.", anchor: { p: 2, quote: "it reopened in 2016" } },
        { n: 38, type: "short", q: "For how many months a year can a pier earn money from events?", a: ["five", "5", "five months"], trap: "'For perhaps five months a year' - twelve is the damage figure, five is the earning figure.", anchor: { p: 3, quote: "for perhaps five months a year" } },
        { n: 39, type: "short", q: "Restoring one pier can cost over how many pounds?", a: ["£10 million", "10 million", "£10m", "ten million"], trap: "'Over £10 million' - the only cost figure in the text.", anchor: { p: 3, quote: "can cost over £10 million" } },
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
        { range: [5, 10], type: "text", instr: "Complete the rental form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "City Lets - Rental Application" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "Emma is looking for a flat because she", opts: ["has a new job in the city.", "is starting university.", "wants to live alone."], a: 0, trap: "University finished last year and she already lives alone in a shared house. The move is for a new job.", anchor: 4 },
        { n: 2, type: "mcq", q: "The flat in Bridge Street costs", opts: ["£650 a month.", "£700 a month.", "£750 a month."], a: 1, trap: "£650 is the smaller flat and £750 includes bills. Bridge Street itself is £700, bills extra.", anchor: 5 },
        { n: 3, type: "mcq", q: "Emma can move in from", opts: ["the 1st of June.", "the 15th of June.", "the 1st of July."], a: 1, trap: "She wants the 1st, the agent first says July, and they settle on the 15th of June when the current tenant leaves early.", anchor: 6 },
        { n: 4, type: "mcq", q: "The flat is", opts: ["unfurnished.", "partly furnished.", "fully furnished."], a: 2, trap: "A washing machine is missing, which sounds 'partly' - but beds, sofas and tables are all included: fully furnished.", anchor: 7 },
        { n: 5, type: "text", label: "Full name:", a: ["emma hartley", "hartley"], trap: "Hartley is spelled H-A-R-T-L-E-Y. The agent first writes 'Hartley' wrong as 'Heartley' - the spelling given aloud is the correct one.", anchor: 8 },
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
        { t: "speech", sp: "m", text: "The Bridge Street flat may suit you. The smaller flat is six hundred and fifty pounds a month, Bridge Street is seven hundred - bills are extra - and the large one at seven fifty includes bills." },
        { t: "speech", sp: "f", text: "Bridge Street, please. Can I move in on the first of June?" },
        { t: "speech", sp: "m", text: "The tenant leaves at the end of June, so I first thought the first of July. But she has agreed to leave early - you can move in on the fifteenth of June." },
        { t: "speech", sp: "f", text: "Is it furnished?" },
        { t: "speech", sp: "m", text: "Fully furnished - beds, sofas, tables. There is no washing machine, but everything else is there." },
        { t: "speech", sp: "f", text: "My name is Emma Hartley. H, A, R, T, L, E, Y - not Heartley." },
        { t: "speech", sp: "m", text: "Thank you. The holding fee is three hundred and fifty pounds, and the deposit is one month's rent - seven hundred pounds." },
        { t: "speech", sp: "f", text: "Can I view it on Saturday? The office opens at ten, I think." },
        { t: "speech", sp: "m", text: "We have a viewing at twelve thirty, but I can give you eleven thirty." },
        { t: "speech", sp: "f", text: "Which floor is it on? The building has five floors." },
        { t: "speech", sp: "m", text: "The third floor - and there is a lift. Your parking space is number nine; number six belongs to the flat below." },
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
        { range: [16, 20], type: "match", instr: "Which walk is best for each person? Choose A (the river walk), B (the hill walk) or C (the forest walk) next to Questions 16-20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "The club was founded", opts: ["in 1985.", "in 1995.", "in 2005."], a: 1, trap: "The founder was born in 1985 and the club's big anniversary walk was 2005. The club itself began in 1995.", anchor: 4 },
        { n: 12, type: "mcq", q: "Walks take place on", opts: ["Sundays only.", "Saturdays and Sundays.", "every day of the week."], a: 1, trap: "Originally Sundays only - now Saturdays too. 'Every day' describes the office being open, not the walks.", anchor: 5 },
        { n: 13, type: "mcq", q: "New members must first", opts: ["pay the yearly fee.", "complete a short walk.", "buy walking boots."], a: 1, trap: "Boots are recommended and the fee comes later. The rule is: a short trial walk first.", anchor: 6 },
        { n: 14, type: "mcq", q: "The club's longest walk is", opts: ["12 kilometres.", "18 kilometres.", "24 kilometres."], a: 2, trap: "12 is the most popular distance and 18 is the hill walk. The longest, once a year, is 24.", anchor: 7 },
        { n: 15, type: "mcq", q: "Dogs are", opts: ["not allowed.", "allowed on all walks.", "allowed on some walks."], a: 2, trap: "Not all and not none: dogs are welcome on the river and forest walks, but not the hill walk. 'Some' is the careful answer.", anchor: 8 },
        { n: 16, type: "match", q: "A family with a pushchair", opts: ["the river walk", "the hill walk", "the forest walk"], a: 0, trap: "The river path is flat and smooth - the only one suitable for a pushchair.", anchor: 10 },
        { n: 17, type: "match", q: "An experienced climber wanting a challenge", opts: ["the river walk", "the hill walk", "the forest walk"], a: 1, trap: "The hill walk is the steep, challenging one.", anchor: 10 },
        { n: 18, type: "match", q: "A photographer who loves trees", opts: ["the river walk", "the hill walk", "the forest walk"], a: 2, trap: "Trees mean the forest walk - even though the river walk also has some trees at its start, the photography group uses the forest.", anchor: 11 },
        { n: 19, type: "match", q: "Someone who wants to bring a dog", opts: ["the river walk", "the hill walk", "the forest walk"], a: 0, trap: "Dogs are allowed on river and forest - but the speaker recommends the river walk for dogs because of the open space. Listen for the recommendation, not just permission.", anchor: 11 },
        { n: 20, type: "match", q: "A beginner who wants shade on a hot day", opts: ["the river walk", "the hill walk", "the forest walk"], a: 2, trap: "Shade means trees - the forest walk. The river walk is sunny and open.", anchor: 12 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about a walking club. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "m", text: "Welcome to the Valley Walking Club. Our founder was born in 1985, and he started this club in 1995. Our big anniversary walk in 2005 is still famous." },
        { t: "speech", sp: "m", text: "We used to walk on Sundays only, but now walks take place on Saturdays and Sundays. Our office is open every day." },
        { t: "speech", sp: "m", text: "New members: walking boots are recommended, and the yearly fee comes later. The one rule is that everyone first completes a short trial walk with us." },
        { t: "speech", sp: "m", text: "Our most popular walk is twelve kilometres, the hill walk is eighteen, and once a year we do our longest - twenty-four kilometres." },
        { t: "speech", sp: "m", text: "Dogs are welcome on some walks - the river walk and the forest walk - but not on the hill walk, where the path is narrow." },
        { t: "instruct", text: "Now, our three regular walks." },
        { t: "speech", sp: "m", text: "The river walk is flat and smooth - perfect for families with pushchairs, and we recommend it for dogs because of the open space. The hill walk is steep and challenging, for experienced walkers." },
        { t: "speech", sp: "m", text: "The forest walk is shaded and cool on hot days, and our photography group loves its trees. Beginners enjoy it too." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Discussing a dissertation topic",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Which source does each comment describe? Choose A (the journal article), B (the government report) or C (the interviews) next to Questions 26-30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "Nadia's dissertation is about", opts: ["school meals.", "food waste in homes.", "restaurant kitchens."], a: 1, trap: "School meals was her essay last term; restaurants are her part-time job. The dissertation is food waste in homes.", anchor: 4 },
        { n: 22, type: "mcq", q: "Her supervisor advised her to", opts: ["study one city only.", "compare three countries.", "interview chefs."], a: 0, trap: "Comparing countries was Nadia's own first plan - the supervisor said narrow it to one city. Advice vs the student's own idea.", anchor: 5 },
        { n: 23, type: "mcq", q: "The dissertation deadline is", opts: ["the end of March.", "the end of April.", "the end of May."], a: 1, trap: "The first draft is due end of March and the presentation is in May. The dissertation itself: end of April.", anchor: 6 },
        { n: 24, type: "mcq", q: "Nadia will collect her main data by", opts: ["questionnaire.", "observation.", "experiments."], a: 0, trap: "Observation was rejected as too slow and experiments are for the science students. She will use a questionnaire.", anchor: 7 },
        { n: 25, type: "mcq", q: "She is most worried about", opts: ["the word limit.", "finding enough families.", "the statistics software."], a: 1, trap: "She is confident about words and software. Her worry is finding enough families to take part.", anchor: 8 },
        { n: 26, type: "match", q: "It is very recent.", opts: ["the journal article", "the government report", "the interviews"], a: 0, trap: "The journal article came out last month. The report is five years old - old vs new sources.", anchor: 10 },
        { n: 27, type: "match", q: "It is very long.", opts: ["the journal article", "the government report", "the interviews"], a: 1, trap: "The government report is 300 pages - the long one.", anchor: 10 },
        { n: 28, type: "match", q: "It gives people's real opinions.", opts: ["the journal article", "the government report", "the interviews"], a: 2, trap: "Real opinions come from the interviews she did herself.", anchor: 11 },
        { n: 29, type: "match", q: "It disagrees with her argument.", opts: ["the journal article", "the government report", "the interviews"], a: 0, trap: "The journal article argues the opposite - she must answer it in her discussion chapter.", anchor: 11 },
        { n: 30, type: "match", q: "It is free to access.", opts: ["the journal article", "the government report", "the interviews"], a: 1, trap: "The government report is free online. The journal needs a subscription - free vs paid sources.", anchor: 12 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear a student, Nadia, talking to a tutor about her dissertation. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "f2", text: "My dissertation is about food waste in homes. My essay last term was on school meals, and I work in a restaurant kitchen, but the dissertation is about families at home." },
        { t: "speech", sp: "f", text: "Good topic. You wanted to compare three countries, but my advice is to narrow it - study one city only." },
        { t: "speech", sp: "f2", text: "Agreed. My first draft is due at the end of March, and the presentation is in May." },
        { t: "speech", sp: "f", text: "And the dissertation itself is due at the end of April. How will you collect data?" },
        { t: "speech", sp: "f2", text: "Observation would take too long, and experiments are not suitable. I will use a questionnaire." },
        { t: "speech", sp: "f", text: "And what worries you most - the word limit? The statistics software?" },
        { t: "speech", sp: "f2", text: "Neither, really. I am worried about finding enough families to take part." },
        { t: "speech", sp: "f", text: "Let us look at your sources." },
        { t: "speech", sp: "f2", text: "The journal article came out last month, so it is very recent - but it argues the opposite of my position, so I must answer it. The government report is five years old and very long - three hundred pages - but it is free to access online, unlike the journal, which needs a subscription. And my interviews give me people's real opinions." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: The science of sleep",
      groups: [
        { range: [31, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "The Science of Sleep - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "Sleep is controlled by a ______ clock inside the brain.", a: ["biological", "internal", "body"], trap: "The lecture's term is 'biological clock'. 'Alarm' is the joke the lecturer makes - the notes want the science word.", anchor: 4 },
        { n: 32, type: "text", label: "During deep sleep, the brain moves memories into long-term ______.", a: ["storage"], trap: "Memories move into long-term storage. 'Dreams' happen in a different stage - the note's verb 'moves into' points to storage.", anchor: 5 },
        { n: 33, type: "text", label: "Dreams mostly happen during ______ sleep.", a: ["rem", "rapid eye movement"], trap: "REM sleep is when dreams happen. Deep sleep is the stage BEFORE this point in the lecture - order matters.", anchor: 6 },
        { n: 34, type: "text", label: "Teenagers naturally fall asleep later because of a hormone called ______.", a: ["melatonin"], trap: "Melatonin is released later in teenagers. Caffeine is mentioned as a problem, not a hormone the body makes for sleep timing.", anchor: 7 },
        { n: 35, type: "text", label: "Light from ______ can delay sleep by an hour.", a: ["screens", "phones", "tablets"], trap: "Screens delay sleep. Lamps are mentioned as weak by comparison - the strong effect is from screens.", anchor: 8 },
        { n: 36, type: "text", label: "A short afternoon nap should last no more than ______ minutes.", a: ["20", "twenty"], trap: "Twenty minutes is the recommended maximum. Ninety minutes is a full cycle - the trap number for a different claim.", anchor: 9 },
        { n: 37, type: "text", label: "People who work at night have a higher risk of ______ problems.", a: ["health", "heart"], trap: "The lecture says 'health problems' generally, then gives heart disease as one example. The note copies the lecture's first phrase: health problems.", anchor: 10 },
        { n: 38, type: "text", label: "Exercise helps sleep, but not within ______ hours of bedtime.", a: ["three", "3"], trap: "Three hours is the gap advised. One hour is about caffeine - numbers belong to different rules.", anchor: 11 },
        { n: 39, type: "text", label: "The bedroom should be cool, dark and ______.", a: ["quiet"], trap: "The classic trio: cool, dark and quiet. All three are in one sentence - the gap is the third word.", anchor: 12 },
        { n: 40, type: "text", label: "The lecturer calls sleep the cheapest form of ______.", a: ["medicine"], trap: "The closing line: sleep is 'the cheapest form of medicine'. 'Therapy' is close in meaning but not the word used.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about the science of sleep. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "Sleep is controlled by a biological clock inside the brain - not an alarm clock, whatever students may wish." },
        { t: "speech", sp: "m", text: "During deep sleep, the brain does its filing: it moves the day's memories into long-term storage." },
        { t: "speech", sp: "m", text: "Later in the night comes REM sleep - rapid eye movement - and this is when most dreams happen." },
        { t: "speech", sp: "m", text: "Teenagers are not lazy: their bodies release the hormone melatonin later in the evening, so they naturally fall asleep later." },
        { t: "speech", sp: "m", text: "Ordinary lamps have a weak effect, but light from screens - phones and tablets - can delay sleep by a full hour." },
        { t: "speech", sp: "m", text: "A full sleep cycle lasts ninety minutes, but a short afternoon nap should last no more than twenty minutes, or you wake feeling worse." },
        { t: "speech", sp: "m", text: "People who work at night have a higher risk of health problems - heart disease is one example among several." },
        { t: "speech", sp: "m", text: "Caffeine within one hour of bed is a mistake, of course. Exercise helps sleep greatly - but not within three hours of bedtime." },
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
        { range: [5, 10], type: "text", instr: "Complete the membership details below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "FitLife Gym - New Member Form" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "Jack wants to join the gym mainly to", opts: ["train for a marathon.", "recover from an injury.", "get fit for his wedding."], a: 1, trap: "The marathon is his brother's goal and the wedding is next year. Jack is recovering from a knee injury - his own reason.", anchor: 4 },
        { n: 2, type: "mcq", q: "The gym opens at", opts: ["5 a.m.", "6 a.m.", "7 a.m."], a: 1, trap: "The pool opens at 7 and the café at 5 was the OLD time. The gym itself opens at 6.", anchor: 5 },
        { n: 3, type: "mcq", q: "A standard membership costs", opts: ["£25 a month.", "£30 a month.", "£40 a month."], a: 1, trap: "£25 is the student rate and £40 is premium. Standard is £30.", anchor: 6 },
        { n: 4, type: "mcq", q: "Jack's first session will be", opts: ["a fitness test.", "a swimming lesson.", "a yoga class."], a: 0, trap: "Yoga is what he wants later; every new member starts with a fitness test.", anchor: 7 },
        { n: 5, type: "text", label: "Full name:", a: ["jack moriarty", "moriarty"], trap: "Moriarty is spelled M-O-R-I-A-R-T-Y - listen to the spelling, not your guess.", anchor: 8 },
        { n: 6, type: "text", label: "Membership starts on:", a: ["monday"], trap: "He joins on Friday but the membership starts on Monday - joining day vs start day.", anchor: 9 },
        { n: 7, type: "text", label: "Locker key deposit (£):", a: ["10", "£10"], trap: "The towel hire is £2 and the guest pass £15. The locker key deposit is £10.", anchor: 10 },
        { n: 8, type: "text", label: "Fitness test at ______ p.m.", a: ["4.30", "4:30"], trap: "Tests run at 3.30 and 5.30 too; Jack books 4.30 because of work.", anchor: 11 },
        { n: 9, type: "text", label: "Bring a ______ and a water bottle.", a: ["towel"], trap: "Water bottle and towel are the two things to bring; trainers are worn, not brought separately in the list.", anchor: 12 },
        { n: 10, type: "text", label: "Car park code:", a: ["4821"], trap: "The code is 4821. The membership number 4281 is said just before - two similar numbers, a classic trap.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a man and a gym receptionist. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "f", text: "FitLife Gym, how can I help?" },
        { t: "speech", sp: "m", text: "I would like to join. My brother is training for a marathon, but I am recovering from a knee injury, so I need gentle exercise. My wedding is next year, but that is not the reason." },
        { t: "speech", sp: "f", text: "We can help with that. The café opens at five - that was the old time, it is six now, like the gym. The gym opens at six in the morning; the pool opens later, at seven." },
        { t: "speech", sp: "m", text: "What are the prices?" },
        { t: "speech", sp: "f", text: "Students pay twenty-five pounds a month, premium is forty, and standard membership is thirty pounds a month." },
        { t: "speech", sp: "m", text: "Standard, please. I would love to try yoga." },
        { t: "speech", sp: "f", text: "Yoga can come later - every new member starts with a fitness test. Your name, please?" },
        { t: "speech", sp: "m", text: "Jack Moriarty. M, O, R, I, A, R, T, Y." },
        { t: "speech", sp: "f", text: "You are joining today, Friday, and your membership starts on Monday. Towel hire is two pounds, a guest pass is fifteen, and the locker key deposit is ten pounds." },
        { t: "speech", sp: "m", text: "When is my fitness test? I work until four." },
        { t: "speech", sp: "f", text: "Tests are at three thirty, four thirty and five thirty. Let us book four thirty." },
        { t: "speech", sp: "m", text: "What should I bring?" },
        { t: "speech", sp: "f", text: "A towel and a water bottle. And for the car park: your membership number is 4281, but the car park code is different - 4821." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about a food festival",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "Which stall is in each place? Choose A (by the entrance), B (by the stage) or C (by the river) next to Questions 16-20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "The festival lasts", opts: ["one day.", "two days.", "three days."], a: 2, trap: "It began as a one-day event and the market runs two days. The festival itself is now three days.", anchor: 4 },
        { n: 12, type: "mcq", q: "Entry to the festival is", opts: ["free.", "£3.", "£5."], a: 0, trap: "Parking is £3 and the programme is £5 - but entry itself is free.", anchor: 5 },
        { n: 13, type: "mcq", q: "The cooking competition is judged by", opts: ["local chefs.", "the mayor.", "festival visitors."], a: 0, trap: "The mayor opens the festival and visitors vote for a different prize. The cooking competition is judged by local chefs.", anchor: 6 },
        { n: 14, type: "mcq", q: "The children's area closes at", opts: ["4 p.m.", "5 p.m.", "6 p.m."], a: 1, trap: "The festival closes at 6 and the last bus is at 4. The children's area closes at 5.", anchor: 7 },
        { n: 15, type: "mcq", q: "Visitors should note that the stalls", opts: ["take cards only.", "take cash only.", "take both cash and cards."], a: 1, trap: "Surprising but stated: the stalls take cash only - the card machine belongs to the ticket office story from last year.", anchor: 8 },
        { n: 16, type: "match", q: "The bread stall", opts: ["by the entrance", "by the stage", "by the river"], a: 0, trap: "Bread is by the entrance, so visitors can buy it on their way in - and out.", anchor: 10 },
        { n: 17, type: "match", q: "The ice-cream stall", opts: ["by the entrance", "by the stage", "by the river"], a: 2, trap: "Ice cream is by the river, near the picnic tables - not by the stage, where the noise is.", anchor: 10 },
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
        { t: "speech", sp: "f", text: "The cheese stall has moved - it was by the river last year, but this year it is by the stage, together with the coffee stall, which serves the evening music crowds." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Students plan a charity run",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who is responsible for each job? Choose A (Sam), B (Ruth) or C (their teacher) next to Questions 26-30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "The run will raise money for", opts: ["the school library.", "a children's hospital.", "an animal shelter."], a: 1, trap: "Last year was the animal shelter and the library is next year's plan. This year: a children's hospital.", anchor: 4 },
        { n: 22, type: "mcq", q: "The run is", opts: ["3 kilometres.", "5 kilometres.", "10 kilometres."], a: 1, trap: "The teachers' race is 3k and the city marathon is 10k. The charity run is 5 kilometres.", anchor: 5 },
        { n: 23, type: "mcq", q: "Each runner must raise at least", opts: ["£20.", "£30.", "£50."], a: 0, trap: "£50 is the team target per class and £30 was last year's amount. This year the minimum is £20.", anchor: 6 },
        { n: 24, type: "mcq", q: "The run takes place in", opts: ["the school field.", "the city park.", "the sports stadium."], a: 1, trap: "Training is on the school field and the finish-line photo is at the stadium gates. The run itself is in the city park.", anchor: 7 },
        { n: 25, type: "mcq", q: "If it rains, the run will", opts: ["be cancelled.", "move indoors.", "still go ahead."], a: 2, trap: "Only lightning cancels. Rain means the run still goes ahead - bring a jacket.", anchor: 8 },
        { n: 26, type: "match", q: "Designing the poster", opts: ["Sam", "Ruth", "their teacher"], a: 1, trap: "Ruth designs the poster - she is the artist. Sam only prints it.", anchor: 10 },
        { n: 27, type: "match", q: "Collecting the money", opts: ["Sam", "Ruth", "their teacher"], a: 2, trap: "Money is handled by the teacher, for safety. The students only record the amounts.", anchor: 10 },
        { n: 28, type: "match", q: "Booking the park", opts: ["Sam", "Ruth", "their teacher"], a: 0, trap: "Sam books the park because his father works at the council office.", anchor: 11 },
        { n: 29, type: "match", q: "Buying the drinks", opts: ["Sam", "Ruth", "their teacher"], a: 0, trap: "Sam buys drinks with the class fund; Ruth brings cups from home - cups vs drinks.", anchor: 11 },
        { n: 30, type: "match", q: "Taking photographs", opts: ["Sam", "Ruth", "their teacher"], a: 1, trap: "Ruth takes the photographs - she has the good camera. Her second job in the list.", anchor: 12 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two students, Sam and Ruth, planning a charity run. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "m2", text: "Our charity run this year is for a children's hospital. Last year we ran for the animal shelter, and the library is next year's plan." },
        { t: "speech", sp: "f2", text: "And it is five kilometres - not the teachers' three-kilometre race, and not the ten-kilometre city marathon." },
        { t: "speech", sp: "m2", text: "Each class has a team target of fifty pounds, but each runner must raise at least twenty pounds. Last year it was thirty." },
        { t: "speech", sp: "f2", text: "We train on the school field, and the finish photos are at the stadium gates - but the run itself is in the city park." },
        { t: "speech", sp: "m2", text: "And if it rains? Only lightning cancels the run. Rain means we still go ahead - bring a jacket." },
        { t: "speech", sp: "f2", text: "Jobs, then. I will design the poster - Sam, you can print it. Our teacher will collect the money, for safety; we only record the amounts." },
        { t: "speech", sp: "m2", text: "I will book the park - my father works at the council office. And I will buy the drinks with the class fund." },
        { t: "speech", sp: "f2", text: "I will bring the cups from home, and I will take the photographs - I have the good camera." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: Volcanoes",
      groups: [
        { range: [31, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "Volcanoes - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "Most volcanoes are found around the edge of the ______ Ocean.", a: ["pacific"], trap: "The 'Ring of Fire' circles the Pacific Ocean. The Atlantic has famous islands, but the ring belongs to the Pacific.", anchor: 4 },
        { n: 32, type: "text", label: "Liquid rock below the surface is called ______.", a: ["magma"], trap: "Below ground it is magma; above ground it becomes lava. The note says 'below the surface' - that one word decides it.", anchor: 5 },
        { n: 33, type: "text", label: "When magma reaches the surface, it is called ______.", a: ["lava"], trap: "The mirror of Question 32: on the surface, the name changes to lava.", anchor: 5 },
        { n: 34, type: "text", label: "The largest volcano on Earth is Mauna Loa in ______.", a: ["hawaii"], trap: "Mauna Loa is in Hawaii. Iceland is the lecture's other famous volcanic place - match the volcano to its home.", anchor: 6 },
        { n: 35, type: "text", label: "Volcanic ash can make soil very ______ for farming.", a: ["rich", "fertile", "good"], trap: "Ash makes soil rich - that is why people farm near volcanoes despite the danger.", anchor: 7 },
        { n: 36, type: "text", label: "Scientists measure tiny movements in the ______ to predict eruptions.", a: ["ground"], trap: "They measure the ground swelling and moving. Gas is also measured, but the note's word 'movements' points to the ground.", anchor: 8 },
        { n: 37, type: "text", label: "The eruption of Mount St Helens happened in ______.", a: ["1980"], trap: "1980 is St Helens; 2010 is the Icelandic eruption that stopped flights. Two eruptions, two dates.", anchor: 9 },
        { n: 38, type: "text", label: "The Icelandic ash cloud stopped ______ across Europe.", a: ["flights", "planes", "air travel"], trap: "The ash stopped flights. Trains and ferries carried MORE people because of it - the opposite effect.", anchor: 10 },
        { n: 39, type: "text", label: "Some homes in Iceland are heated by volcanic ______.", a: ["energy", "heat", "steam"], trap: "Geothermal energy heats the homes. The lecture's phrase is 'volcanic energy' in the notes' wording - listen for 'heat their homes with energy from below the ground'.", anchor: 11 },
        { n: 40, type: "text", label: "The lecturer calls volcanoes 'dangerous ______'.", a: ["neighbours"], trap: "The closing metaphor: volcanoes are 'dangerous neighbours' - people live beside them because of the benefits.", anchor: 12 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about volcanoes. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "Most of the world's volcanoes are found around the edge of the Pacific Ocean - the famous Ring of Fire." },
        { t: "speech", sp: "m", text: "Deep below a volcano is liquid rock. While it is below the surface, we call it magma. The moment it reaches the surface, its name changes: it becomes lava." },
        { t: "speech", sp: "m", text: "The largest volcano on Earth is Mauna Loa, in Hawaii. Iceland, our other example today, has smaller but very active volcanoes." },
        { t: "speech", sp: "m", text: "Why do people live near volcanoes? Because volcanic ash, over time, makes soil very rich for farming." },
        { t: "speech", sp: "m", text: "To predict eruptions, scientists measure gases, and they measure tiny movements in the ground as it swells." },
        { t: "speech", sp: "m", text: "The eruption of Mount St Helens, in America, happened in 1980." },
        { t: "speech", sp: "m", text: "Thirty years later, in 2010, an eruption in Iceland sent ash across Europe and stopped flights for days - trains and ferries had never been busier." },
        { t: "speech", sp: "m", text: "In Iceland, many homes are heated with energy from below the ground - volcanic energy, clean and cheap." },
        { t: "speech", sp: "m", text: "So we live beside volcanoes, farm beside them, and take their energy - they are, in the end, our dangerous neighbours." },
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
        { range: [5, 10], type: "text", instr: "Complete the party booking below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "FunZone - Party Booking" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "The party is for a child who is turning", opts: ["six.", "seven.", "eight."], a: 1, trap: "Her son is six now and her daughter is eight. The birthday child is turning seven.", anchor: 4 },
        { n: 2, type: "mcq", q: "The mother chooses the party package with", opts: ["food only.", "food and games.", "food, games and a cake."], a: 1, trap: "She will bake the cake herself, so the full package is refused. Food and games is the middle package she takes.", anchor: 5 },
        { n: 3, type: "mcq", q: "The party will be on", opts: ["Saturday morning.", "Saturday afternoon.", "Sunday afternoon."], a: 1, trap: "Saturday morning is booked by another family and Sunday the centre is closed. Saturday afternoon it is.", anchor: 6 },
        { n: 4, type: "mcq", q: "The party room holds a maximum of", opts: ["15 children.", "20 children.", "25 children."], a: 1, trap: "The small room holds 15 and the hall 25. She books the party room: 20.", anchor: 7 },
        { n: 5, type: "text", label: "Mother's surname:", a: ["delacroix"], trap: "Delacroix is spelled D-E-L-A-C-R-O-I-X. French names are always spelled out - copy it exactly.", anchor: 8 },
        { n: 6, type: "text", label: "Number of children invited:", a: ["18", "eighteen"], trap: "Twenty are in the class, but two are away on holiday - 18 are invited.", anchor: 9 },
        { n: 7, type: "text", label: "Party starts at ______ p.m.", a: ["2.30", "2:30"], trap: "The room is free from 2, the games begin at 3, but the party itself starts at 2.30.", anchor: 10 },
        { n: 8, type: "text", label: "Total cost (£):", a: ["160", "£160"], trap: "£190 is the price with the cake; without the cake her package is £160.", anchor: 11 },
        { n: 9, type: "text", label: "Theme of the party:", a: ["pirates", "pirate"], trap: "Dinosaurs was last year's theme and space is her son's idea for next year. This year: pirates.", anchor: 12 },
        { n: 10, type: "text", label: "Bring your own ______ for the music.", a: ["phone", "mobile phone", "mobile"], trap: "The centre provides speakers; she must bring her own phone for the music. Speakers vs the device that plays - listen carefully.", anchor: 13 }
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
        { t: "speech", sp: "f", text: "My surname is Delacroix - D, E, L, A, C, R, O, I, X." },
        { t: "speech", sp: "m", text: "And how many children are invited? Twenty in her class, I think you said." },
        { t: "speech", sp: "f", text: "Twenty in the class, but two are away on holiday, so eighteen are invited." },
        { t: "speech", sp: "m", text: "The room is free from two o'clock, and the games begin at three. The party starts at two thirty." },
        { t: "speech", sp: "f", text: "And the cost?" },
        { t: "speech", sp: "m", text: "With a cake it would be one hundred and ninety pounds. Without the cake, your package is one hundred and sixty pounds." },
        { t: "speech", sp: "f", text: "Last year we did dinosaurs, and my son wants space next year. This year the theme is pirates." },
        { t: "speech", sp: "m", text: "Lovely. We provide the speakers - just bring your own phone for the music." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about a night market",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "Which area is best for each thing? Choose A (the food street), B (the craft square) or C (the music garden) next to Questions 16-20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "The night market is held", opts: ["every Friday.", "on the first Friday of each month.", "every weekend."], a: 1, trap: "The farmers' market is every Friday; the night market is monthly - the first Friday of each month.", anchor: 4 },
        { n: 12, type: "mcq", q: "The market opens at", opts: ["5 p.m.", "6 p.m.", "7 p.m."], a: 1, trap: "Stalls set up from 5 and the music starts at 7. The market opens at 6.", anchor: 5 },
        { n: 13, type: "mcq", q: "The best way to reach the market is by", opts: ["car.", "bus.", "train."], a: 1, trap: "Parking is described as 'a nightmare' and the station is a long walk. The free shuttle bus is the recommendation.", anchor: 6 },
        { n: 14, type: "mcq", q: "This month's special theme is", opts: ["chocolate.", "cheese.", "spices."], a: 2, trap: "Chocolate was last month and cheese is next month. This month: spices.", anchor: 7 },
        { n: 15, type: "mcq", q: "Children under 12", opts: ["pay half price.", "enter free with an adult.", "cannot enter after 9 p.m."], a: 1, trap: "Entry is free for everyone anyway - the point is children must be WITH an adult. The 'after 9' rule applies to the music garden only.", anchor: 8 },
        { n: 16, type: "match", q: "Hot meals", opts: ["the food street", "the craft square", "the music garden"], a: 0, trap: "Hot meals are the food street's whole purpose.", anchor: 10 },
        { n: 17, type: "match", q: "Handmade jewellery", opts: ["the food street", "the craft square", "the music garden"], a: 1, trap: "Jewellery is a craft - the craft square.", anchor: 10 },
        { n: 18, type: "match", q: "Listening to live bands", opts: ["the food street", "the craft square", "the music garden"], a: 2, trap: "Bands play in the music garden - the name gives it away if you listen to the end.", anchor: 11 },
        { n: 19, type: "match", q: "Buying a birthday present", opts: ["the food street", "the craft square", "the music garden"], a: 1, trap: "Presents come from the craft square's handmade goods - the speaker's own example.", anchor: 11 },
        { n: 20, type: "match", q: "Sweet desserts", opts: ["the food street", "the craft square", "the music garden"], a: 0, trap: "Desserts are food - the food street has a whole row of dessert stalls at its end.", anchor: 12 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about a night market. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "f", text: "Welcome to the Old Town Night Market. The farmers' market is here every Friday, but the night market is special - it is held on the first Friday of each month." },
        { t: "speech", sp: "f", text: "Stalls set up from five o'clock, the market opens at six, and the live music begins at seven." },
        { t: "speech", sp: "f", text: "Please do not drive here - parking is a nightmare, and the station is a long walk away. Take the free shuttle bus from the town centre." },
        { t: "speech", sp: "f", text: "Last month our theme was chocolate, next month it will be cheese, and this month our special theme is spices, from all over the world." },
        { t: "speech", sp: "f", text: "Entry is free for everyone. Children under twelve must be with an adult, and after nine in the evening the music garden is adults only." },
        { t: "instruct", text: "The market has three areas." },
        { t: "speech", sp: "f", text: "The food street is for hot meals, with a whole row of dessert stalls at its end. The craft square sells handmade goods - jewellery, pots, pictures - perfect for birthday presents." },
        { t: "speech", sp: "f", text: "And the music garden is where our live bands play all evening." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Planning a podcast",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who suggests each idea? Choose A (Omar), B (Lena) or C (their producer) next to Questions 26-30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "Their podcast is about", opts: ["true crime.", "local history.", "comedy films."], a: 1, trap: "True crime is the podcast they both listen to; comedy is Omar's old show. Their new podcast is local history.", anchor: 4 },
        { n: 22, type: "mcq", q: "Each episode will be", opts: ["20 minutes.", "30 minutes.", "45 minutes."], a: 1, trap: "Omar wanted 45 and Lena 20; they compromise on 30. Compromise answers need the FINAL agreement.", anchor: 5 },
        { n: 23, type: "mcq", q: "Episodes will come out", opts: ["every Monday.", "every two weeks.", "once a month."], a: 1, trap: "Weekly was impossible with their jobs and monthly too slow for listeners. Every two weeks is the decision.", anchor: 6 },
        { n: 24, type: "mcq", q: "They will record in", opts: ["a professional studio.", "Lena's kitchen.", "the local library."], a: 2, trap: "The studio is too expensive and the kitchen too noisy. The library has a free recording room.", anchor: 7 },
        { n: 25, type: "mcq", q: "The first episode will feature", opts: ["the old castle.", "the railway station.", "the market square."], a: 0, trap: "The station and square are planned for later episodes. The first episode is the castle.", anchor: 8 },
        { n: 26, type: "match", q: "Interviewing listeners", opts: ["Omar", "Lena", "their producer"], a: 1, trap: "Interviewing listeners is Lena's idea - she wants real voices in every episode.", anchor: 10 },
        { n: 27, type: "match", q: "A quiz at the end", opts: ["Omar", "Lena", "their producer"], a: 0, trap: "The closing quiz is Omar's suggestion.", anchor: 10 },
        { n: 28, type: "match", q: "Shorter titles", opts: ["Omar", "Lena", "their producer"], a: 2, trap: "The producer insists on shorter titles - advice from the professional, easy to attribute wrongly to the hosts.", anchor: 11 },
        { n: 29, type: "match", q: "A theme song by a local band", opts: ["Omar", "Lena", "their producer"], a: 0, trap: "Omar knows the band - the theme song is his idea.", anchor: 11 },
        { n: 30, type: "match", q: "Asking the museum for old recordings", opts: ["Omar", "Lena", "their producer"], a: 2, trap: "The museum recordings are the producer's suggestion at the very end.", anchor: 12 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two friends, Omar and Lena, planning a podcast with their producer. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "m2", text: "We both love true-crime podcasts, and my old show was about comedy films - but our new podcast together is about local history." },
        { t: "speech", sp: "f2", text: "Length: you wanted forty-five minutes, Omar, and I wanted twenty. Let us compromise on thirty minutes an episode." },
        { t: "speech", sp: "m2", text: "Agreed. Weekly episodes are impossible with our jobs, and monthly is too slow. Every two weeks, then." },
        { t: "speech", sp: "f2", text: "Where do we record? A professional studio is too expensive, and my kitchen is too noisy." },
        { t: "speech", sp: "f", text: "The local library has a free recording room - many podcasters use it." },
        { t: "speech", sp: "m2", text: "Perfect. Episodes: the railway station and the market square come later. The first episode must be the old castle." },
        { t: "speech", sp: "f2", text: "My idea: interview listeners in every episode - real voices. And Omar, your idea of a quiz at the end is good." },
        { t: "speech", sp: "m2", text: "And I know a local band who can make our theme song." },
        { t: "speech", sp: "f", text: "Two suggestions from me as producer: keep the titles much shorter, and ask the museum for their old recordings - they would be gold for a history podcast." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: The history of maps",
      groups: [
        { range: [31, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "The History of Maps - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "The oldest maps were drawn on ______ tablets.", a: ["clay"], trap: "Clay tablets came first; stone and skin are later materials in the lecture. First mention wins the 'oldest' note.", anchor: 4 },
        { n: 32, type: "text", label: "Early sailors used maps mainly to find safe ______.", a: ["harbours", "harbors", "ports"], trap: "Sailors needed safe harbours. Treasure is the storybook answer the lecturer jokes about.", anchor: 5 },
        { n: 33, type: "text", label: "Medieval maps often placed ______ at the centre of the world.", a: ["jerusalem"], trap: "Jerusalem was placed at the centre for religious reasons - Rome is the distractor city named just before.", anchor: 6 },
        { n: 34, type: "text", label: "The invention of ______ made maps cheap and common.", a: ["printing"], trap: "Printing made maps cheap. The compass made them more accurate - cheap vs accurate, two different inventions.", anchor: 7 },
        { n: 35, type: "text", label: "Mercator's map was designed to help ______ navigate.", a: ["sailors", "ships"], trap: "Mercator drew for sailors. His map distorts land sizes, which is the next point - do not swap the facts.", anchor: 8 },
        { n: 36, type: "text", label: "On Mercator's map, Greenland appears as large as ______.", a: ["africa"], trap: "Greenland LOOKS as large as Africa but is really much smaller - the lecture's famous distortion example.", anchor: 9 },
        { n: 37, type: "text", label: "In the 1900s, planes allowed maps to be made from ______.", a: ["photographs", "photos"], trap: "Aerial photographs. Satellites come later in the lecture - keep the order right.", anchor: 10 },
        { n: 38, type: "text", label: "Modern maps are updated using ______ in space.", a: ["satellites"], trap: "Satellites update today's maps - the final technology in the sequence.", anchor: 11 },
        { n: 39, type: "text", label: "A digital map can show live ______ conditions.", a: ["traffic"], trap: "Live traffic is the digital advantage named at the end. Weather appears on many maps, but the lecture's word is traffic.", anchor: 12 },
        { n: 40, type: "text", label: "The lecturer says a map is never just a picture - it is an ______.", a: ["argument"], trap: "The closing line: every map is an argument about the world. A memorable final word - listen to the very end.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about the history of maps. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "The oldest maps we have were drawn on clay tablets, thousands of years ago. Later came stone, and later still, animal skin." },
        { t: "speech", sp: "m", text: "Early sailors - whatever the storybooks say about treasure - used maps mainly to find safe harbours." },
        { t: "speech", sp: "m", text: "Medieval maps were drawn for religion, not travel. Rome was important, but the city placed at the centre of the world was Jerusalem." },
        { t: "speech", sp: "m", text: "Two inventions changed maps. The compass made them more accurate - but it was printing that made maps cheap and common." },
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
        { range: [5, 10], type: "text", instr: "Complete the booking notes below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "SafeDrive School - Booking Notes" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "Ben wants to learn to drive because", opts: ["his job requires it.", "he is moving to the countryside.", "his friends all drive."], a: 1, trap: "His job is in the city centre and his friends driving is only pressure. The real reason: he is moving to the countryside, where there are no buses.", anchor: 4 },
        { n: 2, type: "mcq", q: "He chooses lessons in", opts: ["a manual car.", "an automatic car.", "his own car."], a: 0, trap: "Automatic is easier and his uncle offered his own car, but Ben chooses manual so he can drive any car later.", anchor: 5 },
        { n: 3, type: "mcq", q: "Lessons cost", opts: ["£28 an hour.", "£32 an hour.", "£35 an hour."], a: 1, trap: "£28 is the price for booking twenty lessons at once; the single-lesson price he pays now is £32. £35 is weekends.", anchor: 6 },
        { n: 4, type: "mcq", q: "His first lesson is on", opts: ["Tuesday.", "Thursday.", "Saturday."], a: 1, trap: "Tuesday the instructor is away and Saturday is fully booked. Thursday is the booking.", anchor: 7 },
        { n: 5, type: "text", label: "Student's surname:", a: ["petrov"], trap: "Petrov is spelled P-E-T-R-O-V at the end of the call - names are confirmed by spelling.", anchor: 13 },
        { n: 6, type: "text", label: "Lesson starts at ______ p.m.", a: ["5.30", "5:30"], trap: "Lessons end at 7 and the office closes at 6 - his lesson starts at 5.30, after his work.", anchor: 8 },
        { n: 7, type: "text", label: "Lesson length: ______ hours.", a: ["2", "two"], trap: "He first asks for one hour; the instructor recommends two, and he agrees. Final agreement wins.", anchor: 9 },
        { n: 8, type: "text", label: "Instructor's name:", a: ["mr ahmed", "ahmed"], trap: "Mrs Ahmed is fully booked; Mr Ahmed is his instructor. Same surname, different person - listen for Mr/Mrs.", anchor: 10 },
        { n: 9, type: "text", label: "Pick-up point: outside the ______.", a: ["station"], trap: "Pick-up is outside the station, not his office or home - those were his two suggestions that were refused.", anchor: 11 },
        { n: 10, type: "text", label: "Bring your licence and a pair of ______.", a: ["glasses"], trap: "He wears glasses for distance - the instructor reminds him to bring them. The licence is the given word in the note.", anchor: 12 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a man and a driving school receptionist. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "f", text: "SafeDrive School, good afternoon." },
        { t: "speech", sp: "m", text: "Hello. My job is in the city centre, and all my friends drive, but the real reason I need lessons is that I am moving to the countryside, where there are no buses." },
        { t: "speech", sp: "f", text: "Would you like an automatic car? It is easier. Or your uncle's car, as you mentioned?" },
        { t: "speech", sp: "m", text: "No - a manual car, please, so I can drive any car in future." },
        { t: "speech", sp: "f", text: "Lessons are thirty-five pounds an hour at weekends. If you book twenty at once, they are twenty-eight. A single lesson is thirty-two pounds an hour." },
        { t: "speech", sp: "m", text: "I will start with single lessons at thirty-two. Is Tuesday possible?" },
        { t: "speech", sp: "f", text: "Tuesday our instructors are away, and Saturday is fully booked. Thursday is free." },
        { t: "speech", sp: "m", text: "Thursday, then. I finish work at five - our lessons end at seven and your office closes at six, I think." },
        { t: "speech", sp: "f", text: "Your lesson will start at five thirty. One hour?" },
        { t: "speech", sp: "m", text: "I was thinking one hour." },
        { t: "speech", sp: "f", text: "I recommend two hours - you learn much faster." },
        { t: "speech", sp: "m", text: "Two hours, agreed. Who is my instructor - Mrs Ahmed?" },
        { t: "speech", sp: "f", text: "Mrs Ahmed is fully booked. Mr Ahmed will teach you." },
        { t: "speech", sp: "m", text: "Can he pick me up from my office, or from home?" },
        { t: "speech", sp: "f", text: "Neither, I am afraid - pick-up is outside the station, for all students. And bring your licence, and your glasses - you said you wear them for distance." },
        { t: "speech", sp: "m", text: "Of course. My surname is Petrov - P, E, T, R, O, V." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about a community garden",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "Which plot grows each thing? Choose A (the sunny plot), B (the shady plot) or C (the wet plot) next to Questions 16-20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "The garden was created on land that was previously", opts: ["a school playground.", "a car park.", "a factory."], a: 1, trap: "The school is next door and the factory is across the road. The garden itself stands on an old car park.", anchor: 4 },
        { n: 12, type: "mcq", q: "A small plot costs", opts: ["£15 a year.", "£20 a year.", "£30 a year."], a: 0, trap: "£30 is the large plot and £20 was last year's small-plot price. This year a small plot is £15.", anchor: 5 },
        { n: 13, type: "mcq", q: "Tools are kept in a shed that is open", opts: ["all day.", "in the mornings only.", "when a volunteer is present."], a: 2, trap: "'All day' is what people assume; the shed opens only when a volunteer is present, for security.", anchor: 6 },
        { n: 14, type: "mcq", q: "The garden's open day is in", opts: ["May.", "June.", "July."], a: 1, trap: "Planting day is in May and the harvest show is in July. The open day is in June.", anchor: 7 },
        { n: 15, type: "mcq", q: "Members must give the garden", opts: ["two hours a month of shared work.", "all their extra vegetables.", "a new tool each year."], a: 0, trap: "Extra vegetables MAY be shared, but the RULE is two hours a month of shared work.", anchor: 8 },
        { n: 16, type: "match", q: "Tomatoes", opts: ["the sunny plot", "the shady plot", "the wet plot"], a: 0, trap: "Tomatoes need full sun - the sunny plot.", anchor: 10 },
        { n: 17, type: "match", q: "Lettuce", opts: ["the sunny plot", "the shady plot", "the wet plot"], a: 1, trap: "Lettuce burns in strong sun - it grows in the shady plot.", anchor: 10 },
        { n: 18, type: "match", q: "Rice", opts: ["the sunny plot", "the shady plot", "the wet plot"], a: 2, trap: "The garden's experiment: rice in the wet plot by the pond.", anchor: 11 },
        { n: 19, type: "match", q: "Herbs for the kitchen", opts: ["the sunny plot", "the shady plot", "the wet plot"], a: 0, trap: "Herbs join the tomatoes in the sunny plot, near the gate.", anchor: 11 },
        { n: 20, type: "match", q: "Mushrooms", opts: ["the sunny plot", "the shady plot", "the wet plot"], a: 1, trap: "Mushrooms need dark and shade - the shady plot, under the trees.", anchor: 12 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about a community garden. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "f", text: "Welcome to the Mill Lane Community Garden. The school is on our left and the old factory is across the road - but this garden itself was built on a disused car park." },
        { t: "speech", sp: "f", text: "A large plot costs thirty pounds a year. Last year a small plot was twenty pounds; this year we have reduced it to fifteen pounds a year." },
        { t: "speech", sp: "f", text: "Tools are kept in the shed. For security, the shed is open only when a volunteer is present - not all day, I am afraid." },
        { t: "speech", sp: "f", text: "Our year: planting day is in May, our open day - when everyone is welcome - is in June, and the harvest show is in July." },
        { t: "speech", sp: "f", text: "Members may share extra vegetables, of course. But the one rule for everyone is two hours a month of shared work - watering, weeding, paths." },
        { t: "instruct", text: "We have three kinds of plot." },
        { t: "speech", sp: "f", text: "The sunny plot grows tomatoes, and our kitchen herbs beside them, near the gate. The shady plot, under the trees, is for lettuce, which burns in strong sun - and for mushrooms, which love the dark." },
        { t: "speech", sp: "f", text: "And our experiment this year: rice, growing in the wet plot beside the pond." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Discussing a survey project",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Which problem does each student mention? Choose A (Hannah), B (George) or C (both) next to Questions 26-30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "Their survey is about how students", opts: ["spend their money.", "travel to college.", "choose their courses."], a: 1, trap: "Money was George's first idea and courses was another group's. Their survey is about travel to college.", anchor: 4 },
        { n: 22, type: "mcq", q: "They need answers from at least", opts: ["50 students.", "100 students.", "200 students."], a: 1, trap: "200 is the dream and 50 is what they have so far. The requirement is 100.", anchor: 5 },
        { n: 23, type: "mcq", q: "They will hand out the survey", opts: ["in the library.", "at the college gates.", "in classes."], a: 1, trap: "The library refused permission and classes are too disruptive. The college gates at lunchtime is the plan.", anchor: 6 },
        { n: 24, type: "mcq", q: "The survey has", opts: ["10 questions.", "15 questions.", "20 questions."], a: 0, trap: "It began with 20 and the tutor cut it to 15, then they cut it themselves to 10. Final number wins.", anchor: 7 },
        { n: 25, type: "mcq", q: "Results will be presented as", opts: ["a written report only.", "charts in a presentation.", "a class debate."], a: 1, trap: "The report is also required, but the question asks about presentation: charts in a presentation to the class.", anchor: 8 },
        { n: 26, type: "match", q: "Not enough time", opts: ["Hannah", "George", "both"], a: 2, trap: "Both of them complain about time - exams are coming for both.", anchor: 10 },
        { n: 27, type: "match", q: "A broken laptop", opts: ["Hannah", "George", "both"], a: 1, trap: "George's laptop is broken; Hannah lends him hers. Owner vs helper.", anchor: 10 },
        { n: 28, type: "match", q: "Difficulty writing good questions", opts: ["Hannah", "George", "both"], a: 0, trap: "Hannah finds writing clear questions hard; George says his were fine.", anchor: 11 },
        { n: 29, type: "match", q: "Worry about honest answers", opts: ["Hannah", "George", "both"], a: 2, trap: "Both worry students will not answer honestly about travel habits.", anchor: 11 },
        { n: 30, type: "match", q: "A part-time job in the evenings", opts: ["Hannah", "George", "both"], a: 0, trap: "Hannah works evenings in a café - that is why she cannot survey after college.", anchor: 12 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two students, Hannah and George, planning a survey project. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "f2", text: "Our survey is about how students travel to college. George, your first idea was spending money, and the courses topic belongs to another group." },
        { t: "speech", sp: "m2", text: "Right. We dream of two hundred answers, and we have fifty so far - but the requirement is at least one hundred students." },
        { t: "speech", sp: "f2", text: "Where do we hand it out? The library refused permission, and classes are too disruptive." },
        { t: "speech", sp: "m2", text: "The college gates at lunchtime, then." },
        { t: "speech", sp: "f2", text: "The survey began with twenty questions, the tutor cut it to fifteen, and we have cut it again - ten questions now." },
        { t: "speech", sp: "m2", text: "And results: a written report is required, but we present them as charts in a presentation to the class." },
        { t: "speech", sp: "f2", text: "Problems? Time - exams are coming, we both have no time. And writing good, clear questions is really hard for me." },
        { t: "speech", sp: "m2", text: "My questions were fine, but my laptop is broken - thank you for lending me yours. We both worry students will not answer honestly, too." },
        { t: "speech", sp: "f2", text: "And I cannot survey after college - I have my part-time job in a café in the evenings." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: The deep ocean",
      groups: [
        { range: [31, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "The Deep Ocean - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "Below 200 metres, there is almost no ______.", a: ["light", "sunlight"], trap: "No light below 200 metres. Oxygen is present in deep water - the note is about light.", anchor: 4 },
        { n: 32, type: "text", label: "Many deep-sea fish make their own light, called ______.", a: ["bioluminescence"], trap: "The technical term is bioluminescence. 'Glow' is the everyday description used in the next sentence.", anchor: 5 },
        { n: 33, type: "text", label: "The deepest place on Earth is the Mariana ______.", a: ["trench"], trap: "The Mariana Trench. 'Ocean' is too general - the note needs the feature's name.", anchor: 6 },
        { n: 34, type: "text", label: "The trench is deeper than Mount ______ is tall.", a: ["everest"], trap: "Deeper than Everest is tall - the famous comparison. Other mountains are named as distractor peaks earlier in courses, not here.", anchor: 7 },
        { n: 35, type: "text", label: "The first people reached the bottom in the year ______.", a: ["1960"], trap: "1960 was the first descent. A robot reached it again in 2012 - two dates, two events.", anchor: 8 },
        { n: 36, type: "text", label: "Deep-sea creatures grow very ______.", a: ["slowly"], trap: "They grow slowly and live long. Fast growth belongs to surface fish in the comparison.", anchor: 9 },
        { n: 37, type: "text", label: "Some deep fish have enormous ______ to catch scarce food.", a: ["mouths", "teeth"], trap: "Enormous mouths - the lecture's word. Teeth are mentioned for one species only.", anchor: 10 },
        { n: 38, type: "text", label: "Hot water rises from cracks in the sea floor, called ______.", a: ["vents"], trap: "Hydrothermal vents. 'Cracks' is the description; 'vents' is the name the note wants.", anchor: 11 },
        { n: 39, type: "text", label: "Around these cracks live giant ______.", a: ["worms", "tube worms"], trap: "Giant tube worms live at the vents - no sunlight, yet a whole community.", anchor: 12 },
        { n: 40, type: "text", label: "The lecturer says we know more about the ______ than the deep ocean.", a: ["moon"], trap: "The closing comparison: we know more about the Moon than our own deep ocean.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about the deep ocean. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "Dive below two hundred metres, and the sun disappears. In the deep ocean there is almost no light at all." },
        { t: "speech", sp: "m", text: "So the animals make their own. Many deep-sea fish produce light by chemistry - bioluminescence. They glow in the darkness." },
        { t: "speech", sp: "m", text: "The deepest place on Earth is the Mariana Trench, in the Pacific." },
        { t: "speech", sp: "m", text: "It is so deep that if you placed Mount Everest inside it, the summit would still be under water. The trench is deeper than Everest is tall." },
        { t: "speech", sp: "m", text: "The first people reached the bottom in 1960, in a special vessel. A robot vessel visited again in 2012." },
        { t: "speech", sp: "m", text: "Life down there is slow. Surface fish grow fast, but deep-sea creatures grow very slowly - and live for a very long time." },
        { t: "speech", sp: "m", text: "Food is scarce, so some deep fish have enormous mouths - one species also has huge teeth - ready for any meal that passes." },
        { t: "speech", sp: "m", text: "In some places, hot water rises from cracks in the sea floor. These are called hydrothermal vents." },
        { t: "speech", sp: "m", text: "And around these vents, without any sunlight at all, live giant tube worms, two metres long." },
        { t: "speech", sp: "m", text: "I finish with a humbling thought: we have better maps of the Moon than of our own deep ocean. Thank you." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

const LISTENING_5 = {
  id: "listening-5",
  title: "Listening Test 1",
  sections: [
    {
      no: 1, range: [1, 10], title: "Booking a language course",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the booking form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "Bright Languages - Course Booking Form" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "Which language does the man want to study?", opts: ["French", "Spanish", "Italian"], a: 1, trap: "He learned French at school and his sister studies Italian, but Spanish is the course he asks to book - the other two languages belong to other people or the past.", anchor: 5 },
        { n: 2, type: "mcq", q: "Which level does he choose?", opts: ["beginner", "intermediate", "advanced"], a: 1, trap: "He already finished a beginner course last year, and advanced is too difficult for him yet. Intermediate is the level he selects.", anchor: 7 },
        { n: 3, type: "mcq", q: "When will he attend classes?", opts: ["on Saturday mornings", "on Tuesday and Thursday evenings", "on Monday and Wednesday evenings"], a: 1, trap: "Monday and Wednesday evenings are the advanced group's times, and he works on Saturdays. His intermediate class meets on Tuesday and Thursday evenings.", anchor: 9 },
        { n: 4, type: "mcq", q: "How long is the course he books?", opts: ["six weeks", "ten weeks", "twelve weeks"], a: 1, trap: "The six-week course mentioned is the beginner one, at a different price. The intermediate course he books lasts ten weeks.", anchor: 10 },
        { n: 5, type: "text", label: "Student surname:", a: ["kovacs"], trap: "The surname is spelled out letter by letter: K-O-V-A-C-S. Write exactly the spelling you hear, not a more common-looking version.", anchor: 11 },
        { n: 6, type: "text", label: "Course start date: ______ September", a: ["14th", "14"], trap: "The 7th of September is when registration closes - a different date. The course itself starts on the 14th.", anchor: 12 },
        { n: 7, type: "text", label: "Mobile number: 07742 518 ______", a: ["903"], trap: "Only the last three digits are missing from the form. Listen to the end of the number he gives: 903.", anchor: 13 },
        { n: 8, type: "text", label: "Deposit to pay today (£):", a: ["50", "£50"], trap: "£240 is the full course fee, paid later in part. The deposit he must pay today is £50.", anchor: 14 },
        { n: 9, type: "text", label: "Classroom: Room ______", a: ["8"], trap: "Room 12 is where the French group meets. His Spanish class is in Room 8, on the first floor.", anchor: 15 },
        { n: 10, type: "text", label: "Course book title: ______ Vivo", a: ["español", "espanol"], trap: "The workbook is free, but the course book he must buy is called 'Español Vivo'. The missing word is the first word of the title.", anchor: 17 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a man and a receptionist at a language school. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "f", text: "Good morning, Bright Languages. How can I help you?" },
        { t: "speech", sp: "m", text: "Hello. I would like to book a Spanish course, please. I learned French at school, and my sister studies Italian here, but Spanish is the one I need for my job." },
        { t: "speech", sp: "f", text: "Certainly. Have you studied Spanish before? Our beginner course is very popular." },
        { t: "speech", sp: "m", text: "I did a beginner course last year, so the intermediate class would be right for me. Advanced is too difficult for me yet." },
        { t: "speech", sp: "f", text: "The intermediate class meets on Tuesday and Thursday evenings, or on Saturday mornings. The advanced group meets on Monday and Wednesday evenings." },
        { t: "speech", sp: "m", text: "I work on Saturdays, so the evening classes - Tuesday and Thursday - suit me best." },
        { t: "speech", sp: "f", text: "That course lasts ten weeks and costs two hundred and forty pounds. There is also a six-week course for one hundred and sixty pounds, but that is the beginner one." },
        { t: "speech", sp: "m", text: "Ten weeks is fine. My name is Daniel Kovacs - that's K, O, V, A, C, S." },
        { t: "speech", sp: "f", text: "Thank you. The course starts on the fourteenth of September. Registration closes on the seventh, so you are in good time." },
        { t: "speech", sp: "m", text: "My mobile number is oh double seven four two, five one eight, nine oh three." },
        { t: "speech", sp: "f", text: "The full fee is two hundred and forty pounds, but today you only pay a deposit of fifty pounds. The rest comes later." },
        { t: "speech", sp: "f", text: "Your classes are in Room 8, on the first floor. Room 12 is for the French group." },
        { t: "speech", sp: "m", text: "Do I need to buy the textbook before the first class?" },
        { t: "speech", sp: "f", text: "Yes. The course book is called Español Vivo, and you can buy it at the bookshop downstairs. The workbook, however, is free." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about a city zoo",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "Which animal is described in each statement? Choose A (the red pandas), B (the elephants) or C (the penguins) next to Questions 16-20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "When did the zoo first open?", opts: ["in 1928", "in 1954", "in 1970"], a: 1, trap: "1928 is when the park was created and 1970 is when the aquarium was added. The zoo itself first opened in 1954.", anchor: 4 },
        { n: 12, type: "mcq", q: "Which animals arrived most recently?", opts: ["the elephants", "the red pandas", "the penguins"], a: 1, trap: "The elephants arrived five years ago and the penguins three years ago. The red pandas came this spring - the most recent arrival.", anchor: 5 },
        { n: 13, type: "mcq", q: "What time does the zoo close in winter?", opts: ["6 p.m.", "5 p.m.", "4.30 p.m."], a: 2, trap: "Six o'clock is the summer closing time. In winter the zoo closes earlier, at 4.30.", anchor: 6 },
        { n: 14, type: "mcq", q: "How much does a family ticket cost?", opts: ["£36", "£45", "£54"], a: 1, trap: "£36 would be just two adult tickets, and £54 is a wrong total. The family ticket, covering two adults and two children, costs £45.", anchor: 7 },
        { n: 15, type: "mcq", q: "The Zoo Club is for children aged", opts: ["5 to 7.", "8 to 12.", "13 to 16."], a: 1, trap: "Children under eight have a separate story morning on Sundays. The Zoo Club itself is for children aged 8 to 12.", anchor: 8 },
        { n: 16, type: "match", q: "the animals that are fed first, at 10 a.m.", opts: ["the red pandas", "the elephants", "the penguins"], a: 1, trap: "All three feeding times are given in one sentence: elephants at ten, penguins at midday, red pandas at three. The first feeding is the elephants.", anchor: 9 },
        { n: 17, type: "match", q: "the animals that are fed at midday", opts: ["the red pandas", "the elephants", "the penguins"], a: 2, trap: "Midday is the middle time in the list - the penguins. Do not stop listening at the first time you hear.", anchor: 9 },
        { n: 18, type: "match", q: "the animals that are fed at 3 p.m.", opts: ["the red pandas", "the elephants", "the penguins"], a: 0, trap: "The last feeding time mentioned, three o'clock, belongs to the red pandas.", anchor: 9 },
        { n: 19, type: "match", q: "the animals that visitors can help the keepers to wash", opts: ["the red pandas", "the elephants", "the penguins"], a: 1, trap: "Visitors can help wash the elephants before lunch. The penguins only swim in their pool - nobody washes them.", anchor: 10 },
        { n: 20, type: "match", q: "the animals that now live in the new bamboo enclosure", opts: ["the red pandas", "the elephants", "the penguins"], a: 0, trap: "The new bamboo enclosure near the entrance is the red pandas' home. Bamboo is also their food, which is the clue in the script.", anchor: 10 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about a city zoo. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "f", text: "Welcome to City Zoo. The park around us was created in 1928, but the zoo itself first opened in 1954. The aquarium was added later, in 1970." },
        { t: "speech", sp: "f", text: "Our newest animals are two red pandas, which arrived from China this spring. The elephants came five years ago, and the penguins joined us three years ago." },
        { t: "speech", sp: "f", text: "In summer we open at nine in the morning and close at six. In winter we still open at nine, but we close earlier, at half past four." },
        { t: "speech", sp: "f", text: "An adult ticket costs eighteen pounds and a child's ticket is nine pounds. A family ticket costs forty-five pounds and covers two adults and two children." },
        { t: "speech", sp: "f", text: "For children, our Zoo Club is for ages eight to twelve and meets every Saturday. Younger children, under eight, can come to a story morning on Sundays." },
        { t: "speech", sp: "f", text: "Feeding times are popular, so listen carefully. The elephants are fed first, at ten o'clock. The penguins are fed at midday, and the red pandas at three." },
        { t: "speech", sp: "f", text: "Before lunch, visitors can help our keepers wash the elephants. And do visit the red pandas in their new bamboo enclosure near the entrance." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Discussing a museum-visit project",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who is responsible for each task? Choose A (Anna), B (Ben) or C (the tutor) next to Questions 26-30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "The students' project is about visitors to", opts: ["the art gallery.", "the science centre.", "the City Museum."], a: 2, trap: "The art gallery was their first thought and the science centre was Ben's suggestion, but the place they chose is the City Museum.", anchor: 4 },
        { n: 22, type: "mcq", q: "Their main research question is whether visitors", opts: ["pay enough for tickets.", "read the information labels.", "use the museum café."], a: 1, trap: "Ticket prices and the café are mentioned only to be ruled out. Their real question is whether visitors read the information labels or just look at the objects.", anchor: 6 },
        { n: 23, type: "mcq", q: "When will the students make their visit?", opts: ["on Saturday", "on Sunday", "on Thursday"], a: 2, trap: "Saturday was their first idea, but weekends are too crowded and the museum asked them to come on Thursday instead.", anchor: 7 },
        { n: 24, type: "mcq", q: "How many visitors do they plan to interview?", opts: ["twenty", "thirty", "fifty"], a: 1, trap: "Twenty would be easier and fifty is too many for one morning. Their agreed plan is thirty interviews.", anchor: 9 },
        { n: 25, type: "mcq", q: "What will Anna bring to the museum?", opts: ["a camera", "the questionnaires", "notebooks"], a: 1, trap: "Ben has the camera, and the notebooks will be borrowed at the museum. Anna's job is to bring the questionnaires.", anchor: 10 },
        { n: 26, type: "match", q: "writing the introduction", opts: ["Anna", "Ben", "the tutor"], a: 1, trap: "Ben says he will write the introduction himself. Anna's part in the same sentence is the charts - do not swap the two jobs.", anchor: 11 },
        { n: 27, type: "match", q: "designing the charts for the results", opts: ["Anna", "Ben", "the tutor"], a: 0, trap: "The charts are Anna's task, mentioned together with Ben's introduction. Match each person to their own job.", anchor: 11 },
        { n: 28, type: "match", q: "booking the visit with the museum", opts: ["Anna", "Ben", "the tutor"], a: 2, trap: "The tutor, Dr Price, says she will book the visit herself. The students only have to arrive on time.", anchor: 12 },
        { n: 29, type: "match", q: "writing the conclusion", opts: ["Anna", "Ben", "the tutor"], a: 0, trap: "In the same exchange, the tutor reminds Anna that she agreed to write the conclusion. It is Anna's task, not a shared one.", anchor: 12 },
        { n: 30, type: "match", q: "checking the spelling and grammar", opts: ["Anna", "Ben", "the tutor"], a: 1, trap: "Anna reports that Ben agreed to check all the spelling and grammar before they hand the project in.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two students, Anna and Ben, talking to their tutor about a museum-visit project. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "f2", text: "Our project is about how visitors use the City Museum. We first thought of studying the art gallery, and Ben suggested the science centre, but we chose the City Museum in the end." },
        { t: "speech", sp: "f", text: "Good. And what is your main research question?" },
        { t: "speech", sp: "m2", text: "We want to know whether visitors read the information labels, or just look at the objects. We are not studying ticket prices, and we are not studying the café." },
        { t: "speech", sp: "f2", text: "We will visit on a weekday morning, because weekends are too crowded. Saturday was our first idea, but the museum asked us to come on Thursday instead." },
        { t: "speech", sp: "f", text: "How many visitors do you plan to interview while you are there?" },
        { t: "speech", sp: "m2", text: "We plan to interview thirty visitors. Twenty would be easier, but thirty gives better results. Fifty is too many for one morning." },
        { t: "speech", sp: "f2", text: "I will bring the questionnaires. Ben has the camera for photographs of the displays, and we can borrow notebooks from the desk at the museum." },
        { t: "speech", sp: "m2", text: "For the written project, I will write the introduction, and Anna will design the charts for the results." },
        { t: "speech", sp: "f", text: "I will book the visit with the museum myself. And Anna, remember you said you would write the conclusion." },
        { t: "speech", sp: "f2", text: "Yes. And Ben agreed to check all the spelling and grammar before we hand it in." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: The history of tea",
      groups: [
        { range: [31, 35], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "The History of Tea - Lecture Notes" },
        { range: [36, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "The History of Tea - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "Tea was first grown in ______.", a: ["china"], trap: "Japan and India are named as countries that grew tea later. The lecture says tea was first grown in China.", anchor: 4 },
        { n: 32, type: "text", label: "Tea leaves were first used as a ______.", a: ["medicine"], trap: "Tea later became a drink, but the very first use of the leaves was as a medicine. The note asks for the first use.", anchor: 5 },
        { n: 33, type: "text", label: "The first book about tea was written in the ______ century.", a: ["eighth", "8th", "8"], trap: "A famous tea book also appeared in the twelfth century, but the FIRST book about tea was written in the eighth century.", anchor: 6 },
        { n: 34, type: "text", label: "Tea first arrived in Europe in the year ______.", a: ["1610"], trap: "Two dates are given: tea reached Portugal earlier by a different route is not stated - listen again: Dutch ships first brought tea to Europe in 1610, and it reached England in the 1650s. The question asks about Europe, so 1610 is correct.", anchor: 7 },
        { n: 35, type: "text", label: "In London, tea was first sold in ______ shops.", a: ["coffee"], trap: "Tea was later sold in special tea shops, but at the very beginning Londoners bought it in coffee shops.", anchor: 8 },
        { n: 36, type: "text", label: "Because tea was expensive, rich families kept it in a locked ______.", a: ["box", "caddy"], trap: "The lecturer names the object twice: a locked box, called a caddy. Either word is accepted, but 'cupboard' is not mentioned.", anchor: 9 },
        { n: 37, type: "text", label: "In the 1800s, fast ships called ______ carried tea from China.", a: ["clippers", "clipper"], trap: "Steamships carried tea later in the century. The famous fast ships of the tea trade were the sailing ships called clippers.", anchor: 10 },
        { n: 38, type: "text", label: "The tea bag was invented in the year ______.", a: ["1908"], trap: "1908 is the year a New York merchant invented the tea bag. Other dates in this part of the lecture belong to different events.", anchor: 11 },
        { n: 39, type: "text", label: "Per person, the people of ______ drink the most tea today.", a: ["turkey"], trap: "Ireland is second in the list and Britain is third. Per person, the people of Turkey drink the most tea today.", anchor: 12 },
        { n: 40, type: "text", label: "The lecturer calls tea 'a drink that changed world ______'.", a: ["trade"], trap: "The closing line of the lecture is that tea changed world trade. Listen right to the end - the final sentence holds the answer.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about the history of tea. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "Tea was first grown in China, more than four thousand years ago. Only much later did farmers begin growing it in Japan, and later still in India." },
        { t: "speech", sp: "m", text: "At first, people did not drink tea for pleasure at all. The leaves were used as a medicine, boiled with herbs to treat illness." },
        { t: "speech", sp: "m", text: "The first book about tea was written in the eighth century by a Chinese writer called Lu Yu. Another famous tea book appeared in the twelfth century, but Lu Yu's was the first." },
        { t: "speech", sp: "m", text: "Tea travelled slowly west. Dutch ships first brought tea to Europe in 1610, and it reached England in the 1650s." },
        { t: "speech", sp: "m", text: "In London, tea was first sold in coffee shops, where curious customers paid high prices to taste it. Special tea shops came much later." },
        { t: "speech", sp: "m", text: "Because tea was so expensive, rich families kept it in a locked box, called a caddy, and the lady of the house kept the only key." },
        { t: "speech", sp: "m", text: "In the 1800s, the tea trade became a race. Fast sailing ships, called clippers, carried tea from China to London as quickly as possible. Steamships took over only later." },
        { t: "speech", sp: "m", text: "The tea bag is much younger than most people think. It was invented in 1908 by a New York tea merchant, almost by accident." },
        { t: "speech", sp: "m", text: "Today, tea is drunk all over the world. Per person, the people of Turkey drink the most tea, with Ireland second and Britain third." },
        { t: "speech", sp: "m", text: "So tea began as a medicine in China and became a global habit. I call it a drink that changed world trade. Thank you." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

const LISTENING_6 = {
  id: "listening-6",
  title: "Listening Test 2",
  sections: [
    {
      no: 1, range: [1, 10], title: "Ordering furniture and arranging a delivery",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the delivery order below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "HomeStyle Furniture - Delivery Order" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "What does Sarah decide to order today?", opts: ["a dining table", "a sofa", "a bookcase"], a: 1, trap: "The dining table is rejected because it is too small, and the bookcase is postponed until next month. The item she actually orders today is the sofa.", anchor: 5 },
        { n: 2, type: "mcq", q: "Which sofa does Sarah choose?", opts: ["the grey fabric one", "the brown leather one", "the blue fabric one"], a: 0, trap: "The brown leather sofa is too expensive at £900 and the blue fabric one is out of stock until July. She chooses the grey fabric sofa, which is available now.", anchor: 7 },
        { n: 3, type: "mcq", q: "On which day will the furniture be delivered?", opts: ["Thursday", "Friday", "Saturday"], a: 2, trap: "Thursday is fully booked and Sarah works all day on Friday. Saturday morning is the day they agree on.", anchor: 14 },
        { n: 4, type: "mcq", q: "How much will Sarah pay for delivery?", opts: ["£25", "£40", "nothing - it is free"], a: 2, trap: "£25 is the standard delivery charge and £40 is the express charge, but orders over £500 are delivered free, and Sarah's order is £640, so she pays nothing.", anchor: 15 },
        { n: 5, type: "text", label: "Customer name:", a: ["sarah bennett", "bennett"], trap: "The surname is spelled out letter by letter: B-E-N-N-E-T-T, with a double N and a double T. 'Bennet' with one T is the common wrong spelling.", anchor: 16 },
        { n: 6, type: "text", label: "Number of cushions included:", a: ["four", "4"], trap: "The display model in the shop shows only two cushions, but the assistant confirms the price includes four cushions in total.", anchor: 9 },
        { n: 7, type: "text", label: "Total price (£):", a: ["640", "£640"], trap: "£720 is the price before the discount. With this week's discount applied, the total Sarah actually pays is £640.", anchor: 10 },
        { n: 8, type: "text", label: "Delivery van will arrive at:", a: ["9.30", "9:30"], trap: "The delivery slot runs until 12.30, which is the end of the window, not the arrival time. The van will reach her at 9.30.", anchor: 18 },
        { n: 9, type: "text", label: "Delivery street:", a: ["maple avenue"], trap: "The shop itself is on the High Street, but that is not the delivery address. Sarah's home is at 14 Maple Avenue.", anchor: 17 },
        { n: 10, type: "text", label: "Payment method:", a: ["card", "by card"], trap: "Sarah asks about cash and paying by cheque, but the shop no longer accepts cheques, and for an order of this size it requires card payment, which she agrees to.", anchor: 20 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a customer and a furniture shop assistant about ordering furniture and arranging a delivery. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "m", text: "Good morning, HomeStyle Furniture, how can I help you?" },
        { t: "speech", sp: "f", text: "Hello, I'd like to order some furniture. I looked at the dining table, but it's too small for our room, and the bookcase can wait until next month. Today I want to order the sofa." },
        { t: "speech", sp: "f", text: "I do like the brown leather one, but at nine hundred pounds it's too expensive for me. The blue fabric is nice too." },
        { t: "speech", sp: "m", text: "I'm afraid the blue fabric sofa is out of stock until July. The grey fabric one is available now, and most of our customers choose it." },
        { t: "speech", sp: "f", text: "Then I'll take the grey fabric sofa, please." },
        { t: "speech", sp: "m", text: "Certainly. You asked about cushions - the display model here shows two, but the price includes four cushions in total." },
        { t: "speech", sp: "m", text: "Now, the price. The sofa is seven hundred and twenty pounds, but there is a discount this week, so the total you pay is six hundred and forty pounds." },
        { t: "speech", sp: "f", text: "That's fine. Could you deliver it on Thursday?" },
        { t: "speech", sp: "m", text: "Thursday is fully booked, I'm afraid. Friday is possible." },
        { t: "speech", sp: "f", text: "I work all day on Friday. What about Saturday?" },
        { t: "speech", sp: "m", text: "Saturday morning is free, so we'll deliver then." },
        { t: "speech", sp: "m", text: "As for the delivery charge: standard delivery is twenty-five pounds and express is forty pounds, but orders over five hundred pounds are delivered free, so you pay nothing at all." },
        { t: "speech", sp: "f", text: "My name is Sarah Bennett - that's B, E, N, N, E, T, T." },
        { t: "speech", sp: "f", text: "The delivery address is 14 Maple Avenue. I know your shop is on the High Street, but the furniture is for my home." },
        { t: "speech", sp: "m", text: "Thank you. The van will reach you at nine thirty on Saturday; the delivery slot runs until twelve thirty." },
        { t: "speech", sp: "f", text: "Can I pay in cash when it arrives, or by cheque?" },
        { t: "speech", sp: "m", text: "We don't take cheques any more, and for an order of this size we ask customers to pay by card." },
        { t: "speech", sp: "f", text: "Card it is, then. Thank you very much." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about a town sports centre",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "Where is each activity held? Choose A (the main pool), B (the sports hall) or C (the studio) next to Questions 16-20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "The sports centre opened", opts: ["ten years ago.", "five years ago.", "last year."], a: 1, trap: "The building was a school until ten years ago, and the new gym was added last year. The sports centre itself opened five years ago.", anchor: 4 },
        { n: 12, type: "mcq", q: "A standard adult membership costs", opts: ["£32 a month.", "£38 a month.", "£45 a month."], a: 1, trap: "£32 is the off-peak membership and £45 includes personal training sessions. The standard adult membership is £38 a month.", anchor: 5 },
        { n: 13, type: "mcq", q: "This year, the swimming gala will take place on", opts: ["the first Saturday of June.", "the last Saturday of June.", "the first Sunday of July."], a: 1, trap: "The gala used to be on the first Saturday of June, but this year it has moved to the last Saturday of June. The first Sunday of July is the family fun swim, a different event.", anchor: 6 },
        { n: 14, type: "mcq", q: "How many lanes does the main pool have?", opts: ["six", "eight", "ten"], a: 1, trap: "The old pool in Bridge Street had six lanes, and the centre hoped for ten but the building was not wide enough. The main pool has eight lanes.", anchor: 6 },
        { n: 15, type: "mcq", q: "What is free for members?", opts: ["car parking", "towel hire", "drinks in the café"], a: 0, trap: "Towel hire costs £1 and everyone pays in the café. Car parking is the one thing that is free for members.", anchor: 7 },
        { n: 16, type: "match", q: "The swimming gala", opts: ["the main pool", "the sports hall", "the studio"], a: 0, trap: "The gala is a swimming event, and the speaker confirms it uses the main pool.", anchor: 8 },
        { n: 17, type: "match", q: "Yoga classes", opts: ["the main pool", "the sports hall", "the studio"], a: 2, trap: "Yoga is held in the studio on the first floor - not in the sports hall, where the ball games take place.", anchor: 8 },
        { n: 18, type: "match", q: "Five-a-side football", opts: ["the main pool", "the sports hall", "the studio"], a: 1, trap: "Five-a-side football is played indoors in the sports hall, on the marked courts.", anchor: 9 },
        { n: 19, type: "match", q: "The dance class", opts: ["the main pool", "the sports hall", "the studio"], a: 2, trap: "The dance class meets in the studio on Saturday evenings, where the mirrors and sound system are.", anchor: 9 },
        { n: 20, type: "match", q: "Badminton", opts: ["the main pool", "the sports hall", "the studio"], a: 1, trap: "Badminton shares the sports hall with the football - the speaker places it on the marked courts there.", anchor: 9 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about a town sports centre. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "f", text: "Welcome to Riverside Sports Centre. This building was a school until ten years ago; the sports centre itself opened five years ago, and our new gym was added just last year." },
        { t: "speech", sp: "f", text: "Let me tell you about membership. Our off-peak membership costs thirty-two pounds a month. Standard adult membership is thirty-eight pounds a month, and for forty-five pounds a month you also get personal training sessions." },
        { t: "speech", sp: "f", text: "The main pool has eight lanes. The old pool in Bridge Street had only six, and although we hoped for ten here, the building simply wasn't wide enough. Our annual swimming gala, which used to be held on the first Saturday of June, has moved this year to the last Saturday of June; the first Sunday of July is our family fun swim instead." },
        { t: "speech", sp: "f", text: "A few practical points. Car parking is free for members - just show your membership card at the barrier. Towel hire costs one pound, and I'm afraid everyone has to pay in the café." },
        { t: "speech", sp: "f", text: "Now, where everything happens. The swimming gala uses the main pool, of course. Yoga classes are held in the studio, up on the first floor." },
        { t: "speech", sp: "f", text: "Five-a-side football is played in the sports hall, and badminton uses the marked courts in the sports hall too. The dance class meets in the studio on Saturday evenings, where we have mirrors and a proper sound system." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Discussing exam revision strategies",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Which revision strategy does the tutor recommend for each subject? Choose A (making flashcards), B (practising past papers) or C (teaching the topic to someone else) next to Questions 26-30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "Priya's real exams start in", opts: ["two weeks.", "four weeks.", "six weeks."], a: 1, trap: "The mock exams are in two weeks and the results arrive about six weeks after the exams. The real exams themselves start in four weeks.", anchor: 4 },
        { n: 22, type: "mcq", q: "The tutor says the most important first step is to", opts: ["buy more textbooks.", "make a revision timetable.", "study with friends."], a: 1, trap: "The tutor rejects both buying more textbooks and studying with friends, which he says turns into chatting. His key advice is to make a realistic revision timetable.", anchor: 5 },
        { n: 23, type: "mcq", q: "Where does Priya concentrate best?", opts: ["in the library", "at home", "in a café"], a: 0, trap: "Home is too noisy because of her little brother, and the café costs her a fortune in coffee. She concentrates best in the library.", anchor: 6 },
        { n: 24, type: "mcq", q: "The tutor recommends a break of", opts: ["five minutes.", "fifteen minutes.", "thirty minutes."], a: 1, trap: "Priya's current five-minute breaks are too short to recover, and thirty minutes is too long because she would lose her thread. The tutor recommends fifteen minutes.", anchor: 7 },
        { n: 25, type: "mcq", q: "For the night before an exam, the tutor advises Priya to", opts: ["study all night.", "do a light review and sleep early.", "do no revision at all."], a: 1, trap: "Both extremes are rejected: studying all night and doing nothing at all. The advice is a light review of her notes, then an early night's sleep.", anchor: 8 },
        { n: 26, type: "match", q: "Biology", opts: ["making flashcards", "practising past papers", "teaching the topic to someone else"], a: 0, trap: "Biology has hundreds of new terms to learn, and the tutor says flashcards - one term on each card - are the best way to learn them.", anchor: 10 },
        { n: 27, type: "match", q: "Mathematics", opts: ["making flashcards", "practising past papers", "teaching the topic to someone else"], a: 1, trap: "For mathematics, the tutor says you learn by doing, so the recommendation is practising past papers under timed conditions - not flashcards.", anchor: 11 },
        { n: 28, type: "match", q: "History", opts: ["making flashcards", "practising past papers", "teaching the topic to someone else"], a: 2, trap: "For history, the tutor recommends teaching the topic to someone else, because explaining why events happened shows what you really understand.", anchor: 13 },
        { n: 29, type: "match", q: "French", opts: ["making flashcards", "practising past papers", "teaching the topic to someone else"], a: 0, trap: "French vocabulary is learned in the same way as the biology terms - with flashcards. The tutor groups the two subjects together.", anchor: 10 },
        { n: 30, type: "match", q: "Economics", opts: ["making flashcards", "practising past papers", "teaching the topic to someone else"], a: 1, trap: "Economics needs past-paper practice because of its data-response questions, just like mathematics - not the teaching strategy recommended for history.", anchor: 11 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear a conversation between a student, Priya, and her tutor, in which they discuss exam revision strategies. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "f2", text: "Thank you for seeing me. My mock exams are in two weeks, but the real exams start in four weeks, and the results come about six weeks after that. I really need a better revision plan." },
        { t: "speech", sp: "m", text: "Well, you don't need to buy more textbooks, and studying with friends usually turns into chatting. The most important first step is to make a realistic revision timetable - and then stick to it." },
        { t: "speech", sp: "f2", text: "At home my little brother makes far too much noise, and the café near college costs me a fortune in coffee. I concentrate best in the library, so I'll go there every morning." },
        { t: "speech", sp: "m", text: "Good. Now, about breaks: the five-minute rests you take now are too short to recover, and thirty minutes is too long - you'd lose your thread completely. Take fifteen minutes after each study session." },
        { t: "speech", sp: "m", text: "And for the night before an exam: don't study all night, but don't do nothing at all either. Do a light review of your notes, and then get an early night's sleep." },
        { t: "speech", sp: "f2", text: "Can we go through my subjects one by one? For biology there are hundreds of new terms to learn." },
        { t: "speech", sp: "m", text: "For biology, make flashcards - one term on each card, and test yourself. French vocabulary works in exactly the same way: flashcards are ideal for that too." },
        { t: "speech", sp: "m", text: "Mathematics is different. You learn maths by doing it, so practise past papers under timed conditions. Economics is the same - its data-response questions need past-paper practice." },
        { t: "speech", sp: "f2", text: "And what about history?" },
        { t: "speech", sp: "m", text: "For history, try teaching the topic to someone else. Explaining why events happened, in your own words, shows you what you really understand - and what you don't." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: Penguins",
      groups: [
        { range: [31, 35], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "Penguins - Lecture Notes" },
        { range: [36, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "Penguins - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "Penguins live mainly in the ______ Hemisphere.", a: ["southern"], trap: "Many people picture penguins at the North Pole, but the lecture stresses that no penguins live in the wild in the Arctic. Almost all species live in the Southern Hemisphere.", anchor: 4 },
        { n: 32, type: "text", label: "The largest penguin species is the ______ penguin.", a: ["emperor"], trap: "The king penguin is named first, but it is only the second largest. The largest species of all is the emperor penguin.", anchor: 5 },
        { n: 33, type: "text", label: "Emperor penguins can grow to about ______ centimetres tall.", a: ["120", "120 cm"], trap: "Ninety centimetres is the height of a king penguin. The emperor is far bigger, reaching about 120 centimetres.", anchor: 6 },
        { n: 34, type: "text", label: "Penguins eat fish, squid and small creatures called ______.", a: ["krill"], trap: "Fish and squid are given in the note itself. The lecture calls krill - a tiny shrimp-like creature - the penguins' most important food, and that is the missing word.", anchor: 7 },
        { n: 35, type: "text", label: "A penguin's black and white colouring is a form of ______.", a: ["camouflage"], trap: "The lecturer says the colouring is 'not decoration' - it is camouflage, dark from above against the deep water and white from below against the bright surface.", anchor: 8 },
        { n: 36, type: "text", label: "Male emperor penguins keep the egg warm, balanced on their ______.", a: ["feet"], trap: "The egg is not kept in a nest - there is no nest at all. The male balances it on his feet, covered by a fold of skin.", anchor: 9 },
        { n: 37, type: "text", label: "While guarding the egg, the male emperor penguin does not ______ at all.", a: ["eat"], trap: "During the two months of guarding the egg, the male does not eat at all; he lives on stored body fat while the female is away feeding at sea.", anchor: 10 },
        { n: 38, type: "text", label: "Penguins slide on their stomachs in a movement called ______.", a: ["tobogganing"], trap: "Walking upright is how penguins move on land generally, but sliding on their stomachs across snow and ice has its own name: tobogganing.", anchor: 11 },
        { n: 39, type: "text", label: "The greatest danger to many penguin species today is climate ______.", a: ["change"], trap: "Hunting is now banned almost everywhere and fishing rules protect the penguins' food. The greatest danger the lecturer names is climate change, which warms the oceans and reduces the krill.", anchor: 12 },
        { n: 40, type: "text", label: "Some penguin colonies are now protected inside marine ______.", a: ["reserves"], trap: "The closing point is that some colonies are protected inside marine reserves, where fishing is limited. No other type of protected area is mentioned.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about penguins. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "When people picture penguins, they often imagine the North Pole. In fact, no penguins live in the wild in the Arctic at all: almost all species live in the Southern Hemisphere, around Antarctica and the coasts of South America, Africa and New Zealand." },
        { t: "speech", sp: "m", text: "There are eighteen species of penguin. The second largest is the king penguin, but the largest of all is the emperor penguin." },
        { t: "speech", sp: "m", text: "A king penguin stands about ninety centimetres tall. The emperor is far bigger - an adult can grow to about one hundred and twenty centimetres." },
        { t: "speech", sp: "m", text: "Penguins hunt in the sea. They eat fish and squid, but their most important food is a tiny, shrimp-like creature called krill." },
        { t: "speech", sp: "m", text: "Their black backs and white bellies are not decoration. This colouring is a form of camouflage: from above, the dark back blends with the deep water, and from below, the white belly matches the bright surface." },
        { t: "speech", sp: "m", text: "Breeding is remarkable. The female lays a single egg, and the male keeps it warm, balanced on his feet and covered by a fold of skin, through the Antarctic winter. There is no nest at all." },
        { t: "speech", sp: "m", text: "During those two months, the male does not eat at all. He lives on stored body fat, while the female returns to the sea to feed." },
        { t: "speech", sp: "m", text: "On land, penguins walk upright, but on snow and ice they often travel faster by sliding on their stomachs - a movement called tobogganing." },
        { t: "speech", sp: "m", text: "Today, hunting penguins is banned almost everywhere, and many fishing rules protect their food supply. The greatest danger now is climate change, which is warming the oceans and reducing the krill." },
        { t: "speech", sp: "m", text: "The good news, to finish, is that some penguin colonies are now protected inside marine reserves, where fishing is limited and the birds can feed in safety. Thank you." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

const LISTENING_7 = {
  id: "listening-7",
  title: "Listening Test 3",
  sections: [
    {
      no: 1, range: [1, 10], title: "Booking a boat trip for a birthday",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the booking form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "River Cruises - Birthday Booking Form" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "The boat trip is a birthday treat for the man's", opts: ["wife.", "daughter.", "mother."], a: 1, trap: "His wife is mentioned (their anniversary trip last year) and his mother too (her seventieth, next year). This booking is for his daughter, who is turning eighteen.", anchor: 4 },
        { n: 2, type: "mcq", q: "The man chooses the boat that carries", opts: ["12 passengers.", "25 passengers.", "40 passengers."], a: 1, trap: "The small boat (12) is too small and the large boat (40) too big for about twenty guests. He chooses the medium boat, which carries 25.", anchor: 6 },
        { n: 3, type: "mcq", q: "The trip will take place on", opts: ["Saturday 14th June.", "Sunday 15th June.", "Saturday 21st June."], a: 1, trap: "Saturday the 14th is fully booked and on Saturday the 21st the boat is being repaired. The only free day is Sunday the 15th.", anchor: 7 },
        { n: 4, type: "mcq", q: "The boat leaves at", opts: ["11 a.m.", "2 p.m.", "6 p.m."], a: 1, trap: "Eleven is the morning trip and six is the evening trip. He books the afternoon trip, which leaves at 2 p.m.", anchor: 10 },
        { n: 5, type: "text", label: "Name:", a: ["daniel okafor", "okafor"], trap: "The surname is spelled out letter by letter: O-K-A-F-O-R. Copy the spelling you hear, not a guess.", anchor: 12 },
        { n: 6, type: "text", label: "Number of guests:", a: ["22", "twenty-two"], trap: "He first says 'about twenty', but the final counted number is twenty-two. Always use the corrected final figure.", anchor: 13 },
        { n: 7, type: "text", label: "Birthday cake flavour:", a: ["lemon"], trap: "Chocolate is the brother's favourite, and vanilla is offered too. The daughter's cake is lemon.", anchor: 15 },
        { n: 8, type: "text", label: "Trip lasts ______ hours in total.", a: ["3", "three"], trap: "The sailing itself is two and a half hours, but with boarding the whole trip lasts three hours - and the form asks for the total.", anchor: 16 },
        { n: 9, type: "text", label: "Total cost (£):", a: ["340", "£340"], trap: "The boat hire is £300 and the cake £40, giving £340 in total. The £100 deposit is only part of the payment, not the total.", anchor: 17 },
        { n: 10, type: "text", label: "For the music, bring your own ______.", a: ["phone"], trap: "The company provides the speakers, so 'speakers' is wrong. What the customer must bring himself is his phone, with the music on it.", anchor: 19 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a man and a woman who works for a boat company. The man is booking a boat trip for a birthday. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "m", text: "Hello, I'd like to book a boat trip, please. Last year I took my wife out on the river for our anniversary, and next year it's my mother's seventieth - but this booking is for my daughter. She's turning eighteen." },
        { t: "speech", sp: "f", text: "How lovely. We have three boats: the small one carries twelve passengers, the medium one carries twenty-five, and the large one carries forty." },
        { t: "speech", sp: "m", text: "We expect about twenty guests, so the small boat is too small and the large one is far too big. The medium boat sounds right." },
        { t: "speech", sp: "f", text: "Now, dates. Saturday the fourteenth of June is fully booked, I'm afraid, and on Saturday the twenty-first the boat is being repaired. But Sunday the fifteenth is free." },
        { t: "speech", sp: "m", text: "Sunday the fifteenth, then. That works well." },
        { t: "speech", sp: "f", text: "We run three trips a day. The morning trip leaves at eleven, the evening trip at six, and the afternoon trip at two." },
        { t: "speech", sp: "m", text: "Two o'clock suits us best - the morning is too early for teenagers, and six is too late. Could I give you my details?" },
        { t: "speech", sp: "f", text: "Of course. Your name, please?" },
        { t: "speech", sp: "m", text: "Daniel Okafor. That's O-K-A-F-O-R." },
        { t: "speech", sp: "m", text: "And we've now counted the guests properly - with all the family, it's twenty-two people in total." },
        { t: "speech", sp: "f", text: "We can also provide a birthday cake. We offer chocolate, vanilla or lemon." },
        { t: "speech", sp: "m", text: "Lemon, please. Chocolate is her brother's favourite, not hers - lemon is what she always chooses." },
        { t: "speech", sp: "f", text: "The sailing itself takes two and a half hours, but with boarding and the birthday presentation, the whole trip lasts three hours in total." },
        { t: "speech", sp: "f", text: "As for cost: the boat hire is three hundred pounds and the cake is forty pounds, so that's three hundred and forty pounds altogether." },
        { t: "speech", sp: "f", text: "A deposit of one hundred pounds is payable today, and the rest on the day." },
        { t: "speech", sp: "f", text: "One last thing: we provide speakers on board, but please bring your own phone with your music on it." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about a street festival",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "Which area of the festival is best for each activity? Choose A (the food quarter), B (the craft market) or C (the children's zone) next to Questions 16-20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "This year, the festival takes place on", opts: ["the last weekend in July.", "the first weekend in August.", "the last weekend in August."], a: 1, trap: "Late July was last year's date and late August is next year's plan. This year the festival is on the first weekend of August.", anchor: 4 },
        { n: 12, type: "mcq", q: "The festival opens to the public at", opts: ["10 a.m.", "11 a.m.", "12 noon."], a: 1, trap: "Ten o'clock is when stallholders may set up, and noon is when the mayor speaks. The public opening is at eleven.", anchor: 5 },
        { n: 13, type: "mcq", q: "Which road stays OPEN during the festival?", opts: ["Mill Street", "Church Lane", "Station Road"], a: 2, trap: "Mill Street and Church Lane are both closed to traffic. Only Station Road stays open, so that buses can still run.", anchor: 6 },
        { n: 14, type: "mcq", q: "The headline band will perform", opts: ["on the main stage in the market square.", "in the church hall.", "on the river stage."], a: 0, trap: "The river stage hosts smaller acts and the church hall is used for talks. The headline band plays on the main stage in the market square.", anchor: 7 },
        { n: 15, type: "mcq", q: "Visitors who drive should park", opts: ["free at the school.", "at the leisure centre for £5.", "on Station Road."], a: 1, trap: "The school car park was free last year but is closed this year for building work. The recommended parking is the leisure centre, at five pounds.", anchor: 8 },
        { n: 16, type: "match", q: "Eating hot noodles", opts: ["the food quarter", "the craft market", "the children's zone"], a: 0, trap: "The famous noodle bar is one of the forty stalls in the food quarter on Mill Street.", anchor: 10 },
        { n: 17, type: "match", q: "Buying handmade jewellery", opts: ["the food quarter", "the craft market", "the children's zone"], a: 1, trap: "Handmade jewellery is sold in the craft market - 'handmade' is the clue that it is a craft, not food or children's entertainment.", anchor: 11 },
        { n: 18, type: "match", q: "Face painting", opts: ["the food quarter", "the craft market", "the children's zone"], a: 2, trap: "Face painting is an activity for children, and the speaker places it in the children's zone in the school garden.", anchor: 12 },
        { n: 19, type: "match", q: "Listening to a poetry reading", opts: ["the food quarter", "the craft market", "the children's zone"], a: 1, trap: "Poetry readings take place in the craft market's tent - not on a music stage, which the talk never mentions for poetry.", anchor: 11 },
        { n: 20, type: "match", q: "Watching a puppet show", opts: ["the food quarter", "the craft market", "the children's zone"], a: 2, trap: "The puppet show runs every hour in the children's zone, together with the face painting.", anchor: 12 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about a street festival in a small town. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "f", text: "Welcome, everyone, to this talk about the Mill Street Festival. Last year we held it on the last weekend in July, and next year it moves to the end of August - but this year, the festival takes place on the first weekend of August." },
        { t: "speech", sp: "f", text: "On the Saturday, stallholders may arrive from ten o'clock to set up. The festival itself opens to the public at eleven, and the mayor will say a few words at noon." },
        { t: "speech", sp: "f", text: "Now, road closures. Mill Street and Church Lane will be closed to all traffic for the whole day. Station Road, however, stays open, so that the buses can still run." },
        { t: "speech", sp: "f", text: "For music lovers: smaller acts will play on the river stage, and the church hall will host talks and exhibitions. But our headline band, The Northern Lights, will perform on the main stage in the market square." },
        { t: "speech", sp: "f", text: "If you are coming by car, please note that the school car park - which was free last year - is closed this year because of building work. Instead, please park at the leisure centre, where parking costs five pounds for the day." },
        { t: "speech", sp: "f", text: "Let me finish by describing the festival's three areas." },
        { t: "speech", sp: "f", text: "First, the food quarter, along Mill Street, where more than forty stalls will serve food from around the world - including our famous noodle bar and the bakery tent." },
        { t: "speech", sp: "f", text: "Second, the craft market in Church Lane, selling handmade jewellery and pottery - and do visit its tent, where local poets will give poetry readings during the afternoon." },
        { t: "speech", sp: "f", text: "Finally, the children's zone, in the school garden, with face painting all day and a puppet show every hour. Thank you, and enjoy the festival!" },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Planning a survey about sleep habits",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who will do each task? Choose A (Priya), B (Tom) or C (both of them) next to Questions 26-30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "The students' survey will focus on", opts: ["students' bedtime routines.", "the science of dreaming.", "sleep in older people."], a: 0, trap: "Dreaming is the psychology class's topic and older people's sleep belongs to another group. Priya and Tom are surveying students' bedtime routines.", anchor: 4 },
        { n: 22, type: "mcq", q: "The tutor says they need at least", opts: ["50 responses.", "100 responses.", "150 responses."], a: 1, trap: "Fifty is described as too few and a hundred and fifty as unrealistic. The tutor's requirement is at least one hundred responses.", anchor: 5 },
        { n: 23, type: "mcq", q: "They decide to collect answers using", opts: ["paper questionnaires in the library.", "an online form.", "interviews in the canteen."], a: 1, trap: "Paper questionnaires would take too long to type up, and the canteen is too noisy for interviews. They settle on an online form.", anchor: 6 },
        { n: 24, type: "mcq", q: "The survey must be finished by", opts: ["the end of this week.", "next Wednesday.", "the end of term."], a: 1, trap: "The end of this week was the original deadline, but the tutor extended it. The end of term is too late - the new deadline is next Wednesday.", anchor: 7 },
        { n: 25, type: "mcq", q: "The first question of the survey will ask about", opts: ["phone use before bed.", "age group.", "hours of sleep per night."], a: 2, trap: "Phone use is deliberately moved to later in the survey, and age group is already printed on the form. The first question asks how many hours students sleep per night.", anchor: 8 },
        { n: 26, type: "match", q: "Designing the online form", opts: ["Priya", "Tom", "both of them"], a: 1, trap: "Tom says 'I'll design the online form - that's my task.' Priya's jobs come in the next part of the conversation.", anchor: 9 },
        { n: 27, type: "match", q: "Writing the introduction to the survey", opts: ["Priya", "Tom", "both of them"], a: 0, trap: "Priya says she will write the introduction herself. Do not confuse it with analysing the results, which is Tom's second job.", anchor: 10 },
        { n: 28, type: "match", q: "Analysing the results", opts: ["Priya", "Tom", "both of them"], a: 1, trap: "Priya assigns the analysis to Tom in the same sentence as her own introduction job - each person takes one of the two tasks.", anchor: 10 },
        { n: 29, type: "match", q: "Presenting the findings to the class", opts: ["Priya", "Tom", "both of them"], a: 2, trap: "Tom explicitly says they should BOTH present the findings together - this is a shared job, not one person's.", anchor: 11 },
        { n: 30, type: "match", q: "Sharing the survey link with students", opts: ["Priya", "Tom", "both of them"], a: 2, trap: "Priya will post the link in the student group AND Tom will email it to his classes, so sharing the link is also a job for both of them.", anchor: 12 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two students, Priya and Tom, planning a survey about sleep habits. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "f2", text: "Right, Tom, our survey. We're looking at students' sleep habits - mainly their bedtime routines. We're not studying the science of dreaming; that's the psychology class. And older people's sleep is the other group's project." },
        { t: "speech", sp: "m2", text: "Agreed. The tutor says we need at least a hundred responses. Fifty would be too few, and a hundred and fifty just isn't realistic in two weeks." },
        { t: "speech", sp: "f2", text: "How shall we collect them? Paper questionnaires in the library would take ages to type up, and the canteen is far too noisy for interviews. Let's use an online form - much quicker." },
        { t: "speech", sp: "m2", text: "Good idea. And the deadline - it isn't the end of this week any more; the tutor has extended it. We have until next Wednesday. The end of term would be too late." },
        { t: "speech", sp: "f2", text: "For the questions themselves: let's not start with phone use before bed - that can come later. Age group is already printed at the top of the form. So the first question should ask how many hours they sleep per night." },
        { t: "speech", sp: "m2", text: "Fine. Now let's divide the jobs. I'll design the online form - that's my task." },
        { t: "speech", sp: "f2", text: "And I'll write the introduction explaining what the survey is for. Tom, you can analyse the results afterwards, with the spreadsheet." },
        { t: "speech", sp: "m2", text: "OK. And the presentation - I think we should both present the findings to the class together. It looks better as a pair." },
        { t: "speech", sp: "f2", text: "Agreed. And sharing the link is a job for both of us as well: I'll post it in the student group, and you can email it to your classes." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: Famous bridges",
      groups: [
        { range: [31, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "Famous Bridges - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "The Golden Gate Bridge is painted in a colour called international ______.", a: ["orange"], trap: "Many people guess 'red', and the bridge's name suggests gold. The lecturer states its official colour is international orange.", anchor: 4 },
        { n: 32, type: "text", label: "The Millau Viaduct in France is taller than the ______ Tower.", a: ["eiffel"], trap: "Only one tower is named in this part of the lecture: the bridge's highest mast stands taller than the Eiffel Tower.", anchor: 5 },
        { n: 33, type: "text", label: "Sydney Harbour Bridge is nicknamed the ______.", a: ["coathanger", "coat hanger"], trap: "The nickname comes from the shape of its great arch: the Coathanger. Listen for the nickname, not the bridge's official name.", anchor: 6 },
        { n: 34, type: "text", label: "The Akashi Kaikyo Bridge in Japan was built to withstand strong winds and ______.", a: ["earthquakes"], trap: "Winds are given in the notes; the second danger the bridge was designed to survive is earthquakes, which are common in Japan.", anchor: 7 },
        { n: 35, type: "text", label: "Tower Bridge in London is often confused with ______ Bridge.", a: ["london"], trap: "Tourists confuse Tower Bridge with the plainer London Bridge nearby. The famous one in the question is Tower Bridge, so the missing name is London.", anchor: 8 },
        { n: 36, type: "text", label: "The Brooklyn Bridge was the first bridge to use cables made of ______.", a: ["steel"], trap: "Iron was the older material for bridge cables. Brooklyn Bridge was the first to use steel - the new material is the answer.", anchor: 9 },
        { n: 37, type: "text", label: "The present Rialto Bridge in Venice is built entirely of ______.", a: ["stone"], trap: "Earlier versions of the bridge were wooden and collapsed. The present bridge, from 1591, is built of stone.", anchor: 10 },
        { n: 38, type: "text", label: "The Danyang-Kunshan Grand Bridge in China is over 164 ______ long.", a: ["kilometres"], trap: "The lecturer gives the length as 'more than a hundred and sixty-four kilometres'. The unit, not the number, is the missing word here.", anchor: 11 },
        { n: 39, type: "text", label: "The Oresund Bridge links Denmark and ______.", a: ["sweden"], trap: "Denmark is given in the notes; the country at the other end of the bridge is Sweden. The undersea tunnel is a detail, not a place.", anchor: 12 },
        { n: 40, type: "text", label: "The lecturer concludes that bridges are symbols of ______ between people.", a: ["connection"], trap: "The closing line sums up the whole lecture: bridges are symbols of connection between people and places. Listen to the very end for it.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about some of the world's most famous bridges. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "Good morning. We begin in San Francisco, with the Golden Gate Bridge. Despite its name, it is not gold - and, despite what many visitors think, it is not red either. Its official colour is called international orange, chosen so the bridge can be seen in the city's famous fog." },
        { t: "speech", sp: "m", text: "From America to France, and the Millau Viaduct - the tallest bridge in the world. Its highest mast rises above the clouds, standing taller than the Eiffel Tower itself." },
        { t: "speech", sp: "m", text: "In Australia, Sydney Harbour Bridge is loved by local people, who, because of the shape of its great steel arch, affectionately call it the Coathanger." },
        { t: "speech", sp: "m", text: "Japan's Akashi Kaikyo Bridge has the longest central span of any suspension bridge in the world. It was designed to survive the region's powerful winds and its frequent earthquakes." },
        { t: "speech", sp: "m", text: "Back in Europe: Tower Bridge in London, with its twin towers, is probably the most photographed bridge in Britain. Yet tourists constantly confuse it with London Bridge, a much plainer bridge a short distance away." },
        { t: "speech", sp: "m", text: "The Brooklyn Bridge in New York opened in 1883. Earlier bridges had hung their roads from iron cables, but Brooklyn was the first bridge in the world to use cables made of steel." },
        { t: "speech", sp: "m", text: "Venice's Rialto Bridge has an even longer history. The first versions were built of wood, and they collapsed. The bridge you see today, completed in 1591, is built entirely of stone." },
        { t: "speech", sp: "m", text: "The longest bridge on Earth is in China: the Danyang-Kunshan Grand Bridge, a railway viaduct that stretches for more than a hundred and sixty-four kilometres." },
        { t: "speech", sp: "m", text: "Finally, the Oresund Bridge, which carries cars and trains between Denmark and Sweden - for part of its length it runs through an undersea tunnel." },
        { t: "speech", sp: "m", text: "So, from orange steel to white stone, bridges are far more than engineering. Above all, they are symbols of connection between people and places. Thank you." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

const LISTENING_8 = {
  id: "listening-8",
  title: "Listening Test 4",
  sections: [
    {
      no: 1, range: [1, 10], title: "Renting a car for a holiday",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the booking form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "Harbour Rentals - Booking Form" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "How long does the man want to hire the car for?", opts: ["five days", "a week", "ten days"], a: 1, trap: "He first says five days, then changes his mind. Ten days is only mentioned as the period that earns a discount - he books a full week.", anchor: 5 },
        { n: 2, type: "mcq", q: "Which type of car does the man choose?", opts: ["a small city car", "a medium family car", "a large estate car"], a: 1, trap: "The small city car is too small for their luggage and the large estate car is too expensive. He settles on the medium family car.", anchor: 7 },
        { n: 3, type: "mcq", q: "Which extra does the man decide to add?", opts: ["a child seat", "satellite navigation", "extra insurance cover"], a: 2, trap: "Satellite navigation is already included free, and he refuses the child seat because his children are teenagers. The extra he pays for is the insurance cover.", anchor: 9 },
        { n: 4, type: "mcq", q: "Where will the man collect the car?", opts: ["at the airport", "at his hotel", "at the rental office"], a: 0, trap: "Delivery to the hotel is offered for a fee and the office is mentioned as the company's base, but because they are flying in, he chooses to collect the car at the airport.", anchor: 11 },
        { n: 5, type: "text", label: "Customer surname:", a: ["harrington"], trap: "The surname is spelled out letter by letter: H-A-R-R-I-N-G-T-O-N. Copy the spelling exactly.", anchor: 13 },
        { n: 6, type: "text", label: "Pick-up date:", a: ["14 july", "july 14"], trap: "The family land late on the 13th, which is the distractor date. They collect the car the next morning, the 14th of July.", anchor: 15 },
        { n: 7, type: "text", label: "Total cost (£):", a: ["315", "£315"], trap: "£280 is the basic weekly price without insurance. Once the extra cover he chose is added, the total is £315.", anchor: 16 },
        { n: 8, type: "text", label: "Colour of car:", a: ["silver"], trap: "He asks for blue, but both blue cars are booked. Of the two colours left, he rejects black because it gets too hot, and chooses silver.", anchor: 19 },
        { n: 9, type: "text", label: "Drop-off time:", a: ["10.30", "10:30"], trap: "Two o'clock is the time of their flight home, not the drop-off. They will return the car at half past ten, which is 10.30.", anchor: 21 },
        { n: 10, type: "text", label: "Deposit (£):", a: ["200", "£200"], trap: "The £150 deposit applies only to small cars. For the medium car he has booked, the refundable deposit is £200.", anchor: 22 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a man and a car hire company about renting a car for a holiday. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "f", text: "Good morning, Harbour Rentals, Sarah speaking. How can I help you today?" },
        { t: "speech", sp: "m", text: "Hello. I'd like to hire a car for our holiday. At first I thought five days would be enough, but we've changed our plans, so we'll need it for a full week." },
        { t: "speech", sp: "f", text: "That's fine. Just so you know, there is a discount if you take a car for ten days or more, but a week is no problem at all." },
        { t: "speech", sp: "m", text: "There are four of us, with a lot of luggage, so a small city car won't do. The large estate car looks rather expensive - I think the medium family car is the sensible choice." },
        { t: "speech", sp: "f", text: "Good choice. The medium car comes with satellite navigation free of charge. We can also add a child seat, or extra insurance cover for peace of mind." },
        { t: "speech", sp: "m", text: "We don't need a child seat - our children are teenagers now. But I'll take the extra insurance cover, please." },
        { t: "speech", sp: "f", text: "Certainly. For collection, you can pick the car up here at our office, we can deliver it to your hotel for a small fee, or you can collect it at the airport." },
        { t: "speech", sp: "m", text: "The airport, please. We're flying in, so that will save us a taxi journey." },
        { t: "speech", sp: "f", text: "No problem. Could I take your surname, please?" },
        { t: "speech", sp: "m", text: "It's Harrington. H-A-R-R-I-N-G-T-O-N." },
        { t: "speech", sp: "f", text: "Thank you. And which date would you like to collect the car?" },
        { t: "speech", sp: "m", text: "We actually land late on the thirteenth, but we'll stay near the airport that night and collect the car the next morning, on the fourteenth of July." },
        { t: "speech", sp: "f", text: "Let me work out the price. The basic cost for the week is two hundred and eighty pounds. With the extra insurance cover added, the total comes to three hundred and fifteen pounds." },
        { t: "speech", sp: "m", text: "That sounds reasonable. Could we have the blue one? It looks very nice in the photographs." },
        { t: "speech", sp: "f", text: "I'm afraid both of our blue cars are already booked for that week. We have the same model in black or in silver." },
        { t: "speech", sp: "m", text: "Silver, then. Black cars get far too hot in the sun." },
        { t: "speech", sp: "f", text: "Silver it is. And what time will you bring the car back on the final day?" },
        { t: "speech", sp: "m", text: "Our flight home is at two o'clock, so we'll drop the car off at half past ten, to be safe." },
        { t: "speech", sp: "f", text: "Finally, we take a refundable deposit. It's one hundred and fifty pounds for our small cars, but for the medium car it's two hundred pounds." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about a bird sanctuary",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "Where is each bird most likely to be seen? Choose the correct place next to Questions 16-20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "The sanctuary first opened to the public in", opts: ["1987.", "1998.", "2009."], a: 1, trap: "Local people first suggested protecting the site in 1987, and the visitor centre was added in 2009. The sanctuary itself opened to the public in 1998.", anchor: 4 },
        { n: 12, type: "mcq", q: "How many bird species have now been recorded at the sanctuary?", opts: ["about 90", "over 120", "nearly 200"], a: 1, trap: "About 90 species were recorded in the first year, and nearly 200 is the total for the whole county. The sanctuary's own list now stands at over 120.", anchor: 5 },
        { n: 13, type: "mcq", q: "The birds of prey display takes place at", opts: ["11 a.m.", "1 p.m.", "3 p.m."], a: 1, trap: "Eleven o'clock is when the wardens feed the birds, and the guided walk leaves at three. The display is at one o'clock.", anchor: 6 },
        { n: 14, type: "mcq", q: "Visitors who want to use the photography hide must", opts: ["book in advance.", "pay a separate fee.", "be sanctuary members."], a: 0, trap: "The hide is free and open to non-members, which rules out the other two options. The only requirement is booking in advance because places are limited.", anchor: 7 },
        { n: 15, type: "mcq", q: "Visitors are asked NOT to", opts: ["feed the birds with shop-bought seed.", "take photographs of the birds.", "play recorded bird calls."], a: 2, trap: "Feeding with seed from the shop and taking photographs are both welcomed. Playing recorded calls is forbidden because the sounds stress the birds.", anchor: 8 },
        { n: 16, type: "match", q: "The kingfisher", opts: ["near the visitor centre", "by the lake", "in the reed beds"], a: 1, trap: "The kingfisher hunts fish and is easiest to spot by the lake in the early morning. The reed beds are the bittern's home, not the kingfisher's.", anchor: 10 },
        { n: 17, type: "match", q: "The bittern", opts: ["near the visitor centre", "by the lake", "in the reed beds"], a: 2, trap: "The shy bittern hides in the reed beds, where visitors hear its booming call. It is not a lake bird like the kingfisher.", anchor: 12 },
        { n: 18, type: "match", q: "The barn owl", opts: ["near the visitor centre", "by the lake", "in the reed beds"], a: 0, trap: "The barn owls nest in the old barn near the visitor centre and hunt at dusk. The other two places belong to the water birds.", anchor: 11 },
        { n: 19, type: "match", q: "The osprey", opts: ["near the visitor centre", "by the lake", "in the reed beds"], a: 1, trap: "Like the kingfisher, the osprey hunts over the lake in summer, diving for fish. It is not based near the visitor centre.", anchor: 10 },
        { n: 20, type: "match", q: "The reed warbler", opts: ["near the visitor centre", "by the lake", "in the reed beds"], a: 2, trap: "The clue is in the name: reed warblers live among the reeds in spring, in the same area as the bittern.", anchor: 12 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk given by a warden at a bird sanctuary. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "f", text: "Welcome to Marshfield Bird Sanctuary. Local people first suggested protecting this site back in 1987, and after years of hard work the sanctuary finally opened to the public in 1998. Our visitor centre is much newer - that was added in 2009." },
        { t: "speech", sp: "f", text: "In our first year, we recorded about ninety species here. The county as a whole has nearly two hundred, and our own list at Marshfield now stands at over one hundred and twenty species." },
        { t: "speech", sp: "f", text: "A few times to remember. The wardens feed the birds at eleven each morning. Our popular birds of prey display is at one o'clock, and the guided walk sets off at three." },
        { t: "speech", sp: "f", text: "Our photography hide overlooks the lake. It is completely free to use, and you do not need to be a member - but places are limited, so everyone must book in advance at the visitor centre." },
        { t: "speech", sp: "f", text: "Two requests before you go out. Please do feed the birds, but only with seed from our shop, and photography is very welcome. However, never play recorded bird calls on your phone - those sounds stress the birds, especially in the breeding season." },
        { t: "speech", sp: "f", text: "Now, where to see our best-known birds." },
        { t: "speech", sp: "f", text: "The kingfisher is easiest to spot by the lake in the early morning, sitting on a low branch above the water. The osprey also hunts over the lake in summer, diving spectacularly for fish." },
        { t: "speech", sp: "f", text: "Our barn owls nest in the old barn near the visitor centre, and on a fine evening you can often see one hunting over the field at dusk." },
        { t: "speech", sp: "f", text: "Finally, the reed beds are home to the shy bittern - you will probably hear its deep, booming call rather than see it - and to hundreds of reed warblers, which arrive each spring." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Discussing a science competition entry",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who is responsible for each task? Choose the correct person next to Questions 26-30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "The students' competition project is", opts: ["a water filter for villages.", "a robot that sorts recycling.", "a solar-powered cooker."], a: 0, trap: "The recycling robot was last year's idea, which they have dropped, and the solar-powered cooker belongs to another team. Their project is the water filter.", anchor: 5 },
        { n: 22, type: "mcq", q: "Why did the students choose this topic?", opts: ["Their teacher suggested it.", "Priya's uncle works in water engineering.", "They read about it in a magazine."], a: 1, trap: "The magazine article was about robots, and their teacher actually wanted a solar-power project. The idea came from Priya's uncle, who works in water engineering.", anchor: 7 },
        { n: 23, type: "mcq", q: "What is the main problem with their first model?", opts: ["It is too expensive to make.", "The water passes through it too slowly.", "It is too heavy to carry."], a: 1, trap: "They praise the model for being cheap and light, which rules out the other two options. The real problem is speed - it takes an hour to fill one bottle.", anchor: 9 },
        { n: 24, type: "mcq", q: "Entries for the competition close on", opts: ["12 May.", "19 May.", "26 May."], a: 1, trap: "The 12th of May is only the school's internal deadline, and the 26th is the date of the final. Competition entries themselves close on 19 May.", anchor: 11 },
        { n: 25, type: "mcq", q: "What do the students agree to do this weekend?", opts: ["Build a second model", "Interview local families", "Write the project report"], a: 0, trap: "The report is already drafted, and the interviews must wait until the model works properly. This weekend they will build a second model with a wider pipe.", anchor: 12 },
        { n: 26, type: "match", q: "Designing the poster", opts: ["Priya", "Tom", "their teacher"], a: 1, trap: "Priya will write the words for the poster, but the design and layout are Tom's job because he is better at it.", anchor: 15 },
        { n: 27, type: "match", q: "Ordering the filter materials", opts: ["Priya", "Tom", "their teacher"], a: 2, trap: "Neither student may order the materials: school rules say only staff can order equipment, so their teacher has to do it.", anchor: 17 },
        { n: 28, type: "match", q: "Writing the introduction to the report", opts: ["Priya", "Tom", "their teacher"], a: 0, trap: "Priya takes this job herself because she already has notes for it. Tom's jobs are the poster design and the filming, not the writing.", anchor: 18 },
        { n: 29, type: "match", q: "Filming the demonstration", opts: ["Priya", "Tom", "their teacher"], a: 1, trap: "Priya will present the demonstration in front of the camera, so the filming itself is Tom's responsibility.", anchor: 19 },
        { n: 30, type: "match", q: "Booking the display table", opts: ["Priya", "Tom", "their teacher"], a: 0, trap: "Tom assumes their teacher will book the table, but Priya says she has already emailed the organisers herself - so the booking is her job, and it is already done.", anchor: 21 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two students, Priya and Tom, discussing their entry for a science competition. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "f2", text: "Right, Tom, let's go over our science competition entry. I'm glad we dropped last year's idea - the robot that sorts recycling was fun, but this is much better." },
        { t: "speech", sp: "m2", text: "Definitely. And the solar-powered cooker is Team B's project anyway. Our water filter for villages is far more original." },
        { t: "speech", sp: "m2", text: "Remind me why we chose water, though. Was it that magazine article?" },
        { t: "speech", sp: "f2", text: "No, that article was about robots. It was my uncle - he works in water engineering, and he told me about villages where the river water isn't safe to drink. Our teacher actually wanted us to do something with solar power." },
        { t: "speech", sp: "f2", text: "Now, the first model. The good news is that the materials are cheap, and the filter is light enough to carry easily." },
        { t: "speech", sp: "m2", text: "True. The real problem is speed - the water drips through so slowly that it takes a whole hour to fill one bottle." },
        { t: "speech", sp: "m2", text: "When do we have to submit everything? Our school wants the entry forms by the twelfth of May, doesn't it?" },
        { t: "speech", sp: "f2", text: "That's just the school's internal date. The competition itself closes entries on the nineteenth of May, and the final takes place on the twenty-sixth." },
        { t: "speech", sp: "f2", text: "So, this weekend - the report is basically drafted already, and we can't interview families until the model actually works. Let's build a second model with a wider pipe." },
        { t: "speech", sp: "m2", text: "Agreed. A second model this weekend, then." },
        { t: "speech", sp: "m2", text: "Let's divide the remaining jobs, then." },
        { t: "speech", sp: "f2", text: "I'll write the text for the poster, but you're much better at design, Tom - you do the layout and the pictures." },
        { t: "speech", sp: "m2", text: "Fine. What about ordering the filter materials for the second model?" },
        { t: "speech", sp: "f2", text: "School rules - only staff are allowed to order equipment, so our teacher has to do that one." },
        { t: "speech", sp: "f2", text: "I'll write the introduction to the report as well - I've already got notes for it." },
        { t: "speech", sp: "m2", text: "And the demonstration video: you'll present it, Priya, and I'll do the filming." },
        { t: "speech", sp: "m2", text: "I suppose our teacher books the display table for the final as well?" },
        { t: "speech", sp: "f2", text: "No - I emailed the organisers about that yesterday, so that's my job, and it's already done." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: The history of coffee",
      groups: [
        { range: [31, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "The History of Coffee - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "Coffee was first discovered growing wild in ______.", a: ["ethiopia"], trap: "Yemen is where coffee was first grown commercially, but the plant itself was discovered growing wild in Ethiopia. Discovery and cultivation are two different facts.", anchor: 4 },
        { n: 32, type: "text", label: "According to legend, a ______ noticed that his goats became lively after eating the berries.", a: ["goatherd", "goat herder"], trap: "In some versions of the story the man is called a shepherd, but in the legend as told in this lecture he is a goatherd, watching his goats.", anchor: 5 },
        { n: 33, type: "text", label: "Coffee was first grown commercially in ______.", a: ["yemen"], trap: "Ethiopia is the tempting answer, but that is where coffee was discovered. The first commercial growing and trading happened in Yemen.", anchor: 6 },
        { n: 34, type: "text", label: "Coffee arrived in Europe through the Italian port of ______.", a: ["venice"], trap: "France is mentioned as one of the countries coffee spread to afterwards. It first arrived through Venice, whose merchants traded with the Arab world.", anchor: 7 },
        { n: 35, type: "text", label: "In London, coffee houses were nicknamed 'penny ______'.", a: ["universities"], trap: "The nickname was 'penny universities', because for a penny a customer could join the cleverest conversation in the city. The price is in the first half of the nickname - the gap is the second word.", anchor: 8 },
        { n: 36, type: "text", label: "______ eventually became the world's largest coffee producer.", a: ["brazil"], trap: "Colombia is famous for coffee, but the lecture states that Brazil became - and remains - the largest producer, thanks to its climate.", anchor: 9 },
        { n: 37, type: "text", label: "The modern espresso machine was invented in ______.", a: ["italy"], trap: "Earlier coffee machines were experimented with in France, which is the distractor. The modern espresso machine was invented in Italy, in Turin, in 1884.", anchor: 10 },
        { n: 38, type: "text", label: "Decaffeinated coffee was first sold in ______.", a: ["germany"], trap: "America is where decaffeinated coffee later became popular. It was developed by a German merchant and first sold in Germany.", anchor: 11 },
        { n: 39, type: "text", label: "Instant coffee was first developed during the ______ World War.", a: ["first"], trap: "Instant coffee only became a household product after the Second World War, but it was first developed during the First, for soldiers in the trenches.", anchor: 12 },
        { n: 40, type: "text", label: "The world's most expensive coffee is made from beans eaten by a ______.", a: ["civet", "civet cat"], trap: "Elephant coffee is also produced and is also costly, but the lecture says civet coffee still commands the highest price in the world.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about the history of coffee. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "Today I am going to talk about the history of coffee. Although coffee is now associated with many countries, the coffee plant was first discovered growing wild in Ethiopia, in East Africa." },
        { t: "speech", sp: "m", text: "According to legend, a young goatherd noticed that his goats became unusually lively after eating the red berries of a certain bush - and when he tried the berries himself, he felt wide awake too." },
        { t: "speech", sp: "m", text: "From Ethiopia, coffee spread across the Red Sea. It was in Yemen that coffee was first grown commercially and traded, shipped from the port of Mocha - which is why 'mocha' later became a coffee name." },
        { t: "speech", sp: "m", text: "Coffee reached Europe in the early sixteen-hundreds. It arrived through the Italian port of Venice, whose merchants traded with the Arab world, and from there it spread onwards to France, England and beyond." },
        { t: "speech", sp: "m", text: "London's coffee houses became centres of business and debate. Because entry cost just a penny, they were nicknamed 'penny universities' - for the price of a coffee, a man could listen to the cleverest conversation in the city." },
        { t: "speech", sp: "m", text: "In the eighteenth century, European powers carried coffee plants to their colonies in South America. Colombia became famous for its coffee, but Brazil, with its ideal climate, eventually became - and remains - the world's largest coffee producer." },
        { t: "speech", sp: "m", text: "The nineteenth century brought machinery. Earlier brewing machines were experimented with in France, but the modern espresso machine was invented in Italy, in the city of Turin, in 1884." },
        { t: "speech", sp: "m", text: "In the early twentieth century, a German coffee merchant, troubled that coffee kept him awake at night, found a way to remove the caffeine. Decaffeinated coffee was first sold in Germany, although it later became especially popular in America." },
        { t: "speech", sp: "m", text: "Instant coffee also appeared around this time. It was first developed during the First World War, to supply soldiers in the trenches, although it only became a common household product after the Second World War." },
        { t: "speech", sp: "m", text: "And today? The world's most expensive coffee is kopi luwak, made from beans that have been eaten and passed by a civet, a small, cat-like animal in Asia. Coffee made using elephants exists too, but civet coffee still commands the highest price of all." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

const LISTENING_IDP_3 = {
  id: "listening-idp-3",
  title: "Listening Test 3",
  sections: [
    {
      no: 1, range: [1, 10], title: "Joining a dance class",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the enrolment form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "Starlight Dance Studio - Enrolment Form" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "Which class does the man decide to join?", opts: ["ballet", "salsa", "ballroom dancing"], a: 2, trap: "Ballet is what he did as a child and salsa is his wife's class. For himself he chooses ballroom dancing.", anchor: 4 },
        { n: 2, type: "mcq", q: "The ballroom class he joins meets on", opts: ["Tuesdays.", "Fridays.", "Saturdays."], a: 1, trap: "The class runs on Tuesdays and Fridays, but the Tuesday class is full. He takes a place in the Friday class.", anchor: 5 },
        { n: 3, type: "mcq", q: "Which level does he choose?", opts: ["beginners", "intermediate", "advanced"], a: 0, trap: "He first thinks intermediate sounds right, then admits he last danced twenty years ago and changes to beginners. The advanced class is by invitation only.", anchor: 6 },
        { n: 4, type: "mcq", q: "How much does he pay for the full course?", opts: ["£10", "£64", "£72"], a: 1, trap: "£72 is the normal course price and £10 is a single trial lesson. With today's discount he pays £64.", anchor: 7 },
        { n: 5, type: "text", label: "Surname:", a: ["whitfield"], trap: "The surname is spelled out letter by letter: W-H-I-T-F-I-E-L-D. Copy the spelling you hear, not a guess.", anchor: 9 },
        { n: 6, type: "text", label: "Class starts at:", a: ["7.15", "7:15", "7.15 pm", "7:15 pm"], trap: "He is told to arrive by 7, but the class itself starts at 7.15. Arrival time and start time are different.", anchor: 10 },
        { n: 7, type: "text", label: "Studio:", a: ["b", "studio b"], trap: "Studio A is mentioned first, but that is for the advanced class. The beginners use Studio B.", anchor: 11 },
        { n: 8, type: "text", label: "Bring a ______ of water.", a: ["bottle"], trap: "Towels are provided by the studio, so he does not need to bring one. What he must bring is a bottle of water.", anchor: 12 },
        { n: 9, type: "text", label: "First lesson date: ______ March", a: ["14th", "14"], trap: "The 2nd of May is when the term ends. The first lesson is on the 14th of March.", anchor: 13 },
        { n: 10, type: "text", label: "Class phone number:", a: ["07700 900 452", "07700900452"], trap: "Two numbers are given: the office number and the class number. The form asks for the class number, 07700 900 452.", anchor: 14 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a man and a receptionist at a dance studio. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "m", text: "Hello, I would like to join a dance class. I did ballet as a child, and my wife goes to salsa classes, but I would like to try ballroom dancing myself." },
        { t: "speech", sp: "f", text: "Certainly. Our ballroom class meets on Tuesdays and Fridays. I am afraid the Tuesday class is completely full, but there are still places on Friday." },
        { t: "speech", sp: "m", text: "Friday suits me. I danced a little years ago, so perhaps the intermediate class? Actually, it was twenty years ago - I had better start in the beginners class. The advanced class is by invitation only, I think you said." },
        { t: "speech", sp: "f", text: "That is right. The course runs for eight weeks. A single trial lesson costs ten pounds, and the full course is normally seventy-two pounds, but there is a discount today, so you would pay sixty-four pounds." },
        { t: "speech", sp: "f", text: "Can I take your surname, please?" },
        { t: "speech", sp: "m", text: "It is Whitfield. W, H, I, T, F, I, E, L, D." },
        { t: "speech", sp: "f", text: "Thank you. Please arrive by seven, and the class itself starts at seven fifteen in the evening." },
        { t: "speech", sp: "f", text: "The studio is on the second floor, above the café. Studio A is used by the advanced class; your beginners class is in Studio B." },
        { t: "speech", sp: "f", text: "You do not need special shoes for the first lesson. We provide towels, but please bring a bottle of water with you." },
        { t: "speech", sp: "f", text: "Your first lesson is on the fourteenth of March, and the term ends on the second of May." },
        { t: "speech", sp: "f", text: "If you need to contact us, the office number is 01632 960 011, but the best number is the class phone: 07700 900 452." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about a recycling centre",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "Which bin should each item go in? Choose A (the red bin), B (the blue bin) or C (the green bin) next to Questions 16-20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "The recycling centre opened in", opts: ["2005.", "2010.", "2015."], a: 1, trap: "Planning began in 2005 and the centre was extended in 2015, but it first opened in 2010.", anchor: 4 },
        { n: 12, type: "mcq", q: "Glass is collected from homes on", opts: ["Mondays.", "Wednesdays.", "Fridays."], a: 1, trap: "Paper and card are collected on Mondays and garden waste on Fridays. Glass is collected on Wednesdays.", anchor: 5 },
        { n: 13, type: "mcq", q: "Which item can the centre NOT accept?", opts: ["batteries", "old paint", "clothes"], a: 1, trap: "Batteries and clothes are both accepted at the centre. Old paint cannot be accepted because it is hazardous.", anchor: 6 },
        { n: 14, type: "mcq", q: "The schools programme runs on", opts: ["Tuesdays.", "Thursdays.", "Saturdays."], a: 1, trap: "Volunteers meet on Tuesdays and family days are on Saturdays. The schools programme runs every Thursday in term time.", anchor: 7 },
        { n: 15, type: "mcq", q: "How much material did the centre recycle last year?", opts: ["9,000 tonnes", "12,000 tonnes", "15,000 tonnes"], a: 1, trap: "9,000 tonnes was the year before last, and 15,000 is this year's target. Last year's actual figure was 12,000 tonnes.", anchor: 8 },
        { n: 16, type: "match", q: "Plastic bottles", opts: ["the red bin", "the blue bin", "the green bin"], a: 1, trap: "Many people wrongly use the red bin for plastic bottles. The speaker corrects this: they belong in the blue bin.", anchor: 9 },
        { n: 17, type: "match", q: "Garden waste", opts: ["the red bin", "the blue bin", "the green bin"], a: 2, trap: "Food waste is mentioned in the same breath, but food now has its own brown caddy. Garden waste - grass and leaves - goes in the green bin.", anchor: 10 },
        { n: 18, type: "match", q: "Newspapers and magazines", opts: ["the red bin", "the blue bin", "the green bin"], a: 0, trap: "The red bin is the paper bin, so newspapers and magazines go there - not the blue bin, which is for plastic and metal.", anchor: 11 },
        { n: 19, type: "match", q: "Metal cans", opts: ["the red bin", "the blue bin", "the green bin"], a: 1, trap: "Glass jars are discussed at the same time, but glass goes in the separate bottle bank. Metal cans go in the blue bin, after rinsing.", anchor: 12 },
        { n: 20, type: "match", q: "Cardboard boxes", opts: ["the red bin", "the blue bin", "the green bin"], a: 0, trap: "Cardboard is paper-based, so flattened boxes go in the red bin with the newspapers, not in the blue bin.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about a recycling centre. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "f", text: "Welcome to the Greenfield Recycling Centre. Planning for the centre began back in 2005, we opened our doors in 2010, and the site was extended in 2015." },
        { t: "speech", sp: "f", text: "For home collections, remember the days: paper and card are collected on Mondays, glass is collected on Wednesdays, and garden waste is collected on Fridays." },
        { t: "speech", sp: "f", text: "Here at the centre we accept batteries and old clothes, but we cannot accept old paint, because it is hazardous. Paint must go to the council depot instead." },
        { t: "speech", sp: "f", text: "Our volunteers meet on Tuesdays, and our popular family days are on Saturdays. The schools programme, with tours for classes, runs every Thursday during term time, and it is completely free for schools." },
        { t: "speech", sp: "f", text: "Last year we recycled twelve thousand tonnes of material, up from nine thousand tonnes the year before. Our target for this year is fifteen thousand tonnes." },
        { t: "speech", sp: "f", text: "Now, which bin for which item? Many people put plastic bottles in the red bin, but that is wrong - plastic bottles belong in the blue bin." },
        { t: "speech", sp: "f", text: "Garden waste - grass cuttings and leaves - goes in the green bin. Food waste used to go there too, but food now has its own small brown caddy." },
        { t: "speech", sp: "f", text: "The red bin is our paper bin, so newspapers and magazines go in the red bin." },
        { t: "speech", sp: "f", text: "Metal cans should be rinsed and put in the blue bin, with the plastic. Glass jars are different - they go in the bottle bank by the entrance, not in any of these bins." },
        { t: "speech", sp: "f", text: "Finally, cardboard boxes: please flatten them first, and put them in the red bin, together with the paper." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Discussing a group essay",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who will do each task? Choose A (Aisha), B (Tom) or C (Aisha and Tom) next to Questions 26-30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "The group's essay is about", opts: ["social media and sleep.", "social media and study habits.", "social media and shopping."], a: 1, trap: "Sleep and shopping are topics the students suggest themselves. The tutor assigned them social media and study habits.", anchor: 4 },
        { n: 22, type: "mcq", q: "The essay must be", opts: ["1,500 words.", "2,000 words.", "2,500 words."], a: 1, trap: "The tutor originally said 1,500 words but changed it. The other group's 2,500-word essay is a different assignment. Their essay is 2,000 words.", anchor: 5 },
        { n: 23, type: "mcq", q: "The essay deadline is", opts: ["Wednesday.", "Friday.", "Monday."], a: 1, trap: "Wednesday is when their draft goes to the tutor and the presentation is the following Monday. The essay itself is due on Friday.", anchor: 6 },
        { n: 24, type: "mcq", q: "They need at least how many sources?", opts: ["five", "eight", "twelve"], a: 1, trap: "Last time they used only five sources and lost marks. Twelve would be ideal, but the minimum required is eight.", anchor: 7 },
        { n: 25, type: "mcq", q: "How many main sections will the essay have?", opts: ["two", "three", "four"], a: 1, trap: "Aisha first suggests two main sections and four is dismissed as too many. They settle on three.", anchor: 8 },
        { n: 26, type: "match", q: "Writing the introduction", opts: ["Aisha", "Tom", "Aisha and Tom"], a: 0, trap: "Tom offers to write the introduction himself, but then agrees Aisha is better at openings. The introduction is Aisha's job.", anchor: 9 },
        { n: 27, type: "match", q: "Writing the first main section", opts: ["Aisha", "Tom", "Aisha and Tom"], a: 1, trap: "In the same exchange, Tom takes the first main section on the survey results for himself.", anchor: 9 },
        { n: 28, type: "match", q: "Interviewing students", opts: ["Aisha", "Tom", "Aisha and Tom"], a: 1, trap: "Aisha starts to claim the interviews, then remembers they agreed Tom would do them because he knows the participants. The interviews are Tom's job.", anchor: 10 },
        { n: 29, type: "match", q: "Analysing the questionnaire data", opts: ["Aisha", "Tom", "Aisha and Tom"], a: 0, trap: "Instead of the interviews, Aisha takes the questionnaire analysis herself.", anchor: 10 },
        { n: 30, type: "match", q: "Writing the conclusion", opts: ["Aisha", "Tom", "Aisha and Tom"], a: 2, trap: "Most tasks are divided between them, but the conclusion is the one they decide to write together on Thursday evening.", anchor: 11 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two students, Aisha and Tom, discussing a group essay. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "f2", text: "So, our group essay. I would love to write about social media and sleep, or social media and shopping, but the tutor has assigned us social media and study habits." },
        { t: "speech", sp: "m2", text: "Right. And the length has changed - the tutor originally said fifteen hundred words, but she has put it up to two thousand words. The other group's essay is two thousand five hundred, but ours is two thousand." },
        { t: "speech", sp: "f2", text: "We send our draft to the tutor on Wednesday, the essay itself is due on Friday, and the presentation is the following Monday." },
        { t: "speech", sp: "m2", text: "We also need to be careful with sources. Last time we used only five and lost marks. Twelve would be ideal, but the minimum is eight sources." },
        { t: "speech", sp: "f2", text: "For the structure, I first thought of two main sections, and four would definitely be too many. Let us have three main sections - one each, plus one we share." },
        { t: "speech", sp: "m2", text: "Agreed. I will write the introduction - actually, no, you are much better at openings, Aisha. You write the introduction, and I will write the first main section, on the survey results." },
        { t: "speech", sp: "f2", text: "Fine. Then I will interview the students in the library - wait, no. We agreed the interviews are your job, Tom, because you know the participants. I will analyse the questionnaire data instead." },
        { t: "speech", sp: "m2", text: "Good. And the conclusion - let us write that one together, on Thursday evening, and we can check the references together as well." },
        { t: "speech", sp: "f2", text: "That is a plan. Let us meet in the library at four o'clock to start." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: Deserts of the world",
      groups: [
        { range: [31, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "Deserts of the World - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "The largest hot desert in the world is the ______.", a: ["sahara"], trap: "Antarctica is larger and is also a desert, but the note asks for the largest HOT desert: the Sahara.", anchor: 4 },
        { n: 32, type: "text", label: "A desert receives less than ______ millimetres of rain a year.", a: ["250"], trap: "Fifteen millimetres is what parts of the Atacama receive. The definition of a desert is less than 250 millimetres a year.", anchor: 5 },
        { n: 33, type: "text", label: "The driest desert on Earth is the ______ in Chile.", a: ["atacama"], trap: "The Gobi and the Namib are named as comparisons, but the driest desert, in Chile, is the Atacama.", anchor: 6 },
        { n: 34, type: "text", label: "At night, desert temperatures can drop below ______.", a: ["zero", "0"], trap: "Forty-five degrees is the daytime figure. At night the temperature can drop below zero.", anchor: 7 },
        { n: 35, type: "text", label: "The camel stores ______ in its hump.", a: ["fat"], trap: "Many people believe the camel stores water in its hump. The lecturer corrects this: it stores fat.", anchor: 8 },
        { n: 36, type: "text", label: "A cactus stores water in its thick ______.", a: ["stem"], trap: "The cactus's leaves have become spines, so they store nothing. The water is stored in its thick stem.", anchor: 9 },
        { n: 37, type: "text", label: "Sand dunes are shaped by the ______.", a: ["wind"], trap: "Rain is scarce in deserts and plays no part here. Dunes are built and moved by the wind.", anchor: 10 },
        { n: 38, type: "text", label: "The growth of deserts is called ______.", a: ["desertification"], trap: "Climate change and overgrazing are the causes mentioned. The process itself has one name: desertification.", anchor: 11 },
        { n: 39, type: "text", label: "Small farms are possible around an ______.", a: ["oasis"], trap: "Date palms grow where water reaches the surface - around an oasis. That is where desert farms are found.", anchor: 12 },
        { n: 40, type: "text", label: "Telescopes are built in deserts because of the clear ______.", a: ["skies", "sky"], trap: "Minerals and oil are other desert resources named in the same sentence, but telescopes are built there for the clear skies.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about the deserts of the world. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "Good morning. The largest hot desert in the world is the Sahara, in northern Africa. Antarctica is larger, and it is a desert too, but the Sahara is the largest hot desert." },
        { t: "speech", sp: "m", text: "What exactly is a desert? A desert is defined by rainfall: it is an area receiving less than two hundred and fifty millimetres of rain a year. Some places receive far less - parts of the Atacama receive under fifteen millimetres." },
        { t: "speech", sp: "m", text: "Indeed, the driest place on Earth is the Atacama Desert, in Chile. It is drier than the Gobi in Asia, and drier than the Namib in Africa." },
        { t: "speech", sp: "m", text: "Desert temperatures are extreme. The daytime temperature may reach forty-five degrees, but because there are few clouds to hold the heat, at night it can drop below zero." },
        { t: "speech", sp: "m", text: "Animals adapt in remarkable ways. The camel can survive for weeks without water, and, contrary to popular belief, its hump does not store water - it stores fat." },
        { t: "speech", sp: "m", text: "Plants adapt too. The cactus stores water in its thick stem, while its leaves have become spines, which lose very little water." },
        { t: "speech", sp: "m", text: "The landscape itself is shaped by the wind. Sand dunes are built by the wind, and some crescent-shaped dunes move several metres every year." },
        { t: "speech", sp: "m", text: "Today, about one third of the Earth's land surface is desert or semi-desert, and this area is growing. The process is called desertification, and it is driven by climate change and overgrazing." },
        { t: "speech", sp: "m", text: "People have lived in deserts for thousands of years. Around an oasis, where water reaches the surface, date palms grow, and small farms become possible." },
        { t: "speech", sp: "m", text: "Finally, deserts are far from empty. They contain minerals and oil, and they offer some of the clearest skies on Earth - which is exactly why astronomers build their telescopes there." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

const LISTENING_9 = {
  id: "listening-9",
  title: "Listening Test 1",
  sections: [
    {
      no: 1, range: [1, 10], title: "Booking a removal company",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the booking form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "SwiftMove Removals - Booking Form" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "Why is the woman moving house?", opts: ["Her job has moved to another city.", "She needs a bigger house.", "She is retiring abroad."], a: 1, trap: "Her job is staying in the same town and it is her sister who is retiring abroad. She is moving because her family is growing and they need a bigger house.", anchor: 4 },
        { n: 2, type: "mcq", q: "On which day will the move take place?", opts: ["Saturday the 9th", "Friday the 15th", "Friday the 22nd"], a: 1, trap: "She first wanted Saturday the 9th, but the new house will not be ready then. They settle on Friday the 15th.", anchor: 6 },
        { n: 3, type: "mcq", q: "How many bedrooms does her present house have?", opts: ["two", "three", "four"], a: 1, trap: "The new house has four bedrooms, but the removal company is moving the furniture from her present house, which has three.", anchor: 8 },
        { n: 4, type: "mcq", q: "What packing does she ask the company to do?", opts: ["the full packing service", "no packing at all", "packing for the kitchen only"], a: 2, trap: "Her husband wanted the full service, but it is too expensive. They will pack most things themselves and ask the company to pack only the kitchen, where everything is breakable.", anchor: 10 },
        { n: 5, type: "text", label: "Customer surname:", a: ["henderson"], trap: "The surname is spelled out letter by letter: H-E-N-D-E-R-S-O-N.", anchor: 12 },
        { n: 6, type: "text", label: "Present address: 14 ______ Road", a: ["willow"], trap: "The road name is spelled out: Willow, W-I-L-L-O-W.", anchor: 14 },
        { n: 7, type: "text", label: "Number of boxes supplied:", a: ["30", "thirty"], trap: "Most families take twenty boxes, but for a three-bedroom house the man recommends thirty, and she agrees.", anchor: 15 },
        { n: 8, type: "text", label: "Van size needed: ______ van", a: ["large"], trap: "Flats usually need the medium van, but because of the piano she needs the large van.", anchor: 17 },
        { n: 9, type: "text", label: "The piano is on the ______ floor.", a: ["ground"], trap: "Her old flat was on the second floor, but the piano in the present house is downstairs on the ground floor.", anchor: 18 },
        { n: 10, type: "text", label: "Total cost: £______", a: ["840", "£840"], trap: "The price with storage for the garden furniture would be £920. Without storage it is £840, and that is the option she chooses.", anchor: 20 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a woman telephoning a removal company to book a house move. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "f", text: "Hello, I am ringing to book a removal company for our house move. We are not moving for work - my job is staying here in town, and it is my sister who is retiring abroad. We just need a bigger house because our family is growing." },
        { t: "speech", sp: "m", text: "Of course, we can help with that. When were you hoping to move? We are very busy at weekends." },
        { t: "speech", sp: "f", text: "We first thought of Saturday the ninth, but the new house will not be ready until the following week, so Friday the fifteenth would suit us much better." },
        { t: "speech", sp: "m", text: "Friday the fifteenth is free. How many bedrooms does your present house have?" },
        { t: "speech", sp: "f", text: "It has three bedrooms. The new house has four, but of course it is the furniture here that you will be moving." },
        { t: "speech", sp: "m", text: "And do you need us to pack for you, or will you pack yourselves?" },
        { t: "speech", sp: "f", text: "My husband wanted the full packing service, but it is rather expensive, so we will pack the small things ourselves. We would like you to pack just the kitchen, because everything there is breakable." },
        { t: "speech", sp: "m", text: "May I take your name for the form, please?" },
        { t: "speech", sp: "f", text: "It is Mrs Henderson. H-E-N-D-E-R-S-O-N." },
        { t: "speech", sp: "m", text: "Thank you. And your present address?" },
        { t: "speech", sp: "f", text: "14 Willow Road. That is Willow, W-I-L-L-O-W." },
        { t: "speech", sp: "m", text: "We can supply boxes for your packing. Most families take twenty boxes, but with three bedrooms I would suggest thirty boxes." },
        { t: "speech", sp: "f", text: "Thirty, please. Will one van be enough for everything?" },
        { t: "speech", sp: "m", text: "With your piano as well, I think we need the large van, not the medium one we normally use for flats." },
        { t: "speech", sp: "f", text: "The piano is downstairs, in the front room on the ground floor, so there are no stairs to worry about - unlike our old flat, which was on the second floor." },
        { t: "speech", sp: "m", text: "Now, the total cost. It is nine hundred and twenty pounds if we also store your garden furniture for you, or eight hundred and forty pounds without storage." },
        { t: "speech", sp: "f", text: "We will keep the garden furniture with us, so eight hundred and forty pounds, please." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A lighthouse tour",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "What can visitors see or do at each place? Choose the correct place next to Questions 16-20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "The lighthouse was built in", opts: ["1782.", "1852.", "1901."], a: 1, trap: "Many people guess 1782, and the lighthouse was repaired in 1901, but it was actually built in 1852.", anchor: 4 },
        { n: 12, type: "mcq", q: "Guided tours to the top run", opts: ["all year round.", "from April to October.", "only in the summer holidays."], a: 1, trap: "The museum at the base is open all year, and the tours cover far more than the summer holidays - they run from April to October.", anchor: 5 },
        { n: 13, type: "mcq", q: "The guided tour lasts", opts: ["45 minutes.", "one hour.", "90 minutes."], a: 1, trap: "The boat trip to the lighthouse lasts 45 minutes and a whole visit with the museum can take 90 minutes, but the guided tour itself lasts one hour.", anchor: 6 },
        { n: 14, type: "mcq", q: "To climb the tower, children must be", opts: ["at least five years old.", "at least eight years old.", "at least twelve years old."], a: 1, trap: "Children under five go free in the museum, but for safety only children of eight or older may climb the tower.", anchor: 7 },
        { n: 15, type: "mcq", q: "How must visitors book the tour?", opts: ["online, in advance", "at the lighthouse on the day", "by telephone on the day"], a: 0, trap: "Places are limited to twelve people per tour. Tickets can no longer be bought on the day - visitors must book online in advance.", anchor: 8 },
        { n: 16, type: "match", q: "See the original lamp from 1852", opts: ["the lamp room", "the museum", "the keeper's cottage"], a: 1, trap: "The lamp room holds the modern lamp that is used today. The original 1852 lamp is kept in the museum.", anchor: 11 },
        { n: 17, type: "match", q: "Watch the modern lamp turning", opts: ["the lamp room", "the museum", "the keeper's cottage"], a: 0, trap: "The museum lamp is the old, still one. The modern lamp that still turns every night is in the lamp room at the top.", anchor: 10 },
        { n: 18, type: "match", q: "Try the famous lighthouse cake", opts: ["the lamp room", "the museum", "the keeper's cottage"], a: 2, trap: "There is no cafe in the museum. The cake is served in the small cafe at the keeper's cottage.", anchor: 12 },
        { n: 19, type: "match", q: "See photographs of the keepers and their families", opts: ["the lamp room", "the museum", "the keeper's cottage"], a: 1, trap: "The keepers lived in the cottage, but their photographs are displayed in the museum, together with the original lamp.", anchor: 11 },
        { n: 20, type: "match", q: "See across to St Agnes island on a clear day", opts: ["the lamp room", "the museum", "the keeper's cottage"], a: 0, trap: "The island view is from the very top, in the lamp room - not from the cottage garden at ground level.", anchor: 10 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a guide talking to visitors about a tour of a lighthouse. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "f", text: "Welcome to Harbour Point Lighthouse. People often guess that it was built in 1782, and it is true that it was repaired in 1901, but it was actually built in 1852, and it has guided ships safely ever since." },
        { t: "speech", sp: "f", text: "The museum at the base of the tower is open all year round. The guided tours to the top, however, run only from April to October - so for much longer than just the summer holidays, as some old leaflets suggest." },
        { t: "speech", sp: "f", text: "A few practical details. The boat trip out to the lighthouse takes 45 minutes, and if you visit the museum as well, your whole visit may take 90 minutes. The guided tour itself, though, lasts exactly one hour." },
        { t: "speech", sp: "f", text: "Children under five can enter the museum free of charge, which families love. But please note that, for safety reasons, children must be at least eight years old to climb the tower." },
        { t: "speech", sp: "f", text: "Finally, booking. Each tour is limited to twelve people, so you must book online in advance. I am afraid tickets can no longer be bought here on the day, as they could last year." },
        { t: "instruct", text: "Now let me tell you what you can see in each part of the lighthouse." },
        { t: "speech", sp: "f", text: "At the very top is the lamp room, where the great modern lamp still turns every night. On a clear day, the views are wonderful, and you can see right across the sea to St Agnes island." },
        { t: "speech", sp: "f", text: "In the museum at the base, you can see the original lamp from 1852, which we keep there safely, together with photographs of the keepers and their families who worked here." },
        { t: "speech", sp: "f", text: "And next door is the keeper's cottage, where the keepers used to live. Today it has a small cafe and a garden, and it is there that you can try the famous lighthouse cake that our volunteers bake." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Discussing a part-time jobs fair",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who plans to do each thing? Choose A (Priya), B (Tom) or C (both of them) next to Questions 26-30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "This year the jobs fair will be held in", opts: ["the main library.", "the sports hall.", "the student union building."], a: 1, trap: "Last year it was in the student union building, and Priya first read it would be in the main library, but the poster says the sports hall because it is bigger.", anchor: 4 },
        { n: 22, type: "mcq", q: "The jobs fair is on", opts: ["Wednesday.", "Thursday.", "Friday."], a: 1, trap: "The careers talk is on Wednesday, and the fair was originally planned for Friday, but it was moved a day earlier to Thursday.", anchor: 5 },
        { n: 23, type: "mcq", q: "Which job does Tom most want?", opts: ["a job in a cafe", "a job in the university office", "a job at the local supermarket"], a: 2, trap: "Tom worked in a cafe last summer and the office job is only for final-year students. He really wants weekend work at the local supermarket.", anchor: 6 },
        { n: 24, type: "mcq", q: "Before the fair, Priya must", opts: ["get a reference from her tutor.", "update her CV.", "apply for a work permit."], a: 1, trap: "Priya already has her reference, and as a home student she needs no work permit. Her CV is out of date, so she must update it.", anchor: 7 },
        { n: 25, type: "mcq", q: "How many employers have confirmed they are coming?", opts: ["about 20", "about 35", "over 50"], a: 1, trap: "Over fifty companies were invited and only about twenty came last year. This year about thirty-five have confirmed.", anchor: 8 },
        { n: 26, type: "match", q: "Arrive at ten o'clock, before the crowds", opts: ["Priya", "Tom", "both of them"], a: 0, trap: "Arriving early is Priya's plan. Tom cannot arrive until twelve because of his lecture.", anchor: 10 },
        { n: 27, type: "match", q: "Bring twenty copies of their CV", opts: ["Priya", "Tom", "both of them"], a: 1, trap: "Tom is the one bringing twenty copies. Priya talks about updating her own CV, not about bringing copies.", anchor: 11 },
        { n: 28, type: "match", q: "Sign up for the interview practice session", opts: ["Priya", "Tom", "both of them"], a: 2, trap: "Priya suggests it for the two of them - she says 'we should both sign up' - so this one is both of them.", anchor: 12 },
        { n: 29, type: "match", q: "Ask an agency about holiday work in December", opts: ["Priya", "Tom", "both of them"], a: 1, trap: "Asking about December holiday work is Tom's idea. Priya does not mention holiday work at all.", anchor: 13 },
        { n: 30, type: "match", q: "Check the fair app before going", opts: ["Priya", "Tom", "both of them"], a: 0, trap: "Checking the app is Priya's plan - she wants to see which employers accept first-year students.", anchor: 14 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two students, Priya and Tom, discussing a part-time jobs fair at their university. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "f2", text: "Have you seen the poster for the jobs fair, Tom? Last year it was in the student union building, and I first read somewhere that this year it would be in the main library. But the poster in the canteen says the sports hall, because it is much bigger." },
        { t: "speech", sp: "m2", text: "Yes, and it is on Thursday. The careers talk is on Wednesday, and the fair was going to be on Friday, but they moved it a day earlier." },
        { t: "speech", sp: "m2", text: "I worked in a cafe last summer, so I want something different. The university office job sounds good, but it is only for final-year students. I am hoping the local supermarket still needs weekend staff - that is the job I really want." },
        { t: "speech", sp: "f2", text: "For me, the important thing is to prepare. I already have a reference from my tutor, and as a home student I do not need a work permit. But my CV is out of date - it still lists my school exams first - so I must update it before Thursday." },
        { t: "speech", sp: "m2", text: "There should be plenty of choice. The website says over fifty companies were invited, although last year only about twenty actually came. This year, the organiser told me, about thirty-five have confirmed." },
        { t: "instruct", text: "Priya and Tom now discuss their plans for the day of the fair." },
        { t: "speech", sp: "f2", text: "I am going to arrive at ten o'clock, before the crowds, and go straight to the hotel stand, because they take on reception staff every year." },
        { t: "speech", sp: "m2", text: "I cannot get there until twelve because of my morning lecture. But I will bring twenty copies of my CV - the popular stands always run out of application forms." },
        { t: "speech", sp: "f2", text: "Good idea. And we should both sign up for the interview practice session at two o'clock - the careers adviser says it really helps." },
        { t: "speech", sp: "m2", text: "Agreed. And while I am there, I want to ask the agency about holiday work in December, when the shops are busy." },
        { t: "speech", sp: "f2", text: "Before we go, I will check the fair app, too. It lists which employers are happy to take first-year students like us." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Glaciers",
      groups: [
        { range: [31, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "Glaciers - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "A glacier is a river of ice that moves slowly under its own ______.", a: ["weight"], trap: "The lecturer stresses that a glacier moves under its own weight - not pushed by wind or water.", anchor: 4 },
        { n: 32, type: "text", label: "Glaciers form where more snow falls than ______ each summer.", a: ["melting", "melt", "melts"], trap: "The key comparison is snowfall against melting: where more snow falls than melts, the snow builds up year after year.", anchor: 5 },
        { n: 33, type: "text", label: "The largest glacier in the world, the Lambert Glacier, is in ______.", a: ["antarctica"], trap: "The Alps and Greenland are discussed later in the lecture, but the Lambert Glacier is in Antarctica.", anchor: 6 },
        { n: 34, type: "text", label: "Rocks and material carried by a glacier are called ______.", a: ["moraine"], trap: "The lecturer gives this material its special name, moraine. Do not write 'rocks' - the note asks for the technical term.", anchor: 7 },
        { n: 35, type: "text", label: "Ice breaking off the end of a glacier into the sea is called ______.", a: ["calving"], trap: "The broken pieces are called icebergs, but the process itself is called calving - the note asks for the process.", anchor: 8 },
        { n: 36, type: "text", label: "Glaciers store about ______ per cent of the world's fresh water.", a: ["70", "seventy"], trap: "The figure given for fresh water stored in glaciers is seventy per cent. Do not confuse it with the size figures for the Lambert Glacier earlier.", anchor: 9 },
        { n: 37, type: "text", label: "Alpine glaciers have shrunk mainly because of rising ______.", a: ["temperatures", "temperature"], trap: "The cause named is rising temperatures - not reduced snowfall, which is not mentioned as the main reason.", anchor: 10 },
        { n: 38, type: "text", label: "Scientists drill into the ice and remove long tubes of ice called ice ______.", a: ["cores", "core"], trap: "The tubes themselves are called ice cores. The holes are what scientists drill; the cores are what they remove and study.", anchor: 11 },
        { n: 39, type: "text", label: "Ice cores contain tiny bubbles of ancient ______.", a: ["air"], trap: "The bubbles contain ancient air, and it is this air that tells scientists about the climate of the past.", anchor: 12 },
        { n: 40, type: "text", label: "If all of Greenland's ice melted, sea levels would rise by about ______ metres.", a: ["7", "seven"], trap: "The rise given for Greenland's ice melting completely is about seven metres.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about glaciers. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "Good morning. Today I am going to talk about glaciers. A glacier is, in simple terms, a huge river of ice that moves very slowly downhill under its own weight." },
        { t: "speech", sp: "m", text: "Glaciers form in places where more snow falls in winter than melts in summer. Because the snow does not completely disappear, it builds up, year after year, and is slowly pressed into ice." },
        { t: "speech", sp: "m", text: "The largest glacier in the world is the Lambert Glacier, in Antarctica. It is about 100 kilometres wide and over 400 kilometres long." },
        { t: "speech", sp: "m", text: "As a glacier moves, it picks up rocks and soil and carries them along with it. All of this material is given a special name: it is called moraine." },
        { t: "speech", sp: "m", text: "When a glacier reaches the sea, pieces of ice at its end may break off and float away. These pieces are icebergs, and the process of breaking off is known as calving." },
        { t: "speech", sp: "m", text: "Glaciers matter to all of us because they store a huge amount of water. In fact, about seventy per cent of the world's fresh water is locked up in glaciers and ice sheets." },
        { t: "speech", sp: "m", text: "Sadly, most glaciers are now shrinking. In the Alps, for example, many glaciers have lost a third of their ice since 1850, mainly because of rising temperatures." },
        { t: "speech", sp: "m", text: "To study glaciers, scientists drill deep holes down into the ice. They then remove long tubes of ice, which are called ice cores, and take them back to their laboratories." },
        { t: "speech", sp: "m", text: "These ice cores are extremely valuable, because they contain tiny bubbles of ancient air, trapped thousands of years ago. By studying this air, scientists can work out what the climate was like in the distant past." },
        { t: "speech", sp: "m", text: "Finally, a warning. If all the ice in Greenland melted, sea levels around the world would rise by about seven metres, flooding many of the world's great cities." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

const LISTENING_10 = {
  id: "listening-10",
  title: "Listening Test 2",
  sections: [
    {
      no: 1, range: [1, 10], title: "Enrolling in swimming lessons",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the enrolment form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "Swimming Lessons - Enrolment Form" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "The man's daughter", opts: ["has never swum before.", "can already swim a little.", "is an advanced swimmer."], a: 1, trap: "She is not a complete beginner and not advanced either. The father says she can swim a little already, which puts her between the two wrong options.", anchor: 4 },
        { n: 2, type: "mcq", q: "Which class does the man choose for his daughter?", opts: ["the beginners class on Saturday", "the improvers class on Sunday", "the advanced class on Friday"], a: 1, trap: "All three classes are named with their days. Because she can already swim a little, he chooses the improvers class on Sunday, not the Saturday beginners class.", anchor: 6 },
        { n: 3, type: "mcq", q: "How long is each improvers lesson?", opts: ["30 minutes", "45 minutes", "60 minutes"], a: 1, trap: "Thirty minutes is the beginners lesson and sixty minutes is the advanced lesson. Improvers lessons last forty-five minutes.", anchor: 7 },
        { n: 4, type: "mcq", q: "What must children bring to the lessons?", opts: ["their own towel and goggles", "a swimming certificate", "a doctor's note"], a: 0, trap: "The receptionist says clearly that no certificate and no doctor's note are needed. Children only need to bring their own towel and goggles.", anchor: 8 },
        { n: 5, type: "text", label: "Child's surname:", a: ["carter"], trap: "The father spells the surname C-A-R-T-E-R. Listen to the spelling, not to names that sound similar.", anchor: 9 },
        { n: 6, type: "text", label: "Age:", a: ["8", "eight"], trap: "She is eight now. Nine is a distractor - she only turns nine in December.", anchor: 10 },
        { n: 7, type: "text", label: "Class day:", a: ["sunday"], trap: "Saturday and Friday belong to the other classes. The form is for the improvers class, which meets every Sunday.", anchor: 11 },
        { n: 8, type: "text", label: "Class starts at:", a: ["10.00", "10:00", "10", "ten"], trap: "Nine forty-five is the arrival time, not the start time. The lesson itself begins at ten o'clock.", anchor: 12 },
        { n: 9, type: "text", label: "Course length (weeks):", a: ["12", "twelve"], trap: "A six-week course exists, but that is the summer course. This term's course runs for twelve weeks.", anchor: 13 },
        { n: 10, type: "text", label: "Total cost (£):", a: ["96", "£96"], trap: "Eight pounds is the price of one lesson. Twelve lessons at eight pounds gives the total of ninety-six pounds.", anchor: 14 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a man and a swimming pool receptionist about enrolling his daughter in swimming lessons. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "m", text: "Hello, I would like to enrol my daughter in swimming lessons. She is not a complete beginner - she can already swim a little - but she is certainly not advanced." },
        { t: "speech", sp: "f", text: "Of course. We run three levels: a beginners class on Saturday morning, an improvers class on Sunday morning, and an advanced class on Friday evening." },
        { t: "speech", sp: "m", text: "Then the improvers class on Sunday sounds right for her level. We will take that one." },
        { t: "speech", sp: "f", text: "Good choice. Beginners lessons are thirty minutes, improvers lessons last forty-five minutes, and the advanced group swims for a full sixty minutes." },
        { t: "speech", sp: "f", text: "One thing to note: children must bring their own towel and goggles. There is no need for a swimming certificate, and we do not ask for a doctor's note." },
        { t: "speech", sp: "m", text: "Fine. Her name is Emily Carter - that is C-A-R-T-E-R." },
        { t: "speech", sp: "m", text: "She is eight years old at the moment. She turns nine in December." },
        { t: "speech", sp: "f", text: "Let me write the details on the form. So that is the improvers class, which meets every Sunday." },
        { t: "speech", sp: "f", text: "The lesson begins at ten o'clock, so please arrive by nine forty-five so she has time to change." },
        { t: "speech", sp: "f", text: "The course runs for twelve weeks. We also offer a six-week course in the summer, but this term is twelve weeks." },
        { t: "speech", sp: "f", text: "The fee is eight pounds a lesson, so for the full twelve-week course the total cost is ninety-six pounds." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about a farmers market",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "Which stall sells each of the following items? Choose A (the dairy stall), B (the bakery stall) or C (the orchard stall) next to Questions 16-20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "The farmers market is held", opts: ["every Saturday.", "on the first Saturday of each month.", "every day except Monday."], a: 1, trap: "Many people think it is every Saturday, but that is the town's general market. The farmers market is only on the first Saturday of each month.", anchor: 4 },
        { n: 12, type: "mcq", q: "The market opens to shoppers at", opts: ["7 a.m.", "8 a.m.", "9 a.m."], a: 1, trap: "Seven is when stallholders arrive to set up, and by nine the market is busy. Shoppers are let in from eight o'clock.", anchor: 5 },
        { n: 13, type: "mcq", q: "How many stalls are there at the market today?", opts: ["about 20", "about 40", "about 60"], a: 1, trap: "Twenty was the number when the market started, and sixty is the Christmas figure. The regular number now is about forty.", anchor: 6 },
        { n: 14, type: "mcq", q: "What is the newest part of the market?", opts: ["a hot food area", "a craft section", "a plant stall"], a: 0, trap: "The craft section and the plant stalls have existed for years. The hot food area was only added this year, so it is the newest part.", anchor: 7 },
        { n: 15, type: "mcq", q: "Visitors can park for free", opts: ["in the church car park.", "in the main car park.", "outside the town hall."], a: 0, trap: "The main car park charges two pounds, so it is not free. The church lets shoppers use its car park free on market days.", anchor: 8 },
        { n: 16, type: "match", q: "Cheese", opts: ["the dairy stall", "the bakery stall", "the orchard stall"], a: 0, trap: "Cheese comes from the dairy stall, run by the Green family. The bakery and orchard stalls are mentioned next to it, but they sell different goods.", anchor: 10 },
        { n: 17, type: "match", q: "Sourdough bread", opts: ["the dairy stall", "the bakery stall", "the orchard stall"], a: 1, trap: "Sourdough bread is the speciality of the bakery stall, baked that same morning.", anchor: 11 },
        { n: 18, type: "match", q: "Apple juice", opts: ["the dairy stall", "the bakery stall", "the orchard stall"], a: 2, trap: "The apple juice is pressed from the orchard stall's own trees, so it belongs to the orchard stall, not the dairy or bakery.", anchor: 12 },
        { n: 19, type: "match", q: "Honey", opts: ["the dairy stall", "the bakery stall", "the orchard stall"], a: 2, trap: "Honey is sold at the orchard stall together with the apple juice and jam. It is easy to miss because it is mentioned at the end of the same sentence.", anchor: 12 },
        { n: 20, type: "match", q: "Butter", opts: ["the dairy stall", "the bakery stall", "the orchard stall"], a: 0, trap: "Butter is a dairy product, and the speaker names it with the cheese at the Green family's dairy stall.", anchor: 10 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about a farmers market. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "f", text: "Welcome to our farmers market. A lot of visitors assume we are here every Saturday, but that is the town's general market. The farmers market takes place on the first Saturday of each month." },
        { t: "speech", sp: "f", text: "Stallholders arrive at seven in the morning to set up, and the market opens to shoppers at eight. By nine o'clock it is usually very busy." },
        { t: "speech", sp: "f", text: "When we started, ten years ago, we had only about twenty stalls. Today we have about forty regular stalls, although at Christmas there can be as many as sixty." },
        { t: "speech", sp: "f", text: "This year we have added something new: a hot food area, where you can buy cooked meals. The craft section and the plant stalls, by contrast, have been with us for years." },
        { t: "speech", sp: "f", text: "If you come by car, the main car park costs two pounds for the day. However, the church kindly allows shoppers to park free in its own car park on market days." },
        { t: "instruct", text: "Now let me tell you about some of our best-known stalls." },
        { t: "speech", sp: "f", text: "The dairy stall, run by the Green family, sells wonderful cheese and fresh butter." },
        { t: "speech", sp: "f", text: "Right next to it is the bakery stall, famous for its sourdough bread, which is baked early that same morning." },
        { t: "speech", sp: "f", text: "And do not miss the orchard stall. Their apple juice is pressed from their own trees, and they also sell honey and homemade jam." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Tutor feedback on an essay",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "What does the tutor say about each part of the essay? Choose A (needs more evidence), B (is well written) or C (is too long) next to Questions 26-30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "The student's essay was about", opts: ["the causes of the First World War.", "the effects of social media on teenagers.", "the history of the printing press."], a: 1, trap: "The printing press was last term's topic, mentioned only as background. This essay is about the effects of social media on teenagers.", anchor: 4 },
        { n: 22, type: "mcq", q: "The tutor says the essay's main strength is", opts: ["its clear structure.", "its wide range of sources.", "its original argument."], a: 0, trap: "The argument and the sources are both praised, but the tutor says the real strength is the clear structure. Listen for the word 'real' before the answer.", anchor: 5 },
        { n: 23, type: "mcq", q: "The biggest problem with the essay is that", opts: ["some paragraphs are too long.", "the introduction is weak.", "there are too few examples."], a: 0, trap: "The introduction is called good and the examples are described as plentiful, so both wrong options are rejected. The problem is paragraphs that are far too long.", anchor: 6 },
        { n: 24, type: "mcq", q: "What does the tutor say about the conclusion?", opts: ["It repeats the introduction too closely.", "It introduces a new idea.", "It is too short."], a: 1, trap: "The tutor says the conclusion is a reasonable length, which rules out 'too short'. Its fault is that it introduces a completely new idea about advertising.", anchor: 7 },
        { n: 25, type: "mcq", q: "The student must hand in the revised essay on", opts: ["Friday.", "Monday.", "Wednesday."], a: 2, trap: "Friday is a holiday and Monday is taken by a department meeting. The agreed day for the new version is Wednesday.", anchor: 9 },
        { n: 26, type: "match", q: "The introduction", opts: ["needs more evidence", "is well written", "is too long"], a: 1, trap: "The tutor praises the introduction because it sets out the question clearly - it is well written, unlike the second paragraph in the same sentence.", anchor: 11 },
        { n: 27, type: "match", q: "The second paragraph", opts: ["needs more evidence", "is well written", "is too long"], a: 2, trap: "The second paragraph is the one the tutor asks him to cut by a third, so it is too long - not the introduction, which is praised just before it.", anchor: 11 },
        { n: 28, type: "match", q: "The statistics section", opts: ["needs more evidence", "is well written", "is too long"], a: 0, trap: "The statistics section makes claims without support, so it needs more evidence from the two studies the tutor names.", anchor: 12 },
        { n: 29, type: "match", q: "The bibliography", opts: ["needs more evidence", "is well written", "is too long"], a: 1, trap: "The bibliography is called one of the best the tutor has seen this year, so it counts as well written, not as a problem area.", anchor: 13 },
        { n: 30, type: "match", q: "The final paragraph", opts: ["needs more evidence", "is well written", "is too long"], a: 2, trap: "The final paragraph is too long for a conclusion - the tutor says two or three sentences would be enough.", anchor: 14 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear a student talking to his tutor about feedback on an essay. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "m2", text: "Thank you for reading my essay on the effects of social media on teenagers. It was quite different from last term's essay on the history of the printing press." },
        { t: "speech", sp: "f", text: "You are welcome. Your argument is interesting, and you used a good range of sources. But the real strength of the essay is its clear structure - every paragraph follows logically from the one before." },
        { t: "speech", sp: "f", text: "As for problems: the introduction is actually good, and your examples are plentiful. The real difficulty is that some paragraphs are far too long - one of them runs to nearly a whole page." },
        { t: "speech", sp: "f", text: "Your conclusion is a reasonable length, but it introduces a completely new idea about advertising, which should never appear for the first time in a conclusion." },
        { t: "speech", sp: "m2", text: "I see. Shall I hand in the revised version on Friday?" },
        { t: "speech", sp: "f", text: "Friday is a holiday, and on Monday I am in a department meeting all day. Bring it to me on Wednesday instead." },
        { t: "instruct", text: "Now let us go through the sections of the essay one by one." },
        { t: "speech", sp: "f", text: "The introduction is well written - it sets out your question very clearly. The second paragraph, however, is too long; try to cut it by about a third." },
        { t: "speech", sp: "f", text: "The statistics section makes several claims without support, so it needs more evidence - ideally from the two studies we discussed last week." },
        { t: "speech", sp: "f", text: "Your bibliography is well written and complete. In fact, it is one of the best I have seen this year." },
        { t: "speech", sp: "f", text: "The final paragraph, though, is too long for a conclusion. Two or three sentences would be quite enough there." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: The history of bicycles",
      groups: [
        { range: [31, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "The History of Bicycles - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "The first bicycle, built in 1817, was made of ______.", a: ["wood"], trap: "Later machines used metal, but the very first bicycle of 1817 was made almost entirely of wood.", anchor: 4 },
        { n: 32, type: "text", label: "Riders moved it by pushing their ______ along the ground.", a: ["feet"], trap: "There were no pedals on the first machine. The rider pushed his feet along the ground, so 'feet' is the word the notes need.", anchor: 5 },
        { n: 33, type: "text", label: "Pedals were added in the 1860s in ______.", a: ["france"], trap: "The lecture names a Paris workshop, and Paris is in France. The note asks for the country, so the answer is France.", anchor: 6 },
        { n: 34, type: "text", label: "The penny-farthing had one very large ______ wheel.", a: ["front"], trap: "The penny-farthing had a tiny back wheel and an enormous front wheel. The note says 'large', so it must be the front wheel.", anchor: 7 },
        { n: 35, type: "text", label: "The modern bicycle of 1885 was called the ______ bicycle.", a: ["safety"], trap: "Its name was the safety bicycle, because its equal wheels made it safer than the penny-farthing. 'Modern' is the description, not the name.", anchor: 8 },
        { n: 36, type: "text", label: "Its wheels were driven by a ______ connected to the back wheel.", a: ["chain"], trap: "The same sentence mentions equal wheels and a chain. The notes ask what drives the wheels, and that is the chain.", anchor: 8 },
        { n: 37, type: "text", label: "In 1888, Dunlop invented the pneumatic ______.", a: ["tyre"], trap: "Solid rubber came before; Dunlop's invention was the pneumatic tyre, filled with air. The missing word is 'tyre'.", anchor: 9 },
        { n: 38, type: "text", label: "By 1900, the bicycle had given many people, especially ______, a new freedom.", a: ["women"], trap: "The lecturer stresses that it was women in particular who gained a new freedom from the bicycle.", anchor: 10 },
        { n: 39, type: "text", label: "After cars became popular, bicycle use ______ for several decades.", a: ["fell", "declined", "dropped", "decreased"], trap: "Cars made bicycle use fall sharply. Any of the accepted verbs matches the lecture's word 'fell'.", anchor: 11 },
        { n: 40, type: "text", label: "Today, electric bicycles use a small ______ to help the rider.", a: ["motor", "electric motor"], trap: "The closing point: the electric bicycle uses a small motor to help the rider on hills. 'Battery' is not the word used in the lecture.", anchor: 12 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about the history of bicycles. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "The story of the bicycle begins in 1817, when a German inventor built the first one. It had no pedals at all, and it was made almost entirely of wood." },
        { t: "speech", sp: "m", text: "To move, the rider sat on the machine and pushed his feet along the ground, rather like a child on a scooter today." },
        { t: "speech", sp: "m", text: "Pedals arrived in the 1860s, in France, where a workshop in Paris fitted them to the front wheel." },
        { t: "speech", sp: "m", text: "The famous penny-farthing of the 1870s had an enormous front wheel - in some cases taller than the rider himself - and a tiny back wheel." },
        { t: "speech", sp: "m", text: "Everything changed in 1885 with the arrival of the safety bicycle, which had two wheels of equal size and a chain driving the back wheel." },
        { t: "speech", sp: "m", text: "Three years later, in 1888, John Dunlop invented the pneumatic tyre, filled with air, which made riding far more comfortable than the solid rubber used before." },
        { t: "speech", sp: "m", text: "By 1900 the bicycle was everywhere. For women in particular, it brought a new freedom to travel where they wished." },
        { t: "speech", sp: "m", text: "When cars became cheap in the twentieth century, bicycle use fell sharply, and it stayed low for several decades." },
        { t: "speech", sp: "m", text: "Today the story continues with the electric bicycle, which uses a small motor to help the rider on hills." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

const LISTENING_IDP_4 = {
  id: "listening-idp-4",
  title: "Listening Test 4",
  sections: [
    {
      no: 1, range: [1, 10], title: "Booking a taxi to the airport",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the booking form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "Swift Cars - Airport Booking Form" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "The woman is travelling to Glasgow", opts: ["for a holiday.", "for a business meeting.", "to visit family."], a: 2, trap: "A holiday and business are both denied in her first sentence. She is flying to visit her brother, so it is a family visit.", anchor: 4 },
        { n: 2, type: "mcq", q: "The taxi will pick the woman up at", opts: ["5.00 a.m.", "5.30 a.m.", "8.00 a.m."], a: 0, trap: "Eight o'clock is the flight time, and the driver first suggested half past five. She asks to leave earlier, and they agree on a five o'clock pick-up.", anchor: 6 },
        { n: 3, type: "mcq", q: "How many people will travel in the taxi?", opts: ["two", "three", "four"], a: 1, trap: "You only reach four if you count the husband, but he is already in Glasgow. Three people travel: the woman and her two children.", anchor: 8 },
        { n: 4, type: "mcq", q: "The woman books", opts: ["a standard car.", "an estate car.", "a minibus."], a: 1, trap: "A minibus would be too big and a standard car too small for the luggage. The estate car is the middle choice she asks for.", anchor: 10 },
        { n: 5, type: "text", label: "Passenger name:", a: ["sandra kowalski", "kowalski"], trap: "Kowalski is spelled out letter by letter: K-O-W-A-L-S-K-I. Copy the spelling you hear, exactly.", anchor: 12 },
        { n: 6, type: "text", label: "Pick-up address: 14 ______ Street", a: ["maple"], trap: "Oak Street is the old address - they moved last year. The pick-up is from 14 Maple Street.", anchor: 14 },
        { n: 7, type: "text", label: "Flight number:", a: ["ba249", "ba 249"], trap: "BA250 is her return flight. The taxi is for tomorrow's outward flight, BA249.", anchor: 16 },
        { n: 8, type: "text", label: "Number of suitcases:", a: ["3", "three"], trap: "Count carefully: two large suitcases plus one small one makes three, not two - and the man confirms 'the three suitcases'.", anchor: 11 },
        { n: 9, type: "text", label: "Fixed fare (£):", a: ["42", "£42"], trap: "Forty-five pounds is what some other companies charge. Swift Cars' fixed airport fare is forty-two pounds.", anchor: 18 },
        { n: 10, type: "text", label: "Meeting point: the ______ at the end of the street", a: ["corner shop"], trap: "She first expects to wait at her front door, but roadworks move the meeting point to the corner shop.", anchor: 19 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a woman and a man from a taxi company, as the woman books a taxi to the airport. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "f", text: "Hello, I would like to book a taxi to the airport for tomorrow morning. I am flying to Glasgow to visit my brother. It is not a holiday, really, and certainly not business - just a family visit." },
        { t: "speech", sp: "m", text: "Of course, madam. What time is your flight?" },
        { t: "speech", sp: "f", text: "The flight leaves at eight o'clock. Your driver suggested half past five, but I would rather leave earlier - shall we say five o'clock for the pick-up?" },
        { t: "speech", sp: "m", text: "Five o'clock pick-up - that is fine. How many passengers will there be?" },
        { t: "speech", sp: "f", text: "Three of us - me and my two children. My husband is already in Glasgow, so he will not be in the taxi." },
        { t: "speech", sp: "m", text: "And how much luggage will you have?" },
        { t: "speech", sp: "f", text: "Two large suitcases and one small one. A minibus would be too big, and a standard car too small - could we have an estate car, please?" },
        { t: "speech", sp: "m", text: "An estate car will be perfect for the three suitcases. Can I take your name, please?" },
        { t: "speech", sp: "f", text: "Sandra Kowalski. That is K-O-W-A-L-S-K-I." },
        { t: "speech", sp: "m", text: "Thank you. And the pick-up address?" },
        { t: "speech", sp: "f", text: "14 Maple Street. We used to live on Oak Street, but we moved last year." },
        { t: "speech", sp: "m", text: "And your flight number, for the driver's notes?" },
        { t: "speech", sp: "f", text: "It is BA249. My return flight is BA250, but we only need the taxi tomorrow." },
        { t: "speech", sp: "f", text: "One more thing - how much will it cost?" },
        { t: "speech", sp: "m", text: "Our fixed airport fare is forty-two pounds. Some other companies charge forty-five pounds, but with us it is forty-two." },
        { t: "speech", sp: "m", text: "One last thing from me. Please wait outside your front door - actually, because of the roadworks on Maple Street, the driver will meet you at the corner shop at the end of your street." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about a community choir",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "Which choir does each of the following? Choose A (the children's choir), B (the adult choir) or C (the senior choir) next to Questions 16-20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "The community choir was founded", opts: ["in 1998.", "in 2008.", "in 2018."], a: 1, trap: "The town's school choir dates from 1998 and the children's choir from 2018. The community choir itself began in 2008.", anchor: 4 },
        { n: 12, type: "mcq", q: "The adult choir rehearses on", opts: ["Monday evenings.", "Tuesday evenings.", "Thursday evenings."], a: 1, trap: "They used to meet on Mondays, and Thursday is the children's choir. The adult choir now rehearses on Tuesday evenings.", anchor: 5 },
        { n: 13, type: "mcq", q: "The standard membership fee is", opts: ["£20 a year.", "£30 a year.", "£40 a year."], a: 1, trap: "Students pay a reduced twenty pounds and some other choirs charge forty. The standard fee here is thirty pounds a year.", anchor: 6 },
        { n: 14, type: "mcq", q: "Who can join the adult choir?", opts: ["only people with singing experience", "anyone aged sixteen or over", "children of any age"], a: 1, trap: "Experience is not needed - beginners are welcome. Children have their own choir; the adult choir is for anyone aged sixteen or over.", anchor: 7 },
        { n: 15, type: "mcq", q: "How many concerts does the choir give each year?", opts: ["two", "three", "four"], a: 2, trap: "Do not stop counting at three: the speaker lists spring, summer, autumn and the Christmas concert - four concerts a year.", anchor: 8 },
        { n: 16, type: "match", q: "Performs at the Christmas concert", opts: ["the children's choir", "the adult choir", "the senior choir"], a: 1, trap: "Weddings belong to the children's choir and the summer festival to the senior choir. The Christmas concert is the adult choir's big night.", anchor: 9 },
        { n: 17, type: "match", q: "Rehearses on Thursday afternoons", opts: ["the children's choir", "the adult choir", "the senior choir"], a: 0, trap: "The adult choir meets on Tuesdays and the senior choir on Wednesday mornings. Thursday afternoons are the children's choir.", anchor: 9 },
        { n: 18, type: "match", q: "Sings at weddings", opts: ["the children's choir", "the adult choir", "the senior choir"], a: 0, trap: "The adult choir used to sing at weddings, but these days the children's choir does that job.", anchor: 9 },
        { n: 19, type: "match", q: "Performs at the summer festival", opts: ["the children's choir", "the adult choir", "the senior choir"], a: 2, trap: "The summer festival in July belongs to the senior choir. The adult choir's big event is the Christmas concert instead.", anchor: 9 },
        { n: 20, type: "match", q: "Has a waiting list", opts: ["the children's choir", "the adult choir", "the senior choir"], a: 2, trap: "The children's choir still has a few places. It is the senior choir that has become so popular that it now has a waiting list.", anchor: 10 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about a community choir. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "f", text: "Good evening, and welcome. The Millfield Community Choir began in 2008. There was a school choir in the town as long ago as 1998, and our children's choir started much later, in 2018, but the community choir itself is a 2008 creation." },
        { t: "speech", sp: "f", text: "Our main adult choir rehearses every Tuesday evening. We used to meet on Mondays, but the hall was double-booked, so we moved to Tuesdays a few years ago." },
        { t: "speech", sp: "f", text: "Membership costs thirty pounds a year. Students pay a reduced rate of twenty pounds, and I know some choirs in the area charge forty, but we try to keep our fee at thirty." },
        { t: "speech", sp: "f", text: "You do not need any singing experience to join us - complete beginners are very welcome, as long as you are sixteen or over. Younger singers can join the children's choir instead." },
        { t: "speech", sp: "f", text: "We give four concerts a year - one in spring, one in summer, one in autumn, and of course the Christmas concert in December." },
        { t: "speech", sp: "f", text: "Now, a word about our three choirs. The children's choir rehearses on Thursday afternoons, and these days it sings at weddings in the local church - a job the adult choir used to do. The adult choir's big night is the Christmas concert. The senior choir, for singers over sixty, performs at the summer festival in July, and meets on Wednesday mornings." },
        { t: "speech", sp: "f", text: "Finally, places. The children's choir still has a few places, and the adult choir would love more bass singers. But the senior choir has become so popular that it now has a waiting list, so please add your name early." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Planning a charity bake sale",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who is responsible for each job? Choose A (Sam), B (Priya) or C (Mrs Carter) next to Questions 26-30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "This year the bake sale will raise money for", opts: ["the school library.", "the local animal shelter.", "new sports equipment."], a: 1, trap: "The school library was last year's cause, and sports equipment must wait until next year. This year's money goes to the local animal shelter.", anchor: 4 },
        { n: 22, type: "mcq", q: "The bake sale will be held on", opts: ["Friday lunchtime.", "Saturday morning.", "Sunday afternoon."], a: 1, trap: "Friday lunchtime was their first idea, but the hall is busy then, and the hall is closed on Sundays. Saturday morning, when the market fills the town, is the plan.", anchor: 5 },
        { n: 23, type: "mcq", q: "How many cakes do they plan to sell?", opts: ["50", "80", "100"], a: 1, trap: "Fifty sold out too quickly last year, and one hundred is more than they can bake. Eighty is this year's target.", anchor: 6 },
        { n: 24, type: "mcq", q: "Each slice of cake will cost", opts: ["£1.", "£1.50.", "£2."], a: 1, trap: "One pound is too cheap, and two pounds a slice put people off last time. They agree on one pound fifty.", anchor: 7 },
        { n: 25, type: "mcq", q: "The bake sale will take place in", opts: ["the community centre.", "the market square.", "the school hall."], a: 2, trap: "The community centre is too far away, and the market square has no shelter if it rains. The school hall is free and easy to find.", anchor: 8 },
        { n: 26, type: "match", q: "Booking the hall", opts: ["Sam", "Priya", "Mrs Carter"], a: 2, trap: "Only teachers are allowed to book the hall, so Mrs Carter does it - neither student can book it themselves.", anchor: 9 },
        { n: 27, type: "match", q: "Designing the posters", opts: ["Sam", "Priya", "Mrs Carter"], a: 0, trap: "Sam designed the posters last year and volunteers to do them again. Priya's jobs come later in the conversation.", anchor: 10 },
        { n: 28, type: "match", q: "Buying the ingredients", opts: ["Sam", "Priya", "Mrs Carter"], a: 1, trap: "Sam asks Priya because she knows exactly what they need, and she agrees to buy the ingredients on Thursday.", anchor: 11 },
        { n: 29, type: "match", q: "Collecting the money", opts: ["Sam", "Priya", "Mrs Carter"], a: 0, trap: "The money tin is Sam's job during the sale. Mrs Carter only books the hall and unlocks it.", anchor: 11 },
        { n: 30, type: "match", q: "Taking the photographs", opts: ["Sam", "Priya", "Mrs Carter"], a: 1, trap: "Priya takes the photographs for the school website, between serving customers. Sam is busy with the money tin.", anchor: 11 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two students, Priya and Sam, planning a charity bake sale. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "f2", text: "Right, Sam, our charity bake sale. Last year we raised money for the school library, but this year the money goes to the local animal shelter. The sports equipment fund can wait until next year." },
        { t: "speech", sp: "m2", text: "Good. When shall we hold it? Friday lunchtime was our first idea, but the hall is busy then, and the hall is closed on Sundays. Saturday morning is best - the market is on, so the town will be full of people." },
        { t: "speech", sp: "f2", text: "How many cakes should we aim for? Last year we sold fifty and ran out by eleven o'clock. One hundred would be too many for us to bake, so let us aim for eighty this time." },
        { t: "speech", sp: "m2", text: "And prices? Slices at one pound fifty, I think. One pound is too cheap, and two pounds a slice put people off last time." },
        { t: "speech", sp: "f2", text: "Where shall we hold it? The community centre is too far from the town centre, and the market square has no shelter if it rains. The school hall is free, and everyone knows where it is - let us use the school hall." },
        { t: "speech", sp: "f2", text: "Now the jobs. Mrs Carter, our teacher, has offered to book the hall for us - only teachers are allowed to book it. She will also unlock the hall for us at nine o'clock." },
        { t: "speech", sp: "m2", text: "I will design the posters again - I enjoyed doing them last year. Priya, will you buy the ingredients? You know exactly what we need." },
        { t: "speech", sp: "f2", text: "Yes, I will buy the ingredients on Thursday after school. Sam, during the sale you can collect the money in the tin, and I will take photographs for the school website between serving customers." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: Kangaroos",
      groups: [
        { range: [31, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "Kangaroos - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "Kangaroos belong to a group of animals called ______.", a: ["marsupials"], trap: "'Mammals' is true but too general - the lecture's name for the pouch-carrying group is marsupials.", anchor: 4 },
        { n: 32, type: "text", label: "A newborn kangaroo is about the size of a ______.", a: ["jellybean", "jelly bean"], trap: "Many people guess a grape, but the lecturer corrects this: a grape is bigger. The joey is the size of a jellybean.", anchor: 5 },
        { n: 33, type: "text", label: "The baby kangaroo stays in the pouch for about ______ months.", a: ["6", "six"], trap: "Nine months is the age until which it may return for milk after leaving. The pouch itself is home for the first six months.", anchor: 6 },
        { n: 34, type: "text", label: "A kangaroo's long ______ helps it to balance when it hops.", a: ["tail"], trap: "The powerful back legs do the hopping. It is the tail - almost a fifth leg - that helps the kangaroo balance.", anchor: 7 },
        { n: 35, type: "text", label: "The red kangaroo can reach speeds of up to ______ kilometres per hour.", a: ["70", "seventy"], trap: "Twenty-five kilometres per hour is its comfortable cruising speed. The maximum, over short distances, is seventy.", anchor: 8 },
        { n: 36, type: "text", label: "Kangaroos feed mainly on ______.", a: ["grass"], trap: "Leaves and shrubs are also eaten, especially in dry seasons, but the lecture says their main food is grass.", anchor: 9 },
        { n: 37, type: "text", label: "To keep cool, kangaroos lick their ______.", a: ["arms"], trap: "There is no mention of fanning with the ears or tail. Kangaroos lick their arms, and the drying saliva carries heat away.", anchor: 10 },
        { n: 38, type: "text", label: "A group of kangaroos is called a ______.", a: ["mob"], trap: "'Herd' is the word for cattle, as the lecturer points out. A group of kangaroos is a mob.", anchor: 11 },
        { n: 39, type: "text", label: "Kangaroos do most of their feeding at ______.", a: ["night"], trap: "Some gentle feeding happens at dawn, and they rest in the shade during the day. Most feeding is done at night.", anchor: 12 },
        { n: 40, type: "text", label: "The kangaroo appears beside the emu on Australia's ______.", a: ["coat of arms"], trap: "The kangaroo also appears on coins, but the note asks where it stands beside the emu: on the coat of arms.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about kangaroos. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "Kangaroos are mammals, but more precisely they belong to the marsupials - the group of animals whose females carry their young in a pouch on their stomach." },
        { t: "speech", sp: "m", text: "A baby kangaroo, or joey, is born extremely small - about the size of a jellybean. Many people guess a grape, but a grape is actually bigger." },
        { t: "speech", sp: "m", text: "The joey climbs into its mother's pouch and stays there for about six months. After it leaves, it may still return to drink milk until it is about nine months old, but the pouch itself is home for those first six months." },
        { t: "speech", sp: "m", text: "An adult kangaroo moves by hopping on its powerful back legs. Its long, strong tail is not used for hopping - it works almost like a fifth leg, and it helps the animal to balance." },
        { t: "speech", sp: "m", text: "Kangaroos are fast. A red kangaroo cruises comfortably at about twenty-five kilometres per hour, but over short distances it can reach seventy kilometres per hour." },
        { t: "speech", sp: "m", text: "As for food, kangaroos feed mainly on grass. They also eat leaves, and in very dry seasons they may eat shrubs, but grass is their main food." },
        { t: "speech", sp: "m", text: "Australia is hot, and kangaroos have a clever way to cool down. They lick their arms - as the saliva dries on the skin, it carries heat away from the body." },
        { t: "speech", sp: "m", text: "Kangaroos are social animals. A group of kangaroos is called a mob - not a herd, which is the word we use for cattle." },
        { t: "speech", sp: "m", text: "Their daily rhythm follows the temperature. Kangaroos rest in the shade during the hot day, with some gentle feeding at dawn, but they do most of their feeding at night." },
        { t: "speech", sp: "m", text: "Finally, the kangaroo is a national symbol of Australia. It appears on Australian coins, but its most official place is on the coat of arms, where it stands beside the emu." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

const LISTENING_IDP_5 = {
  id: "listening-idp-5",
  title: "Listening Test 5",
  sections: [
    {
      no: 1, range: [1, 10], title: "Reporting a lost bag at a station",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the lost property form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "Lost Property Report Form" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "The woman arrived on a train from", opts: ["Bristol", "Bath", "Cardiff"], a: 0, trap: "Bath is where she plans to travel on to later, and her friend is coming from Cardiff to meet her. Her own train came in from Bristol.", anchor: 4 },
        { n: 2, type: "mcq", q: "The woman's train arrived at", opts: ["2.05 p.m.", "2.20 p.m.", "2.40 p.m."], a: 1, trap: "The 2.05 train was cancelled and the 2.40 had not arrived yet. Her train arrived at twenty past two.", anchor: 6 },
        { n: 3, type: "mcq", q: "The woman's bag is", opts: ["a black briefcase", "a green suitcase", "a brown leather bag"], a: 2, trap: "A black briefcase and a green suitcase had already been handed in that morning, but they belong to other people. Her bag is the small brown leather one.", anchor: 8 },
        { n: 4, type: "mcq", q: "What is the woman most worried about losing?", opts: ["her phone charger", "her novel", "her passport"], a: 2, trap: "The charger and the novel are also inside the bag, but she says the passport in the front pocket is the reason she is so worried.", anchor: 10 },
        { n: 5, type: "text", label: "Passenger's name:", a: ["rachel donnelly", "donnelly"], trap: "The name is spelled out letter by letter: D-O-N-N-E-L-L-Y, with a double N and a double L.", anchor: 12 },
        { n: 6, type: "text", label: "Contact number:", a: ["07944 281 653", "07944281653"], trap: "The number is read out digit by digit: oh seven nine double four, two eight one, six five three.", anchor: 14 },
        { n: 7, type: "text", label: "Carriage:", a: ["b", "carriage b"], trap: "She first says carriage C, then corrects herself: she moved seats after Reading and finished the journey in carriage B.", anchor: 16 },
        { n: 8, type: "text", label: "Seat number:", a: ["42"], trap: "The booking reference ends in 24, which is a different number. Her seat number was 42, right by the door.", anchor: 18 },
        { n: 9, type: "text", label: "Noticed the bag was missing at the:", a: ["cafe", "café", "the cafe", "the café"], trap: "She did not notice on the train or on the platform. She realised the bag was gone when she reached the café across the road.", anchor: 20 },
        { n: 10, type: "text", label: "Lost property desk hands out items from:", a: ["7.30", "7:30", "half past seven"], trap: "The office itself opens at six, but lost property is only handed out from half past seven.", anchor: 23 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a woman and a member of staff at a railway station. The woman is reporting a lost bag. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "f", text: "Hello. I left my bag on the train that has just come in from Bristol. I got off in a hurry and left it on the seat." },
        { t: "speech", sp: "m", text: "I see. Was it the train that arrived at twenty past two, or the earlier one at five past two?" },
        { t: "speech", sp: "f", text: "The twenty past two one. The five past two train was cancelled, and the two forty has not arrived yet." },
        { t: "speech", sp: "m", text: "Can you describe the bag? We have had a black briefcase and a green suitcase handed in this morning." },
        { t: "speech", sp: "f", text: "Neither of those is mine. Mine is a brown leather bag, quite small, with a long strap." },
        { t: "speech", sp: "m", text: "And what was inside it? Anything valuable?" },
        { t: "speech", sp: "f", text: "Mainly my phone charger and a novel. Oh, and my passport is in the front pocket - that is why I am so worried." },
        { t: "speech", sp: "m", text: "Let me take your details for the lost property form. Your full name, please?" },
        { t: "speech", sp: "f", text: "It is Rachel Donnelly. That is D-O-N-N-E-L-L-Y." },
        { t: "speech", sp: "m", text: "Thank you. And a contact number, in case we find it today?" },
        { t: "speech", sp: "f", text: "My mobile is oh seven nine double four, two eight one, six five three." },
        { t: "speech", sp: "m", text: "Which carriage were you sitting in, do you remember?" },
        { t: "speech", sp: "f", text: "Carriage C, I think - no, wait. I moved seats after Reading. I was in carriage B, near the front." },
        { t: "speech", sp: "m", text: "And your seat number? Your booking reference ends in 24, but I need the seat itself." },
        { t: "speech", sp: "f", text: "Seat 42. I remember because it was right by the door." },
        { t: "speech", sp: "m", text: "When did you notice the bag was missing?" },
        { t: "speech", sp: "f", text: "As soon as I got to the café across the road - about five minutes after I left the station." },
        { t: "speech", sp: "m", text: "We will check the train when it is cleaned at the depot this evening. You can collect the bag from this office tomorrow, or we can post it to you." },
        { t: "speech", sp: "f", text: "I will collect it myself tomorrow morning. I am staying here tonight - my friend is coming from Cardiff to meet me, before we travel on to Bath." },
        { t: "speech", sp: "m", text: "That is fine. We open at six, but lost property is only handed out from half past seven." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about a science museum",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "Which gallery can visitors do each activity in? Choose A (the Space Gallery), B (the Energy Gallery) or C (the Ocean Gallery) next to Questions 16-20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "The museum moved to its present building in", opts: ["1962", "1998", "2008"], a: 2, trap: "The museum was founded in 1962 and the planetarium opened in 1998. The move to the current building happened in 2008.", anchor: 4 },
        { n: 12, type: "mcq", q: "On Saturdays, the museum closes at", opts: ["five o'clock", "seven o'clock", "eight o'clock"], a: 2, trap: "Five o'clock is the weekday closing time, and seven was the old Saturday closing time. Since last year, Saturdays have ended at eight.", anchor: 6 },
        { n: 13, type: "mcq", q: "How much does a planetarium show cost?", opts: ["nothing - it is free", "four pounds", "six pounds"], a: 1, trap: "The main galleries are free and the special exhibitions cost six pounds, but a planetarium show costs four pounds.", anchor: 8 },
        { n: 14, type: "mcq", q: "This month's special exhibition is about", opts: ["robots", "volcanoes", "the oceans"], a: 0, trap: "Volcanoes are the subject of next month's exhibition, and the oceans form a permanent gallery. This month's special exhibition is about robots.", anchor: 9 },
        { n: 15, type: "mcq", q: "The Saturday science club is for children aged", opts: ["five to seven", "eight to twelve", "thirteen to sixteen"], a: 1, trap: "Younger children go to the Sunday story sessions and teenagers have their own Friday evening group. The Saturday club is for eight to twelve year olds.", anchor: 10 },
        { n: 16, type: "match", q: "Try a flight simulator", opts: ["the Space Gallery", "the Energy Gallery", "the Ocean Gallery"], a: 0, trap: "The flight simulator stands in the Space Gallery, next to the rocket engine.", anchor: 12 },
        { n: 17, type: "match", q: "Build a model wind turbine", opts: ["the Space Gallery", "the Energy Gallery", "the Ocean Gallery"], a: 1, trap: "Wind turbines are all about energy, so this activity is in the Energy Gallery, not the Space Gallery.", anchor: 13 },
        { n: 18, type: "match", q: "Watch divers feeding sharks", opts: ["the Space Gallery", "the Energy Gallery", "the Ocean Gallery"], a: 2, trap: "The sharks live in the big tank in the Ocean Gallery. The other two galleries have no live animals.", anchor: 14 },
        { n: 19, type: "match", q: "See a real rocket engine", opts: ["the Space Gallery", "the Energy Gallery", "the Ocean Gallery"], a: 0, trap: "It would be easy to expect the rocket engine in a transport display, but the speaker places it in the Space Gallery, beside the flight simulator.", anchor: 12 },
        { n: 20, type: "match", q: "Race solar-powered model cars", opts: ["the Space Gallery", "the Energy Gallery", "the Ocean Gallery"], a: 1, trap: "The cars might suggest speed or travel, but they are solar-powered models, so they belong to the Energy Gallery.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about a science museum. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "m", text: "Welcome to the City Science Museum. The museum was founded in 1962, although our current building is much newer. We moved here in 2008, after the old building in King Street became too small for our collections." },
        { t: "speech", sp: "m", text: "The planetarium, which opened in 1998, is still one of our most popular attractions with visitors of all ages." },
        { t: "speech", sp: "m", text: "The museum is open every day except Monday. On weekdays we close at five, and we used to close at seven on Saturdays - but since last year we have stayed open until eight in the evening on Saturdays." },
        { t: "speech", sp: "m", text: "You will find the museum café on the ground floor, next to the gift shop, serving drinks and light meals all day." },
        { t: "speech", sp: "m", text: "Entry to the main galleries is completely free. However, the special exhibitions cost six pounds for adults, and the planetarium shows cost four pounds." },
        { t: "speech", sp: "m", text: "This month's special exhibition is all about robots - how they are built and how they are used in factories and hospitals. Next month we have an exhibition about volcanoes, which many schools have already booked to see." },
        { t: "speech", sp: "m", text: "For children, we run a science club on Saturday mornings. It is for children aged eight to twelve. Younger children can join the story sessions on Sundays instead, and teenagers have their own group on Friday evenings." },
        { t: "speech", sp: "m", text: "Now let me tell you about three of our galleries and what you can do in each of them." },
        { t: "speech", sp: "m", text: "In the Space Gallery, the highlight is a real rocket engine from the 1970s, and visitors can also try our flight simulator and feel what it is like to land a spacecraft." },
        { t: "speech", sp: "m", text: "In the Energy Gallery, you can build your own model wind turbine and test how much electricity it makes. There are also solar-powered model cars that visitors can race against each other." },
        { t: "speech", sp: "m", text: "Finally, in the Ocean Gallery, you can watch our divers feeding the sharks in the big tank, and there is a rock pool where children can touch starfish and small crabs." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Two students discuss a photography course",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who is responsible for each job in the project? Choose A (Anna), B (Ben) or C (both Anna and Ben) next to Questions 26-30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "Anna and Ben's course takes place on", opts: ["Tuesday evening", "Thursday evening", "Saturday morning"], a: 0, trap: "Thursday evening is the advanced class, and Saturday morning is only extra practice time in the studio. Their beginners' course is on Tuesday evening.", anchor: 6 },
        { n: 22, type: "mcq", q: "How much did Ben pay for the course book?", opts: ["15 pounds", "18 pounds", "25 pounds"], a: 1, trap: "The bookshop in town charges 25 pounds, and the 15 pounds was the deposit Anna paid for the field trip. Ben paid 18 pounds online.", anchor: 9 },
        { n: 23, type: "mcq", q: "The field trip to the coast will take place in", opts: ["week three", "week five", "week eight"], a: 1, trap: "Ben first wrote down week three, but that is the portrait session in the studio. The exhibition is in week eight, and the field trip is in week five.", anchor: 12 },
        { n: 24, type: "mcq", q: "How many photographs must each student show in the final exhibition?", opts: ["four", "six", "ten"], a: 1, trap: "Anna first thought ten photographs were needed, and four is the number for next week's assignment. The exhibition needs six.", anchor: 14 },
        { n: 25, type: "mcq", q: "For the night photography session, students must", opts: ["work alone", "work in pairs", "work in groups of four"], a: 1, trap: "Anna says she would rather work alone, but the tutor insists that students work in pairs at night, for safety.", anchor: 16 },
        { n: 26, type: "match", q: "Write the introduction to the project", opts: ["Anna", "Ben", "both Anna and Ben"], a: 1, trap: "Anna leads much of the conversation, but it is Ben who volunteers to write the introduction, because he enjoys writing.", anchor: 17 },
        { n: 27, type: "match", q: "Take photographs of the old buildings", opts: ["Anna", "Ben", "both Anna and Ben"], a: 0, trap: "Anna takes this job because she lives near the town centre, where the old buildings are.", anchor: 18 },
        { n: 28, type: "match", q: "Interview the shopkeepers", opts: ["Anna", "Ben", "both Anna and Ben"], a: 2, trap: "Ben suggests the interviews, but he says they should do them together because it will be quicker with two people - so the answer is both.", anchor: 19 },
        { n: 29, type: "match", q: "Design the poster for the exhibition", opts: ["Anna", "Ben", "both Anna and Ben"], a: 0, trap: "Anna studied design last term, so she takes the poster job. Ben's jobs are the introduction and the printing.", anchor: 20 },
        { n: 30, type: "match", q: "Arrange the printing of the photographs", opts: ["Anna", "Ben", "both Anna and Ben"], a: 1, trap: "The printing goes to Ben, because his uncle has a print shop. Anna is designing the poster instead.", anchor: 21 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two students, Anna and Ben, discussing the photography course they are both taking. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "f2", text: "Ben, I am glad we both signed up for the photography course. I nearly chose the painting course instead, but this one fits my timetable much better." },
        { t: "speech", sp: "m2", text: "Me too. The course starts next week, on Tuesday evening, doesn't it? I first thought it was on Thursday." },
        { t: "speech", sp: "f2", text: "Tuesday, yes. The Thursday class is the advanced one - we are in the beginners' group." },
        { t: "speech", sp: "m2", text: "And the studio is open for extra practice on Saturday mornings, which will be really useful before the exhibition." },
        { t: "speech", sp: "f2", text: "Have you bought the course book yet? The tutor said we need Photography Basics by the second week." },
        { t: "speech", sp: "m2", text: "I ordered it online for eighteen pounds. The bookshop in town charges twenty-five pounds, so I saved quite a lot of money." },
        { t: "speech", sp: "f2", text: "Speaking of money, I have already paid the fifteen-pound deposit for the field trip to the coast." },
        { t: "speech", sp: "m2", text: "The field trip - that is in the fifth week, isn't it? I wrote down week three at first." },
        { t: "speech", sp: "f2", text: "Week five, yes. In week three we do the portrait session in the studio instead." },
        { t: "speech", sp: "m2", text: "And our final exhibition is in week eight, in the college hall. My parents are coming to see it." },
        { t: "speech", sp: "f2", text: "For the exhibition, we each need to choose six photos. I thought it was ten at first, but the tutor corrected me - it is definitely six." },
        { t: "speech", sp: "m2", text: "Right - and for the assignment next week we only need four photos, so that should be easier." },
        { t: "speech", sp: "f2", text: "One more thing - the tutor wants us to work in pairs for the night photography session. I would rather work alone, but she says pairs are safer in the dark." },
        { t: "speech", sp: "m2", text: "Now, let us divide the jobs for our group project. I can write the introduction - I really enjoy writing." },
        { t: "speech", sp: "f2", text: "Good. Then I will take the photographs of the old buildings, since I live near the town centre." },
        { t: "speech", sp: "m2", text: "We both need to interview the shopkeepers together, I think - it will be much quicker with two of us." },
        { t: "speech", sp: "f2", text: "Agreed. And I will design the poster for the exhibition - I did a design course last term." },
        { t: "speech", sp: "m2", text: "That leaves the printing. I will arrange that - my uncle has a print shop, so it will be cheap." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "A lecture on earthquakes",
      groups: [
        { range: [31, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "Earthquakes - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "Earthquakes happen when blocks of the Earth's crust slip along a crack called a ______.", a: ["fault"], trap: "The focus, mentioned later in the lecture, is the underground place where the movement starts. The crack itself is called a fault.", anchor: 4 },
        { n: 32, type: "text", label: "The point on the surface directly above the focus is called the ______.", a: ["epicentre"], trap: "The focus is the point underground. The notes ask for the point on the surface, which is the epicentre.", anchor: 5 },
        { n: 33, type: "text", label: "The most active earthquake region in the world circles the ______ Ocean.", a: ["pacific"], trap: "The Atlantic and Indian oceans are mentioned as having a few active zones, but the Ring of Fire circles the Pacific Ocean.", anchor: 6 },
        { n: 34, type: "text", label: "The strongest earthquake ever recorded measured ______ on the Richter scale.", a: ["9.5"], trap: "Chile and the year 1960 are details of the same event, but the number the notes ask for is the measurement: 9.5.", anchor: 7 },
        { n: 35, type: "text", label: "Earthquakes under the sea can create giant waves called ______.", a: ["tsunamis", "tsunami"], trap: "The lecturer compares the speed of the waves to a passenger jet, but the name of the waves themselves is tsunamis.", anchor: 8 },
        { n: 36, type: "text", label: "To predict earthquakes, scientists watch for changes in the level of ______ in wells.", a: ["water"], trap: "Unusual animal behaviour is the other warning sign mentioned, but the notes ask about the level in wells, and that is water.", anchor: 9 },
        { n: 37, type: "text", label: "Flexible foundations for modern towers are made of rubber and ______.", a: ["steel"], trap: "The usual building material is concrete, but these special flexible foundations are made of rubber and steel.", anchor: 10 },
        { n: 38, type: "text", label: "The country with the most advanced earthquake warning system is ______.", a: ["japan"], trap: "Chile was mentioned earlier as the place of the strongest recorded earthquake. The most advanced warning system belongs to Japan.", anchor: 11 },
        { n: 39, type: "text", label: "During an earthquake, you should take cover under a strong ______.", a: ["table"], trap: "Running outside sounds sensible, but the lecturer says it is more dangerous because of falling glass. The advice is to take cover under a strong table.", anchor: 12 },
        { n: 40, type: "text", label: "Most injuries in earthquakes are caused by falling ______ inside the home.", a: ["objects"], trap: "Most people fear whole buildings falling down, but the lecturer says most injuries are caused by falling objects, such as heavy furniture.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about earthquakes. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "Today we are going to look at earthquakes - how they happen, and how scientists try to predict them. An earthquake occurs when two blocks of the Earth's crust suddenly slip past each other along a crack called a fault." },
        { t: "speech", sp: "m", text: "The place underground where the movement starts is called the focus. The point on the surface directly above it is known as the epicentre, and this is usually where the shaking is strongest." },
        { t: "speech", sp: "m", text: "Most earthquakes happen at the edges of the great plates that form the Earth's crust. The Atlantic and Indian oceans have a few active zones, but the most active region of all is the Ring of Fire, which circles the Pacific Ocean." },
        { t: "speech", sp: "m", text: "Scientists measure earthquakes using the Richter scale. This scale has no upper limit, but the strongest earthquake ever recorded reached 9.5, in Chile in 1960." },
        { t: "speech", sp: "m", text: "Earthquakes under the sea can create giant waves called tsunamis. These waves may travel at up to eight hundred kilometres per hour - as fast as a passenger jet." },
        { t: "speech", sp: "m", text: "Predicting earthquakes exactly is still impossible. However, scientists watch for small changes in the level of water in wells, and also for unusual behaviour in animals, which may give a warning." },
        { t: "speech", sp: "m", text: "Buildings in earthquake zones are designed to survive shaking. Instead of the usual solid concrete, many modern towers stand on flexible foundations made of rubber and steel, which allow the building to move without breaking." },
        { t: "speech", sp: "m", text: "Japan has the world's most advanced warning system. When sensors detect the first, weaker waves, an alarm can give people a few seconds to take cover before the stronger waves arrive." },
        { t: "speech", sp: "m", text: "What should you do in an earthquake? Experts advise people to drop to the ground, take cover under a strong table, and hold on until the shaking stops. Running outside is actually more dangerous, because of falling glass." },
        { t: "speech", sp: "m", text: "Finally, remember that most injuries are not caused by buildings falling down, but by falling objects inside the home - especially heavy furniture such as bookcases." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

const LISTENING_P2 = {
  id: "listening-pers-2",
  title: "Personalized Listening 2",
  sections: [
    {
      no: 1, range: [1, 10], title: "Booking a hairdresser appointment",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the appointment form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "Style Cuts Salon - Appointment Form" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "Tom is booking a haircut because he", opts: ["has just started a new job.", "is going to a wedding.", "is going on holiday."], a: 1, trap: "The new job belongs to Tom's brother, who recommended the salon, and Tom says he is not going on holiday. His own reason is a wedding on Saturday.", anchor: 4 },
        { n: 2, type: "mcq", q: "Tom books", opts: ["just a cut.", "a cut and a shave.", "a cut and colour."], a: 0, trap: "The receptionist offers a shave and a colour special, but Tom says just a cut this time - he might try colour next month and he shaves at home.", anchor: 6 },
        { n: 3, type: "mcq", q: "Tom's appointment is on", opts: ["Thursday.", "Friday.", "Saturday."], a: 1, trap: "Thursday is fully booked and Saturday is the day of the wedding itself. The receptionist confirms Friday is fine.", anchor: 9 },
        { n: 4, type: "mcq", q: "Tom's hair will be cut by", opts: ["Maria, the senior stylist.", "the manager.", "the trainee."], a: 0, trap: "The manager is on holiday and the trainee only washes hair. Maria, the senior stylist, is the one who will see him.", anchor: 9 },
        { n: 5, type: "text", label: "Customer name:", a: ["tom baker", "baker"], trap: "Tom spells his surname B-A-K-E-R at the end of the call. Baker is the spelling he gives, not Barker or Bakker.", anchor: 11 },
        { n: 6, type: "text", label: "Appointment time:", a: ["3.30", "3:30"], trap: "Two times are offered, 2.30 and 3.30. Tom finishes work at three, so he chooses 3.30, not the first time mentioned.", anchor: 13 },
        { n: 7, type: "text", label: "Price for new customers (£):", a: ["18", "£18"], trap: "The normal price is twenty-two pounds, but new customers get a discount, so Tom pays eighteen pounds.", anchor: 14 },
        { n: 8, type: "text", label: "Please arrive ______ minutes early.", a: ["10", "ten"], trap: "Fifteen minutes early is only for colour appointments. For a cut, ten minutes is enough.", anchor: 15 },
        { n: 9, type: "text", label: "Nearest parking: the ______ centre car park.", a: ["shopping"], trap: "The station car park is closed this month. The parking Tom can use is the shopping centre car park opposite the salon.", anchor: 17 },
        { n: 10, type: "text", label: "Payment method this week:", a: ["card"], trap: "Tom asks about paying in cash, but the salon is taking card payments only this week because the cash machine is broken.", anchor: 19 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a customer and a receptionist at a hairdressing salon. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "m", text: "Hello, I would like to book a haircut, please. My brother has just started a new job near here and he recommended your salon. I am not going on holiday this year - the reason I need a haircut is that I am going to a wedding on Saturday, and I want to look smart." },
        { t: "speech", sp: "f", text: "Of course. Would you like just a cut today? We can also do a cut and a shave, or a cut with colour - colour is on special offer this week." },
        { t: "speech", sp: "m", text: "Just a cut this time, thank you. I might try the colour next month, and I always shave at home." },
        { t: "speech", sp: "f", text: "Fine. Let me check the days for you. Thursday is fully booked, I am afraid. Saturday is possible, but only early in the morning." },
        { t: "speech", sp: "m", text: "Saturday will not work for me - that is the day of the wedding itself. Is Friday possible?" },
        { t: "speech", sp: "f", text: "Yes, Friday is fine. Maria, our senior stylist, can see you then. The manager is on holiday this week, and our trainee only washes hair, so Maria is the best choice." },
        { t: "speech", sp: "f", text: "Can I take your name, please?" },
        { t: "speech", sp: "m", text: "Tom Baker. That is Baker - B, A, K, E, R." },
        { t: "speech", sp: "f", text: "Thank you, Mr Baker. On Friday we have two times free: two thirty and three thirty." },
        { t: "speech", sp: "m", text: "I finish work at three, so three thirty is better for me, please." },
        { t: "speech", sp: "f", text: "That is booked. The normal price for a cut is twenty-two pounds, but new customers get a discount, so for you it is eighteen pounds." },
        { t: "speech", sp: "f", text: "Please arrive ten minutes early. For colour appointments we ask people to come fifteen minutes early, but ten minutes is enough for a cut." },
        { t: "speech", sp: "m", text: "That is fine. Is there any parking near the salon?" },
        { t: "speech", sp: "f", text: "Yes, the shopping centre car park is just opposite us. The station car park is closed this month, so please do not try to park there." },
        { t: "speech", sp: "m", text: "Good. And can I pay in cash on the day?" },
        { t: "speech", sp: "f", text: "I am sorry, this week we are taking card payments only - our cash machine is broken. But any bank card is fine." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about Greenfield Library",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "On which day is each activity held? Choose A (on Monday), B (on Wednesday) or C (on Saturday) next to Questions 16-20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "Greenfield Library first opened", opts: ["in 1920.", "in 1960.", "in 2000."], a: 1, trap: "The building was built as a school in 1920 and the extension was added in 2000. The library itself first opened in 1960.", anchor: 4 },
        { n: 12, type: "mcq", q: "On Sundays the library now", opts: ["is closed.", "closes at 1 pm.", "closes at 4 pm."], a: 2, trap: "It used to be closed on Sundays, and opening until 1 pm was tried but was too short. Now it stays open until 4 pm.", anchor: 5 },
        { n: 13, type: "mcq", q: "The new computer room has", opts: ["10 computers.", "15 computers.", "20 computers."], a: 1, trap: "There were 10 computers before and 20 were planned, but the room is smaller than hoped, so there are now 15.", anchor: 6 },
        { n: 14, type: "mcq", q: "Library membership is free for", opts: ["everyone.", "people under 18 and over 60.", "students."], a: 1, trap: "Adults pay five pounds a year and students pay half price, so not everyone is free. Only people under 18 and over 60 pay nothing.", anchor: 7 },
        { n: 15, type: "mcq", q: "The home delivery service is for people who", opts: ["are busy at work.", "cannot travel to the library.", "go to local schools."], a: 1, trap: "The speaker clearly says the service is not for busy workers or schools. It is for people who cannot travel to the library, such as older people.", anchor: 8 },
        { n: 16, type: "match", q: "Children's story time", opts: ["on Monday", "on Wednesday", "on Saturday"], a: 2, trap: "Story time used to be on Wednesday, but it moved because so many parents work during the week. It is now on Saturday morning.", anchor: 10 },
        { n: 17, type: "match", q: "Beginners' computer classes", opts: ["on Monday", "on Wednesday", "on Saturday"], a: 0, trap: "The computer classes are on Monday evenings. Do not confuse them with story time, which is the Saturday activity in the same part of the talk.", anchor: 10 },
        { n: 18, type: "match", q: "The book club", opts: ["on Monday", "on Wednesday", "on Saturday"], a: 1, trap: "The book club meets on Wednesday evenings. The history talks in the same sentence group are the Saturday activity.", anchor: 11 },
        { n: 19, type: "match", q: "Local history talks", opts: ["on Monday", "on Wednesday", "on Saturday"], a: 2, trap: "The history talks take place on Saturday afternoons, with old photographs of the town. Wednesday is the book club, not the talks.", anchor: 11 },
        { n: 20, type: "match", q: "The language conversation group", opts: ["on Monday", "on Wednesday", "on Saturday"], a: 0, trap: "The conversation group is the final activity mentioned, and it meets on Monday afternoons - a different day from the Wednesday book club.", anchor: 12 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about a local library and its new services. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "f", text: "Welcome to Greenfield Library. Our library first opened in nineteen sixty. Before that, this building was a school - it was built in nineteen twenty. The new extension on the side was added much later, in the year two thousand." },
        { t: "speech", sp: "f", text: "First, our opening hours have changed. We used to close all day on Sundays. For a while we tried opening until one o'clock, but that was too short for most readers, so now we stay open until four o'clock on Sundays." },
        { t: "speech", sp: "f", text: "Our new computer room is very popular. We used to have only ten computers. The original plan was for twenty, but the room is smaller than we hoped, so we now have fifteen computers, and they are all free to use." },
        { t: "speech", sp: "f", text: "Membership costs five pounds a year for adults, and students pay half price. But membership is completely free for everyone under eighteen and everyone over sixty." },
        { t: "speech", sp: "f", text: "I am also pleased to announce our home delivery service. Volunteers take books to people who cannot travel to the library, for example older people and people with disabilities. It is not a service for busy workers or for schools - those readers can visit us in person." },
        { t: "speech", sp: "f", text: "Now let me tell you about our regular weekly activities." },
        { t: "speech", sp: "f", text: "For children, story time is on Saturday morning - it moved from Wednesday because so many parents work during the week. Also in the weekly list, our beginners' computer classes are held on Monday evenings." },
        { t: "speech", sp: "f", text: "Our book club meets on Wednesday evenings to discuss a new novel each month. And our local history talks take place on Saturday afternoons, usually with old photographs of the town." },
        { t: "speech", sp: "f", text: "Finally, the language conversation group meets on Monday afternoons. It is a friendly way to practise English, French or Spanish with other learners." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Planning a camping trip",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who will bring each item? Choose A (Jake), B (Priya) or C (Sam, Priya's brother) next to Questions 26-30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "This year they are going to camp", opts: ["by a lake.", "in the mountains.", "on the coast."], a: 0, trap: "The mountains will be too cold this month and the coast was last year's trip. This year they choose the lake for something new.", anchor: 5 },
        { n: 22, type: "mcq", q: "They will stay for", opts: ["two nights.", "three nights.", "four nights."], a: 1, trap: "Jake first suggests two nights and four nights is impossible because of his exam. They agree on three nights.", anchor: 6 },
        { n: 23, type: "mcq", q: "They will travel", opts: ["by car.", "by train.", "by bus."], a: 1, trap: "Jake's car is broken and the bus takes four hours. They decide on the train, which takes only ninety minutes.", anchor: 8 },
        { n: 24, type: "mcq", q: "Priya is most worried about", opts: ["the weather.", "wild animals.", "getting lost."], a: 0, trap: "Priya is not worried about animals - there are none at the lake - and they have a map and compass. Her real worry is the weather, because rain is forecast.", anchor: 9 },
        { n: 25, type: "mcq", q: "For food, they decide to", opts: ["cook all their own meals.", "eat at a cafe every night.", "cook two nights and eat out once."], a: 2, trap: "Cooking every meal is too much work and eating out every night is too expensive. The decision is a mix: cook two nights, cafe on the last night.", anchor: 10 },
        { n: 26, type: "match", q: "The big tent", opts: ["Jake", "Priya", "Sam (Priya's brother)"], a: 2, trap: "The tent belongs to Sam, Priya's brother, and he will bring it when he drives up on Saturday. Jake only brings the stove.", anchor: 11 },
        { n: 27, type: "match", q: "The cooking stove", opts: ["Jake", "Priya", "Sam (Priya's brother)"], a: 0, trap: "In the same sentence, Sam brings the tent but Jake brings the cooking stove - listen for who is matched with each item.", anchor: 11 },
        { n: 28, type: "match", q: "The first-aid kit", opts: ["Jake", "Priya", "Sam (Priya's brother)"], a: 1, trap: "Priya brings the first-aid kit because she did the first-aid course. Jake's job in this part is the torches, not the kit.", anchor: 12 },
        { n: 29, type: "match", q: "The torches", opts: ["Jake", "Priya", "Sam (Priya's brother)"], a: 0, trap: "Priya says Jake's torches are better than hers, so Jake brings the torches. Priya herself brings the first-aid kit.", anchor: 12 },
        { n: 30, type: "match", q: "The food shopping", opts: ["Jake", "Priya", "Sam (Priya's brother)"], a: 2, trap: "Sam works in a supermarket and gets a staff discount, so Sam does the food shopping before he drives up - not Jake or Priya.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two students, Priya and Jake, discussing a camping trip. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "m2", text: "So, Priya, where shall we camp this year? The mountains were great last time, but it will be too cold there this month." },
        { t: "speech", sp: "f2", text: "Agreed. And the coast was lovely last year, but let us try somewhere new - the lake. There is a campsite right by the water." },
        { t: "speech", sp: "m2", text: "Good idea. I first thought two nights, but let us stay three nights. Four nights is impossible because of my exam on Monday." },
        { t: "speech", sp: "f2", text: "Three nights, then. But how shall we get there? Your car is still broken, Jake." },
        { t: "speech", sp: "m2", text: "True. The bus takes four hours, so let us take the train - it is only ninety minutes, and we can book seats today." },
        { t: "speech", sp: "f2", text: "The train is fine. My only real worry is the weather - the forecast says rain on our second day. I am not worried about wild animals; there are none at the lake, and we have a map and a compass, so we will not get lost." },
        { t: "speech", sp: "m2", text: "For food, cooking every meal is hard work, and eating at a cafe every night is expensive. Let us cook on two nights and eat at the village cafe on the last night." },
        { t: "speech", sp: "f2", text: "Now, who is bringing what? My brother Sam is driving up on Saturday to join us, and he will bring the big tent - it is his. Jake, you said you would bring the cooking stove." },
        { t: "speech", sp: "f2", text: "I will bring the first-aid kit, because I did the first-aid course last year. Jake, your two torches are better than mine, so you bring the torches." },
        { t: "speech", sp: "m2", text: "And the food shopping? Sam works in a supermarket and gets a staff discount, so he can do the food shopping before he drives up." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: Honeybees",
      groups: [
        { range: [31, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "Honeybees - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "A honeybee colony has only one ______.", a: ["queen"], trap: "The colony has thousands of workers and many drones, but only one queen. The numbers in the lecture are there to distract from the single queen.", anchor: 4 },
        { n: 32, type: "text", label: "All worker bees are ______.", a: ["female"], trap: "The male bees are the drones, and they do no work. The workers - the ones the note asks about - are all female.", anchor: 5 },
        { n: 33, type: "text", label: "Bees tell others where flowers are by doing a ______.", a: ["dance", "waggle dance"], trap: "The bee does not sing or fly in a circle for this - she performs a dance, called the waggle dance, to give directions.", anchor: 6 },
        { n: 34, type: "text", label: "In one trip, a bee can visit about ______ flowers.", a: ["fifty", "50"], trap: "Fifty is the number for one trip. The fifty thousand figure earlier in the lecture is the size of the whole colony, not the flowers visited.", anchor: 7 },
        { n: 35, type: "text", label: "Honey is made from ______ collected from flowers.", a: ["nectar"], trap: "Pollen is carried by bees too, but honey is made from nectar, the sweet liquid they collect. The note asks what honey is made from.", anchor: 8 },
        { n: 36, type: "text", label: "Bees are important because they ______ many of our food crops.", a: ["pollinate"], trap: "The lecturer's exact verb is pollinate - bees pollinate about a third of our food crops. Other verbs like visit or feed do not fit the note.", anchor: 9 },
        { n: 37, type: "text", label: "In winter, the colony forms a tight ______ to stay warm.", a: ["cluster"], trap: "The cluster is described as a living ball, but the word the lecturer uses - and the word for the note - is cluster.", anchor: 10 },
        { n: 38, type: "text", label: "Bee numbers are falling mainly because of ______ used on farm crops.", a: ["pesticides"], trap: "Disease and the loss of wild flowers are also mentioned, but the lecturer says the main reason is the pesticides farmers spray on crops.", anchor: 11 },
        { n: 39, type: "text", label: "In her whole life, one bee makes less than a ______ of honey.", a: ["teaspoon"], trap: "It is a surprisingly small amount: less than one teaspoon in a whole lifetime. That is why the hive needs so many workers.", anchor: 12 },
        { n: 40, type: "text", label: "Bees keep the hive at a constant ______ all year.", a: ["temperature"], trap: "The number thirty-five degrees is given, but the note asks for what is kept constant - the temperature of the hive.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about honeybees. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "A honeybee colony is like a small city. It may contain fifty thousand bees, but there is only one queen. She is the mother of almost every bee in the hive." },
        { t: "speech", sp: "m", text: "Below the queen are the worker bees. Interestingly, all worker bees are female. The male bees, called drones, do no work at all - they cannot even feed themselves." },
        { t: "speech", sp: "m", text: "When a worker finds good flowers, she returns to the hive and tells the others where they are. She does this by performing a special dance, often called the waggle dance, which gives the other bees directions to the flowers." },
        { t: "speech", sp: "m", text: "A strong bee is an excellent traveller. In a single trip from the hive, she can visit as many as fifty flowers before she returns, and she may make ten trips a day." },
        { t: "speech", sp: "m", text: "The bees collect a sweet liquid from the flowers, called nectar. Back at the hive, they turn this nectar into honey and store it as food for the winter." },
        { t: "speech", sp: "m", text: "But bees matter to us for a bigger reason. As they move from flower to flower, they pollinate the plants. In fact, bees pollinate about a third of the food crops that we eat." },
        { t: "speech", sp: "m", text: "Winter is dangerous for bees because of the cold. To stay warm, the whole colony forms a tight cluster - a living ball - around the queen, and the bees shiver their wings to make heat." },
        { t: "speech", sp: "m", text: "Sadly, bee numbers are falling in many countries. The main reason is the pesticides that farmers spray on their crops, though disease and the loss of wild flowers also play a part." },
        { t: "speech", sp: "m", text: "People often ask how much honey one bee makes. The answer is surprising: in her whole life, a single bee produces less than one teaspoon of honey. That is why a hive needs so many thousands of workers." },
        { t: "speech", sp: "m", text: "Finally, the bees control their home very carefully. Whatever the weather outside, they keep the hive at a constant temperature - about thirty-five degrees - all year round." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

const LISTENING_P3 = {
  id: "listening-pers-3",
  title: "Personalized Listening 3",
  sections: [
    {
      no: 1, range: [1, 10], title: "Ordering a birthday cake",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the cake order form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "Sunshine Bakery - Cake Order Form" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "The cake is for the woman's", opts: ["daughter.", "son.", "husband."], a: 1, trap: "Her daughter's birthday was last month and her husband never eats cake. The cake is for her son, who turns ten on Saturday.", anchor: 4 },
        { n: 2, type: "mcq", q: "Which flavour does she choose?", opts: ["chocolate", "lemon", "coffee"], a: 0, trap: "Lemon is her own favourite and coffee is too strong for children. She chooses chocolate because her son loves it.", anchor: 6 },
        { n: 3, type: "mcq", q: "The medium cake serves", opts: ["10 people.", "15 people.", "20 people."], a: 1, trap: "The small cake serves 10 and the large serves 20. About 15 people are coming, so she orders the medium cake.", anchor: 8 },
        { n: 4, type: "mcq", q: "She will collect the cake on", opts: ["Friday.", "Saturday morning.", "Sunday."], a: 1, trap: "The bakery is closed on Sundays and Friday is difficult because she is at work. She will collect it on Saturday morning, before the afternoon party.", anchor: 10 },
        { n: 5, type: "text", label: "Customer's surname:", a: ["kowalski"], trap: "The surname is spelled out letter by letter: K-O-W-A-L-S-K-I. Copy the spelling you hear, not a guess.", anchor: 12 },
        { n: 6, type: "text", label: "Number of candles:", a: ["10", "ten"], trap: "She asks for ten candles, one for each year of her son's age - the ordinary thin ones, not the big number candles.", anchor: 14 },
        { n: 7, type: "text", label: "Name to write on the cake:", a: ["leo"], trap: "The name is Leo, spelled L-E-O. She corrects the baker: not Leon, just Leo.", anchor: 16 },
        { n: 8, type: "text", label: "Filling:", a: ["jam", "strawberry jam"], trap: "Her son does not like cream, and the fresh fruit filling costs extra. She chooses strawberry jam.", anchor: 18 },
        { n: 9, type: "text", label: "Total price of the cake (£):", a: ["28", "£28"], trap: "The usual price is thirty-two pounds, but there is an offer this week, so the price she pays is twenty-eight pounds.", anchor: 19 },
        { n: 10, type: "text", label: "Deposit to pay today (£):", a: ["10", "£10"], trap: "The deposit is ten pounds today. The rest is paid when she collects the cake - do not write the full price of twenty-eight pounds.", anchor: 20 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a woman and a man who works in a bakery. The woman is ordering a birthday cake. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "f", text: "Hello. I would like to order a birthday cake. My daughter's birthday was last month, and my husband never eats cake, so this one is for my son - he turns ten on Saturday." },
        { t: "speech", sp: "m", text: "Of course. We make chocolate, lemon and coffee cakes. Which flavour would he like?" },
        { t: "speech", sp: "f", text: "Well, lemon is my own favourite, but it is his cake, not mine, and coffee is too strong for children. He loves chocolate, so chocolate, please." },
        { t: "speech", sp: "m", text: "And the size? The small cake serves ten people, the medium serves fifteen, and the large one serves twenty." },
        { t: "speech", sp: "f", text: "About fifteen people are coming to the party, so the medium size, please." },
        { t: "speech", sp: "m", text: "When would you like to collect it? I should tell you that we are closed on Sundays." },
        { t: "speech", sp: "f", text: "The party is on Saturday afternoon. Friday is difficult for me because I am at work, so I will collect it on Saturday morning." },
        { t: "speech", sp: "m", text: "That is fine. Can I take your surname for the order, please?" },
        { t: "speech", sp: "f", text: "Yes, it is Kowalski. K-O-W-A-L-S-K-I." },
        { t: "speech", sp: "m", text: "Thank you. Would you like candles with the cake?" },
        { t: "speech", sp: "f", text: "Yes, please - ten candles, one for each year. The ordinary thin ones, not the big number candles." },
        { t: "speech", sp: "m", text: "And what message shall we write on the cake?" },
        { t: "speech", sp: "f", text: "Write Happy Birthday Leo. His name is Leo - L-E-O. Not Leon, just Leo." },
        { t: "speech", sp: "m", text: "Now, the filling between the layers. You can have jam, cream or fresh fruit." },
        { t: "speech", sp: "f", text: "He does not like cream at all, and the fruit filling costs extra, so strawberry jam, please." },
        { t: "speech", sp: "m", text: "Let me check the price. That size is usually thirty-two pounds, but there is an offer this week, so it will be twenty-eight pounds in total." },
        { t: "speech", sp: "m", text: "We ask for a deposit of ten pounds today, and you pay the rest when you collect the cake." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about a winter festival",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "Where does each of the following take place this year? Choose A (the market square), B (the town hall) or C (the ice rink) next to Questions 16-20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "The winter festival first took place in", opts: ["1950.", "1985.", "2010."], a: 1, trap: "The town's summer fair dates from 1950 and the festival website was created in 2010. The winter festival itself began in 1985.", anchor: 4 },
        { n: 12, type: "mcq", q: "This year the festival lasts", opts: ["one day.", "two days.", "one week."], a: 1, trap: "The festival used to last a whole week, but now it runs for two days - a weekend. Only the ice rink stays open longer.", anchor: 5 },
        { n: 13, type: "mcq", q: "The main event this year is", opts: ["an ice sculpture competition.", "a firework display.", "a parade."], a: 0, trap: "There are no fireworks this year because of the cost, and the parade has moved to the summer. The highlight is the ice sculpture competition.", anchor: 6 },
        { n: 14, type: "mcq", q: "Entry to the festival costs", opts: ["nothing - it is free.", "£5.", "£8."], a: 0, trap: "Entry is free. The five pounds is for parking and the eight pounds is the price of a concert ticket - neither is the entry price.", anchor: 7 },
        { n: 15, type: "mcq", q: "Visitors are advised to travel to the festival by", opts: ["car.", "train.", "bus."], a: 1, trap: "Roads get busy and parking is limited, so visitors should come by train. The special buses only run in the evening, so they are not the general advice.", anchor: 8 },
        { n: 16, type: "match", q: "The ice sculptures", opts: ["the market square", "the town hall", "the ice rink"], a: 0, trap: "The ice sculptures were at the town hall last year, but this year they are in the market square, where there is more space.", anchor: 10 },
        { n: 17, type: "match", q: "The food stalls", opts: ["the market square", "the town hall", "the ice rink"], a: 0, trap: "The food stalls are also in the market square, along the north side - not inside the town hall with the crafts.", anchor: 10 },
        { n: 18, type: "match", q: "The craft stalls", opts: ["the market square", "the town hall", "the ice rink"], a: 1, trap: "The craft stalls are inside the town hall, to keep the handmade goods dry.", anchor: 11 },
        { n: 19, type: "match", q: "The children's games", opts: ["the market square", "the town hall", "the ice rink"], a: 1, trap: "The children's games are in the smaller room of the town hall, in the same building as the craft stalls.", anchor: 11 },
        { n: 20, type: "match", q: "The evening concert", opts: ["the market square", "the town hall", "the ice rink"], a: 2, trap: "The evening concert is on a special platform built over the ice rink - not in the town hall, where concerts were held in the past.", anchor: 12 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about a winter festival held in a small town. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "m", text: "Good evening, and welcome to this talk about our winter festival. The town's summer fair is much older - it dates from 1950 - but the winter festival itself began in 1985. Our festival website, by the way, was only created in 2010." },
        { t: "speech", sp: "m", text: "In the early years the festival lasted a whole week, but these days it runs for two days - Saturday and Sunday. Only the ice rink stays open after the weekend, in fact for a whole month." },
        { t: "speech", sp: "m", text: "Now, this year's programme. I am sorry to say there will be no fireworks this year, because of the cost, and the parade has moved to the summer festival. The highlight this year is the ice sculpture competition, with artists from all over the country." },
        { t: "speech", sp: "m", text: "Entry to the festival is completely free for everyone. If you drive, parking at the school costs five pounds, and tickets for the evening concert are eight pounds - but getting into the festival itself costs nothing." },
        { t: "speech", sp: "m", text: "One piece of advice about travel: the roads get very busy and parking is limited, so we strongly advise visitors to come by train. Special buses do run, but only in the evening." },
        { t: "speech", sp: "m", text: "Now let me tell you where everything is this year, because there have been some changes." },
        { t: "speech", sp: "m", text: "The ice sculptures were at the town hall last year, but this year they are in the market square, which gives them much more space. The food stalls are in the market square too, along the north side." },
        { t: "speech", sp: "m", text: "The craft stalls, where local people sell handmade gifts, are inside the town hall, to keep them dry. The children's games are in the town hall as well, in the smaller room." },
        { t: "speech", sp: "m", text: "Finally, the evening concert. Concerts used to be held in the town hall, but this year the concert takes place on a special platform built over the ice rink - so wrap up warm if you are coming." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Learning a musical instrument",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who expresses each opinion? Choose A (Priya), B (Tom) or C (both of them) next to Questions 26-30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "Priya has decided to learn", opts: ["the piano.", "the guitar.", "the violin."], a: 2, trap: "She thought about the piano but has no space for one, and her brother already plays the guitar. Her own choice is the violin.", anchor: 4 },
        { n: 22, type: "mcq", q: "Tom is learning the drums", opts: ["in a group.", "with a friend.", "in individual lessons."], a: 2, trap: "Group lessons are cheaper, but Tom prefers learning alone, so he has booked individual lessons.", anchor: 5 },
        { n: 23, type: "mcq", q: "Priya practises", opts: ["for two hours once a week.", "for twenty minutes every day.", "for one hour at weekends."], a: 1, trap: "Her teacher said twenty minutes every day is better than two hours once a week. Priya follows that advice and practises each morning.", anchor: 6 },
        { n: 24, type: "mcq", q: "Tom pays ______ for each lesson.", opts: ["£15", "£25", "£30"], a: 2, trap: "His friend pays twenty-five pounds at another school and group lessons cost fifteen. Tom's own individual lessons cost thirty pounds each.", anchor: 7 },
        { n: 25, type: "mcq", q: "Priya is most worried about", opts: ["playing in front of people.", "reading music quickly.", "the cost of lessons."], a: 1, trap: "She is a little nervous about the concert, but her main worry is reading music quickly enough - that is the thing she names as her biggest problem.", anchor: 8 },
        { n: 26, type: "match", q: "Practising in the morning is best.", opts: ["Priya", "Tom", "both of them"], a: 2, trap: "Tom says they both think this - he practises before college, just as Priya practises each morning.", anchor: 10 },
        { n: 27, type: "match", q: "Reading music from the very start is essential.", opts: ["Priya", "Tom", "both of them"], a: 0, trap: "This is Priya's view. Tom disagrees - he wants to play by ear first and read music later.", anchor: 11 },
        { n: 28, type: "match", q: "Short daily practice is better than long practice sessions.", opts: ["Priya", "Tom", "both of them"], a: 1, trap: "This is Tom's opinion - he believes fifteen minutes every day matters more than one long session.", anchor: 12 },
        { n: 29, type: "match", q: "Joining the college orchestra next year is a goal.", opts: ["Priya", "Tom", "both of them"], a: 2, trap: "Priya says they both want to play in the college orchestra next year - it is a shared goal.", anchor: 13 },
        { n: 30, type: "match", q: "Music exams are a waste of money.", opts: ["Priya", "Tom", "both of them"], a: 1, trap: "This is Tom's view. Priya feels differently - she is already preparing for her grade two exam.", anchor: 14 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two students, Priya and Tom, discussing learning a musical instrument. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "f2", text: "I have finally decided to learn the violin. I did think about the piano, but we have no space for one at home, and my brother already plays the guitar. So the violin is my choice." },
        { t: "speech", sp: "m2", text: "Good choice. I am learning the drums myself. My teacher says group lessons are cheaper, but I prefer learning alone, so I have booked individual lessons." },
        { t: "speech", sp: "f2", text: "How much practice do you do? My teacher told me that twenty minutes every day is better than two hours once a week, so I do twenty minutes each morning before classes." },
        { t: "speech", sp: "m2", text: "That sounds sensible. Lessons are not cheap, though. My friend pays twenty-five pounds a lesson at another school, and group lessons are only fifteen - but my individual lessons cost thirty pounds each." },
        { t: "speech", sp: "f2", text: "There is a concert at the end of term. I am a bit nervous about playing in front of people, but honestly my main worry is reading music quickly enough. That is what I find hardest." },
        { t: "speech", sp: "f2", text: "We agree on some things about learning music, and disagree on others, don't we?" },
        { t: "speech", sp: "m2", text: "We do. We both think practising in the morning is best - I always practise before college, like you." },
        { t: "speech", sp: "f2", text: "Yes. But I think learning to read music from the very start is essential. You disagree - you want to play by ear first and learn to read music later." },
        { t: "speech", sp: "m2", text: "That is right. And I believe short daily practice is better than long practice sessions - even fifteen minutes every day matters more than one long session at the weekend." },
        { t: "speech", sp: "f2", text: "On one thing we completely agree: we both want to play in the college orchestra next year." },
        { t: "speech", sp: "m2", text: "Definitely. But we still disagree about exams. I think music exams are a waste of money, while you are already preparing for your grade two exam." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: Famous rivers",
      groups: [
        { range: [31, 35], type: "text", instr: "Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "Famous Rivers - Lecture Notes" },
        { range: [36, 40], type: "text", instr: "Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "Famous Rivers - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "The Nile is about ______ kilometres long.", a: ["6650", "6,650", "six thousand six hundred and fifty"], trap: "The Nile is about six thousand six hundred and fifty kilometres long. The Amazon is the river that carries the most water - do not mix up length with water volume.", anchor: 4 },
        { n: 32, type: "text", label: "The Amazon carries more ______ than any other river.", a: ["water"], trap: "The Amazon is not the longest river, but it carries more water than the next seven largest rivers combined. The note asks about water, not length.", anchor: 5 },
        { n: 33, type: "text", label: "The longest river in Asia is the ______.", a: ["yangtze"], trap: "The Yangtze is the longest river in Asia. The Three Gorges Dam is on this river - the dam is a detail, the river is the answer.", anchor: 6 },
        { n: 34, type: "text", label: "The longest river in Europe is the ______.", a: ["volga"], trap: "Many students guess the Danube, but the Danube is only the second longest river in Europe. The Volga, in Russia, is the longest.", anchor: 7 },
        { n: 35, type: "text", label: "The Danube flows through more ______ cities than any other river.", a: ["capital"], trap: "Vienna, Bratislava, Budapest and Belgrade are all capital cities. The Danube's record is about capital cities, not about length.", anchor: 8 },
        { n: 36, type: "text", label: "The Mississippi is about ______ kilometres long.", a: ["3780", "3,780", "three thousand seven hundred and eighty"], trap: "The Mississippi alone is about three thousand seven hundred and eighty kilometres. Together with the Missouri it forms a longer system, but the note asks about the Mississippi itself.", anchor: 9 },
        { n: 37, type: "text", label: "Flooding of the Nile brought rich ______ to Egyptian fields.", a: ["soil", "black soil"], trap: "The yearly flooding brought rich black soil to the fields. Water alone is not the answer - the soil is what made farming possible.", anchor: 10 },
        { n: 38, type: "text", label: "About ______ per cent of the world's people live in river basins.", a: ["40", "forty"], trap: "About forty per cent of the world's people live in river basins. Listen for the number attached to people, not to anything else.", anchor: 11 },
        { n: 39, type: "text", label: "In some rivers, ______ waste is now a major danger to wildlife.", a: ["plastic"], trap: "The lecturer says plastic waste is now a greater danger to wildlife in some rivers than fishing. Fishing is the comparison, plastic is the answer.", anchor: 12 },
        { n: 40, type: "text", label: "Rivers shaped the earliest cities and ______.", a: ["civilisations", "civilizations"], trap: "The closing line pairs cities with civilisations. It is the lecturer's final summary point - listen to the very end.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about some of the world's famous rivers. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "The Nile is generally considered to be the longest river in the world, at about six thousand six hundred and fifty kilometres. The Amazon, however, carries more water than any other river on Earth." },
        { t: "speech", sp: "m", text: "Let us stay with the Amazon for a moment. It flows through South America and carries more water than the next seven largest rivers combined. Near its mouth, the river is over three hundred kilometres wide." },
        { t: "speech", sp: "m", text: "The Yangtze is the longest river in Asia. It is famous for the Three Gorges Dam, which is the largest power station in the world." },
        { t: "speech", sp: "m", text: "In Europe, the longest river is the Volga, in Russia. Many students guess the Danube, but the Danube is only the second longest river in Europe." },
        { t: "speech", sp: "m", text: "The Danube does hold one record, however: it passes through more capital cities than any other river - Vienna, Bratislava, Budapest and Belgrade among them." },
        { t: "speech", sp: "m", text: "In North America, the Mississippi and the Missouri together form one of the longest river systems in the world. The Mississippi alone is about three thousand seven hundred and eighty kilometres long." },
        { t: "speech", sp: "m", text: "Rivers are also vital for farming. The ancient Egyptians depended on the yearly flooding of the Nile, which brought rich black soil to their fields." },
        { t: "speech", sp: "m", text: "Today, about forty per cent of the world's people live in river basins. Rivers provide drinking water and transport, as well as electricity from hydroelectric power stations." },
        { t: "speech", sp: "m", text: "Sadly, pollution is a growing problem. In some rivers, plastic waste is now a greater danger to wildlife than fishing." },
        { t: "speech", sp: "m", text: "To conclude: rivers shaped our earliest cities and civilisations, and protecting them is one of the great challenges of this century. Thank you." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

const LISTENING_11 = {
  id: "listening-11",
  title: "Listening Test 3",
  sections: [
    {
      no: 1, range: [1, 10], title: "Booking a venue for a wedding reception",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the booking form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "Wedding Reception - Booking Form" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "The wedding reception will take place in", opts: ["June.", "July.", "August."], a: 1, trap: "June is fully booked and August is free but many guests are on holiday then. The Saturday they take is in July.", anchor: 5 },
        { n: 2, type: "mcq", q: "How many guests are expected at the reception?", opts: ["80.", "100.", "120."], a: 1, trap: "120 people were invited and 80 was the first estimate, but about 100 are actually coming.", anchor: 8 },
        { n: 3, type: "mcq", q: "The couple choose the package that includes", opts: ["food only.", "food and music.", "food, music and decoration."], a: 1, trap: "They will do their own decoration, so the full package is refused. Food and music is the package they choose.", anchor: 10 },
        { n: 4, type: "mcq", q: "The reception will start at", opts: ["3 p.m.", "4 p.m.", "5 p.m."], a: 1, trap: "The ceremony finishes at 3 and photographs take an hour, so the reception starts at 4. Five would be too late for the meal.", anchor: 11 },
        { n: 5, type: "text", label: "Bride's surname:", a: ["okafor"], trap: "Okafor is spelled O-K-A-F-O-R in the conversation. Copy the spelling exactly.", anchor: 13 },
        { n: 6, type: "text", label: "Deposit (£):", a: ["500", "£500"], trap: "The full cost is three thousand pounds, but the deposit she must pay now is five hundred.", anchor: 14 },
        { n: 7, type: "text", label: "Colour of the chair covers:", a: ["gold"], trap: "White is included in the price and silver is popular, but the couple choose gold to match the flowers.", anchor: 15 },
        { n: 8, type: "text", label: "Cake flavour:", a: ["lemon"], trap: "Chocolate and fruit cakes are also offered. She picks lemon because chocolate is too heavy after a big meal.", anchor: 17 },
        { n: 9, type: "text", label: "Reception ends at ______ p.m.", a: ["11", "11.00", "11:00"], trap: "Guests leave by half past eleven, but the music stops and the reception itself ends at eleven.", anchor: 18 },
        { n: 10, type: "text", label: "Best contact number:", a: ["07700 900 318", "07700900318"], trap: "Her home number is given first, but she says the best contact number is her mobile. The form asks for the best number.", anchor: 19 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a woman and the manager of a hall about booking a wedding reception. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "f", text: "Hello, I would like to book your hall for my wedding reception. We first hoped for a date in June, because the weather is usually good then." },
        { t: "speech", sp: "m", text: "June is fully booked, I am afraid. August is free, but many guests are on holiday then. We do have one Saturday left in July - the nineteenth." },
        { t: "speech", sp: "f", text: "July the nineteenth is perfect. We will take it." },
        { t: "speech", sp: "m", text: "And how many guests are you expecting?" },
        { t: "speech", sp: "f", text: "We invited 120 people. Our first estimate was only 80, but family from abroad have replied, so about 100 are coming." },
        { t: "speech", sp: "m", text: "We have three packages: food only; food and music; or everything, including decoration." },
        { t: "speech", sp: "f", text: "We will do our own decoration with my sisters, so food and music, please." },
        { t: "speech", sp: "m", text: "The ceremony finishes at three, and photographs usually take about an hour, so most couples start the reception at four. Five would be too late for the meal." },
        { t: "speech", sp: "f", text: "Four o'clock, then. Now, my details." },
        { t: "speech", sp: "f", text: "My surname is Okafor. That is O, K, A, F, O, R." },
        { t: "speech", sp: "m", text: "Thank you. The full cost is three thousand pounds, but the deposit you pay today is five hundred pounds." },
        { t: "speech", sp: "f", text: "For the chair covers: white is included, and silver is very popular, but we would like gold, to match the flowers." },
        { t: "speech", sp: "m", text: "Our baker offers chocolate, fruit or lemon cake." },
        { t: "speech", sp: "f", text: "Lemon, please. Chocolate is too heavy after a big meal." },
        { t: "speech", sp: "m", text: "One last thing about times: the music must stop at eleven, and guests leave by half past eleven, so the reception ends at eleven." },
        { t: "speech", sp: "f", text: "My home number is 01632 960 240, but the best contact number is my mobile: 07700 900 318." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about a historic castle",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "Which part of the castle does each statement describe? Choose A (the North Tower), B (the Chapel) or C (the Kitchen) next to Questions 16-20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "Harrow Castle was built in", opts: ["1080.", "1180.", "1280."], a: 1, trap: "A wooden fort stood here in 1080 and a stone tower was added in 1280, but the castle itself was built in 1180.", anchor: 4 },
        { n: 12, type: "mcq", q: "The castle is most famous for", opts: ["its gardens.", "its library.", "its ghost story."], a: 2, trap: "The gardens and the library are mentioned with praise, but the castle is most famous for its ghost story.", anchor: 5 },
        { n: 13, type: "mcq", q: "The Great Hall is now used as", opts: ["a cafe.", "a museum.", "a concert room."], a: 2, trap: "It was a cafe in the past and a museum was planned, but today it is used as a concert room.", anchor: 6 },
        { n: 14, type: "mcq", q: "The castle closes for winter in", opts: ["October.", "November.", "January."], a: 2, trap: "Some guidebooks wrongly say November, and October is the busiest month. The castle closes in January.", anchor: 7 },
        { n: 15, type: "mcq", q: "A standard adult ticket costs", opts: ["£9.", "£11.", "£14."], a: 2, trap: "Nine pounds is the child price and eleven is the group price per person. The standard adult ticket is fourteen pounds.", anchor: 8 },
        { n: 16, type: "match", q: "The oldest part of the castle", opts: ["the North Tower", "the Chapel", "the Kitchen"], a: 0, trap: "The North Tower was built with the first walls, so it is the oldest part.", anchor: 10 },
        { n: 17, type: "match", q: "The place where weddings are held today", opts: ["the North Tower", "the Chapel", "the Kitchen"], a: 1, trap: "The Chapel, restored in 1900, is where weddings are held today.", anchor: 11 },
        { n: 18, type: "match", q: "The place where bread was baked for 300 years", opts: ["the North Tower", "the Chapel", "the Kitchen"], a: 2, trap: "Bread was baked in the great oven of the Kitchen for three hundred years.", anchor: 12 },
        { n: 19, type: "match", q: "The place with the best view of the river", opts: ["the North Tower", "the Chapel", "the Kitchen"], a: 0, trap: "The Chapel roof is closed to visitors. For the best river view, you climb the North Tower.", anchor: 13 },
        { n: 20, type: "match", q: "The place with a secret room for the family treasure", opts: ["the North Tower", "the Chapel", "the Kitchen"], a: 2, trap: "The secret room where the family treasure was hidden is in the Kitchen, not in the tower as most visitors guess.", anchor: 14 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about a historic castle. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "m", text: "Welcome to Harrow Castle. A wooden fort stood on this hill in 1080, and a stone tower was added in 1280, but the castle itself was built in 1180, nearly 850 years ago." },
        { t: "speech", sp: "m", text: "Our gardens are beautiful and our library is one of the largest in any castle, but the castle is most famous for its ghost story - the Grey Lady, who walks the stairs at night." },
        { t: "speech", sp: "m", text: "The Great Hall was a cafe for many years, and we once planned to make it a museum. Today it is used as a concert room, with music every weekend." },
        { t: "speech", sp: "m", text: "Some guidebooks say we close in November - that is wrong. October is our busiest month, and the castle closes for winter in January." },
        { t: "speech", sp: "m", text: "Tickets: children pay nine pounds, and groups pay eleven pounds per person. A standard adult ticket costs fourteen pounds." },
        { t: "speech", sp: "m", text: "Now, some parts of the castle you should not miss." },
        { t: "speech", sp: "m", text: "The North Tower is the oldest part of the castle - it was built with the very first walls." },
        { t: "speech", sp: "m", text: "The Chapel was restored in 1900, and it is where weddings are held today." },
        { t: "speech", sp: "m", text: "In the Kitchen you can still see the great oven where bread was baked for three hundred years." },
        { t: "speech", sp: "m", text: "For the best view of the river, climb the North Tower. The Chapel roof, I am sorry to say, is closed to visitors." },
        { t: "speech", sp: "m", text: "And few people know that the Kitchen hides a secret room, where the family treasure was kept safe in wartime." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Two students discuss a marketing project",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who is responsible for each job? Choose A (Priya), B (Tom) or C (Priya and Tom) next to Questions 26-30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "Their marketing project is about promoting", opts: ["a new coffee shop.", "a sports club.", "a music festival."], a: 2, trap: "The coffee shop was their first idea and Tom wanted the sports club, but they agreed on the town music festival.", anchor: 4 },
        { n: 22, type: "mcq", q: "Their survey found that most people hear about events through", opts: ["posters.", "social media.", "local radio."], a: 1, trap: "Posters were seen by very few people and local radio reached mainly older people. Most people, 70 percent, use social media.", anchor: 5 },
        { n: 23, type: "mcq", q: "The budget for their project is", opts: ["£200.", "£300.", "£500."], a: 1, trap: "They asked for five hundred and Tom first wrote two hundred in the plan. The university gave them three hundred.", anchor: 6 },
        { n: 24, type: "mcq", q: "They will present their project on", opts: ["Monday.", "Wednesday.", "Friday."], a: 1, trap: "Monday's room is booked and Friday is the teacher's day off, so the presentation is on Wednesday.", anchor: 7 },
        { n: 25, type: "mcq", q: "Their main problem now is", opts: ["finding a designer.", "the cost of printing.", "the short deadline."], a: 2, trap: "Printing is cheap and their designer is ready. The real problem is the short deadline - only ten days left.", anchor: 8 },
        { n: 26, type: "match", q: "Designing the posters", opts: ["Priya", "Tom", "Priya and Tom"], a: 0, trap: "Priya designs the posters because drawing is her strength.", anchor: 10 },
        { n: 27, type: "match", q: "Writing the social media posts", opts: ["Priya", "Tom", "Priya and Tom"], a: 1, trap: "Tom writes the social media posts - words are his side of the project.", anchor: 11 },
        { n: 28, type: "match", q: "Interviewing festival visitors", opts: ["Priya", "Tom", "Priya and Tom"], a: 2, trap: "The interviews are a shared job: one asks the questions and the other films.", anchor: 12 },
        { n: 29, type: "match", q: "Counting the survey answers", opts: ["Priya", "Tom", "Priya and Tom"], a: 1, trap: "Tom counted the first surveys, so he will finish counting the survey answers.", anchor: 13 },
        { n: 30, type: "match", q: "Booking the presentation room", opts: ["Priya", "Tom", "Priya and Tom"], a: 0, trap: "Priya has already emailed about the room, so booking it is her job.", anchor: 14 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two students, Priya and Tom, discussing their marketing project. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "f2", text: "So, our marketing project. We first thought of the new coffee shop, and Tom, you wanted the sports club - but we agreed in the end: we are promoting the town music festival." },
        { t: "speech", sp: "m2", text: "And the survey results are clear. Posters were seen by very few people, and local radio reached mainly older listeners. Most people - 70 percent - hear about events through social media." },
        { t: "speech", sp: "f2", text: "Money: we asked the university for five hundred pounds. Tom, you first wrote two hundred in the plan, remember? In fact they gave us three hundred pounds." },
        { t: "speech", sp: "m2", text: "And the presentation: we planned Monday, but the room is booked all day. Friday is our teacher's day off, so our presentation is on Wednesday." },
        { t: "speech", sp: "f2", text: "Printing is cheap, and our designer is ready to start. The real problem is the short deadline - we have only ten days left." },
        { t: "speech", sp: "m2", text: "Then let us divide the jobs between us." },
        { t: "speech", sp: "f2", text: "I will design the posters - drawing is my strength." },
        { t: "speech", sp: "m2", text: "And I will write the social media posts. Words are my side of the project." },
        { t: "speech", sp: "f2", text: "The interviews with festival visitors we should do together - one of us asking questions, the other filming." },
        { t: "speech", sp: "m2", text: "I counted the first surveys, so I will finish counting the survey answers too." },
        { t: "speech", sp: "f2", text: "And I have already emailed about the room, so booking the presentation room is my job." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: The Moon",
      groups: [
        { range: [31, 40], type: "text", instr: "Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "The Moon - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "The Moon is about ______ kilometres from Earth.", a: ["384,000", "384000"], trap: "Some books round the distance down, but the lecture gives the measured figure: 384,000 kilometres.", anchor: 4 },
        { n: 32, type: "text", label: "The Moon's surface is covered in a fine layer of ______.", a: ["dust"], trap: "The layer is dust, made by billions of years of falling space rocks. Sand is the word students often guess, but the lecture says dust.", anchor: 5 },
        { n: 33, type: "text", label: "The first person to walk on the Moon was Neil ______.", a: ["armstrong"], trap: "Buzz Aldrin landed with him and is named in the lecture, but the first person to step onto the Moon was Neil Armstrong.", anchor: 6 },
        { n: 34, type: "text", label: "In total, ______ astronauts have walked on the Moon.", a: ["12", "twelve"], trap: "Twenty-four astronauts flew to the Moon, but only 12 of them walked on its surface.", anchor: 7 },
        { n: 35, type: "text", label: "The Moon has almost no ______, so there is no wind or weather.", a: ["atmosphere"], trap: "The note follows the lecture's word: atmosphere. Without it, there can be no wind or weather.", anchor: 8 },
        { n: 36, type: "text", label: "Astronauts' footprints on the Moon may last for ______ of years.", a: ["millions"], trap: "Not thousands or hundreds of years - with no wind or rain to erase them, the footprints may last for millions of years.", anchor: 9 },
        { n: 37, type: "text", label: "The dark areas on the Moon are ancient plains of ______.", a: ["lava"], trap: "They were once called seas, but they are not water. They are ancient plains of lava.", anchor: 10 },
        { n: 38, type: "text", label: "The cycle from one full Moon to the next takes about ______ days.", a: ["29.5"], trap: "A calendar month is about 30 or 31 days, but the Moon's own cycle is 29.5 days.", anchor: 11 },
        { n: 39, type: "text", label: "The Moon is slowly moving ______ from the Earth.", a: ["away"], trap: "It is moving away, by about four centimetres a year - not towards the Earth, as some students expect.", anchor: 12 },
        { n: 40, type: "text", label: "Future missions may build a base near the Moon's south ______.", a: ["pole"], trap: "The base is planned for the south pole, where ice has been found in dark craters - not the north pole.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about the Moon. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "Tonight we look at our nearest neighbour in space. The Moon is, on average, 384,000 kilometres from the Earth - much further than most people imagine." },
        { t: "speech", sp: "m", text: "Its surface is covered in a fine layer of dust, created by billions of years of falling space rocks breaking up the ground." },
        { t: "speech", sp: "m", text: "In July 1969, Neil Armstrong became the first person to walk on the Moon. His partner Buzz Aldrin followed him onto the surface about twenty minutes later." },
        { t: "speech", sp: "m", text: "Between 1969 and 1972, twenty-four astronauts flew to the Moon, but in total only 12 astronauts walked on its surface." },
        { t: "speech", sp: "m", text: "The Moon has almost no atmosphere. That is why there is no wind there, and no weather of any kind." },
        { t: "speech", sp: "m", text: "And because there is no wind or rain to erase them, the astronauts' footprints may last for millions of years." },
        { t: "speech", sp: "m", text: "Look up at the Moon and you see dark areas. People once called them seas, but they hold no water: they are ancient plains of lava." },
        { t: "speech", sp: "m", text: "The Moon also gives us our calendar rhythms. The cycle from one full Moon to the next takes about 29.5 days." },
        { t: "speech", sp: "m", text: "Very precise measurements show that the Moon is slowly moving away from the Earth, by about four centimetres every year." },
        { t: "speech", sp: "m", text: "Finally, the future. New missions plan to build a base near the Moon's south pole, where ice has been found inside dark craters. Thank you." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

const LISTENING_12 = {
  id: "listening-12",
  title: "Listening Test 4",
  sections: [
    {
      no: 1, range: [1, 10], title: "Arranging a pet-sitting service",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the booking form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "PetCare Sitters - Booking Form" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "Why does the woman need a pet-sitter?", opts: ["Her neighbour has moved away.", "Her sister is going on holiday.", "She is moving house."], a: 0, trap: "The sister is mentioned, but she lives too far away - she is not going on holiday. Moving house describes the neighbour, not the customer.", anchor: 4 },
        { n: 2, type: "mcq", q: "Which service does the woman choose?", opts: ["The dog stays at the sitter's house.", "The sitter visits her home.", "The dog stays with her sister."], a: 1, trap: "Staying at the sitter's house is described first and sounds attractive, but she rejects it because her dog gets nervous in strange houses.", anchor: 6 },
        { n: 3, type: "mcq", q: "How often will the sitter visit each day?", opts: ["Once a day.", "Twice a day.", "Three times a day."], a: 1, trap: "One visit is 'not enough' and three is 'too many' - she settles on two, morning and evening.", anchor: 8 },
        { n: 4, type: "mcq", q: "How long is the woman's holiday?", opts: ["One week.", "Two weeks.", "Three weeks."], a: 1, trap: "She gives the dates, the 12th to the 26th of July, which is two weeks - count the dates rather than guessing.", anchor: 10 },
        { n: 5, type: "text", label: "Customer's surname:", a: ["ellison"], trap: "The name is spelled out letter by letter: E-L-L-I-S-O-N, with a double L.", anchor: 11 },
        { n: 6, type: "text", label: "Dog's breed:", a: ["spaniel"], trap: "The dog's name, Biscuit, is given in the same sentence - the form asks for the breed, not the name.", anchor: 13 },
        { n: 7, type: "text", label: "Dog's age:", a: ["4", "four"], trap: "His birthday was in March, but that is not his age - he is four years old.", anchor: 15 },
        { n: 8, type: "text", label: "Medicine: one ______ every morning.", a: ["tablet"], trap: "The tablets are kept in the kitchen drawer, but the medicine itself is a tablet - the drawer is just where it is stored.", anchor: 17 },
        { n: 9, type: "text", label: "Evening food: a tin of ______.", a: ["meat"], trap: "Chicken is mentioned, but only to say the sitter must NOT give it to the dog because it makes him ill.", anchor: 19 },
        { n: 10, type: "text", label: "Mobile number:", a: ["07700 900 318", "07700900318"], trap: "She mentions a hotel number as well, but says the mobile is the best number - that is the one the form needs.", anchor: 21 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a woman phoning a pet-sitting company to arrange care for her dog. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "f", text: "Hello. I am going away on holiday next month, and I need someone to look after my dog. My neighbour used to feed him, but she has moved to another town, and my sister lives too far away to help." },
        { t: "speech", sp: "m", text: "Of course, we can help. We offer two services. A sitter can visit your home twice a day, or your dog can stay at the sitter's house, which many owners prefer." },
        { t: "speech", sp: "f", text: "I think visits to my home are better. He gets nervous in strange houses, and it is cheaper too. So your sitter will come to my house." },
        { t: "speech", sp: "m", text: "Certainly. How many visits a day would you like? We can do one, two or three visits." },
        { t: "speech", sp: "f", text: "One visit is not enough, and three is too many. Two visits a day, please - morning and evening." },
        { t: "speech", sp: "m", text: "And how long will you be away?" },
        { t: "speech", sp: "f", text: "We leave on the 12th of July and come back on the 26th, so that is two weeks." },
        { t: "speech", sp: "f", text: "Can I take some details first? Actually, let me give you my name. It is Sarah Ellison. That is E-L-L-I-S-O-N." },
        { t: "speech", sp: "m", text: "Thank you. And what about the dog - his name and breed?" },
        { t: "speech", sp: "f", text: "His name is Biscuit. He is a spaniel." },
        { t: "speech", sp: "m", text: "How old is Biscuit?" },
        { t: "speech", sp: "f", text: "He is four years old. He had his birthday in March." },
        { t: "speech", sp: "m", text: "Does he need any medicine while you are away?" },
        { t: "speech", sp: "f", text: "Yes, he takes one tablet every morning for his skin. The tablets are in the kitchen drawer." },
        { t: "speech", sp: "m", text: "And what food should the sitter give him?" },
        { t: "speech", sp: "f", text: "He has dry food in the morning and a tin of meat in the evening. Please do not give him chicken - it makes him ill." },
        { t: "speech", sp: "m", text: "Finally, what is the best phone number for you while you are away?" },
        { t: "speech", sp: "f", text: "My mobile is 07700 900 318. I will also have a hotel number, but the mobile is the best one to use." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about a harbour festival",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "On which day does each activity take place? Choose A (Friday), B (Saturday) or C (Sunday) next to Questions 16-20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "The harbour festival was first held in", opts: ["1965.", "1975.", "1995."], a: 1, trap: "1965 is when the lifeboat station opened. The festival began ten years later, in 1975 - the 1990s are when it grew, not when it started.", anchor: 4 },
        { n: 12, type: "mcq", q: "This year, the festival lasts for", opts: ["one day.", "three days.", "four days."], a: 1, trap: "It used to last one day, and the organisers hope for four days next year - but this year it runs for three days, Friday to Sunday.", anchor: 5 },
        { n: 13, type: "mcq", q: "The main event on Saturday is", opts: ["a cooking competition.", "a boat race.", "a firework display."], a: 1, trap: "The cooking competition is on Friday and the fireworks are on Sunday night. Saturday's highlight is the boat race.", anchor: 6 },
        { n: 14, type: "mcq", q: "How much does an adult ticket cost?", opts: ["£5", "£6", "£15"], a: 1, trap: "Fifteen pounds is the family ticket, not the adult ticket. An adult pays six pounds, and children under 12 are free.", anchor: 7 },
        { n: 15, type: "mcq", q: "The speaker recommends that visitors travel by", opts: ["car, parking near the harbour.", "park-and-ride bus.", "train, then a long walk."], a: 1, trap: "Parking near the harbour is described as very limited, and the station is a ten-minute walk, not a long one. The recommendation is the park-and-ride bus.", anchor: 8 },
        { n: 16, type: "match", q: "The cooking competition", opts: ["Friday", "Saturday", "Sunday"], a: 0, trap: "The cooking competition is in the main tent on Friday evening - not on Saturday, the busiest day.", anchor: 10 },
        { n: 17, type: "match", q: "Sailing lessons for children", opts: ["Friday", "Saturday", "Sunday"], a: 1, trap: "The sailing lessons are on Saturday morning, on the same day as the boat race.", anchor: 11 },
        { n: 18, type: "match", q: "The sandcastle competition", opts: ["Friday", "Saturday", "Sunday"], a: 2, trap: "The sandcastle competition is a Sunday family event, just before the closing fireworks.", anchor: 12 },
        { n: 19, type: "match", q: "The craft market", opts: ["Friday", "Saturday", "Sunday"], a: 0, trap: "The market hall is being repaired at the weekend, so this year the craft market runs on Friday only.", anchor: 13 },
        { n: 20, type: "match", q: "The vintage boat exhibition", opts: ["Friday", "Saturday", "Sunday"], a: 1, trap: "The exhibition of old boats is on Saturday afternoon, next to the lighthouse.", anchor: 14 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about a harbour festival in a seaside town. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "f", text: "Welcome to the Harbour Festival. Our town's lifeboat station opened in 1965, and the festival itself began ten years later, in 1975, as a small boat show. It grew much bigger during the 1990s." },
        { t: "speech", sp: "f", text: "In the early years the festival lasted just one day, and next year we hope to extend it to four days. This year, however, it runs for three days, from Friday to Sunday." },
        { t: "speech", sp: "f", text: "The highlight of Saturday is the boat race across the harbour. There is also a cooking competition on Friday, and the festival closes with a firework display on Sunday night." },
        { t: "speech", sp: "f", text: "Entry is free for children under 12. Adults pay six pounds, and a family ticket, which covers two adults and their children, costs fifteen pounds." },
        { t: "speech", sp: "f", text: "Parking near the harbour is very limited, so we ask visitors to use the park-and-ride buses from the sports centre. The train station is also only a ten-minute walk away." },
        { t: "speech", sp: "f", text: "Now let me tell you what happens on each day of the festival." },
        { t: "speech", sp: "f", text: "On Friday evening, the cooking competition takes place in the main tent, and local bands play on the harbour stage." },
        { t: "speech", sp: "f", text: "Saturday is our busiest day. As well as the boat race, there are sailing lessons for children in the morning." },
        { t: "speech", sp: "f", text: "On Sunday, families can enjoy the sandcastle competition on the beach, and the festival ends with fireworks in the evening." },
        { t: "speech", sp: "f", text: "The craft market runs on Friday only this year, because the market hall is being repaired at the weekend." },
        { t: "speech", sp: "f", text: "And if you love old boats, the vintage boat exhibition is on Saturday afternoon, next to the lighthouse." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Discussing a field trip",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who is responsible for each task? Choose A (the tutor), B (the student) or C (the school secretary) next to Questions 26-30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "Where will the field trip go this term?", opts: ["The river valley.", "The coast.", "The mountains."], a: 1, trap: "The river valley was last year's trip, and the mountains were rejected because the journey is too long. The students voted for the coast.", anchor: 5 },
        { n: 22, type: "mcq", q: "When will the field trip take place?", opts: ["Friday 12 May.", "Thursday 18 May.", "Thursday 25 May."], a: 1, trap: "The 12th was the original plan, but the coach company was fully booked. The 25th is too close to the exams, so the trip is on Thursday 18 May.", anchor: 6 },
        { n: 23, type: "mcq", q: "What is the main purpose of the trip?", opts: ["To study coastal erosion.", "To collect data on tourism.", "To visit the lighthouse."], a: 0, trap: "Tourism data is for next term's project, and there is no time to go inside the lighthouse. The main task is studying coastal erosion.", anchor: 7 },
        { n: 24, type: "mcq", q: "What must students bring themselves?", opts: ["Clipboards.", "Waterproof jackets.", "Measuring equipment."], a: 1, trap: "The school provides the clipboards and the measuring equipment. Students must bring their own waterproof jackets and boots.", anchor: 8 },
        { n: 25, type: "mcq", q: "How much does the trip cost per student?", opts: ["£8", "£10", "£12"], a: 0, trap: "Ten pounds was last year's price. This year the coach is cheaper, so the cost is eight pounds - and lunch is extra, not included.", anchor: 9 },
        { n: 26, type: "match", q: "Booking the coach", opts: ["the tutor", "the student", "the school secretary"], a: 0, trap: "The tutor books the coach himself because he has the company details.", anchor: 10 },
        { n: 27, type: "match", q: "Collecting the permission forms", opts: ["the tutor", "the student", "the school secretary"], a: 1, trap: "The student offers to collect the forms from the class - the secretary only sends the letter to parents.", anchor: 11 },
        { n: 28, type: "match", q: "Sending the letter to parents", opts: ["the tutor", "the student", "the school secretary"], a: 2, trap: "Trip letters are always handled by the school secretary, not by the tutor or the student.", anchor: 12 },
        { n: 29, type: "match", q: "Preparing the worksheets", opts: ["the tutor", "the student", "the school secretary"], a: 0, trap: "The student offers to help, but the tutor says he will prepare the worksheets himself because he wants to include new diagrams.", anchor: 13 },
        { n: 30, type: "match", q: "Bringing the first aid kit", opts: ["the tutor", "the student", "the school secretary"], a: 1, trap: "The student volunteers to bring the first aid kit and check the register on the day.", anchor: 14 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear a student talking to her tutor about a geography field trip. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "f2", text: "I wanted to talk about our geography field trip. Are we visiting the river valley or the coast this term?" },
        { t: "speech", sp: "m", text: "We decided on the coast in the end. The river valley trip was last year's, and the mountains were considered, but the journey is too long. The students voted for the coast this time." },
        { t: "speech", sp: "m", text: "The trip is on Thursday the 18th of May. We originally planned Friday the 12th, but the coach company was fully booked that day, and the 25th was too close to the exams." },
        { t: "speech", sp: "m", text: "The main task on the trip is to study coastal erosion. You will also notice things about tourism, but that data is for next term's project. We pass the lighthouse, though there is no time to go inside it." },
        { t: "speech", sp: "m", text: "You must bring a waterproof jacket and strong walking boots. The school will provide clipboards and all the measuring equipment." },
        { t: "speech", sp: "m", text: "The cost is eight pounds per student, which covers the coach. Last year it was ten pounds, but the coach is cheaper this year. Lunch is not included, so bring a packed lunch or money for the cafe." },
        { t: "speech", sp: "m", text: "Now let us divide the jobs. I will book the coach myself, because I have the company details." },
        { t: "speech", sp: "f2", text: "I can collect the permission forms from the class and give them to you by Friday." },
        { t: "speech", sp: "m", text: "Thank you. The school secretary will send the letter to parents - she always handles the trip letters." },
        { t: "speech", sp: "m", text: "I will also prepare the worksheets myself, as I want to include the new erosion diagrams." },
        { t: "speech", sp: "f2", text: "Then I will bring the first aid kit on the day, and I can check the register before we leave." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "The history of printing",
      groups: [
        { range: [31, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "The History of Printing - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "The earliest printed books were made in ______.", a: ["china"], trap: "The lecture begins by saying printing did NOT begin in Europe - the earliest printed books were made in China.", anchor: 4 },
        { n: 32, type: "text", label: "Bi Sheng's movable type was made of ______.", a: ["clay"], trap: "Wood was used for the carved blocks. Bi Sheng's movable letters were made of clay, which broke easily.", anchor: 5 },
        { n: 33, type: "text", label: "Gutenberg made his letters from ______.", a: ["metal"], trap: "Gutenberg is contrasted with Bi Sheng: clay in China, metal in Germany.", anchor: 6 },
        { n: 34, type: "text", label: "Gutenberg printed about ______ copies of his Bible.", a: ["180"], trap: "Some people say 200 copies, but the lecturer says the records show about 180.", anchor: 7 },
        { n: 35, type: "text", label: "The first English printing press was set up in London in ______.", a: ["1476"], trap: "The year 1440 belongs to Gutenberg in Germany. Caxton's London press came later, in 1476.", anchor: 8 },
        { n: 36, type: "text", label: "By 1500, there were printing workshops in more than ______ European cities.", a: ["250"], trap: "Fifty years earlier there were only a handful of workshops - by 1500 the number was more than 250 cities.", anchor: 9 },
        { n: 37, type: "text", label: "Before printing, a handwritten book could cost as much as a ______.", a: ["house"], trap: "The comparison is with a house, because a scribe might spend a whole year copying one book.", anchor: 10 },
        { n: 38, type: "text", label: "The first steam press could print ______ pages in an hour.", a: ["1100", "1,100"], trap: "A hand press managed only 200 pages an hour. The steam press reached 1,100 - do not mix up the two numbers.", anchor: 11 },
        { n: 39, type: "text", label: "Offset printing used ______ rollers to transfer the image onto paper.", a: ["rubber"], trap: "The rollers in offset printing were made of rubber - metal belongs to the earlier letterpress story.", anchor: 12 },
        { n: 40, type: "text", label: "The press was the first machine to mass-produce ______.", a: ["ideas"], trap: "The closing quotation says the press mass-produced ideas - not books, which is the obvious but wrong guess.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about the history of printing. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "Printing did not begin in Europe. The earliest printed books were made in China, using carved blocks of wood, many centuries before printing reached the West." },
        { t: "speech", sp: "m", text: "In the eleventh century, a Chinese craftsman named Bi Sheng invented movable type. His letters were made of clay, which broke rather easily." },
        { t: "speech", sp: "m", text: "In Europe, Johannes Gutenberg developed his famous press in Germany in about 1440. Unlike Bi Sheng, Gutenberg made his letters from metal." },
        { t: "speech", sp: "m", text: "Gutenberg's most famous book was a Bible. Some people say he printed 200 copies, but the records show it was about 180 copies." },
        { t: "speech", sp: "m", text: "Printing soon reached England. William Caxton set up the first English printing press in London in 1476." },
        { t: "speech", sp: "m", text: "The new presses spread quickly. By the year 1500, there were printing workshops in more than 250 cities across Europe. Fifty years earlier, there had been only a handful." },
        { t: "speech", sp: "m", text: "We should remember what books cost before printing. A single handwritten book could cost as much as a house, because a scribe might spend a whole year copying it." },
        { t: "speech", sp: "m", text: "In 1843, the steam-powered press was introduced, and newspapers became cheap. A hand press managed only 200 pages an hour, but the first steam press could print 1,100 pages an hour." },
        { t: "speech", sp: "m", text: "In the twentieth century, offset printing became the standard method for books and magazines. It used rubber rollers to transfer the image onto the paper." },
        { t: "speech", sp: "m", text: "Today, digital printing allows a single copy of a book to be printed on demand. But the great change came with the press itself. As one historian said, the printing press was the first machine that mass-produced ideas. Thank you." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

const LISTENING_IDP_6 = {
  id: "listening-idp-6",
  title: "Listening Test 6",
  sections: [
    {
      no: 1, range: [1, 10], title: "Booking a dentist appointment",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the appointment form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "BrightSmile Dental Practice - Appointment Form" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "The man wants an appointment for", opts: ["emergency treatment.", "a routine check-up.", "teeth whitening."], a: 1, trap: "He has no pain, so it is not an emergency, and although he mentions whitening, he says it can wait. He clearly asks for a routine check-up.", anchor: 4 },
        { n: 2, type: "mcq", q: "Which day does the man finally choose for his appointment?", opts: ["Monday", "Tuesday", "Wednesday"], a: 2, trap: "Tuesday is fully booked and Monday is difficult because he starts work early across town. He settles on Wednesday afternoon.", anchor: 8 },
        { n: 3, type: "mcq", q: "How long will the appointment usually last?", opts: ["15 minutes", "30 minutes", "45 minutes"], a: 1, trap: "Forty-five minutes is only needed if X-rays are taken, which is unusual. A standard first check-up takes about thirty minutes.", anchor: 9 },
        { n: 4, type: "mcq", q: "What must the man bring to the appointment?", opts: ["his medical card", "his old dental records", "his passport"], a: 0, trap: "He offers to bring his records and his passport, but the receptionist says neither is needed. The practice will request the records itself; he only needs his medical card.", anchor: 11 },
        { n: 5, type: "text", label: "Surname:", a: ["ellison"], trap: "The patient spells his surname out letter by letter: E-L-L-I-S-O-N.", anchor: 12 },
        { n: 6, type: "text", label: "Appointment time:", a: ["2.15", "2:15", "two fifteen"], trap: "The receptionist confirms the final time as two fifteen. The other times mentioned belong to different days and different dentists.", anchor: 13 },
        { n: 7, type: "text", label: "Dentist's name: Dr", a: ["khan"], trap: "Two dentists are mentioned during the call, but the confirmation at the end names Dr Khan as his dentist.", anchor: 13 },
        { n: 8, type: "text", label: "Treatment room number:", a: ["3", "three"], trap: "Room 5 is the hygienist's room. His check-up is in Room 3, so do not be caught by the first number you hear.", anchor: 14 },
        { n: 9, type: "text", label: "Cost of check-up (£):", a: ["28", "£28", "twenty-eight"], trap: "The hygienist costs forty pounds, but he is not booked with her. The check-up itself costs twenty-eight pounds.", anchor: 15 },
        { n: 10, type: "text", label: "Please arrive ______ minutes early.", a: ["10", "ten"], trap: "Five minutes is mentioned but rejected as not quite enough for a first visit. He is asked to arrive ten minutes early.", anchor: 16 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a man booking an appointment at a dental practice. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "m", text: "Good morning. I would like to book a routine check-up, please. I have just moved to the city, so I need to register with a new dentist." },
        { t: "speech", sp: "f", text: "Of course. Is it an emergency? Are you in any pain at the moment?" },
        { t: "speech", sp: "m", text: "No, nothing hurts at all. I did think about having my teeth whitened too, but that can wait - the check-up is what matters." },
        { t: "speech", sp: "f", text: "Let me see what we have. Tuesday is fully booked, I am afraid. Dr Khan has a space on Monday at nine, or on Wednesday at two fifteen." },
        { t: "speech", sp: "m", text: "Monday is difficult for me - I start work at eight thirty on the other side of town. Wednesday afternoon would suit me much better." },
        { t: "speech", sp: "f", text: "Wednesday it is, then. A first check-up usually takes about thirty minutes. If we need to take X-rays it may take forty-five minutes, but that is unusual." },
        { t: "speech", sp: "m", text: "Shall I bring my old dental records with me, or my passport for identification?" },
        { t: "speech", sp: "f", text: "Neither, thank you. We will request your records from your previous dentist ourselves. Just bring your medical card, please." },
        { t: "speech", sp: "m", text: "Certainly. My name is David Ellison - that is E-L-L-I-S-O-N." },
        { t: "speech", sp: "f", text: "Thank you, Mr Ellison. Let me confirm the details: Wednesday the twelfth of June at two fifteen, with Dr Khan." },
        { t: "speech", sp: "f", text: "Please come to reception on the ground floor. Your appointment is in Room 3 - Room 5 is the hygienist's room, so do not go there by mistake." },
        { t: "speech", sp: "f", text: "The check-up costs twenty-eight pounds. The hygienist would be forty pounds, but you are not booked with her today." },
        { t: "speech", sp: "f", text: "Finally, please arrive ten minutes early so you can complete your forms. Five minutes is not quite enough on a first visit." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about a nature reserve",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "Which place in the reserve is best for each of the following visitors? Choose the correct answer, A, B or C, next to Questions 16-20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "Marshfield Nature Reserve was opened in", opts: ["1988.", "1998.", "2008."], a: 1, trap: "The oldest tree was planted in 1988 and the new hide was built in 2008, but the reserve itself was created in 1998.", anchor: 4 },
        { n: 12, type: "mcq", q: "The reserve is closed", opts: ["on Mondays.", "in January.", "on public holidays."], a: 0, trap: "It stays open in January and on public holidays, unlike some reserves. The one day it closes is Monday.", anchor: 5 },
        { n: 13, type: "mcq", q: "Visitors can hire", opts: ["bicycles.", "binoculars.", "boats."], a: 1, trap: "Bicycles are not allowed on the paths and there are no boats on the lake. The only things for hire are binoculars.", anchor: 6 },
        { n: 14, type: "mcq", q: "The guided walks start at", opts: ["10 a.m.", "11 a.m.", "12 noon."], a: 1, trap: "The gates open at ten and lunch is served from twelve, but the guided walks themselves leave at eleven.", anchor: 7 },
        { n: 15, type: "mcq", q: "School groups must", opts: ["pay an entry fee.", "book at least two weeks ahead.", "bring their own lunch."], a: 1, trap: "Entry is free for school groups and the cafe can provide their lunch. The only requirement is booking at least two weeks ahead.", anchor: 8 },
        { n: 16, type: "match", q: "Visitors who want to learn about the animals before going out", opts: ["the visitor centre", "the lake", "the woodland"], a: 0, trap: "The films about local wildlife are shown in the visitor centre cinema, which is designed for learning before you explore.", anchor: 10 },
        { n: 17, type: "match", q: "Visitors who want to watch the sunset", opts: ["the visitor centre", "the lake", "the woodland"], a: 1, trap: "The benches for watching the sunset are beside the lake. The woodland is too shaded in the evening.", anchor: 11 },
        { n: 18, type: "match", q: "Children who want to search for insects", opts: ["the visitor centre", "the lake", "the woodland"], a: 2, trap: "Children search under logs for insects and beetles along the woodland path, not near the water.", anchor: 12 },
        { n: 19, type: "match", q: "Photographers who want pictures of birds at dawn", opts: ["the visitor centre", "the lake", "the woodland"], a: 1, trap: "The herons feed at the lake at dawn, so that is where the photographers go, not into the woodland.", anchor: 13 },
        { n: 20, type: "match", q: "Visitors who want to buy a gift before leaving", opts: ["the visitor centre", "the lake", "the woodland"], a: 0, trap: "The shop selling local honey and guidebooks is in the visitor centre. There are no shops at the lake or in the woodland.", anchor: 14 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about a nature reserve. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "f", text: "Welcome to Marshfield Nature Reserve. The reserve was created in 1998, although our oldest tree was planted back in 1988, and our newest bird hide was built in 2008." },
        { t: "speech", sp: "f", text: "We are open every day except Mondays. Unlike some reserves, we stay open throughout January, and we are open on public holidays as well." },
        { t: "speech", sp: "f", text: "At the visitor centre you can hire binoculars for two pounds a day. Please note that bicycles are not allowed on the paths, and there are no boats on the lake, because it is a protected area for birds." },
        { t: "speech", sp: "f", text: "The gates open at ten in the morning. Our guided walks leave the visitor centre at eleven each day, and the cafe serves lunch from twelve noon." },
        { t: "speech", sp: "f", text: "Entry is free for school groups, and our cafe can provide lunch for them. However, groups must book at least two weeks ahead, as we are very popular in the summer term." },
        { t: "speech", sp: "f", text: "Now let me tell you about the three main areas of the reserve, and what each one is best for." },
        { t: "speech", sp: "f", text: "First, the visitor centre has a small cinema showing films about local wildlife. It is ideal for visitors who want to learn about the animals before going out to look for them." },
        { t: "speech", sp: "f", text: "The lake is a peaceful place, and many visitors simply sit on the benches there in the evening to watch the sunset over the water." },
        { t: "speech", sp: "f", text: "Along the woodland path, children love searching under the old logs for insects and beetles. It is our most popular area for young naturalists." },
        { t: "speech", sp: "f", text: "Photographers come to the lake at dawn, when the herons are feeding in the shallow water. The early light there is wonderful." },
        { t: "speech", sp: "f", text: "Finally, before you leave, the visitor centre shop sells local honey and guidebooks. It is a good place to buy a gift to take home." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Planning a revision timetable",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who will do each of the following tasks? Choose the correct answer, A, B or C, next to Questions 26-30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "Their exams begin in", opts: ["two weeks.", "three weeks.", "four weeks."], a: 1, trap: "Two weeks is when they started revising last term, which was too late. This time the exams begin in three weeks.", anchor: 4 },
        { n: 22, type: "mcq", q: "Which subject will they revise first?", opts: ["biology", "maths", "history"], a: 2, trap: "Maths is Tom's weakest subject and biology is Priya's, but they start with history because it is the first exam, on the Monday.", anchor: 6 },
        { n: 23, type: "mcq", q: "How long will each revision session be?", opts: ["30 minutes", "45 minutes", "60 minutes"], a: 1, trap: "Tom suggests a full hour and thirty minutes is dismissed as too short for a past paper. They agree on forty-five minutes with a break.", anchor: 8 },
        { n: 24, type: "mcq", q: "What will they mainly use for their revision?", opts: ["textbooks", "past papers", "online videos"], a: 1, trap: "Videos are mentioned as useful for single topics and notes for a first read, but at this stage they agree past papers under timed conditions matter most.", anchor: 10 },
        { n: 25, type: "mcq", q: "What will they do at the end of each session?", opts: ["write a summary", "test each other", "watch a video"], a: 1, trap: "Priya suggests testing each other instead of writing summaries. Watching a video is not part of the end-of-session plan.", anchor: 11 },
        { n: 26, type: "match", q: "booking the library room", opts: ["Priya", "Tom", "both students"], a: 0, trap: "Priya offers to book the room herself because she passes the library every morning. Tom does not share this job.", anchor: 13 },
        { n: 27, type: "match", q: "printing the past papers", opts: ["Priya", "Tom", "both students"], a: 1, trap: "Tom will do the printing because his uncle's shop has a printer they can use free of charge.", anchor: 14 },
        { n: 28, type: "match", q: "making flashcards", opts: ["Priya", "Tom", "both students"], a: 2, trap: "This is a shared job: Priya makes the biology cards and Tom makes the maths ones, and then they swap them.", anchor: 15 },
        { n: 29, type: "match", q: "creating the shared timetable document", opts: ["Priya", "Tom", "both students"], a: 1, trap: "Although the timetable is shared, Tom alone will create the document and send it to Priya that evening.", anchor: 16 },
        { n: 30, type: "match", q: "asking the teacher for old notes", opts: ["Priya", "Tom", "both students"], a: 0, trap: "Priya takes this job at the end of the conversation. Tom is not involved in asking Mr Carter.", anchor: 17 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two students planning a revision timetable for their exams. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "f2", text: "Right, Tom, our exams start in three weeks, so we really need a proper revision timetable this time." },
        { t: "speech", sp: "m2", text: "Agreed. Last term we only started revising two weeks before the exams, and that was far too late." },
        { t: "speech", sp: "f2", text: "Maths is your weakest subject, Tom, and biology is mine. But let us start with history, actually - it is the first exam, on the Monday. Maths is on the Thursday and biology is last." },
        { t: "speech", sp: "m2", text: "Good idea. And we will revise in the library - the silent room on the top floor. The cafe is comfortable, but we always end up chatting there." },
        { t: "speech", sp: "f2", text: "How long should each session be? I can concentrate for an hour, but research says forty-five minutes with a break works better. Thirty minutes is too short to finish a past paper. Let us do forty-five." },
        { t: "speech", sp: "m2", text: "Fine. Should we just use our notes, then? There are some good videos online too." },
        { t: "speech", sp: "f2", text: "Videos are fine for one difficult topic, and notes are good for a first read. But at this stage, past papers under timed conditions are the most useful thing we can do." },
        { t: "speech", sp: "f2", text: "One more thing - instead of writing summaries at the end of each session, let us test each other. Reading alone is not enough." },
        { t: "speech", sp: "m2", text: "Agreed. And we will take Sundays off completely - rest matters too." },
        { t: "speech", sp: "f2", text: "Now, the jobs. I will book the library room for next week, since I pass it every morning on my way in." },
        { t: "speech", sp: "m2", text: "And I will print the past papers - my uncle's shop has a printer we can use free of charge." },
        { t: "speech", sp: "f2", text: "For the flashcards, we should both make them. I will make the biology ones and you make the maths ones, and then we swap." },
        { t: "speech", sp: "m2", text: "I will also create the shared timetable document and send it to you tonight." },
        { t: "speech", sp: "f2", text: "Finally, I will ask Mr Carter if we can borrow his history notes from last year." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "A lecture on whales",
      groups: [
        { range: [31, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "Whales - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "A blue whale can weigh up to ______ tonnes.", a: ["150"], trap: "Twenty-five is the number of elephants used in the comparison, not the weight. The whale itself weighs up to 150 tonnes.", anchor: 4 },
        { n: 32, type: "text", label: "Blue whales mainly eat tiny creatures called ______.", a: ["krill"], trap: "The lecture stresses the surprise: the largest animal eats almost nothing but krill, not fish.", anchor: 5 },
        { n: 33, type: "text", label: "The sperm whale belongs to the group of ______ whales.", a: ["toothed"], trap: "Baleen whales, like the blue whale, filter their food. The sperm whale is given as the example of a toothed whale.", anchor: 6 },
        { n: 34, type: "text", label: "Humpback whale songs can last up to ______ minutes.", a: ["30", "thirty"], trap: "The songs can be heard many kilometres away, but the length asked for here is up to thirty minutes.", anchor: 7 },
        { n: 35, type: "text", label: "Grey whales migrate to the warm lagoons of ______.", a: ["mexico"], trap: "The Arctic is where their feeding grounds are - where they travel FROM. The calves are born in the lagoons of Mexico.", anchor: 8 },
        { n: 36, type: "text", label: "Each whale can be identified by the pattern on its ______.", a: ["fluke"], trap: "The fingerprint is only a comparison. The actual body part photographed by scientists is the tail, called the fluke.", anchor: 9 },
        { n: 37, type: "text", label: "Hunting blue whales was finally banned in ______.", a: ["1966"], trap: "The twentieth century is the period when numbers fell, but the exact year of the ban is 1966.", anchor: 10 },
        { n: 38, type: "text", label: "The greatest modern threat to whales is ______ from ships.", a: ["noise"], trap: "Hunting is described as the old danger. The lecture says the greatest modern threat is noise from ships, which blocks communication.", anchor: 11 },
        { n: 39, type: "text", label: "Tiny plants in the sea produce much of the ______ we breathe.", a: ["oxygen"], trap: "Iron is what the whale waste provides for the plants. What the plants then produce for us is oxygen.", anchor: 12 },
        { n: 40, type: "text", label: "Whales store large amounts of ______ in their bodies.", a: ["carbon"], trap: "Climate change is the problem they help fight. The substance stored in their bodies is carbon.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about whales. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "The blue whale is the largest animal that has ever lived on Earth. An adult can weigh as much as 150 tonnes - roughly the same as twenty-five elephants." },
        { t: "speech", sp: "m", text: "Despite its enormous size, the blue whale feeds almost entirely on tiny creatures called krill. A single whale can eat four tonnes of krill in one day." },
        { t: "speech", sp: "m", text: "Whales are divided into two main groups. Baleen whales, like the blue whale, filter food from the water, while toothed whales, such as the sperm whale, hunt fish and squid." },
        { t: "speech", sp: "m", text: "The humpback whale is famous for its long, complex songs, which the males sing during the breeding season. These songs can last for up to thirty minutes, and they can be heard many kilometres away." },
        { t: "speech", sp: "m", text: "Many whales travel enormous distances each year. Grey whales migrate thousands of kilometres from their feeding grounds in the Arctic to the warm lagoons of Mexico, where the calves are born." },
        { t: "speech", sp: "m", text: "A whale's tail is called its fluke, and the pattern on each fluke is unique, like a human fingerprint. Scientists use photographs of flukes to identify individual whales." },
        { t: "speech", sp: "m", text: "In the twentieth century, commercial whaling reduced some whale populations by more than ninety per cent. The hunting of blue whales was finally banned in 1966." },
        { t: "speech", sp: "m", text: "Since the ban, numbers have slowly recovered, but whales still face dangers. The greatest modern threat is not hunting but noise from ships, which makes it hard for whales to communicate with each other." },
        { t: "speech", sp: "m", text: "Whales also help the oceans in a surprising way. Their waste provides iron for tiny plants in the water, and these plants produce a large share of the oxygen we breathe." },
        { t: "speech", sp: "m", text: "To conclude, protecting whales is not only about saving one species. Because they store huge amounts of carbon in their bodies, whales play an important part in fighting climate change." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

const LISTENING_IDP_7 = {
  id: "listening-idp-7",
  title: "Listening Test 7",
  sections: [
    {
      no: 1, range: [1, 10], title: "Opening a bank account",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "Northgate Bank - New Account Form" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "Daniel wants to open an account because", opts: ["he is a student.", "he has just started a new job.", "he is moving abroad."], a: 1, trap: "Daniel finished being a student two years ago and is not moving abroad. His new employer pays salaries into bank accounts, so the job is the real reason.", anchor: 5 },
        { n: 2, type: "mcq", q: "Which account does Daniel choose?", opts: ["the Basic account", "the Everyday account", "the Premium account"], a: 1, trap: "The Basic account has no debit card and the Premium account includes travel insurance he does not need. He chooses the Everyday account for the debit card.", anchor: 7 },
        { n: 3, type: "mcq", q: "What has Daniel forgotten to bring?", opts: ["his passport", "his driving licence", "a letter with his address"], a: 2, trap: "He has his passport and his driving licence with him. Only the address letter was left at home.", anchor: 9 },
        { n: 4, type: "mcq", q: "How will Daniel provide the address letter?", opts: ["He will bring it tomorrow.", "He will email a photo of it today.", "He will post it to the bank."], a: 1, trap: "Bringing it tomorrow and posting it are both mentioned, but he decides to email a photo this afternoon because it is faster.", anchor: 11 },
        { n: 5, type: "text", label: "Full name:", a: ["daniel reeves", "reeves"], trap: "The surname is spelled R-E-E-V-E-S in the recording, so Reeves is the correct spelling.", anchor: 13 },
        { n: 6, type: "text", label: "Date of birth:", a: ["14 march 1999", "14th march 1999", "14 march"], trap: "Daniel first says the fourth, then corrects himself - the fourteenth of March, 1999. Always listen for the correction.", anchor: 15 },
        { n: 7, type: "text", label: "Mobile number ends in:", a: ["472"], trap: "His old number ended in 319, but he changed it. The new number ends in 472.", anchor: 17 },
        { n: 8, type: "text", label: "First deposit (£):", a: ["50", "£50"], trap: "He has two hundred pounds in his wallet, but most of that is for rent. He pays in fifty pounds today.", anchor: 19 },
        { n: 9, type: "text", label: "Bank card arrives in ___ working days.", a: ["five", "5"], trap: "The PIN arrives after three days, but the card itself takes five working days. The two numbers are easy to swap.", anchor: 20 },
        { n: 10, type: "text", label: "Sort code:", a: ["40-22-17", "402217"], trap: "The long number 88342117 is his account number. The sort code is 40-22-17.", anchor: 22 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a man and a bank clerk about opening a bank account. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "f", text: "Good morning, welcome to Northgate Bank. How can I help you today?" },
        { t: "speech", sp: "m", text: "I would like to open an account, please. I have just started a new job, and my employer pays all salaries into bank accounts. I finished being a student two years ago, and I am not moving abroad." },
        { t: "speech", sp: "f", text: "We have three accounts. The Basic account is free, but it has no debit card. The Everyday account costs two pounds a month and includes a debit card. The Premium account costs ten pounds a month and includes travel insurance." },
        { t: "speech", sp: "m", text: "The Everyday one, please. I need a debit card, but I do not travel much, so the insurance is not worth ten pounds a month." },
        { t: "speech", sp: "f", text: "Fine. To open the account, I need your passport and a recent letter with your address on it." },
        { t: "speech", sp: "m", text: "I have my passport here, and my driving licence too, but I am afraid I left the address letter at home." },
        { t: "speech", sp: "f", text: "No problem. You can bring the letter tomorrow, or email us a photo of it today, or post it to us." },
        { t: "speech", sp: "m", text: "I will email a photo of it this afternoon. That is faster than coming back tomorrow, and posting it would take days." },
        { t: "speech", sp: "f", text: "Good. Now, some details for the form. Your full name, please?" },
        { t: "speech", sp: "m", text: "Daniel Reeves. That is R-E-E-V-E-S." },
        { t: "speech", sp: "f", text: "Thank you. And your date of birth?" },
        { t: "speech", sp: "m", text: "The fourth of - no, sorry, the fourteenth of March, nineteen ninety-nine." },
        { t: "speech", sp: "f", text: "And a mobile number we can contact you on?" },
        { t: "speech", sp: "m", text: "My old number ended in three one nine, but I changed it last month. The new one is oh seven seven double zero, nine zero zero, four seven two. So it ends in four seven two." },
        { t: "speech", sp: "f", text: "How much would you like to pay in today to open the account?" },
        { t: "speech", sp: "m", text: "I have two hundred pounds in my wallet, but most of that is for my rent. I will pay in fifty pounds today." },
        { t: "speech", sp: "f", text: "Your card and PIN will arrive by post, separately. The PIN usually arrives after three days, and the card itself takes five working days." },
        { t: "speech", sp: "m", text: "Five days for the card, three for the PIN. That is fine." },
        { t: "speech", sp: "f", text: "And here are your numbers. Your account number is eight eight three four two one one seven, and your sort code is forty twenty-two seventeen - written as 40-22-17." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about a food bank",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "What happens to each food item at the food bank? Choose A, B or C next to Questions 16 to 20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "The food bank first opened in", opts: ["2015.", "2018.", "2021."], a: 1, trap: "The idea began in 2015 and the bank moved to a bigger building in 2021, but it first opened its doors in 2018.", anchor: 4 },
        { n: 12, type: "mcq", q: "The food bank is open", opts: ["every day.", "on three days each week.", "at weekends only."], a: 1, trap: "It is open on Tuesdays, Thursdays and Saturdays - three days a week, not every day and not weekends only.", anchor: 5 },
        { n: 13, type: "mcq", q: "To use the food bank, people must", opts: ["be members.", "walk in and register.", "be referred by a doctor, school or council."], a: 2, trap: "There is no membership and people cannot simply walk in. A referral from a doctor, a school or the council is needed.", anchor: 6 },
        { n: 14, type: "mcq", q: "Most of the food bank's food comes from", opts: ["supermarkets.", "local farms.", "restaurants."], a: 0, trap: "Farms give vegetables in summer and restaurants help at Christmas, but supermarkets provide most of the food all year.", anchor: 7 },
        { n: 15, type: "mcq", q: "The food bank's biggest current need is", opts: ["more money.", "a bigger building.", "volunteers on Saturdays."], a: 2, trap: "Money and a bigger building are both mentioned as helpful, but the speaker says the biggest need is Saturday volunteers.", anchor: 8 },
        { n: 16, type: "match", q: "Fresh bread", opts: ["Given out on the same day", "Frozen and stored", "Sent to the community cafe"], a: 0, trap: "Bread arrives every morning and is given out the same day. It is never frozen - that is the meat.", anchor: 10 },
        { n: 17, type: "match", q: "Meat", opts: ["Given out on the same day", "Frozen and stored", "Sent to the community cafe"], a: 1, trap: "Meat is frozen and stored, sometimes for up to a month - unlike the bread, which goes out the same day.", anchor: 11 },
        { n: 18, type: "match", q: "Slightly soft vegetables", opts: ["Given out on the same day", "Frozen and stored", "Sent to the community cafe"], a: 2, trap: "Soft vegetables are not thrown away and not frozen. They go to the community cafe and are made into soup.", anchor: 12 },
        { n: 19, type: "match", q: "Milk close to its date", opts: ["Given out on the same day", "Frozen and stored", "Sent to the community cafe"], a: 1, trap: "Milk near its date is frozen and stored for later weeks - the same treatment as the meat, not the cafe.", anchor: 13 },
        { n: 20, type: "match", q: "Cakes and pastries", opts: ["Given out on the same day", "Frozen and stored", "Sent to the community cafe"], a: 0, trap: "Cakes and pastries are given out on the same day, at the afternoon session - like the bread, not frozen like the milk.", anchor: 14 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about a food bank in a local community. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "f", text: "Welcome, everyone. Our food bank began as an idea in 2015, we first opened our doors in 2018, and in 2021 we moved into this bigger building, where we are today." },
        { t: "speech", sp: "f", text: "We are open on three days each week - Tuesdays, Thursdays and Saturdays. We are not open every day, and not at weekends only, as some people think." },
        { t: "speech", sp: "f", text: "To use the food bank, you must be referred by a doctor, a school or the council. There is no membership system, and I am afraid people cannot simply walk in and register." },
        { t: "speech", sp: "f", text: "Where does our food come from? Local farms give us vegetables in the summer, and restaurants give cooked food at Christmas, but most of our food, all through the year, comes from supermarkets." },
        { t: "speech", sp: "f", text: "People often ask if we need more money, or a bigger building. Both would help, of course, but our biggest need at the moment is volunteers on Saturdays, when we are busiest." },
        { t: "speech", sp: "f", text: "Now let me explain what happens to the different foods when they arrive." },
        { t: "speech", sp: "f", text: "Fresh bread is collected every morning from two bakeries, and it is given out on the same day. It is never frozen." },
        { t: "speech", sp: "f", text: "Meat is different. Meat is frozen and stored, sometimes for up to a month, until a family needs it." },
        { t: "speech", sp: "f", text: "Vegetables that are slightly soft are never wasted. They are sent to the community cafe next door, where the cooks turn them into soup." },
        { t: "speech", sp: "f", text: "Milk that is close to its date is also frozen and stored, ready for later weeks." },
        { t: "speech", sp: "f", text: "And cakes and pastries from the supermarket are given out on the same day, at our afternoon session." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Discussing a school play",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who is responsible for each job? Choose A, B or C next to Questions 26 to 30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "This year's school play is", opts: ["Romeo and Juliet.", "Macbeth.", "A Midsummer Night's Dream."], a: 2, trap: "Romeo and Juliet was last year's play and Macbeth was the year before. This year it is A Midsummer Night's Dream.", anchor: 4 },
        { n: 22, type: "mcq", q: "Rehearsals take place", opts: ["at lunchtime.", "after school on Wednesdays.", "on Saturday mornings."], a: 1, trap: "Lunchtime is too short and nobody wants Saturday mornings. Rehearsals are after school on Wednesdays.", anchor: 5 },
        { n: 23, type: "mcq", q: "In the play, Priya is playing", opts: ["the director.", "the stage manager.", "Titania, the queen of the fairies."], a: 2, trap: "Priya directed last year and Tom is the stage manager this time. Priya is acting - she plays Titania.", anchor: 6 },
        { n: 24, type: "mcq", q: "The performance will be on", opts: ["12 June.", "19 June.", "26 June."], a: 1, trap: "The twelfth clashes with exams and the twenty-sixth is too late. They settle on the nineteenth of June.", anchor: 7 },
        { n: 25, type: "mcq", q: "Tickets for the play cost", opts: ["£5 for everyone.", "£3 for everyone.", "£3 for adults and free for students."], a: 2, trap: "Five pounds was the price of the school concert, not the play. Play tickets are three pounds for adults, and students are free.", anchor: 8 },
        { n: 26, type: "match", q: "Building the scenery", opts: ["Priya", "Tom", "Mrs Lane"], a: 1, trap: "Tom is building and painting the forest scenery himself. Priya only helped choose the colours.", anchor: 10 },
        { n: 27, type: "match", q: "Costumes", opts: ["Priya", "Tom", "Mrs Lane"], a: 0, trap: "Priya is in charge of costumes and has already measured everyone. Tom is too busy with the scenery.", anchor: 11 },
        { n: 28, type: "match", q: "Selling the tickets", opts: ["Priya", "Tom", "Mrs Lane"], a: 2, trap: "Neither student sells the tickets. Mrs Lane, the teacher, sells them at the school office, as usual.", anchor: 12 },
        { n: 29, type: "match", q: "The music", opts: ["Priya", "Tom", "Mrs Lane"], a: 0, trap: "The music is Priya's second job, because she plays the piano. Tom cannot play an instrument.", anchor: 13 },
        { n: 30, type: "match", q: "The lighting", opts: ["Priya", "Tom", "Mrs Lane"], a: 1, trap: "Tom's brother offered to help with the lights, but Tom himself is responsible for the lighting.", anchor: 14 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two students and their teacher discussing this year's school play. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "f2", text: "I am so excited about this year's play. Last year we did Romeo and Juliet, and the year before that it was Macbeth, but this year we are doing A Midsummer Night's Dream." },
        { t: "speech", sp: "m2", text: "It is a lot of work, though. Lunchtime rehearsals are too short, and nobody wants to come in on Saturday mornings, so rehearsals are after school on Wednesdays, as agreed." },
        { t: "speech", sp: "f2", text: "And my part is wonderful. I directed last year's play, and Tom, you are the stage manager this time, but this year I am acting - I am playing Titania, the queen of the fairies." },
        { t: "speech", sp: "m2", text: "We still need to fix the date. The hall is free on the twelfth of June, but that clashes with exams, and the twenty-sixth is too late, so we have settled on the nineteenth of June." },
        { t: "speech", sp: "f", text: "That is right, Tom. And to answer your question about tickets, Priya: they are three pounds for adults, and students get in free. Five pounds was the price for the school concert, not for this play." },
        { t: "speech", sp: "f2", text: "Good. Now, let us go through the jobs list, so everyone knows their task." },
        { t: "speech", sp: "m2", text: "First, the scenery. I am building the forest scenery and painting the trees myself. Priya helped me choose the colours, but the building is my job." },
        { t: "speech", sp: "f2", text: "And costumes are mine. I am in charge of all the costumes, and I have already measured everyone in the cast." },
        { t: "speech", sp: "f", text: "Tickets are my responsibility. I will sell the tickets at the school office, as usual." },
        { t: "speech", sp: "m2", text: "The music is also yours, Priya, because you play the piano for the fairy scenes. I cannot play an instrument at all." },
        { t: "speech", sp: "f", text: "Finally, the lighting. Tom, your brother kindly offered to help, but the lighting is your job, Tom - you are responsible for it on the night." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: Famous mountains",
      groups: [
        { range: [31, 40], type: "text", instr: "Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "Famous Mountains - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "Mount Everest stands on the border of Nepal and ______.", a: ["china"], trap: "India is close to Everest, but the mountain stands on the border between Nepal and China, not India.", anchor: 4 },
        { n: 32, type: "text", label: "Height of Everest (metres):", a: ["8849", "8,849"], trap: "Older books give 8,848 metres, but the newest measurement is 8,849 metres. The lecture stresses the updated figure.", anchor: 5 },
        { n: 33, type: "text", label: "Everest was first climbed in the year ______.", a: ["1953"], trap: "A serious attempt in 1952 failed just below the summit. The first successful climb was in 1953.", anchor: 6 },
        { n: 34, type: "text", label: "The world's second highest mountain is ______.", a: ["k2"], trap: "Kangchenjunga is the third highest. K2 is second, and it is described as more dangerous than Everest.", anchor: 7 },
        { n: 35, type: "text", label: "The highest mountain in the Alps is ______.", a: ["mont blanc"], trap: "The Matterhorn is the most famous shape in the Alps, but the highest mountain there is Mont Blanc.", anchor: 8 },
        { n: 36, type: "text", label: "Kilimanjaro is in ______.", a: ["tanzania"], trap: "Kilimanjaro stands very close to Kenya, and you can see it from Kenya, but the mountain itself is in Tanzania.", anchor: 9 },
        { n: 37, type: "text", label: "Kilimanjaro's height is about ______ metres.", a: ["5895", "5,895"], trap: "The lecture compares it with Mont Blanc at about 4,808 metres. Kilimanjaro's own figure is about 5,895 metres - do not swap them.", anchor: 10 },
        { n: 38, type: "text", label: "The highest mountain outside Asia is ______.", a: ["aconcagua"], trap: "Mount Denali is the highest in North America, but the highest mountain outside Asia is Aconcagua, in Argentina.", anchor: 11 },
        { n: 39, type: "text", label: "Mount Fuji is in ______.", a: ["japan"], trap: "The lecture mentions climbers from Korea and China visiting Fuji, but the mountain is in Japan.", anchor: 12 },
        { n: 40, type: "text", label: "Ben Nevis, Britain's highest mountain, is in ______.", a: ["scotland"], trap: "Snowdon is in Wales and Scafell Pike is in England. Ben Nevis, the highest of the three, is in Scotland.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about famous mountains around the world. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "Good morning. Today we look at famous mountains, starting with the highest of all, Mount Everest. Everest stands on the border between Nepal and China. India is not far away, but the mountain itself sits on that Nepal-China border." },
        { t: "speech", sp: "m", text: "How high is Everest? Older books will tell you eight thousand, eight hundred and forty-eight metres, but the newest measurement, agreed by both countries, is eight thousand, eight hundred and forty-nine metres." },
        { t: "speech", sp: "m", text: "Everest was first climbed in nineteen fifty-three, by Edmund Hillary and Tenzing Norgay. A serious attempt the year before, in nineteen fifty-two, had failed just below the summit." },
        { t: "speech", sp: "m", text: "The world's second highest mountain is K2. K2 is slightly lower than Everest, but climbers consider it far more dangerous. The third highest is Kangchenjunga." },
        { t: "speech", sp: "m", text: "Moving to Europe, the highest mountain in the Alps is Mont Blanc. The Matterhorn has the most famous shape in the Alps, but Mont Blanc is higher." },
        { t: "speech", sp: "m", text: "In Africa, the highest mountain is Kilimanjaro. Kilimanjaro is in Tanzania, very close to the border with Kenya - you can see it clearly from Kenya, but it stands on the Tanzanian side." },
        { t: "speech", sp: "m", text: "Kilimanjaro rises to about five thousand, eight hundred and ninety-five metres. Compare that with Mont Blanc, at about four thousand, eight hundred and eight metres." },
        { t: "speech", sp: "m", text: "The highest mountain outside Asia is Aconcagua, in Argentina, part of the Andes. Mount Denali is higher than any other mountain in North America, but Aconcagua beats it." },
        { t: "speech", sp: "m", text: "Mount Fuji is in Japan. Every summer it is climbed by thousands of people, including visitors from Korea and China, but of course the mountain itself is Japanese." },
        { t: "speech", sp: "m", text: "Finally, Britain's highest mountain is Ben Nevis, which stands in Scotland. Snowdon is in Wales and Scafell Pike is in England, but Ben Nevis is the highest of the three, and its weather can change in minutes." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

const LISTENING_P4 = {
  id: "listening-pers-4",
  title: "Personalized Listening 4",
  sections: [
    {
      no: 1, range: [1, 10], title: "Registering at a health clinic",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the registration form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "Riverside Health Clinic - New Patient Registration" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "Why has the man come to the clinic today?", opts: ["to register as a new patient", "to register his daughter", "to collect a prescription"], a: 0, trap: "His daughter and a prescription are both mentioned, but she is registered at a different clinic and he collects the prescription from his old surgery. He has come to register himself.", anchor: 4 },
        { n: 2, type: "mcq", q: "What must the man bring to register?", opts: ["his passport", "proof of address", "his medical card"], a: 1, trap: "The receptionist says a passport is not necessary and medical cards are no longer used. The one document needed is proof of address.", anchor: 5 },
        { n: 3, type: "mcq", q: "The first doctor's appointment available is on", opts: ["Tuesday.", "Thursday.", "Saturday."], a: 1, trap: "Tuesday is completely full and Saturday has only a nurse clinic. The first doctor's appointment is on Thursday.", anchor: 6 },
        { n: 4, type: "mcq", q: "Which doctor will the man see?", opts: ["Dr Brown", "Dr Patel", "Dr Ellis"], a: 1, trap: "Dr Brown is retiring and Dr Ellis only sees children. New adult patients are given to Dr Patel.", anchor: 7 },
        { n: 5, type: "text", label: "Surname:", a: ["kowalski"], trap: "The surname is spelled out letter by letter: K-O-W-A-L-S-K-I. Write exactly what you hear spelled.", anchor: 8 },
        { n: 6, type: "text", label: "Date of birth: ______ March 1986", a: ["14", "14th", "fourteenth"], trap: "He says 'the fourteenth of March'. The year 1986 is already printed on the form, so only the day is missing.", anchor: 9 },
        { n: 7, type: "text", label: "Address: 22 ______ Lane", a: ["mill"], trap: "Church Street is mentioned, but that was his old address. The new address is 22 Mill Lane.", anchor: 10 },
        { n: 8, type: "text", label: "First appointment time: ______ a.m.", a: ["9.40", "9:40"], trap: "He must arrive at nine thirty to complete the forms, but the appointment itself is at nine forty. The later time is the appointment time.", anchor: 11 },
        { n: 9, type: "text", label: "Bring a list of current ______.", a: ["medication", "medicine", "medicines"], trap: "The list she asks for is of the medication he takes now. Forms are mentioned in the same part of the conversation, but he completes those at the clinic.", anchor: 12 },
        { n: 10, type: "text", label: "The clinic opens at ______ on weekdays.", a: ["8", "8.00", "8:00", "eight"], trap: "The phone lines open earlier, at seven thirty, but the clinic itself opens at eight. The question asks about the clinic, not the phones.", anchor: 12 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a man and a receptionist at a health clinic. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "m", text: "Hello, I would like to register as a new patient here. My daughter is registered at a clinic near her school, and I still collect my repeat prescription from my old surgery, but I have just moved house, and this clinic is much closer now." },
        { t: "speech", sp: "f", text: "Of course, we can register you today. I need just one document from you. A passport is not necessary, and we do not use medical cards any more. Please bring proof of address, for example a bank letter with your name and new address on it." },
        { t: "speech", sp: "f", text: "Now, appointments for new patients. Tuesday is completely full, and on Saturday we only run a nurse clinic. The first doctor's appointment I can offer you is on Thursday morning." },
        { t: "speech", sp: "f", text: "You will be with Dr Patel. Dr Brown is retiring next month, so he is not taking new patients, and Dr Ellis only sees children." },
        { t: "speech", sp: "m", text: "That is fine. My surname is Kowalski. That is K-O-W-A-L-S-K-I." },
        { t: "speech", sp: "m", text: "My date of birth is the fourteenth of March, nineteen eighty-six." },
        { t: "speech", sp: "m", text: "My new address is 22 Mill Lane. We used to live on Church Street, but that was the old house." },
        { t: "speech", sp: "f", text: "Thank you. Your first appointment is at nine forty on Thursday. Please arrive at nine thirty, so you have time to complete the forms." },
        { t: "speech", sp: "f", text: "Also, please bring a list of any medication you take at the moment. And do note that the clinic opens at eight o'clock on weekdays, although the phone lines open earlier, at seven thirty." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about a new skate park",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "What is each area of the park mainly for? Choose A (for experienced skaters), B (for beginners and young children) or C (for watching other skaters) next to Questions 16-20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "The skate park was built", opts: ["on the site of an old factory.", "on an old car park.", "next to the sports centre."], a: 1, trap: "The old factory site is now flats, and the sports centre was only in the first plan. The park was actually built on an old car park.", anchor: 4 },
        { n: 12, type: "mcq", q: "The park stays open until", opts: ["9 p.m.", "10 p.m.", "11 p.m."], a: 1, trap: "Nine o'clock was the original plan, but the council agreed to extend it. With floodlights, the park now stays open until ten.", anchor: 5 },
        { n: 13, type: "mcq", q: "How much does it cost to skate at the park?", opts: ["nothing - it is free", "three pounds", "five pounds"], a: 0, trap: "Five pounds is the cost of hiring a board, and the cafe charges for food. Skating itself is completely free.", anchor: 6 },
        { n: 14, type: "mcq", q: "Children under ______ must be with an adult.", opts: ["ten", "twelve", "sixteen"], a: 1, trap: "Teenagers may come alone, so sixteen is wrong, and ten is never mentioned as the limit. The rule is under twelve.", anchor: 7 },
        { n: 15, type: "mcq", q: "The first skating competition will be held in", opts: ["June.", "July.", "August."], a: 2, trap: "The first posters said June, but they were wrong and have been reprinted. The competition will be in August.", anchor: 8 },
        { n: 16, type: "match", q: "The bowl", opts: ["for experienced skaters", "for beginners and young children", "for watching other skaters"], a: 0, trap: "The bowl has deep, curved walls and is described as the place where experienced skaters practise. Beginners are told to watch from the side.", anchor: 10 },
        { n: 17, type: "match", q: "The beginners' area", opts: ["for experienced skaters", "for beginners and young children", "for watching other skaters"], a: 1, trap: "This area has low, gentle ramps and was made for young children and anyone new to skating.", anchor: 11 },
        { n: 18, type: "match", q: "The viewing platform", opts: ["for experienced skaters", "for beginners and young children", "for watching other skaters"], a: 2, trap: "The platform is above the bowl and is called the best place to watch the action - nobody skates there.", anchor: 12 },
        { n: 19, type: "match", q: "The cafe terrace", opts: ["for experienced skaters", "for beginners and young children", "for watching other skaters"], a: 2, trap: "The terrace is for sitting and watching - it gives a clear view of the whole park. Food is sold there, but its purpose in the talk is watching.", anchor: 12 },
        { n: 20, type: "match", q: "The pump track", opts: ["for experienced skaters", "for beginners and young children", "for watching other skaters"], a: 1, trap: "The pump track is a loop of small bumps, described as perfect for beginners building confidence before the ramps.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about a new skate park in a town. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "f", text: "Welcome, everyone, to the opening of our new skate park. Many people think it stands where the old factory was, but that site is now flats. The park was built on an old car park, just behind the library - not next to the sports centre, as the first plan suggested." },
        { t: "speech", sp: "f", text: "The park opens at eight in the morning. The original plan was to close at nine in the evening, but the council agreed to extend this, and with our new floodlights skaters can now stay until ten at night." },
        { t: "speech", sp: "f", text: "And the best news: entry is completely free. The cafe charges for food and drinks, of course, and hiring a board costs five pounds, but skating itself costs nothing at all." },
        { t: "speech", sp: "f", text: "One safety rule: children under twelve must be with an adult at all times. Teenagers can come alone, and there is no upper age limit - our oldest regular skater is seventy-four." },
        { t: "speech", sp: "f", text: "Finally, our first skating competition. The first posters said June, but that was a mistake and they have been reprinted. The competition will be held in August, and we hope many of you will enter." },
        { t: "instruct", text: "Now let me describe the different areas of the park." },
        { t: "speech", sp: "f", text: "First, the bowl, with its deep, curved walls. This is where our experienced skaters practise. Beginners should watch them from the side before trying anything like it." },
        { t: "speech", sp: "f", text: "Next to the bowl is the beginners' area. It has low, gentle ramps, and it was made for young children and anyone who is new to skating." },
        { t: "speech", sp: "f", text: "Above the bowl is the viewing platform, the best place to watch all the action. The cafe terrace next to it also gives a clear view of the whole park, so parents often sit there." },
        { t: "speech", sp: "f", text: "And finally, the pump track - a loop of small bumps. It is perfect for beginners who want to build confidence before they try the ramps." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Discussing a robot competition",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who is responsible for each job? Choose A (Priya), B (Tom) or C (Sara) next to Questions 26-30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "In this year's competition, each robot must", opts: ["climb a ramp.", "carry a ball to a box.", "cross a pool of water."], a: 1, trap: "Climbing a ramp was last year's challenge and water is only a guess about next year. This year the robot must carry a ball across the course and drop it in a box.", anchor: 4 },
        { n: 22, type: "mcq", q: "The competition takes place on", opts: ["the 8th of November.", "the 15th of November.", "the 22nd of November."], a: 1, trap: "Three November dates are given: registration closes on the 8th and the practice session is on the 22nd. The competition itself is on the 15th.", anchor: 5 },
        { n: 23, type: "mcq", q: "What is the main problem with the team's robot?", opts: ["the wheels", "the battery", "the arm"], a: 1, trap: "The wheels grip well and the arm works perfectly. The problem is the battery, which runs out before the end of the course.", anchor: 6 },
        { n: 24, type: "mcq", q: "They decide to make the new arm out of", opts: ["wood.", "plastic.", "aluminium."], a: 2, trap: "Wood is cheap and plastic is light, but they agree with their teacher's suggestion: aluminium, because it is both strong and light.", anchor: 7 },
        { n: 25, type: "mcq", q: "During the competition, Tom will", opts: ["drive the robot.", "answer the judges' questions.", "film the team."], a: 1, trap: "Priya will drive the robot and Sara will film. Tom is given the talking job because he is better at explaining.", anchor: 8 },
        { n: 26, type: "match", q: "Designing the poster", opts: ["Priya", "Tom", "Sara"], a: 0, trap: "Priya says she will design the poster because art is her thing. Tom only offers to print things later, which is not mentioned as his job.", anchor: 11 },
        { n: 27, type: "match", q: "Buying new batteries", opts: ["Priya", "Tom", "Sara"], a: 1, trap: "Tom says he will buy the new batteries on his way home. Priya found the problem, but buying them is Tom's job.", anchor: 10 },
        { n: 28, type: "match", q: "Writing the team report", opts: ["Priya", "Tom", "Sara"], a: 1, trap: "Tom also takes the report, because he is the one who took the notes during their meetings.", anchor: 10 },
        { n: 29, type: "match", q: "Booking the school minibus", opts: ["Priya", "Tom", "Sara"], a: 2, trap: "Sara has offered to book the minibus through her mother, who works in the school office. Neither Priya nor Tom books it.", anchor: 11 },
        { n: 30, type: "match", q: "Testing the robot on Saturday", opts: ["Priya", "Tom", "Sara"], a: 0, trap: "Tom is away on Saturday and Sara has football, so Priya says the Saturday testing is her job.", anchor: 12 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two students, Priya and Tom, discussing a robot competition they are entering. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "f2", text: "So, this year's challenge is clear: our robot has to carry a ball across the course and drop it in a box. Last year the robots had to climb a ramp, and Tom, you think next year might involve water, but this year it is carrying." },
        { t: "speech", sp: "m2", text: "Right. And the dates: registration closes on the eighth of November, and we get a practice session on the twenty-second. But the competition itself is on the fifteenth, so we have less time than I thought." },
        { t: "speech", sp: "f2", text: "Then we must fix the robot quickly. The wheels grip well now, and the arm works perfectly. The real problem is the battery - it runs out before the end of the course." },
        { t: "speech", sp: "m2", text: "Agreed. For the new arm, we could use wood, which is cheap, or plastic, which is light. But Mr Carter suggested aluminium, and I think he is right - it is strong and light at the same time." },
        { t: "speech", sp: "f2", text: "Aluminium, then. On the day itself, I will drive the robot during the rounds. You are better at explaining, Tom, so you should answer the judges' questions. And Sara can film the team." },
        { t: "instruct", text: "Now they talk about who will do each job before the competition." },
        { t: "speech", sp: "m2", text: "Jobs, then. I will buy the new batteries on my way home today. And I will also write the team report, since I am the one who took the notes at all our meetings." },
        { t: "speech", sp: "f2", text: "Good. I will design the poster - art is my thing. And Sara has offered to book the school minibus through her mum, who works in the office." },
        { t: "speech", sp: "f2", text: "Testing on Saturday is me again, I am afraid. Tom, you are away this weekend, and Sara has football, so I will test the robot on my own." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: Forests",
      groups: [
        { range: [31, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "Forests - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "Forests cover about ______ percent of the Earth's land.", a: ["30", "thirty"], trap: "Forty percent is the figure for two centuries ago. Today the figure given is about thirty percent.", anchor: 4 },
        { n: 32, type: "text", label: "The largest forest in the world is the ______ forest.", a: ["boreal"], trap: "Many people name the Amazon, but the lecturer says the boreal forest is larger. The note asks for the largest, not the most famous.", anchor: 5 },
        { n: 33, type: "text", label: "Trees take in a gas called carbon ______.", a: ["dioxide"], trap: "The gas is carbon dioxide. Oxygen is the gas trees give out - the opposite direction, mentioned in the next part of the lecture.", anchor: 6 },
        { n: 34, type: "text", label: "A single large tree can produce enough ______ for four people for a day.", a: ["oxygen"], trap: "Oxygen is what the tree produces for four people. Carbon dioxide is what it takes in, so the two gases must not be swapped.", anchor: 7 },
        { n: 35, type: "text", label: "The oldest living tree is more than ______ years old.", a: ["5000", "5,000", "five thousand"], trap: "The pyramids are about four thousand five hundred years old, but the tree is older - more than five thousand years.", anchor: 8 },
        { n: 36, type: "text", label: "About ______ percent of all land species live in forests.", a: ["80", "eighty"], trap: "Eighty percent is the share of land species living in forests. Thirty percent, from earlier, was the share of land covered by forests - two different figures.", anchor: 9 },
        { n: 37, type: "text", label: "When trees are cut down, the soil is washed away by ______.", a: ["rain"], trap: "Rivers are mentioned in many forest stories, but here the soil is washed away by heavy rain once the roots are gone.", anchor: 10 },
        { n: 38, type: "text", label: "Planting new trees is called ______.", a: ["reforestation"], trap: "The lecturer gives the technical word: reforestation. 'Planting' alone is the everyday description, not the term in the note.", anchor: 11 },
        { n: 39, type: "text", label: "Bamboo is not a tree but a type of ______.", a: ["grass"], trap: "Bamboo looks like a tree and grows as fast as one, but the lecturer says it is actually a grass.", anchor: 12 },
        { n: 40, type: "text", label: "The lecturer calls forests the ______ of the Earth.", a: ["lungs"], trap: "The famous closing phrase is 'the lungs of the Earth'. Heart is a similar body word but it is not the one used.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about forests and why they matter. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "Good morning. Today I want to talk about forests. Forests today cover about thirty percent of the land surface of the Earth. Two centuries ago, the figure was nearer forty percent, so we have lost a great deal." },
        { t: "speech", sp: "m", text: "The largest forest on Earth is the boreal forest, the great northern forest that stretches across Russia and Canada. Many people name the Amazon first, but the boreal forest is in fact larger." },
        { t: "speech", sp: "m", text: "Forests matter to the air we breathe. Trees take in a gas called carbon dioxide, and they use it to grow. A healthy forest can store enormous amounts of it." },
        { t: "speech", sp: "m", text: "At the same time, trees give out oxygen. A single large tree can produce enough oxygen in one day for four people. In this way, forests clean the air in both directions." },
        { t: "speech", sp: "m", text: "Some individual trees are astonishingly old. The oldest known living tree, a pine in California, is more than five thousand years old - older even than the pyramids of Egypt, which are about four thousand five hundred years old." },
        { t: "speech", sp: "m", text: "Forests are also homes. About eighty percent of all the species that live on land live in forests - in the trees, under them, and in the forest soil." },
        { t: "speech", sp: "m", text: "When trees are cut down, the damage is fast. Without roots to hold the soil in place, the soil is washed away by heavy rain, and the land can become useless for farming." },
        { t: "speech", sp: "m", text: "There is hope, however. Planting new trees - a process known as reforestation - can bring damaged land back to life, and many countries now plant more trees than they cut." },
        { t: "speech", sp: "m", text: "A final surprise: the fastest-growing plant in the forest is bamboo, which can grow nearly a metre in a day. Yet bamboo is not a tree at all - it is a type of grass." },
        { t: "speech", sp: "m", text: "I will finish by repeating a famous phrase. Forests take in the gas we do not want and give out the gas we need. That is why we call them the lungs of the Earth. Thank you." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

const LISTENING_P5 = {
  id: "listening-pers-5",
  title: "Personalized Listening 5",
  sections: [
    {
      no: 1, range: [1, 10], title: "Booking a session at a photography studio",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the booking form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "Bright Lens Studio - Session Booking" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "Daniel wants to book the session mainly for", opts: ["a family portrait.", "wedding photographs.", "passport photos."], a: 0, trap: "The wedding was last year and the passports are already fine. His real purpose is a family portrait with the children.", anchor: 5 },
        { n: 2, type: "mcq", q: "The session will take place on", opts: ["Saturday morning.", "Saturday afternoon.", "Sunday morning."], a: 1, trap: "Saturday morning is fully booked and the studio is closed on Sundays. Saturday afternoon is the free slot.", anchor: 6 },
        { n: 3, type: "mcq", q: "The standard package includes", opts: ["ten printed photos.", "fifteen printed photos.", "twenty printed photos."], a: 1, trap: "Ten prints come with the basic package and twenty with the premium one. The standard package includes fifteen.", anchor: 7 },
        { n: 4, type: "mcq", q: "Daniel is asked to bring", opts: ["the children's birth certificates.", "a favourite toy for the children.", "payment in cash only."], a: 1, trap: "No documents are needed and cards are accepted as well as cash. The one thing he must bring is a favourite toy, to help the children smile.", anchor: 8 },
        { n: 5, type: "text", label: "Customer's surname:", a: ["okafor"], trap: "Okafor is spelled out letter by letter: O-K-A-F-O-R. Copy the spelling exactly.", anchor: 9 },
        { n: 6, type: "text", label: "Number of children in the portrait:", a: ["3", "three"], trap: "Five people will be in the portrait in total, but two of them are the parents. The number of children is three.", anchor: 10 },
        { n: 7, type: "text", label: "Session starts at ______ p.m.", a: ["2.30", "2:30"], trap: "He must arrive by two fifteen, which is only the arrival time. The session itself starts at two thirty.", anchor: 11 },
        { n: 8, type: "text", label: "Cost of the standard package (£):", a: ["85", "£85"], trap: "One hundred and twenty pounds is the premium package. Daniel chose the standard package at eighty-five pounds.", anchor: 12 },
        { n: 9, type: "text", label: "Photos will be ready in ______ days.", a: ["4", "four"], trap: "A week is the usual time mentioned first, but for the standard package the studio promises four days.", anchor: 13 },
        { n: 10, type: "text", label: "The studio will send the proofs by ______.", a: ["email"], trap: "Proofs are not sent by post. They go by email so the family can choose at home.", anchor: 14 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a customer and a receptionist at a photography studio. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "f", text: "Bright Lens Studio, good morning. How can I help you?" },
        { t: "speech", sp: "m", text: "Hello, I would like to book a session. We do not need wedding photographs - that was last year - and our passports are fine. We want a family portrait with our children." },
        { t: "speech", sp: "f", text: "Saturday morning is fully booked, I am afraid, and we are closed on Sundays. But Saturday afternoon is free, at two o'clock onwards." },
        { t: "speech", sp: "f", text: "For packages: the basic package gives you ten printed photos. The standard package, which most families choose, includes fifteen printed photos. Twenty prints come with the premium package." },
        { t: "speech", sp: "f", text: "You do not need any documents, such as birth certificates, and we take cards as well as cash. But please bring a favourite toy - it really helps small children smile for the camera." },
        { t: "speech", sp: "m", text: "Of course. My name is Daniel Okafor. That is O, K, A, F, O, R." },
        { t: "speech", sp: "m", text: "There will be five of us in the portrait in total - my wife and I, and our three children." },
        { t: "speech", sp: "f", text: "Please arrive by two fifteen, and the session itself starts at two thirty." },
        { t: "speech", sp: "f", text: "The standard package costs eighty-five pounds. The premium package is one hundred and twenty pounds, but you chose the standard one." },
        { t: "speech", sp: "f", text: "Prints are usually ready in a week, but for the standard package we promise four days." },
        { t: "speech", sp: "f", text: "We will send the proofs by email, not by post, so you can choose your favourites at home." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about the city tram system",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "Which line serves each place? Choose A (the Red line), B (the Blue line) or C (the Green line) next to Questions 16-20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "The modern electric tram network opened in", opts: ["1890.", "1920.", "1960."], a: 1, trap: "Trams of some kind appeared in 1890, but they were horse-drawn. The modern electric network opened in 1920; 1960 was an extension.", anchor: 4 },
        { n: 12, type: "mcq", q: "The network now has", opts: ["four lines.", "five lines.", "six lines."], a: 1, trap: "There were four lines until last year and a sixth is only planned. The network now has five lines.", anchor: 5 },
        { n: 13, type: "mcq", q: "A day ticket costs", opts: ["£2.20.", "£4.50.", "£15."], a: 1, trap: "Two pounds twenty is a single journey and fifteen pounds is a weekly pass. The day ticket is four pounds fifty.", anchor: 6 },
        { n: 14, type: "mcq", q: "On weekdays, tram services end at", opts: ["10 p.m.", "11 p.m.", "midnight."], a: 2, trap: "Eleven o'clock was the old timetable. Services now end at midnight on weekdays.", anchor: 7 },
        { n: 15, type: "mcq", q: "The speaker says the easiest way to pay is by", opts: ["cash to the driver.", "travel card or phone app.", "paper ticket."], a: 1, trap: "Drivers no longer take cash and paper tickets are being phased out. A travel card or the phone app is the easy way.", anchor: 8 },
        { n: 16, type: "match", q: "The airport", opts: ["the Red line", "the Blue line", "the Green line"], a: 0, trap: "The Red line runs from the airport through the city centre. The other lines are described later - do not guess from the first line you hear.", anchor: 10 },
        { n: 17, type: "match", q: "The beach", opts: ["the Red line", "the Blue line", "the Green line"], a: 1, trap: "The Blue line follows the river, past the harbour, and ends at the beach.", anchor: 11 },
        { n: 18, type: "match", q: "The hospital", opts: ["the Red line", "the Blue line", "the Green line"], a: 2, trap: "The Green line goes north to the hospital and the stadium. The Red line's famous stop is the university, not the hospital.", anchor: 12 },
        { n: 19, type: "match", q: "The university", opts: ["the Red line", "the Blue line", "the Green line"], a: 0, trap: "The speaker warns that students often take the Blue line by mistake. The university is the last stop on the Red line.", anchor: 13 },
        { n: 20, type: "match", q: "The football stadium", opts: ["the Red line", "the Blue line", "the Green line"], a: 2, trap: "Stadium crowds use the Green line on match days, with extra trams. The hospital on the same line is the distractor pairing.", anchor: 14 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about the tram system in a city. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "f", text: "Welcome to this talk on our city tram system. Horse-drawn trams first appeared here in 1890, but the modern electric network opened in 1920. A big extension was added in 1960." },
        { t: "speech", sp: "f", text: "Today the network has five lines. There were only four until last year, and a sixth line is planned for next year." },
        { t: "speech", sp: "f", text: "For prices: a single journey costs two pounds twenty. A day ticket costs four pounds fifty, which is much better value, and a weekly pass is fifteen pounds." },
        { t: "speech", sp: "f", text: "The first tram leaves at five thirty in the morning. And please note, services end at midnight on weekdays - not eleven o'clock, as the old timetable said." },
        { t: "speech", sp: "f", text: "Drivers do not take cash any more, and paper tickets are being phased out. The easiest way to pay is with a travel card or the phone app." },
        { t: "speech", sp: "f", text: "Now let me describe three of our lines and where they go." },
        { t: "speech", sp: "f", text: "The Red line runs from the airport through the city centre, and out to the university." },
        { t: "speech", sp: "f", text: "The Blue line follows the river. It stops at the harbour and continues all the way to the beach." },
        { t: "speech", sp: "f", text: "The Green line goes north, to the hospital and the football stadium." },
        { t: "speech", sp: "f", text: "If you want the university, remember it is the last stop on the Red line. Students often take the Blue line by mistake, so be careful." },
        { t: "speech", sp: "f", text: "And the stadium crowds use the Green line on match days, when we run extra trams in the evening." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Discussing a healthy eating campaign",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who suggested each idea? Choose A (Priya), B (Tom) or C (Mrs Lane) next to Questions 26-30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "The healthy eating campaign is aimed at", opts: ["primary school children.", "teenagers at their school.", "elderly people."], a: 1, trap: "The primary school has its own project and the elderly group was last term's topic. This campaign is for teenagers at their school.", anchor: 4 },
        { n: 22, type: "mcq", q: "The main message of the campaign is to", opts: ["eat less sugar.", "never eat snacks.", "cook every meal at home."], a: 0, trap: "They are not banning snacks completely, and cooking every meal at home is called impossible. The agreed message is: eat less sugar.", anchor: 5 },
        { n: 23, type: "mcq", q: "The campaign will launch", opts: ["next Monday.", "in two weeks.", "at the end of term."], a: 1, trap: "Next Monday is what the head teacher wants, but it is too soon, and the end of term is too late. They launch in two weeks.", anchor: 6 },
        { n: 24, type: "mcq", q: "They will collect students' opinions by", opts: ["a vote at a school assembly.", "an online survey.", "interviews in the canteen."], a: 1, trap: "Canteen interviews would take too long and an assembly vote is too public. An online survey is quick and anonymous.", anchor: 7 },
        { n: 25, type: "mcq", q: "Their biggest problem is", opts: ["a small budget.", "finding a designer.", "getting permission."], a: 0, trap: "Permission is already granted and a cousin will design the posters free of charge. The real problem is the small budget of forty pounds.", anchor: 8 },
        { n: 26, type: "match", q: "A fruit tasting stall in the canteen", opts: ["Priya", "Tom", "Mrs Lane"], a: 1, trap: "Tom says clearly that the fruit tasting stall was his idea. Priya's ideas come later in the conversation.", anchor: 9 },
        { n: 27, type: "match", q: "A poster competition for younger students", opts: ["Priya", "Tom", "Mrs Lane"], a: 0, trap: "The poster competition was Priya's idea. Do not confuse it with the posters her cousin will design - designing is not suggesting.", anchor: 10 },
        { n: 28, type: "match", q: "A cooking demonstration in the hall", opts: ["Priya", "Tom", "Mrs Lane"], a: 2, trap: "The cooking demonstration was Mrs Lane's suggestion - she offered to invite a chef. Neither student claims it.", anchor: 11 },
        { n: 29, type: "match", q: "Recipe cards to take home", opts: ["Priya", "Tom", "Mrs Lane"], a: 0, trap: "Tom tries to sound involved, but Priya corrects him: the recipe cards were her idea, not his.", anchor: 12 },
        { n: 30, type: "match", q: "A healthy breakfast morning", opts: ["Priya", "Tom", "Mrs Lane"], a: 2, trap: "The final idea, the healthy breakfast morning, came from Mrs Lane, like the cooking demonstration.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two students, Priya and Tom, planning a healthy eating campaign at their school. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "f2", text: "Our healthy eating campaign is for teenagers at our school. The primary school is doing its own project, and the elderly people's group was last term's topic, not this one." },
        { t: "speech", sp: "m2", text: "And we agreed the main message is simple: eat less sugar. We are not saying never eat snacks, and cooking every meal at home is impossible for most families." },
        { t: "speech", sp: "f2", text: "The head teacher wants to launch next Monday, but that is too soon. We launch in two weeks, on the first of May. The end of term would be far too late." },
        { t: "speech", sp: "m2", text: "For opinions: interviews in the canteen would take too long, and a vote at a school assembly is too public. An online survey is quick and anonymous." },
        { t: "speech", sp: "f2", text: "Permission is already granted, and my cousin will design the posters free of charge. Our real problem is the small budget - we have only forty pounds for everything." },
        { t: "speech", sp: "m2", text: "Now, the ideas list. The fruit tasting stall in the canteen was my idea - I suggested it last week." },
        { t: "speech", sp: "f2", text: "And the poster competition for younger students was my idea, Tom." },
        { t: "speech", sp: "m2", text: "The cooking demonstration in the hall was Mrs Lane's suggestion - she offered to invite a chef to lead it." },
        { t: "speech", sp: "f2", text: "And the recipe cards to take home - that was my idea too, Tom, not yours." },
        { t: "speech", sp: "m2", text: "Fair enough. The final idea, a healthy breakfast morning before school, came from Mrs Lane as well." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: The planets",
      groups: [
        { range: [31, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "The Planets - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "There are ______ planets in our solar system.", a: ["eight", "8"], trap: "Pluto was counted as the ninth planet until 2006, but it is now a dwarf planet. The number of true planets is eight.", anchor: 4 },
        { n: 32, type: "text", label: "The largest planet is ______.", a: ["jupiter"], trap: "Saturn is famous for its rings, but it is only the second largest. Jupiter is the largest planet.", anchor: 5 },
        { n: 33, type: "text", label: "The planet closest to the Sun is ______.", a: ["mercury"], trap: "Venus is the second planet and the hottest, but the closest to the Sun is Mercury.", anchor: 6 },
        { n: 34, type: "text", label: "Venus is very hot because of its thick ______.", a: ["atmosphere"], trap: "The thick atmosphere traps the heat. Mercury, the contrast case, has almost no atmosphere at all.", anchor: 7 },
        { n: 35, type: "text", label: "A day on Venus is longer than its ______.", a: ["year"], trap: "Venus spins so slowly that its day is longer than its year. It sounds impossible, but the lecture states it clearly.", anchor: 8 },
        { n: 36, type: "text", label: "Mars is called the ______ planet.", a: ["red"], trap: "Mars is the red planet, because of its rust-coloured dust. Colour words for other planets are not given - listen for this exact phrase.", anchor: 9 },
        { n: 37, type: "text", label: "The rings of Saturn are made mostly of ______.", a: ["ice"], trap: "The rings look solid and contain some rock, but they are made mostly of ice.", anchor: 10 },
        { n: 38, type: "text", label: "The Great Red Spot on Jupiter is a giant ______.", a: ["storm"], trap: "It is not a mountain or an ocean. The Great Red Spot is a giant storm, bigger than the Earth.", anchor: 11 },
        { n: 39, type: "text", label: "Neptune was found by using ______ before it was seen.", a: ["mathematics", "maths"], trap: "Neptune was calculated first and seen later. The tool used before any telescope was mathematics.", anchor: 12 },
        { n: 40, type: "text", label: "The lecturer calls the planets our solar ______.", a: ["family"], trap: "The closing line of the lecture: the eight planets are one family travelling around one star. Listen to the very end.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about the planets in our solar system. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "Good morning. There are eight planets in our solar system. Pluto was counted as the ninth planet until 2006, but it is now classed as a dwarf planet." },
        { t: "speech", sp: "m", text: "The largest planet is Jupiter. Saturn, famous for its rings, is the second largest of all." },
        { t: "speech", sp: "m", text: "The planet closest to the Sun is Mercury. Venus comes second - and yet Venus is the hottest planet of all." },
        { t: "speech", sp: "m", text: "Why is Venus hotter? Its thick atmosphere traps the heat, like a heavy blanket. Mercury, by contrast, has almost no atmosphere at all." },
        { t: "speech", sp: "m", text: "Here is a strange fact: Venus turns so slowly that a day on Venus is longer than its year. It travels around the Sun faster than it spins." },
        { t: "speech", sp: "m", text: "Mars is called the red planet, because of the rust-coloured dust that covers its surface." },
        { t: "speech", sp: "m", text: "Saturn's rings look solid from far away, but they are made mostly of ice - billions of frozen pieces, with some rock mixed in." },
        { t: "speech", sp: "m", text: "On Jupiter you can see the Great Red Spot. It is not a mountain, and it is not an ocean. It is a giant storm, bigger than the Earth itself." },
        { t: "speech", sp: "m", text: "Neptune was discovered in an unusual way. Scientists found it by using mathematics, calculating exactly where it must be, before any telescope ever saw it." },
        { t: "speech", sp: "m", text: "So the eight planets are one family, travelling together around a single star. I like to call them our solar family. Thank you." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

const LISTENING_13 = {
  id: "listening-13",
  title: "Listening Test 1",
  sections: [
    {
      no: 1, range: [1, 10], title: "Booking a coach tour",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the booking form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "Coach Tour Booking Form" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "Where does the woman decide to go on the tour?", opts: ["the coast", "the mountains", "the city"], a: 0, trap: "She first wanted the mountains, but her husband prefers the sea, so they settle on the coast. The city is only mentioned as a pick-up area.", anchor: 4 },
        { n: 2, type: "mcq", q: "How long does the coastal tour last?", opts: ["two days", "three days", "four days"], a: 1, trap: "The two-day trip is a different tour that only covers the city. The coastal tour runs for three days.", anchor: 5 },
        { n: 3, type: "mcq", q: "On which day will the couple travel?", opts: ["Friday", "Saturday", "Sunday"], a: 2, trap: "Tours leave on Fridays and Sundays, but this Friday is fully booked, so they travel on Sunday. Saturday is never a departure day.", anchor: 6 },
        { n: 4, type: "mcq", q: "What meals are included in the price?", opts: ["breakfast only", "breakfast and dinner", "all meals"], a: 1, trap: "Breakfast and dinner are both included at the hotel, but lunch is not, so it is not all meals.", anchor: 8 },
        { n: 5, type: "text", label: "Name:", a: ["margaret ellis", "ellis"], trap: "The surname is spelled out letter by letter: E-L-L-I-S. Do not write it as it first sounds.", anchor: 9 },
        { n: 6, type: "text", label: "Number of passengers:", a: ["2", "two"], trap: "Only the woman and her husband are travelling - two people. No other family members are coming.", anchor: 10 },
        { n: 7, type: "text", label: "Departure date: ______ May", a: ["18", "18th", "eighteenth"], trap: "The agent confirms Sunday the eighteenth of May. Other dates are not mentioned for this booking.", anchor: 11 },
        { n: 8, type: "text", label: "Pick-up point: outside the ______", a: ["library"], trap: "The pick-up is outside the library. The station stop closed last year, so the station is a distractor.", anchor: 12 },
        { n: 9, type: "text", label: "Total cost (GBP):", a: ["460", "£460", "four hundred and sixty"], trap: "The price before the discount was 520 pounds. After the discount, the total to pay is 460 pounds.", anchor: 13 },
        { n: 10, type: "text", label: "Seat preference: ______ seats", a: ["window"], trap: "She asks for window seats because her husband feels sick sitting in aisle seats. The aisle is mentioned but rejected.", anchor: 14 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a woman and a man at a travel company about booking a coach tour. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "f", text: "Hello, I would like to book a coach tour for next month. I was thinking of the mountains, but my husband prefers the sea, so we have decided on the coast instead." },
        { t: "speech", sp: "m", text: "A good choice. The coastal tour runs for three days. We also have a two-day trip, but that one only covers the city, so it is quite different." },
        { t: "speech", sp: "m", text: "Tours leave on Fridays and Sundays. I am afraid this Friday is fully booked, but there are still seats on the Sunday tour." },
        { t: "speech", sp: "f", text: "Sunday suits us fine, thank you. Can you tell me about the hotel and the meals?" },
        { t: "speech", sp: "m", text: "Of course. The hotel provides breakfast, and dinner is included in the price as well. Lunch is not included, so you would buy that yourselves." },
        { t: "speech", sp: "f", text: "That sounds fine. My name is Margaret Ellis. That is E-L-L-I-S." },
        { t: "speech", sp: "f", text: "There will be two of us travelling - myself and my husband. Nobody else is coming." },
        { t: "speech", sp: "m", text: "Let me confirm the details. So that is the Sunday tour, departing on the eighteenth of May." },
        { t: "speech", sp: "m", text: "The coach picks up outside the library in the town centre. Please do not wait at the station - the station stop closed last year." },
        { t: "speech", sp: "m", text: "Now, the price. Before the discount it was five hundred and twenty pounds, but with the discount, the total you pay is four hundred and sixty pounds for two people." },
        { t: "speech", sp: "f", text: "Could we have window seats, please? My husband gets sick if he sits in the aisle seats, so the window is much better for him." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about an aquarium",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "Where can visitors see each animal? Choose A (in the rock pool), B (in the ocean tank) or C (in the rainforest area) next to Questions 16 to 20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "When did the aquarium first open?", opts: ["in 1998", "in 2005", "in 2012"], a: 1, trap: "Planning began in 1998 and the building was rebuilt in 2012, but the aquarium first opened in 2005.", anchor: 4 },
        { n: 12, type: "mcq", q: "Which animals live in the ocean tank?", opts: ["sharks", "turtles", "dolphins"], a: 0, trap: "The ocean tank is home to three sharks. Many visitors expect dolphins, but the aquarium does not keep dolphins at all.", anchor: 5 },
        { n: 13, type: "mcq", q: "What time is the feeding show?", opts: ["11.00", "12.30", "14.00"], a: 1, trap: "The penguin talk is at eleven and the film starts at two. The feeding show is at half past twelve, which is 12.30.", anchor: 6 },
        { n: 14, type: "mcq", q: "What does the speaker say about tickets for young children?", opts: ["Children under five enter free.", "All children pay half price.", "Children pay the same as adults."], a: 0, trap: "Half price applies to older children. Children under five do not pay anything - they enter free.", anchor: 7 },
        { n: 15, type: "mcq", q: "What is new at the aquarium this year?", opts: ["a cafe", "an underwater tunnel", "a gift shop"], a: 1, trap: "The cafe and the gift shop have been there since the aquarium opened. The underwater tunnel is the new addition this year.", anchor: 8 },
        { n: 16, type: "match", q: "starfish", opts: ["in the rock pool", "in the ocean tank", "in the rainforest area"], a: 0, trap: "Children can touch starfish in the rock pool. They are not in the ocean tank.", anchor: 9 },
        { n: 17, type: "match", q: "crabs", opts: ["in the rock pool", "in the ocean tank", "in the rainforest area"], a: 0, trap: "Crabs live in the rock pool together with the starfish.", anchor: 9 },
        { n: 18, type: "match", q: "a giant turtle", opts: ["in the rock pool", "in the ocean tank", "in the rainforest area"], a: 1, trap: "The giant turtle swims in the ocean tank with the sharks - it is far too big for the rock pool.", anchor: 10 },
        { n: 19, type: "match", q: "frogs", opts: ["in the rock pool", "in the ocean tank", "in the rainforest area"], a: 2, trap: "Frogs are in the warm rainforest area, not near the water tanks.", anchor: 11 },
        { n: 20, type: "match", q: "small monkeys", opts: ["in the rock pool", "in the ocean tank", "in the rainforest area"], a: 2, trap: "The small monkeys live in the rainforest area, in the same part of the aquarium as the frogs.", anchor: 11 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk by a guide at an aquarium. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "f", text: "Welcome to the Ocean World Aquarium. Planning for the aquarium began back in nineteen ninety-eight, and we first opened our doors in two thousand and five. The building was rebuilt in twenty twelve, but the opening year was two thousand and five." },
        { t: "speech", sp: "f", text: "Our biggest attraction is the ocean tank, which is home to three sharks. People often ask about dolphins, but I should say clearly that we do not keep dolphins here." },
        { t: "speech", sp: "f", text: "Now, the daily programme. The penguin talk is at eleven o'clock, the feeding show is at half past twelve, and the film about the oceans starts at two." },
        { t: "speech", sp: "f", text: "A word about tickets. Older children pay half price, but children under five enter free, so bring the little ones at no cost." },
        { t: "speech", sp: "f", text: "This year we have something new. The cafe and the gift shop have been here since we opened, but this year we opened our underwater tunnel, where the fish swim above your head." },
        { t: "speech", sp: "f", text: "Let me tell you where to find the animals. In the rock pool, children can touch starfish, and crabs live there too, hiding under the stones." },
        { t: "speech", sp: "f", text: "The ocean tank holds our sharks, of course, and also a giant turtle, which is much loved by our visitors." },
        { t: "speech", sp: "f", text: "Finally, in the rainforest area, which is warm and green, you will find frogs and a family of small monkeys." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Discussing a group presentation on climate",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who is responsible for each task? Choose A (Priya), B (Tom) or C (both of them) next to Questions 26 to 30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "What will their presentation focus on?", opts: ["the causes of climate change", "the effects of climate change on farming", "solutions to climate change"], a: 1, trap: "Another group is already doing the causes, so they choose the effects on farming. Solutions are only mentioned as a possible future topic.", anchor: 4 },
        { n: 22, type: "mcq", q: "How long should the presentation be?", opts: ["10 minutes", "15 minutes", "20 minutes"], a: 1, trap: "They had planned twenty minutes, but the teacher said fifteen minutes maximum, so fifteen is the limit.", anchor: 5 },
        { n: 23, type: "mcq", q: "Who will prepare the slides?", opts: ["Priya", "Tom", "their teacher"], a: 1, trap: "Priya will do the research, and Tom said he would prepare the slides. The teacher only gives them advice.", anchor: 6 },
        { n: 24, type: "mcq", q: "When will they meet to practise?", opts: ["on Wednesday", "on Thursday", "on Friday"], a: 1, trap: "Wednesday is impossible because of a lab session, and the library closes early on Friday. They agree on Thursday afternoon.", anchor: 7 },
        { n: 25, type: "mcq", q: "What is their main source of information?", opts: ["a textbook", "a government website", "newspaper articles"], a: 1, trap: "The textbook is out of date and the newspaper articles are too general. Most of their data comes from the government climate website.", anchor: 8 },
        { n: 26, type: "match", q: "writing the introduction", opts: ["Priya", "Tom", "both of them"], a: 1, trap: "Tom says clearly that he will write the introduction himself.", anchor: 9 },
        { n: 27, type: "match", q: "preparing the charts and graphs", opts: ["Priya", "Tom", "both of them"], a: 0, trap: "Priya says she will prepare the charts and graphs on her own - Tom does not help with these.", anchor: 10 },
        { n: 28, type: "match", q: "writing the conclusion", opts: ["Priya", "Tom", "both of them"], a: 2, trap: "The conclusion is the one writing task they agreed to do together, unlike the introduction and the charts.", anchor: 11 },
        { n: 29, type: "match", q: "answering questions at the end", opts: ["Priya", "Tom", "both of them"], a: 1, trap: "Priya says Tom is better at speaking, so he will answer the questions at the end.", anchor: 12 },
        { n: 30, type: "match", q: "printing the handouts", opts: ["Priya", "Tom", "both of them"], a: 0, trap: "Priya will print the handouts because her flatmate has a printer. Tom only suggested the idea.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two students, Priya and Tom, discussing a group presentation about climate. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "f2", text: "Right, Tom, our presentation. We first thought about the causes of climate change, but the other group is doing that. Let us focus on the effects of climate change on farming instead." },
        { t: "speech", sp: "m2", text: "Agreed. One problem - we planned twenty minutes of material, but the teacher said fifteen minutes maximum. So fifteen minutes it is, and we must cut some parts." },
        { t: "speech", sp: "f2", text: "Fine. I will do the research this week, and you said you would prepare the slides, Tom. The teacher can check them later, but she will not make them." },
        { t: "speech", sp: "m2", text: "When shall we meet to practise? I cannot do Wednesday because of my lab session, and the library closes early on Friday. Thursday afternoon, then?" },
        { t: "speech", sp: "f2", text: "Thursday is good. About our information - the textbook is out of date, and newspaper articles are too general. Most of our data comes from the government climate website, which is much more reliable." },
        { t: "speech", sp: "m2", text: "Good. Now let us divide the work. I will write the introduction myself, so that part is mine." },
        { t: "speech", sp: "f2", text: "And I will prepare the charts and graphs on my own. I enjoy that kind of work." },
        { t: "speech", sp: "m2", text: "The conclusion is different, though. We agreed to write that together, did we not? It needs both of our ideas." },
        { t: "speech", sp: "f2", text: "Yes, together. And at the end of the presentation, you are better at speaking, Tom, so you will answer the questions from the class." },
        { t: "speech", sp: "m2", text: "All right. And Priya, you will print the handouts, because your flatmate has a printer at home." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: Antarctica",
      groups: [
        { range: [31, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "Antarctica - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "Antarctica is the ______ continent on Earth.", a: ["coldest"], trap: "The lecture calls it the coldest continent. Windy and dry are also true, but the note follows the first description given.", anchor: 4 },
        { n: 32, type: "text", label: "Ice covers about ______ per cent of the continent.", a: ["98", "ninety-eight"], trap: "About ninety-eight per cent is covered by ice - not the whole continent, so 100 is wrong.", anchor: 5 },
        { n: 33, type: "text", label: "In some places the ice is nearly ______ kilometres thick.", a: ["5", "five"], trap: "The ice is nearly five kilometres thick in some places. Do not confuse thickness with the size of the continent.", anchor: 6 },
        { n: 34, type: "text", label: "The only people who live there all year are ______.", a: ["scientists"], trap: "There are no permanent towns. The only people living there are scientists at research stations - tourists only visit.", anchor: 7 },
        { n: 35, type: "text", label: "Winter population: about ______ people.", a: ["1000", "one thousand", "1,000"], trap: "In summer there are several thousand people, but in winter the population falls to about one thousand.", anchor: 8 },
        { n: 36, type: "text", label: "The largest land animal is a tiny ______.", a: ["insect", "midge"], trap: "Penguins and seals live mostly in the sea. The largest animal that lives only on land is a tiny insect, a kind of midge.", anchor: 9 },
        { n: 37, type: "text", label: "The tallest penguin is the ______ penguin.", a: ["emperor"], trap: "Several penguin species are named, but the emperor penguin is the tallest one.", anchor: 10 },
        { n: 38, type: "text", label: "First person to reach the South Pole: Roald ______.", a: ["amundsen"], trap: "Amundsen reached the Pole first, in 1911. Scott is the famous name, but he arrived later.", anchor: 11 },
        { n: 39, type: "text", label: "Scott reached the South Pole in the year ______.", a: ["1912", "nineteen twelve"], trap: "Amundsen arrived in 1911; Scott reached the Pole about a month later, in 1912. The two years are easy to swap.", anchor: 12 },
        { n: 40, type: "text", label: "Most tourists visit Antarctica by ______.", a: ["ship", "boat"], trap: "There are almost no roads and visitors cannot drive there. Most tourists arrive by ship during the summer months.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about Antarctica. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "Good morning. Today we look at Antarctica, which is the coldest continent on Earth. It is also extremely windy and dry, but cold is its defining feature." },
        { t: "speech", sp: "m", text: "About ninety-eight per cent of the continent is covered by ice. Only a tiny part of the land can be seen at all." },
        { t: "speech", sp: "m", text: "This ice is not thin. In some places, the ice is nearly five kilometres thick, which is thicker than many mountains are tall." },
        { t: "speech", sp: "m", text: "There are no permanent towns in Antarctica. The only people who live there are scientists, working at research stations for months at a time." },
        { t: "speech", sp: "m", text: "In summer, several thousand people live and work there, but in winter the population falls to about one thousand people." },
        { t: "speech", sp: "m", text: "Wildlife is limited. Penguins and seals spend much of their lives in the sea, and the largest land animal is a tiny insect - a kind of midge, only a few millimetres long." },
        { t: "speech", sp: "m", text: "Of the penguins, the best known is perhaps the emperor penguin, which is also the tallest penguin species in the world." },
        { t: "speech", sp: "m", text: "Exploration came late to Antarctica. The first person to reach the South Pole was the Norwegian Roald Amundsen, in nineteen eleven." },
        { t: "speech", sp: "m", text: "The British explorer Scott arrived about a month later, reaching the Pole in nineteen twelve, with tragic results on the return journey." },
        { t: "speech", sp: "m", text: "Today, tourists visit Antarctica in growing numbers. Almost all of them travel by ship, mostly in the summer months from November to March." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

const LISTENING_14 = {
  id: "listening-14",
  title: "Listening Test 2",
  sections: [
    {
      no: 1, range: [1, 10], title: "Hiring a bicycle for a weekend",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the booking form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "Bicycle Hire - Booking Form" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "Tom wants to hire a bicycle because he wants", opts: ["to ride to work every day.", "to explore the coast path with friends.", "to train for a race."], a: 1, trap: "Tom walks to work, so he does not need a bicycle for that, and it is his friend Dave who is training for a race. His own reason is the coast path trip with friends.", anchor: 4 },
        { n: 2, type: "mcq", q: "Which type of bicycle does the assistant recommend?", opts: ["a mountain bike", "a road bike", "a hybrid bike"], a: 2, trap: "The mountain bike is heavier than he needs and the road bike is uncomfortable on rough ground. For the rough coast path, the assistant recommends a hybrid bike.", anchor: 5 },
        { n: 3, type: "mcq", q: "For how long will Tom hire the bicycle?", opts: ["one day", "two days", "three days"], a: 1, trap: "He first thought of Saturday only, but he wants Sunday as well, which makes two days. Three days is impossible because he is at work on Monday.", anchor: 6 },
        { n: 4, type: "mcq", q: "What is included free of charge with the hire?", opts: ["a helmet and a lock", "a map and a pump", "lights and a basket"], a: 0, trap: "The map costs two pounds and the lights cost an extra fee. Only the helmet and the lock are included free of charge.", anchor: 7 },
        { n: 5, type: "text", label: "Customer's surname:", a: ["barker"], trap: "People often write the name as Parker, but the customer corrects this and spells out Barker: B-A-R-K-E-R.", anchor: 8 },
        { n: 6, type: "text", label: "Hire charge for a hybrid bicycle, per day (£):", a: ["15", "£15"], trap: "Eighteen pounds is the charge for a mountain bike and twelve pounds is for a road bike. The hybrid costs fifteen pounds a day.", anchor: 9 },
        { n: 7, type: "text", label: "Deposit (£):", a: ["50", "£50"], trap: "The ten pounds mentioned is the optional insurance, not the deposit. The deposit is fifty pounds, returned when the bicycle comes back.", anchor: 10 },
        { n: 8, type: "text", label: "Collection time on Saturday:", a: ["9.30", "9:30"], trap: "The shop opens at nine, but Tom says he will come at nine thirty. Five thirty is the return time on Sunday, not the collection time.", anchor: 11 },
        { n: 9, type: "text", label: "Colour of the bicycle:", a: ["green"], trap: "The red bicycles are all hired out this weekend and the blue one is a child's size. The colour he is offered is green.", anchor: 12 },
        { n: 10, type: "text", label: "Number of bicycles hired:", a: ["two", "2"], trap: "At first he booked only one bicycle for himself, but he changes the booking to two because his friend Sarah needs one as well.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a customer and an assistant in a bicycle hire shop. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "m", text: "Hello. I would like to hire a bicycle for this weekend. Some friends and I are planning to explore the coast path together. I walk to work, so I do not need one for that, and it is my friend Dave who is training for a race, not me." },
        { t: "speech", sp: "f", text: "For the coast path I would recommend a hybrid bike. A mountain bike is heavier than you need, and a road bike is uncomfortable on rough ground." },
        { t: "speech", sp: "m", text: "A hybrid it is, then. At first I thought I would take it for Saturday only, but we want Sunday as well, so that is two days. Three days is impossible because I am at work on Monday." },
        { t: "speech", sp: "f", text: "The price includes a helmet and a lock, both free of charge. A map of the coast path costs two pounds, and lights are available for a small extra fee." },
        { t: "speech", sp: "m", text: "My name is Tom Barker. People often write Parker, but it is Barker - B, A, R, K, E, R." },
        { t: "speech", sp: "f", text: "The hire charge for a hybrid is fifteen pounds a day. Mountain bikes are eighteen pounds a day, and road bikes are twelve pounds a day." },
        { t: "speech", sp: "f", text: "We also ask for a deposit of fifty pounds, which you get back when you return the bicycle. The optional insurance is ten pounds, but most people do not take it." },
        { t: "speech", sp: "m", text: "I will collect it on Saturday morning. The shop opens at nine, I think, but I will come at nine thirty. And I must return it by five thirty on Sunday." },
        { t: "speech", sp: "f", text: "For colour, the red bicycles are all hired out this weekend, and the blue one is a child's size. I can offer you a green one." },
        { t: "speech", sp: "m", text: "In that case, can I change my booking to two bicycles? My friend Sarah needs one as well. At first I only booked one for myself." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about a music school",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "Which teacher teaches each instrument? Choose A (Mrs Lane), B (Mr Ortiz) or C (Miss Chen) next to Questions 16-20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "The music school was founded in", opts: ["1962.", "1974.", "1989."], a: 1, trap: "The building dates from 1962 and the school moved into it in 1989, but the school itself was founded in 1974, in another part of town.", anchor: 4 },
        { n: 12, type: "mcq", q: "How many regular students does the school have now?", opts: ["about 150", "about 300", "about 450"], a: 1, trap: "There were about 150 students ten years ago, and about 450 people visit the building each week including parents. The number of regular students now is about 300.", anchor: 5 },
        { n: 13, type: "mcq", q: "What is new at the school this year?", opts: ["a recording studio", "a concert hall", "a music library"], a: 0, trap: "The music library opened last year and the concert hall is only a hope for next year. The new thing this year is the recording studio.", anchor: 6 },
        { n: 14, type: "mcq", q: "Individual lessons for beginners cost", opts: ["£12 a lesson.", "£18 a lesson.", "£25 a lesson."], a: 1, trap: "Twelve pounds is the price of group lessons for young children and twenty-five pounds is for advanced students. Beginners pay eighteen pounds for an individual lesson.", anchor: 7 },
        { n: 15, type: "mcq", q: "The end-of-term concert is now held", opts: ["at the school.", "at the town hall.", "at the cathedral."], a: 1, trap: "The concert used to be at the school, but the school outgrew its hall. The cathedral hosts the separate Christmas concert, while the end-of-term concert is at the town hall.", anchor: 8 },
        { n: 16, type: "match", q: "the piano", opts: ["Mrs Lane", "Mr Ortiz", "Miss Chen"], a: 0, trap: "Mr Ortiz is seen playing the piano at concerts, which is misleading. Piano lessons are given by Mrs Lane, the head of keyboards.", anchor: 9 },
        { n: 17, type: "match", q: "the violin", opts: ["Mrs Lane", "Mr Ortiz", "Miss Chen"], a: 2, trap: "Mrs Lane leads the school orchestra, so people expect her to teach the violin, but violin lessons are with Miss Chen.", anchor: 10 },
        { n: 18, type: "match", q: "the guitar", opts: ["Mrs Lane", "Mr Ortiz", "Miss Chen"], a: 1, trap: "Miss Chen plays the guitar herself, but she does not teach it at the school. Guitar lessons are given by Mr Ortiz.", anchor: 11 },
        { n: 19, type: "match", q: "the drums", opts: ["Mrs Lane", "Mr Ortiz", "Miss Chen"], a: 1, trap: "There used to be a separate drum teacher, Mr Bell, but he has left. The drums are now also taught by Mr Ortiz.", anchor: 12 },
        { n: 20, type: "match", q: "the flute", opts: ["Mrs Lane", "Mr Ortiz", "Miss Chen"], a: 2, trap: "Mrs Lane learned the flute as a child, but at this school she teaches piano only. The flute is taught by Miss Chen.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about a music school. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "f", text: "Good morning, and welcome to the Hillcrest Music School. The school was founded in 1974, in another part of town, and we moved into this building, which dates from 1962, in 1989." },
        { t: "speech", sp: "f", text: "Ten years ago we had about 150 students. Today we have about 300 regular students. Around 450 people come through the building each week, but that number includes parents and visitors." },
        { t: "speech", sp: "f", text: "This year we are proud to open our new recording studio, where students can record their own pieces. Our music library opened last year, and we hope to build a small concert hall next year." },
        { t: "speech", sp: "f", text: "Lesson prices depend on the level. Group lessons for young children cost twelve pounds. Individual lessons for beginners are eighteen pounds, and advanced individual lessons are twenty-five pounds." },
        { t: "speech", sp: "f", text: "Our end-of-term concert used to be held here at the school, but we outgrew the hall, so it now takes place at the town hall. The cathedral hosts our Christmas concert, which is a different event." },
        { t: "speech", sp: "f", text: "Now let me introduce our teachers. You may have seen Mr Ortiz playing the piano at our concerts, but piano lessons are given by Mrs Lane, our head of keyboards." },
        { t: "speech", sp: "f", text: "Mrs Lane also leads the school orchestra, which makes people think she teaches the violin, but violin lessons are with Miss Chen." },
        { t: "speech", sp: "f", text: "Guitar lessons are given by Mr Ortiz. Miss Chen plays the guitar herself, but she does not teach it here." },
        { t: "speech", sp: "f", text: "The drums are also taught by Mr Ortiz. Until last year we had a separate drum teacher, Mr Bell, but he has now left." },
        { t: "speech", sp: "f", text: "Finally, the flute is taught by Miss Chen. Mrs Lane learned the flute as a child, but at this school she teaches piano only." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Discussing work experience",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "What is the main advantage of each workplace? Choose A (good pay), B (valuable training) or C (flexible hours) next to Questions 26-30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "James needs to do a work experience placement because", opts: ["it is a required part of his course.", "he needs the money for his rent.", "he wants to change to a different course."], a: 0, trap: "James already has a weekend job to help with his rent, and he is not planning to change his course. The placement is a required part of his business course.", anchor: 4 },
        { n: 22, type: "mcq", q: "The placement will last", opts: ["two weeks.", "four weeks.", "six weeks."], a: 1, trap: "Two weeks is only the university minimum and one company offered six weeks. The agreed length is four weeks.", anchor: 5 },
        { n: 23, type: "mcq", q: "The placement will start", opts: ["in June.", "in July.", "in August."], a: 1, trap: "His exams finish at the end of June, and August, which James suggested, is too late for the companies. The start is in early July.", anchor: 6 },
        { n: 24, type: "mcq", q: "What must James prepare before he starts?", opts: ["an updated CV", "a reference letter", "a list of questions"], a: 0, trap: "The reference letter will come from his personal tutor later, and the list of questions comes after the company is known. First he must prepare an updated CV.", anchor: 7 },
        { n: 25, type: "mcq", q: "The placement will be assessed by", opts: ["an exam at the university.", "a report from the student and a report from the employer.", "a presentation given by the student."], a: 1, trap: "There is no exam, and the presentation is optional and not part of the mark. Assessment is by the student's report and the employer's report.", anchor: 8 },
        { n: 26, type: "match", q: "the supermarket", opts: ["good pay", "valuable training", "flexible hours"], a: 2, trap: "The supermarket's pay is only basic and it offers little formal training. Its real advantage is flexible hours, because students choose their shifts.", anchor: 9 },
        { n: 27, type: "match", q: "the hotel", opts: ["good pay", "valuable training", "flexible hours"], a: 0, trap: "The hotel's hours are fixed and its training is minimal, so neither other label fits. It pays well, above the usual student rate.", anchor: 10 },
        { n: 28, type: "match", q: "the charity office", opts: ["good pay", "valuable training", "flexible hours"], a: 1, trap: "The charity office pays nothing at all, so good pay is impossible. Its advantage is valuable training in office software, with a named mentor.", anchor: 11 },
        { n: 29, type: "match", q: "the cafe", opts: ["good pay", "valuable training", "flexible hours"], a: 2, trap: "The cafe pays only an average wage and offers no real training. The owner, however, will arrange flexible hours around exam revision.", anchor: 12 },
        { n: 30, type: "match", q: "the sports centre", opts: ["good pay", "valuable training", "flexible hours"], a: 1, trap: "The sports centre's pay is modest and its shifts are fixed. Its advantage is valuable training through a proper training programme, with a certificate at the end.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear a student, James, talking to his tutor about a work experience placement. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "m", text: "I know the placement is a required part of my business course, so I have to complete one. I already have a weekend job to help with my rent, and I am not planning to change my course." },
        { t: "speech", sp: "f", text: "The university asks for a minimum of two weeks. One company offered six weeks, but we agreed that four weeks is the right length for you." },
        { t: "speech", sp: "f", text: "Your exams finish at the end of June. You suggested August, but that is too late for the companies, so the placement will start in early July." },
        { t: "speech", sp: "f", text: "Before you start, I need you to prepare an updated CV. Your reference letter will come from your personal tutor later, and you can make a list of questions when we know your company." },
        { t: "speech", sp: "f", text: "There is no exam for the placement. You will be assessed by a report that you write and a report from your employer. Some students also give a presentation, but that is optional and is not part of the mark." },
        { t: "speech", sp: "f", text: "Now, the possible workplaces. The supermarket near your home lets students choose their shifts, so it offers flexible hours around lectures. The pay, though, is basic, and there is little formal training." },
        { t: "speech", sp: "f", text: "The hotel offers good pay, above the usual student rate. However, its hours are fixed, and the training is minimal." },
        { t: "speech", sp: "f", text: "The charity office cannot pay you anything, I am afraid, but it offers valuable training in office software, and you would have a named mentor." },
        { t: "speech", sp: "f", text: "The cafe pays an average wage and offers no real training, but the owner is happy to arrange flexible hours around your exam revision." },
        { t: "speech", sp: "f", text: "Finally, the sports centre. The pay is modest and the shifts are fixed, but it offers valuable training through a proper training programme, and you would receive a certificate at the end." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: The history of medicine",
      groups: [
        { range: [31, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "The History of Medicine - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "Ancient Egyptian doctors used honey as a natural ______.", a: ["antiseptic"], trap: "Honey is the substance named in the note; the gap asks what it acted as. The lecture calls it a natural antiseptic that helped to prevent infection.", anchor: 4 },
        { n: 32, type: "text", label: "Hippocrates is known as the father of ______.", a: ["medicine"], trap: "Greek doctors were skilled in other areas too, but the title the lecture gives Hippocrates is father of medicine.", anchor: 5 },
        { n: 33, type: "text", label: "The first Roman hospitals were built for wounded ______.", a: ["soldiers"], trap: "Ordinary citizens were treated in Roman hospitals later, but the first ones were built for wounded soldiers returning from war.", anchor: 6 },
        { n: 34, type: "text", label: "In the Middle Ages, most hospitals were run by ______.", a: ["monks"], trap: "A few hospitals were founded by kings, which may mislead you. The lecture says most were run by monks in monasteries.", anchor: 7 },
        { n: 35, type: "text", label: "Leeuwenhoek's microscopes used a single ______.", a: ["lens"], trap: "Later microscopes used two lenses together. Leeuwenhoek's instruments are famous because they used a single lens of very high quality.", anchor: 8 },
        { n: 36, type: "text", label: "Semmelweis asked doctors to wash their hands in a solution of ______.", a: ["chlorine"], trap: "Doctors had previously used ordinary soap and water, with poor results. The solution that reduced deaths contained chlorine.", anchor: 9 },
        { n: 37, type: "text", label: "The first successful public operation using ether took place in ______.", a: ["1846"], trap: "Nitrous oxide was used by dentists in 1844 and chloroform followed in 1847. The ether operation was in 1846.", anchor: 10 },
        { n: 38, type: "text", label: "Alexander Fleming discovered penicillin in ______.", a: ["1928"], trap: "Penicillin was only produced in large amounts in the 1940s. Fleming's discovery itself was in 1928.", anchor: 11 },
        { n: 39, type: "text", label: "Watson described the structure of DNA together with ______.", a: ["crick", "francis crick"], trap: "Rosalind Franklin took the photographs their work depended on, but the pair who described the structure together were Watson and Crick.", anchor: 12 },
        { n: 40, type: "text", label: "In 1980, it was announced that ______ had been wiped out worldwide.", a: ["smallpox"], trap: "Polio has been greatly reduced but has not disappeared completely. The disease announced as wiped out in 1980 was smallpox.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about the history of medicine. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "Ancient Egyptian doctors were skilled surgeons. On wounds they often used honey, which acted as a natural antiseptic and helped to prevent infection." },
        { t: "speech", sp: "m", text: "In ancient Greece, Hippocrates is often called the father of medicine. He taught that illness had natural causes, not magical ones." },
        { t: "speech", sp: "m", text: "The Romans built some of the first hospitals. At first, these were mainly for wounded soldiers returning from war, although ordinary citizens were treated there later." },
        { t: "speech", sp: "m", text: "During the Middle Ages, a few hospitals in Europe were founded by kings, but most were run by monks, who cared for the sick in monasteries." },
        { t: "speech", sp: "m", text: "In the seventeenth century, the Dutch lens maker Antonie van Leeuwenhoek built microscopes with a single lens that could magnify up to 270 times. Later microscopes would use two lenses together." },
        { t: "speech", sp: "m", text: "In Vienna in 1847, Ignaz Semmelweis showed that deaths fell when doctors washed their hands in a chlorine solution. Before this, they had used ordinary soap and water, with poor results." },
        { t: "speech", sp: "m", text: "Anaesthesia changed surgery forever. The first successful public operation using ether took place in 1846 in Boston. A gas called nitrous oxide had been used by dentists in 1844, and chloroform followed in 1847." },
        { t: "speech", sp: "m", text: "In 1928, Alexander Fleming noticed that a mould had killed bacteria in his laboratory. This led to penicillin, although it was not produced in large amounts until the 1940s." },
        { t: "speech", sp: "m", text: "In 1953, James Watson and Francis Crick described the structure of DNA. Their work depended on photographs taken by Rosalind Franklin." },
        { t: "speech", sp: "m", text: "Finally, in 1980 the World Health Organization announced that smallpox had been completely wiped out. Polio has been greatly reduced, but it has not yet disappeared completely." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

const LISTENING_IDP_8 = {
  id: "listening-idp-8",
  title: "Listening Test 8",
  sections: [
    {
      no: 1,
      range: [1, 10],
      title: "Booking a room in a student hostel",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the booking form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "Riverside Student Hostel - Booking Form" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "Tom needs a room at the hostel because", opts: ["he is starting a college course.", "he is visiting friends.", "he has a job nearby."], a: 0, trap: "Visiting friends is mentioned, but that was last month. He also says he has no job yet - the real reason is the college course he starts in September.", anchor: 5 },
        { n: 2, type: "mcq", q: "Which room does Tom choose?", opts: ["a single room with its own bathroom", "a single room with a shared bathroom", "a double room"], a: 1, trap: "All three room types are described with prices. Tom rejects the en-suite room as too expensive and does not want to share a room itself, so he takes the single room with a shared bathroom.", anchor: 7 },
        { n: 3, type: "mcq", q: "How long will Tom stay at the hostel?", opts: ["four weeks", "twelve weeks", "one year"], a: 1, trap: "Four weeks and one year are the options the receptionist mentions for other students. Tom books one term, which is twelve weeks.", anchor: 9 },
        { n: 4, type: "mcq", q: "What is included in the price of the room?", opts: ["breakfast", "evening meals", "laundry"], a: 0, trap: "Evening meals and laundry are both mentioned, but both cost extra. Only breakfast is included in the price.", anchor: 10 },
        { n: 5, type: "text", label: "Name:", a: ["tom ellery", "ellery"], trap: "The name is spelled out letter by letter, E-L-L-E-R-Y, so listen for the spelling rather than guessing it.", anchor: 11 },
        { n: 6, type: "text", label: "Room number:", a: ["214"], trap: "Room 241 is also free, but it faces the road. Tom is given the quieter room 214.", anchor: 12 },
        { n: 7, type: "text", label: "Check-in date:", a: ["3 september", "3rd september", "september 3", "third of september"], trap: "The course starts on the tenth of September, but Tom arrives a week earlier, on the third.", anchor: 13 },
        { n: 8, type: "text", label: "Weekly rent:", a: ["95", "£95", "95 pounds"], trap: "The first monthly payment of 380 pounds is mentioned, but the weekly rent for his room is 95 pounds.", anchor: 14 },
        { n: 9, type: "text", label: "Deposit:", a: ["150", "£150", "150 pounds"], trap: "A replacement key card costs 10 pounds, but that is not the deposit. The deposit is 150 pounds, returned when he leaves.", anchor: 15 },
        { n: 10, type: "text", label: "Phone number:", a: ["07700 900 318", "07700900318"], trap: "The number is read out in groups: 07700, 900, 318. Write all eleven digits.", anchor: 16 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a student and a receptionist at a student hostel. First, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "f", text: "Good morning, Riverside Student Hostel. How can I help you?" },
        { t: "speech", sp: "m", text: "Hello. I am starting a course at the city college in September, so I need a room for the term. I visited friends here last month and I liked the place. I do not have a job in the area yet, so the price matters to me." },
        { t: "speech", sp: "f", text: "Of course. We have single rooms with their own bathroom at 120 pounds a week, single rooms with a shared bathroom at 95 pounds a week, and double rooms at 80 pounds per person." },
        { t: "speech", sp: "m", text: "The single room with its own bathroom is too expensive for me. I will take the single room with a shared bathroom, please. I do not mind sharing a bathroom, but I do not want to share a room itself." },
        { t: "speech", sp: "f", text: "That is fine. How long do you want to stay? Some students book for just four weeks, and others stay for the whole year." },
        { t: "speech", sp: "m", text: "Just one term, please. That is twelve weeks. A year would be too long, because my course finishes in December." },
        { t: "speech", sp: "f", text: "Good. The price includes breakfast every morning. Evening meals cost extra, I am afraid, and the laundry room is two pounds per load." },
        { t: "speech", sp: "m", text: "That sounds fine. My name is Tom Ellery. That is E-L-L-E-R-Y." },
        { t: "speech", sp: "f", text: "Thank you, Tom. You will be in room 214. Room 241 is also free, but it faces the road, so 214 is much quieter." },
        { t: "speech", sp: "m", text: "My course starts on the tenth of September, but I would like to check in a week earlier, on the third of September, so I can settle in." },
        { t: "speech", sp: "f", text: "So that is 95 pounds a week for the room. You pay monthly, so the first payment will be 380 pounds." },
        { t: "speech", sp: "f", text: "There is also a deposit of 150 pounds, which you get back when you leave. The key card is free, but a replacement costs 10 pounds, so keep it safe." },
        { t: "speech", sp: "m", text: "No problem. My phone number is 07700 900 318, if you need to contact me." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2,
      range: [11, 20],
      title: "A talk about a city marathon",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "Which place is best for each of the following? Write the correct letter, A, B or C, next to Questions 16 to 20.", formTitle: "A the start line   B the river bridge   C the finish area" }
      ],
      questions: [
        { n: 11, type: "mcq", q: "The city marathon first took place in", opts: ["1998.", "2005.", "2012."], a: 1, trap: "Many people think the marathon began in 1998, but that was the first half marathon. The full marathon started seven years later, in 2005.", anchor: 4 },
        { n: 12, type: "mcq", q: "How many runners are expected this year?", opts: ["8,000", "12,000", "15,000"], a: 1, trap: "Eight thousand ran last year, and fifteen thousand is the target for next year. This year the expected number is twelve thousand.", anchor: 5 },
        { n: 13, type: "mcq", q: "The race itself starts at", opts: ["7.30.", "8.00.", "9.15."], a: 2, trap: "Runners arrive at 7.30 and the warm-up begins at 8.00, but the race does not start until 9.15, when the roads are closed.", anchor: 6 },
        { n: 14, type: "mcq", q: "This year, the route passes", opts: ["the cathedral.", "the stadium.", "the airport."], a: 0, trap: "The route used to pass the stadium, but building work means it does not go there this year. It passes the old cathedral instead.", anchor: 7 },
        { n: 15, type: "mcq", q: "This year, money raised by the marathon will go to", opts: ["a children's hospital.", "an animal shelter.", "the city library."], a: 0, trap: "In earlier years the money supported the animal shelter. This year's chosen charity is the children's hospital.", anchor: 8 },
        { n: 16, type: "match", q: "watching the fastest runners at full speed", opts: ["the start line", "the river bridge", "the finish area"], a: 1, trap: "The fastest runners are best seen on the river bridge, where the long, straight road lets them reach full speed.", anchor: 10 },
        { n: 17, type: "match", q: "seeing runners collect their medals", opts: ["the start line", "the river bridge", "the finish area"], a: 2, trap: "Medals are given out where the race ends, in the finish area in the park - not at the start line.", anchor: 11 },
        { n: 18, type: "match", q: "watching the race begin", opts: ["the start line", "the river bridge", "the finish area"], a: 0, trap: "The beginning of the race can only be seen in one place: the start line in King Street.", anchor: 9 },
        { n: 19, type: "match", q: "listening to live bands", opts: ["the start line", "the river bridge", "the finish area"], a: 1, trap: "There is entertainment in several places, but the live bands play at the river bridge, not in the finish area.", anchor: 12 },
        { n: 20, type: "match", q: "activities for young children", opts: ["the start line", "the river bridge", "the finish area"], a: 2, trap: "The start line is crowded and noisy. The play zone and face painting for children are in the finish area.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about a city marathon. First, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "f", text: "Welcome, everyone, to this talk about the River City Marathon. The marathon began in 2005. People often think it started in 1998, but that was the year of our first half marathon - the full marathon came seven years later." },
        { t: "speech", sp: "f", text: "The event has grown quickly. Last year there were eight thousand runners, and this year we expect twelve thousand. The fifteen thousand figure you may have read about in the newspaper is our target for next year." },
        { t: "speech", sp: "f", text: "On the day itself, runners should arrive by seven thirty, and the group warm-up session begins at eight o'clock. However, the race itself does not start until nine fifteen, once all the roads are fully closed." },
        { t: "speech", sp: "f", text: "The route takes you through the market square and past the old cathedral. It does not go near the stadium this year, because of building work there, and of course the airport is far outside the city." },
        { t: "speech", sp: "f", text: "Finally, all the money raised this year goes to the children's hospital. In earlier years we supported the animal shelter, but the hospital is this year's chosen charity, and we hope to raise fifty thousand pounds." },
        { t: "speech", sp: "f", text: "Now, some advice for spectators. If you want to see the excitement of the race beginning, stand at the start line in King Street." },
        { t: "speech", sp: "f", text: "The river bridge is the best place to watch the fastest runners at full speed, because the road there is long and straight, with no corners to slow them down." },
        { t: "speech", sp: "f", text: "The finish area in the park is where runners collect their medals after the race, so it is the most emotional place to be at the end of the day." },
        { t: "speech", sp: "f", text: "There will also be live music at the river bridge, where local bands will play all morning to entertain the crowds." },
        { t: "speech", sp: "f", text: "And if you are bringing young children, the finish area has a play zone and face painting in the park, away from the busiest crowds." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3,
      range: [21, 30],
      title: "Two students planning a class party",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who will be responsible for each job? Write the correct letter, A, B or C, next to Questions 26 to 30.", formTitle: "A Aisha   B Ben   C Jake" }
      ],
      questions: [
        { n: 21, type: "mcq", q: "The class party is being held to celebrate", opts: ["the end of the exams.", "their teacher's birthday.", "winning a science competition."], a: 0, trap: "The teacher's birthday was last month, and the class did not win the science competition. The party celebrates the end of the exams.", anchor: 4 },
        { n: 22, type: "mcq", q: "Where will the party be held?", opts: ["in their classroom", "in the school hall", "in a cafe in town"], a: 0, trap: "The school hall is booked for a play rehearsal, and the cafe is too expensive. They will decorate and use their own classroom.", anchor: 5 },
        { n: 23, type: "mcq", q: "On which day will the party take place?", opts: ["Friday 12 June", "Friday 19 June", "Saturday 20 June"], a: 1, trap: "The 12th of June is too soon because the last exam is on the 15th, and the school is closed on Saturday. They choose Friday 19 June.", anchor: 6 },
        { n: 24, type: "mcq", q: "How much will each student pay for the party?", opts: ["£2", "£3", "£5"], a: 1, trap: "Five pounds is described as too much to ask, and two pounds would not cover the pizza. They agree on three pounds each.", anchor: 7 },
        { n: 25, type: "mcq", q: "What will provide the music at the party?", opts: ["a student DJ", "a live band", "the teacher's playlist"], a: 0, trap: "A live band costs too much, and nobody wants the teacher's playlist. Jake, a student, has offered to be the DJ.", anchor: 8 },
        { n: 26, type: "match", q: "buying the food", opts: ["Aisha", "Ben", "Jake"], a: 1, trap: "Ben will buy the food because he can use his father's car. Aisha is doing the decorations instead.", anchor: 9 },
        { n: 27, type: "match", q: "making the decorations", opts: ["Aisha", "Ben", "Jake"], a: 0, trap: "Decorations are Aisha's job, working with the art group - paper chains and posters are her speciality.", anchor: 10 },
        { n: 28, type: "match", q: "bringing the speakers", opts: ["Aisha", "Ben", "Jake"], a: 2, trap: "The speakers belong to Jake, the DJ, so he is bringing them himself.", anchor: 11 },
        { n: 29, type: "match", q: "taking photographs", opts: ["Aisha", "Ben", "Jake"], a: 0, trap: "Jake has the speakers and Ben has the car, but the camera belongs to Aisha, so photographs are her job.", anchor: 12 },
        { n: 30, type: "match", q: "cleaning up afterwards", opts: ["Aisha", "Ben", "Jake"], a: 1, trap: "Ben agrees to stay behind and clean up afterwards, as he puts it, as usual.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two students planning a party for their class. First, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "f2", text: "So, Ben, our class party. It is to celebrate the end of our exams. It is not for Mrs Carter's birthday - that was last month - and sadly we did not win the science competition, so it is definitely an end-of-exams party." },
        { t: "speech", sp: "m2", text: "Right. I asked about the school hall, but it is booked for a play rehearsal that evening. The cafe in town would be nice, but it is too expensive for us. So we will use our own classroom and decorate it." },
        { t: "speech", sp: "f2", text: "Agreed. Now the date. Friday the twelfth of June is too soon, because our last exam is on the fifteenth. Let us do Friday the nineteenth of June. Saturday is no good because the school is closed at weekends." },
        { t: "speech", sp: "m2", text: "Good. And money: if everyone pays three pounds, we will have enough for food and decorations. Five pounds is too much to ask people for, and two pounds would not even cover the pizza." },
        { t: "speech", sp: "f2", text: "For music, Jake has offered to be our DJ - he has proper speakers at home. A live band would be wonderful, but it costs far too much, and nobody wants to listen to the teacher's old playlist all evening." },
        { t: "speech", sp: "m2", text: "Jobs, then. I will buy the food from the supermarket on Thursday, because I can use my dad's car to carry it all." },
        { t: "speech", sp: "f2", text: "And I will make the decorations with the art group. Paper chains and posters are my speciality." },
        { t: "speech", sp: "m2", text: "Jake is bringing his speakers, of course, since he is the DJ. He says they are very loud, so we may have to keep the volume down." },
        { t: "speech", sp: "f2", text: "I will also take photographs during the party. My camera is much better than a phone camera, so the pictures should be good." },
        { t: "speech", sp: "m2", text: "And I suppose I will stay behind to clean up afterwards, as usual. Someone has to do it, and the classroom must be tidy for Monday morning." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4,
      range: [31, 40],
      title: "A lecture on dolphins",
      groups: [
        { range: [31, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "Dolphins - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "Dolphins are mammals, not ______.", a: ["fish"], trap: "Many people assume dolphins are fish because they live in water. The lecture corrects this at the start: they are mammals.", anchor: 4 },
        { n: 32, type: "text", label: "A dolphin breathes through a ______ on top of its head.", a: ["blowhole"], trap: "The lecture uses the special word blowhole for the opening on top of the head - not nose or mouth.", anchor: 5 },
        { n: 33, type: "text", label: "Dolphins use ______ to find food in dark water.", a: ["echolocation", "echo location"], trap: "The clicks and echoes are described, and the name of the system is echolocation. That single word is the answer.", anchor: 6 },
        { n: 34, type: "text", label: "A group of dolphins is called a ______.", a: ["pod"], trap: "A group of dolphins is a pod. Do not write school - that word is used for groups of fish.", anchor: 7 },
        { n: 35, type: "text", label: "The largest member of the dolphin family is the ______.", a: ["orca", "killer whale"], trap: "Although it is called a whale, the orca, or killer whale, is actually the largest dolphin.", anchor: 8 },
        { n: 36, type: "text", label: "Over short distances, a bottlenose dolphin can swim at ______ kilometres per hour.", a: ["35", "thirty-five", "thirty five"], trap: "The lecture says dolphins usually cruise much more slowly. Thirty-five kilometres per hour is the short-distance maximum.", anchor: 9 },
        { n: 37, type: "text", label: "Dolphins sleep with one half of their ______ awake.", a: ["brain"], trap: "One eye also stays open, but the note asks what half stays awake - it is half of the brain.", anchor: 10 },
        { n: 38, type: "text", label: "Each dolphin has its own special ______ sound, like a name.", a: ["whistle"], trap: "Clicks are used for echolocation. The personal, name-like sound is a whistle, different for each dolphin.", anchor: 11 },
        { n: 39, type: "text", label: "In the wild, a bottlenose dolphin can live for about ______ years.", a: ["40", "forty"], trap: "Life in captivity is described as often shorter. The figure for the wild is about forty years.", anchor: 12 },
        { n: 40, type: "text", label: "The biggest danger to dolphins today is ______ in the oceans.", a: ["plastic"], trap: "Pollution in general is mentioned by many people, but the lecture names one specific material: plastic, which dolphins swallow or become tangled in.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about dolphins. First, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "First, a common mistake: dolphins are mammals, not fish. Like us, they breathe air, they are warm-blooded, and they feed their babies with milk." },
        { t: "speech", sp: "m", text: "A dolphin breathes through a blowhole on top of its head. This opening closes tightly when the animal dives, and opens again when it returns to the surface." },
        { t: "speech", sp: "m", text: "To find food in dark or cloudy water, dolphins use echolocation. They make short clicking sounds and listen carefully to the echoes that come back from fish and other objects." },
        { t: "speech", sp: "m", text: "Dolphins are social animals and live in groups. A group of dolphins is called a pod, and a large pod may contain more than a hundred animals." },
        { t: "speech", sp: "m", text: "The largest member of the dolphin family is the orca, often called the killer whale. Despite that name, it is a dolphin, and it can grow to nine metres in length." },
        { t: "speech", sp: "m", text: "The bottlenose dolphin is a powerful swimmer. It usually cruises quite slowly, but over short distances it can reach thirty-five kilometres per hour." },
        { t: "speech", sp: "m", text: "Perhaps strangest of all, dolphins sleep with one half of their brain awake, so that they remember to come to the surface to breathe and can watch for danger." },
        { t: "speech", sp: "m", text: "Scientists have also discovered that each dolphin develops its own special whistle, which works rather like a name. Other dolphins copy that whistle when they want to call that particular individual." },
        { t: "speech", sp: "m", text: "In the wild, a bottlenose dolphin can live for about forty years, although life in captivity, in a pool, is often considerably shorter." },
        { t: "speech", sp: "m", text: "Finally, the biggest danger to dolphins today is plastic in the oceans, which they swallow by mistake or become tangled in. Protecting dolphins, in the end, means protecting their home." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

const LISTENING_IDP_9 = {
  id: "listening-idp-9",
  title: "Listening Test 9",
  sections: [
    {
      no: 1, range: [1, 10], title: "Booking a visit from a plumber",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the booking form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "FixRight Plumbing - Visit Booking" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "What is the man's problem?", opts: ["a leaking kitchen tap", "a blocked bathroom sink", "a broken boiler"], a: 0, trap: "The boiler and the bathroom sink are both mentioned, but both are fine - the actual problem is the leaking kitchen tap.", anchor: 4 },
        { n: 2, type: "mcq", q: "When will the plumber visit?", opts: ["this afternoon", "tomorrow morning", "next Monday"], a: 1, trap: "This afternoon is offered but the man is at work, and next Monday is too late. Tomorrow morning is the agreed time.", anchor: 5 },
        { n: 3, type: "mcq", q: "How did the man hear about the company?", opts: ["from a neighbour", "from a newspaper advertisement", "from a website"], a: 0, trap: "The newspaper advertisement and the website are both mentioned, but he called because his neighbour recommended the company.", anchor: 6 },
        { n: 4, type: "mcq", q: "How much is the call-out charge for this customer?", opts: ["£40", "£55", "£70"], a: 1, trap: "Seventy pounds is the standard charge and forty is the pensioner rate; as a new customer he pays fifty-five pounds.", anchor: 7 },
        { n: 5, type: "text", label: "Customer surname:", a: ["dalton"], trap: "Only one surname is given - Dalton, spelled out letter by letter so there is no confusion.", anchor: 8 },
        { n: 6, type: "text", label: "Address: 14 ______ Road", a: ["maple"], trap: "Oak Road is where his brother lives and where he used to live; his address now is Maple Road.", anchor: 9 },
        { n: 7, type: "text", label: "Plumber to arrive at ______ a.m.", a: ["9.30", "9:30"], trap: "Eight thirty is offered first but is too early because of the school run; nine thirty is the time he chooses.", anchor: 10 },
        { n: 8, type: "text", label: "Plumber should park on the ______.", a: ["drive", "driveway"], trap: "Parking on the street is refused because the road is very narrow - the plumber should use the drive.", anchor: 11 },
        { n: 9, type: "text", label: "Contact number ends in ______.", a: ["482"], trap: "The whole mobile number is read out, but the form only asks for the last three digits: 482.", anchor: 12 },
        { n: 10, type: "text", label: "Payment method: ______", a: ["card"], trap: "Cash is mentioned as a possibility, but he says he never carries cash - he will pay by card.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a man and a receptionist at a plumbing company. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "f", text: "FixRight Plumbing, good morning, how can I help? - Hello. My kitchen tap has been leaking for days, and I would like someone to look at it. - It is not the boiler, or a blocked sink, I hope? - No, the boiler is fine and the bathroom sink was repaired last month. It is just the tap." },
        { t: "speech", sp: "m", text: "We could send a plumber this afternoon. - I am at work all afternoon, and next Monday is too late, because the floor is getting wet. Could he come tomorrow morning? - Yes, tomorrow morning is free." },
        { t: "speech", sp: "f", text: "How did you hear about us - our advertisement in the newspaper? - I did see your website, actually, but it was my neighbour, Mrs Patel, who told me to call you. She said you fixed her pipes last winter." },
        { t: "speech", sp: "f", text: "The call-out charge is seventy pounds normally. Pensioners pay forty pounds, but as a new customer you get a discount, so for you it is fifty-five pounds." },
        { t: "speech", sp: "f", text: "Can I take your surname, please? - It is Dalton. D, A, L, T, O, N." },
        { t: "speech", sp: "m", text: "I live at number 14 Maple Road. My brother lives in Oak Road now - I moved from there to Maple Road last year." },
        { t: "speech", sp: "f", text: "The plumber can be with you at eight thirty, or a little later at nine thirty. - Eight thirty is too early, because I take the children to school at that time. Nine thirty is better, please." },
        { t: "speech", sp: "m", text: "One thing - please tell him not to park on the street, because it is very narrow. He can use the drive in front of the house." },
        { t: "speech", sp: "f", text: "And a contact number, please? - Yes, my mobile is 07700 900482." },
        { t: "speech", sp: "f", text: "And how would you like to pay - cash, or card? - Card, please. I never carry cash these days." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about a canal museum",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "Where can visitors do each activity? Choose A (the towpath), B (the warehouse) or C (the boat shed) next to Questions 16-20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "When did the canal museum open?", opts: ["1978", "1988", "1998"], a: 1, trap: "The shop opened in 1998 and the building is much older, which makes 1978 tempting, but the museum itself opened in 1988.", anchor: 4 },
        { n: 12, type: "mcq", q: "The museum is located beside", opts: ["the railway station", "the old lock", "the market square"], a: 1, trap: "The railway station is a short walk away and the market square is across town; the museum stands beside the old lock.", anchor: 5 },
        { n: 13, type: "mcq", q: "How often do the boat trips leave?", opts: ["every hour", "every two hours", "three times a day"], a: 1, trap: "Three times a day was the winter timetable and every hour is only the driver's wish - trips now leave every two hours.", anchor: 6 },
        { n: 14, type: "mcq", q: "What do children under sixteen pay?", opts: ["nothing - entry is free", "half the adult price", "the same as adults"], a: 0, trap: "Half price is what many other museums charge; here children under sixteen pay nothing at all.", anchor: 7 },
        { n: 15, type: "mcq", q: "The newest exhibition is about", opts: ["canal paintings", "the lives of boat families", "steam engines"], a: 1, trap: "The paintings are the famous old collection and the steam engines arrive next year; the newest exhibition is about boat families.", anchor: 8 },
        { n: 16, type: "match", q: "Watch a film about canals", opts: ["the towpath", "the warehouse", "the boat shed"], a: 1, trap: "The film is shown inside the warehouse, not in the boat shed where the boats are kept.", anchor: 9 },
        { n: 17, type: "match", q: "Feed the ducks", opts: ["the towpath", "the warehouse", "the boat shed"], a: 0, trap: "The ducks are fed outside, along the towpath by the water, not inside any building.", anchor: 10 },
        { n: 18, type: "match", q: "Try on old boat workers' clothes", opts: ["the towpath", "the warehouse", "the boat shed"], a: 1, trap: "The clothes are in the warehouse, the same building as the film - not in the boat shed.", anchor: 9 },
        { n: 19, type: "match", q: "See boats being repaired", opts: ["the towpath", "the warehouse", "the boat shed"], a: 2, trap: "Repairs happen in the boat shed; the warehouse is for the film and the costumes.", anchor: 10 },
        { n: 20, type: "match", q: "Have a picnic", opts: ["the towpath", "the warehouse", "the boat shed"], a: 0, trap: "Picnics are on the grass beside the towpath, not in the boat shed.", anchor: 10 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about a canal museum. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "m", text: "Welcome to the Canal Museum. People often think the museum opened in 1978, because the building is much older, and our museum shop only opened in 1998. But the museum itself first welcomed visitors in 1988." },
        { t: "speech", sp: "m", text: "You will find us beside the old lock, at the end of Mill Lane. The railway station is a ten-minute walk away, and the market square is on the other side of town." },
        { t: "speech", sp: "m", text: "Our boat trips are very popular. In winter they ran only three times a day, and our driver would love to run them every hour, but for most of the year they leave every two hours." },
        { t: "speech", sp: "m", text: "Admission is six pounds for adults. Many museums charge children half price, and some charge them the full price, but here everyone under sixteen gets in free." },
        { t: "speech", sp: "m", text: "Our paintings of canal scenes are famous, and next year a collection of steam engines is arriving. But our newest exhibition, which opened last month, is about the lives of the boat families who once lived and worked on the canals." },
        { t: "speech", sp: "m", text: "Inside the warehouse, visitors can watch a short film about the history of the canals, and children can try on the clothes that boat workers wore a hundred years ago." },
        { t: "speech", sp: "m", text: "Outside, along the towpath, you can feed the ducks and enjoy a picnic on the grass. And do visit the boat shed, where our craftsmen repair the old boats in front of you." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Discussing a gap year",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who does each of these things? Choose A (Priya), B (Tom) or C (their teacher) next to Questions 26-30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "What has Priya decided to do in her gap year?", opts: ["work in her uncle's cafe", "travel and do volunteering", "study a language at home"], a: 1, trap: "Working in the cafe and studying a language at home are both mentioned and rejected; she chooses travelling and volunteering.", anchor: 4 },
        { n: 22, type: "mcq", q: "Which country will Priya visit first?", opts: ["Thailand", "Vietnam", "India"], a: 2, trap: "Thailand is suggested by Tom and Vietnam is where she finishes; she starts in India.", anchor: 5 },
        { n: 23, type: "mcq", q: "How long will Priya be away?", opts: ["six months", "nine months", "one year"], a: 1, trap: "A full year is impossible because her course starts next September, and six months felt too short - nine months is her plan.", anchor: 6 },
        { n: 24, type: "mcq", q: "How will Priya pay for her trip?", opts: ["her parents will pay for everything", "with savings from her part-time job", "with a scholarship"], a: 1, trap: "Her parents offered to pay and there is no scholarship; she will use savings from her part-time job at the library.", anchor: 7 },
        { n: 25, type: "mcq", q: "What is Tom's biggest worry about taking a gap year?", opts: ["missing his family", "losing his university place", "the cost of travelling"], a: 1, trap: "Missing his family and the cost are both worries, but his biggest fear is losing his university place while he is away.", anchor: 8 },
        { n: 26, type: "match", q: "Advises booking flights early", opts: ["Priya", "Tom", "their teacher"], a: 2, trap: "Booking flights early is the teacher's advice, even though Priya is the one repeating it to Tom.", anchor: 9 },
        { n: 27, type: "match", q: "Wants to learn to cook local food", opts: ["Priya", "Tom", "their teacher"], a: 0, trap: "Cooking local food is Priya's own plan for her trip - nobody advises her to do it.", anchor: 10 },
        { n: 28, type: "match", q: "Plans to keep a travel blog", opts: ["Priya", "Tom", "their teacher"], a: 1, trap: "The blog is Tom's plan for his own gap year, not Priya's.", anchor: 11 },
        { n: 29, type: "match", q: "Advises taking a first-aid course", opts: ["Priya", "Tom", "their teacher"], a: 2, trap: "The first-aid course is the teacher's second piece of advice, given in the same breath as the flights tip.", anchor: 9 },
        { n: 30, type: "match", q: "Hopes to improve his Spanish", opts: ["Priya", "Tom", "their teacher"], a: 1, trap: "Improving Spanish is Tom's hope for his time in South America; Priya is travelling in Asia.", anchor: 11 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two students, Priya and Tom, discussing gap years. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "f2", text: "I have finally decided about my gap year, Tom. I could stay at home and study a language, and my uncle keeps offering me work in his cafe. But what I really want is to travel and do some volunteering." },
        { t: "speech", sp: "m2", text: "Great! Will you start in Thailand, like most people? - Thailand is tempting, and I will finish in Vietnam, but I am starting in India - I have a place helping at a school there." },
        { t: "speech", sp: "f2", text: "I will be away for nine months. - Not the full year? - My course starts next September, so a year is impossible. And six months felt too short to do everything I want to do." },
        { t: "speech", sp: "m2", text: "But how will you pay for it all? A scholarship? - There is no scholarship for this. My parents offered to pay, but I want to use the money I saved from my part-time job at the library." },
        { t: "speech", sp: "m2", text: "I would take a gap year too, but I am worried. I would miss my family, and travel costs a lot of money. My biggest fear, though, is losing my university place while I am away." },
        { t: "speech", sp: "f2", text: "My teacher has given me two very useful tips. She says I should book my flights early, before the prices go up, and she also advised me to take a first-aid course before I leave." },
        { t: "speech", sp: "f2", text: "And one thing I really want to do everywhere I go is learn to cook the local food." },
        { t: "speech", sp: "m2", text: "For my gap year, I have two plans already. I am going to keep a travel blog, so everyone at home can follow me, and when I reach South America I hope to improve my Spanish." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: Tornadoes",
      groups: [
        { range: [31, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "Tornadoes - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "Most US tornadoes strike a central area called Tornado ______.", a: ["alley"], trap: "The Great Plains is the larger region named first; the special name the notes ask for is Tornado Alley.", anchor: 4 },
        { n: 32, type: "text", label: "A tornado forms when warm air meets ______ air.", a: ["cold"], trap: "Wet and dry describe the two air masses, but the word the notes need is cold - the temperature of the air from the north.", anchor: 5 },
        { n: 33, type: "text", label: "Wind in the strongest tornadoes can reach ______ kilometres per hour.", a: ["480"], trap: "Three hundred kilometres per hour is a strong tornado; only the most powerful ones reach four hundred and eighty.", anchor: 6 },
        { n: 34, type: "text", label: "Tornado strength is measured on the ______ Scale.", a: ["fujita"], trap: "The Beaufort Scale is for measuring wind at sea; tornado strength is measured on the Fujita Scale.", anchor: 7 },
        { n: 35, type: "text", label: "Most tornadoes last less than ______ minutes.", a: ["10", "ten"], trap: "An hour is the rare case mentioned first; the majority of tornadoes are finished in less than ten minutes.", anchor: 8 },
        { n: 36, type: "text", label: "The safest place in a house during a tornado is the ______.", a: ["basement", "cellar"], trap: "A small bathroom is mentioned as giving some protection, but the safest place named is the basement.", anchor: 9 },
        { n: 37, type: "text", label: "Tornadoes are tracked using ______ radar.", a: ["doppler"], trap: "Satellites only photograph the storm from space; the rotation of the air is shown by Doppler radar.", anchor: 10 },
        { n: 38, type: "text", label: "A tornado that forms over water is called a ______.", a: ["waterspout"], trap: "Over land it keeps the name tornado; over water it has the special name waterspout.", anchor: 11 },
        { n: 39, type: "text", label: "The widest recorded tornado measured over ______ kilometres across.", a: ["4", "four"], trap: "The tornado travelled many kilometres along the ground; four kilometres is its width across, not its path length.", anchor: 12 },
        { n: 40, type: "text", label: "Changes in the ______ are changing where tornadoes happen.", a: ["climate"], trap: "Day-to-day weather is not the cause named; the lecture blames long-term changes in the climate.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about tornadoes. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "Today we look at tornadoes. In the United States, most of them strike the Great Plains, in a central area that everyone calls Tornado Alley." },
        { t: "speech", sp: "m", text: "A tornado begins high above the ground, when warm, wet air from the south meets cold, dry air moving down from the north." },
        { t: "speech", sp: "m", text: "The wind inside a strong tornado can reach three hundred kilometres per hour. Inside the most powerful ones, it can reach four hundred and eighty." },
        { t: "speech", sp: "m", text: "To compare tornadoes, scientists use the Fujita Scale. This is different from the Beaufort Scale, which was made for measuring wind at sea." },
        { t: "speech", sp: "m", text: "Most tornadoes are surprisingly short. A few can last for an hour, but the majority are finished in less than ten minutes." },
        { t: "speech", sp: "m", text: "If a tornado warning comes, go to the lowest floor of the house. A small bathroom can give some protection, but the safest place in the house is the basement." },
        { t: "speech", sp: "m", text: "Modern forecasting uses Doppler radar. Satellites can photograph a storm from space, but only Doppler radar can show the air rotating inside it." },
        { t: "speech", sp: "m", text: "Sometimes a tornado forms over water instead of land. Sailors have feared this for centuries, and it is called a waterspout." },
        { t: "speech", sp: "m", text: "The widest tornado ever recorded hit Oklahoma in 2013. It travelled for many kilometres along the ground, and at its widest it measured over four kilometres across." },
        { t: "speech", sp: "m", text: "Finally, remember that changes in the climate are slowly changing where tornadoes happen, and that makes them harder to prepare for." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

const LISTENING_P6 = {
  id: "listening-pers-6",
  title: "Personalized Listening 6",
  sections: [
    {
      no: 1, range: [1, 10], title: "Joining a pottery class",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the enrolment form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "ClayWorks Studio - Pottery Class Enrolment Form" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "Tom wants to join the pottery class because he", opts: ["was recommended it by his sister.", "wants to make a gift himself.", "has recently retired."], a: 1, trap: "His sister took a class there and loved it, but that is not his reason, and he is still working full time. His own reason is that he wants to make a birthday bowl for his mother himself.", anchor: 5 },
        { n: 2, type: "mcq", q: "The beginners' pottery class meets on", opts: ["Monday evenings.", "Wednesday evenings.", "Saturday mornings."], a: 1, trap: "Monday evenings are the advanced group and Saturday mornings are for children. The beginners' class is on Wednesday evenings.", anchor: 6 },
        { n: 3, type: "mcq", q: "The beginners' course lasts", opts: ["four weeks.", "six weeks.", "eight weeks."], a: 1, trap: "Four weeks is the taster course and eight weeks is the diploma course. The beginners' course runs for six weeks.", anchor: 8 },
        { n: 4, type: "mcq", q: "With the new-student discount, Tom will pay", opts: ["£90.", "£110.", "£130."], a: 0, trap: "£110 is the standard price and £130 includes private tuition. With the discount for new students this month, Tom pays £90.", anchor: 8 },
        { n: 5, type: "text", label: "Full name: Tom ______", a: ["beckett"], trap: "The surname is spelled out letter by letter: B, E, C, K, E, T, T. Listen to the spelling, not to your first guess.", anchor: 10 },
        { n: 6, type: "text", label: "Class starts at ______ p.m.", a: ["6.30", "6:30"], trap: "Students must arrive by 6.15 to get changed, but the class itself starts at 6.30. Arrival time and start time are different.", anchor: 11 },
        { n: 7, type: "text", label: "Students must bring an old ______.", a: ["apron"], trap: "Clay and tools are provided, and gloves are only something some students bring. The one essential thing is an old apron.", anchor: 13 },
        { n: 8, type: "text", label: "Maximum number of students in the class: ______", a: ["12", "twelve"], trap: "The advanced class has only eight students. The beginners' class allows a maximum of twelve.", anchor: 11 },
        { n: 9, type: "text", label: "First lesson: the ______ of April", a: ["9th", "9", "ninth"], trap: "The course finishes on the fourteenth of May, but the first lesson is on the ninth of April. Do not mix up the start and end dates.", anchor: 14 },
        { n: 10, type: "text", label: "Studio phone number ends in: ______", a: ["274"], trap: "The full number is 01632 960 274. The form only asks for the last three digits.", anchor: 14 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a man and a receptionist at a pottery studio. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "f", text: "ClayWorks Studio, good morning. How can I help you?" },
        { t: "speech", sp: "m", text: "Hello. My sister took a class here last year and loved it, but that is not my reason for joining. I want to make a bowl for my mother's birthday with my own hands. I am still working full time, so this would just be a hobby." },
        { t: "speech", sp: "f", text: "Our beginners' class meets on Wednesday evenings. The Monday evening group is for advanced students, and Saturday mornings are children's classes." },
        { t: "speech", sp: "m", text: "Wednesday suits me well. How long does the course last?" },
        { t: "speech", sp: "f", text: "It runs for six weeks. The taster course is only four weeks, and the diploma course is eight. The standard price is one hundred and ten pounds, and the course with private tuition costs one hundred and thirty - but new students get a discount this month, so you pay ninety pounds." },
        { t: "speech", sp: "f", text: "Can I take your full name, please?" },
        { t: "speech", sp: "m", text: "Tom Beckett. That is B, E, C, K, E, T, T." },
        { t: "speech", sp: "f", text: "Thank you. The class starts at six thirty in the evening - please arrive by six fifteen to get changed. We keep the class small: a maximum of twelve students, unlike the advanced class, which has only eight." },
        { t: "speech", sp: "m", text: "Do I need to bring anything with me?" },
        { t: "speech", sp: "f", text: "We provide all the clay and tools. Some students bring gloves, but the one thing you really need is an old apron - pottery is messy work." },
        { t: "speech", sp: "f", text: "Your first lesson is on the ninth of April, and the course finishes on the fourteenth of May. If you need to contact us, the studio number is 01632 960 274." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about a community orchard",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "Which area of the orchard is best for each activity? Choose A (the north field), B (the old barn area) or C (the pond area) next to Questions 16-20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "Before it became an orchard, the land was", opts: ["a school field.", "a car park.", "part of a farm."], a: 2, trap: "The school is next door and there was a small car park at the corner, which misleads many visitors. The land itself was part of a farm for over a hundred years.", anchor: 4 },
        { n: 12, type: "mcq", q: "The orchard now has about", opts: ["60 trees.", "90 trees.", "120 trees."], a: 1, trap: "The orchard started with sixty trees and the council hopes to reach one hundred and twenty one day. The present number is ninety.", anchor: 5 },
        { n: 13, type: "mcq", q: "The volunteers meet", opts: ["every Saturday morning.", "every Sunday afternoon.", "every Friday evening."], a: 0, trap: "Sunday afternoons are family visiting time and the committee meets on Fridays. The volunteers do their work every Saturday morning.", anchor: 6 },
        { n: 14, type: "mcq", q: "The most common tree in the orchard is the", opts: ["apple.", "pear.", "plum."], a: 0, trap: "Pears and plums both grow well in the orchard, but more than half of all the trees are apple trees.", anchor: 6 },
        { n: 15, type: "mcq", q: "Most of the money to run the orchard comes from", opts: ["selling fruit.", "membership fees.", "a council grant."], a: 2, trap: "Selling fruit brings in a little money and members pay a small fee, but most of the funding comes from a grant from the local council.", anchor: 7 },
        { n: 16, type: "match", q: "Having a picnic", opts: ["the north field", "the old barn area", "the pond area"], a: 1, trap: "The picnic tables stand in the shade around the old barn. The north field is for games and the pond area is kept quiet.", anchor: 9 },
        { n: 17, type: "match", q: "Watching birds", opts: ["the north field", "the old barn area", "the pond area"], a: 2, trap: "The pond area is the quiet part of the orchard, and that is why it is the best place for watching birds.", anchor: 10 },
        { n: 18, type: "match", q: "Children's games", opts: ["the north field", "the old barn area", "the pond area"], a: 0, trap: "The north field is flat and open, so it is used for children's games - not the barn area, which has the tables.", anchor: 9 },
        { n: 19, type: "match", q: "Buying plants", opts: ["the north field", "the old barn area", "the pond area"], a: 1, trap: "The plant stall stands beside the old barn, so buying plants belongs to the barn area.", anchor: 9 },
        { n: 20, type: "match", q: "Feeding the ducks", opts: ["the north field", "the old barn area", "the pond area"], a: 2, trap: "The ducks live on the pond, so feeding them happens in the pond area, the same quiet area as bird watching.", anchor: 10 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about a community orchard. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "f", text: "Welcome to the Mill Road Community Orchard. People often ask about the history of this land. The school is on one side, and there was once a small car park at the corner, so many visitors guess it was a school field or a car park. In fact, for over a hundred years this land was part of a farm, and the farmhouse stood where the main gate is now." },
        { t: "speech", sp: "f", text: "Today the orchard has ninety trees. When we started ten years ago we planted sixty, and the council hopes that one day we shall reach one hundred and twenty." },
        { t: "speech", sp: "f", text: "Our volunteers meet every Saturday morning at nine o'clock. Families can visit on Sunday afternoons, and the committee meets on Fridays, but Saturday is the working morning. As for the trees: pears and plums both grow well here, but our most common tree is the apple - more than half of all our trees are apples." },
        { t: "speech", sp: "f", text: "How do we pay for everything? Selling fruit at the gate brings in a little money, and our members pay a small yearly fee. But most of our funding comes from a grant from the local council." },
        { t: "speech", sp: "f", text: "Now let me describe the three areas of the orchard, and what each one is best for." },
        { t: "speech", sp: "f", text: "The north field is flat and open, and that is where children play their games. The area around the old barn has picnic tables in the shade, so it is the best place for a picnic, and the plant stall beside the barn sells young trees and herbs." },
        { t: "speech", sp: "f", text: "The pond area in the south is quiet. It is the best place for watching birds, and families love feeding the ducks there." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Discussing a film project",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who is responsible for each job? Choose A (Priya), B (Dan) or C (Leo) next to Questions 26-30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "The students' film is about", opts: ["the history of their college.", "students who work at night.", "a famous local actor."], a: 1, trap: "The college history was their first idea and the famous actor was Dan's suggestion, but the idea they chose is students who work at night.", anchor: 4 },
        { n: 22, type: "mcq", q: "They will film mainly", opts: ["in the college studio.", "at real workplaces.", "in the town centre."], a: 1, trap: "The college studio is free but would look false, and the town centre scenes have been cut. They will film at real workplaces, a cafe and a bakery.", anchor: 5 },
        { n: 23, type: "mcq", q: "The finished film must be handed in by", opts: ["the end of March.", "the end of April.", "the middle of May."], a: 1, trap: "The end of March is the script deadline and the middle of May is the first showing. The film itself must be handed in by the end of April.", anchor: 6 },
        { n: 24, type: "mcq", q: "Their biggest problem so far has been", opts: ["the camera.", "the sound.", "finding actors."], a: 1, trap: "The camera is old but works, and friends are happy to act. The real problem is sound, because the cafe is very noisy.", anchor: 7 },
        { n: 25, type: "mcq", q: "The film will be", opts: ["10 minutes long.", "20 minutes long.", "30 minutes long."], a: 1, trap: "Thirty minutes was their first plan and ten felt too short. The rules allow twenty minutes at most, so twenty minutes is the agreed length.", anchor: 7 },
        { n: 26, type: "match", q: "Writing the script", opts: ["Priya", "Dan", "Leo"], a: 0, trap: "Priya says writing is her strength, so the script is her job - not Dan's, even though he had the actor idea.", anchor: 8 },
        { n: 27, type: "match", q: "Operating the camera", opts: ["Priya", "Dan", "Leo"], a: 1, trap: "Dan did the photography course, so he operates the camera. Leo works on sound, not the camera.", anchor: 8 },
        { n: 28, type: "match", q: "Recording the sound", opts: ["Priya", "Dan", "Leo"], a: 2, trap: "Leo, their classmate, records the sound because he has his own microphone. Dan edits later, which is a different job.", anchor: 9 },
        { n: 29, type: "match", q: "Editing the film", opts: ["Priya", "Dan", "Leo"], a: 1, trap: "Dan does the editing on his own laptop. Priya writes and designs, and Leo records sound, so editing is left to Dan.", anchor: 9 },
        { n: 30, type: "match", q: "Designing the poster", opts: ["Priya", "Dan", "Leo"], a: 0, trap: "The poster is Priya's second job, agreed at the end of the conversation. Neither Dan nor Leo offers to do it.", anchor: 10 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two students, Priya and Dan, discussing their film project. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "f2", text: "So, our film project. We are making a short film about students who work at night - in cafes, bakeries and the hospital. It is not about the history of the college - that was our first idea - and Dan, your idea about the famous actor from our town was fun, but the night workers won." },
        { t: "speech", sp: "m2", text: "And we are not filming in the college studio. It is free, but it would look false. The cafe and the bakery have agreed, so we will film at real workplaces. The town centre scenes have been cut." },
        { t: "speech", sp: "f2", text: "Dates, then. The script must be ready by the end of March. The film itself must be finished and handed in by the end of April, because the first showing is in the middle of May." },
        { t: "speech", sp: "m2", text: "Our biggest problem so far is sound. The college camera is old, but it works well, and our friends are happy to act for free, so finding actors was easy. But the cafe is very noisy, so recording clear sound is hard. Length is settled, though: the rules say no more than twenty minutes. We first planned thirty, and ten felt too short, so twenty minutes it is." },
        { t: "speech", sp: "f2", text: "Now, jobs. I am writing the script - writing is my strength. Dan, you did the photography course, so you will operate the camera." },
        { t: "speech", sp: "m2", text: "And I will do the editing on my laptop afterwards. Leo, our classmate, will record the sound - he has his own microphone and the best ears in the class." },
        { t: "speech", sp: "f2", text: "And I will design the poster for the showing as well." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: Coral reefs",
      groups: [
        { range: [31, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "Coral Reefs - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "Reefs are built by tiny animals called ______.", a: ["polyps"], trap: "The reef looks like rock, but it is built by animals. The name of the tiny animal is 'polyps' - not coral itself, which is the structure they build.", anchor: 4 },
        { n: 32, type: "text", label: "Reefs grow in warm, ______ water.", a: ["shallow"], trap: "Deep water is mentioned as a limit - reefs grow in less than fifty metres - so the missing word is 'shallow', the opposite. Warm is already given in the note.", anchor: 5 },
        { n: 33, type: "text", label: "The Great Barrier Reef is more than ______ kilometres long.", a: ["2300", "2,300"], trap: "The length is spoken in full: two thousand three hundred kilometres. Write the number, not the fifty metres mentioned for depth.", anchor: 6 },
        { n: 34, type: "text", label: "Reefs are home to about ______ per cent of all sea species.", a: ["25", "twenty-five", "twenty five"], trap: "One per cent is the share of the ocean floor that reefs cover. The share of species is much larger: twenty five per cent.", anchor: 7 },
        { n: 35, type: "text", label: "Coral gets most of its food from tiny ______ living inside it.", a: ["plants", "algae"], trap: "The polyp does not mainly hunt. The tiny plants inside it, the algae, make sugar from sunlight and feed it.", anchor: 8 },
        { n: 36, type: "text", label: "When the water gets too warm, coral turns white. This is called ______.", a: ["bleaching"], trap: "Turning white is the sign, but the scientific name of the process is 'bleaching'. The note asks for the name, not the colour.", anchor: 9 },
        { n: 37, type: "text", label: "A natural enemy of the reef is the crown-of-______ starfish.", a: ["thorns"], trap: "The full name is given once: the crown-of-thorns starfish. The note already gives 'crown-of', so only 'thorns' is missing.", anchor: 10 },
        { n: 38, type: "text", label: "Many reefs are protected as marine ______.", a: ["reserves"], trap: "Inside these areas fishing and collecting are banned. The name used in the lecture is marine 'reserves', not parks.", anchor: 11 },
        { n: 39, type: "text", label: "Careless divers break off pieces of coral as ______.", a: ["souvenirs"], trap: "Touching the coral is the other kind of damage mentioned. The pieces are broken off to take home as souvenirs.", anchor: 12 },
        { n: 40, type: "text", label: "The lecturer calls coral reefs the ______ of the sea.", a: ["rainforests"], trap: "The closing comparison is with rainforests on land, because reefs are rich in species. Listen to the very last line of the lecture.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about coral reefs. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "A coral reef looks like rock, but it is built by animals - millions of tiny animals called polyps. Each polyp is only a few millimetres wide, yet together they build structures that can be seen from space." },
        { t: "speech", sp: "m", text: "Reefs grow only in warm, shallow water, usually less than fifty metres deep, because the tiny plants that live inside the coral need sunlight." },
        { t: "speech", sp: "m", text: "The largest system of all is the Great Barrier Reef, off the coast of Australia. It stretches for more than two thousand three hundred kilometres." },
        { t: "speech", sp: "m", text: "Reefs cover less than one per cent of the ocean floor. Yet they are home to about twenty five per cent of all the species in the sea - a quarter of all sea life." },
        { t: "speech", sp: "m", text: "How does a coral animal feed? Mostly, it does not hunt. Tiny plants, called algae, live inside the polyp's body. Using sunlight, the plants make sugar, and the polyp takes most of its food from these plants." },
        { t: "speech", sp: "m", text: "But this partnership is fragile. When the sea becomes too warm, the coral pushes the plants out and turns completely white. Scientists call this bleaching, and bleached coral can starve and die." },
        { t: "speech", sp: "m", text: "Reefs also have natural enemies. A large starfish, the crown-of-thorns starfish, climbs over the reef and feeds on living coral, leaving white skeleton behind." },
        { t: "speech", sp: "m", text: "The good news is that protection works. Many countries now protect their reefs as marine reserves, where fishing and collecting are banned." },
        { t: "speech", sp: "m", text: "Visitors must take care too. Careless divers damage reefs when they touch the coral, or break off pieces as souvenirs to take home." },
        { t: "speech", sp: "m", text: "I will finish with the words of a famous scientist: coral reefs are the rainforests of the sea - rich, beautiful, and worth protecting. Thank you." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

const LISTENING_P7 = {
  id: "listening-pers-7",
  title: "Personalized Listening 7",
  sections: [
    {
      no: 1, range: [1, 10], title: "Ordering flowers for delivery",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the order form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "Bloom and Co. - Flower Delivery Order Form" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "The flowers are for", opts: ["the woman's wedding anniversary.", "her mother's seventieth birthday.", "a thank-you gift for a neighbour."], a: 1, trap: "The neighbour and the anniversary are mentioned as past orders. This order is for her mother's seventieth birthday.", anchor: 5 },
        { n: 2, type: "mcq", q: "Which flowers does the woman finally choose?", opts: ["roses", "lilies", "tulips"], a: 1, trap: "Roses are her mother's usual favourites but they are out of season, and the florist's suggestion of tulips is refused. She finally chooses lilies.", anchor: 7 },
        { n: 3, type: "mcq", q: "The flowers will be delivered on", opts: ["Friday.", "Saturday.", "Monday."], a: 1, trap: "Friday is too early because the flowers would not stay fresh, and Monday is after the party. Delivery is arranged for Saturday, the day before the party.", anchor: 9 },
        { n: 4, type: "mcq", q: "How will the woman pay?", opts: ["in cash", "by card", "by bank transfer"], a: 1, trap: "Cash is not accepted for telephone orders and she does not want to use bank transfer. She pays by card.", anchor: 11 },
        { n: 5, type: "text", label: "Recipient's name:", a: ["margaret ellison", "ellison"], trap: "The surname is spelled out: E-L-L-I-S-O-N. Do not write Elliston - there is no T in the name.", anchor: 13 },
        { n: 6, type: "text", label: "Delivery address: 14 ______ Lane", a: ["willow"], trap: "Two streets are mentioned: the shop is on Willow Lane's neighbouring street, Church Lane, but the delivery address is 14 Willow Lane.", anchor: 15 },
        { n: 7, type: "text", label: "Number of lily stems:", a: ["24", "twenty-four"], trap: "She first asks for twelve stems, then doubles the order to two dozen, which is twenty-four stems.", anchor: 17 },
        { n: 8, type: "text", label: "Delivery time: by ______ in the morning", a: ["10.30", "10:30"], trap: "The shop opens at 8.30 and the van leaves at 9.00, but the guaranteed delivery time is by 10.30.", anchor: 18 },
        { n: 9, type: "text", label: "Total cost: £______", a: ["46.50", "£46.50"], trap: "The flowers cost 38 pounds and delivery is 8 pounds 50. The total to pay is 46 pounds 50, not just the price of the flowers.", anchor: 20 },
        { n: 10, type: "text", label: "Ribbon colour:", a: ["gold"], trap: "Silver ribbon is out of stock and she thinks pink is too young for her mother. She chooses gold ribbon.", anchor: 23 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a woman ordering flowers from a florist. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "m", text: "Bloom and Co, good morning. How can I help you?" },
        { t: "speech", sp: "f", text: "Hello. Last month I ordered a thank-you bouquet for my neighbour, and in June I got anniversary flowers for my sister. This time the flowers are for my mother - it is her seventieth birthday on Sunday." },
        { t: "speech", sp: "m", text: "Lovely. Her usual favourites are roses, I think, but I am afraid roses are out of season now. We have some beautiful tulips just in." },
        { t: "speech", sp: "f", text: "Hmm, tulips do not last very long. I think I will go for lilies instead - white lilies, please." },
        { t: "speech", sp: "m", text: "Certainly. When would you like them delivered? We could do Friday." },
        { t: "speech", sp: "f", text: "Friday is too early - they would not stay fresh for Sunday. And Monday is too late, of course. Let us say Saturday, please." },
        { t: "speech", sp: "m", text: "Saturday it is. How would you like to pay? We cannot take cash for telephone orders." },
        { t: "speech", sp: "f", text: "I do not really like bank transfer. I will pay by card, if that is all right." },
        { t: "speech", sp: "m", text: "Of course. Can I take the recipient's name?" },
        { t: "speech", sp: "f", text: "Yes, it is my mother, Margaret Ellison. That is E-L-L-I-S-O-N." },
        { t: "speech", sp: "m", text: "Thank you. And the delivery address? Our shop is just off Church Lane." },
        { t: "speech", sp: "f", text: "She lives at 14 Willow Lane - that is Willow, W-I-L-L-O-W." },
        { t: "speech", sp: "m", text: "How many stems would you like?" },
        { t: "speech", sp: "f", text: "I was thinking of twelve, but it is a special birthday, so let us make it two dozen - twenty-four stems." },
        { t: "speech", sp: "m", text: "No problem. We open at 8.30 and the van leaves at 9.00, and we guarantee delivery by 10.30 in the morning." },
        { t: "speech", sp: "f", text: "Perfect. What is the total cost?" },
        { t: "speech", sp: "m", text: "The lilies are 38 pounds, and delivery is 8 pounds 50, so the total is 46 pounds 50." },
        { t: "speech", sp: "f", text: "And can you add a ribbon? Not pink - that is too young for my mother. And I know silver is lovely." },
        { t: "speech", sp: "m", text: "I am sorry, silver ribbon is out of stock at the moment. We do have gold." },
        { t: "speech", sp: "f", text: "Gold, then. That sounds perfect." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about a vintage car show",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "Which car won each prize? Choose the correct car for Questions 16-20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "This year the show was held", opts: ["in the castle grounds.", "at the racing track.", "in the town park."], a: 0, trap: "The show used to be at the racing track and the town park hosts the food stalls only. This year the cars were in the castle grounds.", anchor: 4 },
        { n: 12, type: "mcq", q: "How many cars were on display in total?", opts: ["about 120", "about 200", "about 350"], a: 2, trap: "About 120 cars were in the main ring and the organisers expected 200, but around 350 cars were on display in total.", anchor: 5 },
        { n: 13, type: "mcq", q: "An adult ticket cost", opts: ["8 pounds.", "10 pounds.", "12 pounds."], a: 1, trap: "Members paid 8 pounds and the family ticket was 20 pounds. A single adult ticket cost 10 pounds.", anchor: 6 },
        { n: 14, type: "mcq", q: "The show first started as", opts: ["a bet between two friends.", "a charity event.", "a birthday party for a collector."], a: 1, trap: "The bet and the birthday party are stories about individual cars. The show itself began forty years ago as a charity event.", anchor: 7 },
        { n: 15, type: "mcq", q: "What was new at this year's show?", opts: ["a night parade", "rides for children", "a car auction"], a: 2, trap: "The night parade and the children's rides have been part of the show for years. The car auction was held for the first time this year.", anchor: 8 },
        { n: 16, type: "match", q: "Best in Show", opts: ["the red roadster", "the blue saloon", "the green sports car"], a: 2, trap: "The green sports car took the top prize, Best in Show, even though the red roadster won two other prizes.", anchor: 12 },
        { n: 17, type: "match", q: "Oldest Vehicle", opts: ["the red roadster", "the blue saloon", "the green sports car"], a: 0, trap: "The red roadster from 1928 was the oldest vehicle at the show, older than the blue saloon from 1955.", anchor: 10 },
        { n: 18, type: "match", q: "People's Choice", opts: ["the red roadster", "the blue saloon", "the green sports car"], a: 1, trap: "The judges chose the green car, but the public voted for the blue saloon as the People's Choice.", anchor: 11 },
        { n: 19, type: "match", q: "Best Restoration", opts: ["the red roadster", "the blue saloon", "the green sports car"], a: 0, trap: "Best Restoration also went to the red roadster, whose owner spent six years rebuilding it. One car can win more than one prize.", anchor: 10 },
        { n: 20, type: "match", q: "Loudest Engine", opts: ["the red roadster", "the blue saloon", "the green sports car"], a: 2, trap: "The Loudest Engine prize went to the green sports car, not to the older and quieter roadster.", anchor: 12 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about a vintage car show. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "m", text: "Good afternoon, everyone, and welcome to our vintage car show. For many years we met at the racing track, but this year, for the first time, the cars are displayed here in the castle grounds. You will find the food stalls over in the town park, next door." },
        { t: "speech", sp: "m", text: "We expected about 200 cars this year, and about 120 of them are lined up in the main ring. But in total, around 350 cars are on display today, which is a new record for us." },
        { t: "speech", sp: "m", text: "A quick word about tickets. Club members paid 8 pounds, and a family ticket was 20 pounds. For everyone else, a single adult ticket cost 10 pounds, and children got in free." },
        { t: "speech", sp: "m", text: "People often ask how the show began. One of our cars was won in a bet between two friends, and another was a birthday present for a famous collector. But the show itself started forty years ago as a small charity event, raising money for the local hospital." },
        { t: "speech", sp: "m", text: "This year we have the usual favourites - the night parade on Saturday and the rides for children. But we also tried something completely new this year: a car auction, where three of the cars were sold to new owners." },
        { t: "speech", sp: "m", text: "Now, let me tell you about three special cars, and about this year's prizes." },
        { t: "speech", sp: "m", text: "Let me tell you about three special cars. First, the red roadster from 1928. It was the oldest vehicle at the show - the blue saloon next to it is from 1955, so much younger. The roadster also won Best Restoration, after its owner spent six years rebuilding it." },
        { t: "speech", sp: "m", text: "The blue saloon did not leave empty-handed. The judges had their own ideas, but the public voted all day, and the People's Choice prize went to the blue saloon." },
        { t: "speech", sp: "m", text: "Finally, the green sports car. It won our noisiest prize, Loudest Engine, and I am delighted to say it also took the top award of the day - Best in Show." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Two students discuss a school newspaper",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who will do each job for the newspaper? Choose the correct person for Questions 26-30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "The newspaper will come out", opts: ["every week.", "every two weeks.", "every month."], a: 1, trap: "Weekly would be too much work and monthly is too rare to keep readers interested. They agree on every two weeks.", anchor: 5 },
        { n: 22, type: "mcq", q: "The main story in the first issue will be about", opts: ["the new school library.", "the football team's win.", "a visiting author."], a: 0, trap: "The football win and the visiting author will have smaller articles. The main front-page story is the opening of the new school library.", anchor: 6 },
        { n: 23, type: "mcq", q: "The students choose the name", opts: ["The School Bell", "Oak Leaves", "The Oakwood Times"], a: 2, trap: "The School Bell was the old newspaper's name years ago, and Oak Leaves was Ellie's first idea. They finally choose The Oakwood Times.", anchor: 8 },
        { n: 24, type: "mcq", q: "The newspaper will have", opts: ["8 pages.", "12 pages.", "16 pages."], a: 1, trap: "Tom first suggests 8 pages and Miss Carter would like 16, but they agree on 12 pages as a sensible start.", anchor: 10 },
        { n: 25, type: "mcq", q: "Students will pay ______ for each copy.", opts: ["nothing - it will be free", "50 pence", "1 pound"], a: 0, trap: "They planned to charge 50 pence, but a local bakery has agreed to pay for the printing, so the newspaper will be free.", anchor: 11 },
        { n: 26, type: "match", q: "Design the front page", opts: ["Tom", "Ellie", "Miss Carter"], a: 1, trap: "Ellie is good at art and design, so she will design the front page. Tom will only help her choose the photographs.", anchor: 12 },
        { n: 27, type: "match", q: "Interview the head teacher", opts: ["Tom", "Ellie", "Miss Carter"], a: 0, trap: "Tom will interview the head teacher, because Ellie is too nervous to do it herself.", anchor: 13 },
        { n: 28, type: "match", q: "Take the photographs", opts: ["Tom", "Ellie", "Miss Carter"], a: 2, trap: "Miss Carter runs the school camera club, so she will take the photographs. The students only choose which ones to print.", anchor: 14 },
        { n: 29, type: "match", q: "Write the sports report", opts: ["Tom", "Ellie", "Miss Carter"], a: 0, trap: "Tom plays for the school football team, so the sports report is his job, not Ellie's.", anchor: 15 },
        { n: 30, type: "match", q: "Sell copies at lunchtime", opts: ["Tom", "Ellie", "Miss Carter"], a: 1, trap: "Ellie will sell - or rather hand out - the copies at lunchtime, while Tom is in football training.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two students, Tom and Ellie, planning a school newspaper. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "m2", text: "Right, Ellie, our school newspaper. How often should it come out? I said every week in my first plan." },
        { t: "speech", sp: "f2", text: "Every week is too much work with our exams, Tom. But every month is too rare - people would forget about it. Let us do it every two weeks." },
        { t: "speech", sp: "m2", text: "Agreed. Now, the first issue. The football team's win was great, and the visiting author was interesting, but the main story on the front page has to be the opening of the new school library." },
        { t: "speech", sp: "f2", text: "Yes. And the name? The old newspaper years ago was called The School Bell. My first idea was Oak Leaves." },
        { t: "speech", sp: "m2", text: "Oak Leaves is nice, but let us be serious journalists. Our school is Oakwood, so - The Oakwood Times. That is the name." },
        { t: "speech", sp: "f2", text: "Good. How many pages? You wrote eight in your plan, and Miss Carter told me she would like sixteen." },
        { t: "speech", sp: "m2", text: "Sixteen is too many for the first issue. Let us meet in the middle - twelve pages." },
        { t: "speech", sp: "f2", text: "Twelve, agreed. And the price? We planned 50 pence a copy, but good news - the bakery in the high street has agreed to pay for the printing, so the newspaper will be completely free." },
        { t: "speech", sp: "m2", text: "Excellent. Now the jobs. Ellie, you are the artist, so you design the front page. I will help you choose the photos, but the design is yours." },
        { t: "speech", sp: "f2", text: "Fine. And you can interview the head teacher, Tom - I am far too nervous. I will sell the copies at lunchtime - well, hand them out, as they are free." },
        { t: "speech", sp: "m2", text: "Miss Carter runs the camera club, so she has agreed to take all the photographs for us. We just choose which ones to print." },
        { t: "speech", sp: "f2", text: "And the sports report is yours too, Tom, as you play in the team. I will be busy at lunchtime while you are at football training." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "A lecture on butterflies",
      groups: [
        { range: [31, 40], type: "text", instr: "Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "Butterflies - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "Butterflies taste with their ______.", a: ["feet"], trap: "The lecture explains that butterflies do not taste with their mouths - their taste sensors are in their feet.", anchor: 4 },
        { n: 32, type: "text", label: "Known butterfly species: about ______ thousand.", a: ["18", "eighteen"], trap: "Moths have about 160 thousand species. Butterflies are far fewer - about 18 thousand species.", anchor: 5 },
        { n: 33, type: "text", label: "A growing caterpillar sheds its ______ several times.", a: ["skin"], trap: "The caterpillar sheds its skin, not its legs or its cocoon. The cocoon - or chrysalis - comes later, only once.", anchor: 6 },
        { n: 34, type: "text", label: "The chrysalis stage usually lasts about two ______.", a: ["weeks"], trap: "Some species stay in the chrysalis all winter, but the usual length is about two weeks, not two months.", anchor: 7 },
        { n: 35, type: "text", label: "Monarch butterflies spend the winter in ______.", a: ["mexico"], trap: "The monarchs fly south from North America. Canada is where they start, and Mexico is where they spend the winter.", anchor: 8 },
        { n: 36, type: "text", label: "The colours on a butterfly's wings come from tiny ______.", a: ["scales"], trap: "The wings are covered in tiny scales. They are not painted with powder or feathers - the colour comes from the scales.", anchor: 9 },
        { n: 37, type: "text", label: "A butterfly cannot fly if its body temperature falls below ______ degrees.", a: ["13", "thirteen"], trap: "Thirty degrees is the temperature butterflies prefer for flying. They cannot fly at all below thirteen degrees.", anchor: 10 },
        { n: 38, type: "text", label: "Wingspan of the largest butterfly: ______ centimetres.", a: ["28", "twenty-eight"], trap: "The smallest butterfly has a wingspan of only 2 centimetres. The largest, the Queen Alexandra's birdwing, reaches 28 centimetres.", anchor: 11 },
        { n: 39, type: "text", label: "Butterflies help plants by carrying ______ from flower to flower.", a: ["pollen"], trap: "Butterflies carry pollen. Nectar is what the butterfly drinks - it is not what it carries to other flowers.", anchor: 12 },
        { n: 40, type: "text", label: "The greatest danger to butterflies today is the loss of their ______.", a: ["habitat"], trap: "Pesticides and disease are also dangers, but the lecturer says the greatest danger is the loss of habitat - the places where butterflies live.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about butterflies. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "f", text: "Good morning. Today we are going to look at butterflies, one of the most beautiful groups of insects. Let us begin with a surprising fact: a butterfly does not taste its food with its mouth. Its taste sensors are in its feet, so it tastes a leaf simply by standing on it." },
        { t: "speech", sp: "f", text: "How many kinds of butterfly are there? Moths are the much bigger group, with about 160 thousand species. Butterflies are far fewer - scientists know of about eighteen thousand species of butterfly." },
        { t: "speech", sp: "f", text: "A butterfly begins life as a caterpillar. As the caterpillar grows, it sheds its skin - usually four or five times - because the old skin becomes too tight." },
        { t: "speech", sp: "f", text: "Then the caterpillar becomes a chrysalis. A few species stay in this stage all winter, but usually the chrysalis stage lasts about two weeks before the adult butterfly comes out." },
        { t: "speech", sp: "f", text: "Some butterflies travel amazing distances. The monarch butterfly leaves Canada and the United States in the autumn and flies south to spend the winter in Mexico - a journey of up to four thousand kilometres." },
        { t: "speech", sp: "f", text: "Now, the wings. People often think the colour is a kind of powder, but in fact the wings are covered in thousands of tiny scales, and it is these scales that give the butterfly its colours and patterns." },
        { t: "speech", sp: "f", text: "Butterflies are cold-blooded and need warmth to fly. They like a temperature of about thirty degrees, and if a butterfly's body temperature falls below thirteen degrees, it cannot fly at all." },
        { t: "speech", sp: "f", text: "Sizes vary enormously. The smallest butterflies have a wingspan of only 2 centimetres, while the largest, the Queen Alexandra's birdwing, has a wingspan of twenty-eight centimetres." },
        { t: "speech", sp: "f", text: "Butterflies are also important workers. They drink nectar from flowers for energy, but as they move from flower to flower, they carry pollen with them, and this helps the plants to produce seeds." },
        { t: "speech", sp: "f", text: "Sadly, butterflies face many dangers today - pesticides, disease, and changes in the weather. But the greatest danger of all is the loss of their habitat, as grasslands and wild corners disappear. Thank you." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

const LISTENING_15 = {
  id: "listening-15",
  title: "Listening Test 3",
  sections: [
    {
      no: 1, range: [1, 10], title: "Booking a holiday cottage",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the booking form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "Seaside Cottages - Booking Form" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "Where do the family want the cottage to be?", opts: ["near the sea", "in the mountains", "in a city"], a: 0, trap: "The mountains are where they stayed last year, and his wife considered a city break. This time, he says clearly, they want a cottage near the sea.", anchor: 5 },
        { n: 2, type: "mcq", q: "How many bedrooms do they need?", opts: ["two", "three", "four"], a: 1, trap: "Two bedrooms would be too small for six people, and four would cost too much. They need three bedrooms.", anchor: 7 },
        { n: 3, type: "mcq", q: "On which date will they arrive?", opts: ["5 July", "12 July", "19 July"], a: 1, trap: "They had hoped for the 5th of July, but that week is already booked. The 19th is too late, so they agree to arrive on the 12th.", anchor: 9 },
        { n: 4, type: "mcq", q: "How much does their cottage cost per week?", opts: ["£650", "£720", "£800"], a: 1, trap: "£800 is the bigger cottage next door and £650 is the small flat in the village. Their cottage costs £720 per week.", anchor: 10 },
        { n: 5, type: "text", label: "Customer surname:", a: ["halloran"], trap: "The surname is spelled out letter by letter: H-A-L-L-O-R-A-N. Write exactly the spelling you hear.", anchor: 11 },
        { n: 6, type: "text", label: "Number of nights:", a: ["14", "fourteen"], trap: "They are staying for two weeks, which is fourteen nights - not seven. Count the nights, not the weeks.", anchor: 12 },
        { n: 7, type: "text", label: "Mobile number: 07891 234 ______", a: ["567"], trap: "Only the last three digits are missing from the form. Listen to the end of the number he gives: five six seven.", anchor: 13 },
        { n: 8, type: "text", label: "Deposit to pay today (£):", a: ["200", "£200"], trap: "The total for the two weeks is £1,440, but that is paid later. The deposit he must pay today is £200.", anchor: 14 },
        { n: 9, type: "text", label: "Cottage name: ______ Cottage", a: ["seagull"], trap: "Heron Cottage is the bigger one next door. The cottage they book is Seagull Cottage.", anchor: 15 },
        { n: 10, type: "text", label: "Parking spaces at the cottage:", a: ["2", "two"], trap: "They are bringing three cars, but the cottage itself has only two parking spaces. The third car must use the village car park.", anchor: 17 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a man and a woman who works for a holiday cottage company. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "f", text: "Good morning, Seaside Cottages. How can I help you?" },
        { t: "speech", sp: "m", text: "Hello. We would like to book a cottage near the sea for our summer holiday. Last year we stayed in the mountains, and my wife thought about a city break, but this year the sea is what we really want." },
        { t: "speech", sp: "f", text: "Lovely. And how many bedrooms would you like?" },
        { t: "speech", sp: "m", text: "There are six of us, so we need three bedrooms. Two would be too small for six people, and four bedrooms would cost more than we want to pay." },
        { t: "speech", sp: "f", text: "Let me check July for you. The cottage is booked for the first week of July, but it is free from the twelfth." },
        { t: "speech", sp: "m", text: "We had hoped to arrive on the fifth of July, but if that week is taken, the twelfth is fine. The nineteenth is too late, because the children go back to school at the end of the month." },
        { t: "speech", sp: "f", text: "The cottage you want costs seven hundred and twenty pounds a week. The bigger cottage next door is eight hundred pounds, and our small flat in the village is six hundred and fifty." },
        { t: "speech", sp: "m", text: "That is fine. My name is Peter Halloran - that's H, A, L, L, O, R, A, N." },
        { t: "speech", sp: "f", text: "Thank you, Mr Halloran. So you are staying for two weeks - that is fourteen nights, from the twelfth to the twenty-sixth of July." },
        { t: "speech", sp: "m", text: "My mobile number is oh seven eight nine one, two three four, five six seven." },
        { t: "speech", sp: "f", text: "The total for two weeks is one thousand four hundred and forty pounds, but today you only need to pay a deposit of two hundred pounds. The rest comes later." },
        { t: "speech", sp: "f", text: "Your cottage is called Seagull Cottage. Heron Cottage, next door, is the bigger one I mentioned earlier." },
        { t: "speech", sp: "m", text: "One more thing - we are bringing three cars. Is there enough parking?" },
        { t: "speech", sp: "f", text: "The cottage has two parking spaces of its own. Your third car can use the free car park in the village, just two minutes away." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about a local food festival",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "Where do the following things happen? Choose A (the farmers' market), B (the street food area) or C (the demonstration kitchen) next to Questions 16-20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "When was the food festival first held?", opts: ["in 1998", "in 2005", "in 2012"], a: 1, trap: "The town market dates back to 1998, and the festival moved to a bigger site in 2012. The festival itself was first held in 2005.", anchor: 4 },
        { n: 12, type: "mcq", q: "Where is the festival held this year?", opts: ["in the town square", "in Riverside Park", "at the harbour"], a: 1, trap: "The town square was the old home of the festival and the harbour was tried last year. This year the festival is in Riverside Park.", anchor: 5 },
        { n: 13, type: "mcq", q: "How many food stalls will there be this year?", opts: ["40", "60", "85"], a: 2, trap: "Forty was the number at the very first festival, and sixty was last year's number. This year there will be eighty-five stalls.", anchor: 6 },
        { n: 14, type: "mcq", q: "What time does the festival open on Saturday?", opts: ["9 a.m.", "10 a.m.", "11 a.m."], a: 1, trap: "Eleven o'clock is the Friday opening time, and nine in the evening is the closing time. On Saturday the festival opens at ten.", anchor: 7 },
        { n: 15, type: "mcq", q: "How much is daytime entry for an adult?", opts: ["free", "£3", "£5"], a: 1, trap: "Entry is free only for children under sixteen, and £5 is the price of the evening concert. Daytime entry for an adult costs £3.", anchor: 8 },
        { n: 16, type: "match", q: "local cheese and honey are sold", opts: ["the farmers' market", "the street food area", "the demonstration kitchen"], a: 0, trap: "The cheese and honey are sold by local farmers in the farmers' market - not in the street food area, which serves dishes from other countries.", anchor: 9 },
        { n: 17, type: "match", q: "visitors can watch famous chefs cooking", opts: ["the farmers' market", "the street food area", "the demonstration kitchen"], a: 2, trap: "The chefs cook in front of visitors in the demonstration kitchen. The other two areas only sell food.", anchor: 9 },
        { n: 18, type: "match", q: "dishes from many different countries are served", opts: ["the farmers' market", "the street food area", "the demonstration kitchen"], a: 1, trap: "Food from many different countries is the special feature of the street food area. The farmers' market sells local food only.", anchor: 9 },
        { n: 19, type: "match", q: "children's cooking classes are held on Sunday morning", opts: ["the farmers' market", "the street food area", "the demonstration kitchen"], a: 2, trap: "The children's cooking classes take place in the demonstration kitchen - the same place where the chefs cook.", anchor: 10 },
        { n: 20, type: "match", q: "the area that stays open until 10 p.m.", opts: ["the farmers' market", "the street food area", "the demonstration kitchen"], a: 1, trap: "When the other areas close in the evening, only the street food area stays open, until ten o'clock.", anchor: 10 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about a local food festival. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "f", text: "Welcome, everyone. Our town has held a market since 1998, but the food festival itself was first held in 2005. In 2012, the festival moved out of the old market hall to a much bigger site." },
        { t: "speech", sp: "f", text: "For many years the festival was in the town square, and last year we tried the harbour. This year, however, we are in Riverside Park, which gives us far more space." },
        { t: "speech", sp: "f", text: "The festival keeps growing. We began with forty stalls, and last year there were sixty. This year we have eighty-five stalls, selling food from all over the world." },
        { t: "speech", sp: "f", text: "Now, opening times. On Friday we open at eleven in the morning. On Saturday and Sunday we open an hour earlier, at ten, and we close at nine in the evening." },
        { t: "speech", sp: "f", text: "Daytime entry costs three pounds for adults. Children under sixteen get in free, and the evening music concert costs five pounds, but ordinary daytime entry for an adult is three pounds." },
        { t: "speech", sp: "f", text: "Let me describe the three main areas. In the farmers' market, local farmers sell their own cheese, bread and honey. The street food area offers dishes from many different countries. And in the demonstration kitchen, famous chefs cook in front of visitors and explain each step." },
        { t: "speech", sp: "f", text: "Two more things to remember. On Sunday morning, children can join free cooking classes in the demonstration kitchen. And in the evening, when the other areas close, the street food area stays open until ten o'clock." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Discussing a marketing project",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who is responsible for each task? Choose A (Sara), B (Leo) or C (both students) next to Questions 26-30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "The students' project is a marketing plan for", opts: ["a local bakery.", "a sports shop.", "a bookshop."], a: 0, trap: "They first considered a sports shop, and Leo suggested a bookshop. But the business that agreed to work with them is a local bakery.", anchor: 4 },
        { n: 22, type: "mcq", q: "The bakery most wants to attract", opts: ["students.", "young families.", "retired people."], a: 1, trap: "Students already buy at the bakery and retired people already come in the mornings. The customers the bakery wants to attract are young families.", anchor: 5 },
        { n: 23, type: "mcq", q: "How will the students collect customers' opinions?", opts: ["with an online survey", "with interviews in the shop", "with a focus group"], a: 0, trap: "A focus group would take too long, and interviews in the shop would disturb customers. They decide to use an online survey.", anchor: 6 },
        { n: 24, type: "mcq", q: "When must the project be finished?", opts: ["3 May", "10 May", "17 May"], a: 1, trap: "The deadline was originally 3 May, but the tutor moved it to 10 May. The 17th of May is the date of their class presentation, not the deadline.", anchor: 7 },
        { n: 25, type: "mcq", q: "What problem do the students mention?", opts: ["The bakery has no website.", "Their budget is very small.", "The bakery is too far away."], a: 1, trap: "The bakery does have a website, and it is only ten minutes away. Their real problem is their very small budget of fifty pounds.", anchor: 8 },
        { n: 26, type: "match", q: "designing the survey questions", opts: ["Sara", "Leo", "both students"], a: 1, trap: "Leo says he will design the survey questions himself. Sara's job in the same sentence is analysing the results - do not swap the two tasks.", anchor: 9 },
        { n: 27, type: "match", q: "analysing the results", opts: ["Sara", "Leo", "both students"], a: 0, trap: "Analysing the results is Sara's task, mentioned together with Leo's survey questions. Match each person to their own job.", anchor: 9 },
        { n: 28, type: "match", q: "writing the report", opts: ["Sara", "Leo", "both students"], a: 2, trap: "The report is the one task they will do together. Most of the other tasks belong to one student only.", anchor: 10 },
        { n: 29, type: "match", q: "giving the class presentation", opts: ["Sara", "Leo", "both students"], a: 0, trap: "Although they write the report together, Sara will give the presentation on her own, because Leo has a work shift that day.", anchor: 10 },
        { n: 30, type: "match", q: "printing the handouts", opts: ["Sara", "Leo", "both students"], a: 1, trap: "Leo offers to print the handouts for the class the day before the presentation. It is his task, not Sara's.", anchor: 11 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two students, Sara and Leo, discussing their marketing project. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "f2", text: "So, our project is a marketing plan for a local bakery. We first considered a sports shop, and you suggested a bookshop, Leo, but the bakery was the business that agreed to work with us." },
        { t: "speech", sp: "m2", text: "Right. And the owner told me the bakery most wants to attract young families. Students already buy there, and retired people come in the mornings anyway, so families are the target." },
        { t: "speech", sp: "f2", text: "For collecting opinions, we talked about a focus group, but that takes too long. Interviews in the shop would disturb the customers. So let's use an online survey - it is quicker and cheaper." },
        { t: "speech", sp: "m2", text: "Agreed. Now, the deadline: it was originally the third of May, but our tutor has moved it to the tenth of May. The seventeenth is when we present the project to the class." },
        { t: "speech", sp: "f2", text: "One problem is money. The bakery does have a website, and it is only ten minutes from college, so distance is fine. But our budget is very small - only fifty pounds for everything." },
        { t: "speech", sp: "m2", text: "For the work itself, I will design the survey questions, and Sara, you said you would analyse the results when they come in." },
        { t: "speech", sp: "f2", text: "Yes, that's right. Then we will write the report together. But I will give the class presentation on my own, because you have a work shift that day, Leo." },
        { t: "speech", sp: "m2", text: "Thanks, Sara. And I will print the handouts for the class the day before the presentation." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: The history of maps",
      groups: [
        { range: [31, 35], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "The History of Maps - Lecture Notes" },
        { range: [36, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "The History of Maps - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "The oldest known maps were drawn on ______ tablets.", a: ["clay"], trap: "Stone and animal skins were used later. The oldest maps we know of were drawn on clay tablets in Babylon.", anchor: 4 },
        { n: 32, type: "text", label: "Ptolemy wrote a famous book about ______.", a: ["geography"], trap: "Ptolemy was an astronomer, but the famous book he wrote was about geography - the note asks for the subject of the book, not his job.", anchor: 5 },
        { n: 33, type: "text", label: "In the Middle Ages, many maps placed the city of ______ in the centre of the world.", a: ["jerusalem"], trap: "A few maps put Rome or Mecca in the centre, but Jerusalem was the usual choice in the Middle Ages.", anchor: 6 },
        { n: 34, type: "text", label: "The first printed maps appeared in the ______ century.", a: ["fifteenth", "15th", "15"], trap: "Hand-drawn maps were still common in the sixteenth century, but the FIRST printed maps appeared in the fifteenth century.", anchor: 7 },
        { n: 35, type: "text", label: "Mercator's map was designed mainly to help ______.", a: ["sailors"], trap: "The map was not intended for schools or for travellers on land. Mercator designed it mainly to help sailors plot straight routes.", anchor: 8 },
        { n: 36, type: "text", label: "The Cassini family made the first accurate map of the whole of ______.", a: ["france"], trap: "Earlier map-makers had mapped parts of Italy and Spain, but the Cassinis were the first to map a whole country accurately: France.", anchor: 9 },
        { n: 37, type: "text", label: "The Ordnance Survey was founded to make maps for the ______.", a: ["army", "military"], trap: "The Ordnance Survey was not set up for tourists or farmers. It was founded in 1791 to make maps for the army.", anchor: 10 },
        { n: 38, type: "text", label: "In the twentieth century, photographs taken from ______ changed map-making.", a: ["aeroplanes", "airplanes", "planes", "aircraft"], trap: "Satellites only began to help in the second half of the century. The big change earlier in the twentieth century came from photographs taken from aeroplanes.", anchor: 11 },
        { n: 39, type: "text", label: "Today, digital maps are updated with data from ______.", a: ["satellites"], trap: "Drones are mentioned, but only for small local areas. Digital maps in general are updated with data from satellites.", anchor: 12 },
        { n: 40, type: "text", label: "The lecturer calls maps 'tools that changed how we see the ______'.", a: ["world"], trap: "The closing line of the lecture is that maps changed how we see the world. Listen right to the end - the final sentence holds the answer.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about the history of maps. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "The oldest maps we know of were drawn on clay tablets in Babylon, more than three thousand years ago. Only later did people begin drawing maps on stone, and later still on animal skins." },
        { t: "speech", sp: "m", text: "In ancient Greece, map-making became more scientific. The astronomer Ptolemy drew a map of the known world and wrote a famous book about geography, which travellers used for over a thousand years." },
        { t: "speech", sp: "m", text: "During the Middle Ages, religion shaped the making of maps. Many maps placed the city of Jerusalem in the very centre of the world. A few maps put Rome or Mecca in the centre, but Jerusalem was the usual choice." },
        { t: "speech", sp: "m", text: "Printing changed map-making for ever. The first printed maps appeared in the fifteenth century. Before that, every map was drawn by hand, and hand-drawn maps were still common in the sixteenth century." },
        { t: "speech", sp: "m", text: "In 1569, the Dutch map-maker Mercator produced his famous world map. It was designed mainly to help sailors, who could plot straight lines for their journeys. It was not intended for schools or for travellers on land." },
        { t: "speech", sp: "m", text: "In the 1700s, the Cassini family completed something entirely new: the first accurate map of a whole country, France. Earlier map-makers had mapped parts of Italy and Spain, but no one had covered a whole country before." },
        { t: "speech", sp: "m", text: "In Britain, the Ordnance Survey was founded in 1791. Its job was to make maps for the army, after soldiers found that they did not know the land well enough. It was not set up for tourists or for farmers." },
        { t: "speech", sp: "m", text: "In the twentieth century, photographs taken from aeroplanes gave map-makers a completely new view of the land from above. Satellites only began to help much later, in the second half of the century." },
        { t: "speech", sp: "m", text: "Today, almost everyone carries a map on their phone. These digital maps are updated with data from satellites circling the Earth. Drones are useful too, but only for small local areas." },
        { t: "speech", sp: "m", text: "So maps have travelled from clay tablets to the phones in our pockets. I call them tools that changed how we see the world. Thank you." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

const LISTENING_16 = {
  id: "listening-16",
  title: "Listening Test 4",
  sections: [
    {
      no: 1, range: [1, 10], title: "Enrolling at a gym",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the enrolment form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "FitLife Gym - Enrolment Form" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "What is the man's main reason for joining the gym?", opts: ["to train for a marathon", "to lose weight", "to learn to swim"], a: 1, trap: "He mentions marathon training only as an idea he has dropped, and he can already swim. His real reason for joining is to lose weight.", anchor: 5 },
        { n: 2, type: "mcq", q: "Which membership does he choose?", opts: ["a monthly membership", "an annual membership", "a student membership"], a: 0, trap: "The annual membership works out cheaper, but he cannot pay it all at once, and he is not a student. He chooses the monthly membership.", anchor: 7 },
        { n: 3, type: "mcq", q: "When will he usually use the gym?", opts: ["early in the morning", "at lunchtime", "in the evening"], a: 0, trap: "The gym is very busy in the evenings and his lunch break is too short. He plans to come early in the morning, before work.", anchor: 9 },
        { n: 4, type: "mcq", q: "Which class is included free in his membership?", opts: ["yoga", "spinning", "Pilates"], a: 2, trap: "The spinning classes are already full and yoga costs extra. Pilates is the class included free in his membership.", anchor: 10 },
        { n: 5, type: "text", label: "Member surname:", a: ["whitfield"], trap: "The surname is spelled out letter by letter: W-H-I-T-F-I-E-L-D. Write exactly the spelling you hear.", anchor: 11 },
        { n: 6, type: "text", label: "Membership start date: ______ March", a: ["3rd", "3"], trap: "His induction session is on the 1st of March, but the membership itself starts on the 3rd. The form asks for the membership start date.", anchor: 12 },
        { n: 7, type: "text", label: "Mobile number: 07891 204 ______", a: ["517"], trap: "Only the last three digits are missing from the form. Listen to the end of the number he gives: 517.", anchor: 13 },
        { n: 8, type: "text", label: "Monthly fee (£):", a: ["32", "£32"], trap: "The £25 he pays today is a one-off joining fee. The monthly fee, paid every month, is £32.", anchor: 14 },
        { n: 9, type: "text", label: "Induction session: Studio ______", a: ["2"], trap: "Studio 1 is where the yoga classes are held. His induction session is in Studio 2.", anchor: 15 },
        { n: 10, type: "text", label: "Free item to collect at reception: a ______", a: ["towel"], trap: "He collects two things at reception: his membership card and a free towel. The form asks for the free item - the towel.", anchor: 16 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a man and a receptionist at a gym. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "f", text: "Good afternoon, FitLife Gym. How can I help you?" },
        { t: "speech", sp: "m", text: "Hello. I would like to join the gym, please. At first I thought about training for a marathon, but I have given up that idea. I can already swim quite well, so really my main aim is to lose weight." },
        { t: "speech", sp: "f", text: "Of course. We have three kinds of membership. The annual one works out cheaper per month, and there is a student membership too." },
        { t: "speech", sp: "m", text: "I am not a student, and I cannot pay for a whole year at once, so I will take the monthly membership, please." },
        { t: "speech", sp: "f", text: "Most members come in the evening, but it does get very busy then. When would you like to train?" },
        { t: "speech", sp: "m", text: "My lunch break is too short, and evenings are difficult for me. I will come early in the morning, before work." },
        { t: "speech", sp: "f", text: "That is a quiet time. With the monthly membership, one class is free. The spinning classes are full at the moment, and yoga costs extra, but Pilates is included free." },
        { t: "speech", sp: "m", text: "Pilates sounds good. My name is Mark Whitfield - that is W, H, I, T, F, I, E, L, D." },
        { t: "speech", sp: "f", text: "Thank you. Your induction session is on the first of March, and your membership itself starts on the third of March." },
        { t: "speech", sp: "m", text: "My mobile number is oh seven eight nine one, two oh four, five one seven." },
        { t: "speech", sp: "f", text: "Today you pay a joining fee of twenty-five pounds, just once. After that, the monthly fee is thirty-two pounds." },
        { t: "speech", sp: "f", text: "Your induction is in Studio 2, upstairs. Studio 1, next door, is used for yoga." },
        { t: "speech", sp: "f", text: "When you arrive, please collect your membership card at reception, and we will also give you a free towel." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about a wildlife park",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "Which area of the park is described in each statement? Choose A (the safari drive), B (the walk-through aviary) or C (the nocturnal house) next to Questions 16-20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "When did the wildlife park first open?", opts: ["in 1985", "in 1998", "in 2007"], a: 1, trap: "The land was bought in 1985 and the lake was added in 2007. The park itself first opened to visitors in 1998.", anchor: 4 },
        { n: 12, type: "mcq", q: "What is the newest attraction at the park?", opts: ["the giraffe platform", "the wolf enclosure", "the butterfly house"], a: 2, trap: "The giraffe platform was built five years ago and the wolf enclosure two years ago. The butterfly house opened only last month, so it is the newest.", anchor: 5 },
        { n: 13, type: "mcq", q: "How often does the safari bus leave?", opts: ["every 20 minutes", "every 30 minutes", "every 45 minutes"], a: 1, trap: "Twenty minutes is how long the bus tour itself lasts, and forty-five minutes is the gap in winter. At this time of year the bus leaves every thirty minutes.", anchor: 6 },
        { n: 14, type: "mcq", q: "Children under five", opts: ["pay half price.", "enter free.", "need a special ticket."], a: 1, trap: "Half price is the rate for children aged five to fifteen. Children under five do not pay at all - they enter free.", anchor: 7 },
        { n: 15, type: "mcq", q: "At this time of year, the park closes at", opts: ["5 p.m.", "6 p.m.", "7 p.m."], a: 0, trap: "Seven o'clock is the summer closing time and six is used in spring. At this time of year, in the autumn, the park closes at five.", anchor: 8 },
        { n: 16, type: "match", q: "the area where visitors can watch owls sleeping during the day", opts: ["the safari drive", "the walk-through aviary", "the nocturnal house"], a: 2, trap: "Owls sleep in the daytime, and you can watch them in the darkened nocturnal house. The aviary holds daytime birds instead.", anchor: 10 },
        { n: 17, type: "match", q: "the area where parrots fly freely around the visitors", opts: ["the safari drive", "the walk-through aviary", "the nocturnal house"], a: 1, trap: "The parrots fly freely around visitors in the walk-through aviary. On the safari drive, visitors stay inside their cars.", anchor: 9 },
        { n: 18, type: "match", q: "the area where visitors must stay in their cars to watch the lions", opts: ["the safari drive", "the walk-through aviary", "the nocturnal house"], a: 0, trap: "Visitors stay in their cars on the safari drive, where the lions are. Everywhere else in the park, people walk.", anchor: 9 },
        { n: 19, type: "match", q: "the only area that closes early, at 4 p.m.", opts: ["the safari drive", "the walk-through aviary", "the nocturnal house"], a: 1, trap: "The whole park closes at five, but one area closes an hour earlier, at four - the walk-through aviary.", anchor: 9 },
        { n: 20, type: "match", q: "the area where photography is not allowed", opts: ["the safari drive", "the walk-through aviary", "the nocturnal house"], a: 2, trap: "Photography is banned in the nocturnal house because camera flashes frighten the animals there. Photos are welcome in the other two areas.", anchor: 10 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about a wildlife park. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "f", text: "Welcome to Green Valley Wildlife Park. The land here was bought in 1985, but the park itself first opened to visitors in 1998. The lake in the middle was added later, in 2007." },
        { t: "speech", sp: "f", text: "Our newest attraction is the butterfly house, which opened only last month. The giraffe platform was built five years ago, and the wolf enclosure two years ago." },
        { t: "speech", sp: "f", text: "The safari bus leaves every thirty minutes, and the tour itself lasts about twenty minutes. In winter, the buses run less often, every forty-five minutes." },
        { t: "speech", sp: "f", text: "Tickets: adults pay twenty pounds, children from five to fifteen pay half price, and children under five enter free." },
        { t: "speech", sp: "f", text: "In summer we close at seven, and in spring at six. At this time of year, in the autumn, we close earlier, at five o'clock." },
        { t: "speech", sp: "f", text: "Now, the three main areas. On the safari drive, you stay in your car to watch the lions. In the walk-through aviary, parrots fly freely around you - but please note, the aviary closes early, at four o'clock." },
        { t: "speech", sp: "f", text: "Finally, the nocturnal house is kept dark inside, so you can watch the owls sleeping during the day. Remember, photography is not allowed in the nocturnal house, because the flash frightens the animals." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Discussing a psychology experiment",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who is responsible for each task? Choose A (James, the student), B (Dr Ellis, the tutor) or C (Priya, another student) next to Questions 26-30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "James's experiment is about how ______ affects memory.", opts: ["music", "sleep", "exercise"], a: 1, trap: "Music was his first idea and exercise is another topic he finds interesting. The experiment he is actually doing studies how sleep affects memory.", anchor: 4 },
        { n: 22, type: "mcq", q: "Who will take part in the experiment?", opts: ["children", "university students", "office workers"], a: 1, trap: "Children would need special permission and office workers were hard to contact. The participants will be university students from his own department.", anchor: 6 },
        { n: 23, type: "mcq", q: "How many participants does James plan to use?", opts: ["twenty", "forty", "sixty"], a: 1, trap: "Twenty would be too few to trust the results and sixty is more than he can manage. His agreed number is forty participants.", anchor: 7 },
        { n: 24, type: "mcq", q: "Where will the experiment take place?", opts: ["in a school classroom", "in the psychology laboratory", "online"], a: 1, trap: "An online study was his first plan and a classroom was suggested by a friend. In the end he will use the psychology laboratory in his department.", anchor: 9 },
        { n: 25, type: "mcq", q: "What will the participants do first?", opts: ["take a memory test", "complete a questionnaire about their sleep habits", "play a word game"], a: 1, trap: "The memory test is the main task, but it comes second. First, the participants complete a questionnaire about their sleep habits.", anchor: 10 },
        { n: 26, type: "match", q: "designing the questionnaire", opts: ["James, the student", "Dr Ellis, the tutor", "Priya, another student"], a: 0, trap: "James says he has already designed the questionnaire himself. The tutor only gave him advice about it.", anchor: 11 },
        { n: 27, type: "match", q: "booking the laboratory", opts: ["James, the student", "Dr Ellis, the tutor", "Priya, another student"], a: 1, trap: "James asks the tutor to book the laboratory, and Dr Ellis agrees to do it herself. Only staff can make the booking.", anchor: 12 },
        { n: 28, type: "match", q: "recruiting the participants", opts: ["James, the student", "Dr Ellis, the tutor", "Priya, another student"], a: 2, trap: "Priya has offered to recruit the participants from her seminar group. James will be busy running the experiment itself.", anchor: 12 },
        { n: 29, type: "match", q: "entering the results into the computer", opts: ["James, the student", "Dr Ellis, the tutor", "Priya, another student"], a: 0, trap: "In the same sentence, Priya is given the presentation. Entering the results into the computer is James's own job - do not swap them.", anchor: 13 },
        { n: 30, type: "match", q: "presenting the findings to the class", opts: ["James, the student", "Dr Ellis, the tutor", "Priya, another student"], a: 2, trap: "Priya will present the findings to the class. James's part in that sentence is entering the results, not presenting them.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear a student, James, talking to his tutor about a psychology experiment. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "m", text: "My experiment is about how sleep affects memory. My first idea was music and memory, and exercise is interesting too, but sleep is the topic I have chosen." },
        { t: "speech", sp: "f", text: "Good. And who will take part in it?" },
        { t: "speech", sp: "m", text: "University students from my own department. Children would need special permission, and office workers were too hard to contact." },
        { t: "speech", sp: "m", text: "I plan to use forty participants. Twenty would be too few, and sixty is more than I can manage on my own." },
        { t: "speech", sp: "f", text: "Where will you run the experiment?" },
        { t: "speech", sp: "m", text: "In the psychology laboratory here. At first I thought of doing it online, and a friend suggested a school classroom, but the laboratory is best." },
        { t: "speech", sp: "m", text: "First, the participants complete a questionnaire about their sleep habits. Only after that do they take the memory test." },
        { t: "speech", sp: "m", text: "I have already designed the questionnaire myself. Dr Ellis, could you book the laboratory for me? Only staff can book it." },
        { t: "speech", sp: "f", text: "Yes, I will book the laboratory myself. And Priya has offered to recruit the participants from her seminar group." },
        { t: "speech", sp: "m", text: "Thank you. I will enter all the results into the computer, and Priya will present the findings to the class at the end of term." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: Urban green spaces",
      groups: [
        { range: [31, 35], type: "text", instr: "Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "Urban Green Spaces - Lecture Notes" },
        { range: [36, 40], type: "text", instr: "Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "Urban Green Spaces - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "The first public park in Britain opened in the year ______.", a: ["1847"], trap: "Before 1847, green land in towns was private or belonged to the royal family. The first park open to everyone, Birkenhead Park, opened in 1847.", anchor: 4 },
        { n: 32, type: "text", label: "Green spaces can lower a city's temperature by up to ______ degrees.", a: ["4", "four"], trap: "Some newspapers claim seven degrees, but careful scientific studies show the real figure is up to four degrees.", anchor: 5 },
        { n: 33, type: "text", label: "Trees clean the air by absorbing ______ dioxide.", a: ["carbon"], trap: "The lecturer names two gases: nitrogen dioxide from traffic, and the gas trees absorb in large amounts - carbon dioxide. The note asks for the gas that goes before 'dioxide' in the absorbing phrase, which is carbon.", anchor: 6 },
        { n: 34, type: "text", label: "People living near green spaces report lower levels of ______.", a: ["stress"], trap: "The research is not only about fitness. The clearest finding is that people near green spaces report lower levels of stress.", anchor: 7 },
        { n: 35, type: "text", label: "Hospital patients recovered faster when their rooms had a view of ______.", a: ["trees"], trap: "Patients facing a brick wall recovered more slowly. It was the patients with a view of trees who got better faster.", anchor: 8 },
        { n: 36, type: "text", label: "Rooftop gardens can reduce a building's ______ costs.", a: ["heating"], trap: "Cooling costs do fall a little in summer, but the lecturer says the biggest saving is on heating in winter. The note follows his main point: heating.", anchor: 9 },
        { n: 37, type: "text", label: "Community gardens let city residents grow their own ______.", a: ["vegetables"], trap: "Flowers are grown in community gardens too, but the lecturer stresses that most people use them to grow their own vegetables.", anchor: 10 },
        { n: 38, type: "text", label: "Green corridors allow ______ to move safely through a city.", a: ["wildlife"], trap: "Cyclists and walkers use green corridors as well, but their original purpose is to let wildlife move safely through the city.", anchor: 11 },
        { n: 39, type: "text", label: "Singapore describes itself as a 'city in a ______'.", a: ["garden"], trap: "Singapore is famous for its gardens, and its official description of itself is 'a city in a garden'. Do not write 'park' - the word used is garden.", anchor: 12 },
        { n: 40, type: "text", label: "The lecturer calls green spaces 'the ______ of the city'.", a: ["lungs"], trap: "The very last line of the lecture holds the answer: he calls green spaces the lungs of the city. Listen right to the end.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about urban green spaces. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "Good morning. Today I want to talk about urban green spaces. The first public park in Britain, Birkenhead Park, opened in 1847. Before that, green land in towns was private, or it belonged to the royal family." },
        { t: "speech", sp: "m", text: "Green spaces cool our cities. Some newspapers claim they lower the temperature by seven degrees, but careful scientific studies show the real figure is up to four degrees on a hot day." },
        { t: "speech", sp: "m", text: "Trees also clean the air. Traffic produces harmful gases such as nitrogen dioxide, but trees absorb large amounts of carbon dioxide and trap dust on their leaves." },
        { t: "speech", sp: "m", text: "There are health benefits too. Research shows that people who live near green spaces report lower levels of stress than people in built-up areas." },
        { t: "speech", sp: "m", text: "In one famous study, hospital patients whose rooms had a view of trees recovered faster than patients who faced a brick wall." },
        { t: "speech", sp: "m", text: "Green roofs help buildings as well. A rooftop garden reduces cooling costs a little in summer, but the biggest saving is on heating in winter, because the soil keeps the warmth in." },
        { t: "speech", sp: "m", text: "Community gardens are popular in many cities. Some people grow flowers there, but most residents use them to grow their own vegetables." },
        { t: "speech", sp: "m", text: "Cities are also building green corridors - lines of trees and grass that link one park to another. Cyclists enjoy them, but their main purpose is to allow wildlife to move safely through the city." },
        { t: "speech", sp: "m", text: "Perhaps the best example is Singapore, which describes itself proudly as a city in a garden." },
        { t: "speech", sp: "m", text: "To sum up, green spaces cool the air, clean it, and make us healthier. That is why I call them the lungs of the city. Thank you." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

const LISTENING_IDP_10 = {
  id: "listening-idp-10",
  title: "Listening Test 10",
  sections: [
    {
      no: 1, range: [1, 10], title: "Booking an airport transfer",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the booking form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "Airport Transfer - Booking Form" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "At which airport does the man's flight arrive?", opts: ["Heathrow", "Gatwick", "Stansted"], a: 1, trap: "He looked at Heathrow transfers because his sister lives near there, and Stansted was cheaper, but his own plane lands at Gatwick.", anchor: 5 },
        { n: 2, type: "mcq", q: "Which vehicle does he book?", opts: ["a standard car", "a minibus", "an executive car"], a: 1, trap: "A standard car is too small for six people and the executive car is too expensive. With six passengers, he books the minibus.", anchor: 7 },
        { n: 3, type: "mcq", q: "What time does his flight land?", opts: ["10.20", "11.45", "1.05"], a: 1, trap: "The plane leaves at 10.20 and the later flight at 1.05 was full. His flight lands at 11.45.", anchor: 9 },
        { n: 4, type: "mcq", q: "How will he pay for the transfer?", opts: ["in cash to the driver", "by card online now", "by bank transfer"], a: 1, trap: "Cash to the driver is possible, and a bank transfer takes two days. He chooses to pay by card online now.", anchor: 11 },
        { n: 5, type: "text", label: "Passenger surname:", a: ["feld"], trap: "The surname is spelled out letter by letter: F-E-L-D. Write exactly the spelling you hear.", anchor: 13 },
        { n: 6, type: "text", label: "Flight number: BA ______", a: ["2490"], trap: "BA 2940 is the number of his return flight. The flight he is booking the transfer for is BA 2490.", anchor: 15 },
        { n: 7, type: "text", label: "Number of passengers:", a: ["6", "six"], trap: "He counts four adults and two children. Added together, that makes six passengers in total.", anchor: 17 },
        { n: 8, type: "text", label: "Date of transfer: ______ July", a: ["23rd", "23"], trap: "He made the booking on the 3rd of July, but the transfer itself is on the 23rd, the day his flight arrives.", anchor: 19 },
        { n: 9, type: "text", label: "Hotel: ______ Hotel", a: ["seaview"], trap: "The Cliff Hotel was his first choice but it was full. The family is staying at the Seaview Hotel instead.", anchor: 21 },
        { n: 10, type: "text", label: "Total price (£):", a: ["86", "£86"], trap: "£54 is the price of a standard car and £120 is the executive car. The minibus he books costs £86 in total.", anchor: 22 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a man and a woman at an airport transfer company. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "f", text: "Good afternoon, City Transfers. How can I help you?" },
        { t: "speech", sp: "m", text: "Hello. I need to book a transfer from the airport, please. My flight arrives at Gatwick. I first looked at Heathrow, because my sister lives near there, and Stansted was a bit cheaper, but my plane lands at Gatwick." },
        { t: "speech", sp: "f", text: "Of course. We have a standard car, a minibus, or an executive car. The standard car takes four passengers, and the executive car is our most expensive option." },
        { t: "speech", sp: "m", text: "There are six of us travelling, so a standard car is too small, and the executive car costs too much. The minibus is the right choice." },
        { t: "speech", sp: "f", text: "And what time does your flight land?" },
        { t: "speech", sp: "m", text: "The plane leaves at twenty past ten, and it lands at eleven forty-five. The later flight, at five past one, was already full." },
        { t: "speech", sp: "f", text: "You can pay in cash to the driver, or by bank transfer, but that takes two days to reach us." },
        { t: "speech", sp: "m", text: "I will pay by card online now, if that is all right. It is quicker than a transfer, and I never carry much cash." },
        { t: "speech", sp: "f", text: "Certainly. Can I take your name, please?" },
        { t: "speech", sp: "m", text: "My name is Marcus Feld - that is F, E, L, D." },
        { t: "speech", sp: "f", text: "And the flight number?" },
        { t: "speech", sp: "m", text: "It is BA 2490 - two, four, nine, oh. My return flight is BA 2940, but you only need the arrival one." },
        { t: "speech", sp: "f", text: "How many passengers will there be, including you?" },
        { t: "speech", sp: "m", text: "Six of us in total - four adults and two children." },
        { t: "speech", sp: "f", text: "And the date of the transfer?" },
        { t: "speech", sp: "m", text: "I am booking today, the third of July, but we arrive on the twenty-third of July." },
        { t: "speech", sp: "f", text: "Where are you staying?" },
        { t: "speech", sp: "m", text: "At the Seaview Hotel. We tried the Cliff Hotel first, but it was completely full." },
        { t: "speech", sp: "f", text: "That is booked. A standard car would have been fifty-four pounds, and the executive car is one hundred and twenty, but your minibus is eighty-six pounds in total - £86." },
        { t: "speech", sp: "f", text: "The driver will wait at arrivals with a board showing your name. I will send the details to your email address now." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about a town library refurbishment",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "Where is each room now? Choose A (on the ground floor), B (on the first floor) or C (in the new extension) next to Questions 16-20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "When did the library close for refurbishment?", opts: ["last January", "last March", "last June"], a: 1, trap: "The plan was to close in January, but the builders started late. The library actually closed in March, and June is when it reopened.", anchor: 4 },
        { n: 12, type: "mcq", q: "How much did the refurbishment cost in total?", opts: ["£1.2 million", "£2.5 million", "£4 million"], a: 1, trap: "£1.2 million was the original budget and a brand-new library would have cost over £4 million. The final cost of the refurbishment was £2.5 million.", anchor: 5 },
        { n: 13, type: "mcq", q: "The library now opens", opts: ["on Sundays.", "on Saturday evenings.", "early in the morning."], a: 0, trap: "Saturday evenings and early mornings were both discussed but rejected because of staffing. For the first time, the library now opens on Sundays.", anchor: 6 },
        { n: 14, type: "mcq", q: "What is now free at the library?", opts: ["using the computers", "printing", "hiring rooms"], a: 0, trap: "Printing still costs ten pence a page and room hire charges stay the same. Using the computers is the thing that is now free.", anchor: 7 },
        { n: 15, type: "mcq", q: "How many books can ordinary members now borrow at one time?", opts: ["eight", "twelve", "twenty"], a: 1, trap: "Eight was the old limit, and twenty is only for teachers with a school card. Ordinary members can now borrow twelve books at a time.", anchor: 8 },
        { n: 16, type: "match", q: "the children's library", opts: ["on the ground floor", "on the first floor", "in the new extension"], a: 0, trap: "The children's library has moved down to the ground floor, next to the main entrance - it is no longer upstairs.", anchor: 9 },
        { n: 17, type: "match", q: "the café", opts: ["on the ground floor", "on the first floor", "in the new extension"], a: 0, trap: "The café is also on the ground floor, in the old reading room. Do not confuse it with the study room upstairs.", anchor: 9 },
        { n: 18, type: "match", q: "the quiet study room", opts: ["on the ground floor", "on the first floor", "in the new extension"], a: 1, trap: "The quiet study room is upstairs on the first floor, away from the noise of the café below.", anchor: 10 },
        { n: 19, type: "match", q: "the computer suite", opts: ["on the ground floor", "on the first floor", "in the new extension"], a: 1, trap: "The computer suite is on the first floor too, next to the study room - not in the new extension.", anchor: 10 },
        { n: 20, type: "match", q: "the local history archive", opts: ["on the ground floor", "on the first floor", "in the new extension"], a: 2, trap: "The local history archive is the one room in the new extension at the back of the building.", anchor: 11 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about the refurbishment of a town library. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "f", text: "Good morning, everyone. I am very pleased to welcome you back to Mill Road Library. We had planned to close in January, but the builders started late, so we closed last March in the end. We reopened in June, and everything is now finished." },
        { t: "speech", sp: "f", text: "People often ask about the money. The original budget was one point two million pounds, but the final cost was two point five million pounds - £2.5 million. A completely new library would have cost over four million, so we are happy with that." },
        { t: "speech", sp: "f", text: "Our opening hours have changed too. We talked about opening on Saturday evenings, and about opening early in the morning, but we do not have the staff for either. Instead, for the first time, we now open on Sundays, from ten until four." },
        { t: "speech", sp: "f", text: "Some charges have changed. Using the computers is now completely free. Printing still costs ten pence a page, I am afraid, and the charges for hiring rooms stay the same as before." },
        { t: "speech", sp: "f", text: "With a normal membership card, you can now borrow twelve books at one time. The old limit was eight. Teachers with a school card can borrow twenty, but that is a special card." },
        { t: "speech", sp: "f", text: "Now let me tell you where everything is. The children's library has moved to the ground floor, next to the main entrance. The café is on the ground floor too, in the old reading room." },
        { t: "speech", sp: "f", text: "Upstairs, on the first floor, you will find the quiet study room, and right next to it is the computer suite." },
        { t: "speech", sp: "f", text: "And finally, the local history archive is in the new extension, at the back of the building, where it has much more space than before." },
        { t: "speech", sp: "f", text: "We also have a team of volunteers who can help you find books and use the computers. Just ask at the desk. Thank you for coming, and enjoy the new library." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Discussing a science fair project",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who will do each task? Choose A (Lena), B (Omar) or C (both of them) next to Questions 26-30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "The students' science fair project is about", opts: ["making a model volcano.", "testing water filters.", "building a weather station."], a: 1, trap: "The volcano was last year's project and the weather station was rejected because the equipment costs too much. Their project this year tests water filters.", anchor: 4 },
        { n: 22, type: "mcq", q: "The main thing they want to test is whether the filters remove", opts: ["colour from the water.", "bacteria from the water.", "sand from the water."], a: 1, trap: "All the filters remove sand, and colour is easy to see with the eye. The real question they are testing is whether the filters remove bacteria.", anchor: 5 },
        { n: 23, type: "mcq", q: "Where will they collect their water samples?", opts: ["from the school pond", "from the river", "from the swimming pool"], a: 1, trap: "The school pond has dried up and the swimming pool water is already treated. They will collect their samples from the river behind the school.", anchor: 6 },
        { n: 24, type: "mcq", q: "When is the science fair?", opts: ["this Monday", "on Friday next week", "at the end of term"], a: 1, trap: "Monday is the deadline for their poster designs, and the end of term is when prizes are given. The fair itself is on Friday next week.", anchor: 7 },
        { n: 25, type: "mcq", q: "As well as the display, their teacher wants", opts: ["a written report.", "a poster only.", "a video of the project."], a: 0, trap: "A poster on its own is not enough, and a video is only optional. Mrs Khan also wants a written report.", anchor: 8 },
        { n: 26, type: "match", q: "building the three filters", opts: ["Lena", "Omar", "both of them"], a: 0, trap: "Lena says she will build the three filters herself. Omar's job in the same sentence is collecting the water samples - do not swap them.", anchor: 9 },
        { n: 27, type: "match", q: "collecting the water samples", opts: ["Lena", "Omar", "both of them"], a: 1, trap: "Collecting the samples on Sunday is Omar's task, mentioned together with Lena building the filters.", anchor: 9 },
        { n: 28, type: "match", q: "writing the introduction", opts: ["Lena", "Omar", "both of them"], a: 2, trap: "The introduction is the one job they agree to write together. Most other tasks belong to one person only.", anchor: 10 },
        { n: 29, type: "match", q: "drawing the results chart", opts: ["Lena", "Omar", "both of them"], a: 1, trap: "Omar will draw the results chart because he is better at graphs. Lena does not do this task.", anchor: 10 },
        { n: 30, type: "match", q: "giving the main talk at the fair", opts: ["Lena", "Omar", "both of them"], a: 0, trap: "Omar will stand with her and answer questions about the chart, but the main talk itself is Lena's job.", anchor: 11 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two students, Lena and Omar, discussing their science fair project. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "f2", text: "So, our science fair project is about testing water filters. I wanted to make a model volcano at first, but we did that last year. Omar suggested building a weather station, but the equipment costs too much, so water filters it is." },
        { t: "speech", sp: "m2", text: "Right. We want to test whether the filters remove bacteria from river water. They all remove sand, of course, and you can see the colour change with your eyes, but bacteria is the real question." },
        { t: "speech", sp: "m2", text: "We will collect the samples from the river behind the school. The school pond has dried up this summer, and the swimming pool water is already treated, so the river is the best place." },
        { t: "speech", sp: "f2", text: "The fair itself is on Friday next week. Our poster designs have to be ready this Monday, and the prizes are given at the end of term, but the fair is definitely Friday next week." },
        { t: "speech", sp: "m2", text: "And remember, Mrs Khan said a poster on its own is not enough - she wants a written report as well. A video is optional, only if we have time at the end." },
        { t: "speech", sp: "f2", text: "OK, the jobs. I will build the three filters this weekend, and Omar, you will collect the water samples on Sunday." },
        { t: "speech", sp: "m2", text: "Agreed. We will write the introduction together, and I will draw the results chart, because I am better at graphs." },
        { t: "speech", sp: "f2", text: "On the day, I will give the main talk. Omar will stand with me and answer questions about the chart." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: Glaciers",
      groups: [
        { range: [31, 35], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "Glaciers - Lecture Notes" },
        { range: [36, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "Glaciers - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "Glaciers are found on every continent except ______.", a: ["australia"], trap: "Africa and South America both have glaciers, high in their mountains. Australia is the one continent with no glaciers at all.", anchor: 4 },
        { n: 32, type: "text", label: "A glacier is a large mass of ______ that moves very slowly.", a: ["ice"], trap: "Snow is what falls and collects, but once it is pressed together the glacier itself is a mass of ice. The note asks what the glacier is made of.", anchor: 5 },
        { n: 33, type: "text", label: "Fallen snow is squeezed by its own ______ until it turns into ice.", a: ["weight"], trap: "Cold temperatures keep the snow frozen, but it is the weight of the snow above that squeezes the lower layers into ice.", anchor: 6 },
        { n: 34, type: "text", label: "The front edge of a glacier is called its ______.", a: ["snout"], trap: "The top of a glacier is its surface and the sides are its walls. The special name for the front edge is the snout.", anchor: 7 },
        { n: 35, type: "text", label: "Pieces of a glacier that break off into the sea become ______.", a: ["icebergs", "iceberg"], trap: "The pieces drift for hundreds of kilometres after they break off, but the name the lecture gives to pieces that break into the sea is icebergs.", anchor: 8 },
        { n: 36, type: "text", label: "A glacier usually moves faster in the ______ than in winter.", a: ["summer"], trap: "Many people guess spring, when the snow melts. The lecture says meltwater under the ice in summer helps the glacier slide, so summer is the fastest season.", anchor: 9 },
        { n: 37, type: "text", label: "Glacier lakes are famous for their bright ______ colour.", a: ["blue"], trap: "People often expect the lakes to look green. Because of the fine rock powder in the water, their colour is a bright blue.", anchor: 10 },
        { n: 38, type: "text", label: "The largest glacier in the world is in ______.", a: ["antarctica"], trap: "The longest glacier in Europe is in Switzerland, but the largest glacier on Earth, the Lambert Glacier, is in Antarctica.", anchor: 11 },
        { n: 39, type: "text", label: "Glaciers store about ______ per cent of the world's fresh water.", a: ["70", "seventy"], trap: "Seventy per cent sounds too high, and students often write the smaller figure for rivers and lakes. The lecture gives seventy per cent for glaciers.", anchor: 12 },
        { n: 40, type: "text", label: "Scientists judge a glacier's health by its mass ______.", a: ["balance"], trap: "The closing term of the lecture is mass balance - the difference between the snow a glacier gains and the ice it loses. Listen right to the end for it.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about glaciers. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "Good morning. Today we are going to look at glaciers. Glaciers are found on every continent except Australia. Even Africa and South America have them, high up in their mountain ranges." },
        { t: "speech", sp: "m", text: "So what is a glacier? Put simply, it is a large mass of ice that moves very slowly downhill under its own weight. Snow falls, collects, and over many years becomes this river of ice." },
        { t: "speech", sp: "m", text: "How does snow become ice? Fallen snow is squeezed by its own weight, layer upon layer, until the soft snow is pressed into solid ice. The cold keeps it frozen, but the weight does the squeezing." },
        { t: "speech", sp: "m", text: "A glacier has different parts. The top is the surface, and the sides are called walls. The front edge of the glacier, where it ends, has a special name: it is called the snout." },
        { t: "speech", sp: "m", text: "Where a glacier meets the sea, pieces of ice break off with a loud crack. These pieces float away as icebergs, and some of them drift for hundreds of kilometres." },
        { t: "speech", sp: "m", text: "Glaciers do not move at the same speed all year. In summer, water from melting ice runs underneath the glacier and helps it slide, so a glacier usually moves faster in the summer than in winter." },
        { t: "speech", sp: "m", text: "The water that melts from glaciers collects in lakes. These lakes are famous for their bright blue colour - not green, as many visitors expect. The colour comes from fine rock powder in the water." },
        { t: "speech", sp: "m", text: "The largest glacier in the world is the Lambert Glacier, in Antarctica. It is over four hundred kilometres long. The longest glacier in Europe, in Switzerland, is tiny by comparison." },
        { t: "speech", sp: "m", text: "Glaciers matter to all of us because they store water. In fact, glaciers hold about seventy per cent - 70 per cent - of all the fresh water on Earth." },
        { t: "speech", sp: "m", text: "Finally, how do scientists judge whether a glacier is healthy? They study its mass balance - the difference between the snow it gains each winter and the ice it loses each summer. Thank you." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

const LISTENING_IDP_11 = {
  id: "listening-idp-11",
  title: "Listening Test 11",
  sections: [
    {
      no: 1, range: [1, 10], title: "Booking a birthday party venue",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the booking form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "Willow Hall - Party Booking Form" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "Who is the birthday party for?", opts: ["his daughter", "his mother", "his wife"], a: 1, trap: "His daughter had the idea for the party and his wife is organising the food, but the party itself is for his mother, who is turning seventy.", anchor: 5 },
        { n: 2, type: "mcq", q: "Which room does the man choose?", opts: ["the Garden Room", "the Oak Room", "the River Room"], a: 0, trap: "The River Room is too small and the Oak Room holds far more people than he needs and costs a lot more. He chooses the Garden Room.", anchor: 7 },
        { n: 3, type: "mcq", q: "On which day will the party be held?", opts: ["Friday", "Saturday", "Sunday"], a: 1, trap: "The venue is closed on Fridays, and on Sundays his mother visits family. Saturday is the day he books.", anchor: 9 },
        { n: 4, type: "mcq", q: "What entertainment does he book?", opts: ["a live band", "a DJ", "a magician"], a: 1, trap: "A live band would be too loud for his mother, and the magician is for children's parties. He books the DJ.", anchor: 11 },
        { n: 5, type: "text", label: "Name: Paul ______", a: ["hartley"], trap: "The surname is spelled out letter by letter: H-A-R-T-L-E-Y. Write exactly the spelling you hear.", anchor: 12 },
        { n: 6, type: "text", label: "Number of guests: ______", a: ["45"], trap: "Thirty is only the number of family members coming. The total number of guests is forty-five.", anchor: 14 },
        { n: 7, type: "text", label: "Date of party: Saturday ______ June", a: ["14th", "14"], trap: "The hall is also free on the seventh of June, but that date is too soon for them. The party is on the fourteenth.", anchor: 16 },
        { n: 8, type: "text", label: "Party starts at: ______ p.m.", a: ["7"], trap: "Most parties at the hall start at seven or eight, but eight would be too late for the older guests. His party starts at seven.", anchor: 18 },
        { n: 9, type: "text", label: "Deposit to pay today (£):", a: ["75", "£75"], trap: "Three hundred pounds is the total room hire charge. The deposit he must pay today is seventy-five pounds.", anchor: 19 },
        { n: 10, type: "text", label: "Extra equipment: ______ booth", a: ["photo"], trap: "The karaoke machine is already booked by another party that evening. The extra equipment he hires is the photo booth.", anchor: 21 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a man and a receptionist at a hall that can be hired for parties. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "f", text: "Good morning, Willow Hall. How can I help you?" },
        { t: "speech", sp: "m", text: "Hello. I am arranging a birthday party for my mother - she is turning seventy. My daughter had the idea, and my wife is organising the food, but I need to book a room." },
        { t: "speech", sp: "f", text: "Of course. We have three rooms. The River Room holds thirty people, the Oak Room holds eighty, and the Garden Room holds sixty." },
        { t: "speech", sp: "m", text: "The River Room is too small for us, and the Oak Room holds far more than we need, and it costs a lot more too. The Garden Room sounds perfect." },
        { t: "speech", sp: "f", text: "And which day were you thinking of? Please note that we are closed on Fridays." },
        { t: "speech", sp: "m", text: "Saturday, please. On Sunday my mother visits family, so Saturday is much better for everyone." },
        { t: "speech", sp: "f", text: "For entertainment, many people book our live band, or we have a DJ. We also have a magician, but he is really for children's parties." },
        { t: "speech", sp: "m", text: "A band would be too loud for my mother, I think. Let us book the DJ, please." },
        { t: "speech", sp: "m", text: "My name is Paul Hartley - that is H, A, R, T, L, E, Y." },
        { t: "speech", sp: "f", text: "Thank you, Mr Hartley. How many guests are you expecting?" },
        { t: "speech", sp: "m", text: "About forty-five guests in total. Thirty of them are family members, and the rest are my mother's friends." },
        { t: "speech", sp: "f", text: "And the date? The Garden Room is free on Saturday the seventh of June and on Saturday the fourteenth." },
        { t: "speech", sp: "m", text: "The fourteenth, please. The seventh is too soon for us to organise everything." },
        { t: "speech", sp: "f", text: "What time will the party start? Most parties here begin at seven or at eight." },
        { t: "speech", sp: "m", text: "Seven o'clock. Eight would be too late for some of the older guests." },
        { t: "speech", sp: "f", text: "That is fine. The room hire is three hundred pounds in total, but today I only need a deposit of seventy-five pounds." },
        { t: "speech", sp: "m", text: "No problem. Could we also hire the photo booth for the evening? I saw it on your website." },
        { t: "speech", sp: "f", text: "Yes, the photo booth is available that evening. The karaoke machine, I am afraid, is already booked by another party." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about a coastal path",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "Which place is described in each statement? Choose A (the harbour), B (the lighthouse) or C (the visitor centre) next to Questions 16-20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "How long is the full coastal path today?", opts: ["12 kilometres", "18 kilometres", "24 kilometres"], a: 1, trap: "The original path was twelve kilometres, and the twenty-four kilometre figure in old guidebooks included a ferry crossing that no longer exists. The full path today is eighteen kilometres.", anchor: 4 },
        { n: 12, type: "mcq", q: "When was the path officially opened?", opts: ["in 1985", "in 1998", "in 2010"], a: 1, trap: "Work on the path began in 1985, and the visitor centre was added in 2010. The path itself officially opened in 1998.", anchor: 5 },
        { n: 13, type: "mcq", q: "What does the speaker say about Low Cove beach?", opts: ["It has its own café.", "Dogs are not allowed on it.", "It can only be reached at low tide."], a: 2, trap: "The beach has no café - the nearest one is at the harbour - and dogs are welcome there all year. The key point is that you can only reach the beach at low tide.", anchor: 6 },
        { n: 14, type: "mcq", q: "How much does the printed guidebook cost?", opts: ["£4", "£6", "£8"], a: 1, trap: "The map leaflet is free, the children's activity pack costs four pounds and the hardback photo book is eight pounds. The printed guidebook costs six pounds.", anchor: 7 },
        { n: 15, type: "mcq", q: "Which part of the path is the most difficult?", opts: ["the harbour section", "the cliff steps section", "the woodland section"], a: 1, trap: "The harbour section is completely flat and the woodland section is gentle. The cliff steps section, with more than two hundred steps, is the most difficult part.", anchor: 8 },
        { n: 16, type: "match", label: "the place where the path begins", opts: ["the harbour", "the lighthouse", "the visitor centre"], a: 0, trap: "The path begins at the harbour. The lighthouse is halfway along the path, and the visitor centre is where the talk is being given - neither of those is the starting point.", anchor: 9 },
        { n: 17, type: "match", label: "the place where bicycles can be hired", opts: ["the harbour", "the lighthouse", "the visitor centre"], a: 2, trap: "Bicycles can be hired from the visitor centre. The speaker does not mention bicycle hire at the harbour or the lighthouse.", anchor: 10 },
        { n: 18, type: "match", label: "the place with a small museum inside", opts: ["the harbour", "the lighthouse", "the visitor centre"], a: 1, trap: "The small museum about the building's history is inside the lighthouse. The visitor centre has a desk and a shop, but no museum.", anchor: 10 },
        { n: 19, type: "match", label: "the place where boats leave for Seal Island", opts: ["the harbour", "the lighthouse", "the visitor centre"], a: 0, trap: "Boats to Seal Island leave from the harbour every hour in summer. They do not leave from the lighthouse or the visitor centre.", anchor: 11 },
        { n: 20, type: "match", label: "the place where guided walks start", opts: ["the harbour", "the lighthouse", "the visitor centre"], a: 2, trap: "All the guided walks start from the visitor centre at ten o'clock each morning - not from the harbour, where the path itself begins.", anchor: 11 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about a coastal path. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "f", text: "Good morning, and welcome to the Seabird Coastal Path. The full path is now eighteen kilometres long. The original path was only twelve kilometres, and some old guidebooks say twenty-four, but that figure included a ferry crossing that no longer exists." },
        { t: "speech", sp: "f", text: "Work on the path began back in 1985, and it officially opened in 1998. The visitor centre, where I am speaking to you now, was added much later, in 2010." },
        { t: "speech", sp: "f", text: "One of the prettiest places on the route is Low Cove beach. There is no café there - the nearest one is back at the harbour - and dogs are welcome on the beach all year. But be careful: you can only reach the beach at low tide, because at high tide the way down is under water." },
        { t: "speech", sp: "f", text: "Before you set off, you may want our printed guidebook. It costs six pounds from the visitor centre desk. The simple map leaflet is free, the children's activity pack is four pounds, and the hardback book of photographs is eight pounds." },
        { t: "speech", sp: "f", text: "Most of the path is easy walking. The harbour section is completely flat, and the woodland section is gentle, with only a few slopes. The hardest part is the cliff steps section, where you climb more than two hundred steps." },
        { t: "speech", sp: "f", text: "Now, some useful information about three places on the path. The path itself begins at the harbour, where the fishing boats come in." },
        { t: "speech", sp: "f", text: "If you want to explore on two wheels, bicycles can be hired from the visitor centre. And inside the lighthouse, halfway along the path, there is a small museum about its history." },
        { t: "speech", sp: "f", text: "Boats to Seal Island leave from the harbour every hour in summer. And if you would like a guided walk, all of our guided walks start from the visitor centre at ten o'clock each morning." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Discussing an internship report",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who is responsible for each task? Choose A (Sophie), B (Liam) or C (Sophie and Liam together) next to Questions 26-30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "Where did Sophie do her internship?", opts: ["at a hotel", "at a travel agency", "at a bank"], a: 1, trap: "Sophie applied to a hotel and to a bank, but in the end she spent her internship at a travel agency.", anchor: 4 },
        { n: 22, type: "mcq", q: "What was the main problem during Liam's internship?", opts: ["the long hours", "the low pay", "the distance from home"], a: 0, trap: "The pay was low, but Liam expected that, and the office was near his home, so distance was no problem. The real problem was the long hours.", anchor: 7 },
        { n: 23, type: "mcq", q: "Which part of the report will they write first?", opts: ["the introduction", "the description of the companies", "the conclusion"], a: 1, trap: "The introduction will be easier after the company descriptions are written, and the conclusion has to come last. They decide to start with the description of the companies.", anchor: 9 },
        { n: 24, type: "mcq", q: "When is the report due?", opts: ["on Monday", "on Wednesday", "on Friday"], a: 2, trap: "Sophie first thought the deadline was Monday, and on Wednesday they only show the tutor their outline. The report itself is due on Friday.", anchor: 11 },
        { n: 25, type: "mcq", q: "What will they include in the appendix?", opts: ["photographs of the offices", "copies of their timetables", "the interview notes"], a: 2, trap: "They cannot use the office photographs because the companies did not allow it, and their timetables are not very interesting. They decide to include the interview notes.", anchor: 13 },
        { n: 26, type: "match", label: "writing the section on skills learned", opts: ["Sophie", "Liam", "Sophie and Liam together"], a: 1, trap: "Liam says he will write the section on skills learned himself, in the same sentence where he offers to print the report.", anchor: 14 },
        { n: 27, type: "match", label: "preparing the graphs", opts: ["Sophie", "Liam", "Sophie and Liam together"], a: 0, trap: "Sophie offers to prepare the graphs because she is good at them. It is her task, not a shared one.", anchor: 15 },
        { n: 28, type: "match", label: "checking the references", opts: ["Sophie", "Liam", "Sophie and Liam together"], a: 2, trap: "There are a lot of references, so Sophie suggests they check them together. This is a shared task, not one person's job.", anchor: 17 },
        { n: 29, type: "match", label: "designing the title page", opts: ["Sophie", "Liam", "Sophie and Liam together"], a: 0, trap: "Sophie says she will design the title page herself, as she enjoys that kind of work. She mentions it together with the graphs.", anchor: 15 },
        { n: 30, type: "match", label: "printing and handing in the report", opts: ["Sophie", "Liam", "Sophie and Liam together"], a: 1, trap: "Printing the report and handing it in on Friday morning is Liam's job - he offers to do it in the same sentence as the skills section.", anchor: 14 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two students, Sophie and Liam, discussing the report they are writing about their internships. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "f2", text: "So, Liam, for the report we need to describe our internships first. I applied to a hotel and to a bank, but in the end I spent six weeks at a travel agency in the city centre." },
        { t: "speech", sp: "m2", text: "You were lucky with your company. Mine was fine, really, but the hours were a problem." },
        { t: "speech", sp: "f2", text: "Was the pay bad, then?" },
        { t: "speech", sp: "m2", text: "The pay was low, but I expected that, and the office was near my home, so the distance was no problem at all. The real problem was the long hours - sometimes ten hours a day." },
        { t: "speech", sp: "f2", text: "Right. Now, about the report itself. Shall we write the introduction first?" },
        { t: "speech", sp: "m2", text: "I think we should start with the description of the two companies. The introduction is much easier after that, and the conclusion has to come last, of course." },
        { t: "speech", sp: "f2", text: "Agreed. And remember, the deadline is Friday. I first wrote Monday in my diary, but the tutor changed it." },
        { t: "speech", sp: "m2", text: "Yes, Friday is the deadline. On Wednesday we only show the tutor our outline." },
        { t: "speech", sp: "f2", text: "What shall we put in the appendix? I took some photographs of the office." },
        { t: "speech", sp: "m2", text: "But the company said we cannot use photographs. And our timetables are not very interesting. Let us include the interview notes instead - the tutor said those were really valuable." },
        { t: "speech", sp: "m2", text: "For the remaining tasks: I will write the section on skills learned, and I can print the report and hand it in on Friday morning." },
        { t: "speech", sp: "f2", text: "Good. I will prepare the graphs, and I can design the title page as well - I enjoy that kind of work." },
        { t: "speech", sp: "m2", text: "And the references? There are quite a lot of them." },
        { t: "speech", sp: "f2", text: "Let us check the references together on Thursday - two pairs of eyes are better than one." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: The deep ocean",
      groups: [
        { range: [31, 35], type: "text", instr: "Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "The Deep Ocean - Lecture Notes" },
        { range: [36, 40], type: "text", instr: "Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "The Deep Ocean - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "The deep ocean begins at a depth of ______ metres.", a: ["200"], trap: "The sunlit zone is the part of the ocean above this depth. The deep ocean begins two hundred metres below the surface.", anchor: 4 },
        { n: 32, type: "text", label: "Below this depth, there is not enough ______ for plants to grow.", a: ["light"], trap: "The missing word is light. Below two hundred metres, there is not enough light for plants to grow, so no plants can survive there.", anchor: 5 },
        { n: 33, type: "text", label: "The giant squid has the largest ______ of any animal.", a: ["eyes"], trap: "The lecturer talks about the giant squid's size and strength, but the note asks about its eyes - the largest eyes of any animal on Earth.", anchor: 6 },
        { n: 34, type: "text", label: "At the very bottom, the water temperature is close to ______ degrees.", a: ["zero", "0"], trap: "Four degrees is the temperature at a depth of one thousand metres. At the very bottom of the ocean, the water is close to zero degrees.", anchor: 7 },
        { n: 35, type: "text", label: "Scientists explore the deep ocean in small submarines called ______.", a: ["submersibles"], trap: "The pressure at the bottom can crush an ordinary submarine. Scientists use special small submarines called submersibles, with walls of thick metal.", anchor: 8 },
        { n: 36, type: "text", label: "The deepest place on Earth is the Mariana ______.", a: ["trench"], trap: "The Pacific is the ocean where this place lies, and eleven kilometres is its depth. The name of the place is the Mariana Trench, so the missing word is Trench.", anchor: 9 },
        { n: 37, type: "text", label: "The trench is deeper than Mount ______ is tall.", a: ["everest"], trap: "The lecturer asks you to imagine Mount Everest, the world's highest mountain, standing at the bottom of the trench - its top would still be below the water.", anchor: 10 },
        { n: 38, type: "text", label: "Only ______ people have ever travelled to the bottom of the trench.", a: ["three", "3"], trap: "Two men first reached the bottom in 1960, and one man went down alone in 2012 - three people in total. Twelve is the number of people who have walked on the Moon.", anchor: 11 },
        { n: 39, type: "text", label: "Animals near the hot vents live without ______.", a: ["sunlight"], trap: "The animals near the vents feed on chemicals from the vents, but what they live without is sunlight - no light from the surface reaches them.", anchor: 12 },
        { n: 40, type: "text", label: "The lecturer calls the deep ocean Earth's last great ______.", a: ["frontier"], trap: "The Moon is mentioned only for comparison - we know more about its surface than about the deep ocean. The lecturer's closing words call the deep ocean Earth's last great frontier.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about the deep ocean. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "Good morning. Today we are going to explore the deep ocean. Scientists say the deep ocean begins two hundred metres below the surface. Above that depth is the sunlit zone, where most sea life lives." },
        { t: "speech", sp: "m", text: "Below two hundred metres, everything changes. There is not enough light for plants to grow, so no plants at all can survive in the deep ocean." },
        { t: "speech", sp: "m", text: "Yet the deep ocean is full of strange animals. The giant squid, for example, is famous for its size and strength, but its most remarkable feature is its eyes - the largest of any animal on Earth, each one about the size of a football, which helps it to see in the darkness." },
        { t: "speech", sp: "m", text: "The water is also extremely cold. At a depth of one thousand metres it is about four degrees, and at the very bottom it is close to zero degrees - almost freezing, though the salt in the water stops it from turning to ice." },
        { t: "speech", sp: "m", text: "The pressure down there is enormous - strong enough to crush an ordinary submarine. To explore these depths, scientists use special small submarines called submersibles, built with walls of thick metal." },
        { t: "speech", sp: "m", text: "The deepest place on Earth is the Mariana Trench, in the Pacific Ocean. It reaches down almost eleven kilometres below the surface." },
        { t: "speech", sp: "m", text: "To understand that depth, imagine Mount Everest, the world's highest mountain. If Everest stood at the bottom of the trench, its top would still be below the water." },
        { t: "speech", sp: "m", text: "Very few people have visited the bottom. Two men first reached it in 1960, and in 2012 a film director travelled down alone. That makes only three people in total - while twelve people have walked on the Moon." },
        { t: "speech", sp: "m", text: "Perhaps the greatest surprise came in 1977, near hot vents on the sea floor. Scientists found whole communities of animals - giant worms and crabs - that live without sunlight, feeding instead on chemicals from the vents." },
        { t: "speech", sp: "m", text: "So we still know more about the surface of the Moon than about the deep ocean beneath our own planet. In my view, it is Earth's last great frontier. Thank you." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

const LISTENING_P8 = {
  id: "listening-pers-8",
  title: "Personalized Listening 8",
  sections: [
    {
      no: 1, range: [1, 10], title: "Signing up for a photography walk",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the booking form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "City Photography Walks - Booking Form" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "Which walk does the man decide to book?", opts: ["the city centre walk", "the riverside walk", "the old town walk"], a: 1, trap: "The city centre walk was his first idea, but a friend recommended the riverside walk as the best one for beginners, and that is the one he books.", anchor: 5 },
        { n: 2, type: "mcq", q: "On which day will he do the walk?", opts: ["Friday", "Saturday", "Sunday"], a: 2, trap: "The walks run on three different days: city centre on Friday, old town on Saturday and riverside on Sunday. He works on Fridays and plays football on Saturdays, so he goes on Sunday.", anchor: 7 },
        { n: 3, type: "mcq", q: "What time does the walk start?", opts: ["9 a.m.", "10 a.m.", "1 p.m."], a: 1, trap: "Nine o'clock is when the visitor centre opens, and one o'clock is the finishing time. The walk itself starts at ten.", anchor: 8 },
        { n: 4, type: "mcq", q: "What must he bring with him?", opts: ["a tripod", "his own camera", "a packed lunch"], a: 1, trap: "Tripods are not allowed, and a packed lunch is not needed because the group stops at a café. The one thing he must bring is his own camera.", anchor: 10 },
        { n: 5, type: "text", label: "Participant surname:", a: ["ashworth"], trap: "The surname is spelled out letter by letter: A-S-H-W-O-R-T-H. Write exactly the spelling you hear.", anchor: 11 },
        { n: 6, type: "text", label: "Number of people in the group:", a: ["3", "three"], trap: "He mentions two friends, but with himself included the group is three people in total. The form asks for the total number.", anchor: 12 },
        { n: 7, type: "text", label: "Cost per person (£):", a: ["20", "£20"], trap: "The evening talk costs £12, but that is a different event. The walk itself costs £20 per person.", anchor: 13 },
        { n: 8, type: "text", label: "Meeting point: outside the ______", a: ["library"], trap: "The station is the meeting point for the coach trip, not for this walk. The walkers meet outside the library.", anchor: 14 },
        { n: 9, type: "text", label: "Mobile number: 07914 382 ______", a: ["456"], trap: "Only the last three digits are missing from the form. Listen to the very end of the number he gives: 456.", anchor: 15 },
        { n: 10, type: "text", label: "Walk ends at: the ______", a: ["castle"], trap: "The group passes the market at lunchtime, but that is not the end of the walk. The walk finishes at the castle.", anchor: 16 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a man and a woman from a photography walks company. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "f", text: "Good afternoon, City Photography Walks. How can I help you?" },
        { t: "speech", sp: "m", text: "Hello. I would like to sign up for one of your walks. I first thought about the city centre walk, but a friend told me the riverside walk is the best one for beginners, so I would like to book that one, please." },
        { t: "speech", sp: "f", text: "Of course. The riverside walk runs on Sundays. The city centre walk is on Fridays, and the old town walk is on Saturdays." },
        { t: "speech", sp: "m", text: "I work on Fridays, and I play football on Saturdays, so Sunday suits me perfectly." },
        { t: "speech", sp: "f", text: "The walk starts at ten o'clock in the morning. The visitor centre opens at nine if you want to arrive early, and we usually finish at about one o'clock." },
        { t: "speech", sp: "m", text: "Do I need to bring anything special with me?" },
        { t: "speech", sp: "f", text: "Just bring your own camera - that is the main thing. Tripods are not allowed on this walk, I am afraid, and you do not need a packed lunch because we stop at a café on the way." },
        { t: "speech", sp: "m", text: "My name is Tom Ashworth. That is A, S, H, W, O, R, T, H." },
        { t: "speech", sp: "m", text: "There will be three of us in total - myself and two friends." },
        { t: "speech", sp: "f", text: "The cost is twenty pounds per person. We also run an evening talk about photography which costs twelve pounds, but the walk itself is twenty pounds." },
        { t: "speech", sp: "f", text: "We meet outside the library in the main square. Please do not wait at the station - the coach trip meets there, but our walk starts at the library." },
        { t: "speech", sp: "m", text: "My mobile number is oh seven nine one four, three eight two, four five six." },
        { t: "speech", sp: "f", text: "One last thing - the walk ends at the castle at the top of the hill. We pass the market at lunchtime, but the castle is our final stop." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about a community theatre",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "Who is responsible for each job at the theatre? Choose A (Sarah), B (David) or C (Priya) next to Questions 16-20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "When did the theatre open?", opts: ["in 1975", "in 1988", "in 2001"], a: 1, trap: "The building was a cinema from 1975, and it was refurbished in 2001. The theatre itself opened in 1988.", anchor: 4 },
        { n: 12, type: "mcq", q: "How many people can the main hall seat now?", opts: ["60", "180", "240"], a: 1, trap: "The hall held 240 people before the refurbishment, and the small studio seats only 60. The main hall now seats 180.", anchor: 5 },
        { n: 13, type: "mcq", q: "What is the theatre's next production?", opts: ["a comedy", "a musical", "a Shakespeare play"], a: 0, trap: "The last production was a musical, and a Shakespeare play is planned for next year. The next production is a comedy.", anchor: 6 },
        { n: 14, type: "mcq", q: "How much does a student ticket cost?", opts: ["£6", "£8", "£14"], a: 1, trap: "Adults pay £14 and children pay £6. The student price asked for here is £8.", anchor: 7 },
        { n: 15, type: "mcq", q: "When are the drama classes for adults?", opts: ["on Monday evenings", "on Wednesday evenings", "on Friday evenings"], a: 1, trap: "The children's classes are on Saturday mornings, Monday evenings are kept for rehearsals, and the theatre is closed on Fridays. The adult drama classes are on Wednesday evenings.", anchor: 8 },
        { n: 16, type: "match", q: "directing the next play", opts: ["Sarah", "David", "Priya"], a: 1, trap: "David is directing the next play. Sarah sells the tickets and Priya looks after the costumes - do not mix up the three people.", anchor: 9 },
        { n: 17, type: "match", q: "selling tickets at the box office", opts: ["Sarah", "David", "Priya"], a: 0, trap: "Sarah works at the box office, where she sells the tickets. She also runs the café, but ticket selling is the job named here.", anchor: 9 },
        { n: 18, type: "match", q: "looking after the costumes", opts: ["Sarah", "David", "Priya"], a: 2, trap: "The costumes are Priya's responsibility. She also teaches the children's class, but costumes are the job named here.", anchor: 9 },
        { n: 19, type: "match", q: "running the theatre café", opts: ["Sarah", "David", "Priya"], a: 0, trap: "The café is run by Sarah, the same person who works at the box office. David and Priya have different jobs.", anchor: 10 },
        { n: 20, type: "match", q: "teaching the children's drama class", opts: ["Sarah", "David", "Priya"], a: 2, trap: "Priya teaches the children's drama class on Saturday mornings, as well as looking after the costumes. Sarah runs the café instead.", anchor: 10 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about a community theatre. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "f", text: "Welcome to the Riverside Community Theatre. Our building started life as a cinema in 1975, but the theatre itself opened in 1988. We had a big refurbishment in 2001, when the café was added." },
        { t: "speech", sp: "f", text: "Our main hall now seats one hundred and eighty people. Before the refurbishment it held two hundred and forty, and our small studio theatre seats just sixty." },
        { t: "speech", sp: "f", text: "Our next production, which opens next month, is a comedy. Our last show was a musical, which was very popular, and we are planning a Shakespeare play for next year." },
        { t: "speech", sp: "f", text: "Tickets for the comedy cost fourteen pounds for adults, but students pay just eight pounds, and children under sixteen pay six pounds." },
        { t: "speech", sp: "f", text: "If you would like to act yourself, our drama classes for adults are on Wednesday evenings. The children's classes are on Saturday mornings, Monday evenings are kept free for rehearsals, and the theatre is closed on Fridays." },
        { t: "speech", sp: "f", text: "Let me introduce some of our team. David is directing the next play. Sarah works at the box office, where she sells the tickets, and Priya looks after all the costumes." },
        { t: "speech", sp: "f", text: "Sarah also runs the theatre café, so you will see her there at weekends. And Priya teaches the children's drama class on Saturday mornings, as well as looking after the costumes." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Discussing a charity run",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who has agreed to do each of the following jobs? Choose A (Lucy), B (Jack) or C (Emma) next to Questions 26-30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "How long is this year's charity run?", opts: ["5 kilometres", "10 kilometres", "a half marathon"], a: 1, trap: "Lucy ran five kilometres last year, and a half marathon is only a plan for next year. This year's run is ten kilometres.", anchor: 4 },
        { n: 22, type: "mcq", q: "Which charity will they run for?", opts: ["a children's hospital", "an animal shelter", "a food bank"], a: 2, trap: "The children's hospital was last year's charity, and the animal shelter was Emma's suggestion. They finally choose the food bank.", anchor: 6 },
        { n: 23, type: "mcq", q: "When does the run take place?", opts: ["in June", "in July", "in August"], a: 1, trap: "Registration opens in June, but that is not the run itself. The run takes place in July, and August is rejected as too hot.", anchor: 7 },
        { n: 24, type: "mcq", q: "How much money do they hope to raise?", opts: ["£300", "£500", "£800"], a: 1, trap: "They raised £300 last year, and £800 is described as too ambitious. Their target this year is £500.", anchor: 9 },
        { n: 25, type: "mcq", q: "Where will they do their training?", opts: ["in the park", "at the gym", "along the river"], a: 0, trap: "The gym is too expensive and the path along the river is closed for repairs. They decide to train in the park.", anchor: 10 },
        { n: 26, type: "match", q: "designing the team T-shirts", opts: ["Lucy", "Jack", "Emma"], a: 2, trap: "Emma is the artistic one, so she is designing the T-shirts. Lucy and Jack take on other jobs.", anchor: 11 },
        { n: 27, type: "match", q: "creating the online fundraising page", opts: ["Lucy", "Jack", "Emma"], a: 1, trap: "Jack says he will create the online fundraising page himself, in the same sentence as Emma's T-shirts. Match each person to their own job.", anchor: 11 },
        { n: 28, type: "match", q: "asking local shops for sponsorship", opts: ["Lucy", "Jack", "Emma"], a: 0, trap: "Lucy says she will visit the local shops and ask them for sponsorship. Jack is organising the transport and the web page instead.", anchor: 12 },
        { n: 29, type: "match", q: "organising transport to the run", opts: ["Lucy", "Jack", "Emma"], a: 1, trap: "Transport is Jack's job - he will organise it so everyone can travel to the run together. Lucy is asking shops for sponsorship and baking cakes.", anchor: 13 },
        { n: 30, type: "match", q: "baking cakes for a fundraising sale", opts: ["Lucy", "Jack", "Emma"], a: 0, trap: "The cakes for the fundraising sale are Lucy's job, mentioned together with the shop sponsorship. Emma only designs the T-shirts.", anchor: 12 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two friends, Lucy and Jack, discussing a charity run they are planning. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "f2", text: "I am really looking forward to the charity run, Jack. Last year I did a five-kilometre run, but this year it is ten kilometres. A half marathon will have to wait until next year." },
        { t: "speech", sp: "m2", text: "Ten kilometres is quite enough for me. Now, which charity should we run for? Last year we raised money for the children's hospital." },
        { t: "speech", sp: "f2", text: "Emma wanted us to choose the animal shelter, but I think the food bank needs our help most this year. Let us run for the food bank." },
        { t: "speech", sp: "m2", text: "Agreed - the food bank it is. The run itself is in July. Registration opens in June, but the run is on the twelfth of July. August would be far too hot." },
        { t: "speech", sp: "f2", text: "How much money should we try to raise? Last year we collected three hundred pounds." },
        { t: "speech", sp: "m2", text: "Let us aim for five hundred pounds this time. Eight hundred would be amazing, but I think that is too ambitious for us." },
        { t: "speech", sp: "f2", text: "For our training, I suggest we run in the park. The gym is too expensive for me, and the path along the river is closed for repairs at the moment." },
        { t: "speech", sp: "m2", text: "The park sounds good. Now let us share out the jobs. Emma is very artistic, so she is designing our team T-shirts. And I will create the online fundraising page." },
        { t: "speech", sp: "f2", text: "I will visit the local shops and ask them for sponsorship. I am also going to bake cakes for a fundraising sale at my office." },
        { t: "speech", sp: "m2", text: "And I will organise the transport, so we can all get to the run together on the day." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: Deserts",
      groups: [
        { range: [31, 35], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "Deserts - Lecture Notes" },
        { range: [36, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "Deserts - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "Deserts cover roughly a ______ of the land surface of the Earth.", a: ["fifth"], trap: "Older textbooks said a quarter, but the lecturer corrects this: modern measurements give a fifth.", anchor: 4 },
        { n: 32, type: "text", label: "The largest hot desert in the world is the ______.", a: ["sahara"], trap: "The Gobi is mentioned later in the lecture as a cold desert. The largest hot desert is the Sahara.", anchor: 5 },
        { n: 33, type: "text", label: "The driest desert, the Atacama, is in ______.", a: ["chile"], trap: "The Atacama is the name of the desert itself. The note asks for the country it is in: Chile.", anchor: 6 },
        { n: 34, type: "text", label: "Many desert animals get all the water they need from their ______.", a: ["food"], trap: "The animals never drink water at all. They get all their water from their food - seeds, plants or other animals.", anchor: 7 },
        { n: 35, type: "text", label: "Many desert plants have very long ______ that reach down to underground water.", a: ["roots"], trap: "The leaves are described as very small. It is the roots that are extremely long, reaching down to underground water.", anchor: 8 },
        { n: 36, type: "text", label: "Many desert plants open their flowers only at ______.", a: ["night"], trap: "Bees are active in the daytime and do not pollinate these flowers. The flowers open at night, and are pollinated by bats and moths.", anchor: 9 },
        { n: 37, type: "text", label: "Sand dunes are pushed across the desert by the ______.", a: ["wind"], trap: "The dunes can move up to twenty metres in a year, but the force that pushes them is the wind.", anchor: 10 },
        { n: 38, type: "text", label: "An oasis forms where underground ______ comes close to the surface.", a: ["water"], trap: "The green plants and trees at an oasis grow because underground water comes close to the surface there.", anchor: 11 },
        { n: 39, type: "text", label: "The Gobi is a cold desert in ______.", a: ["asia"], trap: "The Gobi's winter temperature is given as minus forty degrees, but the note asks where the Gobi is: Asia.", anchor: 12 },
        { n: 40, type: "text", label: "The lecturer calls deserts 'places of surprising ______'.", a: ["life"], trap: "The closing words of the lecture call deserts 'places of surprising life'. Listen right to the end - the final sentence holds the answer.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about deserts. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "Good morning, everyone. Today we are going to look at deserts. Deserts cover roughly a fifth of the land surface of the Earth. Older textbooks often said a quarter, but modern measurements show the true figure is a fifth." },
        { t: "speech", sp: "m", text: "The largest hot desert in the world is the Sahara, in northern Africa. It covers an enormous area, almost as large as the United States of America." },
        { t: "speech", sp: "m", text: "The driest desert of all is the Atacama, in Chile, in South America. In some parts of the Atacama, no rain has fallen for hundreds of years." },
        { t: "speech", sp: "m", text: "How do animals survive in such dry places? Many desert animals never drink water at all. They get all the water they need from their food - from seeds, from plants, or from other animals." },
        { t: "speech", sp: "m", text: "Plants survive in a different way. Many desert plants have extremely long roots - sometimes fifteen metres long - which reach down to water deep under the ground. Their leaves, in contrast, are usually very small." },
        { t: "speech", sp: "m", text: "Many desert plants open their flowers only at night, when the air is much cooler. These night flowers are pollinated by bats and moths, not by bees, which are active in the daytime." },
        { t: "speech", sp: "m", text: "The desert surface itself is always changing. Sand dunes are pushed slowly across the desert by the wind, and a large dune can move as much as twenty metres in a single year." },
        { t: "speech", sp: "m", text: "In places where underground water comes close to the surface, an oasis appears, with green plants and trees. People have lived around oases for thousands of years." },
        { t: "speech", sp: "m", text: "Finally, remember that not all deserts are hot. The Gobi Desert, in Asia, is a cold desert, where the temperature in winter can fall to minus forty degrees." },
        { t: "speech", sp: "m", text: "So, to finish: deserts are not the empty, dead places that many people imagine. They are full of life that has adapted in remarkable ways - truly, places of surprising life. Thank you." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

const LISTENING_P9 = {
  id: "listening-pers-9",
  title: "Personalized Listening 9",
  sections: [
    {
      no: 1, range: [1, 10], title: "Booking a dentist appointment",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the appointment form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "Sunnybrook Dental Practice - Appointment Form" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "Why does the man want an appointment?", opts: ["for a routine check-up", "because he has toothache", "to replace a broken filling"], a: 1, trap: "He is due a check-up next month, and at first he thought a filling had broken, but the pain is in a different tooth - the real reason is toothache.", anchor: 5 },
        { n: 2, type: "mcq", q: "When does he book the appointment for?", opts: ["tomorrow at 9 a.m.", "Friday at 2 p.m.", "Friday at 9 a.m."], a: 1, trap: "Tomorrow at nine is offered first, but he cannot come then because of the school run. He chooses Friday at two.", anchor: 7 },
        { n: 3, type: "mcq", q: "Which dentist does he ask to see?", opts: ["Dr Nguyen", "Dr Patel", "Dr Brown"], a: 1, trap: "Dr Brown is away this month and Dr Nguyen has only just joined the practice. The man asks for Dr Patel, who treated him last year.", anchor: 9 },
        { n: 4, type: "mcq", q: "How long will the appointment last?", opts: ["twenty minutes", "thirty minutes", "one hour"], a: 1, trap: "Twenty minutes is a first check-up and one hour is longer treatment. His standard appointment lasts thirty minutes.", anchor: 10 },
        { n: 5, type: "text", label: "Patient surname:", a: ["ellison"], trap: "The surname is spelled out letter by letter: E, double L, I, S, O, N. Write exactly the spelling you hear.", anchor: 11 },
        { n: 6, type: "text", label: "Appointment date: Friday ______ June", a: ["13th", "13"], trap: "The practice is closed on the sixth for staff training. His appointment is on Friday the thirteenth, the first Friday with space.", anchor: 12 },
        { n: 7, type: "text", label: "Mobile number: 07918 264 ______", a: ["517"], trap: "Only the last three digits are missing from the form. Listen to the end of the number he gives: five one seven.", anchor: 13 },
        { n: 8, type: "text", label: "Fee to pay today (£):", a: ["25", "£25"], trap: "Ninety pounds is the full cost of a filling, paid afterwards. The fee he must pay today to hold the appointment is twenty-five pounds.", anchor: 14 },
        { n: 9, type: "text", label: "Room: Surgery ______", a: ["3"], trap: "Surgery 5 upstairs is where the hygienist works. Dr Patel, his dentist, works in Surgery 3 on the ground floor.", anchor: 15 },
        { n: 10, type: "text", label: "Please bring your ______ card.", a: ["medical"], trap: "He does not need his insurance papers, and the appointment letter comes by email. The card he must bring is his medical card.", anchor: 16 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a man and a receptionist at a dental practice. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "f", text: "Good morning, Sunnybrook Dental Practice. How can I help you?" },
        { t: "speech", sp: "m", text: "Hello. I would like to book an appointment, please. I have had toothache since Monday. I am actually due a check-up next month, and at first I thought an old filling had broken, but the pain is in a different tooth." },
        { t: "speech", sp: "f", text: "I am sorry to hear that. We have an emergency appointment tomorrow at nine, or a standard appointment on Friday at two." },
        { t: "speech", sp: "m", text: "Tomorrow at nine is too early for me, because I take my daughter to school. Friday at two would be perfect." },
        { t: "speech", sp: "f", text: "Friday at two, then. Have you visited our practice before? Dr Brown is away this month, but Dr Patel and Dr Nguyen are both working." },
        { t: "speech", sp: "m", text: "Yes, I saw Dr Patel last year, and I would like to see her again. I know Dr Nguyen has just joined the practice, but I prefer Dr Patel." },
        { t: "speech", sp: "f", text: "Of course. The appointment will last about thirty minutes. A first check-up takes twenty minutes, and longer treatment can take an hour, but yours is a standard thirty-minute appointment." },
        { t: "speech", sp: "m", text: "My name is Mark Ellison. That is E, double L, I, S, O, N." },
        { t: "speech", sp: "f", text: "Thank you. Your appointment is on Friday the thirteenth of June. We are closed on the sixth for staff training, so the thirteenth is the first Friday with space." },
        { t: "speech", sp: "m", text: "My mobile number is oh seven nine one eight, two six four, five one seven." },
        { t: "speech", sp: "f", text: "There is a fee of twenty-five pounds to pay today to hold the appointment. If you need a filling, the full treatment costs ninety pounds, but you pay that afterwards." },
        { t: "speech", sp: "f", text: "Dr Patel works in Surgery 3, on the ground floor. Surgery 5, upstairs, is where the hygienist works." },
        { t: "speech", sp: "f", text: "Finally, please bring your medical card with you. You do not need your insurance papers, and we will email your appointment letter." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about a farmers market",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "On which day does each event take place? Choose A (Saturday), B (Sunday) or C (Wednesday) next to Questions 16-20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "When was the farmers market first held?", opts: ["in 1998", "in 2005", "in 2012"], a: 0, trap: "2005 is when the market moved to the market square, and 2012 is when the food festival began. The market itself was first held in 1998.", anchor: 4 },
        { n: 12, type: "mcq", q: "How many stalls are there at the market today?", opts: ["twenty-five", "thirty-eight", "forty-two"], a: 2, trap: "There were twenty-five stalls when the market moved, and thirty-eight last year. Today there are forty-two.", anchor: 5 },
        { n: 13, type: "mcq", q: "What time does the market open to visitors?", opts: ["6 a.m.", "8 a.m.", "2 p.m."], a: 1, trap: "Stallholders arrive at six to set up, and the market closes at two. It opens to visitors at eight.", anchor: 6 },
        { n: 14, type: "mcq", q: "Where can visitors park free of charge?", opts: ["the station car park", "the high street", "the church car park"], a: 2, trap: "The station car park charges two pounds and the high street is limited to one hour. Parking is free in the church car park.", anchor: 7 },
        { n: 15, type: "mcq", q: "Which is the most popular stall this year?", opts: ["the bakery stall", "the cheese stall", "the flower stall"], a: 1, trap: "The bakery stall has been there the longest and the flower stall is the newest, but the cheese stall is the one everyone queues for.", anchor: 8 },
        { n: 16, type: "match", q: "cooking demonstrations", opts: ["Saturday", "Sunday", "Wednesday"], a: 0, trap: "The cooking demonstrations are on Saturday mornings, in the same part of the talk as the farmers' breakfast. Listen for the day, not just the event.", anchor: 9 },
        { n: 17, type: "match", q: "children's activities", opts: ["Saturday", "Sunday", "Wednesday"], a: 1, trap: "The children's activities, including the treasure hunt, are a Sunday event - not on the busier Saturday.", anchor: 10 },
        { n: 18, type: "match", q: "live music", opts: ["Saturday", "Sunday", "Wednesday"], a: 1, trap: "Live music is also on Sunday, by the fountain. It is mentioned together with the children's activities, so both share the same day.", anchor: 10 },
        { n: 19, type: "match", q: "the farmers' breakfast", opts: ["Saturday", "Sunday", "Wednesday"], a: 0, trap: "The farmers' breakfast is served on Saturday from eight o'clock in the café tent - the same day as the cooking demonstrations.", anchor: 9 },
        { n: 20, type: "match", q: "craft workshops", opts: ["Saturday", "Sunday", "Wednesday"], a: 2, trap: "The craft workshops are the odd one out: they happen on Wednesday evenings in the community hall, not at the weekend at all.", anchor: 11 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about a farmers market. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "f", text: "Welcome, everyone. Our farmers market was first held in 1998, in the car park of the old library. People often think it began in 2005, when it moved here to the market square, but 1998 is the real start. The food festival that shares this square began later, in 2012." },
        { t: "speech", sp: "f", text: "Today we have forty-two stalls. When we moved here there were only twenty-five, and last year we counted thirty-eight, so we are still growing." },
        { t: "speech", sp: "f", text: "The market opens to visitors at eight in the morning. Stallholders arrive from six to set up, and we close at two in the afternoon, although the café stays open until four." },
        { t: "speech", sp: "f", text: "Parking is free in the church car park on market days. The station car park charges two pounds, and parking on the high street is limited to one hour." },
        { t: "speech", sp: "f", text: "Our most popular stall this year is the cheese stall, which joined us in March. The bakery stall has been here the longest, and the flower stall is the newest, but cheese is what everyone queues for." },
        { t: "speech", sp: "f", text: "Now, our weekly events. Cooking demonstrations take place on Saturday mornings, when local chefs show you how to use market produce. The farmers' breakfast is also served on Saturdays, from eight o'clock in the café tent." },
        { t: "speech", sp: "f", text: "On Sundays we run activities for children, including a treasure hunt around the stalls. Live music is also a Sunday tradition, with local bands playing by the fountain." },
        { t: "speech", sp: "f", text: "Our craft workshops are different. They happen on Wednesday evenings, here in the community hall, not at the weekend at all." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Discussing a robotics club",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who will do each job? Choose A (Sophie), B (Jack) or C (Mr Davies) next to Questions 26-30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "How many members does the robotics club have now?", opts: ["twelve", "twenty", "thirty"], a: 0, trap: "Last term the club had twenty members, and the chess club has thirty. The robotics club has only twelve members now.", anchor: 4 },
        { n: 22, type: "mcq", q: "When will the club meet from now on?", opts: ["at lunchtime on Tuesdays", "after school on Mondays", "after school on Tuesdays"], a: 2, trap: "Lunchtime on Tuesdays is the current arrangement, and Mondays after school are taken by the coding club. The club will move to after school on Tuesdays.", anchor: 6 },
        { n: 23, type: "mcq", q: "Which robot design will they enter in the competition?", opts: ["the wheeled design", "the walking design", "the tracked design"], a: 2, trap: "The wheeled design is fastest and the walking design impressed the judges last year, but the judges value stability most, so they choose the tracked design.", anchor: 8 },
        { n: 24, type: "mcq", q: "How much money has the school given the club?", opts: ["fifty pounds", "eighty pounds", "one hundred pounds"], a: 2, trap: "A local company offered fifty pounds, which they have not accepted, and new motors would cost eighty. The school has given them one hundred pounds.", anchor: 9 },
        { n: 25, type: "mcq", q: "Where will the club practise for the competition?", opts: ["the sports hall", "the technology room", "the library"], a: 1, trap: "The sports hall is booked for exams and the library does not allow robots. They will practise in the technology room.", anchor: 10 },
        { n: 26, type: "match", q: "building the robot's frame", opts: ["Sophie", "Jack", "Mr Davies"], a: 1, trap: "Jack says he will build the frame himself. In the same sentence Sophie gets the sensors - do not swap the two jobs.", anchor: 11 },
        { n: 27, type: "match", q: "programming the sensors", opts: ["Sophie", "Jack", "Mr Davies"], a: 0, trap: "Programming the sensors is Sophie's job, mentioned together with Jack's frame. Match each person to their own task.", anchor: 11 },
        { n: 28, type: "match", q: "ordering the parts", opts: ["Sophie", "Jack", "Mr Davies"], a: 2, trap: "Their teacher, Mr Davies, has offered to order the parts. The students do not have to do it themselves.", anchor: 12 },
        { n: 29, type: "match", q: "writing the team report", opts: ["Sophie", "Jack", "Mr Davies"], a: 0, trap: "Sophie says she herself will write the team's report after the competition. It is her task, not the teacher's.", anchor: 12 },
        { n: 30, type: "match", q: "looking after the club's money", opts: ["Sophie", "Jack", "Mr Davies"], a: 1, trap: "Jack ends the conversation by offering to look after the money and keep the receipts. It is his job, not Sophie's.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two students, Sophie and Jack, discussing their school robotics club. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "f2", text: "Our robotics club really needs more members. At the moment we have twelve members. Last term we had twenty, and the school chess club has thirty, but twelve is our real number now." },
        { t: "speech", sp: "m2", text: "The problem is our meeting time. We meet at lunchtime, but most students would prefer to come after school. The science club meets after school and it is completely full." },
        { t: "speech", sp: "f2", text: "Then let's move the club to after school on Tuesdays. At the moment we meet at lunchtime on Tuesdays, and Mondays after school are taken by the coding club, so Tuesday after school is best." },
        { t: "speech", sp: "m2", text: "Good idea. Now, about the competition in June - we need to choose our robot's design. The wheeled design is the fastest, and the walking design impressed the judges last year." },
        { t: "speech", sp: "f2", text: "But the judges told us stability matters most, so let's enter the tracked design, the one with belts. It is slower, but it never falls over." },
        { t: "speech", sp: "m2", text: "Agreed. About money for parts - the school has given us one hundred pounds. A local company offered us fifty pounds, but we have not accepted that yet." },
        { t: "speech", sp: "f2", text: "One hundred pounds should be enough if we reuse the old motors - new ones would cost eighty pounds on their own. And we can practise in the technology room. The sports hall is booked for exams, and the library does not allow robots on the tables." },
        { t: "speech", sp: "m2", text: "Now let's share the jobs. I will build the robot's frame, and Sophie, you said you would programme the sensors." },
        { t: "speech", sp: "f2", text: "Yes, that's right. Our teacher, Mr Davies, has offered to order the parts for us. And I will write the team's report after the competition." },
        { t: "speech", sp: "m2", text: "Perfect. And I will look after the club's money and keep all the receipts." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: Volcanoes",
      groups: [
        { range: [31, 35], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "Volcanoes - Lecture Notes" },
        { range: [36, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "Volcanoes - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "Melted rock below the surface is called ______.", a: ["magma"], trap: "The lecturer explains that melted rock is called lava only when it reaches the surface. While it is still below the surface, its name is magma.", anchor: 4 },
        { n: 32, type: "text", label: "Magma rises through a pipe called the ______.", a: ["vent"], trap: "The wide bowl at the top of the volcano is the crater, but the narrow pipe the magma rises through is called the vent.", anchor: 5 },
        { n: 33, type: "text", label: "The largest volcano on Earth is Mauna ______.", a: ["loa"], trap: "Everest is taller above sea level, but measured from its base on the ocean floor, Mauna Loa in Hawaii is the largest volcano on Earth.", anchor: 6 },
        { n: 34, type: "text", label: "Volcanic ash can melt inside aircraft ______.", a: ["engines", "engine"], trap: "Flights are stopped because of the ash cloud, but the note asks what the ash can melt inside: the aircraft engines.", anchor: 7 },
        { n: 35, type: "text", label: "Gentle eruptions produce slow rivers of ______.", a: ["lava"], trap: "Explosive eruptions throw out hot gas and rock, but gentle eruptions produce slow rivers of lava that people can outwalk.", anchor: 8 },
        { n: 36, type: "text", label: "Scientists use ______ to record earthquakes near volcanoes.", a: ["seismometers", "seismometer"], trap: "The instruments measure tiny movements of the ground. Their name, given in the lecture, is seismometers.", anchor: 9 },
        { n: 37, type: "text", label: "In the year 79, Vesuvius destroyed the city of ______.", a: ["pompeii"], trap: "The city was buried under ash and forgotten for centuries. Its name is Pompeii - listen for the city, not the volcano.", anchor: 10 },
        { n: 38, type: "text", label: "Iceland's volcanoes lie on a ______ in the Earth's crust.", a: ["crack"], trap: "Britain is mentioned only as a country with no active volcanoes. Iceland sits on a crack in the crust where two plates move apart.", anchor: 11 },
        { n: 39, type: "text", label: "Farmers grow crops in rich volcanic ______.", a: ["soil"], trap: "Coffee and grapes are the crops named, but the note asks what they grow in: the rich volcanic soil on the lower slopes.", anchor: 12 },
        { n: 40, type: "text", label: "Volcanoes remind us that our planet is still ______.", a: ["changing"], trap: "The closing line of the lecture is that volcanoes remind us our planet is still changing. Listen right to the end - the final sentence holds the answer.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about volcanoes. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "A volcano begins deep underground, where melted rock collects in a huge chamber. While this melted rock is still below the surface, we call it magma. Only when it reaches the surface do we give it a different name: lava." },
        { t: "speech", sp: "m", text: "When pressure builds, the magma rises through a narrow pipe in the centre of the volcano. This pipe is known as the vent. At the top, the pipe opens into a wide bowl, called the crater." },
        { t: "speech", sp: "m", text: "The largest volcano on Earth is Mauna Loa, in Hawaii. It is not the tallest mountain - Everest is taller above sea level - but measured from its base on the ocean floor, Mauna Loa is the biggest volcano of all." },
        { t: "speech", sp: "m", text: "Volcanic ash is dangerous to aircraft because it can melt inside their jet engines and stop them working. For this reason, flights are cancelled whenever a large cloud of ash is in the air." },
        { t: "speech", sp: "m", text: "Not all eruptions are violent. Some volcanoes produce slow rivers of lava that people can easily outwalk. The most explosive eruptions, by contrast, throw out clouds of hot gas and broken rock." },
        { t: "speech", sp: "m", text: "Scientists watch volcanoes with instruments that measure tiny movements of the ground. These instruments are called seismometers, and they record small earthquakes that may warn of an eruption." },
        { t: "speech", sp: "m", text: "The famous eruption of Vesuvius in the year 79 destroyed the Roman city of Pompeii. The city was buried under ash and forgotten for centuries." },
        { t: "speech", sp: "m", text: "Iceland has many volcanoes because it sits on a crack in the Earth's crust, where two plates are slowly moving apart. Countries like Britain, by contrast, have no active volcanoes at all." },
        { t: "speech", sp: "m", text: "Volcanic soil is rich, and farmers grow coffee and grapes on the lower slopes of many volcanoes. The soil is so fertile because old lava slowly breaks down into minerals." },
        { t: "speech", sp: "m", text: "So volcanoes can destroy, but they also create new land and rich soil. Above all, they remind us that our planet is still changing. Thank you." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

const LISTENING_17 = {
  id: "listening-17",
  title: "Listening Test 1",
  sections: [
    {
      no: 1, range: [1, 10], title: "Booking a removal company",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the booking form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "Swift Removals - Booking Form" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "Which city is the man moving to?", opts: ["Leeds", "York", "Bristol"], a: 2, trap: "Leeds is the city he is leaving, and York is only a place a friend suggested. The new home he is moving to is in Bristol.", anchor: 5 },
        { n: 2, type: "mcq", q: "How many bedrooms does the man's current house have?", opts: ["two", "three", "four"], a: 1, trap: "His old flat had two bedrooms and the new house in Bristol has four. The house he is leaving, which the company must empty, has three bedrooms.", anchor: 7 },
        { n: 3, type: "mcq", q: "On which day does the man want to move?", opts: ["Thursday 19th", "Friday 20th", "Monday 23rd"], a: 1, trap: "Thursday the 19th is his wife's birthday and Monday the 23rd is a bank holiday when the office is closed. The day he books is Friday the 20th.", anchor: 9 },
        { n: 4, type: "mcq", q: "Which packing service does the man choose?", opts: ["the company packs everything", "he packs everything himself", "the company packs only the fragile items"], a: 2, trap: "Packing everything himself would take too long and the full packing service is too expensive. He chooses the middle option: the company packs only the fragile items.", anchor: 11 },
        { n: 5, type: "text", label: "Customer surname:", a: ["halloran"], trap: "The surname is spelled out letter by letter: H-A-L-L-O-R-A-N. Write exactly the spelling you hear.", anchor: 13 },
        { n: 6, type: "text", label: "Current address: 42 ______ Avenue", a: ["willow"], trap: "He used to live on Maple Avenue, but that was five years ago. His current address, the house being emptied, is on Willow Avenue.", anchor: 15 },
        { n: 7, type: "text", label: "Mobile number: 07931 462 ______", a: ["857"], trap: "Only the last three digits are missing from the form. Listen to the very end of the number he gives: 857.", anchor: 17 },
        { n: 8, type: "text", label: "Deposit to pay today (£):", a: ["100", "£100"], trap: "£680 is the total cost of the move, paid in full later. The deposit he must pay today is £100.", anchor: 18 },
        { n: 9, type: "text", label: "Van arrival time on moving day: ______ a.m.", a: ["8.30", "8:30", "eight thirty"], trap: "Eleven o'clock is the time they hope to finish loading, not the arrival time. The van arrives at 8.30 in the morning.", anchor: 20 },
        { n: 10, type: "text", label: "Number of free boxes provided:", a: ["20", "twenty"], trap: "Extra boxes cost one pound each, but the first twenty boxes are delivered free of charge. The form asks for the number of free boxes.", anchor: 22 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a man and a receptionist at a removal company. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "f", text: "Good morning, Swift Removals. How can I help you?" },
        { t: "speech", sp: "m", text: "Hello. I am moving house next month and I need a company to move my furniture from Leeds. A friend suggested we might move to York, but no - our new home is in Bristol." },
        { t: "speech", sp: "f", text: "Certainly. How big is the house you are leaving?" },
        { t: "speech", sp: "m", text: "The house we are leaving has three bedrooms. Our old flat had only two bedrooms, and the new house in Bristol has four." },
        { t: "speech", sp: "f", text: "And when would you like to move?" },
        { t: "speech", sp: "m", text: "We would prefer Friday the twentieth. Thursday the nineteenth is my wife's birthday, and Monday the twenty-third is a bank holiday, so your office will be closed." },
        { t: "speech", sp: "f", text: "We offer three packing choices. We can pack everything for you, you can pack everything yourselves, or we can pack just the fragile items, like glasses and plates." },
        { t: "speech", sp: "m", text: "Packing just the fragile items sounds best. Doing it all ourselves would take too long, and the full packing service is a little too expensive for us." },
        { t: "speech", sp: "f", text: "Fine. Could I take your name, please?" },
        { t: "speech", sp: "m", text: "My name is Peter Halloran - that's H, A, L, L, O, R, A, N." },
        { t: "speech", sp: "f", text: "Thank you. What is the address of the house you are leaving?" },
        { t: "speech", sp: "m", text: "It is 42 Willow Avenue. We used to live on Maple Avenue, but we moved to Willow Avenue five years ago." },
        { t: "speech", sp: "f", text: "And a contact phone number, please?" },
        { t: "speech", sp: "m", text: "My mobile is oh seven nine three one, four six two, eight five seven." },
        { t: "speech", sp: "f", text: "The total cost of the move is six hundred and eighty pounds, but today we just need a deposit of one hundred pounds. You pay the rest on the day." },
        { t: "speech", sp: "m", text: "That is fine. What time will the van arrive on the day?" },
        { t: "speech", sp: "f", text: "The van will arrive at eight thirty in the morning. We aim to finish loading by eleven, and the drive to Bristol takes about four hours." },
        { t: "speech", sp: "m", text: "Do I need to prepare anything else before the day?" },
        { t: "speech", sp: "f", text: "We will deliver twenty empty boxes to your house this weekend, free of charge. If you need more than twenty, extra boxes cost one pound each." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about a city botanic garden",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "Which place is described in each statement? Choose A (the café), B (the library) or C (the education centre) next to Questions 16-20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "When did the botanic garden first open to the public?", opts: ["in 1880", "in 1905", "in 1930"], a: 1, trap: "1880 is when the city bought the land and 1930 is when the glasshouses were added. The garden itself first opened to the public in 1905.", anchor: 4 },
        { n: 12, type: "mcq", q: "How many different plant species grow in the garden?", opts: ["nine hundred", "nine thousand", "nineteen thousand"], a: 1, trap: "Twelve is the number of hectares the garden covers, not the number of species. The speaker says there are more than nine thousand different plant species.", anchor: 5 },
        { n: 13, type: "mcq", q: "What time does the garden open at weekends?", opts: ["9 a.m.", "10 a.m.", "6 p.m."], a: 1, trap: "Nine o'clock is the weekday opening time and six is the closing time every day. At weekends the garden opens later, at ten.", anchor: 6 },
        { n: 14, type: "mcq", q: "How much does a student ticket cost?", opts: ["£8", "£5", "nothing - it is free"], a: 1, trap: "Eight pounds is the standard adult ticket, and entry is free only for children under sixteen. Students pay five pounds.", anchor: 7 },
        { n: 15, type: "mcq", q: "What is the garden's most popular attraction?", opts: ["the Japanese garden", "the tropical glasshouse", "the rose garden"], a: 2, trap: "The Japanese garden is described as beautiful and the glasshouse as the oldest building, but the most popular attraction with visitors is the rose garden.", anchor: 8 },
        { n: 16, type: "match", q: "the place that was built two years ago", opts: ["the café", "the library", "the education centre"], a: 0, trap: "The café was built two years ago. The glasshouse is the oldest building in the garden, and the library is not given a building date - do not confuse them.", anchor: 9 },
        { n: 17, type: "match", q: "the place with more than 4,000 books about plants", opts: ["the café", "the library", "the education centre"], a: 1, trap: "Only one place holds books: the library, with over four thousand books about plants. The café serves lunch and the education centre runs classes.", anchor: 9 },
        { n: 18, type: "match", q: "the place that runs free classes for schoolchildren", opts: ["the café", "the library", "the education centre"], a: 2, trap: "The classes for schoolchildren are run by the education centre every morning. The library only lends books and the café only serves food.", anchor: 10 },
        { n: 19, type: "match", q: "the place that is only open on weekday afternoons", opts: ["the café", "the library", "the education centre"], a: 1, trap: "The library is only open on weekday afternoons. The café, by contrast, stays open until the garden closes - the two opening patterns belong to different places.", anchor: 9 },
        { n: 20, type: "match", q: "the place that stays open until the garden closes", opts: ["the café", "the library", "the education centre"], a: 0, trap: "The café stays open until the garden closes. The library closes much earlier, after the afternoon, so it cannot be the answer here.", anchor: 10 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about a city botanic garden. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "f", text: "Welcome to Greenfield Botanic Garden. The city bought this land in 1880, but the garden itself first opened to the public in 1905. The glasshouses were added later, in 1930." },
        { t: "speech", sp: "f", text: "The garden covers twelve hectares, and inside we grow more than nine thousand different plant species, collected from every continent except Antarctica." },
        { t: "speech", sp: "f", text: "From Monday to Friday we open at nine in the morning. At weekends we open a little later, at ten, and we close at six every day." },
        { t: "speech", sp: "f", text: "A standard adult ticket costs eight pounds. Students pay five pounds, and children under sixteen get in free." },
        { t: "speech", sp: "f", text: "Our most popular attraction is the rose garden, which visitors love in June. The Japanese garden is also beautiful, and the tropical glasshouse is our oldest building." },
        { t: "speech", sp: "f", text: "Now, some of our buildings. The café was built two years ago and serves lunch made with vegetables from our own kitchen garden. Next door, the library holds over four thousand books about plants, though it is only open on weekday afternoons." },
        { t: "speech", sp: "f", text: "The education centre runs free classes for schoolchildren every morning. The library also lends books to members, and the café stays open until the garden closes." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Discussing a history essay",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who is responsible for each task? Choose A (Emma), B (Liam) or C (both of them) next to Questions 26-30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "What is the topic of the students' essay?", opts: ["the Roman Empire", "the Industrial Revolution", "the Second World War"], a: 1, trap: "Emma says the Roman Empire is interesting, and the Second World War is the third choice on their list. They agree that the Industrial Revolution gives them the most material.", anchor: 5 },
        { n: 22, type: "mcq", q: "How long must the essay be?", opts: ["2,000 words", "2,500 words", "3,000 words"], a: 1, trap: "Emma thinks the guide says 3,000 words, but that figure is for the final project. Liam checked with the tutor: the essay is 2,500 words. Last term's essay was 2,000.", anchor: 7 },
        { n: 23, type: "mcq", q: "When is the essay due?", opts: ["Friday 9th", "Monday 12th", "Wednesday 14th"], a: 1, trap: "Friday the 9th was the old date in Emma's diary, and Wednesday the 14th is the quiz results day. The tutor moved the essay deadline to Monday the 12th.", anchor: 9 },
        { n: 24, type: "mcq", q: "What will be the students' main source?", opts: ["a website about factory life", "a documentary", "a textbook by Professor Carter"], a: 2, trap: "The website and the documentary are useful background, but the tutor said websites are not enough. Their main source will be the textbook by Professor Carter.", anchor: 11 },
        { n: 25, type: "mcq", q: "What will the essay discuss first?", opts: ["steam engines", "changes in farming", "factory towns"], a: 1, trap: "Emma suggests starting with steam engines and finishing with factory towns. Liam points out that changes in farming came before the factories, so farming will be discussed first.", anchor: 13 },
        { n: 26, type: "match", q: "writing the first draft of the farming section", opts: ["Emma", "Liam", "both of them"], a: 0, trap: "Emma says she will write the first draft of the farming section herself, because she has already read about it. It is not a shared task.", anchor: 14 },
        { n: 27, type: "match", q: "collecting statistics about factory workers", opts: ["Emma", "Liam", "both of them"], a: 1, trap: "In the same breath, Liam says he will collect the statistics. Only the final checking is shared - the statistics are Liam's job alone.", anchor: 15 },
        { n: 28, type: "match", q: "borrowing books from the university library", opts: ["Emma", "Liam", "both of them"], a: 0, trap: "Emma says she can visit the university library on Saturday to borrow the books. Liam's jobs in this conversation are different ones.", anchor: 16 },
        { n: 29, type: "match", q: "making the list of sources", opts: ["Emma", "Liam", "both of them"], a: 1, trap: "Liam says he will type up the notes and make the list of sources at the end. Emma does the borrowing, not the source list.", anchor: 17 },
        { n: 30, type: "match", q: "checking the final essay before handing it in", opts: ["Emma", "Liam", "both of them"], a: 2, trap: "Liam says they should check the final essay together, both of them, before handing it in. This is the one task they share.", anchor: 15 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two students, Emma and Liam, discussing a history essay they are writing together. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "f2", text: "For our history essay, we need to choose between the Roman Empire, the Industrial Revolution, and the Second World War. I think the Industrial Revolution gives us the most material." },
        { t: "speech", sp: "m2", text: "I agree. The Roman Empire is interesting, but the Industrial Revolution is the best choice for us." },
        { t: "speech", sp: "f2", text: "How long does the essay have to be? The course guide says three thousand words, I think. Last term's essay was two thousand." },
        { t: "speech", sp: "m2", text: "Actually, I checked with the tutor this morning. It is two thousand five hundred words. Three thousand was for the final project." },
        { t: "speech", sp: "f2", text: "When is it due? I wrote down Friday the ninth in my diary." },
        { t: "speech", sp: "m2", text: "That was the old date. The tutor moved it to Monday the twelfth because of the library closure. Wednesday the fourteenth is when we get the quiz results, not the essay." },
        { t: "speech", sp: "f2", text: "For sources, I found a good website about factory life, and there is a documentary we could watch." },
        { t: "speech", sp: "m2", text: "The tutor said websites are not enough. Our main source should be the textbook by Professor Carter. The documentary is useful background, though." },
        { t: "speech", sp: "f2", text: "Shall we start with the introduction, then write about steam engines first, and finish with factory towns?" },
        { t: "speech", sp: "m2", text: "Better to begin with the changes in farming, because they came before the factories. Steam engines can come second." },
        { t: "speech", sp: "f2", text: "Let us divide the work. I will write the first draft of the farming section, because I have already read about it." },
        { t: "speech", sp: "m2", text: "And I will collect the statistics about factory workers. We should check the final essay together, though, both of us, before we hand it in." },
        { t: "speech", sp: "f2", text: "Agreed. I can also visit the university library on Saturday to borrow the books we need." },
        { t: "speech", sp: "m2", text: "And I will type up our notes and make the list of sources at the end." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: Sleep",
      groups: [
        { range: [31, 35], type: "text", instr: "Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "Sleep - Lecture Notes" },
        { range: [36, 40], type: "text", instr: "Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "Sleep - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "Most adults need about ______ hours of sleep a night.", a: ["eight", "8"], trap: "Nine hours is the amount teenagers need. Most adults need about eight hours a night.", anchor: 4 },
        { n: 32, type: "text", label: "During sleep, the brain moves important information into long-term ______.", a: ["memory"], trap: "Short-term memory holds things only briefly. During sleep, the brain stores important information in long-term memory.", anchor: 5 },
        { n: 33, type: "text", label: "Each sleep cycle lasts about ______ minutes.", a: ["90", "ninety"], trap: "Four or five is the number of cycles in a normal night, not the length of one cycle. Each single cycle lasts about ninety minutes.", anchor: 6 },
        { n: 34, type: "text", label: "In the deepest stage of sleep, the body releases growth ______.", a: ["hormones"], trap: "Repair and growth both happen in deep sleep, but the note asks what the body releases: growth hormones.", anchor: 7 },
        { n: 35, type: "text", label: "The most vivid dreams happen during ______ sleep.", a: ["rem"], trap: "We dream a little in other stages too, but the most vivid dreams happen in REM sleep, when the eyes move quickly.", anchor: 8 },
        { n: 36, type: "text", label: "In one study, tired drivers made as many mistakes as drivers who had drunk ______.", a: ["alcohol"], trap: "The study compared tired drivers with drivers who had drunk alcohol. Coffee and tiredness itself are not the missing word.", anchor: 9 },
        { n: 37, type: "text", label: "Bright ______ in the evening makes it harder to fall asleep.", a: ["light"], trap: "The advice is about dimming the lights before bed. It is bright light in the evening that tells the brain to stay awake.", anchor: 10 },
        { n: 38, type: "text", label: "The best bedroom temperature for sleep is about ______ degrees.", a: ["18", "eighteen"], trap: "The comparison is with a warm room, which is worse. The cool temperature the lecturer recommends is about eighteen degrees.", anchor: 11 },
        { n: 39, type: "text", label: "Going to bed at the same time every night trains the body's internal ______.", a: ["clock"], trap: "The lecturer calls it the body's internal clock, trained by regular habits. Listen for the exact noun he uses.", anchor: 12 },
        { n: 40, type: "text", label: "The lecturer describes sleep as the body's nightly ______ work.", a: ["repair"], trap: "The closing line of the lecture calls sleep the body's nightly repair work. Listen right to the end - the final sentence holds the answer.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about sleep. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "Most adults need about eight hours of sleep each night, although teenagers need even more - around nine hours." },
        { t: "speech", sp: "m", text: "During sleep, the brain sorts the day's experiences and stores important information in the long-term memory. Short-term memory holds things only briefly." },
        { t: "speech", sp: "m", text: "Sleep happens in cycles. Each cycle lasts about ninety minutes, and a normal night contains four or five of these cycles." },
        { t: "speech", sp: "m", text: "The deepest stage of sleep is when the body repairs itself. It is also the stage when children grow, because the body releases growth hormones." },
        { t: "speech", sp: "m", text: "Dreams occur mainly in the stage called REM sleep, when the eyes move quickly under the eyelids. We dream in other stages too, but REM dreams are the most vivid." },
        { t: "speech", sp: "m", text: "Lack of sleep affects concentration. In one study, tired drivers made as many mistakes as drivers who had drunk alcohol, and far more than drivers who had only drunk coffee." },
        { t: "speech", sp: "m", text: "Light has a powerful effect on sleep. Bright light in the evening tells the brain to stay awake, so experts advise dimming the lights an hour before bed." },
        { t: "speech", sp: "m", text: "The temperature of the bedroom also matters. A cool room, around eighteen degrees, helps people fall asleep faster than a warm room." },
        { t: "speech", sp: "m", text: "Finally, regular habits matter. Going to bed at the same time every night trains the body's internal clock, so you wake naturally at the same time too." },
        { t: "speech", sp: "m", text: "So sleep is not wasted time. It is, as I tell my students, the body's nightly repair work - and it is completely free. Thank you." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

const LISTENING_18 = {
  id: "listening-18",
  title: "Listening Test 2",
  sections: [
    {
      no: 1, range: [1, 10], title: "Renting a car",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the booking form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "City Car Hire - Booking Form" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "Which type of car does the man choose?", opts: ["a small family car", "an estate car", "a sports car"], a: 0, trap: "An estate car would be too big and a sports car is far too expensive. The car he chooses is a small family car.", anchor: 5 },
        { n: 2, type: "mcq", q: "For how many days does he rent the car?", opts: ["three days", "five days", "seven days"], a: 1, trap: "He first thought of three days, and seven days is longer than he needs. After changing his plans, he rents the car for five days.", anchor: 7 },
        { n: 3, type: "mcq", q: "Which insurance does he choose?", opts: ["basic cover only", "full cover", "no insurance"], a: 1, trap: "Basic cover is included in the price, but it does not cover the tyres. He decides to pay extra for full cover.", anchor: 9 },
        { n: 4, type: "mcq", q: "Which extra does he ask for?", opts: ["a child seat", "a satellite navigation system", "an extra driver"], a: 1, trap: "He does not need a child seat because his children are older, and his wife will not drive, so no extra driver is needed. He asks for a satellite navigation system.", anchor: 11 },
        { n: 5, type: "text", label: "Customer surname:", a: ["whitfield"], trap: "The surname is spelled out letter by letter: W-H-I-T-F-I-E-L-D. Write exactly the spelling you hear.", anchor: 13 },
        { n: 6, type: "text", label: "Collection date: ______ August", a: ["23rd", "23"], trap: "He flies in on the 22nd of August, but he collects the car the day after, on the 23rd. The form asks for the collection date.", anchor: 15 },
        { n: 7, type: "text", label: "Collection time:", a: ["10.30", "10:30", "ten thirty"], trap: "His train arrives at half past nine, but he will reach the office at 10.30. The time on the form is the collection time, not the train time.", anchor: 17 },
        { n: 8, type: "text", label: "Telephone number: 07922 416 ______", a: ["805"], trap: "Only the last three digits are missing from the form. Listen to the end of the number he gives: eight oh five.", anchor: 19 },
        { n: 9, type: "text", label: "Deposit to pay today (£):", a: ["40", "£40"], trap: "One hundred and ninety pounds is the total price for the five days. The deposit he pays today is forty pounds.", anchor: 21 },
        { n: 10, type: "text", label: "Return office: ______ Street", a: ["bridge"], trap: "The airport office is closed for repairs, so the car must be returned to the office in Bridge Street.", anchor: 22 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a man and a woman at a car hire company. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "f", text: "Good afternoon, City Car Hire. How can I help you?" },
        { t: "speech", sp: "m", text: "Hello. I would like to rent a car for a holiday trip. An estate car would be too big for us, and a sports car is far too expensive, so a small family car would be perfect." },
        { t: "speech", sp: "f", text: "Certainly. How long would you like the car for? Many people take one for a week." },
        { t: "speech", sp: "m", text: "I first thought three days, but we have changed our plans, so I need the car for five days. Seven days is longer than we need." },
        { t: "speech", sp: "f", text: "Would you like to add insurance? Basic cover is included in the price, but full cover costs a little extra." },
        { t: "speech", sp: "m", text: "I will take the full cover, please. The basic cover does not include the tyres, and I do not want any surprises." },
        { t: "speech", sp: "f", text: "And do you need any extras? We can offer a child seat, a satellite navigation system, or an extra driver on the agreement." },
        { t: "speech", sp: "m", text: "We do not need a child seat, as our children are older now, and my wife will not drive on this trip, so we do not need an extra driver either. But a satellite navigation system would be very useful." },
        { t: "speech", sp: "f", text: "Let me take your details. What is your surname, please?" },
        { t: "speech", sp: "m", text: "My surname is Whitfield - that is W, H, I, T, F, I, E, L, D." },
        { t: "speech", sp: "f", text: "And on which date would you like to collect the car?" },
        { t: "speech", sp: "m", text: "We fly in on the twenty-second of August, but I will collect the car the day after, on the twenty-third." },
        { t: "speech", sp: "f", text: "What time will you come to our office?" },
        { t: "speech", sp: "m", text: "Our train arrives at half past nine, so I will be with you at ten thirty - that is 10.30." },
        { t: "speech", sp: "f", text: "Could I have a contact telephone number, please?" },
        { t: "speech", sp: "m", text: "Yes, it is oh seven nine double two, four one six, eight oh five." },
        { t: "speech", sp: "f", text: "The total price for five days, with full cover, is one hundred and ninety pounds. You pay a deposit today, and the rest when you collect the car." },
        { t: "speech", sp: "m", text: "That is fine. I will pay the deposit of forty pounds now, by card." },
        { t: "speech", sp: "f", text: "One more thing - the car must be returned to our office in Bridge Street. Our airport office is closed for repairs this month." },
        { t: "speech", sp: "m", text: "Bridge Street - that is fine, it is near my hotel." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about a steam railway",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "Which building is described in each statement? Choose A (the engine shed), B (the signal box) or C (the station café) next to Questions 16-20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "When was the railway built?", opts: ["in 1876", "in 1963", "in 1985"], a: 0, trap: "The line closed to passengers in 1963 and volunteers reopened it in 1985. It was built much earlier, in 1876, to carry coal.", anchor: 4 },
        { n: 12, type: "mcq", q: "How long does the journey to Highfield take?", opts: ["thirty minutes", "forty minutes", "fifty minutes"], a: 1, trap: "Ten o'clock and half past four are the first and last train times, not the journey length. The journey itself takes forty minutes.", anchor: 5 },
        { n: 13, type: "mcq", q: "How much does a family ticket cost?", opts: ["£24", "£30", "£36"], a: 1, trap: "Buying two adult tickets and two child tickets separately would cost £36. The family ticket is cheaper, at £30.", anchor: 6 },
        { n: 14, type: "mcq", q: "When was the engine called the Green Duchess built?", opts: ["in 1934", "in 1952", "in 1990"], a: 0, trap: "The smaller engine was built in 1952, and the Green Duchess only arrived at the railway in 1990. She was built in 1934.", anchor: 7 },
        { n: 15, type: "mcq", q: "What must visitors do if they want to travel on the afternoon tea train?", opts: ["book in advance", "arrive before ten o'clock", "buy a family ticket"], a: 0, trap: "Ordinary trains never need booking, but the popular afternoon tea train on Sundays must be booked in advance.", anchor: 8 },
        { n: 16, type: "match", q: "the oldest building on the site", opts: ["the engine shed", "the signal box", "the station café"], a: 0, trap: "The signal box dates from 1902 and the café opened only five years ago. The engine shed, from 1876, is the oldest building.", anchor: 9 },
        { n: 17, type: "match", q: "the building that visitors cannot enter", opts: ["the engine shed", "the signal box", "the station café"], a: 1, trap: "The signal box is still in use, so visitors cannot go inside it. The other two buildings are open to everyone.", anchor: 10 },
        { n: 18, type: "match", q: "the building with the best view of the trains", opts: ["the engine shed", "the signal box", "the station café"], a: 2, trap: "The best view of trains arriving and leaving is from the station café, not from the shed or the signal box.", anchor: 10 },
        { n: 19, type: "match", q: "the building where children can climb onto an old engine", opts: ["the engine shed", "the signal box", "the station café"], a: 0, trap: "Children can climb onto the footplate of an old engine inside the engine shed. This is a different fact about the shed from its age in Question 16.", anchor: 11 },
        { n: 20, type: "match", q: "the building where hot meals are served until four o'clock", opts: ["the engine shed", "the signal box", "the station café"], a: 2, trap: "Hot meals are served in the café until four o'clock. Near the signal box there is only a picnic area, with no hot food.", anchor: 11 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about a steam railway. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "f", text: "Welcome to the Millbrook Steam Railway. Our line was built in 1876 to carry coal from the local mines. It closed to passengers in 1963, and volunteers reopened it in 1985." },
        { t: "speech", sp: "f", text: "The journey from Millbrook to Highfield takes forty minutes. The first train of the day leaves at ten o'clock, and the last train returns at half past four." },
        { t: "speech", sp: "f", text: "Tickets cost twelve pounds for adults, and children travel for six pounds. A family ticket, for two adults and two children, costs thirty pounds, so it is cheaper than buying four separate tickets." },
        { t: "speech", sp: "f", text: "Our most famous engine is the Green Duchess, which was built in 1934 and worked on the main line to London for many years before she came to us in 1990. Our smaller engine, the City of Wells, was built in 1952." },
        { t: "speech", sp: "f", text: "On Sundays, we run a special afternoon tea train. You must book for this train in advance, because it is very popular. The ordinary trains never need booking." },
        { t: "speech", sp: "f", text: "Now let me tell you about the buildings you can visit. The engine shed is the oldest building on the site - it dates from 1876, the year the line opened. The signal box was built later, in 1902, and the station café is modern - it opened only five years ago." },
        { t: "speech", sp: "f", text: "The signal box is the only building that visitors cannot enter, because the equipment inside is still in use. From the station café, on the other hand, you get the best view of the trains arriving and leaving." },
        { t: "speech", sp: "f", text: "Children especially enjoy the engine shed, where they can climb onto the footplate of an old engine. And if you are hungry after your visit, the café serves hot meals until four o'clock, while near the signal box there is only a small picnic area." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Discussing a presentation on recycling",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who is responsible for each task? Choose A (Emma), B (Jack) or C (Priya) next to Questions 26-30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "The students' presentation will be about", opts: ["plastic in the oceans.", "recycling in their own town.", "the history of recycling."], a: 1, trap: "Plastic in the oceans was too wide a topic, and Jack's idea, the history of recycling, was not chosen. They decided to focus on recycling in their own town.", anchor: 4 },
        { n: 22, type: "mcq", q: "How long will the students speak for, not counting questions?", opts: ["fifteen minutes", "twenty minutes", "twenty-five minutes"], a: 0, trap: "The whole session is twenty minutes, but five of those are for questions. Their speaking time is fifteen minutes. Twenty-five minutes was the length of their last, over-long presentation.", anchor: 6 },
        { n: 23, type: "mcq", q: "What percentage of its rubbish does their town recycle?", opts: ["32 per cent", "45 per cent", "58 per cent"], a: 0, trap: "Forty-five per cent is the figure for the whole country, and 58 per cent is the best town in the country. Their own town recycles 32 per cent, according to the council report.", anchor: 8 },
        { n: 24, type: "mcq", q: "The slides will mainly contain", opts: ["photographs.", "detailed text.", "several charts."], a: 0, trap: "Their last slides had too much text, and this time they will use only one chart for the figures. The slides will mainly contain photographs.", anchor: 9 },
        { n: 25, type: "mcq", q: "When will the students give their presentation?", opts: ["on Tuesday the 12th", "on Thursday the 14th", "on Friday the 15th"], a: 2, trap: "Tuesday the 12th was the old date, and Thursday the 14th is when the other group presents. Their tutor moved their presentation to Friday the 15th.", anchor: 12 },
        { n: 26, type: "match", q: "writing the introduction", opts: ["Emma", "Jack", "Priya"], a: 1, trap: "Jack says introductions are his strong point and he will write this one himself. Do not confuse his task with Emma's research.", anchor: 13 },
        { n: 27, type: "match", q: "finding the exact recycling figures", opts: ["Emma", "Jack", "Priya"], a: 0, trap: "Emma will do the research on the council website and find the exact figures. Jack found a website earlier, but the figures task is Emma's.", anchor: 14 },
        { n: 28, type: "match", q: "designing the slides", opts: ["Emma", "Jack", "Priya"], a: 2, trap: "Priya did a design course last term, so she will design the slides. The others only discuss what the slides should contain.", anchor: 15 },
        { n: 29, type: "match", q: "timing the rehearsal", opts: ["Emma", "Jack", "Priya"], a: 2, trap: "Jack suggests the job, but it is Priya who agrees to do it - she says she will time them while they rehearse.", anchor: 17 },
        { n: 30, type: "match", q: "writing the conclusion", opts: ["Emma", "Jack", "Priya"], a: 0, trap: "Priya reminds Emma that Emma agreed to write the conclusion, because her last one was so good. The conclusion is Emma's task, not Priya's.", anchor: 17 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear three students, Emma, Jack and Priya, discussing a group presentation about recycling. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "f", text: "Our presentation has to be about recycling. At first we thought of talking about plastic in the oceans, but our tutor said that topic is too wide. Jack wanted to do the history of recycling, but we decided to focus on recycling in our own town." },
        { t: "speech", sp: "m", text: "How long should the presentation be? The guidelines say twenty minutes in total." },
        { t: "speech", sp: "f2", text: "Yes, but that twenty minutes includes questions at the end. So we speak for fifteen minutes, and then there are five minutes for questions. Last time we spoke for twenty-five minutes, and it was far too long." },
        { t: "speech", sp: "m", text: "We need some statistics. I found a website that says forty-five per cent of rubbish is recycled, and the best town in the country reaches fifty-eight per cent." },
        { t: "speech", sp: "f", text: "Careful - that forty-five per cent is for the whole country. For our town, the council report says thirty-two per cent. Let us use the council figure." },
        { t: "speech", sp: "f2", text: "For the slides, I think we should use photographs rather than lots of text. Our tutor said our last slides had far too many words." },
        { t: "speech", sp: "m", text: "I agree. Photographs, and maybe one chart to show the figures. We can explain everything else ourselves." },
        { t: "speech", sp: "f", text: "When do we have to give the presentation? I wrote down Tuesday the twelfth in my diary." },
        { t: "speech", sp: "f2", text: "That was the old date. It is not Thursday the fourteenth either - that is when the other group presents. The tutor has moved ours to Friday the fifteenth, because of the exams that week." },
        { t: "speech", sp: "m", text: "Now, who does what? I am happy to write the introduction - introductions are my strong point." },
        { t: "speech", sp: "f", text: "Then I will do the research on the council website and find the exact figures we need." },
        { t: "speech", sp: "f2", text: "And I will design the slides, since I did the design course last term." },
        { t: "speech", sp: "m", text: "We also need someone to practise the timing and keep us to fifteen minutes. Priya, could you do that while we rehearse?" },
        { t: "speech", sp: "f2", text: "Yes, I will time us. And Emma, you said you would write the conclusion, because you wrote such a good one last time." },
        { t: "speech", sp: "f", text: "Yes, that is right. So Jack introduces, I research and write the conclusion, and Priya designs the slides and times us." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: An ancient Roman town",
      groups: [
        { range: [31, 35], type: "text", instr: "Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "An Ancient Roman Town - Lecture Notes" },
        { range: [36, 40], type: "text", instr: "Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "An Ancient Roman Town - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "The town was founded in the ______ century.", a: ["first", "1st", "1"], trap: "Other centuries are mentioned later for the walls and the town's decline. The town itself was founded in the first century AD.", anchor: 4 },
        { n: 32, type: "text", label: "About ______ people lived in the town at its busiest.", a: ["ten thousand", "10000", "10,000"], trap: "Seven thousand is the number of spectators the amphitheatre could hold - a different number. About ten thousand people lived in the town.", anchor: 5 },
        { n: 33, type: "text", label: "The town walls were made of ______.", a: ["stone"], trap: "The first walls were made of earth, but they were replaced by walls of stone. The notes ask what the walls were made of - the lasting material is stone.", anchor: 6 },
        { n: 34, type: "text", label: "In the centre of the town was the forum, a large open ______.", a: ["square"], trap: "The basilica next to the forum was the main public building, but the forum itself is described as a large open square.", anchor: 7 },
        { n: 35, type: "text", label: "Outside the walls, the Romans built a large ______.", a: ["amphitheatre", "amphitheater"], trap: "The public baths are mentioned later and stood inside the town. The large building outside the walls was the amphitheatre.", anchor: 8 },
        { n: 36, type: "text", label: "Water reached the town through underground ______.", a: ["pipes"], trap: "The water came from a spring several miles away, but it travelled through underground pipes. The question asks how it reached the town.", anchor: 9 },
        { n: 37, type: "text", label: "The most common objects found by archaeologists are pieces of ______.", a: ["pottery"], trap: "Many workshops are mentioned, but the objects archaeologists actually find most often are pieces of pottery.", anchor: 10 },
        { n: 38, type: "text", label: "By the ______ century, the town was completely empty.", a: ["seventh", "7th", "7"], trap: "The town began to decline in the fifth century, but it was not completely empty until the seventh century.", anchor: 11 },
        { n: 39, type: "text", label: "Excavations at the site began in the ______ century.", a: ["nineteenth", "19th", "19"], trap: "Excavations continue today, but they began in the nineteenth century. Do not write the present day.", anchor: 12 },
        { n: 40, type: "text", label: "Today, visitors can visit a small ______ near the site.", a: ["museum"], trap: "Visitors can also walk along the town walls, but the building they can visit near the site is a small museum.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about an ancient Roman town. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "The Roman town of Calleva, in the south of England, was founded in the first century AD. Unlike many Roman towns, it was not built on the site of an earlier city, but on open farmland." },
        { t: "speech", sp: "m", text: "At its busiest, about ten thousand people lived in Calleva. That made it one of the largest towns in Roman Britain, though Londinium, modern London, was even bigger." },
        { t: "speech", sp: "m", text: "The town was protected by strong walls made of stone. The very first walls had been made of earth, but these were replaced by stone ones in the third century." },
        { t: "speech", sp: "m", text: "In the centre of Calleva stood the forum, a large open square where people met and traded. Next to it was the basilica, the town's main public building, where legal business was done." },
        { t: "speech", sp: "m", text: "The Romans also built a large amphitheatre outside the walls, where crowds watched games and public events. It could hold about seven thousand spectators." },
        { t: "speech", sp: "m", text: "Water reached the town through underground pipes from a spring several miles away. The public baths, which every Roman town needed, used a great deal of this water." },
        { t: "speech", sp: "m", text: "Archaeologists have found the remains of many workshops in Calleva. The most common objects they find are pieces of pottery, which was made in the town and sold in markets all around the region." },
        { t: "speech", sp: "m", text: "The town began to decline in the fifth century, as Roman rule in Britain ended. By the seventh century, the town was completely empty, and its buildings were slowly covered by earth and grass." },
        { t: "speech", sp: "m", text: "Excavations at Calleva began in the nineteenth century, and they continue today. Because the site was never built on again, the Roman streets survive under a layer of soil only about half a metre deep." },
        { t: "speech", sp: "m", text: "Today, visitors can walk along the town's walls and visit a small museum near the site. Calleva shows us, better than almost anywhere else, how a Roman town was planned. Thank you." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

const LISTENING_IDP_12 = {
  id: "listening-idp-12",
  title: "Listening Test 12",
  sections: [
    {
      no: 1, range: [1, 10], title: "Joining a language school",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the enrolment form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "Riverside Language School - Enrolment Form" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "Which language does the man want to learn?", opts: ["Korean", "Japanese", "Mandarin"], a: 1, trap: "His friend is learning Korean at the school and he studied Mandarin at university, but Japanese is the language he asks to join. The other two are not his choice.", anchor: 5 },
        { n: 2, type: "mcq", q: "Why does he want to learn the language?", opts: ["for his job", "for a holiday", "to talk to his family"], a: 1, trap: "He says clearly that his company does not need the language, and his family does not speak it. He wants it for a holiday in Japan in the autumn.", anchor: 7 },
        { n: 3, type: "mcq", q: "Which class time does he choose?", opts: ["Monday mornings", "Wednesday evenings", "Saturday afternoons"], a: 1, trap: "Monday mornings clash with his job and he plays football on Saturday afternoons. Wednesday evenings are the only time that works for him.", anchor: 9 },
        { n: 4, type: "mcq", q: "What is included in the course fee?", opts: ["the textbook", "the online materials", "the end-of-course exam"], a: 1, trap: "The textbook costs twenty-five pounds extra and the exam costs forty pounds. Only the online materials are included in the fee.", anchor: 10 },
        { n: 5, type: "text", label: "Student surname:", a: ["whitfield"], trap: "The surname is spelled out letter by letter: W-H-I-T-F-I-E-L-D. Write exactly the spelling you hear.", anchor: 11 },
        { n: 6, type: "text", label: "Course start date: ______ March", a: ["10th", "10"], trap: "The new term opens on the third of March, but his Wednesday class starts a week later, on the tenth. The form asks for his course start date.", anchor: 12 },
        { n: 7, type: "text", label: "Mobile number: 07913 642 ______", a: ["587"], trap: "Only the last three digits are missing from the form. Listen to the very end of the number he gives: five eight seven.", anchor: 13 },
        { n: 8, type: "text", label: "Total course fee (£):", a: ["180", "£180"], trap: "Twenty-five pounds is the extra cost of the textbook, not the fee. The total course fee is one hundred and eighty pounds.", anchor: 10 },
        { n: 9, type: "text", label: "Classroom: Room ______", a: ["6"], trap: "Room 4 is where the Korean class meets, next door. His Japanese class is in Room 6, upstairs.", anchor: 14 },
        { n: 10, type: "text", label: "Teacher: Ms ______", a: ["tanaka"], trap: "Mr Ito teaches the Mandarin class. The man's Japanese teacher is Ms Tanaka.", anchor: 16 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a man and a receptionist at a language school. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "f", text: "Good afternoon, Riverside Language School. Can I help you?" },
        { t: "speech", sp: "m", text: "Hello. I would like to join a Japanese class, please. A friend of mine is learning Korean here, and I studied Mandarin at university, but Japanese is the language I really want to learn." },
        { t: "speech", sp: "f", text: "Of course. May I ask why you want to learn Japanese? Is it for your job?" },
        { t: "speech", sp: "m", text: "Not for work, actually - my company does not need it at all. I am going on holiday to Japan in the autumn, and I want to speak to people while I travel. My family does not speak Japanese, so it is not for them either." },
        { t: "speech", sp: "f", text: "We have classes on Monday mornings, Wednesday evenings and Saturday afternoons." },
        { t: "speech", sp: "m", text: "Monday mornings clash with my job, and I play football on Saturday afternoons, so Wednesday evenings would be best for me." },
        { t: "speech", sp: "f", text: "Wednesday evening it is. The fee is one hundred and eighty pounds for the twelve-week course. That includes all the online materials, but the textbook costs twenty-five pounds extra, and if you want to take the exam at the end, that is forty pounds." },
        { t: "speech", sp: "m", text: "That is fine. My name is Tom Whitfield - that is W, H, I, T, F, I, E, L, D." },
        { t: "speech", sp: "f", text: "Thank you, Mr Whitfield. The new term opens on the third of March, but your Wednesday class starts a week later, on the tenth of March." },
        { t: "speech", sp: "m", text: "My mobile number is oh seven nine one three, six four two, five eight seven." },
        { t: "speech", sp: "f", text: "Your class is in Room 6, upstairs. Room 4, next door, is where the Korean class meets." },
        { t: "speech", sp: "m", text: "And who will the teacher be?" },
        { t: "speech", sp: "f", text: "Your teacher is Ms Tanaka. Mr Ito teaches the Mandarin class, not yours." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about a night market",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "Which place at the market is the best place for each activity? Choose A (the food court), B (the craft lane) or C (the music stage) next to Questions 16-20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "The night market is held", opts: ["every Friday evening.", "every Saturday evening.", "every Sunday evening."], a: 1, trap: "Traders arrive on Friday to set up, and some visitors wrongly come on Sunday. Saturday is the only market day.", anchor: 4 },
        { n: 12, type: "mcq", q: "What time do the gates open to visitors?", opts: ["5 p.m.", "6 p.m.", "7 p.m."], a: 1, trap: "Five o'clock is when the traders arrive to prepare, and seven is when the live music begins. The gates open to visitors at six.", anchor: 5 },
        { n: 13, type: "mcq", q: "How many stalls are there at the market now?", opts: ["about 60", "about 90", "about 120"], a: 1, trap: "The market started with sixty stalls, and the council hopes for one hundred and twenty next year. At the moment there are about ninety.", anchor: 6 },
        { n: 14, type: "mcq", q: "What special event is happening this month?", opts: ["a cooking competition", "a craft fair", "a lantern parade"], a: 2, trap: "The cooking competition was last month, and the craft fair is in the town hall, not at the market. This month's special event is the lantern parade.", anchor: 7 },
        { n: 15, type: "mcq", q: "Where can visitors park free of charge?", opts: ["at the station car park", "behind the library", "at the sports centre"], a: 1, trap: "The station car park charges three pounds and the sports centre car park is for members only. Free parking is behind the library.", anchor: 8 },
        { n: 16, type: "match", q: "trying dishes from different countries", opts: ["the food court", "the craft lane", "the music stage"], a: 0, trap: "The food court, near the river entrance, is where twenty countries' dishes are sold. The other areas are for crafts and music, not food.", anchor: 9 },
        { n: 17, type: "match", q: "listening to local bands", opts: ["the food court", "the craft lane", "the music stage"], a: 2, trap: "Local bands play on the music stage at the far end of the market. Do not choose the food court just because it is mentioned first in the talk.", anchor: 10 },
        { n: 18, type: "match", q: "buying handmade gifts", opts: ["the food court", "the craft lane", "the music stage"], a: 1, trap: "Handmade gifts are sold on craft lane. The food court sells food, and the music stage is for performances.", anchor: 9 },
        { n: 19, type: "match", q: "watching street performers", opts: ["the food court", "the craft lane", "the music stage"], a: 2, trap: "The street performers entertain the crowds in the open space in front of the music stage, so the music stage is the place to go.", anchor: 10 },
        { n: 20, type: "match", q: "having your portrait drawn", opts: ["the food court", "the craft lane", "the music stage"], a: 1, trap: "The portrait artists work on craft lane, together with the gift stalls. They are not near the music stage.", anchor: 10 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about a night market. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "f", text: "Good evening, and welcome to the Riverside Night Market. Our market is held every Saturday evening. The traders come on Friday to set up their stalls, and some visitors arrive on Sunday by mistake, but Saturday is the only market day." },
        { t: "speech", sp: "f", text: "The gates open to visitors at six o'clock. The traders arrive from five to prepare, and the live music on the main stage begins at seven." },
        { t: "speech", sp: "f", text: "We now have about ninety stalls. When the market started five years ago, there were only sixty, and the council hopes we will reach one hundred and twenty next year." },
        { t: "speech", sp: "f", text: "This month we have something special: a lantern parade on the last Saturday of the month. Last month we held a cooking competition, and the craft fair you may have read about takes place in the town hall, not here." },
        { t: "speech", sp: "f", text: "If you come by car, you can park free of charge behind the library. The station car park charges three pounds, and the sports centre car park is for members only." },
        { t: "speech", sp: "f", text: "Now let me tell you about the different areas. The food court, near the river entrance, is the place to try dishes from twenty countries. Craft lane is full of stalls selling handmade gifts of every kind." },
        { t: "speech", sp: "f", text: "Portrait artists also work along craft lane, so you can have your portrait drawn there. At the far end of the market, the music stage is where local bands play, and street performers entertain the crowds in the open space in front of it." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Discussing a field trip",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who will be responsible for each task? Choose A (Lucy), B (Sam) or C (Lucy and Sam together) next to Questions 26-30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "Where is the field trip to?", opts: ["a coastal nature reserve", "a mountain village", "a city farm"], a: 0, trap: "The mountain village was the original plan, but its road is closed after the storms. The city farm trip is for younger students. Their trip is to the coastal nature reserve.", anchor: 4 },
        { n: 22, type: "mcq", q: "When is the field trip?", opts: ["next Tuesday", "next Thursday", "next Friday"], a: 1, trap: "Tuesday is impossible because of a science test, and the reserve does not take school groups on Fridays. They have chosen Thursday.", anchor: 6 },
        { n: 23, type: "mcq", q: "How will the students travel?", opts: ["by train", "by coach", "by minibus"], a: 1, trap: "The train is too expensive and the school minibus carries only fifteen students, but there are thirty of them. They are hiring a coach.", anchor: 8 },
        { n: 24, type: "mcq", q: "What must each student bring?", opts: ["a packed lunch", "waterproof boots", "a notebook and pen"], a: 2, trap: "Lunch is provided at the reserve café and waterproof boots can be borrowed there. The only things students must bring themselves are a notebook and pen.", anchor: 10 },
        { n: 25, type: "mcq", q: "What will the students study on the trip?", opts: ["birds and their habitats", "rock formations", "fishing methods"], a: 0, trap: "Rock formations are next term's topic, and fishing methods were studied by last year's class. This year's topic is birds and their habitats.", anchor: 12 },
        { n: 26, type: "match", q: "booking the coach", opts: ["Lucy", "Sam", "Lucy and Sam together"], a: 1, trap: "Sam says he will book the coach himself, in the same sentence as collecting the money. Lucy does neither of these jobs.", anchor: 13 },
        { n: 27, type: "match", q: "writing the permission letter for parents", opts: ["Lucy", "Sam", "Lucy and Sam together"], a: 0, trap: "Lucy offers to write the permission letter herself. It is not a shared task.", anchor: 14 },
        { n: 28, type: "match", q: "preparing the observation sheets", opts: ["Lucy", "Sam", "Lucy and Sam together"], a: 2, trap: "Sam suggests preparing the observation sheets together on Monday afternoon, and Lucy agrees. This is the one job they share.", anchor: 15 },
        { n: 29, type: "match", q: "collecting the money", opts: ["Lucy", "Sam", "Lucy and Sam together"], a: 1, trap: "Collecting the money is Sam's second job, mentioned together with booking the coach. Do not give it to Lucy.", anchor: 13 },
        { n: 30, type: "match", q: "presenting the trip report to the class", opts: ["Lucy", "Sam", "Lucy and Sam together"], a: 0, trap: "Lucy says she will present the trip report to the class when they get back. Sam does not offer to do it.", anchor: 16 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two students, Lucy and Sam, discussing a field trip. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "f2", text: "So, Sam, about the field trip. We were going to visit a mountain village, but the road there is closed after the storms, so the trip is to the coastal nature reserve instead. The city farm trip is only for the younger students." },
        { t: "speech", sp: "m2", text: "Right. And when are we going? I know Tuesday is impossible because of the science test." },
        { t: "speech", sp: "f2", text: "We have chosen Thursday. Friday would be nice, but the reserve does not take school groups on Fridays." },
        { t: "speech", sp: "m2", text: "How are we getting there? The train would be quick." },
        { t: "speech", sp: "f2", text: "The train is too expensive, and the school minibus only carries fifteen students, but there are thirty of us. So we are hiring a coach." },
        { t: "speech", sp: "m2", text: "What do we need to bring? Should everyone bring a packed lunch?" },
        { t: "speech", sp: "f2", text: "Lunch is provided at the reserve café, and we can borrow waterproof boots there. But everyone must bring their own notebook and pen for the observations." },
        { t: "speech", sp: "m2", text: "And the work itself - we are studying the birds and their habitats, are we not? Not the rock formations." },
        { t: "speech", sp: "f2", text: "That is right. Rocks are next term's topic. Last year the class studied fishing methods, but this year it is the birds." },
        { t: "speech", sp: "m2", text: "For the jobs, then: I will book the coach, and I will collect the money from everyone by Friday." },
        { t: "speech", sp: "f2", text: "Good. I will write the permission letter for parents, then." },
        { t: "speech", sp: "m2", text: "And the observation sheets - let us prepare those together on Monday afternoon." },
        { t: "speech", sp: "f2", text: "Agreed. And I will present the trip report to the class when we get back." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: Penguins",
      groups: [
        { range: [31, 35], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "Penguins - Lecture Notes" },
        { range: [36, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "Penguins - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "Most penguins live in the southern ______.", a: ["hemisphere"], trap: "The lecture stresses that no penguins live wild in the northern hemisphere. Almost all of them live in the southern hemisphere.", anchor: 4 },
        { n: 32, type: "text", label: "The largest penguin species is the ______ penguin.", a: ["emperor"], trap: "The king penguin looks similar but is a little smaller. The largest species is the emperor penguin.", anchor: 5 },
        { n: 33, type: "text", label: "Penguins eat fish, squid and small animals called ______.", a: ["krill"], trap: "Fish and squid are already written in the notes. The missing word is the tiny shrimp-like animals called krill.", anchor: 6 },
        { n: 34, type: "text", label: "A penguin's black and white colouring works as ______.", a: ["camouflage"], trap: "The lecturer says the colouring is not decoration. It works as camouflage, hiding the bird from above and below.", anchor: 7 },
        { n: 35, type: "text", label: "Penguins can drink ______ water because of a special gland.", a: ["sea", "salt"], trap: "Most birds cannot do this. A special gland above the eye lets penguins drink sea water by removing the salt.", anchor: 8 },
        { n: 36, type: "text", label: "The male emperor penguin balances the egg on his ______.", a: ["feet"], trap: "The egg is not held in a nest or under the wings. The male balances it on his feet, under a fold of skin, for about two months.", anchor: 9 },
        { n: 37, type: "text", label: "To keep warm in winter, penguins stand close together in a ______.", a: ["huddle"], trap: "The tight group the males form against the cold has a special name: a huddle. They take turns in the warm centre.", anchor: 10 },
        { n: 38, type: "text", label: "Several penguin species are decreasing because of changes in the ______.", a: ["climate"], trap: "The changes in the climate affect the krill and fish the penguins eat. That is the main reason the lecturer gives for the decrease.", anchor: 11 },
        { n: 39, type: "text", label: "Oil ______ are also a serious danger to penguins.", a: ["spills", "spill"], trap: "Oil spills destroy the waterproof quality of the feathers, and the birds swallow the oil when they clean themselves.", anchor: 12 },
        { n: 40, type: "text", label: "Scientists now count penguin colonies using ______ photographs.", a: ["satellite"], trap: "The colonies are too remote to count on foot. The final point of the lecture is that scientists now use satellite photographs, taken from space.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about penguins. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "Good morning. Today I am going to talk about penguins. Almost all penguins live in the southern hemisphere, around Antarctica and the coasts of South America, Africa and New Zealand. No penguins live wild in the northern hemisphere." },
        { t: "speech", sp: "m", text: "There are eighteen species of penguin. The largest is the emperor penguin, which can stand more than a metre tall. The king penguin looks similar, but it is a little smaller." },
        { t: "speech", sp: "m", text: "Penguins cannot fly, but they are superb swimmers. Their diet comes entirely from the sea: fish, squid, and tiny shrimp-like animals called krill." },
        { t: "speech", sp: "m", text: "Their black and white colouring is not decoration. It works as camouflage: from above, the dark back hides them in the dark sea, and from below, the white belly matches the bright surface." },
        { t: "speech", sp: "m", text: "Because they live beside the sea, penguins can drink sea water. A special gland above the eye removes the salt, something most birds cannot do." },
        { t: "speech", sp: "m", text: "Breeding is remarkable. The female emperor penguin lays one egg, and the male balances it on his feet, under a fold of skin, for about two months, without eating." },
        { t: "speech", sp: "m", text: "To survive the Antarctic winter, the males stand close together in a tight group called a huddle, taking turns to stand in the warm centre." },
        { t: "speech", sp: "m", text: "Sadly, several species are now decreasing. The main reason is changes in the climate, which affect the krill and fish that penguins feed on." },
        { t: "speech", sp: "m", text: "Oil spills are another serious danger, because oil destroys the waterproof quality of a penguin's feathers, and the birds swallow it when they clean themselves." },
        { t: "speech", sp: "m", text: "Finally, how do scientists study such remote animals? Today, colonies are counted using satellite photographs, taken from space. Thank you." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

const LISTENING_IDP_13 = {
  id: "listening-idp-13",
  title: "Listening Test 13",
  sections: [
    {
      no: 1, range: [1, 10], title: "Booking theatre tickets",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the booking form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "Grand Theatre - Ticket Booking Form" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "Which play does the man want to see?", opts: ["a musical", "a comedy", "a Shakespeare play"], a: 2, trap: "His sister recommended the new musical and he enjoyed the comedy last month, but the play he asks to book is Macbeth, a Shakespeare play.", anchor: 5 },
        { n: 2, type: "mcq", q: "When does he book tickets for?", opts: ["Friday evening", "Saturday afternoon", "Saturday evening"], a: 1, trap: "Friday evening is impossible because he works late, and his daughter has a music lesson on Saturday evening. He chooses Saturday afternoon.", anchor: 7 },
        { n: 3, type: "mcq", q: "Which seats does he choose?", opts: ["the front stalls", "the balcony", "the circle"], a: 2, trap: "The balcony is too far from the stage and the front stalls are too expensive for him. He picks the circle, in the middle.", anchor: 9 },
        { n: 4, type: "mcq", q: "How many tickets does he book?", opts: ["two", "three", "four"], a: 1, trap: "His son is mentioned, but the son is away at university and is not coming. The booking is for three people: the man, his wife and his daughter.", anchor: 11 },
        { n: 5, type: "text", label: "Customer surname:", a: ["whitfield"], trap: "The surname is spelled out letter by letter: W-H-I-T-F-I-E-L-D. Write exactly the spelling you hear.", anchor: 13 },
        { n: 6, type: "text", label: "Performance date: ______ November", a: ["23rd", "23"], trap: "The play runs until the thirtieth of November, but the performance he books is on the twenty-third.", anchor: 14 },
        { n: 7, type: "text", label: "Mobile number: 07921 664 ______", a: ["582"], trap: "Only the last three digits are missing from the form. He gives the number in parts, and it ends five eight two - 582.", anchor: 16 },
        { n: 8, type: "text", label: "Total to pay (£):", a: ["84", "£84"], trap: "Thirty-five pounds is the price of one front-stalls ticket. His three circle tickets, at twenty-eight pounds each, come to eighty-four pounds in total.", anchor: 17 },
        { n: 9, type: "text", label: "Payment method: ______ card", a: ["credit"], trap: "He does not carry much cash, so he pays by credit card. The missing word is credit.", anchor: 18 },
        { n: 10, type: "text", label: "Length of the show: ______ hours", a: ["two", "2"], trap: "Twenty minutes is the length of the interval, not the show. The whole show lasts two hours.", anchor: 19 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a man and a theatre box office assistant about booking tickets. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "f", text: "Good afternoon, Grand Theatre box office. How can I help you?" },
        { t: "speech", sp: "m", text: "Hello. I would like to book tickets for Macbeth, please. My sister keeps telling me to see the new musical, and I really enjoyed the comedy here last month, but Shakespeare is my first love." },
        { t: "speech", sp: "f", text: "Macbeth is playing all month. We still have seats for Friday evening, Saturday afternoon and Saturday evening." },
        { t: "speech", sp: "m", text: "Friday is impossible - I work late on Fridays. And my daughter has a music lesson on Saturday evening, so Saturday afternoon suits us best." },
        { t: "speech", sp: "f", text: "Where would you like to sit? The front stalls are nearest the stage, the circle is in the middle, and the balcony is up at the back." },
        { t: "speech", sp: "m", text: "The balcony feels too far from the stage, and the front stalls are rather expensive. We will take the circle, please." },
        { t: "speech", sp: "f", text: "And how many tickets do you need?" },
        { t: "speech", sp: "m", text: "Three, please: for me, my wife and my daughter. My son would love to come, but he is away at university." },
        { t: "speech", sp: "f", text: "May I have your surname for the booking, please?" },
        { t: "speech", sp: "m", text: "Whitfield - W, H, I, T, F, I, E, L, D." },
        { t: "speech", sp: "f", text: "Thank you, Mr Whitfield. That is the Saturday afternoon performance on the twenty-third of November. The play runs until the thirtieth, but the twenty-third is the date in your booking." },
        { t: "speech", sp: "f", text: "And a contact phone number, please, in case we need to reach you?" },
        { t: "speech", sp: "m", text: "Yes - my mobile is oh seven nine two one, six six four, five eight two." },
        { t: "speech", sp: "f", text: "Circle tickets are twenty-eight pounds each, so for three people the total is eighty-four pounds. Front stalls tickets cost thirty-five pounds each, so you have saved some money there." },
        { t: "speech", sp: "m", text: "I will pay by credit card, if that is all right. I do not carry much cash." },
        { t: "speech", sp: "f", text: "Credit card is fine. One last detail: the show lasts two hours in total, including a twenty-minute interval, and it finishes at about half past four." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about a mountain rescue service",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "Which place is each statement about? Choose A (the valley base), B (the mountain hut) or C (the training centre) next to Questions 16-20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "When was the rescue service founded?", opts: ["in 1958", "in 1968", "in 1978"], a: 1, trap: "The idea of a rescue team was first discussed in 1958, and the team moved to its present base in 1978. The service itself was founded in 1968.", anchor: 4 },
        { n: 12, type: "mcq", q: "How many volunteers does the service have now?", opts: ["about 25", "about 40", "about 60"], a: 1, trap: "Twenty-five is the number of experienced climbers in the team, and sixty is the number they hope to reach one day. The service has about forty volunteers now.", anchor: 5 },
        { n: 13, type: "mcq", q: "Most calls for help reach the team through", opts: ["the police.", "local hotels.", "the coastguard."], a: 0, trap: "Local hotels sometimes ring the team directly, and the coastguard works with them near the sea, but most calls come through the police.", anchor: 6 },
        { n: 14, type: "mcq", q: "What is the most important item walkers should carry?", opts: ["a torch", "a paper map", "extra food"], a: 1, trap: "A torch and extra food are both called useful, but the most important item is a paper map, because mobile phone batteries go flat quickly in cold weather.", anchor: 7 },
        { n: 15, type: "mcq", q: "The team's busiest season for rescues is", opts: ["spring.", "summer.", "winter."], a: 2, trap: "Summer brings the largest number of walkers to the hills, but the busiest season for rescues is winter, when the weather changes suddenly. Spring is the quietest time.", anchor: 8 },
        { n: 16, type: "match", q: "where new volunteers do their first training", opts: ["the valley base", "the mountain hut", "the training centre"], a: 2, trap: "New volunteers start at the training centre in the town, not at the valley base where the vehicles and equipment are kept.", anchor: 9 },
        { n: 17, type: "match", q: "where the team's helicopter is kept", opts: ["the valley base", "the mountain hut", "the training centre"], a: 0, trap: "The helicopter is kept at the valley base, beside the river. The mountain hut is only a shelter for walkers.", anchor: 9 },
        { n: 18, type: "match", q: "where walkers can shelter in bad weather", opts: ["the valley base", "the mountain hut", "the training centre"], a: 1, trap: "The mountain hut, high on the pass, is where walkers can shelter if the weather turns bad. It is not a rescue base.", anchor: 9 },
        { n: 19, type: "match", q: "where all the team's equipment is stored", opts: ["the valley base", "the mountain hut", "the training centre"], a: 0, trap: "All the ropes, stretchers and radios are stored at the valley base, because lorries can reach it easily in winter.", anchor: 10 },
        { n: 20, type: "match", q: "where the annual open day is held", opts: ["the valley base", "the mountain hut", "the training centre"], a: 2, trap: "The open day, when the public can meet the team, is held at the training centre every September.", anchor: 10 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk by a member of a mountain rescue service. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "f", text: "Good morning, and thank you for inviting me. Our mountain rescue service was founded in 1968. The idea of a rescue team was first discussed ten years earlier, in 1958, and in 1978 we moved into the base we still use today." },
        { t: "speech", sp: "f", text: "Today the service has about forty volunteers. Roughly twenty-five of them are experienced climbers, and the rest are drivers, radio operators and first aiders. One day we hope to have sixty volunteers, but forty is our number at the moment." },
        { t: "speech", sp: "f", text: "When someone is lost or injured, most calls reach us through the police, who pass the details to our duty leader. Local hotels sometimes ring us directly, and we work with the coastguard on the cliffs near the sea, but the police are our main contact." },
        { t: "speech", sp: "f", text: "People often ask what walkers should carry. A torch is useful after dark, and extra food is always sensible. But the single most important item is a paper map, because mobile phone batteries go flat very quickly in cold weather." },
        { t: "speech", sp: "f", text: "Summer brings the largest number of walkers to the hills. But our busiest season for rescues is actually winter, when the weather can change in minutes. Spring is usually our quietest time." },
        { t: "speech", sp: "f", text: "We work from three places. New volunteers do their first training at our training centre in the town. Our helicopter is kept at the valley base, beside the river. And high on the mountain pass there is a small mountain hut, where walkers can shelter if the weather turns bad." },
        { t: "speech", sp: "f", text: "All of our equipment - ropes, stretchers and radios - is stored at the valley base, because lorries can reach it easily in winter. Finally, if you would like to meet the team, our open day is held at the training centre every September." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Discussing a survey on student jobs",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who will do each task? Choose A (Sophie), B (Jack) or C (both of them) next to Questions 26-30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "Where will the students carry out their survey?", opts: ["in the library", "in the student café", "outside the lecture halls"], a: 1, trap: "The library was Sophie's first idea and the lecture halls were Jack's suggestion, but they agreed on the student café.", anchor: 4 },
        { n: 22, type: "mcq", q: "What is the main aim of the survey?", opts: ["to find out how much students earn", "to find out how jobs affect study time", "to find out which jobs are most popular"], a: 1, trap: "They will not ask how much students earn, and the most popular jobs were already listed in last year's report. Their aim is to find out how part-time jobs affect study time.", anchor: 5 },
        { n: 23, type: "mcq", q: "How many students will they survey?", opts: ["fifty", "one hundred", "two hundred"], a: 1, trap: "Fifty would be too small a sample and two hundred would take too long. They decide on one hundred students.", anchor: 6 },
        { n: 24, type: "mcq", q: "How will they ask the questions?", opts: ["by email", "face to face", "by phone"], a: 1, trap: "Email questionnaires are usually ignored, and they do not have students' phone numbers. They will ask people face to face in the café.", anchor: 7 },
        { n: 25, type: "mcq", q: "When must the survey results be ready?", opts: ["at the end of March", "in the middle of April", "at the end of April"], a: 1, trap: "The end of March is too soon, and the end of April is the deadline for their final essay. The tutor wants the survey results by the middle of April.", anchor: 8 },
        { n: 26, type: "match", q: "writing the survey questions", opts: ["Sophie", "Jack", "both of them"], a: 2, trap: "Writing the questions is a shared job - they will do it together, so the answer is both of them, not just one student.", anchor: 9 },
        { n: 27, type: "match", q: "interviewing students in the café", opts: ["Sophie", "Jack", "both of them"], a: 1, trap: "Jack is good with people, so he will do the interviews in the café. Sophie's jobs are on the computer.", anchor: 9 },
        { n: 28, type: "match", q: "entering the results into the computer", opts: ["Sophie", "Jack", "both of them"], a: 0, trap: "Sophie will enter the results into the computer, because she is faster at it. Jack does not offer to do this job.", anchor: 10 },
        { n: 29, type: "match", q: "drawing the graphs", opts: ["Sophie", "Jack", "both of them"], a: 0, trap: "The graphs are also Sophie's task. Jack says she can draw them as well as enter the results.", anchor: 10 },
        { n: 30, type: "match", q: "presenting the findings to the class", opts: ["Sophie", "Jack", "both of them"], a: 2, trap: "The presentation will be given by both of them together, not by one student alone.", anchor: 10 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two students, Sophie and Jack, discussing a survey they are planning about student jobs. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "m", text: "Sophie, about our survey on student jobs - where shall we ask people? You first thought of the library, and I suggested standing outside the lecture halls, but I think we agreed the student café is the best place." },
        { t: "speech", sp: "f", text: "Yes, the café. Now, our main aim: we want to find out how part-time jobs affect students' study time. We should not ask about how much money they earn - that is private - and last year's report already listed the most popular jobs." },
        { t: "speech", sp: "m", text: "How many students should we survey? Fifty would be quick, but our tutor said that is too small a sample. Two hundred would take us weeks. Let us go for one hundred." },
        { t: "speech", sp: "f", text: "And how do we ask them? An email questionnaire is easy, but students usually ignore those, and we do not have their phone numbers for phone interviews. Face to face in the café is slower, but people actually answer." },
        { t: "speech", sp: "m", text: "When is it due? The tutor wants the results by the middle of April. The end of March would be too soon for us, and the end of April is the deadline for our final essay, which is a different piece of work." },
        { t: "speech", sp: "f", text: "Let us divide the work. First, we will write the survey questions together - that is a job for both of us. Jack, you are good with people, so you can interview the students in the café." },
        { t: "speech", sp: "m", text: "Fine. And you can enter all the results into the computer, Sophie - you are much faster at that. You can draw the graphs as well. Then we will present our findings to the class together." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: Earthquakes",
      groups: [
        { range: [31, 35], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "Earthquakes - Lecture Notes" },
        { range: [36, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "Earthquakes - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "Earthquakes happen where huge pieces of the Earth's surface, called ______, push against each other.", a: ["plates"], trap: "The cracks between the pieces are called faults, but the note asks for the pieces themselves: plates.", anchor: 4 },
        { n: 32, type: "text", label: "The point underground where an earthquake starts is called the ______.", a: ["focus"], trap: "The epicentre is the place on the surface directly above the earthquake. The starting point underground is the focus.", anchor: 5 },
        { n: 33, type: "text", label: "Scientists record the shaking with an instrument called a ______.", a: ["seismometer"], trap: "The seismogram is the printed record the instrument draws. The instrument itself is the seismometer.", anchor: 6 },
        { n: 34, type: "text", label: "The strongest earthquake ever recorded happened in the year ______.", a: ["1960"], trap: "The famous San Francisco earthquake was in 1906, but the strongest ever recorded was in Chile in 1960.", anchor: 7 },
        { n: 35, type: "text", label: "Most earthquakes occur around the edge of the ______ Ocean.", a: ["pacific"], trap: "The Atlantic coast is described as having very few earthquakes. Most happen around the Pacific Ocean, in the Ring of Fire.", anchor: 8 },
        { n: 36, type: "text", label: "A tsunami can be caused by an earthquake under the ______.", a: ["sea"], trap: "A tsunami is caused by an earthquake under the sea, which lifts the water. An earthquake on land cannot push up such a wave.", anchor: 9 },
        { n: 37, type: "text", label: "The newest buildings in earthquake zones stand on foundations made of ______.", a: ["rubber"], trap: "Steel is used in the frames of modern buildings, but the newest foundations are made of rubber, which lets the building move gently.", anchor: 10 },
        { n: 38, type: "text", label: "There are many reports of ______ behaving strangely before an earthquake.", a: ["dogs", "dog"], trap: "Cats and birds appear in the old stories too, but the most common reports describe dogs behaving strangely.", anchor: 11 },
        { n: 39, type: "text", label: "The smaller shaking movements after a big earthquake are called ______.", a: ["aftershocks"], trap: "Movements that come before the main shock are called foreshocks. The ones after it are aftershocks.", anchor: 12 },
        { n: 40, type: "text", label: "Earthquakes remind us that the Earth is still ______.", a: ["changing"], trap: "The final sentence of the lecture gives the answer: the Earth is still changing. Listen right to the end.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about earthquakes. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "Good afternoon. Today I want to explain how earthquakes happen. The surface of the Earth is made of huge pieces of rock, called plates, and these plates move very slowly. Where two plates push against each other along cracks called faults, pressure builds up until the rock suddenly breaks - and that is an earthquake." },
        { t: "speech", sp: "m", text: "The point underground where the rock breaks is called the focus. The place on the surface directly above the focus has a different name: the epicentre. Students often mix these two up, so remember: focus below, epicentre above." },
        { t: "speech", sp: "m", text: "Scientists measure this shaking with an instrument called a seismometer. The line the instrument draws on paper is called a seismogram, and from it scientists can work out how strong the earthquake was." },
        { t: "speech", sp: "m", text: "The strongest earthquake ever recorded hit the coast of Chile in 1960. Many people think of the San Francisco earthquake of 1906, which destroyed much of the city, but the Chilean one was far more powerful." },
        { t: "speech", sp: "m", text: "Earthquakes are not spread evenly around the world. Most of them happen around the edge of the Pacific Ocean, in a belt known as the Ring of Fire. The coasts of the Atlantic, in contrast, have very few." },
        { t: "speech", sp: "m", text: "When an earthquake happens under the sea, the movement can lift the water and create a giant wave, called a tsunami. Such waves can travel across a whole ocean and flood land far away." },
        { t: "speech", sp: "m", text: "Engineers have learned to protect buildings. Many modern buildings have strong steel frames, but the newest designs stand on special rubber foundations. These allow the building to move gently with the shaking instead of cracking." },
        { t: "speech", sp: "m", text: "For centuries, people have told stories about animals sensing earthquakes early. Cats are said to hide, and birds to fall silent. But the most common reports describe dogs barking and behaving strangely in the hours before a quake." },
        { t: "speech", sp: "m", text: "Finally, remember that the shaking rarely stops at once. Small movements called foreshocks sometimes come before the main shock. The movements after the main earthquake are called aftershocks, and they may continue for days or even weeks." },
        { t: "speech", sp: "m", text: "So, to sum up: earthquakes are powerful and dangerous, but they also teach us something important. They remind us that the Earth beneath our feet is still changing. Thank you." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

const LISTENING_P10 = {
  id: "listening-pers-10",
  title: "Personalized Listening 10",
  sections: [
    {
      no: 1, range: [1, 10], title: "Signing up for a baking course",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the booking form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "Sunny Kitchen Cookery School - Baking Course Booking Form" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "Which course does the man sign up for?", opts: ["bread making", "pastry skills", "cake decorating"], a: 0, trap: "His wife took the pastry course and he thought about cake decorating, but bread making is the course he asks to sign up for.", anchor: 5 },
        { n: 2, type: "mcq", q: "Which level does he choose?", opts: ["beginner", "intermediate", "advanced"], a: 1, trap: "He bakes at home every weekend, so beginner would be too easy, and advanced is for professional bakers. Intermediate is the level he picks.", anchor: 7 },
        { n: 3, type: "mcq", q: "When will he attend classes?", opts: ["on Wednesday evenings", "on Saturday mornings", "on Sunday afternoons"], a: 0, trap: "Sunday afternoons are the pastry course, and he works on Saturday mornings. His intermediate class meets on Wednesday evenings.", anchor: 9 },
        { n: 4, type: "mcq", q: "How long is the course he books?", opts: ["four weeks", "six weeks", "eight weeks"], a: 1, trap: "Four weeks is the beginner course and eight weeks is the advanced one. The intermediate course he books lasts six weeks.", anchor: 10 },
        { n: 5, type: "text", label: "Student surname:", a: ["harrington"], trap: "The surname is spelled out letter by letter: H-A-R-R-I-N-G-T-O-N. Note the double R in the middle.", anchor: 11 },
        { n: 6, type: "text", label: "Course start date: ______ October", a: ["9th", "9"], trap: "The 2nd of October is when enrolment closes - a different date. The course itself starts on the 9th.", anchor: 12 },
        { n: 7, type: "text", label: "Mobile number: 07921 664 ______", a: ["517"], trap: "Only the last three digits are missing from the form. Listen to the end of the number he gives: five one seven.", anchor: 13 },
        { n: 8, type: "text", label: "Deposit to pay today (£):", a: ["40", "£40"], trap: "The rest of the fee, £140, is paid in October. The deposit he must pay today is £40.", anchor: 14 },
        { n: 9, type: "text", label: "Kitchen: Kitchen ______", a: ["3"], trap: "Kitchen 5, upstairs, is where the pastry group works. His baking class is in Kitchen 3, downstairs.", anchor: 15 },
        { n: 10, type: "text", label: "Students must bring their own ______.", a: ["apron"], trap: "Ingredients, equipment and knives are all provided by the school. The one thing students must bring themselves is an apron.", anchor: 17 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a man and a receptionist at a cookery school. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "f", text: "Good morning, Sunny Kitchen Cookery School. How can I help you?" },
        { t: "speech", sp: "m", text: "Hello. I would like to sign up for the bread making course, please. My wife took the pastry course here last year, and I did think about cake decorating, but bread is what I really want to learn." },
        { t: "speech", sp: "f", text: "Certainly. Have you done much baking before? We run courses at three levels." },
        { t: "speech", sp: "m", text: "I bake at home most weekends, so a beginner course would be too easy for me. The advanced course is for people who want to bake professionally. The intermediate course sounds exactly right." },
        { t: "speech", sp: "f", text: "The intermediate course runs on Wednesday evenings and on Saturday mornings. Our pastry course is on Sunday afternoons." },
        { t: "speech", sp: "m", text: "I work at the market on Saturday mornings, so Wednesday evenings would suit me best." },
        { t: "speech", sp: "f", text: "The intermediate course lasts six weeks. The beginner course is four weeks, and the advanced course runs for eight weeks." },
        { t: "speech", sp: "m", text: "That sounds good. My name is Mark Harrington - that's H, A, R, R, I, N, G, T, O, N." },
        { t: "speech", sp: "f", text: "Thank you. The course starts on the ninth of October. Please note that enrolment closes on the second of October, so you are in good time." },
        { t: "speech", sp: "m", text: "My mobile number is oh seven nine two one, six six four, five one seven." },
        { t: "speech", sp: "f", text: "To confirm your place, you pay a deposit of forty pounds today. The rest of the fee, one hundred and forty pounds, is due in October." },
        { t: "speech", sp: "f", text: "Your classes will be in Kitchen 3, downstairs. The pastry group uses Kitchen 5, upstairs." },
        { t: "speech", sp: "m", text: "Is there anything I need to bring with me?" },
        { t: "speech", sp: "f", text: "We provide all the ingredients and equipment, including knives, but please bring your own apron to each class." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about a village fete",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "Where will each of the following be at the fete? Choose A (the village hall), B (the church garden) or C (the school field) next to Questions 16-20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "When is the fete held this year?", opts: ["the first Saturday in July", "the second Saturday in July", "the last Saturday in June"], a: 1, trap: "The fete used to be on the last Saturday in June, and some people wrongly think it is the first Saturday in July. This year it is the second Saturday in July.", anchor: 4 },
        { n: 12, type: "mcq", q: "What time does the fete open to visitors?", opts: ["10 a.m.", "11 a.m.", "midday"], a: 1, trap: "Ten o'clock is when stallholders arrive to set up, and midday is the mayor's speech. The gates open to visitors at eleven.", anchor: 5 },
        { n: 13, type: "mcq", q: "How much is entry for an adult?", opts: ["£1", "£2", "£3"], a: 1, trap: "One pound is the children's price and three pounds is the cost of parking a car. Adult entry is two pounds.", anchor: 6 },
        { n: 14, type: "mcq", q: "What is new at the fete this year?", opts: ["a dog show", "a baking competition", "a vintage car display"], a: 0, trap: "The baking competition has run for ten years, and the vintage car display was there last year but will not return. The dog show is the new event.", anchor: 7 },
        { n: 15, type: "mcq", q: "Where should visitors park their cars?", opts: ["in the school car park", "on the high street", "in the farmer's field"], a: 2, trap: "The school car park is closed for building work and parking on the high street is not allowed. Visitors should use the farmer's field next to the green.", anchor: 8 },
        { n: 16, type: "match", q: "the cake stall", opts: ["the village hall", "the church garden", "the school field"], a: 1, trap: "The cake stall moves to the church garden this year. The book stall, mentioned in the same breath, is the one inside the village hall.", anchor: 9 },
        { n: 17, type: "match", q: "the book stall", opts: ["the village hall", "the church garden", "the school field"], a: 0, trap: "The book stall will be inside the village hall. Do not swap it with the cake stall, which is in the church garden.", anchor: 9 },
        { n: 18, type: "match", q: "the children's races", opts: ["the village hall", "the church garden", "the school field"], a: 2, trap: "The races need open space, so they are on the school field - the same place as the dog show, not the church garden.", anchor: 10 },
        { n: 19, type: "match", q: "teas and sandwiches", opts: ["the village hall", "the church garden", "the school field"], a: 0, trap: "Teas and sandwiches are served in the village hall all afternoon. The cake stall in the church garden is a different thing.", anchor: 10 },
        { n: 20, type: "match", q: "the dog show", opts: ["the village hall", "the church garden", "the school field"], a: 2, trap: "The new dog show takes place on the school field, together with the children's races.", anchor: 10 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about a village fete. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "f", text: "Welcome, everyone. This year our village fete is on the second Saturday in July. Some people think it is the first Saturday, but it is the second. The fete used to be held on the last Saturday in June, until we moved it three years ago." },
        { t: "speech", sp: "f", text: "The fete opens to visitors at eleven o'clock. Stallholders can arrive from ten to set up their stalls, and the mayor will give a short speech at midday." },
        { t: "speech", sp: "f", text: "Entry is two pounds for adults and one pound for children under sixteen. Parking in the field costs three pounds per car." },
        { t: "speech", sp: "f", text: "The big news this year is our first-ever dog show. The baking competition is back again - it has been running for ten years now - but sadly the vintage car display, which many of you enjoyed last year, will not be with us this time." },
        { t: "speech", sp: "f", text: "For parking, please use the farmer's field next to the village green. The school car park is closed this year because of building work, and parking on the high street is not allowed." },
        { t: "speech", sp: "f", text: "Now, where will everything be? The cake stall, always popular, will be in the church garden this year. The book stall will be inside the village hall." },
        { t: "speech", sp: "f", text: "The children's races will be held on the school field, and the new dog show will be on the school field too. If you feel hungry, teas and sandwiches will be served in the village hall all afternoon." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Planning a road trip",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who will do each of the following jobs? Choose A (Sophie), B (Jack) or C (Sophie's dad) next to Questions 26-30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "Where do they plan to finish the trip?", opts: ["Edinburgh", "York", "Newcastle"], a: 0, trap: "York and Newcastle are places they will pass through or considered, but they agreed the trip finishes in Edinburgh.", anchor: 4 },
        { n: 22, type: "mcq", q: "How many days will the trip last?", opts: ["four days", "five days", "six days"], a: 1, trap: "Four days would be too rushed and neither of them can take six days off work. They settle on five days.", anchor: 5 },
        { n: 23, type: "mcq", q: "On which day will they leave?", opts: ["Thursday", "Friday", "Saturday"], a: 1, trap: "Thursday is impossible because of Sophie's exam, and Saturday traffic is terrible. They will leave on Friday morning.", anchor: 6 },
        { n: 24, type: "mcq", q: "Where will they stay on the first night?", opts: ["in a hotel", "at a campsite", "at Jack's aunt's house"], a: 2, trap: "Hotels and a campsite are for later nights. On the first night they stay at Jack's aunt's house near Leeds.", anchor: 7 },
        { n: 25, type: "mcq", q: "What does Sophie most want to see on the trip?", opts: ["a castle", "a famous bridge", "a national park"], a: 0, trap: "They will drive through a national park, and the famous bridge is what Jack wants to photograph. The castle in Durham is top of Sophie's list.", anchor: 8 },
        { n: 26, type: "match", q: "booking the hotels", opts: ["Sophie", "Jack", "Sophie's dad"], a: 1, trap: "Jack says he will book the hotels that night. In the same exchange, driving on the first day is Sophie's job - do not swap them.", anchor: 9 },
        { n: 27, type: "match", q: "driving on the first day", opts: ["Sophie", "Jack", "Sophie's dad"], a: 0, trap: "Sophie offered to drive on the first day. Jack's job in that sentence is booking the hotels.", anchor: 9 },
        { n: 28, type: "match", q: "checking the car tyres", opts: ["Sophie", "Jack", "Sophie's dad"], a: 2, trap: "Neither friend checks the tyres - Sophie's dad has promised to do it before they leave.", anchor: 10 },
        { n: 29, type: "match", q: "making the music playlist", opts: ["Sophie", "Jack", "Sophie's dad"], a: 1, trap: "The playlist is Jack's job, mentioned in the same exchange as the tyres, which are her dad's job.", anchor: 10 },
        { n: 30, type: "match", q: "buying the snacks", opts: ["Sophie", "Jack", "Sophie's dad"], a: 1, trap: "Jack will buy the snacks because he is going to the supermarket on Thursday anyway. Sophie does not offer to do it.", anchor: 11 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two friends, Sophie and Jack, planning a road trip. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "f", text: "Right, let's plan this road trip properly. We start in London, and we will pass through York on the way north. Jack, you mentioned Newcastle, but we agreed last night, didn't we? Edinburgh is where we finish." },
        { t: "speech", sp: "m", text: "Yes, Edinburgh it is. And I think five days is right for the trip. Four days would be too rushed, and neither of us can take six days off work." },
        { t: "speech", sp: "f", text: "Agreed. Let's leave on Friday morning. Thursday is impossible because of my exam, and the traffic on Saturdays is terrible." },
        { t: "speech", sp: "m", text: "For the first night, my aunt has invited us to stay at her house near Leeds. After that we can use hotels, and we will save the campsite for later in the trip." },
        { t: "speech", sp: "f", text: "The thing I most want to see is the castle in Durham. We will drive through a national park on the way, and I know you want to photograph the famous bridge, Jack, but the castle is top of my list." },
        { t: "speech", sp: "m", text: "OK, jobs. I will book the hotels tonight, before they fill up. And Sophie, you offered to drive on the first day, didn't you?" },
        { t: "speech", sp: "f", text: "That's right. My dad has promised to check the car tyres before we leave. And Jack, you said you would make a playlist of music for the journey." },
        { t: "speech", sp: "m", text: "I did. And I will buy the snacks as well, because I am going to the supermarket on Thursday anyway." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: The Moon",
      groups: [
        { range: [31, 35], type: "text", instr: "Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "The Moon - Lecture Notes" },
        { range: [36, 40], type: "text", instr: "Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "The Moon - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "The Moon's surface is covered in a layer of ______.", a: ["dust"], trap: "There is no soil on the Moon like ours. The surface is covered in dust, fine as powder.", anchor: 4 },
        { n: 32, type: "text", label: "Because the Moon has almost no atmosphere, its surface has extreme ______.", a: ["temperatures"], trap: "The lecturer gives the hot and cold figures, but the word the note needs is temperatures - the thing that is extreme.", anchor: 5 },
        { n: 33, type: "text", label: "The dark areas on the Moon were once thought to be ______.", a: ["seas"], trap: "The dark areas are really flat plains of old lava. Long ago, people wrongly thought they were seas.", anchor: 6 },
        { n: 34, type: "text", label: "The first person to look at the Moon through a telescope was ______.", a: ["galileo"], trap: "Earlier maps of the Moon were drawn with the naked eye. Galileo was the first to study it through a telescope, in 1609.", anchor: 7 },
        { n: 35, type: "text", label: "The Moon's gravity causes the ______ in Earth's oceans.", a: ["tides"], trap: "The Sun also affects them, but it is the Moon's gravity that causes the tides in Earth's oceans.", anchor: 8 },
        { n: 36, type: "text", label: "A full Moon happens once every ______ days.", a: ["29.5"], trap: "27 days is how long the Moon takes to travel around Earth. Because Earth is also moving, a full Moon happens once every 29.5 days.", anchor: 9 },
        { n: 37, type: "text", label: "The first people walked on the Moon in the year ______.", a: ["1969"], trap: "An unmanned craft landed in 1966, three years earlier. The first people walked on the Moon in 1969.", anchor: 10 },
        { n: 38, type: "text", label: "In total, twelve ______ have walked on the Moon.", a: ["astronauts"], trap: "Many more people have flown around the Moon without landing. Only twelve astronauts have actually walked on it.", anchor: 11 },
        { n: 39, type: "text", label: "Scientists have found frozen ______ at the Moon's poles.", a: ["water", "ice"], trap: "The water at the poles is frozen ice in deep craters - it is not liquid water, and it is not found everywhere on the Moon.", anchor: 12 },
        { n: 40, type: "text", label: "The lecturer calls the Moon 'Earth's oldest ______'.", a: ["companion"], trap: "The closing line of the lecture calls the Moon Earth's oldest companion. Listen right to the end - the final sentence holds the answer.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about the Moon. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "m", text: "The Moon's surface is covered in a thick layer of dust, fine as powder. There is no soil like ours, because there is no wind or rain to make it." },
        { t: "speech", sp: "m", text: "Because the Moon has almost no atmosphere, its surface experiences extreme temperatures - over one hundred degrees during the day, and far below freezing at night." },
        { t: "speech", sp: "m", text: "The dark patches you can see from Earth are flat plains of old lava. Long ago, people thought they were seas, and we still call them by the Latin word for seas, maria." },
        { t: "speech", sp: "m", text: "In 1609, Galileo was the first person to study the Moon through a telescope, and he drew the mountains and valleys he saw. Earlier maps existed, but they were drawn with the naked eye." },
        { t: "speech", sp: "m", text: "The Moon's gravity pulls on Earth's oceans and causes the tides, which rise and fall twice each day. The Sun also affects the tides, but the Moon's effect is stronger." },
        { t: "speech", sp: "m", text: "The Moon takes about twenty-seven days to travel around Earth, but because Earth is also moving, a full Moon happens once every 29.5 days." },
        { t: "speech", sp: "m", text: "The first people walked on the Moon in 1969, when Apollo 11 landed in the Sea of Tranquillity. An unmanned craft had landed three years earlier, in 1966." },
        { t: "speech", sp: "m", text: "In total, twelve astronauts have walked on the Moon, all of them American, and all between 1969 and 1972. Many more people have flown around it without landing." },
        { t: "speech", sp: "m", text: "In recent years, scientists have found frozen water - ice - in deep craters at the Moon's poles, where sunlight never reaches. It is not liquid water." },
        { t: "speech", sp: "m", text: "So the Moon is far more than a light in the night sky. I like to call it Earth's oldest companion, and it still has secrets to share. Thank you." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};

const LISTENING_P11 = {
  id: "listening-pers-11",
  title: "Personalized Listening 11",
  sections: [
    {
      no: 1, range: [1, 10], title: "Arranging a pet-sitting service",
      groups: [
        { range: [1, 4], type: "mcq", instr: "Choose the correct answer." },
        { range: [5, 10], type: "text", instr: "Complete the booking form below. Write ONE WORD AND/OR A NUMBER for each answer.", formTitle: "Happy Paws Pet Sitting - Booking Form" }
      ],
      questions: [
        { n: 1, type: "mcq", q: "Which animal does the man want the company to look after?", opts: ["a cat", "a dog", "a rabbit"], a: 1, trap: "The cat belongs to the neighbour, who has already found a friend to feed it, and the rabbit is his daughter's. The animal he books care for is his dog.", anchor: 5 },
        { n: 2, type: "mcq", q: "Where will the dog stay during the holiday?", opts: ["at the man's home", "at the sitter's home", "at the kennel centre"], a: 1, trap: "Visits to his own home would leave the dog alone too long, and kennels make him nervous. He chooses the sitter's home.", anchor: 7 },
        { n: 3, type: "mcq", q: "How long will the man be away?", opts: ["one week", "ten days", "two weeks"], a: 2, trap: "One week was the first idea and ten days was the changed hotel booking, but the final plan is two weeks.", anchor: 9 },
        { n: 4, type: "mcq", q: "Which extra service does the man ask for?", opts: ["grooming", "a visit to the vet", "training sessions"], a: 0, trap: "The vet is not needed because the dog had a check-up last month, and the training sessions finished last year. The extra service he books is grooming.", anchor: 11 },
        { n: 5, type: "text", label: "Customer surname:", a: ["herrington"], trap: "The surname is spelled out letter by letter: H, E, double R, I, N, G, T, O, N. Write exactly the spelling you hear.", anchor: 13 },
        { n: 6, type: "text", label: "Dog's name:", a: ["biscuit"], trap: "Bubbles is the goldfish, who needs no care at all. The dog's name is Biscuit.", anchor: 15 },
        { n: 7, type: "text", label: "Booking starts: ______ August", a: ["3rd", "3", "third"], trap: "The seventeenth of August is the day they come back. The booking starts on the third, the day they fly out.", anchor: 17 },
        { n: 8, type: "text", label: "Contact number: 07931 664 ______", a: ["208"], trap: "Only the last three digits are missing from the form. Listen to the end of the number he gives: two oh eight.", anchor: 19 },
        { n: 9, type: "text", label: "Number of walks per day:", a: ["2", "two"], trap: "At home the dog gets one walk a day, but the man asks the sitter to give him two shorter walks.", anchor: 21 },
        { n: 10, type: "text", label: "Deposit to pay today (£):", a: ["40", "£40"], trap: "Two hundred and eighty pounds is the total cost of the booking, paid in full later. The deposit he pays today is forty pounds.", anchor: 22 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 1." },
        { t: "instruct", text: "You will hear a conversation between a man and a woman who works for a pet-sitting company. Before you listen, you have some time to look at Questions 1 to 10." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 1 to 10." },
        { t: "speech", sp: "f", text: "Good morning, Happy Paws Pet Sitting. How can I help you?" },
        { t: "speech", sp: "m", text: "Hello. I would like to arrange care for my dog while I am on holiday. My neighbour asked about her cat too, but she has already found a friend to feed it, and my daughter's rabbit is staying with her cousin. So it is only my dog who needs looking after." },
        { t: "speech", sp: "f", text: "Of course. We offer three kinds of care. A sitter can visit your home twice a day, your dog can stay at the sitter's own home, or he can board at our kennel centre just outside town." },
        { t: "speech", sp: "m", text: "I think he would be happiest at the sitter's home. Visits to my house would leave him alone for too long, and he gets nervous in kennels, so the sitter's home is best." },
        { t: "speech", sp: "f", text: "That is a popular choice. And how long will you be away for?" },
        { t: "speech", sp: "m", text: "Two weeks. We first thought of one week, then we changed the hotel booking to ten days, but in the end we decided to stay for a full two weeks." },
        { t: "speech", sp: "f", text: "Fine. There are also some extra services. The sitter can groom him, take him to the vet if he is ill, or give him training sessions." },
        { t: "speech", sp: "m", text: "Grooming once a week would be lovely. He does not need the vet - he had a check-up only last month - and he finished his training sessions last year, so just the grooming, please." },
        { t: "speech", sp: "f", text: "No problem at all. Now, let me take your details for the booking form. What is your surname?" },
        { t: "speech", sp: "m", text: "It is Herrington - that is H, E, double R, I, N, G, T, O, N." },
        { t: "speech", sp: "f", text: "Thank you, Mr Herrington. And what is the dog's name?" },
        { t: "speech", sp: "m", text: "His name is Biscuit. We also have a goldfish called Bubbles, but a goldfish does not need a sitter." },
        { t: "speech", sp: "f", text: "And when does the booking start?" },
        { t: "speech", sp: "m", text: "On the third of August - that is the day we fly out. We return on the seventeenth, and I will collect him that evening." },
        { t: "speech", sp: "f", text: "Can I take a contact number for while you are away?" },
        { t: "speech", sp: "m", text: "Yes, my mobile is oh seven nine three one, double six four, two oh eight." },
        { t: "speech", sp: "f", text: "How many walks a day would you like the sitter to give him?" },
        { t: "speech", sp: "m", text: "At home I take him out once a day, but while we are away, two shorter walks would suit him better, so two a day, please." },
        { t: "speech", sp: "f", text: "That is everything. The total cost for two weeks is two hundred and eighty pounds. Today you only need to pay a deposit of forty pounds, and the rest when you collect him." },
        { t: "announce", text: "That is the end of Section 1. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 2, range: [11, 20], title: "A talk about a city bike-share scheme",
      groups: [
        { range: [11, 15], type: "mcq", instr: "Choose the correct answer." },
        { range: [16, 20], type: "match", instr: "Which dock is described in each statement? Choose A (the Central Station dock), B (the University dock) or C (the Riverside dock) next to Questions 16-20." }
      ],
      questions: [
        { n: 11, type: "mcq", q: "When was the bike-share scheme launched?", opts: ["in 2015", "in 2018", "in 2021"], a: 1, trap: "The idea was first discussed in 2015 and there was a big expansion in 2021, but the scheme itself was launched in 2018.", anchor: 4 },
        { n: 12, type: "mcq", q: "How many bikes are there in the scheme now?", opts: ["600", "900", "1,200"], a: 1, trap: "The scheme began with 600 bikes and hopes to reach 1,200 next year. After 300 more were added, the present total is 900.", anchor: 5 },
        { n: 13, type: "mcq", q: "How much does a day pass cost?", opts: ["£3", "£5", "£8"], a: 1, trap: "Three pounds is a single ride of up to thirty minutes, and eight pounds is a weekly pass. A day pass costs five pounds.", anchor: 6 },
        { n: 14, type: "mcq", q: "What must users do before their first ride?", opts: ["register on the app or with a card", "take a safety lesson", "pass a cycling test"], a: 0, trap: "The speaker clearly says there is no cycling test and no safety lesson. Registering, by app or with a card, is the only thing users must do.", anchor: 7 },
        { n: 15, type: "mcq", q: "What is the main problem the scheme still has?", opts: ["bikes being stolen", "city-centre docks filling up", "a lack of members"], a: 1, trap: "Theft and a lack of members are mentioned only to be ruled out. The real problem is that city-centre docks fill up in the morning.", anchor: 8 },
        { n: 16, type: "match", q: "the dock that opened first", opts: ["the Central Station dock", "the University dock", "the Riverside dock"], a: 2, trap: "The Riverside dock opened first, back in 2018. The Central Station dock is the largest, not the oldest.", anchor: 9 },
        { n: 17, type: "match", q: "the dock with the most bikes", opts: ["the Central Station dock", "the University dock", "the Riverside dock"], a: 0, trap: "The Central Station dock has space for eighty bikes, far more than anywhere else. The University dock is one of the smallest.", anchor: 9 },
        { n: 18, type: "match", q: "the dock that is busiest at weekends", opts: ["the Central Station dock", "the University dock", "the Riverside dock"], a: 1, trap: "The University dock is busiest at weekends because students cycle to the markets. It is the city-centre docks that fill up on weekday mornings.", anchor: 10 },
        { n: 19, type: "match", q: "the dock nearest the sports stadium", opts: ["the Central Station dock", "the University dock", "the Riverside dock"], a: 2, trap: "The Riverside dock stands right beside the sports stadium. The University dock is busy at weekends for a different reason - the markets.", anchor: 10 },
        { n: 20, type: "match", q: "the dock that stays open all night", opts: ["the Central Station dock", "the University dock", "the Riverside dock"], a: 0, trap: "Only the Central Station dock stays open twenty-four hours. All the others, including Riverside and the University dock, close at midnight.", anchor: 10 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 2." },
        { t: "instruct", text: "You will hear a talk about a city bike-share scheme. Before you listen, you have some time to look at Questions 11 to 20." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 11 to 20." },
        { t: "speech", sp: "m", text: "Welcome, everyone. Our city bike-share scheme was launched in 2018. The council first discussed the idea back in 2015, and we carried out a big expansion in 2021, but 2018 was the year the first bikes appeared on the streets." },
        { t: "speech", sp: "m", text: "We began with six hundred bikes. Last spring we added three hundred more, which means there are now nine hundred bikes available across the city. If funding continues, we hope to reach one thousand two hundred next year." },
        { t: "speech", sp: "m", text: "Prices are simple. A single ride of up to thirty minutes costs three pounds. A day pass costs five pounds, and that gives you unlimited short rides for twenty-four hours. A weekly pass costs eight pounds." },
        { t: "speech", sp: "m", text: "Before your first ride, you must register. You can do this on our phone app, or with a membership card at any docking station. There is no cycling test, and you do not need to take a safety lesson - anyone aged sixteen or over can join." },
        { t: "speech", sp: "m", text: "The scheme is popular, but we still have one main problem. It is not theft - very few bikes are stolen - and it is not a lack of members, because membership grows every month. The real difficulty is that the docks in the city centre fill up during the morning, so some riders have nowhere to return their bikes." },
        { t: "speech", sp: "m", text: "Let me tell you about three of our busiest docking stations. The Riverside dock was the very first to open, back in 2018, when the scheme began. The Central Station dock is our largest, with space for eighty bikes - far more than anywhere else. The University dock, by contrast, is one of the smallest we have." },
        { t: "speech", sp: "m", text: "At weekends, the University dock is the busiest of the three, because students cycle from there to the markets. The Riverside dock stands right beside the sports stadium, so it is very handy on match days. And if you need a bike late at night, remember that the Central Station dock stays open twenty-four hours a day - all the others close at midnight." },
        { t: "announce", text: "That is the end of Section 2. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 3, range: [21, 30], title: "Discussing a drama production",
      groups: [
        { range: [21, 25], type: "mcq", instr: "Choose the correct answer." },
        { range: [26, 30], type: "match", instr: "Who will do each job in the production? Choose A (Emma), B (Ryan) or C (Tom) next to Questions 26-30." }
      ],
      questions: [
        { n: 21, type: "mcq", q: "Which play have the students decided to perform?", opts: ["a Shakespeare comedy", "a modern drama", "a musical"], a: 0, trap: "The modern drama was Ryan's favourite and Emma would have loved a musical, but the Shakespeare comedy won the vote.", anchor: 4 },
        { n: 22, type: "mcq", q: "Where will the performance take place?", opts: ["the university theatre", "the town hall", "the outdoor amphitheatre"], a: 2, trap: "The university theatre is already booked for that week and the town hall charges far too much. They will perform in the outdoor amphitheatre.", anchor: 5 },
        { n: 23, type: "mcq", q: "When will the performance be?", opts: ["on Friday evening", "on Saturday afternoon", "on Sunday evening"], a: 1, trap: "Friday evening is no good because students travel home, and Sunday evening is the society dinner. They settle on Saturday afternoon.", anchor: 6 },
        { n: 24, type: "mcq", q: "How will they advertise the play?", opts: ["posters around the campus", "an advert in the local newspaper", "a slot on local radio"], a: 0, trap: "The newspaper advert costs two hundred pounds and the radio station never replied. Posters around the campus are the plan.", anchor: 7 },
        { n: 25, type: "mcq", q: "What will happen about the costumes?", opts: ["They will hire them from a shop.", "They will borrow them from the drama department.", "They will make them themselves."], a: 1, trap: "Hiring costumes costs too much, and none of the students can sew well enough to make them. The drama department has agreed to lend them costumes.", anchor: 8 },
        { n: 26, type: "match", q: "directing the play", opts: ["Emma", "Ryan", "Tom"], a: 1, trap: "Ryan acted in last year's play, but this year he is directing it. Do not choose him for an acting job.", anchor: 9 },
        { n: 27, type: "match", q: "playing the lead role", opts: ["Emma", "Ryan", "Tom"], a: 0, trap: "Emma won the audition, so she plays the lead role. Ryan is directing and Tom is designing the set.", anchor: 10 },
        { n: 28, type: "match", q: "designing the set", opts: ["Emma", "Ryan", "Tom"], a: 2, trap: "Tom, the society president, designs the set because he studied art. Emma only reports his offer - it is not her job.", anchor: 10 },
        { n: 29, type: "match", q: "writing the programme", opts: ["Emma", "Ryan", "Tom"], a: 0, trap: "Emma writes the programme because she did it last year and still has the computer file. Ryan's jobs are directing and selling tickets.", anchor: 11 },
        { n: 30, type: "match", q: "selling tickets at the door", opts: ["Emma", "Ryan", "Tom"], a: 1, trap: "Ryan sells the tickets because Tom will be far too busy with the set. The set is Tom's job, not the tickets.", anchor: 12 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 3." },
        { t: "instruct", text: "You will hear two students, Emma and Ryan, discussing a drama production they are organising. Before you listen, you have some time to look at Questions 21 to 30." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 21 to 30." },
        { t: "speech", sp: "f2", text: "So, Ryan, the votes are in. We are going to perform the Shakespeare comedy. I know the modern drama was your favourite, and I would have loved to do a musical, but the comedy won easily." },
        { t: "speech", sp: "m2", text: "A good choice. Now for the place: the university theatre is already booked for that week, and the town hall charges far too much, so we will perform in the outdoor amphitheatre in the park." },
        { t: "speech", sp: "f2", text: "And the date? Friday evening is no good because so many students travel home, and Sunday evening is the society dinner. Saturday afternoon suits everyone, so let us fix that." },
        { t: "speech", sp: "m2", text: "Agreed. For advertising, posters around the campus are our main plan. The local newspaper wanted two hundred pounds for an advert, which we simply cannot afford, and the radio station never answered my emails." },
        { t: "speech", sp: "f2", text: "What about costumes? Hiring them from the shop in town would cost a fortune, and none of us can sew well enough to make them ourselves. Luckily, the drama department has agreed to lend us theirs." },
        { t: "speech", sp: "m2", text: "Now, the jobs list. I am directing the play this year. Last year I acted in it, but this time I want to be in charge of the whole production." },
        { t: "speech", sp: "f2", text: "And I won the audition last week, so I am playing the lead role. Oh, and Tom, the society president, has offered to design the set - he studied art before university, so it should look wonderful." },
        { t: "speech", sp: "f2", text: "I will write the programme too, because I did it last year and I still have the computer file." },
        { t: "speech", sp: "m2", text: "Then I will sell the tickets at the door on the day. Tom will be far too busy with the set to do that job." },
        { t: "announce", text: "That is the end of Section 3. You now have some time to check your answers." },
        { t: "pause", sec: 30 }
      ]
    },
    {
      no: 4, range: [31, 40], title: "Lecture: Forests",
      groups: [
        { range: [31, 35], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "Forests - Lecture Notes" },
        { range: [36, 40], type: "text", instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", formTitle: "Forests - Lecture Notes" }
      ],
      questions: [
        { n: 31, type: "text", label: "Forests cover about one ______ of the Earth's land surface.", a: ["third"], trap: "A quarter and a half are both mentioned as guesses people make. The lecturer says the correct figure is one third.", anchor: 4 },
        { n: 32, type: "text", label: "The largest forest in the world is in ______.", a: ["russia"], trap: "Canada has the second largest area of forest and Brazil comes third. The largest forest stretches across Russia.", anchor: 5 },
        { n: 33, type: "text", label: "Trees absorb carbon ______ from the air.", a: ["dioxide"], trap: "Oxygen is the gas trees release. The gas they absorb - the one the note asks for - is carbon dioxide, so the missing word is dioxide.", anchor: 6 },
        { n: 34, type: "text", label: "Forest soil holds rainwater like a ______.", a: ["sponge"], trap: "Streams and rivers are where the water goes later. The thing the soil is compared to is a sponge.", anchor: 7 },
        { n: 35, type: "text", label: "The oldest living tree is a ______ pine.", a: ["bristlecone"], trap: "The redwoods are much taller, but the note asks about age, not height. The oldest tree is a bristlecone pine.", anchor: 8 },
        { n: 36, type: "text", label: "Each year, an area of forest the size of ______ is lost.", a: ["panama"], trap: "Belgium is mentioned only as a smaller country for comparison. The area lost each year is about the size of Panama.", anchor: 9 },
        { n: 37, type: "text", label: "Most forest is cleared to create ______.", a: ["farmland"], trap: "Cutting trees for timber is the second reason and mining is third. The main reason the land is cleared is to create farmland.", anchor: 10 },
        { n: 38, type: "text", label: "Bamboo is actually a kind of ______.", a: ["grass"], trap: "Bamboo looks like a tree and grows very fast, but the lecturer says it is actually a kind of grass.", anchor: 11 },
        { n: 39, type: "text", label: "Some pine cones only open in the heat of a ______.", a: ["fire"], trap: "The cones stay closed for years. Only the heat of a fire opens them and releases the seeds.", anchor: 12 },
        { n: 40, type: "text", label: "The lecturer calls forests the ______ of the Earth.", a: ["lungs"], trap: "The closing words of the lecture give the answer: the lecturer calls forests the lungs of the Earth. Listen right to the end.", anchor: 13 }
      ],
      segments: [
        { t: "announce", text: "Now turn to Section 4." },
        { t: "instruct", text: "You will hear a lecture about forests. Before you listen, you have some time to look at Questions 31 to 40." },
        { t: "pause", sec: 35 },
        { t: "instruct", text: "Now listen carefully and answer Questions 31 to 40." },
        { t: "speech", sp: "f", text: "Forests cover almost one third of the land surface of the Earth. Many students guess a quarter, and others guess a half, but the correct figure is about one third." },
        { t: "speech", sp: "f", text: "The largest forest in the world stretches across northern Russia. Canada has the second largest area of forest, and Brazil, with the Amazon rainforest, comes third." },
        { t: "speech", sp: "f", text: "Trees are vital for the air we breathe. They absorb carbon dioxide from the atmosphere and release oxygen. Remember, it is carbon dioxide that they take in." },
        { t: "speech", sp: "f", text: "Forests are also important for water. The soil beneath the trees holds rainwater like a sponge, and releases it slowly into streams and rivers during dry weather." },
        { t: "speech", sp: "f", text: "Some individual trees live for an extraordinarily long time. The oldest living tree is a bristlecone pine growing in California, and it is nearly five thousand years old. The redwoods are much taller, but none is as old." },
        { t: "speech", sp: "f", text: "Sadly, forests are disappearing. Every year, the world loses an area of forest roughly the size of Panama. That is larger than a country like Belgium, and the loss is continuing." },
        { t: "speech", sp: "f", text: "Why is the forest cleared? The main reason is to create farmland - fields for crops and grass for cattle. Cutting trees for timber is the second reason, and mining comes third." },
        { t: "speech", sp: "f", text: "Not all forest plants are what they seem. Bamboo, for example, looks like a tree and can grow a metre in a day, but it is actually a kind of grass - in fact, the largest grass in the world." },
        { t: "speech", sp: "f", text: "Fire, too, plays a natural part in some forests. The cones of certain pine trees stay closed for years and only open in the heat of a fire, which releases their seeds onto the cleared ground." },
        { t: "speech", sp: "f", text: "To sum up: forests give us clean air and water, and homes for countless wild animals. When people call them the lungs of the Earth, the phrase is a very good one. Thank you." },
        { t: "announce", text: "That is the end of Section 4. You now have some time to check all your answers." },
        { t: "pause", sec: 30 }
      ]
    }
  ]
};
