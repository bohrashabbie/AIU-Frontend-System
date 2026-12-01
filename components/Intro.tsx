import { BlockContainer, CmsBlock } from "./CmsBlock";

export function Intro() {
  return (
    <BlockContainer id={232547}>
      <div
        id="232547"
        className="block block_id-232547 block_type__two-column-alt background-position__center "
      >
        <div
          className="screen lazy"
          style={{ backgroundImage: 'url("/media/722133/bg_feature.png")' }}
        ></div>
        <div className="page_frame group">
          <div className="ten-col group">
            <CmsBlock id={232547} field="prose">
              <h1>
                <strong>Become a creator,&nbsp;</strong>not just a consumer.
              </h1>
            </CmsBlock>
          </div>

          <div className="nine-col fl">
            <CmsBlock id={232547} field="leadin">
              <h3>
                American International University provides the people of Kuwait with a
                high-quality, internationally-proven American education.
              </h3>
            </CmsBlock>
          </div>

          <div className="col-2 fr ">
            <CmsBlock id={232547} field="rich1">
              <p>
                Founded and led by an experienced team of American educators, we empower our
                students to become creators, not just consumers. Our academic and professional
                programs lead to degrees, creating pathways to success.
              </p>
            </CmsBlock>
          </div>
        </div>
      </div>
    </BlockContainer>
  );
}
