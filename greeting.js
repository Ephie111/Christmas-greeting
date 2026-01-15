
  const snowContainer = document.getElementById("snowflakes");

  function createSnowflake() {
    const snowflake = document.createElement("div");
    snowflake.innerHTML = "❄";


    snowflake.style.position = "absolute";
    snowflake.style.color = "white";
    snowflake.style.fontSize = Math.random() * 10 + 10 + "px";
    snowflake.style.left = Math.random() * window.innerWidth + "px";
    snowflake.style.top = "-20px";
    snowflake.style.opacity = Math.random();
    snowflake.style.animation = "fall linear";

    
    const duration = Math.random() * 5 + 5;
    snowflake.style.animationDuration = duration + "s";

    snowContainer.appendChild(snowflake);

  
    setTimeout(() => {
      snowflake.remove();
    }, duration * 1000);
  }

  
  setInterval(createSnowflake, 200);

