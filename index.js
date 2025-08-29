 async function getjoke() {
            let jokeDiv = document.getElementById("joke");
            jokeDiv.style.opacity = 1;
            jokeDiv.innerHTML = "⏳ Getting a joke...";

            try {
                let data = await fetch("https://official-joke-api.appspot.com/random_joke");
                if (!data.ok) throw new Error("Network error");
                
                let joke = await data.json();
                jokeDiv.style.opacity = 0; // fade out old joke
                setTimeout(() => {
                    jokeDiv.innerHTML = `<h3>${joke.setup}</h3><h3>${joke.punchline}</h3>`;
                    jokeDiv.style.opacity = 1; // fade in new joke
                }, 400);
            } catch (error) {
                jokeDiv.innerHTML = "❌ Oops, couldn’t get a joke 😅";
                jokeDiv.style.opacity = 1;
            }
        }