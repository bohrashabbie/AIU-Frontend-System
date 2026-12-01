import { BlockContainer, CmsBlock } from "./CmsBlock";
import { FlexyTile } from "./FlexyTile";

const WEBP = "/images/sites/au2/webp";

export function CampusGrid() {
  return (
    <BlockContainer id={212265}>
      <div
        id="212265"
        className="block block_id-212265 block_type__special-grid-sitewide background-color__transparent "
      >
        <div className="table tippytop">
          <div className="col small group">
            <div
              className="userBG"
              style={{
                backgroundImage: `url('${WEBP}/_FJ18931_Landscape_Students_In_grass_outside_Student_Center-2_teaser.jpg.webp')`,
              }}
            >
              <div className="ratio"></div>
            </div>
            <div className="content">
              <CmsBlock id={212252} field="prose">
                <h1>Welcome to AIU!</h1>
                <h3>&nbsp;</h3>
                <p>
                  Once you arrive on campus, you will become part of a community where students
                  and faculty <strong>make the most of every moment</strong>.&nbsp; An atmosphere
                  where ideas, events, and exciting opportunities ensure a rich and satisfying
                  university experience.
                </p>
                <p>
                  <a className="button" href="/life/orientation">
                    FIND OUT MORE
                  </a>
                </p>
              </CmsBlock>
            </div>
          </div>

          <div className="col big">
            <div className="table">
              <div className="tr">
                <FlexyTile className="flexy middle red1" href="https://cd.xyz/360/AIU/Reception/">
                  <CmsBlock id={212252} field="rich1">
                    <h4>Virtual Campus Tour</h4>
                    <p>Explore the AIU campus!</p>
                    <p>
                      <a className="button" href="https://cd.xyz/360/AIU/Reception/">
                        Explore
                      </a>
                    </p>
                  </CmsBlock>
                </FlexyTile>
                <FlexyTile
                  className="flexy blue bottom"
                  href="https://www.aiu.edu.kw/admissions"
                  background={`${WEBP}/Students_on_Stairs_SC.png.webp`}
                >
                  <CmsBlock id={212252} field="rich2">
                    <h4>Applying for Admission</h4>
                    <p>
                      <a className="button" href="https://www.aiu.edu.kw/admissions">
                        Apply today
                      </a>
                    </p>
                  </CmsBlock>
                </FlexyTile>
                <FlexyTile
                  className="flexy bottom blue"
                  href="https://twitter.com/aiu_kw"
                  target="_BLANK"
                  background={`${WEBP}/Auditorium.png.webp`}
                  backgroundClassName="screen userBG version2"
                >
                  <img alt="" src="/images/sites/au2/twitt.png" style={{ width: 40 }} />{" "}
                  <a href="https://twitter.com/aiu_kw" target="_BLANK" className="button">
                    FOLLOW US
                  </a>
                </FlexyTile>
              </div>

              <div className="tr">
                <FlexyTile
                  className="flexy bottom blue2"
                  href="https://www.snapchat.com/add/aiu_kw"
                  target="_BLANK"
                  background={`${WEBP}/student_center.png.webp`}
                >
                  <img alt="" src="/images/sites/au2/aiu-snapchat.png" style={{ width: 46 }} />{" "}
                  <a href="https://www.snapchat.com/add/aiu_kw" className="button" target="_BLANK">
                    FOLLOW US
                  </a>
                </FlexyTile>
                <FlexyTile
                  className="flexy bottom blue2"
                  href="https://www.instagram.com/aiu_kw/"
                  target="_BLANK"
                  background={`${WEBP}/soccer_teaser.jpg.webp`}
                >
                  <img alt="" src="/images/sites/au2/insta.png" style={{ width: 40 }} />{" "}
                  <a href="https://www.instagram.com/aiu_kw/" target="_BLANK" className="button">
                    FOLLOW US
                  </a>
                </FlexyTile>
                <FlexyTile className="flexy middle red2" href="/academic-calendar">
                  <CmsBlock id={212252} field="leadin">
                    <h4>Academic Year</h4>
                    <p>View important dates &amp; deadlines</p>
                    <p>
                      <a className="button" href="/academic-calendar">
                        AIU Calendar
                      </a>
                    </p>
                  </CmsBlock>
                </FlexyTile>
              </div>
            </div>
          </div>
        </div>
      </div>
    </BlockContainer>
  );
}
