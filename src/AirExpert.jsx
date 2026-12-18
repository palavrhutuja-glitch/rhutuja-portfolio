import StudyNextRead from "./StudyNextRead.jsx";

function Shot({ src, alt }) {
  return (
    <figure className="study-shot">
      <img src={src} alt={alt} />
    </figure>
  );
}

export default function AirExpert({ onBack, onOpen }) {
  return (
    <article className="study">
      <div className="study-inner">
        <button className="study-back" type="button" onClick={onBack}>
          <span aria-hidden="true">←</span>
          Back
        </button>

        <header className="study-header">
          <h1>AirExpert — The Form Was the Flaw</h1>
        </header>

        <dl className="study-facts">
          <div>
            <dt>Role</dt>
            <dd>UI/UX Designer working directly with CTO, 2 operations managers, and 1 developer</dd>
          </div>
          <div>
            <dt>Platform</dt>
            <dd>Mobile (Android)</dd>
          </div>
          <div>
            <dt>Responsibilities</dt>
            <dd>
              Discovery, information architecture, UX flows, interaction design, UI design, and developer handoff
            </dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>Live</dd>
          </div>
          <div>
            <dt>Primary Users</dt>
            <dd>Field technicians performing AC installation, servicing, and repair across multiple customer sites</dd>
          </div>
        </dl>

        <Shot src="/images/airexpert/cover.png?v=3" alt="Field tech workflow redesigned" />

        <section className="study-block">
          <h2>Introduction</h2>
          <p>
            When I was brought into this project, the operations manager opened up a month's submitted Google Forms and walked me through what they were actually receiving — serial number fields left blank, site names entered incorrectly, photos uploaded from the wrong location entirely, and in several cases, no submission at all.
          </p>
          <p>
            The company had been scaling its AC servicing operations rapidly and the cracks were showing. Technicians were navigating to sites under construction with no visual reference, servicing units that never made it into the asset database, and submitting records that the operations team had to manually chase and correct after every shift.
          </p>
          <p>
            This project was about designing a mobile app flow that would bring structure and accountability to every technician visit — a guided, gated experience that made doing the job correctly the easiest option, not the hardest.
          </p>
          <Shot
            src="/images/airexpert/introduction.jpg"
            alt="A technician stuck in a spreadsheet report, beside the same work done on the phone in the field"
          />
        </section>

        <section className="study-block">
          <h2>The Problems</h2>
          <p>Three failure patterns came up repeatedly in working sessions with the ops team.</p>
          <p>
            <strong>Data had no floor.</strong> ~60% of submissions needed manual follow-up. Technicians could type wrong information or nothing at all and the form would accept it.
          </p>
          <p>
            <strong>First-time technicians couldn't find sites.</strong> Many new locations were under construction with no clear signage. Several technicians had shown up at the wrong site entirely.
          </p>
          <p>
            <strong>The asset database was unreliable.</strong> Without serial number logging at point of service, AC units were being serviced with no record of which physical machine was touched. Service history, warranties, repeat issues — all untraceable.
          </p>
          <Shot
            src="/images/airexpert/persona.png"
            alt="User persona for Rajan Kadam, an AC service and repair technician in Mumbai"
          />
        </section>

        <section className="study-block">
          <h2>How I Approached It</h2>
          <p>
            With no prior design infrastructure in place and a tight delivery window, I structured the process around three phases.
          </p>
          <p>
            <strong>Phase 1: Understand</strong> — I spent the first week in close conversation with the operations team, where I asked them to walk me through a typical technician's day end-to-end. I also asked them to show me the worst form submissions they'd received and explain exactly what went wrong and why. This gave me ground-truth problems rather than assumed ones.
          </p>
          <p>
            <strong>Phase 2: Structure</strong> — Before designing any screens, I mapped the complete task journey from receiving a task assignment to submitting the completed record. This revealed exactly where the Google Forms process had no guardrails and where data was being lost.
          </p>
          <p>
            <strong>Phase 3: Design and validate</strong> — I designed in low-fidelity first, walking each flow through with the operations managers before moving to high-fidelity. Key decisions were reviewed against the question: would a technician standing outside in the sun be able to do this in under 10 seconds?
          </p>
        </section>

        <section className="study-block">
          <h2>Key Decisions</h2>

          <h3>1. Forms with validation vs. a fully gated sequential flow</h3>
          <p>
            The obvious fix was mandatory fields and inline validation. Mandatory fields prevent empty submissions but they don't prevent wrong ones. A technician can type any number into a serial number field and a form will accept it.
          </p>
          <p>
            I rebuilt the entire experience as a sequential gated flow — one screen, one purpose, one action required before the next step unlocks. The sequence became the validation.
          </p>

          <h3>2. One static Customer Info screen vs. a screen that adapts to visit history</h3>
          <p>
            On a first visit a technician has nothing. Just a text address, possibly for a site still under construction.
          </p>
          <p>
            On a repeat visit, everything already exists: a confirmed GPS pin, photos of the building, the street, the entrance. Showing the same screen either way meant throwing away information that could prevent the wrong-site problem entirely.
          </p>
          <p>
            So I made the screen context-aware. First visit: address only. Repeat visit: a confirmed GPS pin with a one-tap “Open in Maps” button, plus photos and directions, so the technician can confirm they're at the right place before even stepping out of the vehicle.
          </p>
          <p>
            This also gave the first-visit photo requirement a clearer purpose. The first-visit photos become the reference every future technician gets.
          </p>
          <Shot
            src="/images/airexpert/first-repeat.png"
            alt="First visit shows only the address. Repeat visit adds site photos, instructions, and Open in Maps"
          />

          <h3>3. Barcode scan as a gate</h3>
          <p>
            Early on the ops manager said something I kept coming back to: “If there's any way to skip the serial number step, they will skip it.”
          </p>
          <p>
            A mandatory text field still accepts any input. A technician who wants to move quickly types something approximate and moves on.
          </p>
          <p>
            So I made the barcode scan the gate. It triggers when a technician taps Start on a specific unit once the task begins — each AC is listed individually, and tapping Start on a unit triggers the scan. That unit's service flow stays locked until the barcode is scanned and matched.
          </p>
          <p>
            There's a manual entry option, but only as a fallback for when scanning fails. It's intentionally secondary; scanning the actual unit is the easiest path, while edge cases still have a way forward. Either way, the technician can't proceed without verifying the unit.
          </p>
          <Shot
            src="/images/airexpert/barcode.png"
            alt="Barcode gate: start a unit, scan, verify the serial number, then proceed to photos"
          />

          <h3>4. One architecture for two visit types</h3>
          <p>
            Midway through mapping the journey, I realised the app was actually serving two different visit types. Routine service, which is scheduled and predictable. And breakdown calls, which are reactive, with the fault unknown until the technician is on site.
          </p>
          <p>
            Instead of building two separate flows, and two mental models for technicians who handle both, I built one shared architecture that branches only where the journeys actually differ. The app reads the task type and adjusts. The technician never has to configure anything.
          </p>
          <Shot
            src="/images/airexpert/architecture.png"
            alt="One shared task flow that branches into routine service and breakdown calls"
          />
        </section>

        <section className="study-block">
          <h2>The Flow</h2>
          <p><strong>Task List</strong> → Assigned jobs for the day. Task type visible on each card — this is what determines which flow variant runs.</p>
          <p>
            <strong>Customer Info</strong> → Adapts to visit history as described above. Breakdown calls always show full location context.
          </p>
          <p><strong>Start Task</strong> → Single large button. Creates timestamp. One tap, no ambiguity.</p>
          <p><strong>Punch Location</strong> → GPS capture with map confirmation. Cannot be skipped.</p>
          <p>
            <strong>Site Photos</strong> → Routine service, first visit only. Three labelled slots — building, street, entrance. Auto-completes when all three are captured.
          </p>
          <p>
            <strong>AC Unit List</strong> → All units assigned for the visit — name, room or area, task type. Tapping a unit starts that unit's service flow.
          </p>
          <p><strong>Barcode Scan</strong> → Fills the screen. Nothing else available until scan succeeds. Both flow types, every unit.</p>
          <p><strong>Before Photos</strong> → Current unit state, timestamped, before work begins.</p>
          <p>
            <strong>Service Data Entry</strong> → Routine: issue field conditional. Breakdown: issue field mandatory, parts used step added.
          </p>
          <p><strong>After Photos</strong> → Post-service state before unit can be marked complete.</p>
          <p><strong>Submit</strong> → Full visit summary. One tap sends the complete validated record.</p>
        </section>

        <section className="study-block">
          <h2>Outcome</h2>
          <p>
            The app shipped and has been in active use by the field team since handoff. The operations manager confirmed that critical data (serial numbers, site photos, location records, service details) was now coming in correctly. Manual follow-up dropped from roughly 60% of submissions to 15 to 20%, according to the operations manager.
          </p>
          <p>
            Technicians took some time to adjust to the structured flow at first. Any process change does. But the ops team said they now move through it without friction.
          </p>
          <p>
            The same ops manager who opened a month of broken form submissions on day one was the one who signed off on the handoff.
          </p>
        </section>

        <section className="study-block">
          <h2>Constraints and Honest Reflection</h2>
          <p>
            No formal field research. No direct access to technicians. Design decisions came from ops working sessions, reviewing real submission data, and role-playing the form process myself on a real address to feel where the friction was.
          </p>
          <p>
            What I'd do differently: spend half a day watching one technician work before touching Figma. I designed the photo capture for one-handed use with large tap targets, but I've never seen someone actually use it on a job site.
          </p>
        </section>

        <section className="study-block">
          <h2>What I Took Away</h2>
          <p>
            <strong>The sequence is the validation.</strong> I started with optional steps to handle edge cases. The ops manager told me technicians would treat optional as skippable, every time. That's when I realized the order of steps is a design decision.
          </p>
          <p>
            <strong>Context beats simplicity for field users.</strong> The instinct with field users is to strip everything back. But the right information at the right moment reduces friction more than removing information does. A technician who confirms their location visually before leaving the vehicle saves time.
          </p>
          <p>
            <strong>One adaptive architecture beats two parallel flows.</strong> Keeping routine service and breakdown calls inside one shared structure meant technicians always work within a familiar mental model, no matter the visit type, and meant one system to build, maintain and iterate on.
          </p>
        </section>

        <StudyNextRead currentId="airexpert" onOpen={onOpen} />
      </div>
    </article>
  );
}