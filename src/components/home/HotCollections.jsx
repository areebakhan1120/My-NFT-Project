import React, { useEffect, useState } from "react";
import axios from "axios";
import Carousel from "./Carousel";
import Skeleton from "react-loading-skeleton";

const HotCollections = () => {
  const [collections, setCollections] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    axios
      .get("https://us-central1-nft-cloud-functions.cloudfunctions.net/hotCollections")
      .then((res) => {
        setCollections(res.data);
        setLoaded(true);
      });
  }, []);

  return (
    <section id="section-collections" className="no-bottom">
      <div className="container">
        <div className="row" data-aos="fade-in" data-aos-duration="1000">
          <div className="col-lg-12 text-center">
            <h2>Hot Collections</h2>
            <div className="small-border bg-color-2"></div>
          </div>

          <div className="col-lg-12">
            <div className="carousel-wrapper">
              <Carousel
                items={loaded ? collections : Array(4).fill({})}
                slidesToShow={4}
                renderItem={(item) => (
                  <div className="nft_coll" key={item.nftId || Math.random()}>

                    {/* IMAGE */}
                    <div className="nft__wrap" style={{ height: 200, overflow: "hidden" }}>
                      {!loaded ? (
                        <Skeleton width="100%" height="100%" />
                      ) : (
                        <a href={`/item-details/${item.nftId}`}>
                          <img
                            src={item.nftImage}
                            className="lazy img-fluid"
                            alt={item.title}
                          />
                        </a>
                      )}
                    </div>

                    {/* AUTHOR AVATAR FIXED */}
                    <div className="nft_coll_pp">
                      {!loaded ? (
                        <Skeleton circle height={50} width={50} />
                      ) : (
                        <>
                          <a href={`/author/${item.authorId}`}>
                            <img
                              className="lazy pp-coll"
                              src={item.authorImage}
                              alt={item.creator}
                            />
                          </a>
                          <i className="fa fa-check"></i>
                        </>
                      )}
                    </div>

                    {/* TEXT INFO FIXED */}
                    <div className="nft_coll_info">
                      {!loaded ? (
                        <>
                          <Skeleton width={120} height={20} />
                          <Skeleton width={80} height={15} style={{ marginTop: 6 }} />
                        </>
                      ) : (
                        <>
                          <a href="/explore">
                            <h4>{item.title}</h4>
                          </a>
                          <span>ERC-{item.code}</span>
                        </>
                      )}
                    </div>

                  </div>
                )}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HotCollections;
