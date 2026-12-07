import { useState } from "react";
import { EmptyTable, Metrics, PageHeading, PreviewForm, TableCard } from "./ui";

const queueFilters = ["All", "Needs attention", "In progress", "Closed"] as const;
const queueMessages: Record<(typeof queueFilters)[number], string> = {
  All: "No orders to display.",
  "Needs attention": "No orders to display for this filter.",
  "In progress": "No in-progress orders to display.",
  Closed: "No closed orders to display.",
};

function NewOrder() {
  const [sender, setSender] = useState("");

  return (
    <section className="card">
      <h2>New order from WhatsApp</h2>
      <PreviewForm
        action="Create quote"
        message="Quote creation requires a connected quoting service. Your entries are still in the form."
      >
        <div className="form-row">
          <label className="field">
            Sender
            <select name="sender" value={sender} onChange={(event) => setSender(event.target.value)} required>
              <option value="" disabled>Select a sender</option>
              <option value="new">New sender…</option>
            </select>
          </label>
          <label className="field">Agent code<input name="agent" placeholder="Optional" /></label>
        </div>
        {sender === "new" && (
          <div className="form-row">
            <label className="field">Sender name<input name="senderName" required /></label>
            <label className="field">Sender WhatsApp<input name="senderPhone" type="tel" required /></label>
          </div>
        )}
        <div className="form-row">
          <label className="field">Recipient name (as sender says it)<input name="recipientName" required /></label>
          <label className="field">EcoCash number<input name="recipientPhone" type="tel" required /></label>
        </div>
        <div className="form-row">
          <label className="field">Family gets (US$)<input name="amount" type="number" min="0.01" step="0.01" required /></label>
          <div className="field">
            <span>Sender pays</span>
            <output className="note">Rate unavailable</output>
          </div>
        </div>
      </PreviewForm>
    </section>
  );
}

export function Orders() {
  const [filter, setFilter] = useState<(typeof queueFilters)[number]>("All");

  return (
    <>
      <PageHeading title="Orders" description="Track each send from quote through wallet credit." />
      <Metrics labels={["Orders today", "Needs attention", "Awaiting payment", "Credited, last 7 days"]} />
      <div className="split">
        <div className="stack">
          <section className="card">
            <div className="card-heading">
              <h2>Queue</h2>
              <div className="actions" role="group" aria-label="Filter orders">
                {queueFilters.map((item) => (
                  <button key={item} className="button small" type="button" aria-pressed={item === filter} onClick={() => setFilter(item)}>
                    {item}
                  </button>
                ))}
              </div>
            </div>
            <EmptyTable label="Order queue" columns={["Order", "Sender", "Recipient gets", "State", "Updated"]} message={queueMessages[filter]} />
          </section>
          <NewOrder />
        </div>
        <section className="card">
          <h2>Order details</h2>
          <p className="muted">Pick an order to see its status, message and history.</p>
        </section>
      </div>
    </>
  );
}

export function Payments() {
  return (
    <>
      <PageHeading title="Incoming payments" description="Review the EFTs received by the licensed partner and resolve matching exceptions." />
      <div className="split">
        <section className="card">
          <h2>Needs a person</h2>
          <p className="muted">No payment exceptions to display.</p>
        </section>
        <section className="card">
          <h2>Record an incoming EFT</h2>
          <PreviewForm action="Record payment" message="Recording an EFT requires a connected payments service. Your entries are still in the form.">
            <div className="form-row">
              <label className="field">Reference<input name="reference" /></label>
              <label className="field">Amount (R)<input name="amount" type="number" min="0.01" step="0.01" required /></label>
            </div>
          </PreviewForm>
        </section>
      </div>
      <TableCard title="All payments" columns={["Payment", "Received", "Reference", "Amount", "Order", "Status"]} message="No payments to display." />
    </>
  );
}

export function Reconciliation() {
  return (
    <>
      <PageHeading title="Reconciliation" description="Compare Weft’s records with the licensed partner’s daily settlement report." />
      <Metrics labels={["Days with an open gap", "Customer money at the partner", "Ledger entries"]} />
      <TableCard title="Daily settlement check" columns={["Day", "Payments", "Our records", "Partner report", "Gap", "Explanation"]} message="No settlement reports to display." />
      <TableCard title="Ledger" columns={["When", "Order", "Entry", "ZAR", "USD"]} message="No ledger entries to display." />
    </>
  );
}

export function SupportCases() {
  const columns = ["Case", "Order", "Reason", "Owner", "Clock", "Order state"];

  return (
    <>
      <PageHeading title="Support cases" description="Track case ownership, first replies and follow-up deadlines." />
      <Metrics labels={["Open", "Overdue", "Unassigned"]} />
      <TableCard title="Open cases" columns={columns} message="No open cases to display." />
      <TableCard title="Closed" columns={columns} message="No closed cases to display." />
    </>
  );
}
