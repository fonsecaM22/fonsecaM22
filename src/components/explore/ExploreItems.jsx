import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const API_URL =
  "https://us-central1-nft-cloud-functions.cloudfunctions.net/explore";

const SkeletonItem = () => (
  <div
    className="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12"
    style={{ display: "block", backgroundSize: "cover" }}
  >
    <div className="nft__item">
      <div className="author_list_pp">
        <div className="skeleton skeleton-avatar"></div>
      </div>
      <div className="nft__item_wrap">
        <div className="skeleton skeleton-image"></div>
      </div>
      <div className="nft__item_info">
        <div className="skeleton skeleton-line"></div>
        <div className="skeleton skeleton-line skeleton-line-short"></div>
      </div>
    </div>
  </div>
);

const ExploreItems = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentTime, setCurrentTime] = useState(Date.now());
  const [filter, setFilter] = useState("");
  const [visibleItems, setVisibleItems] = useState(8);

  useEffect(() => {
    let ignore = false;

    const fetchItems = async () => {
      setLoading(true);
      setError(null);
      try {
        const url = filter ? `${API_URL}?filter=${filter}` : API_URL;
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`API Error: ${response.status}`);
        }
        const data = await response.json();
        if (!ignore) {
          setItems(data);
          setVisibleItems(8);
        }
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    fetchItems();
    return () => {
      ignore = true;
    };
  }, [filter]);

  // Live countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(Date.now());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const calculateRemainingTime = (expiryDate) => {
    const remainingTime = expiryDate - currentTime;
    if (remainingTime <= 0) {
      return "0h 0m 0s";
    }
    const hours = Math.floor(remainingTime / (1000 * 60 * 60));
    const minutes = Math.floor((remainingTime % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((remainingTime % (1000 * 60)) / 1000);
    return `${hours}h ${minutes}m ${seconds}s`;
  };

  const handleLoadMore = () => {
    setVisibleItems((prev) => prev + 4);
  };

  return (
    <>
      <style>{`
        .d-item .skeleton {
          background: linear-gradient(90deg, #eee 25%, #f5f5f5 37%, #eee 63%);
          background-size: 400% 100%;
          animation: skeleton-shimmer 1.4s ease infinite;
        }

        .d-item .skeleton-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
        }

        .d-item .skeleton-image {
          width: 100%;
          aspect-ratio: 1 / 1;
          border-radius: 8px;
        }

        .d-item .skeleton-line {
          width: 70%;
          height: 14px;
          border-radius: 6px;
          margin-top: 12px;
        }

        .d-item .skeleton-line-short {
          width: 40%;
        }

        @keyframes skeleton-shimmer {
          0% { background-position: 100% 50%; }
          100% { background-position: 0 50%; }
        }
      `}</style>

      <div>
        <select
          id="filter-items"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="">Default</option>
          <option value="price_low_to_high">Price, Low to High</option>
          <option value="price_high_to_low">Price, High to Low</option>
          <option value="likes_high_to_low">Most liked</option>
        </select>
      </div>

      {loading &&
        Array.from({ length: visibleItems }).map((_, index) => (
          <SkeletonItem key={index} />
        ))}

      {error && <p className="text-center text-danger">Error: {error}</p>}

      {!loading &&
        !error &&
        items.slice(0, visibleItems).map((item) => (
          <div
            key={item.id}
            className="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12"
            style={{ display: "block", backgroundSize: "cover" }}
          >
            <div className="nft__item">
              <div className="author_list_pp">
                <Link
                  to={`/author/${item.authorId}`}
                  data-bs-toggle="tooltip"
                  data-bs-placement="top"
                >
                  <img className="lazy" src={item.authorImage} alt="" />
                  <i className="fa fa-check"></i>
                </Link>
              </div>

              {item.expiryDate && (
                <div className="de_countdown">
                  {calculateRemainingTime(item.expiryDate)}
                </div>
              )}

              <div className="nft__item_wrap">
                <div className="nft__item_extra">
                  <div className="nft__item_buttons">
                    <button>Buy Now</button>
                    <div className="nft__item_share">
                      <h4>Share</h4>
                      <a href="" target="_blank" rel="noreferrer">
                        <i className="fa fa-facebook fa-lg"></i>
                      </a>
                      <a href="" target="_blank" rel="noreferrer">
                        <i className="fa fa-twitter fa-lg"></i>
                      </a>
                      <a href="">
                        <i className="fa fa-envelope fa-lg"></i>
                      </a>
                    </div>
                  </div>
                </div>
                <Link to={`/item-details/${item.id}`}>
                  <img
                    src={item.nftImage}
                    className="lazy nft__item_preview"
                    alt={item.title}
                  />
                </Link>
              </div>

              <div className="nft__item_info">
                <Link to={`/item-details/${item.id}`}>
                  <h4>{item.title}</h4>
                </Link>
                <div className="nft__item_price">{item.price} ETH</div>
                <div className="nft__item_like">
                  <i className="fa fa-heart"></i>
                  <span>{item.likes}</span>
                </div>
              </div>
            </div>
          </div>
        ))}

      {!loading && !error && visibleItems < items.length && (
        <div className="col-md-12 text-center">
          <button
            type="button"
            id="loadmore"
            className="btn-main lead"
            onClick={handleLoadMore}
          >
            Load more
          </button>
        </div>
      )}
    </>
  );
};

export default ExploreItems;

