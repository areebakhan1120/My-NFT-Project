import React from "react";
import { Link } from "react-router-dom";
import Skeleton from "react-loading-skeleton";


const AuthorAvatar = ({ loaded, id, image, name, className = "pp-author" }) => (
  <div className="author_list_pp">
    {!loaded ? (
 <Skeleton circle height={50} width={50} />
    ) : (
      <Link to={`/author/${id}`}>
        <img className={`lazy ${className}`} src={image} alt={name} />
        <i className="fa fa-check"></i>
      </Link>
    )}
  </div>
);

export default AuthorAvatar;