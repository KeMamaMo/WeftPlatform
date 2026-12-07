import { Brand, EmptyTable, Metrics, PageHeading, PreviewForm, TableCard, UnavailableSelect } from "./ui";

export function Agents() {
  return (
    <>
      <PageHeading title="Agents" description="Review sends, commissions and payouts by agent.">
        <UnavailableSelect label="Agent" empty="No agents available" />
      </PageHeading>
      <section className="card dark-card">
        <h2>Next agent payment</h2>
        <p>Select an agent to see their next payment.</p>
      </section>
      <Metrics labels={["Today", "Last 7 days", "Last 30 days"]} />
      <Metrics labels={["Owed", "On hold", "Paid to date", "Still in progress", "People sending"]} />
      <section className="card">
        <h2>Sends that landed, last 30 days</h2>
        <div className="chart-empty"><p>No activity to chart.</p></div>
        <details>
          <summary>Show as a table</summary>
          <EmptyTable label="Daily sends" columns={["Day", "Sends landed", "Earned"]} message="No daily activity to display." />
        </details>
      </section>
      <div className="split">
        <TableCard title="Every send" columns={["Date", "Order", "Sender", "Sent", "Status", "Commission"]} message="No sends to display." />
        <div className="stack">
          <section className="card">
            <h2>This payday’s WhatsApp statement</h2>
            <p className="note">No statement available.</p>
            <div className="actions">
              <button className="button primary" type="button" disabled>Send statement on WhatsApp</button>
              <button className="button" type="button" disabled>Record payout</button>
            </div>
          </section>
          <TableCard title="Agent payments" columns={["Date", "By", "Sends", "Amount"]} message="No agent payments to display." />
          <TableCard title="Senders" columns={["Sender", "First send", "Earns until"]} message="No senders to display." />
        </div>
      </div>
    </>
  );
}

export function Dashboard() {
  return (
    <>
      <PageHeading title="Pilot dashboard" description="Review weekly performance and repeat sends." />
      <section className="card dark-card">
        <h2>The pilot test</h2>
        <p>Repeat-send results will appear when sender activity is available.</p>
      </section>
      <Metrics labels={[
        "Credited in full", "Credited on time", "Recipient confirmed", "Cases per order",
        "First human reply", "Time to settled refund", "Contribution per order",
      ]} />
      <TableCard title="First senders" columns={["Sender", "First send", "Day", "Sent again at full price?"]} message="No sender activity to display." />
    </>
  );
}

export function Controls() {
  return (
    <>
      <PageHeading title="Controls" description="Manage funding, quote settings and the pilot audit log." />
      <div className="split">
        <section className="card">
          <h2>Stop new funding</h2>
          <p className="muted">Funding controls become available when the pilot service is connected.</p>
          <div className="actions">
            <button className="button danger" type="button" disabled>Stop new funding</button>
          </div>
        </section>
        <section className="card">
          <h2>Pilot settings</h2>
          <PreviewForm action="Save settings" message="Saving settings requires a connected pilot service. Your entries are still in the form.">
            <div className="form-row">
              <label className="field">Customer rate, all in (R per US$1)<input name="customerRate" type="number" min="0.01" step="0.01" required /></label>
              <label className="field">Partner’s rate to us (R per US$1)<input name="partnerRate" type="number" min="0.01" step="0.01" required /></label>
            </div>
            <div className="form-row">
              <label className="field">Agent commission (%)<input name="commission" type="number" min="0" max="100" step="0.01" required /></label>
              <label className="field">Quote valid (minutes)<input name="quoteMinutes" type="number" min="1" step="1" required /></label>
            </div>
            <label className="check-field"><input name="showAmounts" type="checkbox" />Show individual send amounts in agent statements</label>
          </PreviewForm>
        </section>
      </div>
      <section className="card">
        <h2>Pilot operating rules</h2>
        <ul className="rules">
          <li>Confirm the partner-returned name before sending payment instructions.</li>
          <li>Match the amount and reference within the quote window before funding an order.</li>
          <li>Submit one payout per order and look up any unknown outcome with the partner.</li>
          <li>Confirm wallet credit with the partner before messaging the sender.</li>
          <li>Assign refund authorisation and execution to different operators.</li>
          <li>Accrue commission on confirmed credits.</li>
          <li>Record ledger corrections as new entries.</li>
        </ul>
      </section>
      <TableCard title="Audit log" columns={["When", "Who", "Action", "Detail"]} message="No audit events to display." />
    </>
  );
}

function ChatPreview({ audience }: { audience: string }) {
  return (
    <section className="phone" aria-label={`${audience} WhatsApp preview`}>
      <div className="phone-heading">
        <h2>Weft</h2>
        <p>WhatsApp · {audience}</p>
      </div>
      <div className="chat"><p>No messages to display.</p></div>
    </section>
  );
}

export function CustomerWhatsApp() {
  return (
    <>
      <PageHeading title="Customer’s WhatsApp" description="Preview the messages sent to a customer about their order.">
        <UnavailableSelect label="Sender" empty="No senders available" />
      </PageHeading>
      <div className="message-layout">
        <ChatPreview audience="Customer" />
        <section className="card message-info">
          <h2>Messages ops can send</h2>
          <p className="muted">Quote, name check, payment instructions, payment received, payout updates, wallet credit, refund updates, recovery and quote expiry.</p>
        </section>
      </div>
    </>
  );
}

export function AgentWhatsApp() {
  return (
    <>
      <PageHeading title="Agent’s WhatsApp" description="Preview the agent’s rate card, referral code and payday statements.">
        <UnavailableSelect label="Agent" empty="No agents available" />
      </PageHeading>
      <div className="message-layout">
        <ChatPreview audience="Agent" />
        <div className="stack message-info">
          <section className="card dark-card referral-card" aria-label="Agent referral card">
            <Brand />
            <h2>Send home. Know it landed.</h2>
            <p className="label">Agent code</p>
            <p className="referral-code" aria-label="Agent code unavailable">—</p>
            <p>Share this code when contacting Weft on WhatsApp to send money to an EcoCash wallet.</p>
          </section>
          <section className="card">
            <h2>Agent responsibilities</h2>
            <p className="muted">Agents refer senders and direct questions to Weft support. The licensed partner handles identity checks and holds funds.</p>
          </section>
        </div>
      </div>
    </>
  );
}
