document.addEventListener("DOMContentLoaded", () => {
  const fetchButton = document.getElementById("fetchMessageBtn");
  const messageDiv = document.getElementById("backendMessage");

  fetchButton.addEventListener("click", async () => {
    try {
      const response = await fetch("http://localhost:5001/api/message");

      // Check if the request was successful
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Parse the JSON response
      const data = await response.json();

      // Display the message from the backend
      messageDiv.innerHTML = `Backend says: <strong>${data.message}</strong><br>Timestamp: ${data.timestamp}`;
      console.log("Message from backend:", data.message);
    } catch (error) {
      console.error("Error fetching message:", error);
      messageDiv.innerHTML = `<p style="color: red;">Error fetching message: ${error.message}</p>`;
    }
  });
});
