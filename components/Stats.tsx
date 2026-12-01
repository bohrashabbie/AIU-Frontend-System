import type { ReactNode } from "react";
import { BlockContainer, CmsBlock } from "./CmsBlock";

function StatIcon({ src }: { src: string }) {
  return (
    <div className="element__image_lazy element-0 ">
      <div className="cropped-image cropped-image__responsive-wrap">
        <div className="cropped-image__bg-img lazy" data-bg={src}></div>
      </div>{" "}
      <img alt="" className="illustration lazy" loading="lazy" src={src} />
      <div className="image-corner"></div>
    </div>
  );
}

function StatText({ children }: { children: ReactNode }) {
  return <div className="element__text element-1 ">{children}</div>;
}

export function Stats() {
  return (
    <>
      <BlockContainer id={212251}>
        <div
          id="212251"
          className="block block_id-212251  block_type__1-column padding-bottom__normal background-color__light-gray center_columns__yes"
        >
          <div className="block__bg-img"></div>
          <div className="page_frame group">
            <div className="all-cols-wrap ">
              <div className="col-1 ">
                <div className="element__attachment element-0 "></div>
                <div className="element__image_lazy element-1 "></div>
                <div className="element__text element-2 ">
                  <CmsBlock id={212251} field="prose">
                    <h1>
                      <strong>Empower Yourself at AIU:</strong>
                    </h1>
                  </CmsBlock>
                </div>
              </div>
            </div>
          </div>
        </div>
      </BlockContainer>

      <BlockContainer id={212267}>
        <div
          id="212267"
          className="block block_id-212267 columns__3 block_type__3-column padding-top__none background-color__light-gray center_columns__yes"
        >
          <div className="block__bg-img"></div>
          <div className="page_frame group">
            <div className="all-cols-wrap ">
              <div className="col-1 col@tablet col-left@tablet col-left@desktop">
                <StatIcon src="/media/722182/globe_feature.png" />
                <StatText>
                  <CmsBlock id={212267} field="prose">
                    <h1>
                      <strong>+300%</strong>
                    </h1>
                    <h3>
                      Increase in Middle Eastern
                      <br />
                      students transferring to
                      <br />
                      US Universities
                    </h3>
                    <p>Since 2000; Source: US News &amp; World Report</p>
                  </CmsBlock>
                </StatText>
              </div>

              <div className="col-2 col@tablet col-right@tablet col-left@desktop">
                <StatIcon src="/media/722175/school_home.png" />
                <StatText>
                  <CmsBlock id={212267} field="rich1">
                    <h1>
                      <strong>33,797</strong>
                    </h1>
                    <h3>
                      Students from the Middle East are currently enrolled in
                      <br />
                      US universities
                    </h3>
                    <p>Source: IIE, 2016</p>
                  </CmsBlock>
                </StatText>
              </div>

              <div className="col-3 clear@tablet"></div>

              <div className="col-4 col@desktop col-right@desktop">
                <StatIcon src="/media/722189/student_home.png" />
                <StatText>
                  <CmsBlock id={212267} field="rich2">
                    <h1>
                      <strong>9,825</strong>
                    </h1>
                    <h3>
                      Kuwaiti transfer students
                      <br />
                      are currently enrolled
                      <br />
                      in US universities
                    </h3>
                    <p>Source: IIE, 2016</p>
                  </CmsBlock>
                </StatText>
              </div>
            </div>
          </div>
        </div>
      </BlockContainer>
    </>
  );
}

/** Full-width campus photograph with the university logo over it. */
export function LogoBanner() {
  return (
    <BlockContainer id={229576}>
      <div id="229576" className="block block_id-229576 block_type__image-background ">
        <div
          className="screen userBG lazy"
          style={{ backgroundImage: 'url("/images/sites/au2/webp/formbg_feature.jpg.webp")' }}
        ></div>
        <div className="page_frame group">
          <div className="ten-col fr tAr">
            <img alt="" className="lazy" loading="lazy" src="/media/729244/AIU-logo-overimage_home.png" />
            <CmsBlock id={229576} field="leadin" />
          </div>
        </div>
      </div>
    </BlockContainer>
  );
}
