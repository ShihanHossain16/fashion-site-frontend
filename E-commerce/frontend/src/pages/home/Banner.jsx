import React from "react";
import { Link } from "react-router";
import bannerImg from "../../assets/header.png";

const Banner = () => {
  return (
    <div className="section__container header__container">
      <div className=" header__content z-30">
        <h4 className="uppercase">Up to 20% discount on</h4>
        <h1>Girl's Fashsion</h1>
        <p>
          Discover the latest trends and express ypur unique style with our
          women's fashsion website. Explore a curated collection of clothing
          ,accesories and footwear that caters to every taste and occasion.
        </p>
        <button className="btn">
          <Link to="/shop">EXPLORE NOW</Link>
        </button>
      </div>

      <div className="header__image">
        <img src={bannerImg} alt="banner image" />
      </div>
    </div>
  );
};

export default Banner;
