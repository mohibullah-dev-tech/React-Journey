import React from "react";

const app = () => {
  return (
    <div>
      <NetflixSeries />
      <NetflixSeries />
      <NetflixSeries />
      <NetflixSeries />
    </div>
  );
};

const NetflixSeries = () => {
  return (
    <div>
      <div>
      <img src="qot.jpg" alt="qot.jpg"  width="40%" height="40%" />
      <h2>Name; Queen of tears </h2>
      <h3>Rating: 8.2</h3>

      <p>Summary: Lorem ipsum dolor, sit amet consectetur adipisicing elit. Perferendis quidem voluptas eveniet architecto, delectus reprehenderit. Doloremque, error nulla! Corrupti, odit totam magni illum eos reiciendis? Nobis ad recusandae dignissimos sequi!</p>
      </div>
      
    </div>
  );
};
export default app;
