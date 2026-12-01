import { Fragment } from "react";
import { latestNews } from "@/lib/news";
import { BlockContainer } from "./CmsBlock";

export function WhatsNew() {
  return (
    <BlockContainer id={216147}>
      <div id="216147" className="block block_id-216147 block_type__whats-new">
        <div className="block__bg-img"></div>

        <div className="page_frame">
          <div className="ten-col center tAc">
            <h2>
              <a href="/news">What&apos;s New</a>
            </h2>
          </div>
        </div>
        <div className="page_frame group alty">
          {latestNews.map((item) => (
            <Fragment key={item.href}>
              <div className="newsies">
                <div className="userBG lazy" style={{ backgroundImage: `url("${item.image}")` }}>
                  <a href={item.href}>
                    <div className="ratio"></div>
                  </a>
                </div>
                <h3 style={{ borderBottom: "0 solid transparent" }}>
                  <a href={item.href}>{item.title}</a>
                </h3>
              </div>{" "}
            </Fragment>
          ))}
        </div>
      </div>
    </BlockContainer>
  );
}
