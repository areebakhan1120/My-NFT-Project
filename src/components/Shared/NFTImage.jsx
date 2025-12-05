import React from "react";
import { Link } from "react-router-dom";
import Skeleton from "react-loading-skeleton";

const NftImage = ({
  loaded,
  nftId,
  src,
  title,
  height = 250,
  className = "nft__item_preview",
}) => {
  return (
    <Link
      to={loaded ? `/item-details/${nftId}` : "#"}
      className={className}
      style={{ display: "block", height }}
    >
      {!loaded ? (
        <Skeleton
          width="100%"
          height="100%"
          style={{ borderRadius: 8, display: "block" }}
        />
      ) : (
        <img
          src={src}
          className={`lazy ${className}`}
          alt={title}
          style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 8 }}
        />
      )}
    </Link>
  );
};

export default NftImage;
