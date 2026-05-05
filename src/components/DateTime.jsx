import React, { useState, useEffect } from "react";

const DateTime = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const weekday = time.toLocaleDateString("en-US", { weekday: "short" });
  const month = time.toLocaleDateString("en-US", { month: "short" });
  const day = time.getDate();
  const currentTime = time.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  const formatted = `${weekday} ${month} ${day} ${currentTime}`;

  return (
    <h2>{formatted}</h2>
  );
};

export default DateTime;


