document.addEventListener("DOMContentLoaded", () => {
  const fetchButton = document.getElementById("fetchMessageBtn");
  const messageDiv = document.getElementById("backendMessage");

  fetchButton.addEventListener("click", async () => {
    try {
      const response = await fetch("http://localhost:5001/api/message");

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      messageDiv.innerHTML = `Backend: <strong>${data.message}</strong>`;
      console.log("Message from backend:", data.message);
    } catch (error) {
      console.error("Error fetching message:", error);
      messageDiv.innerHTML = `<p style="color: red;">Error fetching message: ${error.message}</p>`;
    }
  });
});