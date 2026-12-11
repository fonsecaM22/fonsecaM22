
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const API_URL =
  "https://us-central1-nft-cloud-functions.cloudfunctions.net/newItems";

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

const NewItems = () => {
  const [newItems, setNewItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentTime, setCurrentTime] = useState(Date.now());

  // Fetch NFT data
  useEffect(() => {
    const fetchNewItems = async () => {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error(`API Error: ${response.status}`);
        }

        const data = await response.json();
        setNewItems(data);
      } catch (err) {
        console.error("Error fetching NFTs:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchNewItems();
  }, []);

  // Live countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(Date.now());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Calculate countdown
  const getCountdown = (expiryDate) => {
    const difference = expiryDate - currentTime;

    if (difference <= 0) return "Expired";

    const hours = Math.floor(
      (difference % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
      (difference % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
      (difference % (1000 * 60)) / 1000
    );

    return `${hours}h ${minutes}m ${seconds}s`;
  };

  // Carousel settings
  const settings = {
    dots: true,
    infinite: newItems.length > 4,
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
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  if (loading) {
    return <p className="text-center">Loading new items...</p>;
  }

  if (error) {
    return <p className="text-center">Error: {error}</p>;
  }

  return (
    <>
      <style>{`
        #section-items .slick-arrow-custom {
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

        #section-items .slick-arrow-custom:hover {
          background: #f7f7f7;
          box-shadow: 0 5px 16px rgba(0, 0, 0, 0.15);
        }

        #section-items .slick-prev-custom {
          left: -25px;
        }

        #section-items .slick-next-custom {
          right: -25px;
        }

        #section-items .slick-arrow-custom::before {
          display: none;
        }

        @media (max-width: 576px) {
          #section-items .slick-prev-custom {
            left: -10px;
          }

          #section-items .slick-next-custom {
            right: -10px;
          }
        }
      `}</style>

      <section id="section-items" className="no-bottom">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="text-center">
                <h2>New Items</h2>
                <div className="small-border bg-color-2"></div>
              </div>
            </div>

            <div className="col-lg-12">
              {newItems.length > 0 ? (
                <Slider {...settings}>
                  {newItems.map((item) => (
                    <div key={item.id}>
                      <div className="nft__item mx-2">
                        <div className="author_list_pp">
                          <Link
                            to={`/author/${item.authorId}`}
                            title={`Creator: ${item.authorId}`}
                          >
                            <img
                              src={item.authorImage}
                              alt="NFT Creator"
                            />
                            <i className="fa fa-check"></i>
                          </Link>
                        </div>

                        <div className="de_countdown">
                          {getCountdown(item.expiryDate)}
                        </div>

                        <div className="nft__item_wrap">
                          <div className="nft__item_extra">
                            <div className="nft__item_buttons">
                              <button>Buy Now</button>
                            </div>
                          </div>

                          <Link to={`/item-details/${item.nftId}`}>
                            <img
                              src={item.nftImage}
                              className="lazy nft__item_preview"
                              alt={item.title}
                            />
                          </Link>
                        </div>

                        <div className="nft__item_info">
                          <Link to={`/item-details/${item.nftId}`}>
                            <h4>{item.title}</h4>
                          </Link>

                          <div className="nft__item_price">
                            {item.price} ETH
                          </div>

                          <div className="nft__item_like">
                            <i className="fa fa-heart"></i>
                            <span>{item.likes}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </Slider>
              ) : (
                <p className="text-center">
                  No new items found.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default NewItems;
