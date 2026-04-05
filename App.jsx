import React from "react";

const app = () => {
  return (
    // <React.Fragment>
    //   <h1>Netflix Series</h1>
    // </React.Fragment>
    <>
      <NetflixSeries />
      <NetflixSeries />
      <NetflixSeries />
      <NetflixSeries />
    </>
  );
};

const NetflixSeries = () => {
const seriesName = "Queen of tears";
const rating = 8.2;
const summary = "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Perferendis quidem voluptas eveniet architecto, delectus reprehenderit. Doloremque, error nulla! Corrupti, odit totam magni illum eos reiciendis? Nobis ad recusandae dignissimos sequi!";
const returnGenre = () => {
const genre = ["Action", "Thriller", "Romance"];
  return genre.join(", ");
};  
return (
    <div>
      <div>
      <img src="qot.jpg" alt="qot.jpg"  width="40%" height="40%" />
      <h2>Name:{seriesName} </h2>
      {/* <h3>Rating:{rating} </h3> */}
      <h3>Rating:{10+2} </h3>

      <p>Summary: {summary}</p>
      <p>Genre: {returnGenre()} </p>
      </div>
      
    </div>
  );
};
export default app;
