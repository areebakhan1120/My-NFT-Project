import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Skeleton from "react-loading-skeleton";
import AuthorAvatar from "../Shared/AuthorAvatar";


const TopSellers = () => {
  const [collections, setCollections] = useState([]);
  const [loaded, setLoaded] = useState(false);



  useEffect(() => {
    axios
      .get("https://us-central1-nft-cloud-functions.cloudfunctions.net/topSellers")
      .then((res) => {
        setCollections(res.data);
        setLoaded(true);
      });
  }, []);

    const list = loaded ? collections : Array(12).fill({});

  return (
    <section id="section-popular" className="pb-5">
      <div className="container">
        <div className="row" data-aos="fade-in" data-aos-duration="1000">
          <div className="col-lg-12">
            <div className="text-center">
              <h2>Top Sellers</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>
             <div className="col-md-12">
            <ol className="author_list">
              {list.map((item, index) => (
                <li key={index}>
                  <AuthorAvatar
                    loaded={loaded}
                    id={item.authorId}
                    image={item.authorImage}
                    name={item.authorName}
                    className="pp-author"
                  />

                  <div className="author_list_info">
                    {!loaded ? (
                      <Skeleton width={100} />
                    ) : (
                      <Link to={`/author/${item.authorId}`}>{item.authorName}</Link>
                    )}
                    <span>{item.price} ETH</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopSellers;
