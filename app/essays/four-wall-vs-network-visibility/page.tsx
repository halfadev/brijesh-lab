import type { Metadata } from "next";
import { ArticleBody, ArticleHeader, ArticleReadingLayout } from "@/components/ui/ArticlePrimitives";
import { PageContainer } from "@/components/ui/LayoutPrimitives";
import { FourWallsNetworkVisual } from "@/components/FourWallVisibilityVisuals";
import { HardLink } from "@/components/HardLink";
import { pageMetadata } from "@/lib/metadata";
import { author } from "@/lib/site-config";

const contents = [
  { id: "where-does-your-view-stop", label: "Inside the wall and beyond" },
  { id: "everything-looks-fine-until-the-update-arrives", label: "A delayed batch" },
  { id: "which-part-of-the-process-are-you-trying-to-see", label: "Three separate flows" },
  { id: "five-ways-that-view-can-develop", label: "A five-stage working model" },
  { id: "why-it-gets-harder-across-companies", label: "Where coordination breaks" },
  { id: "a-few-questions-for-the-next-dashboard-demo", label: "Dashboard review questions" },
  { id: "related-reading", label: "Related reading" },
  { id: "sources-and-references", label: "Sources and references" },
];

export const metadata: Metadata = pageMetadata({
  title: "Four-Wall Visibility vs Network Visibility",
  description:
    "Seeing your own ERP, factory, warehouse, and inventory clearly is not the same as seeing the outsourced network that actually executes the work.",
  path: "/essays/four-wall-vs-network-visibility",
});

export default function FourWallVisibilityPage() {
  return (
    <main className="publication-entry medicine-explainer visibility-explainer">
      <PageContainer width="wide">
        <HardLink className="explainer-back" href="/essays">
          ← All essays
        </HardLink>

        <ArticleHeader
          eyebrow="Explainer · Supply networks"
          title="Four-wall visibility vs network visibility"
          dek="Seeing your own ERP, factory, warehouse, and inventory clearly is not the same as seeing the outsourced network that actually executes the work."
          meta={<><span>{author}</span><span>11 minute read</span><span>An operating model for external manufacturing and supply networks</span></>}
          visual={<FourWallsNetworkVisual />}
        />

        <ArticleReadingLayout contents={contents}>
          <ArticleBody>
            <p>{"Your ERP can be up to date and your supply chain can still surprise you."}</p>
            <p>{"Inside the company, everything looks fine. Orders are recorded, inventory is visible, and the production plan has a completion date. Then you find out that a contract manufacturer moved your batch to a later slot last week."}</p>
            <p>{"The revised date never made it into your planning system. The warehouse is still expecting the delivery on the original date."}</p>
            <p>{"This is where “visibility” needs a little more explanation. Being able to see your own operation is useful. Knowing what’s happening across the companies you depend on is a different job."}</p>
            <h2 id="where-does-your-view-stop">Where does your view stop?</h2>
            <p>{"Four-wall visibility is the view inside the operations and systems you control. Depending on the company, that could include orders, production, inventory, quality records, warehouse activity, transport bookings, and finance."}</p>
            <p>{"You can connect those systems closely and keep them current. Once the work crosses into another company, though, you depend on information coming back from that company."}</p>
            <p>{"The contract manufacturer has its production schedule. The packaging partner has another. The third-party logistics provider, or 3PL, knows what’s in its warehouse. Suppliers know their own capacity, and carriers know what’s happening in transit."}</p>
            <p>{"Network visibility means being able to bring the relevant parts of those views together. You don’t need to see everything a partner does. You need enough reliable information to run the process you share."}</p>
            <h2 id="the-work-still-needs-doing">The work still needs doing.</h2>
            <p>{"A pharmaceutical company can own a product and its commercial relationships while relying on partners to manufacture, package, test, store, and move it. The exact responsibilities depend on the arrangement; outsourcing also needs clear agreements about who does what."}</p>
            <p>{"You may no longer need to operate every plant or warehouse yourself. You still need to know whether the plan is going to work."}</p>
            <p>{"Has the contract manufacturer understood the forecast? Is capacity available? Will the materials arrive before the production slot? Has the batch started? Are the required quality documents ready? Did the 3PL receive what the manufacturer says it shipped?"}</p>
            <p>{"Those questions don’t go away when someone else does the physical work. Answering them now involves people and systems outside your company."}</p>
            <p>{"Within your own organization, you can often connect systems or ask another department. With a partner, you also have to agree what information they’ll share, how they’ll send it, and when you can expect it."}</p>
            <p>{"Owning fewer assets can be a sensible choice. It still takes work to keep the partners in step."}</p>
            <section className="investigation-section scenario-section" aria-labelledby="everything-looks-fine-until-the-update-arrives">
              <p className="investigation-label">Hypothetical scenario</p>
              <h2 id="everything-looks-fine-until-the-update-arrives">Everything looks fine, until the update arrives</h2>
              <p>{"Consider a hypothetical manufacturer that has placed an order with a contract manufacturer."}</p>
              <ol className="scenario-timeline" role="list">
                <li><span>ERP and planning</span><p>The order is open in the ERP. The expected completion date is still in the planning system. Nobody has raised an exception.</p></li>
                <li><span>Contract manufacturer</span><p>Meanwhile, a supplier is late with a component. The contract manufacturer moves the batch to a later production slot and updates its own spreadsheet. Testing and quality documentation will follow later too. The brand owner’s planning team and the 3PL are still working from the old dates.</p></li>
                <li><span>Response window</span><p>By the time the ERP is updated, there may be very little time left to respond. The missing piece was an earlier update from outside the company.</p></li>
              </ol>
              <p>{"Each system may be doing exactly what it was set up to do. The problem is that the people depending on the same batch are working from different versions of the plan."}</p>
            </section>
            <h2 id="which-part-of-the-process-are-you-trying-to-see">Which part of the process are you trying to see?</h2>
            <p>{"I find it helpful to separate three flows."}</p>
            <dl className="flow-reference">
              <div><dt>Physical flow</dt><dd>The product or material itself. Has it been made, packed, released, shipped, received, quarantined, or delivered?</dd></div>
              <div><dt>Information flow</dt><dd>What people and systems report about it. What was ordered, acknowledged, completed, or changed?</dd></div>
              <div><dt>Financial flow</dt><dd>Invoices, accruals, credits, payments, and disputes.</dd></div>
            </dl>
            <p>{"These don’t always move together. Product can arrive before the data describing it. An invoice can arrive while the receiving team is still sorting out a discrepancy. A shipment status may be current while a required document is still missing."}</p>
            <p>{"So when someone asks for “better visibility,” I’d ask what they’re trying to do. Do they need to plan replenishment, prepare for receiving, investigate a delay, or reconcile an invoice? Each needs a slightly different view, at a different time."}</p>
            <h2 id="five-ways-that-view-can-develop">Five ways that view can develop</h2>
            <p>{"Here’s a way to think about the progression. This is a working model for discussion, rather than a formal maturity standard."}</p>
            <ol className="working-progression">
              <li><h3>Inside your own operation</h3><p>{"You can see your orders, inventory, milestones, and transactions. You control the systems and decide who can access them. This is the starting point."}</p></li>
              <li><h3>Updates from individual partners</h3><p>{"A supplier acknowledges an order. A contract manufacturer sends a milestone update. A carrier reports a transport event. A 3PL sends an inventory feed. Each helps, but you may still have to piece the story together yourself."}</p></li>
              <li><h3>A view of the shared process</h3><p>{"You can connect the forecast, manufacturing commitment, batch milestones, quality release, shipment, and warehouse receipt. To do that, the systems need to recognize when different records refer to the same product, batch, order, or delivery."}</p></li>
              <li><h3>Enough context to understand the impact</h3><p>{"A late batch tells you there’s a delay. Connecting it to inventory and demand helps you work out what that delay means. Which orders are exposed? Which markets could be affected? Is there enough stock to cover the gap?"}</p></li>
              <li><h3>A clear next step</h3><p>{"The update reaches someone who can act. An exception gets an owner. A partner is asked for missing information. A planner reviews an assumption. A decision that needs approval goes to the right person."}</p></li>
            </ol>
            <p>{"At each stage, the test is whether the added information helps someone understand or do something they couldn’t do before."}</p>
            <aside className="margin-note"><span className="investigation-label">Progression</span><p>More data is not automatically more visibility. Each level adds identity, context, participation, governance, and workflow.</p></aside>
            <h2 id="why-it-gets-harder-across-companies">Why it gets harder across companies</h2>
            <h3>You don’t control every source</h3>
            <p>{"Partners have their own systems, priorities, access rules, and implementation schedules. Getting a useful feed means finding an arrangement that works for both sides."}</p>
            <h3>The same word can mean different things</h3>
            <p>{"One partner says a batch is “complete” when it leaves the production line. Another means testing has finished. A third means quality has released it."}</p>
            <aside className="margin-note"><span className="investigation-label">Meaning</span><p>Everyone can use the same field name and still be talking about different milestones.</p></aside>
            <h3>Records need a reliable connection</h3>
            <p>{"Your purchase order number may be different from the partner’s manufacturing order number. Product and location identifiers may differ too. You need a dependable way to link them, or someone ends up doing it by hand every time."}</p>
            <h3>Timing matters</h3>
            <p>{"If a planner needed the information on Monday, getting it on Thursday may explain what went wrong without giving them a chance to change the outcome."}</p>
            <aside className="margin-note"><span className="investigation-label">Timeliness</span><p>An accurate update can still arrive too late.</p></aside>
            <h3>Access needs to be deliberate</h3>
            <p>{"Partners shouldn’t have to expose everything to participate. Agree which information each company and role needs, and keep access within those boundaries."}</p>
            <h2 id="what-standards-can-help-with">What standards can help with</h2>
            <p>{"Standards give partners a more consistent way to exchange information."}</p>
            <p>{"GS1’s EPCIS standard, for example, provides a structure for sharing events about what happened to products, when and where it happened, and the business context around it. That gives teams a useful starting point for connecting systems."}</p>
            <p>{"There are still practical choices to make. Which partners will send updates? Which events do you need? How quickly should they arrive? How will identifiers be matched? Who follows up when something is missing or two records disagree?"}</p>
            <p>{"A standard helps with the shared language. The companies involved still have to agree how they’ll work together."}</p>
            <section className="practical-questions" aria-labelledby="a-few-questions-for-the-next-dashboard-demo">
              <h2 id="a-few-questions-for-the-next-dashboard-demo">A few questions for the next dashboard demo</h2>
              <p>{"When someone says they offer “end-to-end visibility,” ask them to walk through a real process."}</p>
              <dl className="demo-questions">
                <div><dt>Where does the view stop?</dt><dd>Which partners and process steps are included? Which important ones are missing?</dd></div>
                <div><dt>Where did that status come from?</dt><dd>Did the partner report it directly, or was it inferred from another signal? Both may have a use, but people should be able to tell the difference.</dd></div>
                <div><dt>How old is the update?</dt><dd>Is it live, daily, weekly, or manually maintained? Is that frequent enough for the decision?</dd></div>
                <div><dt>How are the records connected?</dt><dd>Can you follow a product, batch, order, shipment, and location across the systems involved?</dd></div>
                <div><dt>What happens when the records disagree?</dt><dd>Can someone see the underlying information and investigate, or do they just get two conflicting fields?</dd></div>
                <div><dt>Who does something about it?</dt><dd>Once a delay is visible, who owns the next action? Can they start that work from the view they’re using?</dd></div>
              </dl>
              <p>{"A dashboard demo becomes much more useful when you follow one awkward case through to the end."}</p>
            </section>
            <h2 id="where-ai-could-help">Where AI could help</h2>
            <p>{"There are useful jobs for AI in this process, provided the underlying information is there."}</p>
            <p>{"An agent could look for stale partner updates, compare demand with manufacturing commitments, or gather the records behind an exception. It could help explain which orders might be affected by a delay and prepare a request for missing information."}</p>
            <p>{"It could also suggest an escalation or planning action, with the relevant evidence attached and an approval step where needed."}</p>
            <p>{"The limits matter just as much. If the contract manufacturer never reports a milestone, the agent needs to show that the update is missing. If it can’t reliably connect two product identifiers, it should flag the uncertainty. Access rules still apply."}</p>
            <p>{"I’d judge the agent by how well it helps someone investigate and follow through. Can the user check its answer? Can they see what’s missing? Is it clear who decides what happens next?"}</p>
            <h2 id="outsourcing-needs-an-information-plan-too">Outsourcing needs an information plan too</h2>
            <p>{"Choosing who manufactures or stores a product is one set of decisions. Agreeing how you’ll keep track of that work is another."}</p>
            <p>{"A company working through partners needs information from systems it doesn’t own and people it can’t manage as internal departments. That has to be part of the operating plan."}</p>
            <p>{"Alongside “Who should do this work?”, ask: “What will we need to know, when will we need to know it, and who will send the update?”"}</p>
            <p>{"Work through those questions early and it becomes easier to spot where the plan depends on an email, a spreadsheet, or a phone call that nobody has agreed to own."}</p>
            <h2 id="try-it-with-one-process">Try it with one process</h2>
            <p>{"Draw the steps needed to get a product from production to the next customer. Mark which steps happen inside your company and which happen elsewhere."}</p>
            <p>{"Then pick one delay and follow it through:"}</p>
            <ul className="question-list">
              <li>{"Which partner would know first?"}</li>
              <li>{"How would your team find out?"}</li>
              <li>{"Which product, batch, order, and shipment references would connect the updates?"}</li>
              <li>{"What changes in the physical, information, and financial flows?"}</li>
              <li>{"Who needs to respond, and how much time would they have?"}</li>
            </ul>
            <p>{"You can also ask which updates need direct evidence, where an estimate would be useful, and where AI could help with the follow-up."}</p>
            <p>{"The accompanying learning pack includes the explainer, the five-level model, a hypothetical delay scenario, a diagnostic, questions, and source notes. Use it on its own or in a research workspace such as NotebookLM."}</p>
            <p><a className="article-download" href="/downloads/four-wall-vs-network-visibility-learning-pack.zip" download>Download the learning pack <span>ZIP</span></a></p>
            <h2 id="what-id-take-into-the-next-review">What I’d take into the next review</h2>
            <p>{"Start with one process that depends on a partner, and check where your view stops."}</p>
            <p>{"Make sure people agree what the milestones mean, how the records connect, and when updates are needed."}</p>
            <aside className="margin-note"><span className="investigation-label">Ownership</span><p>Give exceptions an owner.</p></aside>
            <p>{"Then look at what a dashboard or an AI tool would help the team do with that information. That’s a more useful conversation than asking how much of the supply chain fits on one screen."}</p>
            <section className="related-reading" aria-labelledby="related-reading">
              <h2 id="related-reading">Related reading</h2>
              <p><a href="/essays/one-medicine-five-systems">One medicine, five systems of record</a> looks at a related problem: why several systems can each hold a correct part of the story, while someone still has to bring those parts together.</p>
            </section>
            <section className="ui-sources" aria-labelledby="sources-and-references">
              <h2 id="sources-and-references">Sources and references</h2>
              <ul>
                <li><a href="https://www.fda.gov/regulatory-information/search-fda-guidance-documents/contract-manufacturing-arrangements-drugs-quality-agreements-guidance-industry">U.S. Food and Drug Administration, Contract Manufacturing Arrangements for Drugs: Quality Agreements Guidance for Industry (2016).</a></li>
                <li><a href="https://www.gs1.org/standards/epcis">GS1, EPCIS &amp; CBV.</a></li>
                <li><a href="https://ref.gs1.org/guidelines/epcis-cbv/2.0.0/">GS1, EPCIS and CBV Implementation Guideline.</a></li>
                <li><a href="https://www.gs1.org/standards/gs1-global-traceability-standard/current-standard">GS1, Global Traceability Standard.</a></li>
              </ul>
            </section>
          </ArticleBody>
        </ArticleReadingLayout>
      </PageContainer>
    </main>
  );
}
