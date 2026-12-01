import Link from "next/link";
import { CmsBlock } from "./CmsBlock";
import { VoidLink } from "./VoidLink";

const ORG_CHART_PDF =
  "https://s3.amazonaws.com/hoth.bizango/assets/22172/AIU_Master_Organizational_Chart_-_Functional__Final__.pdf";

/*
 * The link columns below are editor-authored rich text on the original site
 * (links separated by <br>), so they are reproduced as written rather than
 * generated from the navigation data - the two differ in several places.
 */
export function Footer() {
  return (
    <>
      <div id="top_foot">
        <div className="center group">
          <Link href="/" className="logo">
            <img alt="" src="/images/sites/au2/aiu-logo-footer.png" />
          </Link>{" "}
          <div className="big">
            <div className="utes">
              <a href="/careers">Careers</a> <a href="/campus-store">Campus Store</a>{" "}
              <a href="/business-services">Business Services</a>{" "}
              <a rel="contact" href="/contact">
                Request Info
              </a>{" "}
              <a href="/location">Location</a>
            </div>{" "}
            <div className="col">
              <CmsBlock id={212266} field="prose">
                <p>
                  <a href="/new-admissions">
                    <strong>Admissions</strong>
                  </a>
                  <br />
                  <a href="/admissions">First Time Applicants</a>
                  <br />
                  <a href="/transfer-admissions">Transfer Applicants</a>
                  <br />
                  <a href="/testing">
                    Testing
                    <br />
                    Tu
                  </a>
                  <a href="/tuition-rates">ition Rates</a>
                  <br />
                  <a href="/faqs">FAQs</a>
                  <br />
                  <a href="/dual-enrollment">Dual Enrollment</a>
                </p>
              </CmsBlock>
            </div>{" "}
            <div className="col">
              <CmsBlock id={212266} field="rich1">
                <p>
                  <a href="/academics">
                    <strong>Academics</strong>
                  </a>
                  <br />
                  <a href="/academics">Programs</a>
                  <br />
                  <a href="/foundation-program">Foundation Program</a>
                  <br /> <a href="https://aiu.edu.kw/university-catalog">Catalog</a>
                  <br />
                  <a href="/academic-calendar">Calendar</a>
                  <br />
                  <a href="/life/tutoring">Tutoring</a>&nbsp;
                  <br />
                  <a href="https://faculty.aiu.edu.kw/public/faculty">Faculty at AIU</a>
                </p>
              </CmsBlock>
            </div>{" "}
            <div className="col">
              <CmsBlock id={212266} field="rich2">
                <p>
                  <a href="/about">
                    <strong>About</strong>
                  </a>
                  <br />
                  <a href="/about/leadership">Executive Leadership</a>
                  <br />
                  <a href="/university-board">University Board</a>&nbsp;
                  <br />
                  <a href="/bylaws-and-policies">Bylaws and Policies</a>&nbsp;
                  <br />
                  <a href="/rise">University Strategy</a>&nbsp;
                  <br />
                  <a href={ORG_CHART_PDF} target="_blank">
                    Organization&nbsp;Chart
                  </a>
                  <br />
                  <a href="/about/jobs-at-aiu">Jobs at AIU</a>
                  <br />
                  <a href="/about/human-resources">Human Resources</a>
                  <br />
                  <a href="/contact">Contact AIU</a>
                </p>
              </CmsBlock>
            </div>{" "}
            <div className="col">
              <CmsBlock id={212261} field="teaser">
                <p>
                  <a href="/partnerships">
                    <span style={{ letterSpacing: 2, textTransform: "uppercase" }}>
                      <b>PARTNERSHIPS</b>
                    </span>
                  </a>
                  <br />
                  <a href="/partnerships">University Partnerships</a>
                </p>
              </CmsBlock>
            </div>{" "}
            <div className="col">
              <CmsBlock id={212266} field="teaser">
                <p>
                  <VoidLink>
                    <strong>EVENTS &amp; NEWS</strong>
                  </VoidLink>
                  <br />
                  <a href="/news">Blogs</a>
                  <br />
                  <a href="/film-festival">AIU Kuwait International Film Festival</a>
                  <br />
                  <a href="/ai-cybersecurity-forum">AI &amp; Cybersecurity GCC Forum</a>
                  <br />
                  <a href="/graduation-hub">Graduation at AIU</a>
                </p>
              </CmsBlock>
            </div>{" "}
            <div className="col">
              <CmsBlock id={212266} field="leadin">
                <p>
                  <strong>
                    <a href="/library">Library</a>
                  </strong>
                  <br />
                  <a href="/library">Library Services</a>
                  <br />
                  <a href="/library-resources">Library Resources</a>
                  <br />
                  <a href="/library-visit-us">Visit the Library</a>
                </p>
              </CmsBlock>
            </div>{" "}
            <div className="col">
              <CmsBlock id={212261} field="prose">
                <p>
                  <strong>
                    <a href="/life">STUDENT EXPERIENCE</a>
                  </strong>
                  <br />
                  <a href="/life/213526">Orientation</a>
                  <br />
                  <a href="/life/213524">Get Involved</a>
                  <br />
                  <a href="/life/213522">Clubs</a>
                  <br />
                  <a href="/life/213520">Health and Wellness</a>
                  <br />
                  <a href="/life/213515">Career Center</a>
                  <br />
                  <a href="/life/213512">Student Handbook</a>
                </p>
              </CmsBlock>
            </div>
          </div>
        </div>
      </div>

      <div id="footer">
        <img alt="" src="/images/sites/au2/aiu-footer.png" className="stamp" />{" "}
        <div className="page_frame">&copy; 2026 AIU</div>
      </div>

      <div className="biz">
        <a id="bizango" href="https://www.bizango.com" title="Website Design" target="_NEW">
          Website Design
        </a>
      </div>
    </>
  );
}
