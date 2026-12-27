import { createRoot } from "react-dom/client";
import type { ReactNode } from "react";
import tokens from "../src/tokens/tokens.json";
import { Logo, Header, Navbar, PageLayout, PresentationLayout, DataGrid, Card} from "../src/index";
import "./showcase.css";

const links = [{ label: "Overview", href: "#top" }, { label: "Details", href: "#top" }];

function Demo({ name, code, children }: { name: string; code: string; children: ReactNode }) {
  return (
    <section className="demo">
      <h2>{name}</h2>
      <div className="frame">{children}</div>
      <pre>{code}</pre>
    </section>
  );
}

function Showcase() {
  return (
    <div className="showcase">
      <h1>Design system showcase</h1>
      <section className="demo">
        <h2>Colors</h2>
        <div className="swatches">
          {Object.entries(tokens.color).map(([n, v]) => (
            <figure key={n}><span style={{ background: v }} /><figcaption>{n}<br />{v}</figcaption></figure>
          ))}
        </div>
      </section>
      <Demo name="Logo" code={`<Logo />`}><Logo /></Demo>
<Demo name="Card" code={`<Card title="Title" footer="Footer">Content</Card>`}>
  <Card title="Title" footer="Footer">
    Content
  </Card>
</Demo>
      <Demo name="Header" code={`<Header title="Tech KPIs" summary="Monthly view" />`}><Header title="Tech KPIs" summary="Monthly view" /></Demo>
      <Demo name="Navbar" code={`<Navbar links={links} />`}><Navbar links={links} /></Demo>
      <Demo name="DataGrid" code={`<DataGrid rowData={rows} columnDefs={columns} />`}>
        <DataGrid height={220}
          rowData={[{ team: "Team A", category: "Report", rating: 4 }, { team: "Team B", category: "Dashboard", rating: 5 }]}
          columnDefs={[{ field: "team" }, { field: "category" }, { field: "rating" }]} />
      </Demo>
      <Demo name="PageLayout" code={`<PageLayout title="Report" links={links}>…</PageLayout>`}>
        <PageLayout title="Report" links={links}><p>Page content.</p></PageLayout>
      </Demo>
      <Demo name="PresentationLayout" code={`<PresentationLayout slides={slides} />`}>
        <PresentationLayout slides={[
          { id: "context", title: "Context", content: <p>First slide.</p> },
          { id: "plan", title: "Plan", content: <p>Second slide.</p> },
        ]} />
      </Demo>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<Showcase />);
