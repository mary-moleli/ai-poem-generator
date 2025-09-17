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
  let context = "You are a poet and you write short poems of different themes";
  let prompt = `Generate a poem about ${userInput.value}. The poem should be 4 lines only. display the poem in 4 rows`;
  let apiURL = `https://api.shecodes.io/ai/v1/generate?prompt=${prompt}&context=${context}&key=${apiKey}`;

  axios.get(apiURL).then(displayPoem);
}

let poemInputElement = document.querySelector("#input-generator");
poemInputElement.addEventListener("submit", generatePoem);
