import { CmsBlock } from "./CmsBlock";

/** The red "Apply now" ribbon directly under the header. */
export function ApplyRibbon() {
  return (
    <div className="cta">
      <div className="page_frame group">
        <div className="outsideothelines">
          <div className="extender"></div>
          <CmsBlock id={212261} field="rich1">
            <h3>
              <a href="https://admissions.aiu.edu.kw">APPLY NOW</a>
            </h3>
          </CmsBlock>
        </div>
        <div className="fr">
          <CmsBlock id={212261} field="rich2" />
        </div>
      </div>
    </div>
  );
}

/** The bilingual admissions announcement strip. */
export function AlertBanner() {
  return (
    <div className="alert-banner">
      <div className="page_frame">
        <CmsBlock id={212214} field="rich2">
          <h4 style={{ textAlign: "center" }}>
            Start your university journey at American International University. Apply today for
            the spring semester.
          </h4>
          <h4 style={{ textAlign: "center" }}>
            ابدأ رحلتك الجامعية في الجامعة الأمريكية الدولية. قدّم طلب الالتحاق اليوم للفصل
            الدراسي الربيعي
          </h4>
        </CmsBlock>
      </div>
    </div>
  );
}
