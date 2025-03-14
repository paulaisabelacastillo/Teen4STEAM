/*document.addEventListener("DOMContentLoaded", function () {
    const chatBox = document.getElementById("chat-box");
    const userInput = document.getElementById("user-input");
    const sendBtn = document.getElementById("send-btn");

    sendBtn.addEventListener("click", sendMessage);
    userInput.addEventListener("keypress", function (event) {
        if (event.key === "Enter") {
            sendMessage();
        }
    });

    async function sendMessage() {
        const message = userInput.value.trim();
        if (message === "") return;

        addMessage("user", message);
        userInput.value = "";

        addMessage("bot", "🤖 Pensando...");

        try {
            const botResponse = await getChatGPTResponse(message);

            document.querySelector(".bot-message:last-child").remove();
            addMessage("bot", botResponse);
        } catch (error) {
            addMessage("bot", "⚠ No se pudo conectar con ChatGPT.");
            console.error("Error en la API:", error);
        }
    }

    function addMessage(sender, text) {
        const messageElement = document.createElement("p");
        messageElement.classList.add(sender === "bot" ? "bot-message" : "user-message");
        messageElement.textContent = text;
        chatBox.appendChild(messageElement);
        chatBox.scrollTop = chatBox.scrollHeight;
    }

    async function getChatGPTResponse(userMessage) {
        const apiKey = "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"; 
        const apiUrl = "https://api.openai.com/v1/chat/completions";

        try {
            const response = await fetch(apiUrl, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${apiKey}`
                },
                body: JSON.stringify({
                    model: "gpt-3.5-turbo",
                    messages: [{ role: "system", content: "Eres un tutor experto en STEAM." }, { role: "user", content: userMessage }]
                })
            });

            if (!response.ok) {
                const errorData = await response.json();
                console.error("Error en la API:", errorData);
                throw new Error(`Error en la API: ${errorData.error.message}`);
            }

            const data = await response.json();
            return data.choices?.[0]?.message?.content || "🤖 No entendí la pregunta, intenta de nuevo.";
        } catch (error) {
            console.error("Error en la conexión con la API:", error);
            return "⚠ No se pudo conectar con ChatGPT.";
        }
    }
});
