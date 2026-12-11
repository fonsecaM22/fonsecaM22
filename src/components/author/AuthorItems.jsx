import React from "react";
import { Link } from "react-router-dom";
import AuthorImage from "../../images/author_thumbnail.jpg";

const SkeletonItem = () => (
  <div className="col-lg-3 col-md-6 col-sm-6 col-xs-12">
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

const AuthorItems = ({
  items = [],
  authorId,
  authorImage,
  authorName,
  loading = false,
  error = null,
}) => {
  return (
    <div className="de_tab_content">
      <style>{`
        .tab-1 .skeleton {
          background: linear-gradient(90deg, #eee 25%, #f5f5f5 37%, #eee 63%);
          background-size: 400% 100%;
          animation: skeleton-shimmer 1.4s ease infinite;
        }
        .tab-1 .skeleton-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
        }
        .tab-1 .skeleton-image {
          width: 100%;
          aspect-ratio: 1 / 1;
          border-radius: 8px;
        }
        .tab-1 .skeleton-line {
          width: 70%;
          height: 14px;
          border-radius: 6px;
          margin-top: 12px;
        }
        .tab-1 .skeleton-line-short {
          width: 40%;
        }
        @keyframes skeleton-shimmer {
          0% { background-position: 100% 50%; }
          100% { background-position: 0 50%; }
        }
      `}</style>

      <div className="tab-1">
        <div className="row">
          {loading &&
            Array.from({ length: 8 }).map((_, index) => (
              <SkeletonItem key={index} />
            ))}

          {error && <p className="text-center text-danger">Error: {error}</p>}

          {!loading && !error && items.length === 0 && (
            <p className="text-center">No items found.</p>
          )}

          {!loading &&
            !error &&
            items.map((item) => (
              <div
                className="col-lg-3 col-md-6 col-sm-6 col-xs-12"
                key={item.id}
              >
                <div className="nft__item">
                  <div className="author_list_pp">
                    <Link to={`/author/${authorId}`}>
                      <img
                        className="lazy"
                        src={authorImage || AuthorImage}
                        alt={authorName || "Author"}
                      />
                      <i className="fa fa-check"></i>
                    </Link>
                  </div>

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
                    <div className="nft__item_price">{item.price} ETH</div>
                    <div className="nft__item_like">
                      <i className="fa fa-heart"></i>
                      <span>{item.likes}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default AuthorItems;