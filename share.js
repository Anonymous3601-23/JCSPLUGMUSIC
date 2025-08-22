// share.js

// --- Supabase client import ---
import { supabase } from "./supabase.js";

// Grab elements
const downloadsContainer = document.getElementById("downloads");

// Get share ID from URL
const urlParams = new URLSearchParams(window.location.search);
const shareId = urlParams.get("id");

// Load shared files
async function loadSharedFiles() {
  if (!shareId) {
    downloadsContainer.innerHTML = "<p>No share ID provided.</p>";
    return;
  }

  // Fetch from Supabase (replace with your table/bucket setup)
  const { data, error } = await supabase
    .from("shared_links")
    .select("files")
    .eq("id", shareId)
    .single();

  if (error || !data) {
    downloadsContainer.innerHTML = "<p>Files not found.</p>";
    return;
  }

  const files = data.files || [];

  downloadsContainer.innerHTML = "";
  files.forEach((file) => {
    const box = document.createElement("div");
    box.className = "file-box";

    const fileName = document.createElement("div");
    fileName.className = "file-name";
    fileName.textContent = file.name;

    const link = document.createElement("a");
    link.href = file.url;
    link.target = "_blank";
    link.className = "download-btn";
    link.textContent = "Download";

    box.appendChild(fileName);
    box.appendChild(link);
    downloadsContainer.appendChild(box);
  });
}

// Snowflake spawner
function spawnSnowflakes() {
  setInterval(() => {
    const snowflake = document.createElement("div");
    snowflake.className = "snowflake";
    snowflake.textContent = "❄";
    snowflake.style.left = Math.random() * window.innerWidth + "px";
    snowflake.style.fontSize = Math.random() * 20 + 10 + "px";
    snowflake.style.opacity = Math.random();

    const duration = Math.random() * 5 + 5; // 5–10s fall speed
    snowflake.style.animationDuration = duration + "s";

    document.body.appendChild(snowflake);

    // Remove after falling
    setTimeout(() => snowflake.remove(), duration * 1000);
  }, 300); // New snowflake every 0.3s
}

// Initialize page
loadSharedFiles();
spawnSnowflakes();
