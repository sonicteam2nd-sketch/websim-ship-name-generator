const char1NameInput = document.getElementById('char1-name');
const char1DescInput = document.getElementById('char1-desc');
const char2NameInput = document.getElementById('char2-name');
const char2DescInput = document.getElementById('char2-desc');
const generateButton = document.getElementById('generate-btn');
const shipNameDisplay = document.getElementById('ship-name');

generateButton.addEventListener('click', async () => {
    const char1Name = char1NameInput.value.trim();
    const char1Desc = char1DescInput.value.trim();
    const char2Name = char2NameInput.value.trim();
    const char2Desc = char2DescInput.value.trim();

    if (!char1Name || !char2Name) {
        shipNameDisplay.textContent = "Please enter names for both characters.";
        return;
    }

    // Disable button and show loading state
    generateButton.disabled = true;
    shipNameDisplay.textContent = "Generating...";

    try {
        // Add a unique element (timestamp) to the prompt to encourage variation
        const uniqueifier = `Timestamp: ${Date.now()}`;

        const userMessageContent = `Character 1 Name: ${char1Name}\nDescription: ${char1Desc || 'No description provided.'}\nCharacter 2 Name: ${char2Name}\nDescription: ${char2Desc || 'No description provided.'}\n${uniqueifier}`;

        const completion = await websim.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: `You are a highly creative ship name generator. Your goal is to blend elements from the two character names, their personalities, and descriptions in imaginative and unique ways to create a memorable ship name (a name for their relationship). Think about combining sounds, meanings, and core characteristics. Provide ONLY the ship name and nothing else. Aim for a concise name, typically one or two words, but prioritize creativity and clever blending over strict length. Ignore the timestamp at the end of the user message, it's just to ensure unique responses.`,
                },
                {
                    role: "user",
                    content: userMessageContent,
                },
            ],
            // Optional: reduce max_tokens for shorter responses
            max_tokens: 100, // Should be plenty for a ship name
        });

        const generatedName = completion.content.trim();
        shipNameDisplay.textContent = generatedName || "Could not generate a name. Try adding more details!";

    } catch (error) {
        console.error("Error generating ship name:", error);
        shipNameDisplay.textContent = "Error generating name. Please try again.";
    } finally {
        // Re-enable button
        generateButton.disabled = false;
    }
});