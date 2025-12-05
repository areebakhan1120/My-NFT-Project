import React, { useEffect, useState } from "react";
import axios from "axios";
import Carousel from "./Carousel";
import Skeleton from "react-loading-skeleton";
import countdown from "./Countdown";
import NftCard from "../Shared/NFTCard";

const NewItems = () => {
  const [collections, setCollections] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    axios
      .get("https://us-central1-nft-cloud-functions.cloudfunctions.net/newItems")
      .then((res) => {
        setCollections(res.data);
        setLoaded(true);
      })
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  const items = loaded ? collections : Array(4).fill({});

  return (
    <section id="section-items" className="no-bottom">
      <div className="container">
        <div className="row" data-aos="fade-in" data-aos-duration="1000">
          <div className="col-lg-12 text-center">
            <h2>New Items</h2>
            <div className="small-border bg-color-2"></div>
          </div>

         <div className="col-lg-12">
            <div className="carousel-wrapper">
              <Carousel
                items={items}
                slidesToShow={4}
                renderItem={(item) => {
                  const timer = loaded ? countdown(item.expiryDate) : null;
                  return (
                    <div key={item.nftId || Math.random()}>
                      <NftCard loaded={loaded} item={item} countdown={timer} imageHeight={300} />
                    </div>
                    
                  );
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewItems;
