import React from "react";
import { Link } from "react-router-dom";
import Skeleton from "react-loading-skeleton";


const NftInfo = ({ loaded, item }) => {
  return (
    <div className="nft__item_info">
      {!loaded ? (
        <Skeleton width={100} height={20} />
      ) : (
        <>
          <Link to={`/item-details/${item.nftId}`}>
            <h4>{item.title}</h4>
          </Link>

          <div className="nft__item_price">{item.price} ETH</div>

          {item.likes !== undefined && (
            <div className="nft__item_like">
              <i className="fa fa-heart"></i>
              <span>{item.likes}</span>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default NftInfo;