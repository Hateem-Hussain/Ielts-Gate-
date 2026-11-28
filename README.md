# Ielts-Gate-

IELTS Gate — an IELTS simulation and practice website.

**UI:** like a real computer-delivered IELTS test — top exam bar with timer, split screen (passage left, questions right), highlight and notes, question palette, flag for review, text-size control.

**Functionality:** like Engnovate — a test library by skill and source, instant answer checking with an estimated band score, a writing checker (4 examiner criteria, word count, Band 9 model), speaking Parts 1–3 with cue-card timers and Band 9 samples, a daily exam, a leaderboard, flashcards, and progress tracking saved in the browser.

## V1 contents
- Dashboard with the 4 skills, daily exam card and your latest bands
- Test Library — 12 catalogue entries (Reading / Listening / Writing / Speaking)
- Working Reading sample test — 13 questions, auto-marked, with explanations
- Working Listening sample test — 8 questions, audio read by the device voice, auto-marked
- Working Writing test — Task 1 + Task 2, live word count, rule-based checker feedback
- Working Speaking test — Parts 1–3, cue card, 1-minute prep and 2-minute talk timers
- Flashcards (10 IELTS words), Daily Leaderboard, My Progress (localStorage)

All sample test content in V1 is original practice material, not copied Cambridge content.

## Run / deploy
Static site — no build step. Open `index.html` in a browser, or deploy on Vercel:
import this repository in Vercel (Framework Preset: Other / no build command) and deploy. Every push to `main` redeploys automatically.

## Next steps (V2 ideas)
- Add more full test sets as separate data files
- Real AI marking for Writing and Speaking
- User accounts so progress is saved online, not only in the browser
