      let count = document.getElementById("count");
      let startBtn = document.getElementById("start");
      let stopBtn = document.getElementById("stop");
      let clearBtn = document.getElementById("clear");
      let restartBtn = document.getElementById("restart");
      let getTimeBtn = document.getElementById("getTime");

      let seconds = 0;
      let intervalID = null;

      function startTimer() {
        if (intervalID === null) {
          intervalID = setInterval(() => {
            seconds++;
            count.innerText = seconds;
          }, 1000);
        }
      }

      startBtn.addEventListener("click", () => {
        //logic to start the timer
        startTimer();
      });

      stopBtn.addEventListener("click", () => {
        //logic to stop the timer
        clearInterval(intervalID);
        intervalID = null;
      });

      getTimeBtn.addEventListener("click", () => {
        //logic to get the current time
        let msg = document.createElement("div");
        msg.innerText = `The Stop Time is ${seconds} seconds`;
        messageBox.appendChild(msg);
      });
      clearBtn.addEventListener("click", () => {
        messageBox.innerHTML = ""; // sab messages clear
      });

      restartBtn.addEventListener("click", () => {
        //logic to restart the timer
        clearInterval(intervalID);
        seconds = 0;
        count.innerText = seconds;
        intervalID = null;
        startTimer();
      });
    