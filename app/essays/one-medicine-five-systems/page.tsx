import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import { ArticleBody, ArticleHeader, ArticleReadingLayout } from "@/components/ui/ArticlePrimitives";
import { PageContainer } from "@/components/ui/LayoutPrimitives";
import { HardLink } from "@/components/HardLink";
import { pageMetadata } from "@/lib/metadata";
import { author } from "@/lib/site-config";

const systems = [
  ["ERP / commercial", "Orders, terms, invoices, credits"],
  ["Warehouse / inventory", "Location, quantity, status, availability"],
  ["Serialization / traceability", "Identity and serialized event evidence"],
  ["Trading partner / distributor", "Its side of shipments, receipts, and invoices"],
  ["Pharmacy / clinical", "Dispensing, administration, and patient-care context"],
] as const;

const contents = [
  { id: "what-are-you-trying-to-find-out", label: "The five records" },
  { id: "which-system-should-you-trust", label: "Which record to trust" },
  { id: "the-awkward-part-is-connecting-the-records", label: "Connecting identifiers" },
  { id: "try-following-a-recall-across-the-systems", label: "A recall scenario" },
  { id: "where-a-system-of-answer-could-help", label: "A system of answer" },
  { id: "try-the-model-with-a-question-from-your-own-work", label: "Practical questions" },
  { id: "related-reading", label: "Related reading" },
  { id: "sources-and-references", label: "Sources and references" },
];

const recordIds = ["commercial", "warehouse", "traceability", "trading-partner", "pharmacy-and-clinical"] as const;

function MedicineSystemMap() {
  return (
    <figure className="investigation-figure medicine-map">
      <a className="medicine-map-sheet" href="/images/one-medicine-five-systems.png" target="_blank" rel="noreferrer" aria-label="Open the full-size five systems map">
        <Image
          src="/images/one-medicine-five-systems.png"
          alt="One serialized medicine carton connected to commercial, warehouse, traceability, trading partner and patient-care records."
          width={1672}
          height={941}
          priority
          sizes="(max-width: 780px) calc(100vw - 32px), (max-width: 1280px) 46vw, 572px"
        />
        {systems.map(([system], index) => <span className={`medicine-map-marker marker-${index + 1}`} key={system} aria-hidden="true">{index + 1}</span>)}
      </a>
      <figcaption><span className="investigation-label">Figure 01 · System map</span><p>The identifiers that connect the records are unevenly distributed—and no single system contains every fact.</p></figcaption>
    </figure>
  );
}

function RecordSection({ index, title, children }: { index: number; title: string; children: ReactNode }) {
  const id = `record-${recordIds[index]}`;

  return (
    <section className="investigation-section record-section" aria-labelledby={id}>
      <p className="investigation-label">{String(index + 1).padStart(2, "0")} / {systems[index][0]}</p>
      <h2 id={id}>{title}</h2>
      {children}
    </section>
  );
}

function RecordEvidence({ establishes, elsewhere }: { establishes: ReactNode; elsewhere: ReactNode }) {
  return (
    <dl className="record-comparison">
      <div><dt>What this record establishes</dt><dd>{establishes}</dd></div>
      <div><dt>What may need another source</dt><dd>{elsewhere}</dd></div>
    </dl>
  );
}

export const metadata: Metadata = pageMetadata({
  title: "One Medicine, Five Systems of Record",
  description:
    "Why a single serialized medicine can have several correct but incomplete digital records—and how to assemble them into a trustworthy answer.",
  path: "/essays/one-medicine-five-systems",
});

export default function OneMedicineFiveSystemsPage() {
  return (
    <main className="publication-entry medicine-explainer">
      <PageContainer width="wide">
        <HardLink className="explainer-back" href="/essays">
          ← All essays
        </HardLink>

        <ArticleHeader
          eyebrow="Explainer · Enterprise systems"
          title="One medicine, five systems of record"
          dek="A single carton can be one physical object and several correct-but-incomplete digital records. The useful answer depends on how those records are assembled."
          meta={<><span>{author}</span><span>A systems model for pharmaceutical operations</span></>}
          visual={<MedicineSystemMap />}
        />

        <ArticleReadingLayout contents={contents}>
          <ArticleBody>
            <p>{"Imagine following one carton of medicine from a manufacturer, through a distributor, to a hospital pharmacy."}</p>
            <p>{"You might expect its digital record to follow the same path. In practice, you could end up looking in several places."}</p>
            <p>{"The purchasing system has the order. The warehouse system has the receipt and storage location. The serialization system has records about the individual pack. The distributor has its own version of what it shipped and billed. Later, pharmacy and clinical systems record what happened during patient care."}</p>
            <p>{"Each can have useful, correct information. The trouble starts when you ask a question that needs more than one of them."}</p>
            <h2 id="what-are-you-trying-to-find-out">What are you trying to find out?</h2>
            <p>{"“What happened to this medicine?” sounds straightforward until you try to answer it."}</p>
            <p>{"Do you mean whether it was ordered, shipped, physically received, or dispensed? Are you checking which serialized unit arrived, whether the invoice was correct, or what happened to a returned pack?"}</p>
            <p>{"You’d look in different places for those answers."}</p>
            <p>{"I find it useful to group the records into five areas: commercial transactions, warehouse inventory, serialization and traceability, the trading partner’s records, and pharmacy or clinical activity."}</p>
            <aside className="margin-note">
              <span className="investigation-label">Reading the model</span>
              <p>These aren’t necessarily five separate software products. A company might combine some functions or use several systems within one area. The useful distinction is what each record can tell you.</p>
            </aside>
            <ol className="medicine-map-legend" aria-label="Key to the five records in Figure 01">
              {systems.map(([title, description], index) => (
                <li key={title}>
                  <a href={`#record-${recordIds[index]}`}>{title}</a>
                  <p>{description}</p>
                </li>
              ))}
            </ol>
            <RecordSection index={0} title="What was ordered and paid for?">
              <p>{"An ERP or purchasing system is usually a good place to start with the commercial side."}</p>
              <p>{"That tells you a lot about the transaction. It still leaves some questions open."}</p>
              <RecordEvidence
                establishes={"It may hold the product ordered, the supplier, the purchase order, quantities, agreed terms, invoices, payments, and credits."}
                elsewhere={"An order for ten units doesn’t establish that ten units arrived. An invoice for ten units doesn’t necessarily identify the ten serialized packs involved. To check those things, you may need records from receiving or traceability."}
              />
              <p>{"The commercial record helps explain what the parties agreed to buy and sell, and what they billed or paid. Keep that purpose in mind when deciding what else to ask of it."}</p>
            </RecordSection>
            <RecordSection index={1} title="Where is the stock, and can we use it?">
              <p>{"Is the stock available, allocated, quarantined, or damaged? Has it already been consumed? Which location should someone check?"}</p>
              <RecordEvidence
                establishes={"The warehouse or inventory system helps with the practical questions: how much is on hand, where it’s stored, and what status it has."}
                elsewhere={"It may be the right place to check current inventory, without holding the full commercial history, every external shipment event, or the patient-care records associated with the medicine."}
              />
              <p>{"How much detail the system keeps depends on the operation. It might track product, lot, location, quantity, individual unit, or some combination of those."}</p>
              <p>{"If a team needs to know what’s available today, it needs that inventory context. A historical shipment record alone may not answer the question."}</p>
            </RecordSection>
            <RecordSection index={2} title="Which pack are we talking about?">
              <p>{"Serialization lets a product be identified at the individual pack level, using a serial number alongside the relevant product identification."}</p>
              <p>{"The traceability system records events involving those identified products. Standards such as EPCIS help organizations capture and share information about what happened, when and where it happened, and the business context."}</p>
              <RecordEvidence
                establishes={"Depending on the records available, you might be able to follow a pack through commissioning, packing, shipping, or receiving."}
                elsewhere={"That’s useful when you need to investigate the history of a particular unit. It won’t automatically explain an invoice discrepancy, confirm that the buyer received its contracted price, or tell you whether the medicine was eventually administered to a patient."}
              />
              <p>{"For those questions, you need to connect it with other records."}</p>
            </RecordSection>
            <RecordSection index={3} title="What does the other company have on record?">
              <p>{"Now bring in the trading partner."}</p>
              <RecordEvidence
                establishes={"A manufacturer, distributor, and hospital each keep records for their own part of the process. Electronic orders, acknowledgments, shipment notices, and invoices help them exchange information. They still have separate systems and separate views of the transaction."}
                elsewhere={"The supplier might show a shipment as complete while the receiving team is investigating a short delivery. The sender might have a message receipt while the receiving application is still rejecting the contents."}
              />
              <p>{"Both sides can have evidence for what they’re saying. You need to understand what each status means and which part of the process it describes."}</p>
              <p>{"A useful investigation often includes asking the partner for its records, then comparing them with your own."}</p>
            </RecordSection>
            <RecordSection index={4} title="What happened during patient care?">
              <p>{"Once the medicine reaches a pharmacy or care setting, another set of questions comes into play."}</p>
              <RecordEvidence
                establishes={"A pharmacy system may record dispensing. A clinical system may record administration to a patient. Those records serve a different purpose from the original purchase order or shipment event."}
                elsewhere={"A delivery to a hospital doesn’t, by itself, answer whether the medicine was given to a patient. You need to follow the relevant records further into the care process."}
              />
              <p>{"“Where did this pack go?” and “Was this medicine given to a patient?” can require different records and different permissions to access them."}</p>
            </RecordSection>
            <h2 id="which-system-should-you-trust">Which system should you trust?</h2>
            <p>{"When someone asks for a single “source of truth,” I’d first ask what they’re trying to establish."}</p>
            <p>{"For the purchase order, you might start with the ERP. For current stock location, the warehouse system. For serialized event history, the traceability repository. For dispensing or administration, the relevant pharmacy or clinical record."}</p>
            <p>{"The partner’s system may be the place to confirm what happened on its side of the transaction."}</p>
            <p>{"You still need to check the quality and currency of those records. But knowing which system is responsible for which fact gives you a sensible starting point."}</p>
            <p>{"You may decide to bring information together in a shared view. That view also needs to show where the information came from, when it was updated, and what remains unresolved."}</p>
            <h2 id="the-awkward-part-is-connecting-the-records">The awkward part is connecting the records</h2>
            <p>{"Different systems often describe the same medicine at different levels."}</p>
            <p>{"A purchase order might contain a product and quantity. A shipment notice could add delivery and packaging details. An EPCIS event may identify serialized units and their business context. A warehouse receipt records what the facility received. Pharmacy records may later connect the medicine with a care workflow."}</p>
            <p>{"To put those together, you need the right references."}</p>
            <dl className="identifier-reference">
              <div><dt>Product identifier</dt><dd>Which product</dd></div>
              <div><dt>Lot or batch</dt><dd>Which production group</dd></div>
              <div><dt>Serial number</dt><dd>An individual unit within the relevant product identification scheme</dd></div>
              <div><dt>Purchase order</dt><dd>The commercial request</dd></div>
              <div><dt>Shipment reference</dt><dd>The delivery</dd></div>
              <div><dt>Location identifier</dt><dd>Which organization or facility handled it</dd></div>
            </dl>
            <p>{"Not every record carries all of these. Some identifiers may need to be mapped between systems."}</p>
            <p>{"That’s where a request for “a simple view of the shipment” can turn into a lot of integration work. Before building the view, check whether the records can actually be connected at the level of detail you need. If they can’t, make the gap visible."}</p>
            <section className="investigation-section scenario-section" aria-labelledby="try-following-a-recall-across-the-systems">
              <p className="investigation-label">Hypothetical scenario</p>
              <h2 id="try-following-a-recall-across-the-systems">Try following a recall across the systems</h2>
              <p>{"Consider a hypothetical case where a manufacturer identifies a problem affecting a lot."}</p>
              <p>{"The team needs to work out which product is affected, where it went, and what remains on hand."}</p>
              <ul className="scenario-timeline scenario-branches" role="list">
                <li><span>Traceability</span><p>Traceability records may help identify the serialized units that moved through the network.</p></li>
                <li><span>Trading partner</span><p>The trading partner’s records may help confirm what it shipped or received.</p></li>
                <li><span>Inventory</span><p>Inventory systems can help locate remaining stock.</p></li>
                <li><span>Patient care</span><p>If the product has moved into patient care, authorized pharmacy or clinical teams may need to check the relevant records there.</p></li>
                <li><span>Commercial</span><p>Commercial systems may be needed for returns, credits, replacements, and reconciliation.</p></li>
              </ul>
              <p>{"The team is asking several connected questions. No one record should be expected to answer all of them. The work is bringing the relevant information together and following the applicable recall procedures."}</p>
            </section>
            <h2 id="where-a-system-of-answer-could-help">Where a “system of answer” could help</h2>
            <dl className="key-distinction">
              <div><dt>System of record</dt><dd>The system responsible for a particular record, such as a purchase order or inventory position.</dd></div>
              <div><dt>System of answer</dt><dd>Brings information from those systems together to answer a question.</dd></div>
            </dl>
            <p>{"That could be a workflow, an application, or an AI-assisted investigation. It doesn’t have to take over responsibility for every underlying record."}</p>
            <p>{"For example, an agent investigating a receiving discrepancy could identify the records it needs, retrieve them within the user’s permissions, connect the references, and flag disagreements or missing information."}</p>
            <p>{"It could then present what it found and suggest a next step. Any action would still need to follow the permissions and approvals for that process."}</p>
            <p>{"The user should be able to see the source records and check how the answer was reached. If the shipment and receipt can’t be reliably matched, the agent needs to show that uncertainty."}</p>
            <p>{"When reviewing a tool like this, I’d ask:"}</p>
            <ul className="question-list">
              <li>{"Which records is this system responsible for?"}</li>
              <li>{"Which information is it reading from somewhere else?"}</li>
              <li>{"How can I check the answer?"}</li>
              <li>{"What happens when the records disagree?"}</li>
            </ul>
            <p>{"Those questions help establish what the tool can do and where someone still needs to investigate."}</p>
            <section className="practical-questions" aria-labelledby="try-the-model-with-a-question-from-your-own-work">
              <h2 id="try-the-model-with-a-question-from-your-own-work">Try the model with a question from your own work</h2>
              <p>{"Pick a question your team gets asked regularly, then identify which records you’d need to answer it."}</p>
              <ul className="question-list">
                <li>{"A hospital receives a medicine, but the inventory hasn’t updated. Where would you start?"}</li>
                <li>{"Someone asks whether a particular medicine was dispensed. Which system would you consult, and what access would you need?"}</li>
                <li>{"An invoice and a physical receipt appear to disagree. What could each record establish?"}</li>
                <li>{"You need to connect a purchase order to individual serialized units. Which references are available, and which are missing?"}</li>
                <li>{"An AI agent proposes an explanation for a discrepancy. Can you follow it back to the source records?"}</li>
              </ul>
              <p>{"The accompanying learning pack includes the five-system model, terminology, source notes, and seven investigation prompts. You can use it on its own or add it to a research tool such as NotebookLM."}</p>
              <p><a className="article-download" href="/downloads/one-medicine-five-systems-learning-pack.zip" download>Download the learning pack <span>ZIP</span></a></p>
            </section>
            <h2 id="start-with-the-question-then-find-the-records">Start with the question, then find the records</h2>
            <p>{"Following one medicine can take you through several systems because each supports a different part of the work."}</p>
            <p>{"Before asking for a complete view, be clear about what you need to know. Then check who holds the relevant records, how they connect, and what each can establish."}</p>
            <p>{"That makes it easier to decide whether you need another data feed, a better identifier mapping, a partner conversation, or a person to resolve a discrepancy. It also gives you a much clearer brief for any AI tool you bring into the process."}</p>
            <section className="related-reading" aria-labelledby="related-reading">
              <h2 id="related-reading">Related reading</h2>
              <p><a href="/essays/four-wall-vs-network-visibility">Four-wall visibility vs network visibility</a> explores coordination across organizations. Continue with <a href="/essays/a-file-can-arrive-without-the-data-arriving">You Received the File, but Can You Use the Data?</a> for a closer look at one handoff.</p>
            </section>
            <section className="ui-sources" aria-labelledby="sources-and-references">
              <h2 id="sources-and-references">Sources and references</h2>
              <ul>
                <li><a href="https://www.gs1.org/standards/epcis">{"GS1, EPCIS and Core Business Vocabulary standard and implementation guidance."}</a></li>
                <li><a href="https://x12.org/products/transaction-sets">{"ASC X12, Supply Chain Transaction Flow and transaction-set definitions."}</a></li>
                <li>HL7 FHIR, <a href="https://hl7.org/fhir/medicationdispense.html">MedicationDispense</a> and <a href="https://hl7.org/fhir/medicationadministration.html">MedicationAdministration</a> resources.</li>
                <li>{"Global Life Sciences & Pharmaceutical Industry Atlas, research synthesis used to develop this explainer."}</li>
              </ul>
            </section>
          </ArticleBody>
        </ArticleReadingLayout>
      </PageContainer>
    </main>
  );
}
