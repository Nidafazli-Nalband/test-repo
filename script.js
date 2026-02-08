async function sendMessage() {
  const inputField = document.getElementById("user-input");
  const userMessage = inputField.value.trim();
  if (!userMessage) return;

  const chatBox = document.getElementById("chat-box");

  // Display user message
  chatBox.innerHTML += `<p class="user">You: ${userMessage}</p>`;
  inputField.value = "";

  try {
    const response = await fetch("http://localhost:3000/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: userMessage })
    });

    const data = await response.json();
    const botReply = data.reply;

    // Display bot reply
    chatBox.innerHTML += `<p class="bot">Bot: ${botReply}</p>`;
    chatBox.scrollTop = chatBox.scrollHeight;
  } catch (error) {
    chatBox.innerHTML += `<p class="bot">Error: ${error.message}</p>`;
  }
}
