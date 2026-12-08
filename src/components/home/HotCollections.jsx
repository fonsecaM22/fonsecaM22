import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick";

import { getHotCollections } from "../../api/nftapi";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "../../css/hotCollections/HotCollections.css";

const SLIDES_TO_SHOW = 4;

/* Placeholder card with the same structure as a real card,
   so the layout doesn't jump when data arrives */
const SkeletonCard = () => (
  <div className="nft-slide">
    <div className="nft_coll">
      <div className="nft_wrap">
        <div className="skeleton skeleton-banner"></div>
      </div>

      <div className="nft_coll_pp">
        <div className="skeleton skeleton-avatar"></div>
      </div>

      <div className="nft_coll_info">
        <div className="skeleton skeleton-title"></div>
        <div className="skeleton skeleton-code"></div>
      </div>
    </div>
  </div>
);

const HotCollections = () => {
  const [hotCollections, setHotCollections] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCollections = async () => {
      try {
         await new Promise((resolve) => setTimeout(resolve, 1000));
        const data = await getHotCollections();
        setHotCollections(data);
      } catch (error) {
        console.error("Could not load collections:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCollections();
  }, []);

  const settings = {
    dots: false,
    // Infinite looping breaks when there are fewer slides than slidesToShow
    infinite: hotCollections.length > SLIDES_TO_SHOW,
    speed: 500,
    slidesToShow: SLIDES_TO_SHOW,
    slidesToScroll: 1,
    arrows: true,
    autoplay: false,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <section id="section-collections" className="no-bottom">
      <div className="container">
        {/* Section heading */}
        <div className="text-center">
          <h2>Hot Collections</h2>
          <div className="small-border bg-color-2"></div>
        </div>

        {/* Collections carousel */}
        <div className="collections-slider" aria-busy={isLoading}>
          {isLoading ? (
            <div className="collections-skeleton" aria-hidden="true">
              {Array.from({ length: SLIDES_TO_SHOW }, (_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : (
            hotCollections.length > 0 && (
              <Slider {...settings}>
                {hotCollections.map((collection) => (
                  <div className="nft-slide" key={collection.id}>
                    <div className="nft_coll">
                      {/* Main collection image */}
                      <div className="nft_wrap">
                        <Link to="/item-details">
                          <img
                            src={collection.nftImage}
                            alt={collection.title}
                          />
                        </Link>
                      </div>

                      {/* Author image + verified badge */}
                      <div className="nft_coll_pp">
                        <Link to="/author">
                          <img
                            src={collection.authorImage}
                            alt={`${collection.title} author`}
                          />
                        </Link>

                        <span className="verified" aria-hidden="true">
                          <svg viewBox="0 0 24 24" width="13" height="13">
                            <path
                              d="M5 12.5l4.5 4.5L19 7.5"
                              fill="none"
                              stroke="#fff"
                              strokeWidth="3.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </div>

                      {/* Collection information */}
                      <div className="nft_coll_info">
                        <Link to="/explore">
                          <h4>{collection.title}</h4>
                        </Link>

                        <span>ERC-{collection.code}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </Slider>
            )
          )}
        </div>
      </div>
    </section>
  );
};

export default HotCollections;