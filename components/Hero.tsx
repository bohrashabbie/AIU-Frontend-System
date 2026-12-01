import { BlockContainer } from "./CmsBlock";
import { HeroLinks, HeroSlider } from "./HeroSlider";

type Slide = {
  id: number;
  thumb: string;
  src: string;
  srcSet?: string;
};

const responsive = (base: string) =>
  `${base}_feature.jpg 1400w, ${base}_home.jpg 800w, ${base}_teaser.jpg 500w`;

const slides: Slide[] = [
  {
    id: 723939,
    thumb: "/media/723939/AIC-hero2_thumb.jpg",
    src: "/images/sites/au2/webp/AIC-hero2_feature.jpg.webp",
  },
  ...[
    { id: 723953, base: "/media/723953/AIC-hero4" },
    { id: 723960, base: "/media/723960/AIC-hero5" },
    { id: 723967, base: "/media/723967/AIC-hero3" },
  ].map(({ id, base }) => ({
    id,
    thumb: `${base}_thumb.jpg`,
    src: `${base}_feature.jpg`,
    srcSet: responsive(base),
  })),
];

export function Hero() {
  return (
    <BlockContainer id={212612}>
      <div
        id="212612"
        className="block block_id-212612 crop-photos__yes captions__yes full-bleed__yes padding-bottom__none padding-top__none block_type__slider-hero arrows__hide auto-play__yes"
      >
        <div className="block__bg-img"></div>
        <div className="page_frame group">
          <div className="all-cols-wrap ">
            <div className="col-1 ">
              <div className="element__hero_slider element-0 ">
                <HeroSlider>
                  {slides.map((slide, index) => (
                    <div className="slide" data-thumb={slide.thumb} key={slide.id}>
                      <div className="cropped-image cropped-image__responsive-wrap">
                        <img
                          alt=""
                          loading={index === 0 ? undefined : "lazy"}
                          src={slide.src}
                          srcSet={slide.srcSet}
                        />
                      </div>
                      <div
                        className="content_image_caption  bizango_cms bizango_cms_image bizango_image_caption content_image_caption"
                        id={`image_${slide.id}_caption`}
                      >
                        <h1>The Authentic American Opportunity</h1>
                        <h2>Empower yourself at AIU.</h2>
                      </div>
                    </div>
                  ))}
                </HeroSlider>
                <HeroLinks />
              </div>
            </div>
          </div>
        </div>
      </div>
    </BlockContainer>
  );
}
