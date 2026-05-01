# The Rules for the Digital Craftsman

###   fundamental truths, philosophies derived from experience.

**by Michael Anderson of Cloud3000**

---
*"Simplicity is the ultimate sophistication."*
— Leonardo da Vinci

---

1. Guard your backups like your life depends on it, because your work does.
2. Always have a recovery plan, and keep sharpening your skills to execute it.
3. Hardware failure and data loss are your problem, never to be noticed by the user's.
4. Learn the history of every technology you work with.
5. When you don't fully understand the design, the plan will always look better than the result.
6. When you truly understand the design, the execution will exceed even what you planned.
7. Knowledge is power, but knowing the limits of your own knowledge is even more powerful.
8. Moving forward without enough knowledge can teach you a lot, but it will cost you.
9. A backup isn't really a backup until it has successfully restored something.
10. Redundancy can be an illusion. Build on rock-solid hardware and never assume otherwise.
11. Don't be afraid to fail, failure is a prerequisite to success.
12. Build a prototype whenever you can.
13. Constructive criticism is a gift to the person receiving it.
14. Simplicity is always the right goal, but getting there is often the hardest path.
15. The more complex your design, the louder the criticism will be.
16. A recovery plan is more valuable than any other plan you have.
17. Design first. Code last.
18. Innovation without action is just a forgotten idea.
19. When you find something that works, use it again and again without hesitation.
20. Optimism and a spirit of invention are the best qualities an engineer can have.
21. Keep your technical knowledge current.
22. Documentation decays from reality over time.
23. Ask questions openly and answer them honestly.
24. A reviewer whose only purpose is to review will eventually become the enemy of every good system.
25. Never throw away a version that works, even if you're confident the new one is better.
26. Time and preparation are the only real paths to full recovery.
27. A small task done carelessly can bring down a large task done perfectly.
28. To the executive: learn the language of your technical team.
29. Always schedule enough time. If you don't, the one who inherits your unfinished work will pay for it.
30. Your reputation outlasts your price tag.
31. Don't just take the next order and run with it.
32. Those who ignore history and rely only on what they know today will spend their careers rebuilding things that already failed.
33. Standing on the shoulders of those who came before you is almost always the smartest move.
34. Luck plays a role in both success and failure, but luck tends to favor the skilled, the prepared, and the ones who live by Rule 7.
35. In the middle of a crisis, if you don't know where the fire started, you will get burned by it.
36. Last, because it matters most, never lie.

---

## The Principles, Examined:

---

### Rule 1. Guard your backups like your life depends on it, because your work does.

*Without a backup, everything stops. There are no exceptions.*

---

This is the foundation upon which every other Rule in this list is built. You can be talented, experienced, innovative, and disciplined in every other area of your craft, and a single moment of data loss without a backup will erase all of it. Not metaphorically. Literally.

In the early days data was lost, systems failed, and entire projects disappeared overnight. The engineers who lived through those moments never made the same mistake twice. The ones who didn't learn from those stories were on their own. The lesson is always the same: the absence of a backup is not a risk you are taking, it is a debt you are accumulating, and it will be collected.

The truth is that backups feel unnecessary right up until the moment they become the only thing that matters. Human nature leans toward optimism, Rule 20 speaks to this directly, and that optimism whispers that failure is always someone else's story. I answer that whisper firmly and without compromise.

There are no exceptions. Not for small projects. Not for temporary files. Not for systems that have "never had a problem." The backup is not a precaution for the careless, it is the mark of the professional who understands that the question is never *if* something will go wrong, but *when.*

---

### Rule 2. Always have a recovery plan, and keep sharpening your skills to execute it.

*When in doubt, go back to Rule 1.*

---

A backup without a recovery plan is like a fire extinguisher you don't know how to use. It exists, it may even be within reach, but in the moment you need it most, its value is entirely dependent on knowledge and preparation you may not have. It is not enough to have the backup, you must know exactly what to do with it when the worst happens.

What is important and often overlooked, and a must: *keep sharpening your skills to execute it.* A recovery plan written once and filed away is not a recovery plan, it is a document. Plans drift from reality over time, systems change, tools evolve, and the person who wrote the original procedure may no longer be in the room when it is needed. Rule 22 speaks directly to this decay. The only defense against it is practice. The engineer who has actually walked through a recovery, tested it, timed it, and refined it is worth ten who have only read about it.

In a crisis, people panic, clarity of thought narrows. The environment becomes loud and pressure-filled, and the last thing you want to be doing in that moment is figuring out your next step. Staying calm and stoic will be easy when have a rehearsed recovery plan that removes the guesswork. It gives you a rope to follow in the dark. The time you invest in building and practicing that plan is paid back with interest the moment you need it.

The reference back to Rule 1 is deliberate. A recovery plan that does not begin with a verified, current, accessible backup is built on nothing. These two Rules are not separate ideas, they are two halves of the same discipline. One without the other is incomplete.

---

### Rule 3. Hardware failure and data loss are your problem, never to be noticed by the user's.

*Master Rule 2, and you will keep it that way.*

---

This is about professional responsibility at its deepest level, a code of honor. When someone entrusts their work, their data, or their business to a system you build or maintain, they are placing their confidence in you. That confidence carries an obligation, one that goes beyond technical competence. The user should never have to feel the weight of what goes wrong beneath the surface. That is your burden to carry, not theirs.

This does not mean hiding problems or being dishonest, Rule 36 forbids that absolutely. What it means is that the user's experience of your system should be one of reliability, continuity, and trust. The turbulence that occasionally exists beneath that surface, the failed drive, the corrupted file, the midnight recovery, is the price of the craft. It is what you signed up for when you took responsibility for the system.

There is a practical philosophy embedded here as well. Systems that are built with the user's experience as the highest priority tend to be better designed from the ground up. When you hold yourself to the standard that failure is never the user's problem, you naturally build in redundancy, you invest in monitoring, you rehearse your recovery procedures. You do all the things that Rules 1 and 2 demand, because you know that the alternative is a conversation you never want to have.

The engineer who has had to tell a user that their data is gone, truly, irretrievably gone, never forgets it. It is one of the most humbling and painful moments in the profession. Rule 3 exists so that moment never comes. It is the standard you set for yourself before the crisis arrives, not the lesson you learn after it.

---

### Rule 4. Learn the history of every technology you work with.

*Building without that knowledge is building on unstable ground.*

---

Every technology you work with today was shaped by decades of decisions, failures, breakthroughs, compromises, and hard lessons learned by the people who came before you. That history is not trivia, it is context. And without that context, you are navigating without a map.

Historical context tells you *why* something was designed the way it was. It tells you what problems it was originally built to solve, what tradeoffs were made in solving them, and what limitations were accepted as the cost of those tradeoffs. That knowledge will give you insight into *why* things work, and *why* other things don't.

You'll see that technologies carry the scars of their past. A protocol that was patched repeatedly for security vulnerabilities has a story worth knowing. A database engine that was abandoned by its original developers and picked up by a community tells you something about its trajectory. An architecture that was dominant in one era and quietly phased out in the next is sending you a signal. None of these signals are visible if you only look at what a technology does today without asking how it got there.

You'll begin to realize that most of the problems you encounter are not new. They have been encountered before, wrestled with before, and in many cases solved before. Rule 32 speaks to the danger of ignoring this, that those who dismiss history tend to spend their careers rebuilding things that already failed. Rule 4 is the preventive medicine for that particular disease.

The engineer who knows the history of their craft works with a quiet confidence that is hard to explain but easy to recognize. They anticipate problems before they surface. They make design decisions that hold up over time. That knowledge does not come from a tutorial. It comes from taking the time to understand not just what the technology is, but what it has been, and what it cost people to get it to where it stands today.

---

### Rule 5. When you don't fully understand the design, the plan will always look better than the result.

*But when you do understand it —*

---

There is a particular kind of frustration that every engineer and project manager eventually encounters. A plan is laid out that looks elegant on paper, the timelines make sense, the architecture seems sound, the pieces appear to fit together cleanly. Everyone in the room nods in agreement. And then the work begins, and slowly, sometimes suddenly, the gap between what was planned and what is actually being built begins to widen. Corners that looked sharp on the diagram turn out to be complicated curves in reality. The plan, which once looked so promising, begins to feel like it was written about a different project entirely.

This is almost always a symptom of incomplete design understanding, and it is more common than most people in the profession are willing to admit.

The plan is a representation of the design. It is a translation of technical reality into timelines, milestones, and deliverables. When the person creating that plan does not fully understand the design they are representing, the translation is flawed from the start. Optimism fills the gaps that knowledge should occupy. Rule 20 reminds us that optimism is one of the engineer's greatest qualities, and one of their most dangerous blind spots. Nowhere does that blind spot cause more damage than in planning a project whose design is not yet fully understood.

This Rule also carries an important message for teams and organizations. When execution consistently falls short of the plan, the instinct is often to look for failures in discipline, effort, or execution. But the real question worth asking is whether the design was truly understood before the plan was written. In many cases, the answer is no, and no amount of effort during the build phase can fully compensate for that gap. Rule 17 reinforces this directly: design first, code last. The sequence is not a suggestion, it is a safeguard.

Rules 5 and 6 are deliberately written as a pair, two halves of a single truth. They make the case, quietly but firmly, that the single greatest thing you can do to improve the outcome of any project is to understand what you are building before you make a single promise about when it will be done.

---

### Rule 6. When you truly understand the design, the execution will exceed even what you planned.

*Good design doesn't fight you. It works the way it was meant to.*

---

This is the reward that Rule 5 was pointing toward. Where incomplete understanding causes the plan to outshine the result, deep understanding produces the opposite effect, the result surpasses the plan. Not because something lucky happened, but because when a design is truly understood, the work flows with a kind of natural momentum that is one of the most satisfying experiences the profession has to offer.

There is a reason experienced engineers speak about certain projects with a quiet pride that goes beyond the technical outcome. It is the memory of work that came together the way it was supposed to, where the pieces fit, where the integrations held, where the system behaved as designed not because it was forced to, but because it was built on a foundation of genuine understanding.

Good design has an internal logic to it. When you understand that logic deeply, you are not just following a blueprint, you are working in harmony with the intent behind it. Problems that arise during execution feel manageable because you understand the system well enough to know where they fit and how to address them without unraveling everything around them. Decisions that need to be made on the fly are informed by a thorough understanding of the whole, not just the part immediately in front of you.

This is also where craftsmanship lives. The difference between an engineer who executes a design and one who truly understands it is visible in the outcome. The latter makes better decisions at every level. They deliver something that not only meets the requirements but often reveals possibilities that the original plan never anticipated.

Rule 6 is an argument for investing in understanding as a form of leverage. The time spent truly learning a design, questioning it, stress testing it mentally, understanding its boundaries and its strengths, pays dividends at every stage of the work that follows. It is one of the few investments in this profession that reliably returns more than it costs.

---

### Rule 7. Knowledge is power, but knowing the limits of your own knowledge is even more powerful.

*This one matters more than most.*

---

This Rule sits at the philosophical heart of the entire collection. It is referenced directly or indirectly by more Rules on this list than any other, Rules 8, 11, 21, 33, and 34 all point back to it. That is not a coincidence. The awareness of what you do not know is not a weakness to be hidden or a gap to be embarrassed about. It is one of the most valuable and actionable forms of intelligence a technical professional can possess.

The first half of the Rule is familiar. Knowledge is power, in the technical world it is obviously true. The engineer who understands their systems deeply, who has mastered their tools, who has accumulated years of hard-won experience, operates with a capability and confidence that is immediately apparent. Knowledge in this profession is currency, and the more you have, the more you can do.

But the second half is where the real wisdom lives. The engineer who does not know what they do not know is dangerous in a very specific way. They make decisions with a confidence that is not supported by their actual understanding. They commit to timelines based on assumptions they have not tested. They design systems around technologies they have not fully explored. And because their confidence is genuine, it is often invisible to the people around them until the consequences arrive.

The engineer who knows what they do not know operates entirely differently. When they encounter the boundary of their understanding, they recognize it. They pause. They ask questions, consult others, do the research, or acknowledge the uncertainty openly. That pause, that moment of intellectual honesty, is where disasters are avoided, where better decisions get made, and where trust is built with the people around them.

There is also a growth dimension to this Rule that is worth examining. The person who knows the limits of their knowledge knows exactly where to direct their learning. Their gaps are visible to them, which means they can be addressed deliberately and systematically. Rule 7 is not a comfortable Rule. It asks you to hold your own confidence up to the light and examine it honestly. But the engineers and leaders who practice this Rule consistently are the ones who earn the deepest and most lasting respect, because the people around them learn that when they do speak with confidence, that confidence can be trusted completely.

---

### Rule 8. Moving forward without enough knowledge can teach you a lot, but it will cost you.

*Always revisit Rule 7 before you take that step.*

---

Rule 8 does not say that moving forward without complete knowledge is always wrong. It acknowledges something that every experienced engineer knows to be true, that some of the most valuable lessons in this profession are learned by doing, even when doing means stumbling. The question is not whether to ever move forward in uncertainty. The question is whether you are doing so with your eyes open, and whether you have honestly consulted Rule 7 before taking that step.

The tech world has a long and well-documented romance with the idea of moving fast. There is real merit in that idea, analysis paralysis is a genuine failure mode. But speed without self-awareness is not boldness. It is recklessness, and the tech world has just as many cautionary tales about moving fast as it does celebrations of it.

When you have genuinely consulted Rule 7, when you have honestly assessed what you know and what you don't, and you have made a deliberate choice to proceed despite the gaps in your knowledge, that is a professional judgment call. You are accepting a calculated risk with full awareness of what you are accepting. The lesson that comes from that, whether it goes well or poorly, is a lesson you are prepared to receive.

Consider the wheel, perhaps the greatest single illustration of this Rule in all of human history. A brilliant leap forward. Pure innovation, pure courage, undeniable genius. But the moment it started rolling downhill with someone on it, the gap in knowledge made itself known in the most immediate and painful way possible. The lesson was learned. The brakes were invented. And every vehicle built since has carried both the wheel and the means to stop it, because moving forward and knowing how to control that movement turned out to be inseparable ideas. That is Rule 8 in its purest form.

---

### Rule 9. A backup isn't really a backup until it has successfully restored something.

*Until that day comes, it's just a hope.*

---

This Rule has a way of stopping people in their tracks the first time they truly absorb it. A backup is not a thing you have. It is a thing you can do. And until you have actually done it, until you have taken that backup and used it to successfully restore a system or recover lost data, you do not yet know if it works.

The history of technology is filled with stories of backups that turned out to be something other than what they appeared to be. Backup processes that ran nightly for months and silently failed partway through, leaving incomplete archives that looked whole from the outside. Storage media that passed every diagnostic and then revealed its true condition the moment a real recovery was attempted.

There is a psychological comfort that comes with knowing a backup process is running, and that comfort is one of the most dangerous things in this profession. It creates a sense of security that has not been earned. Guarding backups means more than making sure the process runs, it means periodically reaching into that backup, pulling something out, and confirming with your own hands that what went in can come back out intact and usable.

The recovery test is the moment of truth that transforms a hoped-for safety net into a proven one. It is the difference between believing your parachute will open and having actually pulled the cord under controlled conditions and watched it deploy. Hope is not a strategy. Hope is not a recovery plan. Hope is what you are left with when the discipline described in Rules 1, 2, and 9 has not been applied. The engineer who has tested their backups does not need hope, they have evidence. And in the moment of crisis, evidence is the only currency that matters.

---

### Rule 10. Redundancy can be an illusion. Build on rock-solid hardware and never assume otherwise.

---

Redundancy is one of the most trusted concepts in systems design. The idea is elegant and intuitively reassuring, if one component fails, another takes its place. No single point of failure. But Rule 10 exists because redundancy has a shadow side that is easy to overlook and costly to discover, and that shadow side has a name: the illusion of safety.

The illusion begins with a simple and understandable human tendency. When we know that a redundant system is in place, we relax. And so the vigilance that would otherwise be applied to the underlying components quietly diminishes, because the assumption takes hold that the redundancy will catch whatever falls. That assumption is where the danger lives.

Redundancy does not fix bad hardware. It doubles it. Two drives from the same manufacturing batch, installed at the same time, operating under the same conditions, carry a correlation in their failure rates that a simple redundancy calculation does not account for. The RAID array that loses its first drive and then loses its second during the rebuild process, precisely when the system is most vulnerable and most stressed, is one of the most painful and well-documented failure scenarios in storage technology.

Rule 10 is ultimately a Rule about honest accounting. It asks you to look at your redundant systems not with the comfort of knowing they are there, but with the discipline of asking whether they are truly doing what you believe they are doing. Test them, as Rule 9 demands of backups. Build them on hardware worthy of the trust you are placing in them. And remember that in systems design, as in most things, the appearance of safety and the reality of safety are two different things, and only one of them will save you when the moment of truth arrives.

---

### Rule 11. Don't be afraid to fail, failure is a prerequisite to success.

*Just make sure you have Rules 1, 7, and 8 in your back pocket when it happens.*

---

There is a reason this Rule references three others by name. Failure in isolation, failure without preparation, without self-awareness, and without the willingness to learn, is not a stepping stone to success. It is just failure, repeated in different forms until it becomes a pattern. But failure that is embraced with the discipline of Rules 1, 7, and 8 firmly in place is the most efficient and lasting form of education this profession offers.

The fear of failure is one of the most limiting forces in the technical world. It shows up in the engineer who will not propose a bold architecture because they are not certain it will work. It shows up in the team that clings to a familiar technology long past the point where a better one exists. It shows up in the organization that tests so cautiously and deploys so conservatively that by the time something reaches production it is already outdated.

The greatest engineers, the most innovative companies, and the most enduring technical achievements in history share a common thread: they failed, often and sometimes spectacularly, before they succeeded. The failures were not incidental to the success, they were instrumental to it. Each one revealed something that could not have been known any other way. Each one closed a gap in understanding that would otherwise have remained open, waiting to cause a larger problem at a worse time.

Rule 11 is an invitation. It is an invitation to push further than is comfortable, to attempt things whose outcome is not guaranteed, and to trust that the discipline embedded in Rules 1, 7, and 8 will ensure that whatever happens, something valuable comes out of it. The engineer who accepts that invitation, consistently and with clear eyes, is the one who builds a career worth having.

---

### Rule 12. Build a prototype whenever you can.

*Saying something works is far less convincing than proving it.*

---

There is a moment that nearly every engineer and project manager has experienced. Someone asks the question that should have a simple answer: "Does this work?" And the honest answer, stripped of all the confidence and optimism that Rule 20 warns us about, is: "We believe so." "Our testing suggests it will." "Based on our design, it should." These are not bad answers. But they are not proof. And in the world of technology, where the gap between what should work and what actually works can be vast and surprising, proof is the only currency that truly settles the question.

A prototype is not a finished product. Its entire purpose is singular and specific, to demonstrate that the core idea, the fundamental mechanism, the critical assumption at the heart of the design actually works in reality and not just in theory. What the prototype reveals in that encounter is worth more than any amount of confident assertion made before it existed.

The value of a prototype operates on several levels simultaneously. At the most immediate level, it builds confidence, genuine, evidence-based confidence rather than the optimism-driven variety. At a deeper level, the prototype is one of the most powerful design tools available. The act of building something, even in rough and incomplete form, reveals things about the design that could not have been seen any other way. Every one of these discoveries made at the prototype stage is a gift. Made later, during full development or worse, during deployment, each one becomes a problem with a price tag attached.

Rule 12 is ultimately a Rule about intellectual honesty and professional courage. It takes willingness to expose your ideas to the test of reality before you are fully ready, to invite the scrutiny of an actual working demonstration rather than the safer distance of a presentation. The prototype is where the conversation ends and the evidence begins.

---

### Rule 13. Constructive criticism is a gift to the person receiving it.

*Criticism given only to tear down serves no one but the critic.*

---

Criticism is one of the most powerful forces in the technical world, and like most powerful forces, its value depends entirely on how it is directed and why. At its best, criticism is the mechanism by which good work becomes great work, by which flawed designs get corrected before they become expensive mistakes. At its worst, it is a weapon, used not to improve anything but to establish dominance, deflect accountability, or simply to make the critic feel more capable by making someone else feel less so.

The distinction between constructive and destructive criticism is not always about tone, though tone matters. It is fundamentally about intent and direction. Constructive criticism is forward looking. It identifies what is not working, explains why it is not working, and points toward what better might look like. The recipient may not enjoy hearing it in the moment, but they leave the conversation with something they did not have before. That is a gift, even when it does not feel like one.

Destructive criticism moves in the opposite direction. It identifies what is not working and stops there, or goes further in the wrong direction, dwelling on the failure, amplifying it, using it as evidence of broader incompetence. The only thing that has been accomplished is the critic's momentary satisfaction, which is a poor return on the damage done.

Rule 13 is ultimately a Rule about the kind of professional you choose to be and the kind of environment you choose to create around you. Every piece of criticism you offer is a decision, a choice between using your insight to build something up or to tear something down. The technical world has no shortage of people willing to find fault. What it values, and what it remembers, are the ones who found fault and then helped fix it.

---

### Rule 14. Simplicity is always the right goal, but getting there is often the hardest path.

---

> *"Simplicity is complicated, to build. But if you get it right... Simplicity is easy, to use."*
>, Rob Pike

> *"Perfection is achieved not when there is nothing more to add, but when there is nothing left to take away."*
>, Antoine de Saint-Exupéry

> *"Everything should be made as simple as possible, but not simpler."*
>, Albert Einstein

> *"Simplicity is the ultimate sophistication."*
>, Leonardo da Vinci

---

Simplicity is not the absence of effort. The simplest solutions, the ones that look obvious in hindsight, that make you wonder why anyone ever did it any other way, are almost invariably the product of more thought, more iteration, and more disciplined restraint than the complicated ones. Simplicity is not where you start. It is where you arrive, after a long and often difficult journey through everything that simplicity is not.

But there is a deeper truth here that the profession does not discuss nearly enough, and it is this: the simplicity that the user experiences is almost never simple underneath. It is a performance. A carefully constructed illusion. Behind every interface that feels effortless, every system that responds instantly, every process that just works without demanding anything from the person depending on it, there is an enormous amount of deliberate, carefully engineered complexity that has been hidden from view on purpose. The engineer's job is not to eliminate complexity, in most meaningful systems, that is not possible. The engineer's job is to absorb it, to contain it, to wrestle it into a form that never becomes the user's problem. That is a fundamentally different challenge, and it is a harder one.

Consider the systems you interact with every day that feel simple. A search that returns exactly what you needed in a fraction of a second. A payment that clears without you understanding anything about the infrastructure that processed it. None of these things are simple. They are the product of layered architectures, redundant systems, carefully tuned algorithms, years of iteration, and the collective effort of engineers who made a thousand invisible decisions so that the person at the other end would never have to make any of them. The simplicity on the surface exists because the complexity underneath was mastered, organized, and hidden with great care and skill.

This is what makes the pursuit of user-facing simplicity one of the most demanding standards in the profession. It is not enough to build something that works. It must work in a way that asks nothing of the user. Every rough edge that reaches the user is a place where the complexity was not fully absorbed. The standard is invisibility, and invisibility is extraordinarily difficult to achieve.

Perhaps the deepest truth about simplicity is that it requires you to fully understand what you are building before you can know what is truly necessary and what is not. You cannot simplify what you do not understand, and you cannot hide complexity you have not mastered. Simplicity and deep understanding are not separate virtues. They are two expressions of the same underlying discipline, and together, they produce the kind of work that looks easy precisely because it was anything but.

---

### Rule 15. The more complex your design, the louder the criticism will be.

*Complexity invites contention. Keep it simple.*

---

Rule 15 is the natural companion to Rule 14, and together they form a complete argument. Rule 14 tells you what to pursue and why. Rule 15 tells you what happens when you don't. It is a Rule born directly from observation, the more complex a design, the more people find to argue about. And the arguing, once it begins, has a way of consuming the very time and energy that should be going into building something great.

The reason complexity invites criticism is not simply that complex things are more likely to be wrong, though that is often true. It is that complexity creates surface area. Every component, every dependency, every layer of abstraction is a place where someone can raise a question, identify a risk, propose an alternative, or simply express discomfort with something they do not fully understand. A simple design has few such surfaces. A complex design offers a nearly unlimited number of entry points for doubt, and doubt, once invited into a room, is a difficult guest to remove.

Rule 15 also carries a practical warning about the cost of criticism in terms of time and momentum. Technical projects operate in environments where time is always scarce and momentum is always fragile. A design review that descends into prolonged debate over complexity is not just an uncomfortable meeting, it is a tax on the project. Every hour spent defending the intricacies of a design is an hour not spent building, testing, refining, or shipping.

Rule 15 is ultimately a Rule about respect, respect for the people who will review your work, maintain your work, depend on your work, and one day inherit your work. Simplicity is the form that respect takes in engineering. It says: I have done the hard work so that you do not have to. I have absorbed the complexity so that it does not become your burden. I have built something that can be understood, evaluated, and trusted, not just by me, but by anyone who needs to engage with it. That is the standard. And the volume of criticism you receive is one of the most honest measures of how close you have come to meeting it.

---

### Rule 16. A recovery plan is more valuable than any other plan you have.

*Failing to plan for failure is a mistake you may not be able to undo.*

---

Every project begins with plans. Plans for what will be built, how it will be built, when it will be delivered, and what it will cost. But there is a plan that sits above all of them in importance, one most commonly neglected, deferred, or treated as secondary until the moment it becomes the only thing that matters. That is the recovery plan.

The reason recovery planning gets deprioritized is understandable, even if it is not defensible. Recovery planning is an act of imagination about failure, and failure is not where the excitement lives at the beginning of a project. Rule 20 tells us that optimism is one of the engineer's greatest qualities, and Rule 20 also warns us that optimism is always the last to know when trouble has arrived. The beginning of a project is precisely when optimism is most likely to whisper that a recovery plan can wait. That whisper has preceded more disasters than any single technical failure in the history of the profession.

The asymmetry at the heart of this Rule is what makes it so important. Every other plan in a project serves the best case, the scenario where things go more or less as intended. The recovery plan serves every other case, and in complex technical systems, every other case is not a remote possibility. It is a statistical certainty across a long enough timeline. The question is never whether something will go wrong. The question is whether you will be ready when it does.

The recovery plan is also a leadership document. In a crisis, people look for direction. They look for someone who knows what to do, who has thought through the steps, who can assign clear responsibilities and track progress against a known sequence of actions. The leader who walks into a crisis with a tested, documented recovery plan is not just technically prepared, they are the person the team needs them to be in the worst moment the project will face. Failing to plan for failure is not just a technical oversight. It is a failure of professional responsibility.

---

### Rule 17. Design first. Code last.

*Every change made during the build or testing phase costs more time, more money, and creates more confusion than it would have at the drawing board.*

---

Of all the Rules in this collection, Rule 17 may be the one most consistently ignored, most repeatedly validated by painful experience, and most stubbornly resistant to being learned the easy way. The pressure to begin coding is one of the most persistent forces in the technical world, and it is almost always in direct opposition to the discipline this Rule demands.

The pressure is understandable. Code is visible. Code is tangible. Code looks like progress in a way that design documents, architecture diagrams, and whiteboard sessions do not. But the real work is the design. The coding is the translation of that work into a form the machine can execute. And a translation is only as good as the understanding it begins with.

This is also the place where one of the most consequential and least honestly examined debates in modern software development belongs, the debate between Agile and Waterfall. Waterfall follows a sequential discipline that aligns naturally with Rule 17: design completed thoroughly before coding begins. Agile emerged as a legitimate corrective to Waterfall's rigidity, but in too many corporate environments became a justification for skipping design altogether. The Agile principle of responding to change over following a plan was misread as meaning that having a plan was unnecessary. The result was a generation of projects that moved fast in the early sprints and slowed to a crawl in the later ones, as the accumulated weight of design decisions made under pressure began to assert itself in the form of technical debt and architectural inconsistency. The technical debt accumulated by years of under-designed Agile projects is one of the most significant and least publicly discussed liabilities in the software industry today.

The economics of change are at the core of this Rule and are consistently underestimated. A change made at the design stage costs almost nothing. Made during the coding phase it costs significantly more. Made during testing, more still. Discovered in production, the cost becomes something else entirely, downtime, user impact, reputation at stake.

And now, in the age of AI-assisted development, Rule 17 faces its most contemporary test. Claude Code and similar tools can generate code at a speed that makes the temptation to skip design more powerful than ever. But Claude Code operates from context, and the CLAUDE.md file is the design document for an AI-assisted project. An engineer who reaches for Claude Code before the design thinking has been done is not moving faster. They are generating technical debt at the same accelerated pace at which the code is being generated. The speed of AI-assisted coding does not change the economics of design. It amplifies them.

The drawing board is not a waiting room. It is where the most important work happens. Design first. Code last. This was true before the machine could code. It is more true now that it can.

---

### Rule 18. Innovation without action is just a forgotten idea.

*An invention that never gets built never happened.*

---

The profession attracts a particular kind of mind that generates ideas almost involuntarily, the engineer who sees a problem and immediately begins constructing solutions, the developer who wakes up at two in the morning with an approach that nobody has tried before. Ideas, in this profession, are abundant. What is scarce, what separates the ones who change things from the ones who merely imagine changing things, is the willingness and discipline to act.

Rule 18 is not just an observation about productivity or follow-through. It is a philosophical claim about the nature of innovation itself. An idea that is never acted upon does not exist in any meaningful sense. It leaves no mark. It solves no problem. It helps no one. The world does not benefit from what could have been built. It benefits only from what was.

Perfectionism is worth addressing directly here, because it is one of the most common and most respectable-looking reasons that innovation never becomes action. The engineer who will not release something until it is perfect, who will not show a prototype until every edge case is handled, this engineer is allowing the best to be the enemy of the done. The innovation that waits for perfection before it acts will find, more often than not, that the world moved on while it was waiting.

Rule 18 is ultimately a call to courage. The courage to act before you are fully ready. The courage to put an imperfect version of your idea into the world and let it be evaluated, criticized, improved, and built upon. The courage to accept that the idea in your head, however brilliant, is worth less than the imperfect thing you actually build, because the imperfect thing can be made better, while the idea that stays in your head can only stay exactly as it is, until it fades. Innovation is not the idea. Innovation is the idea, acted upon.

---

### Rule 19. When you find something that works, use it again and again without hesitation.

*Don't reinvent what doesn't need reinventing.*

---

Rule 19 is fundamentally a Rule about patterns. A pattern is a proven solution to a recurring problem. It has been tried, tested, refined, and validated across enough different contexts that its reliability is not an assumption, it is a track record. The engineer who recognizes a pattern, reaches for it confidently, and applies it correctly is not being lazy or uncreative. They are being professional in the deepest sense of the word.

There is a cultural pressure in the technical world that works against Rule 19, the profession's deep admiration for cleverness, for the novel approach, the engineer who built something from first principles rather than assembling it from existing parts. But the honest question to ask before building something new is not "could I build this better?" It is "is the improvement I would produce worth the cost of not using what already works?"

A solution that has been used widely and for a long time has been tested in ways that no new implementation can match. It has encountered edge cases that nobody anticipated during development. It has been stress tested by real-world usage at scales that no pre-release testing environment could replicate. The bugs it once had have mostly been found and fixed. A new implementation starts its life without any of that accumulated validation.

Rule 19 is not a call to stagnation. It is a call to discrimination, the disciplined ability to distinguish between the problems that genuinely require new solutions and the problems that are already solved, and to respond to each appropriately. The engineer who can make that distinction reliably is the one who delivers the most value over the longest period of time. The wheel was a brilliant invention. It still works. Use it.

---

### Rule 20. Optimism and a spirit of invention are the best qualities an engineer can have.

*Just know their weakness: they keep no schedule, and they are always the last to realize when things are going sideways.*

---

This Rule is unique in the collection because it celebrates and cautions in the same breath. It does not identify a problem to be solved or a discipline to be practiced. It identifies a gift, names it honestly as a gift, and then with equal honesty describes the shadow that gift casts. Understanding both sides of that equation is essential, because the qualities this Rule describes are responsible for virtually everything great that has ever been built in this profession, and for a significant proportion of the projects that went off the rails without anyone seeing it coming.

Optimism is the engine of invention. Without it, nothing new gets attempted. The engineer who looks at all the risks and uncertainties of a genuinely innovative project and proceeds anyway is not being irrational. They are being optimistic in the truest and most productive sense, they are choosing to believe that the obstacles are surmountable, that the uncertainties will resolve in their favor, and that the thing they are trying to build is worth attempting despite everything that argues against it. That belief is the precondition for every significant technical achievement in history.

But the same optimism that makes the inventive engineer willing to attempt bold things also makes them genuinely poor at recognizing when those things are not going as planned. This is not a character flaw. It is a structural feature of the way optimism works. It filters incoming information through a lens that naturally emphasizes evidence that things are going well and minimizes evidence that they are not. The "last to know when things are going sideways" observation describes a failure mode that is almost invisible from the inside. The engineer who is last to know does not feel like they are missing something. They feel like they are managing the situation, and the optimism that served them so well in the early stages is now actively preventing them from seeing the project clearly.

The resolution is not less optimism. The world needs optimistic engineers. The resolution is self-aware optimism, the kind that knows its own tendencies well enough to compensate for them. The optimistic engineer who builds in schedule buffers because they know their estimates run short. Who cultivates relationships with people whose natural disposition is more cautious and who actively listens to them rather than reassuring them. That combination, the bold vision of the optimist paired with the honest self-awareness of someone who knows their own blind spots, is one of the most powerful profiles in the profession.

---

### Rule 21. Keep your technical knowledge current.

*You should be able to answer questions quickly, and Rule 7 should never catch you off guard.*

---

Technology does not stand still. The pace of change in the technical world is not linear, it is compounding. New frameworks, new architectures, new security vulnerabilities, new best practices, new tools, all of these arrive in a continuous stream that does not pause to allow the working engineer to catch up. The engineer who was fully current two years ago is not fully current today simply by virtue of having been current two years ago. Currency in this profession is not a destination. It is a practice, something you do continuously or lose progressively.

The ability to respond to questions about your domain with accuracy and immediacy is one of the primary signals through which competence is communicated. It tells the person asking that you are engaged with your field and that the knowledge you are operating from is current rather than dated. That signal matters in every direction, upward to leadership, outward to clients and stakeholders, and laterally to colleagues who are deciding how much to rely on your judgment.

Staying current is not a passive activity. The demands of the job create a strong gravitational pull toward the present at the expense of the future. The engineer who waits for a quiet week to catch up will wait for a very long time. The investment in staying current has to be made in the margins, the article read during a commute, the documentation reviewed during a slow period, the experiment run on a weekend. These investments feel small individually. Accumulated over time, they are the difference between the engineer who is asked for their opinion and the one who is informed of the decision.

The connection to Rule 7 deserves to be stated in its full force. Rule 7 identifies the awareness of the limits of your own knowledge as the most powerful form of knowledge available. Rule 21 ensures that those limits are as narrow as your professional investment can make them, that the territory you do not know is genuinely beyond your current reach rather than territory you used to know and have allowed to drift away. Together, these two Rules define the knowledge posture of the professional who can be trusted completely.

---

### Rule 22. Documentation decays from reality over time.

*What was intended, what is remembered, and what actually exists will eventually be three different things.*

---

Documentation is a snapshot. It captures the state of a system at a specific moment in time, the moment it was written. From that moment forward, two things happen simultaneously and independently. The system continues to evolve, responding to new requirements, bug fixes, performance improvements, and the thousand small decisions that accumulate over the lifetime of any living codebase. And the documentation sits still, reflecting the moment of its creation with perfect fidelity and decreasing relevance.

The three-way divergence this Rule identifies deserves to be examined as three distinct failure modes. *What was intended* is the original design, the system as its architects conceived it, with all the reasoning and tradeoffs that informed the initial choices. This information is often the most valuable and the most fragile, living primarily in the minds of the people who did the original design work. When those people leave, it becomes archaeology. *What is remembered* is a reconstruction, subject to all the distortions that time introduces, decisions that looked questionable in hindsight get remembered as having been recognized as questionable at the time, alternatives that were rejected get remembered as having been less viable than they actually were. *What actually exists* is the ground truth, and in a system of any age and complexity, it often exceeds the understanding of any single person who works on it.

The practical implication is significant: documentation should never be treated as a substitute for understanding. The most durable form of system knowledge lives in the code itself, in names that reflect intent, in structures that communicate their own purpose, in tests that describe expected behavior. Code that explains itself reduces the documentation burden and does not decay in the same way, because it changes when the system changes.

Rule 22 does not argue against documentation. It argues for honesty about what documentation is and what it is not. It is a record of a moment, valuable and worth creating, but perishable in a way that the systems it describes often are not. The engineer who understands this writes documentation with appropriate humility, knowing it will drift, designing systems that can be understood without depending on it too heavily, and treating the gap between the document and the reality not as a failure to be ashamed of but as an inevitable feature of living systems that must be managed with clear eyes and regular attention.

---

### Rule 23. Ask questions openly and answer them honestly.

*Transparency builds trust. Hiding even a small truth can end you. See Rule 36.*

---

This Rule operates on two levels simultaneously, the practical and the philosophical. On the practical level, it is a Rule about professional conduct in the day-to-day interactions that define a technical career. On the philosophical level, it is a Rule about the kind of person you choose to be in the moments when honesty is inconvenient and the temptation to omit, minimize, or reframe is strongest. Those moments are the ones that define reputations.

Asking questions openly requires a specific kind of professional courage. There is a persistent and largely unspoken expectation in many engineering environments that competence means having answers, not asking questions. This perception is almost always wrong, and Rule 7 tells us exactly why, the willingness to ask questions is one of the clearest expressions of the self-awareness that distinguishes genuinely competent professionals from those who merely appear competent.

The second half of the Rule, answering honestly, is where the weight truly lies. Honest answers in the technical world are not always comfortable to give. A small truth that is hidden does not stay small. It grows. The incomplete answer given in a status meeting becomes the basis for decisions made by people who believe they have the full picture. Those decisions create commitments. The commitments create expectations. And when the reality eventually surfaces, as it always does, the gap between what was communicated and what was true is now embedded in a structure of decisions and commitments that must all be unwound. The cost of addressing the hidden truth at that stage is not just the original problem. It is the original problem plus everything that was built on top of the incomplete information, plus the damage to the trust of the people who were making decisions based on what they were told.

The engineer or leader who practices Rule 23 consistently builds something that no amount of technical skill alone can produce, the kind of trust that makes everything else easier. Problems get reported earlier. Decisions get made with better information. And the people around them know that when they receive an answer from this person, that answer is the truth.

---

### Rule 24. A reviewer whose only purpose is to review will eventually become the enemy of every good system.

---

This Rule does not say that review is bad. It does not argue against the process of evaluation, scrutiny, or oversight, all of which are genuinely valuable when practiced with the right intent. What it says, very specifically, is that a reviewer whose *only* purpose is to review becomes destructive over time. That word, only, is doing enormous work here.

A reviewer who has no stake in the outcome occupies a fundamentally different position from one who does. Without accountability for outcomes, criticism becomes untethered from consequence. Because the reviewer's value in the process is demonstrated entirely through the act of finding fault, since that is literally their only function, there is a structural incentive to find fault regardless of whether the fault is significant, addressable, or worth the disruption its identification causes. This is not necessarily the result of bad intent. It is the natural product of an incentive structure that rewards criticism without accountability for outcomes.

The practical consequences in the technical world are significant and recognizable to anyone who has worked in a heavily reviewed environment. Systems that must pass through multiple layers of external review develop a particular kind of institutional scar tissue, the defensive design, the conservative choice, the innovative approach that never gets proposed because everyone in the room knows it will not survive the review process. The cumulative effect is a class of systems that are technically compliant and functionally mediocre.

Rule 24 is not an argument against oversight. It is an argument for oversight structured to produce the outcomes it exists to serve. The most effective review processes are the ones that blur the line between reviewer and builder, where the people doing the evaluating are also, in some meaningful sense, accountable for what gets built. The reviewer who reviews because they care about the result is an asset. The reviewer whose only purpose is to review is, in the end, a tax, one that the best systems find ways to minimize without abandoning the genuine oversight that makes good work possible.

---

### Rule 25. Never throw away a version that works, even if you're confident the new one is better.

*Confidence has been wrong before.*

---

There is a specific kind of confidence that arises at the moment a new version is ready, the confidence of the engineer who has just finished something, tested it carefully, and has every reason to believe it is better in every meaningful way. That confidence is not arrogance. It is the natural product of work well done. And it is, in the specific context this Rule addresses, frequently wrong in ways that only become visible after the version it replaced has been discarded and can no longer be returned to.

Rule 25 points toward something deeper and more proactive than simply keeping an old version as a fallback, the design philosophy of backward compatibility. Backward compatibility is the commitment to ensuring that a new version can coexist with and interoperate with the version it is replacing. It means designing data structures that can be read by both old and new code, building interfaces that honor the contracts established by predecessors even as they extend them, and refactoring with the explicit goal of maintaining continuity rather than breaking cleanly from the past.

When backward compatibility is designed in from the beginning, something remarkable becomes possible: both versions can run in parallel. The new version can be deployed alongside the old one, handling whatever portion of the load the team is confident enough to direct toward it, while the old version continues to serve the remainder. Problems in the new version do not trigger a crisis. They trigger a rebalancing, traffic shifts back toward the old version while the problem is diagnosed and addressed.

Keep the version that works. Design the new version to coexist with it. Not forever, not unconditionally, but until the new version has earned the right to stand alone by proving itself in every environment that matters. Backward compatibility is not a constraint on progress. It is the engineering discipline that makes progress safe enough to trust.

---

### Rule 26. Time and preparation are the only real paths to full recovery.

*Without both, return to Rule 2.*

---

There is a fantasy that persists in the technical world despite being disproven repeatedly and at great cost, the fantasy of the instant recovery. The idea that when something goes seriously wrong, the right combination of skill, effort, and urgency can compress the path back to normal into something measured in minutes rather than hours. This fantasy is understandable. But it is a fantasy nonetheless, and the organizations and engineers who plan around it rather than around reality pay for that choice in the worst possible moments.

Rule 26 replaces the fantasy with a truth that is less exciting and considerably more useful: full recovery takes time, and the quality of the preparation that preceded the crisis determines almost everything about how much time it takes and how complete the recovery ultimately is. Good preparation compresses recovery time. Poor preparation extends it. And no amount of effort applied in the moment of crisis can fully compensate for the preparation that was not done before it arrived.

Preparation means something more comprehensive than simply having a recovery plan on file. It means having tested that plan, as Rule 9 demands of backups. It means having current, accurate documentation of the system, understanding where Rule 22's documentation decay has created gaps, and having addressed those gaps before a crisis makes them critical. It means having monitoring in place that surfaces problems early, when the recovery window is widest and the options are most numerous. It means knowing who needs to be involved in a recovery, how to reach them outside of business hours, and what their roles are, so that the crisis does not begin with twenty minutes of trying to assemble the team before any actual recovery work can start.

The organization that does not create space for preparation, that fills every available hour with feature development and immediate demands, is making a quiet and consistent choice to transfer risk from the present into the future. Each week that passes without adequate recovery preparation is a week in which the gap between the organization's exposure and its readiness grows slightly wider. That gap is invisible in normal operations. It becomes visible all at once, at the worst possible moment, in the form of a recovery that takes far longer than it should have and costs far more than the preparation would have.

---

### Rule 27. A small task done carelessly can bring down a large task done perfectly.

*Nothing is too minor to deserve your attention.*

---

There is a particular kind of failure that is uniquely difficult to accept, the system that was designed with brilliance, built with care, tested with thoroughness, and deployed with precision, brought low by something small. A configuration value entered incorrectly. A certificate that expired because nobody set a reminder. A dependency update applied without checking its release notes. The large thing was done right. The small thing was not. And the small thing won.

Complex systems are, by their nature, chains of dependency. The integrity of the whole is a function of the integrity of every link in that chain, not just the important links, not just the obviously load-bearing ones, but every link, including and especially the ones that appear too minor to merit serious attention. The strength of a chain is determined by its weakest link regardless of how strong the others are, and in complex technical systems, the weakest links are almost never the ones that received the most attention during design and development. They are the ones that received the least.

The psychological mechanism behind this failure mode is worth examining carefully, because it is not carelessness in the conventional sense. The engineer who handles a small task poorly is making a reasonable-seeming assessment that the task does not require the full measure of their attention. This assessment creates a habit, a default mode of reduced attention for anything categorized as minor, and that habit is precisely what the exceptional case exploits.

Apollo 13 is perhaps the most famous illustration of this Rule in the history of engineering, a spacecraft engineered to extraordinary standards, brought to the edge of disaster by a damaged wire in an oxygen tank that had been incorrectly installed during a routine maintenance procedure years before the mission. The large thing was done right. The small thing was not. And the small thing nearly ended three lives. Rule 27 exists so that moment never comes on your watch.

---

### Rule 28. To the executive: learn the language of your technical team.

*You cannot manage what you cannot understand.*

---

This Rule stands apart from most of the others in this collection, it is addressed not to the engineer but to the person above the engineer. It delivers its message without apology or softening, because the stakes it is addressing are too high for diplomatic ambiguity. You cannot manage what you cannot understand. This is not an observation about communication style or organizational preference. It is a statement about the fundamental requirements of effective leadership in a technical environment.

The executive who does not understand the technology they are responsible for is entirely dependent on the people who do, dependent on their accuracy, their completeness, their willingness to surface bad news, and their ability to translate technical reality into terms the leader can act on. This dependency creates a structural vulnerability that skilled, honest, well-aligned people cannot fully protect against, the vulnerability of a leadership layer that cannot independently evaluate the information it is receiving.

The executive who invests in technical fluency signals something important to their engineering team: that the work those engineers do is worth understanding, that the language they speak is worth learning. Engineers are acutely sensitive to the difference between leadership that understands what they do and leadership that merely directs it. The former creates an environment where technical concerns are raised freely, where problems are surfaced early, and where the engineers feel that their expertise is genuinely valued in the decision-making process.

Rule 28 also applies to staying current. The fluency that was adequate five years ago may be inadequate today. The investment in technical fluency is not a one-time achievement. It is an ongoing practice, maintained with the same discipline that Rule 21 demands of everyone in the technical profession. You cannot manage what you cannot understand. This has always been true. In a world where technical decisions shape organizational outcomes with increasing speed and consequence, it has never been more true than it is today.

---

### Rule 29. Always schedule enough time. If you don't, the one who inherits your unfinished work will pay for it.

*When someone asks how long something will take, take your honest estimate, and multiply it by four.*

---

This Rule has a name, **the Rule of Truth in Estimating Time**, and it earned that name not in a classroom or a textbook but in the field, through the accumulated experience of watching estimates fail with a consistency that was too regular to be coincidence and too costly to be ignored. The multiplier is not a cushion, a hedge, or a negotiating tactic. It is a statistical correction for a bias so deeply embedded in the way technical professionals think about their own work that it operates below the level of conscious awareness. The engineer who gives you their honest two-week estimate is not lying. They genuinely believe it. They are also, by the evidence of decades of project history across the entire profession, almost certainly wrong, and wrong by a factor that the multiplier is designed to correct.

The bias has four consistent and well-documented sources. First, the *unknown unknowns*, the dependencies, integration issues, and requirements clarifications that have not yet been encountered and therefore are not included in the simulation. Second, the *optimism* that Rule 20 identifies, the natural tendency to resolve uncertain time estimates in favor of the best case. Third, the *interruption gap*, the difference between pure uninterrupted work time and actual calendar time in a real organizational environment full of meetings, context switches, and support requests. Fourth, *scope expansion*, the tendency of requirements to grow between when the estimate is given and when the work is complete. Together, these four sources produce the consistent, cross-professional pattern that Rule 29 is responding to. The factor of four is not arbitrary. It is the observed correction factor that experience in the field has validated repeatedly across different types of projects, different team sizes, and different levels of engineering experience.

The second half of this Rule, that the one who inherits your unfinished work will pay for it, deserves its own examination. The next engineer who picks up the partially completed work inherits not just the unfinished tasks but the accumulated context debt, the documentation that was not written, the tests that were not completed, the design decisions made under pressure and never properly recorded. They also inherit the expectation debt, the stakeholders whose trust has been diminished by the experience. And they inherit the technical debt, the corners that were cut in the rush to deliver something, anything, by the missed deadline.

The Rule of Truth in Estimating Time is not comfortable. It will not always make you popular. But it will make you trustworthy, which is rarer and worth more.

---

### Rule 30. Your reputation outlasts your price tag.

*Better estimates may not cut costs, but they will open doors that cheaper bids never will.*

---

Reputation is the only professional asset in the technical world that cannot be fabricated, borrowed, or purchased. Everything else, credentials, certifications, portfolios, presentations, references, can be curated and polished to create an impression. Reputation cannot. It is the residue of what actually happened, accumulated over time in the memory of every client, colleague, stakeholder, and organization that has ever depended on you and observed what followed. It is built slowly, from the outside in, by people other than yourself. And it is one of the very few things in this profession that genuinely compounds, that becomes more valuable the longer it is maintained and more difficult to replicate the longer it has been accumulating.

The technical world tends to evaluate people primarily on technical capability. But at the level where the most important decisions get made, about who leads the critical project, who gets the significant client, who is trusted with the system that cannot fail, technical capability is assumed. What differentiates the people in that conversation is not who is the most technically brilliant. It is who can be counted on. That is a reputation question, not a capability question, and the answer to it is written entirely in the record of what was promised and what was delivered.

Reputation operates as a form of leverage that is qualitatively different from any other professional leverage available. Price leverage works until someone undercuts you. Technical leverage works until someone matches your skills. Reputation leverage does not erode in the same way, because it is anchored in a historical record that cannot be replicated on a shorter timeline. The competitor who wants to displace you on the basis of reputation must build the same record, project by project, over the same period of time. That asymmetry is one of the most durable competitive advantages in the profession.

Your reputation is being written right now, in every commitment you make and every one you keep, in every problem you surface early and every one you manage transparently, in every relationship where the person on the other side of the table finishes the engagement with more confidence in you than they started with. It is the longest document you will ever author, and unlike almost everything else you build in this profession, it will still be read long after the systems you built have been replaced.

---

### Rule 31. Don't just take the next order and run with it.

*Understand time and cost deeply, and you'll find yourself finishing early and under budget more often than not. That becomes your reputation. Guard Rule 29 carefully.*

---

There is a working style that is common in the technical profession and superficially resembles competence so closely that it is often mistaken for it, the style of the engineer or team that moves fast, takes tasks as they come, starts work immediately, and maintains a constant appearance of productivity. They are always busy. They are always working on something. And they consistently, reliably, finish late and over budget, because the speed at which they begin is purchased at the cost of the understanding that would have made their work actually efficient rather than merely active. This is the short-order cook: taking the next ticket, making the dish, moving to the next ticket, without ever stopping to understand the full picture.

The alternative that Rule 31 advocates is not slowness. It is the discipline of understanding time and cost deeply before committing to them, of knowing what you are taking on before you take it on, and of bringing that understanding to bear on the work in ways that make the execution genuinely efficient. The engineer who pauses before beginning, who asks the questions that reveal the real scope, the real dependencies, the real risks, is not moving slower than the short-order cook. They are moving in a direction that the short-order cook will never reach.

The connection between this discipline and finishing early and under budget runs counter to a common intuition, that more thinking means more time means later delivery. The reality is almost exactly the opposite. The time spent understanding deeply at the beginning is paid back many times over during the execution, because the execution is not interrupted by the discoveries that insufficient upfront understanding would have produced as surprises. The scope creep that derails poorly planned projects does not materialize, because the real scope was identified before the work began. The rework that consumes the back half of poorly planned projects does not happen, because the design that drove the work was based on genuine understanding rather than optimistic assumption.

The instruction to guard Rule 29 carefully is not decorative. It is a recognition that the discipline of deep understanding and honest estimation is under continuous pressure from the organizational forces that surround it. The engineer who has built a reputation for delivering is precisely the engineer who will be asked most often to commit too quickly to too much. Guarding Rule 29 in that environment requires the same discipline it required at the beginning, the willingness to pause, to understand, to estimate honestly, and to resist the pressure to be the short-order cook that the moment seems to be asking for.

---

### Rule 32. Those who ignore history and rely only on what they know today will spend their careers rebuilding things that already failed.

---

There is a particular form of professional arrogance that the technical world produces with surprising regularity, and it does not always look like arrogance from the inside. It looks like confidence. It looks like the healthy skepticism of a sharp mind that refuses to accept received wisdom without questioning it. But sometimes, more often than the people exhibiting it would care to acknowledge, it is the assumption that the current moment is the starting point of all relevant knowledge, and that everything worth knowing can be derived from what is available and observable right now.

Beneath the surface layer of tools and technologies, which does change, genuinely and significantly, there is a deeper layer of problems and patterns that changes much more slowly. The distributed systems problems that appear new to every generation of engineers are not new. The security vulnerabilities that appear in new frameworks are, in the overwhelming majority of cases, variations on classes of vulnerability identified and described decades ago. The project management failures that derail modern software development are documented in detail in post-mortems from the 1960s and 1970s that read, with minor adjustments for terminology, like they were written last week.

The specific failure mode this Rule names, reinventing previously failed technology, is more common and more costly than the profession generally acknowledges. Failed technology is not always obviously failed. Some of it failed for reasons specific to its historical context that no longer apply. This creates a recurring situation where an engineer arrives at an approach that looks promising given what they know, and has already been tried and found wanting for reasons not visible without historical knowledge. They invest significant effort, encounter the problems the original attempt encountered, and eventually arrive at the same conclusion, often without ever knowing they replicated a journey already completed long before they began.

History in the technical world is not a museum exhibit. It is a living resource, a continuously updated record of what has been tried, what has worked, what has failed, and why. The engineer who treats it that way does not just avoid repeating the profession's mistakes. They inherit its accumulated wisdom, build on its genuine achievements, and contribute to a record that the next generation will be able to stand on in their turn.

---

### Rule 33. Standing on the shoulders of those who came before you is almost always the smartest move.

*Only consider a better way after you've fully honored Rule 7.*

---

"Standing on the shoulders of giants" was written by Isaac Newton in 1675, in a letter to Robert Hooke, and it was not offered as a pleasantry or a gesture of modesty. It was a precise description of how knowledge actually advances, not through isolated flashes of individual genius that appear from nowhere, but through the accumulation of understanding built layer by layer on the work of everyone who came before. Newton was one of the most capable minds in the history of human thought, and he understood clearly that his own achievements were inseparable from the work of the people whose shoulders he stood on.

The most genuinely innovative work in the history of technology was produced by people who understood the existing state of their field deeply enough to see clearly where it fell short and what a better version might look like. That deep, thorough, humble engagement with what already exists is not the opposite of innovation. It is its prerequisite. You cannot see clearly beyond the frontier of what is known without first knowing, thoroughly and honestly, exactly where that frontier is.

The condition this Rule attaches, only consider a better way after fully honoring Rule 7, is the hinge on which the whole thing turns. Before you decide that a better way is needed, you must first honestly establish that your knowledge of what already exists is genuinely sufficient to support that judgment. There are genuine cases where existing solutions are inadequate. Rule 33 is not a prohibition against those cases. It is a demand that they be established honestly rather than assumed conveniently.

And nowhere is this principle more immediately relevant than in AI-assisted development with tools like Claude Code. Claude Code can only stand on the shoulders you direct it toward. It cannot independently assess whether the approach it is generating is the best available one for your specific situation. The CLAUDE.md is the mechanism through which your understanding of existing solutions gets transmitted as context. An engineer who has done the work of Rule 33 produces a CLAUDE.md that reflects the full depth of the field's accumulated knowledge. An engineer who has not produces one that reflects their current understanding, which may be considerably shallower than the field's actual state. The tool amplifies what you bring to it. Bring the depth that the giants earned.

---

### Rule 34. Luck plays a role in both success and failure, but luck tends to favor the skilled, the prepared, and the ones who live by Rule 7.

---

There is an honesty in this Rule that distinguishes it from most of the others. Most Rules describe things that are within your control. Rule 34 acknowledges something that is not, and that the culture of meritocracy surrounding technical work tends to minimize or deny. Luck is real. It plays a genuine role in who succeeds and who fails, whose project lands at the right moment and whose lands at the wrong one. Pretending otherwise is not inspiring. It is dishonest, and this collection has no patience for dishonesty.

Seneca observed that luck is what happens when preparation meets opportunity. Opportunity arrives in the technical world in forms that are genuinely unpredictable. The arrival of the opportunity is luck. What you do with it when it arrives is preparation. And the gap between the person who recognizes the opportunity and can act on it and the person who cannot is almost never a gap in luck. It is a gap in readiness.

The reference to Rule 7 connects to luck in a way that is not immediately obvious but becomes clear on reflection. The engineer who does not know the limits of their own knowledge is vulnerable to a specific and particularly costly form of bad luck, the bad luck of being wrong in ways they did not anticipate, of making decisions based on assumptions they did not know they were making. The engineer who practices Rule 7 honestly reduces their exposure to this form of bad luck significantly. They know where their understanding is solid and where it is thin. They compensate for the thin areas with additional research, consultation, and appropriate caution.

Luck is real. Preparation is real. Skill is real. The prepared, skilled engineer who practices Rule 7 faithfully is not immune to bad luck. But they are the most ready for good luck when it arrives, the most resilient when bad luck does, and the most consistently positioned to produce outcomes that reflect their genuine capabilities rather than the variance of circumstances beyond their control. That is not a guarantee. In this profession, nothing is. But it is the best available strategy for a career spent in a field where the unpredictable is not the exception. It is the nature of the work.

---

### Rule 35. In the middle of a crisis, if you don't know where the fire started, you will get burned by it.

---

There is a moment that every engineer who has managed a serious incident knows intimately, the moment when something has gone wrong, the pressure is immediate and intense, the people around you are looking for direction, and the most important question in the room has not yet been answered. Not "how do we fix it?" Not "how long will it take?" The question that must be answered first, before any of the others can be addressed effectively, is the one this Rule is built around: *where did this start?*

The temptation to skip that question, or to answer it too quickly with an assumption rather than a diagnosis, is one of the most powerful and most dangerous forces in crisis management. The engineer who starts making changes looks like they are doing something. The engineer who insists on understanding the problem before touching anything looks, in that moment, like they are holding things up. This appearance is exactly backwards from the reality. Every change made on the basis of an incorrect diagnosis is a change that must be understood, evaluated, and potentially reversed when the real cause is eventually identified. And in the worst cases, where the incorrect action interacts with the actual problem in ways that were not anticipated, the engineer who acted on a wrong assumption has not just failed to fix the problem. They have made it worse.

A fire that is fought at the wrong location does not go out. It spreads, while the firefighters are busy working on a part of the building that was never the source. The resources committed to the wrong location are not available for the right one. The time spent on the wrong approach is time during which the actual fire is growing. The metaphor maps onto technical crises with uncomfortable precision.

Rule 35 is ultimately a Rule about the relationship between understanding and action, about the sequence that separates effective crisis response from the kind that compounds problems while appearing to address them. Action without understanding is noise dressed up as signal. Understanding before action is the discipline that converts urgency into effectiveness. In the middle of a crisis, when everything is on fire and everyone is looking for someone to lead, the most important thing you can do is find out where the fire started, because everything that follows depends on that answer being correct.

---

### Rule 36. Last, because it matters most, never lie.

*Everything else on this list depends on it.*

---

This Rule is last not because it was an afterthought, and not because it is the least important. It is last because it is the foundation, and foundations, by their nature, sit beneath everything built upon them. Every Rule in this collection, from the discipline of the backup to the honesty of the estimate to the transparency of the crisis report, derives its full value from the integrity of the person applying it. Strip that integrity away and what remains is not a collection of professional practices. It is a collection of techniques that can be performed or avoided based on convenience, selectively applied when they serve your interests and quietly set aside when they do not. Rule 36 is what prevents that. It is the commitment that gives every other Rule its teeth.

The instruction is stated with a simplicity that is almost jarring after the depth and nuance of the Rules that preceded it. *Never lie.* Three words. No qualifications, no exceptions, no acknowledgment of the gray areas and competing pressures that the real world produces in abundance. That simplicity is deliberate. The moment you begin qualifying the Rule, never lie except when the truth is inconvenient, never lie except when the stakes are high enough, you no longer have a Rule. You have a preference, and preferences bend under pressure in ways that Rules do not.

But the simplicity of the instruction should not be mistaken for simplicity in its application. The lie of omission is the most common and the most insidious, the status report that accurately describes what went right and quietly omits what went wrong. The lie of framing presents a genuine fact in a context that changes its meaning. The lie of confidence expresses certainty about things that are genuinely uncertain. None of these feel like lying in the moment they are chosen. Rule 36 covers all of them, because the standard it is setting is not technical accuracy. It is the commitment to giving people the information they need to understand reality as it actually is.

Rule 1 without Rule 36 is a backup that exists on paper and may not exist in reality, because nobody wants to admit it has not been tested. Rule 7 without Rule 36 is a performance of knowing your limitations rather than a genuine practice of it. Rule 9 without Rule 36 is an untested backup that is reported as verified. Rule 29 without Rule 36 is an estimate that everyone in the room knows is wrong and nobody will say so. In every case, the Rule without the integrity that Rule 36 demands becomes something less than what it describes, a shell of the practice, maintained in form while its substance is quietly evacuated by the small, daily choices to shade the truth.

Rule 36 is what keeps the shell full. It is the commitment that makes the practices real rather than performed, that makes the disciplines genuine rather than cosmetic, that makes the professional who follows this collection someone whose work can actually be trusted rather than someone who merely knows what trustworthy work looks like.

Without it, none of the rest holds. With it, all of it does.

**Never lie. Everything else follows.**

---

## A Final Note on Honesty

### From the Author, Beyond the Craft, Into Life Itself

---

*Rule 36 closes the professional chapter of this collection. What follows is something different. It is not about systems or code or the disciplines of the digital craftsman. It is about surviving the larger system, the one we are all running on, whether we chose to or not. It is offered not as a Rule but as a testimony. Take it for what it is worth, which in the opinion of the man writing it, is everything.*

---

As a young man I did many new things and experienced life in the most adventurous way I could manage, which is a polite way of saying I made a spectacular number of mistakes and somehow survided. Now, as an old man with a full inventory of experiences, I have had a long time to think about the main reason I survived.

So, to the youngsters, if you survive, it might be because of your honesty.

Maybe it was luck? Sure. Take a little credit for dumb luck. A guardian angel working overtime? Possibly. I wouldn't argue against it. But the one thing I know with absolute certainty, the thing that actually pulled me out of the fire every single time I screwed up big, was brutal, sometimes ugly, never comfortable honesty.

Honesty with other people, and even more important, honesty with myself.

When I was in too deep, lying would have felt easier. A slick story. A half-truth to buy another day. The short-term math on a well-constructed lie can look very attractive when you are standing in the middle of a mess of your own making. But every time I chose the truth instead, even when it made me look like the biggest idiot on earth, even when it cost me money, or pride, or friendships, the truth is what opened the doorway out of the problem. Every single time. Not sometimes. Every time.

People can smell a lie from a mile away. But when you look somebody in the eye and own the whole mess, all of it, without editing, without softening, without the slick story, something shifts. Mercy you did not earn appears. Second chances arrive that you had no business receiving. The truth does not always feel good coming out of your mouth. It often tastes terrible. But it is the only thing that has ever saved my life. Not once. Not twice. Over and over, across six and a half decades of living.

So listen closely.

You are going to mess up. Probably spectacularly. You will take risks that make your future self fall to their knees and thank God you survived them. You will hurt people you love. You will wake up some mornings genuinely unsure how you are still here. When that day comes, and it will come, do not compound the damage with a lie. Do not hide. Do not spin. Do not try to outsmart the truth, because the truth is not something you can outsmart. It is patient in a way that you are not, and it will wait for you no matter how long you run.

Tell it. All of it. Out loud. To the people who need to hear it, and especially to the person in the mirror.

The truth is sometimes painful. But lies are far worse, they will drag you to the bottom every single time, and the bottom gets harder to climb back from the deeper you go. I am living proof that a person can survive damn near anything if they are willing to carry the weight of their own honesty.

One more thing, and it matters. If someone asks you what you did and it is genuinely none of their business, you are allowed to say exactly that, honestly, directly, without apology. You do not owe the world a confession for every chapter of your life. You do not have to be perfect. Nobody else is. You just have to be real. But if your actions caused pain or loss to another person, that is their business, and they deserve the truth from you. Know the difference. Keep it with you.

It will save your life one day.

I promise.

*— Michael Anderson*

---

*This collection began as a list of Rules for engineers and became something larger, a body of work that moves from the discipline of the backup to the philosophy of the craftsman to the wisdom of a life lived honestly and in full. The thirty-six Rules belong to the profession. This final note belongs to everyone.*

*Build well. Estimate honestly. Recover completely. Design first. Never throw away what works. Stand on the shoulders of those who came before. Know what you do not know. And above all else, in your systems, in your work, in your dealings with every person whose life your actions touch, and in the quiet conversation you have with yourself in the mirror every morning —*

**Never lie.**

---

*The Rules of the Digital Craftsman · Michael Anderson of Cloud3000*
