
import { Link } from "react-router-dom";
import AuthorImage from "../../images/author_thumbnail.jpg";
import { useEffect, useState } from "react";


const API_URL = "https://us-central1-nft-cloud-functions.cloudfunctions.net/topSellers";

const SkeletonSeller = () => {
  return (
    <li>
      <div className="author_list_pp">
        <div className="skeleton skeleton-avatar"></div>
      </div>
      <div className="author_list_info">
        <div className="skeleton skeleton-line"></div>
        <div className="skeleton skeleton-line skeleton-line-short"></div>
      </div>
    </li>
  );
};

const TopSellers = () => {
  const [sellers, setSellers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSellers = async () => {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error(`API Error: ${response.status}`);
        } 
        const data = await response.json();
        console.log(data);
        setSellers(data);
      } catch (error) {
        console.error("Error fetching top sellers:", error);
        setError("Error fetching top sellers.", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSellers();
  }, []);

   return (
    <section id="section-popular" className="pb-5">
      <style>{`
        #section-popular .skeleton {
          background: linear-gradient(90deg, #eee 25%, #f5f5f5 37%, #eee 63%);
          background-size: 400% 100%;
          animation: skeleton-shimmer 1.4s ease infinite;
        }

        #section-popular .skeleton-avatar {
          width: 50px;
          height: 50px;
          border-radius: 50%;
        }

        #section-popular .skeleton-line {
          width: 110px;
          height: 12px;
          border-radius: 6px;
          margin-bottom: 8px;
        }

        #section-popular .skeleton-line-short {
          width: 60px;
        }

        @keyframes skeleton-shimmer {
          0% { background-position: 100% 50%; }
          100% { background-position: 0 50%; }
        }
      `}</style>

      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center">
              <h2>Top Sellers</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>

          <div className="col-md-12">
            {error && <p className="text-center">Error: {error}</p>}

            {!error && (
              <ol className="author_list">
                {loading
                  ? Array.from({ length: 12 }).map((_, index) => (
                      <SkeletonSeller key={index} />
                    ))
                  : sellers.map((seller, index) => (
                      <li key={seller.id || seller.authorId || index}>
                        <div className="author_list_pp">
                          <Link to={`/author/${seller.authorId}`}>
                            <img
                              className="lazy pp-author"
                              src={seller.authorImage || AuthorImage}
                              alt={seller.authorName || "Author"}
                            />
                            <i className="fa fa-check"></i>
                          </Link>
                        </div>
                        <div className="author_list_info">
                          <Link to={`/author/${seller.authorId}`}>
                            {seller.authorName}
                          </Link>
                          <span>{seller.price} ETH</span>
                        </div>
                      </li>
                    ))}
              </ol>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopSellers;
