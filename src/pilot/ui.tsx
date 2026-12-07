import { useState } from "react";
import type { FormEvent, ReactNode } from "react";

export function Brand() {
  return (
    <div className="brand">
      <svg viewBox="0 0 32 30" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
        <path d="M2.6 14.7C2.6 10.7 8.2 8.9 12.6 8.2S20.7 6.4 23.2 2" />
        <path d="M5.7 21.2C5.7 17.2 11.3 15.4 15.7 14.7S23.8 12.9 26.3 8.5" />
        <path d="M8.8 27.7C8.8 23.7 14.4 21.9 18.8 21.2S26.9 19.4 29.4 15" />
      </svg>
      <span>weft</span>
    </div>
  );
}

export function PageHeading({ title, description, children }: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <header className="page-heading">
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {children}
    </header>
  );
}

export function Metrics({ labels }: { labels: readonly string[] }) {
  return (
    <dl className="metrics">
      {labels.map((label) => (
        <div className="metric" key={label}>
          <dt className="label">{label}</dt>
          <dd className="metric-value"><span aria-label="Unavailable">—</span></dd>
        </div>
      ))}
    </dl>
  );
}

export function EmptyTable({ columns, message, label }: {
  columns: readonly string[];
  message: string;
  label: string;
}) {
  return (
    <div className="table-scroll" role="region" aria-label={label} tabIndex={0}>
      <table>
        <thead>
          <tr>{columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr>
        </thead>
        <tbody>
          <tr><td className="empty-cell" colSpan={columns.length}>{message}</td></tr>
        </tbody>
      </table>
    </div>
  );
}

export function TableCard({ title, columns, message, description }: {
  title: string;
  columns: readonly string[];
  message: string;
  description?: string;
}) {
  return (
    <section className="card">
      <h2>{title}</h2>
      {description && <p className="muted">{description}</p>}
      <EmptyTable columns={columns} message={message} label={title} />
    </section>
  );
}

export function UnavailableSelect({ label, empty }: { label: string; empty: string }) {
  return (
    <label className="field inline-field">
      {label}
      <select disabled><option>{empty}</option></select>
    </label>
  );
}

export function PreviewForm({ children, action, message }: {
  children: ReactNode;
  action: string;
  message: string;
}) {
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(message);
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      {children}
      <div className="actions">
        <button className="button primary" type="submit">{action}</button>
      </div>
      <p className="form-status" role="status">{status}</p>
    </form>
  );
}
