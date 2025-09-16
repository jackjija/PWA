// Register Service Worker
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js")
    .then(reg => console.log("Service Worker registered:", reg))
    .catch(err => console.error("SW registration failed:", err));
}

document.getElementById("btn").addEventListener("click", () => {
  alert("PWA Button Clicked 🚀");
});
