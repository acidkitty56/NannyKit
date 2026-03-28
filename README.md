# NannyKit — Nanny Information Guide Generator

A professional, browser-based tool that helps parents create a comprehensive information guide for their nanny or au pair.

## Live URL

> Will be updated after Vercel deployment.

## Access Code

```
NANY-P4R8-W2KX
```

## What It Does

Parents fill in 8 sections of information about their household and children, then generate a beautifully formatted PDF to hand to their nanny. No data leaves the browser — everything is saved locally.

## Sections

1. **Our Family** — family name, languages, home address, Wi-Fi password, house rules summary
2. **The Children** — repeatable child cards (name, age, DOB, school, allergies, personality notes, likes, dislikes)
3. **Daily Schedule** — wake time, school times, nap times, activity repeater (day/activity/time/location), bedtime routine
4. **Meals & Nutrition** — breakfast/lunch/dinner/snack details, allergies & intolerances, meal prep notes
5. **House Rules** — screen time, outdoor play, discipline approach, visitors policy, areas off-limits, chores
6. **Health & Medical** — doctor/hospital info, blood types, medication repeater (child/med/dose/frequency), emergency procedure
7. **Emergency Contacts** — parent 1 & 2 contacts, backup emergency contact, nearest hospital
8. **House & Practical** — car/transport, trash days, parking, laundry, cleaning products, handyman contacts

## PDF Output

- Cover page: family name large, children's names, decorative stars, "Confidential" badge
- One page per section: colored 8mm top band, section icon, subtle star watermark
- Back cover: "Thank you for caring for our family" message

## Themes

Navy · Sage · Sunrise · Lavender · Sky · Slate

## Tech Stack

- Pure HTML + CSS + Vanilla JS
- `window.print()` for PDF generation
- `localStorage` for auto-save
- No backend, no login, no tracking

## File Structure

```
nannykit/
├── index.html        # Gate screen + app shell
├── app.js            # All logic, sections, PDF generation
├── style.css         # All styles
├── codes.js          # Access code validation
├── vercel.json       # Clean URLs
└── delivery/
    └── download.html # Buyer delivery page (not deployed)
```
