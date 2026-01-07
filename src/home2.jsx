import React, { useState } from "react";

const Home2component = () => {
  const [count, setcuont] = useState(0);
  function increament() {
    setcuont(count + 1);
  }
  function decreament() {
    if (count > 0) setcuont(count - 1);
  }

  return (
    <div>
      <p>count:{count} </p>
      <button onClick={increament}>+</button>
      <button onClick={decreament}>-</button>
    </div>
  );
};

export default Home2component;
