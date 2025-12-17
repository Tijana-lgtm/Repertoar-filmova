import React from "react";
import "./Movie.css";


const Movie = (props) => {
  return(
    <div className="container">
      <div className="img">
        <img className="movie-img" src={props.image} alt={props.title} />
      </div>
      <div className="info">
        <span>{props.title}, </span>
        <span>Sala: {props.hall}, </span>
        <span>Cena: {props.price} din</span>
      </div>
    </div>
  );
};
export default Movie;