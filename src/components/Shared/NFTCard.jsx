import React from "react";
import AuthorAvatar from "./AuthorAvatar";
import NftImage from "../Shared/NFTImage";
import NftInfo from "../Shared/NFTInfo";

const NftCard = ({ loaded, item = {}, countdown = null, imageHeight }) => {
  return (
    <div className="nft__item">
      <AuthorAvatar
        loaded={loaded}
        id={item.authorId}
        image={item.authorImage}
        name={item.authorName || item.creator}
      />

      {countdown && loaded && <div className="de_countdown">{countdown}</div>}

   
      <div className="nft__item_wrap" style={{ height: imageHeight || 300 }}>
        <NftImage
          loaded={loaded}
          nftId={item.nftId}
          src={item.nftImage}
          title={item.title}
          height={imageHeight || 300}
        />
      </div>

      <NftInfo loaded={loaded} item={item} />
    </div>
  );
};

export default NftCard;
