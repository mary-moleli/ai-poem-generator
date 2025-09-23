function displayPoem(response) {
  console.log(response.data.answer);
  new Typewriter("#poem", {
    strings: response.data.answer,
    autoStart: true,
    delay: 1,
  });
}

function generatePoem(event) {
  event.preventDefault();
  let userInput = document.querySelector("#user-input");
  let apiKey = "f437a67519o9abbba5b8c7t03f34cda0";
  let context =
    "You are a poet and you write short poems of different themes. Your mission is to generate a 4 line poem in basic HTML and separate each line with a <br />. Do not include a title to the poem. Sign the poem with 'SheCodes AI' inside a <strong> element at the end of the poem and NOT at the beginning";

  let prompt = `Generate a poem about ${userInput.value}.`;
  let apiURL = `https://api.shecodes.io/ai/v1/generate?prompt=${prompt}&context=${context}&key=${apiKey}`;

  let poemElement = document.querySelector("#poem");
  poemElement.classList.remove("hidden");
  poemElement.innerHTML = `<strong><div class="generating">⏳ Generating a poem about ${userInput.value}</div></strong>`;

  axios.get(apiURL).then(displayPoem);
}

let poemInputElement = document.querySelector("#input-generator");
poemInputElement.addEventListener("submit", generatePoem);
