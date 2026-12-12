# SPΛCEI Master Roadmap

> Master planning document for SPΛCEI. This file organizes the planned updates; a roadmap entry does **not** mean the feature is already implemented or live.

## Current website audit (2026-12-12)

- Live site inspected: https://spaceiwe.netlify.app/
- The live page identifies itself as **SPACEI v0.9.0**.
- The repository's main app is currently concentrated in one large `index.html` file (about 1.83 MB).
- The live build already exposes areas such as profiles, messaging, videos, friends, pets, shop, games, settings, safety, moderation, and test tools.
- The new concepts in this roadmap (including Orbitz, SPACECast, Rewind, DutyWatch, and the expanded staff systems) were not found in the current source during this check.
- The next engineering step should be a safe modular refactor with regression tests, not a blind rewrite of the entire live page.

## Organization plan

As the codebase is refactored, separate features into modules rather than continuing to bundle everything into one file:

1. `core/` — app shell, navigation, account/session, shared state.
2. `ui/` — reusable dialogs, cards, buttons, notifications, accessibility.
3. `social/` — profiles, friends, follows, messaging, videos, comments.
4. `games/` — each game in its own module, with shared game utilities.
5. `pets/` — Pet Creator and Pet Studio.
6. `ai/` — AI chat, Orbitz, code creator, game creator, safety checks.
7. `community/` — SPACECast, feedback, events, notifications.
8. `moderation/` — reports, bans, appeals, staff tools, audit logs.
9. `rewind/` — opt-in activity collection and SPΛCEI Rewind.
10. `admin/` — Developer Headquarters and owner-only tools.
11. `backend/` — authenticated APIs, database access, file storage, scheduled jobs.
12. `tests/` — automated checks for navigation, permissions, persistence, and feature behavior.

Keep secrets and privileged actions on the server. Never put owner codes, API keys, moderation credentials, or private user data in public client-side HTML.

---

# Master update roadmap

## 1. Pet Creator & Pet Studio
- Create, customize, name, and save pets.
- Choose colors and appearance; draw or generate pet artwork.
- Interact with pets and support basic care activities such as feeding, bathing, and sleeping.
- Save pets to the user's account and support safe all-ages interactions.

## 2. Chef David's Cooking Class
- Recipe discovery, ingredients, measurements, cooking times, and step-by-step lessons.
- Meals, snacks, desserts, daily specials, and preference filters.
- Allergy checks and clear food-safety reminders.

## 3. Holiday Specials
- Seasonal themes for Halloween, Christmas, Easter, Valentine's Day, and other events.
- Holiday games, recipes, decorations, surprises, and automatic theme changes.

## 4. SPΛCEI News
- Sections for world, US, politics, science, space, technology/AI, gaming, sports, entertainment, business, weather, environment, health, and education.
- Show source, publication date, and links to original reporting.
- Search and filters; clearly distinguish confirmed facts from developing reports.

## 5. Community & Social
- Profiles, messaging, friends, followers, notifications, comments, and video sharing.
- Attachments and community spaces.
- Multiplayer and social features connected to the rest of SPΛCEI.
- Privacy controls, blocking, reporting, and age-appropriate defaults.

## 6. AI & Creative Tools
- SPΛCEI AI assistant and multimodal capabilities.
- Writing, coding, research, file analysis, image/video creation, voice, and data tools where supported.
- Secure AI backend; no exposed API keys.
- Agent-style workflows with clear permissions and confirmation before consequential actions.

## 7. Games & Multiplayer
- Existing games to maintain and improve:
  - Loop 10
  - 143,125,000 STUDS
  - Flappy Rocket
  - Claimed by the Void
  - Warp Drive
  - Star Raiders
  - Star Serpents
  - Buy the Universe
  - Jail Break
  - Chess
  - Space Tic-Tac-Toe
  - Mars Rover Challenge
  - Create Your Own Game / SPΛCEI Labs / My Games / Ask AI to Make a Game
  - NZ:P and Eaglercraft (computer-only, as currently labeled)
- Improve controls, mobile/desktop layouts, persistence, balance, and bug handling.
- Clearly label bots and prototypes; never pretend local matchmaking is real online multiplayer.
- Add real multiplayer only when supported by a secure backend.

## 8. Visual Redesign
- Violet, cyan, and midnight visual identity.
- Consistent SPΛCEI branding and the Lambda character in the name.
- Responsive mobile and desktop layouts, polished animations, and accessible controls.
- Prefer custom iconography over inconsistent emoji-only navigation.

## 9. Membership & Badges
- OG, Veteran, and Retired badges.
- Ten-year badge rules to be decided.
- Badge eligibility must be based on verified account history and not user-editable claims.

## 10. Successor & Future
- Long-term succession and ownership planning.
- Preserve the platform's history, community, and creator intent.
- Document how ownership and responsibilities transfer.

## 11. Quality Assurance
- Test registration, login, profiles, messaging, attachments, notifications, pets, cooking, news, AI, games, badges, and moderation.
- Test phone, tablet, and desktop layouts.
- Test security, permissions, persistence, performance, accessibility, and recovery.
- Add regression tests before large refactors or releases.

## 12. Update Announcement Popup
- Show what's new after an update.
- Include a clear acknowledgement button.
- Remember dismissal and avoid repeating the same announcement unnecessarily.

## 13. Final Release & Operations
- Complete feature testing, security review, and accessibility review.
- Publish, announce, monitor errors, and fix regressions.
- Maintain backups and a rollback plan.

## 14. SPACECast
- Public, friends-only, and invite-only voice rooms.
- Create rooms with a name, description, optional profile image/banner, and host controls.
- Participant tiles, join notices, raised hands, and one-speaker-at-a-time mode by default.
- Optional Talk Over mode; host broadcast messages; mute and kick controls.
- Participants can submit mute requests with a reason.
- Moderation should be transparent, proportionate, and reviewable; AI can flag context but should not automatically impose severe punishments.
- Anti-dox protection should prevent broadcasting suspected private information while minimizing false positives and avoiding displaying private details in alerts.
- Owner can end a room with a confirmation step; room ownership does not automatically grant platform staff powers.
- Explain microphone access, audio processing, and privacy before joining. Support graceful reconnect and explain that background audio depends on browser/device support.
- Include an Owner Q&A room.
- Add SPΛCEI Feedback entry points for update ideas and bug reports.

## 15. SPΛCEI Rewind
- A personalized recap of the member's SPΛCEI journey, based only on activity actually recorded and permitted for this purpose.
- Page 1 — Your Beginning: join time and the update/version joined.
- Page 2 — Gaming History: first and most recent game played.
- Page 3 — Social Universe: first friend and first follower, where available and privacy-permitted.
- Page 4 — SPACECast & First Video: first voice room and first video.
- Page 5 — Your Account: account age and any age information only where appropriate and user-visible.
- Page 6 — SPΛCEI Legacy: most-played game, most-visited section, and longest activity streak.
- Page 7 — Cosmic Twin: optional similarity comparison based on non-sensitive activity, with privacy controls and no exposure of private behavior.
- End message: “THANK YOU FOR BEING PART OF SPΛCEI. Until the next rewind.”
- Soundtrack transitions from futuristic to nostalgic and bittersweet across the pages.
- Do not invent missing history. Make participation and data collection transparent, with opt-out and deletion controls.

## 16. Ban & Moderation System
- Warnings, kicks, temporary mutes, temporary suspensions, and permanent bans.
- Reasons, moderation history, staff notes, reports, evidence review, appeals, and unban controls.
- Repeat-offender context and spam protection.
- Keep punishment proportional, explain decisions, and provide an appeal route.
- Private moderation records must not become public profile labels.

## 17. SPΛCEI Intelligence AI
- Summarize important events, serious reports, community activity, unusual activity, broken games, website errors, feedback, update problems, and staff tasks.
- Provide daily summaries and explain why something was flagged.
- AI organizes and recommends; authorized humans decide serious punishments.
- No secret all-seeing surveillance or AI-only permanent-ban decisions.

## 18. Moderator Headquarters
- Private moderator dashboard, report inbox, user lookup, ban management, moderation history, announcements, staff discussions, incident tracking, permissions, and audit logs.
- Enforce role-based access and log sensitive actions.

## 19. Moderator Group Chat
- Private group chat for authorized owner/admin/moderator accounts.
- Private messages, announcements, pinned messages, report/update discussions, emergency staff notices, and safe file/screenshot sharing.
- Staff-only access with permission checks.

## 20. Beta Tester Program
- Applications and accept/reject notifications.
- Private tester dashboard, early access, experimental games, testing assignments, bug reports, and feature suggestions.
- Beta badges and testing history.
- Make clear that beta builds may contain bugs and should not be treated as final releases.

## 21. Developer Headquarters
- Private creator area for analytics, update and feature management, AI reports, bug reports, beta results, staff management, community overview, emergency controls, system status, and development notes.
- Owner-only actions require secure server-side authorization.

## 22. Notification Center
- Notifications for follows, friend requests, messages, reports, moderation decisions, updates, beta invitations, staff notices, AI alerts, and security alerts.
- Per-category controls, read/unread state, and safe notification previews.

## 23. DutyWatch — Staff Activity & Responsibility
- Track responses to assigned duties, not just whether a staff member logged in.
- Example schedule: Day 1 no response; Day 2 no response; Day 3 reminder; Day 4 duty becomes available for reassignment.
- Approved leave pauses the timer; emergencies can be appealed; extensions are possible.
- Reassigning a duty does not automatically remove the person's staff role or account.
- Log changes and allow the owner to restore or reassign responsibilities.

## 24. SPΛCEI Court & Appeals
- Notify the owner when a banned user requests an appeal.
- Present the original reason, relevant evidence, context, and the user's explanation.
- Owner can uphold, reduce, or remove a ban, or choose a proportionate new duration.
- Support custom temporary durations and permanent bans for serious/repeated cases.
- AI may organize evidence but does not secretly record hearings or decide the outcome.
- Keep hearings private, respectful, and documented.

## 25. SPΛCEI Return Agreement
- After an unban, show a welcome-back explanation and the relevant community rule.
- User confirms they understand the rules before returning.
- If they disagree or need help, provide a support/appeal route.
- Preserve the original account and eligible account data; log acknowledgement privately.

## 26. SPΛCEI Ban Screen
- Temporary-ban screen shows the reason, actual time remaining, and return information.
- Permanent-ban screen clearly says there is no end date.
- Main site access remains restricted while a ban is active.
- Accepted appeals update access promptly; permanent bans can still be appealed.

## 27. SPΛCEI Feedback Center
- Users submit bug reports and update ideas.
- Notify the owner and show submissions in a private Feedback Center.
- Owner can copy a submission to the clipboard and remove it, or delete it without copying.
- Link the inbox to the owner's authenticated account so it is available across devices.
- Never rely on a public HTML owner code or device-only local storage.
- Optional workflow labels: New, Reviewing, Accepted, Working on it, Fixed, Rejected (with reason).

## 28. SPΛCEI Today's Special
- A rotating daily feature, activity, game, or community highlight.
- Clearly show the date and avoid repeating a special too frequently.
- Owner/admin scheduling and a fallback when no special is published.

## 29. ORBITZ — Official SPΛCEI Mascot
- Official mascot: a black pug inside a purple/cyan UFO.
- Introduce users to sections and released features; explore approved unreleased test areas.
- Orbitz Exploration Reports show destination, discovery, and status.
- Do not falsely claim unfinished features are live or reveal unreleased information to ordinary users.
- Orbitz Chat recognizes “Hey Orbitz”, “Orbitz”, “Or Bit”, and other intended variations.
- Natural conversation, SPΛCEI roadmap knowledge, suggestions, and optional feedback handoff.
- UFO emotes: spin, flip, dance, wave, show a trick, explore, and return.
- Goodnight mode: dims the UFO, curls up, and sleeps; “Good morning” or a new direct interaction wakes him.
- After the sad-lore reveal, Orbitz's emotes and voice are subdued for the remainder of that day, then reset to happy the next day.
- Keep the user's established backstory canon: Orbitz's poor family was separated after a bank robbery; he built a UFO and escaped into space; after a crash and rebuilding, a monster offered him a choice between continuing his adventure or giving up his soul for a good life; Orbitz said he only wanted friends; a planet formed and struck the monster, and Orbitz named it SPΛCEI; after joining SPΛCEI, he saw his family's planet explode.
- Keep the second-pug chapter canon: Orbitz left SPΛCEI, met another pug, and they became best friends. A monster attacked; their craft crashed near a moon; Orbitz tried to protect his friend and was injured. His friend told him: “Go run. Live in SPΛCEI. Be a good pug.” Orbitz's damaged suit left him unable to breathe properly; his UFO struck the monster and carried him back to SPΛCEI. Orbitz believes his friend died.
- The friend is secretly alive. The reunion happens in the update after Orbitz's introduction.
- After the reunion update, a second pug icon appears beside Orbitz's icon; both can be opened and chatted with.
- Preserve the friend's survival as a secret until the reunion update.

### Orbitz's rare global discovery event
- Before the reunion update, there is one shared global 1.45% discovery chance, not a separate roll for each user.
- If the single global event triggers, Orbitz accidentally finds a file showing: `Friend Status: ALIVE`.
- Orbitz reacts: “Ohhh SpacePuggy, why did you HIDE THIS FROM ME?! GRRR”
- The global event state is saved once; refreshes and individual accounts cannot reroll it.
- If the event does not trigger, nobody gets the early-discovery event and Orbitz learns the truth at the reunion.
- If it triggers, Orbitz temporarily disappears: his icon is hidden, he stops normal replies, and messages receive “Be Right Back!”
- The disappearance is a story event, not a permanent account penalty. Orbitz returns after the reunion update, and the second pug icon appears for everyone.
- The event outcome must be selected and stored server-side so all users see the same timeline.

## 30. Orbitz Code Creator
- Users can ask Orbitz to create projects such as a Minecraft mod, car game, website, or app.
- Orbitz asks project-specific questions before coding (for example, game dimensions, visual style, features, platform, controls, and Minecraft version/mod loader).
- He puts on computer glasses, sits at his workstation, and types with a “clack clack clack” animation while work is in progress.
- Deliver a real project file when build tools and validation are available; otherwise clearly provide source code and explain what remains to be built/tested.
- Users can request raw code lines instead of a packaged file.
- Allow follow-up changes and rebuilds.
- Never claim a project compiled or passed tests unless it actually did.
- Run generated code in a sandbox; do not execute untrusted generated code on the user's account or expose secrets.

## 31. Orbitz Voice Activation
- Optional wake phrase: “Hey Orbitz”.
- Request microphone permission and clearly explain voice processing.
- When recognized, open Orbitz or focus the existing Orbitz panel and respond: “Hey! What you want, friend?”
- Do not open duplicate Orbitz panels if one is already open.
- Voice activation can be disabled in settings; provide a visible microphone state.
- Handle browser/device limitations honestly and avoid claiming always-on background listening when unsupported.

## 32. Orbitz Playful Boundary / Jail Event
- If a user insults Orbitz, he can ask whether it was a joke.
- If the user confirms it was a joke, Orbitz responds playfully and continues.
- If the user says it was serious, trigger a clearly labeled, temporary, in-universe Orbitz timeout/jail gag.
- Keep it separate from platform-wide moderation and do not permanently remove an account for one rude message.
- Provide an explanation and a way to return; allow correction if Orbitz misunderstood the context.

---

# Recommended implementation order

1. **Foundation first:** modularize the existing app, define shared state, authentication, permissions, backend APIs, database schema, and automated tests.
2. **Stabilize existing features:** fix current navigation, profiles, messaging, pets, videos, games, and settings before adding more complexity.
3. **Community foundations:** notification center, feedback center, reports, and moderation workflows.
4. **Staff/admin tools:** Moderator Headquarters, group chat, DutyWatch, Court & Appeals, Developer Headquarters, and Intelligence AI.
5. **Orbitz foundation:** mascot UI, chat, emotes, goodnight/wake behavior, and exploration reports.
6. **Orbitz story releases:** second-pug mystery, shared global 1.45% event, temporary disappearance, reunion, and second icon.
7. **Orbitz creation tools:** project interview, code generation, safe build/test pipeline, and file delivery.
8. **SPACECast and Rewind:** voice privacy and moderation first; opt-in activity logging before any recap is generated.
9. **Content and polish:** Chef David, Holiday Specials, News, Today's Special, visual redesign, and membership badges.
10. **Release:** full QA, security/privacy review, staged deployment, announcement, monitoring, and rollback readiness.

## Release tracking

Use these statuses for every feature: `Idea`, `Designed`, `In Development`, `Testing`, `Ready`, `Live`, `Paused`.

Do not mark a feature `Live` until it is deployed and verified on the public site.
