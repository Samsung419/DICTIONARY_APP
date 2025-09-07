const searchBtn = document.getElementById("search-btn");
const resultDiv = document.getElementById("result");
const wordInput = document.getElementById("word-input");

const url = "https://api.dictionaryapi.dev/api/v2/entries/en/";

searchBtn.addEventListener("click", () => {
  let word = wordInput.value.trim();
  if (word === "") {
    resultDiv.innerHTML = "<p>Please enter a word 😅</p>";
    return;
  }

  fetch(url + word)
    .then(response => response.json())
    .then(data => {
      if (data.title) {
        resultDiv.innerHTML = `<p>❌ No definition found for <b>${word}</b>.</p>`;
      } else {
        let meaning = data[0].meanings[0].definitions[0];
        let phonetic = data[0].phonetics[0]?.text || "";
        let audio = data[0].phonetics[0]?.audio || "";

        resultDiv.innerHTML = `
          <p class="word">${data[0].word}</p>
          <p class="phonetic">${phonetic}</p>
          <p class="definition">📌 ${meaning.definition}</p>
          ${meaning.example ? `<p class="example">💡 ${meaning.example}</p>` : ""}
          ${audio ? `<audio controls src="${audio}"></audio>` : ""}
        `;
      }
    })
    .catch(() => {
      resultDiv.innerHTML = "<p>⚠️ Something went wrong. Try again later.</p>";
    });
});
