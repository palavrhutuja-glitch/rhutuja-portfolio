import StudyNextRead from "./StudyNextRead.jsx";

function Shot({ src, alt }) {
  return (
    <figure className="study-shot">
      <img src={src} alt={alt} />
    </figure>
  );
}

export default function JustGoFix({ onBack, onOpen }) {
  return (
    <article className="study">
      <div className="study-inner">
        <button className="study-back" type="button" onClick={onBack}>
          <span aria-hidden="true">←</span>
          Back
        </button>

        <header className="study-header">
          <h1>Just Go Fix — Designing Trust From Zero</h1>
        </header>

        <dl className="study-facts">
          <div>
            <dt>Role</dt>
            <dd>Product Designer (solo)</dd>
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
            <dd>
              First-time app users in tier-3 Bihar cities booking home appliance repairs, most without prior experience with on-demand service apps
            </dd>
          </div>
        </dl>

        <Shot src="/images/justgofix/cover.png?v=2" alt="On-demand home repair, 0 to 1" />

        <section className="study-block">
          <h2>Introduction</h2>
          <p>
            The brief was to build Just Go Fix, an on-demand home services app like Urban Company or Snabbit, but <strong>built to go further and faster, reaching beyond city centers with a 30-minute service promise.</strong> That meant making a new brand feel trustworthy.
          </p>
          <p>
            There was no research phase for this one. No interviews, no existing data, just a business goal and a couple of reference apps. My job was <strong>turning that into something that actually works when you're asking someone to let a stranger into their home, from an app they've never used before.</strong>
          </p>
          <p>
            So this case study is about the calls I had to make and defend without any research to back me up.
          </p>
          <Shot
            src="/images/justgofix/home.png"
            alt="Home personalized by city, and categories structured by task"
          />
        </section>

        <section className="study-block">
          <h2>The Constraints</h2>
          <p>
            No trust built up yet. No reviews, no word of mouth. Every first booking was someone's first experience with the brand.
          </p>
          <p>
            The catalog needed room to keep growing. It launched with a solid range of services already, but more were going to be added over time, so the structure had to hold up beyond just what existed at launch.
          </p>
          <p>
            Infrastructure wasn't guaranteed. GPS and network reliability in tier-3 areas isn't as consistent as it is in metros, so I had to design around that instead of assuming it away.
          </p>
        </section>

        <section className="study-block">
          <h2>Key Decisions</h2>
          <h3>1. Categories by appliance, or by task?</h3>
          <p>
            The client wanted appliance-based categories: AC, fridge, washing machine. I pushed back and suggested task-based instead: Repair, Installation, Cleaning.
          </p>
          <p>
            Appliance categories don't scale well. Every time a new appliance gets added, it needs its own category, and the list just keeps growing. Task-based holds up better since new appliances just sit inside Repair or Installation without needing a new top-level entry. It also matched how people actually think when something breaks. <strong>Nobody thinks "my Samsung fridge," they think "I need this fixed."</strong>
          </p>
          <Shot
            src="/images/justgofix/categories.png"
            alt="Task-based categories, with appliances nested under Repair and Cleaning"
          />

          <h3>2. Pay upfront, or pay after the service?</h3>
          <p>
            Asking someone to pay a brand-new, unknown app before a stranger even shows up at their door felt like a big ask. I kept online payment as an option for people who don't mind prepaying, but made pay-after-service option as well, as it takes away the biggest reason someone would drop off before booking.
          </p>
          <p><strong>It's less of a payments decision and more of a trust decision.</strong></p>
          <Shot
            src="/images/justgofix/payment.png"
            alt="Pay online, or pay with cash after the service"
          />

          <h3>3. What if location auto-detect just doesn't work?</h3>
          <p>
            GPS and connectivity can't really be relied on in tier-3 areas, so I couldn't only design for auto-detect and stop. <strong>"Enter Manually" needed to be a proper option</strong>, since it is what keeps people from getting stuck before they've even reached the home screen.
          </p>
          <Shot
            src="/images/justgofix/location.png"
            alt="Auto-detect location, with search and manual address entry"
          />

          <h3>4. Being upfront about a single-city launch</h3>
          <p>
            The app was going to be only live in a handful of cities in Bihar at launch with a plan to expand, so I had to figure out what happens for everyone else opening it. <strong>So instead of showing something broken or blank, the home screen says: "Arriving soon to your city."</strong>
          </p>
          <Shot
            src="/images/justgofix/city.png"
            alt="Arriving soon to your city, for locations outside the launch cities"
          />
        </section>

        <section className="study-block">
          <h2>The Flow</h2>
          <p><strong>Sign Up</strong> → OTP or Google, then a quick profile step.</p>
          <p><strong>Location</strong> → Auto-detect first, manual entry always there as a fallback.</p>
          <p><strong>Home</strong> → Personalized to the user's city, changes completely if they're outside the service area.</p>
          <p><strong>Categories</strong> → Organized by task, so it holds up as the catalog grows.</p>
          <p>
            <strong>Service Detail</strong> → Process breakdown, rate card, FAQs, reviews basically everything a first-time, slightly skeptical user needs before they'll trust the booking.
          </p>
          <p><strong>Cart & Booking</strong> → Quick service (the 30-minute promise) or scheduled, pay online or pay later up to the user.</p>
          <p><strong>Live Tracking</strong> → Technician on the way, with ETA.</p>
          <Shot src="/images/justgofix/flow.png" alt="The booking flow, from home to live tracking" />
        </section>

        <section className="study-block">
          <h2>Constraints and Honest Reflection</h2>
          <p>
            I didn't have user research, testing, or access to actual users in Bihar while I was designing this. Every decision above came from reasoning through the constraints, not from watching real people use it.
          </p>
          <p>
            If I could do it differently, I'd want to test task-based vs. appliance-based categories with actual first-time users. <strong>It would have been useful to see the reasoning play out in practice, not just hold up on paper.</strong>
          </p>
        </section>

        <section className="study-block">
          <h2>What I Took Away</h2>
          <p>
            <strong>A brief is a starting point.</strong> Understanding why the client wanted appliance-based categories in the first place let me suggest something that served the same goal better.
          </p>
          <p>
            <strong>Trust has to be designed for.</strong> Something that's just nice-to-have flexibility in an established app, like letting people pay after the service, ends up deciding whether someone books at all here.
          </p>
          <p>
            <strong>You can still be user-centered without research to prove it.</strong> I reasoned my way to these decisions instead of testing my way there. Not ideal, but it's still designing with the user in mind, just with less certainty than I'd like.
          </p>
        </section>

        <StudyNextRead currentId="justgofix" onOpen={onOpen} />
      </div>
    </article>
  );
}
