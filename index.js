// Update time in milliseconds
function updateTime() {
  const timeElement = document.querySelector('[data-testid="test-user-time"]');
  const currentTime = Date.now();
  timeElement.textContent = `Current time: ${currentTime} ms`;
  timeElement.classList.add("time-update");

  // Remove animation class after animation completes
  setTimeout(() => {
    timeElement.classList.remove("time-update");
  }, 500);
}

// Initialize time and update every second
updateTime();
setInterval(updateTime, 1000);

// Helper function for visually hidden elements (for screen readers)
function addVisuallyHiddenStyles() {
  const style = document.createElement("style");
  style.textContent = `
                .visually-hidden {
                    position: absolute;
                    width: 1px;
                    height: 1px;
                    padding: 0;
                    margin: -1px;
                    overflow: hidden;
                    clip: rect(0, 0, 0, 0);
                    white-space: nowrap;
                    border: 0;
                }
            `;
  document.head.appendChild(style);
}

// Initialize the component
document.addEventListener("DOMContentLoaded", function () {
  addVisuallyHiddenStyles();
});
