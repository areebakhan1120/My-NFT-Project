import React, { useEffect, useState } from "react";
import axios from "axios";
import countdown from "../home/Countdown";
import NFTCard from "../Shared/NFTCard";

const ExploreItems = () => {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(8);
  const [sortOption, setSortOption] = useState("");

  const fetchItems = async (filter = "") => {
    setLoading(true);
    try {
      const { data } = await axios.get(
        `https://us-central1-nft-cloud-functions.cloudfunctions.net/explore${filter ? `?filter=${filter}` : ""
        }`
      );
      setCollections(data);
      setVisibleCount(8);
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleSortChange = (e) => {
    const selected = e.target.value;
    setSortOption(selected);
    fetchItems(selected);
  };

  const loadMore = () => setVisibleCount((prev) => prev + 4);

  const visibleItems = collections.slice(0, visibleCount);

  const skeletonCount = 8

  return (
    <>
      <div>
        <select id="filter-items" value={sortOption} onChange={handleSortChange}>
          <option value="">Default</option>
          <option value="price_low_to_high">Price, Low to High</option>
          <option value="price_high_to_low">Price, High to Low</option>
          <option value="likes_high_to_low">Most liked</option>
        </select>
      </div>

      <div className="row" data-aos="fade-in" data-aos-duration="1000">
        {loading
          ? Array.from({ length: skeletonCount }).map((_, i) => (
            <div key={i} className="col-lg-3 col-md-6 col-sm-6 col-xs-12" style={{ display: "block" }}>
              <NFTCard loaded={false} />
            </div>
          ))
          : visibleItems.map((item, index) => (
            <div
              key={index}
              className="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12"
              style={{ display: "block", backgroundSize: "cover" }}
            >
              <NFTCard loaded={true} item={item} countdown={countdown(item.expiryDate)} />
            </div>
          ))}
      </div>

      {!loading && visibleCount < collections.length && (
        <div className="col-md-12 text-center">
          <button onClick={loadMore} id="loadmore" className="btn-main lead">
            Load more
          </button>
        </div>
      )}
    </>
  );
};

export default ExploreItems;
