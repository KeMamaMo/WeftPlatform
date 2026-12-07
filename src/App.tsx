import { useEffect, useSyncExternalStore } from "react";
import { Orders, Payments, Reconciliation, SupportCases } from "./pilot/operations";
import { Agents, AgentWhatsApp, Controls, CustomerWhatsApp, Dashboard } from "./pilot/pilot-views";
import { Brand, UnavailableSelect } from "./pilot/ui";

const navigation = [
  {
    label: "Ops",
    items: [
      { route: "orders", label: "Orders", View: Orders },
      { route: "payments", label: "Payments", View: Payments },
      { route: "reconciliation", label: "Reconciliation", View: Reconciliation },
      { route: "support-cases", label: "Support cases", View: SupportCases },
      { route: "agents", label: "Agents", View: Agents },
      { route: "dashboard", label: "Pilot dashboard", View: Dashboard },
      { route: "controls", label: "Controls", View: Controls },
    ],
  },
  {
    label: "What they see",
    items: [
      { route: "customer-whatsapp", label: "Customer’s WhatsApp", View: CustomerWhatsApp },
      { route: "agent-whatsapp", label: "Agent’s WhatsApp", View: AgentWhatsApp },
    ],
  },
] as const;

const screens = navigation.flatMap(({ items }) => [...items]);

function subscribeToRoute(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

function readRoute() {
  return window.location.hash.slice(1);
}

export default function App() {
  const route = useSyncExternalStore(subscribeToRoute, readRoute);
  const { route: activeRoute, label, View } = screens.find((screen) => screen.route === route) ?? screens[0];

  useEffect(() => {
    document.title = `${label} | Weft Pilot`;
  }, [label]);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand-link" href="#orders" aria-label="Weft orders"><Brand /></a>
        <nav aria-label="Pilot sections">
          {navigation.map((section) => (
            <div className="nav-group" key={section.label}>
              <p className="nav-label">{section.label}</p>
              <ul>
                {section.items.map((item) => (
                  <li key={item.route}>
                    <a href={`#${item.route}`} aria-current={item.route === activeRoute ? "page" : undefined}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </aside>
      <div className="workspace">
        <header className="topbar">
          <div className="actions">
            <span className="pill corridor">Pilot · SA → Zimbabwe EcoCash USD</span>
            <span className="pill">Funding status unavailable</span>
          </div>
          <UnavailableSelect label="You are" empty="No operator connected" />
        </header>
        <main className="page">
          <View />
        </main>
      </div>
    </div>
  );
}
