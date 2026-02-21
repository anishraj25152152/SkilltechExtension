const input = document.getElementById("snippetInput");
const saveBtn = document.getElementById("saveBtn");
const list = document.getElementById("snippetList");

// Load saved snippets
document.addEventListener("DOMContentLoaded", () => {
  chrome.storage.local.get(["snippets"], (result) => {
    if (result.snippets) {
      result.snippets.forEach(addSnippetToUI);
    }
  });
});

// Save snippet
saveBtn.addEventListener("click", () => {
  const text = input.value.trim();
  if (!text) return;

  chrome.storage.local.get(["snippets"], (result) => {
    const snippets = result.snippets || [];
    snippets.push(text);

    chrome.storage.local.set({ snippets: snippets }, () => {
      addSnippetToUI(text);
      input.value = "";
    });
  });
});

// Add snippet to UI
function addSnippetToUI(text) {
  const li = document.createElement("li");
  li.textContent = text;
  list.appendChild(li);
}