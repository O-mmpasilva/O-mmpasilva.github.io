const descriptions = {
  dns: "DNS resolves a host name to an IP address the browser can connect to.",
  tcp: "TCP provides a reliable, ordered connection for HTTPS with HTTP/1.1 or HTTP/2.",
  https: "HTTPS uses encryption and server authentication to protect HTTP requests and responses."
};

const card = document.querySelector(".signal-card");
const buttons = [...card.querySelectorAll("button[data-protocol]")];
const note = document.querySelector("#protocol-note");

function selectProtocol(protocol) {
  card.dataset.active = protocol;
  note.textContent = descriptions[protocol];
  for (const button of buttons) {
    button.setAttribute("aria-pressed", String(button.dataset.protocol === protocol));
  }
}

for (const button of buttons) {
  button.addEventListener("click", () => selectProtocol(button.dataset.protocol));
}
selectProtocol("dns");
