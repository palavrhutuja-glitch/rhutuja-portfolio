import { useState } from "react";
import StudyNextRead from "./StudyNextRead.jsx";

function Shot({ src, alt, zoom = true }) {
  return (
    <figure className={zoom ? "study-shot is-zoom" : "study-shot"}>
      <img src={src} alt={alt} />
    </figure>
  );
}

function FlowCompare({ newSrc, oldSrc, newAlt, oldAlt, zoom = true }) {
  const [flow, setFlow] = useState("new");
  const showingNew = flow === "new";
  const zoomClass = zoom === "narrow" ? "is-narrow" : zoom ? "is-zoom" : "";

  return (
    <figure className={`study-compare ${zoomClass}`}>
      <div className="flow-switch" role="group" aria-label="Version">
        <button
          type="button"
          className={showingNew ? "is-on" : ""}
          aria-pressed={showingNew}
          onClick={() => setFlow("new")}
        >
          New
        </button>
        <button
          type="button"
          className={showingNew ? "" : "is-on"}
          aria-pressed={!showingNew}
          onClick={() => setFlow("old")}
        >
          Old
        </button>
      </div>
      <img src={showingNew ? newSrc : oldSrc} alt={showingNew ? newAlt : oldAlt} />
    </figure>
  );
}

export default function Circolife({ onBack, onOpen }) {
  return (
    <article className="study">
      <div className="study-inner">
        <button className="study-back" type="button" onClick={onBack}>
          <span aria-hidden="true">←</span>
          Back
        </button>

        <header className="study-header">
          <h1>Circolife — From device monitor to operational command center</h1>
        </header>

        <dl className="study-facts">
          <div>
            <dt>Role</dt>
            <dd>UI/UX Designer (solo), working directly with the Chief Development Officer (CDO)</dd>
          </div>
          <div>
            <dt>Platform</dt>
            <dd>Mobile (Android & iOS)</dd>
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
            <dd>Business owners and operators managing multiple ACs across locations</dd>
          </div>
        </dl>

        <Shot src="/images/circolife/cover.png" alt="AC fleet control at scale" zoom={false} />

        <section className="study-block">
          <h2>Overview</h2>
          <p>
            As Circolife expanded from small-business customers to enterprise clients managing 50+ ACs across multiple locations, the existing app experience began to break down. <strong>This redesign created a scalable operational foundation for large device fleets, separate spaces for managing devices and viewing analytics, plus bulk actions that work across dozens of ACs at once.</strong>
          </p>
        </section>

        <FlowCompare
          zoom="narrow"
          newSrc="/images/circolife/overview-new.png?v=2"
          oldSrc="/images/circolife/overview-old.png?v=2"
          newAlt="Home Screen"
          oldAlt="Home Screen"
        />

        <section className="study-block">
          <h2>Understanding the problem space</h2>
          <p>
            I didn't have direct access to users, so I looked at the next best thing: sales call notes and support tickets. Three patterns kept showing up.
          </p>
          <p>
            Enterprise prospects kept asking how to manage devices by building or by floor. The app had no concept of location grouping.
          </p>
          <p>
            Support tickets showed users losing track of which device was in which location, especially businesses with multiple locations.
          </p>
          <p>
            The analytics section existed, but it didn't show anything useful. No bill impact, no CO2 data. Stakeholders wanted something that could show real business value, not just raw numbers.
          </p>
          <p><strong>Sales and support had flagged all three multiple times before the redesign brief existed.</strong></p>
          <p>From here, three operator jobs became clear:</p>
          <ul>
            <li><strong>Monitor operations:</strong> check status fast</li>
            <li><strong>Manage at scale:</strong> organize and control large device fleets</li>
            <li><strong>Analyze performance:</strong> understand usage and business value over time</li>
          </ul>
        </section>

        <section className="study-block">
          <h2>The core structural decision — rethinking the IA</h2>
          <p>
            The biggest decision in this project was the information architecture.
          </p>
          <p>
            The CDO's original structure had three sections: <strong>Home, Analytics and Service</strong>. It looked fine on paper, but it had one gap. There was no dedicated space for device management. So everything operational sat inside Home, and Home ended up doing three jobs at once: monitoring, management and navigation. That works for a small fleet. It breaks down as the fleet grows.
          </p>
          <p><strong>I proposed a four section model instead: Home, Devices, Analytics and Profile.</strong></p>
          <p>
            The main change was pulling device management out into its own section. This gave operators a dedicated space to manage their fleet, one that could scale without piling more weight onto the home screen.
          </p>
        </section>

        <FlowCompare
          newSrc="/images/circolife/ia-new.png"
          oldSrc="/images/circolife/ia-old.png"
          newAlt="Redesigned Four Section Model"
          oldAlt="Proposed Three Section Model"
        />

        <section className="study-block">
          <h2>Design exploration and key decisions</h2>
          <h3>1. How should large device fleets be managed?</h3>
          <p>
            The existing experience placed all devices and controls directly on the Home screen. As enterprise deployments grew, this created an increasingly cluttered and unpredictable interface.
          </p>
          <p>Two directions were explored:</p>
          <ul>
            <li>Expanding Home with filters and collapsible device groups</li>
            <li>Creating a dedicated Devices section entirely separate from Home</li>
          </ul>
          <p>
            The dedicated Devices section was chosen as it created a hard separation between monitoring (Home) and management (Devices). <strong>This made navigation predictable and ensured the product could scale to hundreds of devices without requiring structural redesign later.</strong>
          </p>
          <FlowCompare
            newSrc="/images/circolife/decision-1-new.png?v=3"
            oldSrc="/images/circolife/decision-1-old.png?v=3"
            newAlt="Devices"
            oldAlt="Home Screen"
          />

          <h3>2. How should devices be organised?</h3>
          <p>
            Once Devices had its own space, the question became how to structure the content within it.
          </p>
          <p>Two approaches were explored:</p>
          <ul>
            <li>A flat list with filter chips (by status, location, mode)</li>
            <li>A hierarchy organised around physical locations</li>
          </ul>
          <p>
            Flat lists work well when users know what they're looking for. <strong>Enterprise operators don't, they think in terms of "the second floor of Site B" not "device ID 0047."</strong> Location-based grouping maps directly to how operators mentally model their environment.
          </p>
          <p>
            Devices were organised under location headers, with devices nested within each site. This gave operators instant spatial context and made site-level actions a natural next step.
          </p>
          <Shot src="/images/circolife/decision-2.png?v=3" alt="Devices Screen" />

          <h3>3. How should bulk actions be exposed?</h3>
          <p>
            Managing large fleets needs two different kinds of control. Combining them into one pattern would have mixed up two very different operator intents.
          </p>
          <p>
On Home, a location dropdown lets operators pick one or several sites and apply group actions across all of them at once, like turning on an entire building or switching mode across floors. This is broad, fast, fleet-wide control.
          </p>
          <p>
On Devices, each location header has a menu for location-level settings, like self clean, temperature lock and scheduling. These settings cascade down to every device at that location, no need to touch each one.
          </p>
          <p>
            Keeping these separate was intentional. <strong>Fleet-wide actions belong on Home, where operators are already scanning status. Site-level settings belong on Devices, where operators are already in management mode.</strong> Same bulk idea, two different scopes, two different contexts.
          </p>
          <Shot src="/images/circolife/decision-3-home.png?v=3" alt="Home location selection and Control Hub" />
          <Shot src="/images/circolife/decision-3-devices.png?v=3" alt="Group action on a location" />
        </section>

        <section className="study-block">
          <h2>Primary features</h2>
          <h3>Home - Fleet monitoring and bulk control</h3>
          <p>
            The Home screen gives operators an instant read on fleet health — energy score, savings and CO2 impact visible without navigating anywhere. A location dropdown lets operators filter by one or multiple sites, with the Control Hub updating instantly to reflect that scope. Selecting locations and acting on them is how bulk control works — deliberate, scoped, fast.             Favourites sit below for quick access to frequently used devices.
          </p>
          <Shot src="/images/circolife/feature-home.png" alt="Home screen with the locations sheet" />
        </section>

        <section className="study-block">
          <h3>Devices - Location-based fleet management</h3>
          <p>
            The Devices section is the primary workspace for operators managing large fleets. Devices are grouped under location headers, making it immediately clear which AC belongs to which site.             Individual device controls are accessible without navigating away from the fleet view.
          </p>
        </section>

        <section className="study-block">
          <h3>Analytics - Energy performance dashboard</h3>
          <p>
            The Analytics section surfaces the business value of the system through daily, weekly and monthly energy consumption data, estimated cost savings and location-level usage patterns.
          </p>
          <p>
            This screen was designed with two audiences in mind — the operator who needs to report energy performance internally, and the sales team using the app in enterprise demos. Having a clean, numbers-forward analytics surface directly strengthened the enterprise pitch.
          </p>
          <Shot src="/images/circolife/feature-analytics.png" alt="Analytics overview, energy usage, carbon saved, and energy bill" />
        </section>

        <section className="study-block">
          <h2>Validation approach</h2>
          <p>
            <strong>This project was delivered without formal user research. So decisions had to be grounded in whatever internal signal was already available.</strong>
          </p>
          <p>
            Design decisions came from three sources: sales call patterns that pointed to enterprise blockers, support ticket analysis that revealed recurring device management friction, and competitive analysis of enterprise IoT and facility management products.
          </p>
          <p>
            The four section IA was reviewed and aligned with the CDO before execution. Engineering feasibility for grouping logic, scheduling services and profile switching was confirmed early, through collaboration, not left for a late stage handoff.
          </p>
        </section>

        <section className="study-block">
          <h2>Key learnings</h2>
          <p>
            <strong>Operational efficiency over visual novelty.</strong> In B2B products, bulk controls and predictable navigation matter more than polish. The decisions with the biggest impact here were structural, not visual.
          </p>
          <p>
            <strong>Design for scale, not average cases.</strong> Something that works for five devices can break at fifty. The IA and the bulk interaction model were both designed by asking "does this still work at 200 devices?" first.
          </p>
          <p>
            <strong>Stakeholder insight is a legitimate design input.</strong> With no direct user access, sales and support teams provided high-signal, documented pain points. The key is treating that input critically, identifying the pattern across multiple reports rather than building to the loudest single request.
          </p>
          <p>
            <strong>Pushing back on structure matters.</strong> Moving from three sections to four was the decision that made everything else make sense. Making that case to the CDO early, with a concrete scenario rather than an abstract argument, was the most impactful design contribution on this project.
          </p>
        </section>

        <section className="study-block">
          <h2>In production</h2>
          <p>
            Two months after launch, the app shows strong, steady usage across <strong>4,640 unique users</strong>. Operators now average <strong>4.0 minutes per session</strong> across <strong>5.70 screens</strong>, up from about <strong>3.3 minutes</strong> before the redesign.
          </p>
          <p>
            Screen usage matches the intended architecture. Home, Devices and AC controls are the three most visited screens, in that order, which confirms operators are using the product the way it was designed.
          </p>
          <p>
            The most telling number: <strong>Group AC Power ON/OFF</strong> showed up in <strong>2,328 sessions</strong>, roughly <strong>one in four</strong>. That's a bulk action workflow that didn't exist in the old version. The redesign also created a new operator behaviour, adopted at scale within the first 30 days.
          </p>
          <p>Crash rates stayed negligible throughout the rollout.</p>
          <p>
            One area flagged for the next iteration: <strong>44%</strong> of users who reach the Devices screen don't complete a device search, suggesting device discoverability still needs work at scale.
          </p>
        </section>

        <StudyNextRead currentId="circolife" onOpen={onOpen} />
      </div>
    </article>
  );
}
