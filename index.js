function generatePoem(event) {
  event.preventDefault();

  new Typewriter("#poem", {
    strings: ["Hello, I will write you a poem soon."],
    autoStart: true,
    delay: 1,
  });
}

let poemInputElement = document.querySelector("#input-generator");
poemInputElement.addEventListener("submit", generatePoem);
