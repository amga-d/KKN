import { ArrowDown, BookOpen } from "lucide-react";
import { sheetId } from "../_data/chapters";
import { TEXT } from "../_data/text";
import { TEAM_SECTIONS, TEAM_STYLE, TEAM_TITLE } from "../_data/team";
import { family, FlowBlock } from "./text";

/*
 * Phone layouts built by hand for the pages whose meaning lives in their
 * arrangement. Every word still comes from the generated page text (or, for
 * the team, from team.ts), so nothing is retyped here.
 */

/* --------------------------------------------------------------- cover */

/**
 * The cover's credits. On a phone-width cover they would print at about ten
 * pixels, so the artwork hides them there and they are set readably right
 * under the cover instead.
 */
export function CoverCredits() {
  const b = TEXT[1].blocks;
  const credit = (label: number, value: number) => (
    <div className="pd-credit-row">
      <FlowBlock blk={b[label]} tag="p" className="pd-credit-label" />
      <FlowBlock blk={b[value]} tag="p" className="pd-credit-value" />
    </div>
  );
  return (
    <div className="pd-m pd-cover-credits">
      {credit(2, 3)}
      {credit(4, 5)}
      {/* the approval sheet and contents are there for whoever wants them;
          most readers want the first chapter, or to choose one */}
      <div className="pd-cover-actions">
        <a href={`#${sheetId(4)}`} className="pd-btn pd-btn-solid">
          Mulai membaca
          <ArrowDown aria-hidden="true" />
        </a>
        <a href={`#${sheetId(3)}`} className="pd-btn" data-pd-contents="">
          <BookOpen aria-hidden="true" />
          Daftar isi
        </a>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ approval */

/**
 * The approval sheet (sheet 2). The generated flow reads it the way the PDF
 * stores it — both names, then both titles — which separates each signatory
 * from their own title. Here every name is followed by its title.
 */
export function PhoneApproval() {
  const page = TEXT[2];
  const at = (pos: number) => page.blocks[(page.flow[pos] as { b: number }).b];
  const signature = (name: number, title: number) => (
    <div className="pd-sign">
      <FlowBlock blk={at(name)} tag="p" className="pd-sign-name" />
      <FlowBlock blk={at(title)} tag="p" className="pd-sign-title" />
    </div>
  );
  return (
    <div className="pd-m pd-flow">
      <FlowBlock blk={at(0)} tag="h2" />
      <div className="pd-approval-meta">
        <FlowBlock blk={at(1)} tag="p" />
        <FlowBlock blk={at(2)} tag="p" />
        <FlowBlock blk={at(3)} tag="p" className="pd-approval-team" />
      </div>
      <FlowBlock blk={at(4)} tag="p" className="pd-sign-label" />
      {signature(5, 7)}
      {signature(6, 8)}
      <FlowBlock blk={at(9)} tag="p" className="pd-sign-label" />
      {signature(10, 12)}
      {signature(11, 13)}
    </div>
  );
}

/* ---------------------------------------------------------------- team */

/** The team page, centred like the printed page, with the web edition's credits added. */
export function PhoneTeam() {
  const font = (s: typeof TEAM_STYLE.title) => ({
    fontFamily: family(s),
    fontWeight: s.w,
    color: s.c,
  });
  return (
    <div className="pd-m pd-flow pd-team">
      <h2 className="pd-team-title" style={font(TEAM_STYLE.title)}>
        {TEAM_TITLE}
      </h2>
      {TEAM_SECTIONS.map((s) => (
        <section key={s.role} className="pd-team-section">
          <h3 className="pd-team-role" style={font(TEAM_STYLE.role)}>
            {s.role}
          </h3>
          <ul className="pd-team-names" style={{ fontFamily: family(TEAM_STYLE.name), color: TEAM_STYLE.name.c }}>
            {s.names.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
