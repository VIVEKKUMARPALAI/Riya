document.addEventListener('DOMContentLoaded', () => {
    const openBtn = document.getElementById('open-letter-btn');
    const initialHeader = document.getElementById('initial-header');
    const letterMain = document.getElementById('love-letter-main');
    const typedMessageElement = document.getElementById('typed-message');
    const music = document.getElementById('background-music');

    // The Love Letter Message
    const message = `Dear Riya Jaiswal, 
    
    You are the first and last love of my life, you are the melody of my heart. 
    
    I know I may not be perfect for you, but I am trying my best, believe me.
    
    I know you think me as a possessive type, and I am not insecured at myself, but trust me if you would be present in my place or if you would have my eyes with which i look at you then you would be 100 times more possessive then me.
    
    I think Destiny has sent you to me, I will always remember "You standing in white jersey infront of me while I was doing Lunges"

    I know there's going to be ups and downs in life, but I want you to know I want to be part of your every down because if I am not present in your downs, then I don't deserve to be in your ups.
    
    You must be thinking these are all cheese lines and smiling, smirking or may be laughing right now, but trust me when I say this, you mean the whole world to me.
    
    Lastly- "I love you not only for what you are but for what I am when I am with you"`;

    let charIndex = 0;
    let typingInterval;
    let isMusicPlaying = false;

    // --- Typewriter Effect Function ---
    const typeMessage = () => {
        if (charIndex < message.length) {
            // Append the next character to the element
            typedMessageElement.textContent += message.charAt(charIndex);
            charIndex++;

            // Re-schedule the function call for the next character
            typingInterval = setTimeout(typeMessage, 40); // Typing speed (40ms per character)
        } else {
            // Stop typing and remove the cursor (optional)
            clearTimeout(typingInterval);

            // Add a small pause, then fade in the rest of the elements
            setTimeout(() => {
                const signature = document.querySelector('.signature');
                const prompt = document.querySelector('.interaction-prompt');
                signature.style.opacity = '0';
                prompt.style.opacity = '0';

                signature.style.transition = 'opacity 2s';
                prompt.style.transition = 'opacity 2s';

                signature.style.opacity = '1';
                prompt.style.opacity = '1';
            }, 500);
        }
    };

    // --- Music Control Function ---
    const toggleMusic = () => {
        if (isMusicPlaying) {
            music.pause();
            isMusicPlaying = false;
        } else {
            // Play is typically blocked until a user interaction, which 'openBtn' handles
            music.play().then(() => {
                isMusicPlaying = true;
            }).catch(error => {
                console.log("Autoplay prevented. User needs to interact first.", error);
            });
        }
    }

    // --- Event Listener for Opening the Letter ---
    openBtn.addEventListener('click', () => {
        // 1. Hide the initial header
        initialHeader.classList.add('hidden');

        // 2. Show the letter main content
        letterMain.classList.remove('hidden');

        // 3. Start the background music
        toggleMusic();

        // 4. Start the typewriter effect
        typeMessage();
    });

    // --- Event Listener for Stopping Music (Click anywhere on the letter) ---
    letterMain.addEventListener('click', () => {
        if (isMusicPlaying) {
            toggleMusic();
        }
    });
});