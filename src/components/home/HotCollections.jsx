import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const API_URL =
  "https://us-central1-nft-cloud-functions.cloudfunctions.net/hotCollections";

// Previous Arrow
const PrevArrow = ({ className, style, onClick }) => (
  <button
    type="button"
    className={`${className} slick-arrow-custom slick-prev-custom`}
    style={style}
    onClick={onClick}
    aria-label="Previous"
  >
    &#8249;
  </button>
);

// Next Arrow
const NextArrow = ({ className, style, onClick }) => (
  <button
    type="button"
    className={`${className} slick-arrow-custom slick-next-custom`}
    style={style}
    onClick={onClick}
    aria-label="Next"
  >
    &#8250;
  </button>
);

const HotCollections = () => {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCollections = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error(`API Error: ${response.status}`);
        }
        const data = await response.json();
        setCollections(data);
      } catch (err) {
        console.error("Error fetching hot collections:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCollections();
  }, []);

  const settings = {
    dots: true,
    infinite: collections.length > 4,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: true,
    autoplay: false,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    responsive: [
      {
        breakpoint: 1200,
        settings: { slidesToShow: 3, slidesToScroll: 1 },
      },
      {
        breakpoint: 992,
        settings: { slidesToShow: 2, slidesToScroll: 1 },
      },
      {
        breakpoint: 576,
        settings: { slidesToShow: 1, slidesToScroll: 1 },
      },
    ],
  };

  return (
    <section id="section-collections" className="no-bottom">
      <style>{`
        #section-collections .slick-arrow-custom {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 10;
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: #ffffff;
          border: 1px solid #e5e5e5;
          color: #222222;
          font-size: 30px;
          font-weight: 300;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 3px 12px rgba(0, 0, 0, 0.10);
          transition: all 0.2s ease;
        }

        #section-collections .slick-arrow-custom:hover {
          background: #f7f7f7;
          box-shadow: 0 5px 16px rgba(0, 0, 0, 0.15);
        }

        #section-collections .slick-prev-custom {
          left: -25px;
        }

        #section-collections .slick-next-custom {
          right: -25px;
        }

        #section-collections .slick-arrow-custom::before {
          display: none;
        }

        @media (max-width: 576px) {
          #section-collections .slick-prev-custom {
            left: -10px;
          }
          #section-collections .slick-next-custom {
            right: -10px;
          }
        }
      `}</style>

      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center">
              <h2>Hot Collections</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>

          <div className="col-lg-12">
            {loading && <p className="text-center">Loading hot collections...</p>}

            {error && <p className="text-center">Error: {error}</p>}

            {!loading && !error && collections.length === 0 && (
              <p className="text-center">No hot collections found.</p>
            )}

            {!loading && !error && collections.length > 0 && (
              <Slider {...settings}>
                {collections.map((collection, index) => (
                  <div key={collection.id || index}>
                    <div className="nft_coll mx-2">
                      <div className="nft_wrap">
                        <Link to={`/item-details/${collection.nftId}`}>
                          <img
                            src={collection.nftImage}
                            className="lazy img-fluid"
                            alt={collection.title || "NFT collection"}
                          />
                        </Link>
                      </div>
                      <div className="nft_coll_pp">
                        <Link to={`/author/${collection.authorId}`}>
                          <img
                            className="lazy pp-coll"
                            src={collection.authorImage}
                            alt={collection.authorName || "Author"}
                          />
                        </Link>
                        <i className="fa fa-check"></i>
                      </div>
                      <div className="nft_coll_info">
                        <Link to="/explore">
                          <h4>{collection.title}</h4>
                        </Link>
                        <span>{collection.code}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </Slider>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HotCollections;