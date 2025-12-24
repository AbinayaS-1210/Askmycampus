function login() {
  document.getElementById("loginDiv").style.display = "none";
  document.getElementById("choiceDiv").style.display = "block";
}

function showQuery() {
  document.getElementById("choiceDiv").style.display = "none";
  document.getElementById("queryDiv").style.display = "block";
}

function showComplaint() {
  document.getElementById("choiceDiv").style.display = "none";
  document.getElementById("complaintDiv").style.display = "block";
}

/* Typing Effect */
function typeGemini(text, boxId) {
  let i = 0;
  let box = document.getElementById(boxId);
  let p = document.createElement("p");
  p.className = "gemini";
  box.appendChild(p);

  let interval = setInterval(() => {
    p.innerHTML += text.charAt(i);
    i++;
    if (i === text.length) clearInterval(interval);
  }, 40);
}

/* QUERY */
let step = 0;

function startQuery() {
  document.getElementById("queryInput").style.display = "block";
  document.getElementById("sendQuery").style.display = "inline";
  document.getElementById("queryChat").innerHTML = "";
  step = 0;
  typeGemini("Hello 👋 Please explain your query.", "queryChat");
}

function sendQuery() {
  let input = document.getElementById("queryInput").value;
  if (input === "") return;

  let chat = document.getElementById("queryChat");
  let user = document.createElement("p");
  user.className = "user";
  user.innerText = "You: " + input;
  chat.appendChild(user);

  document.getElementById("queryInput").value = "";

  if (step === 0) {
    typeGemini("Which semester are you studying?", "queryChat");
    step++;
  } else {
    typeGemini("Thank you. Your query is recorded and will be resolved soon.", "queryChat");
    document.getElementById("queryInput").disabled = true;
    document.getElementById("sendQuery").disabled = true;
  }
}

/* COMPLAINT */
function submitComplaint() {
  document.getElementById("complaintChat").innerHTML = "";
  document.getElementById("complaintInput").style.display = "block";
  document.getElementById("sendComplaint").style.display = "inline";

  typeGemini(
    "I understand this issue. Can you tell me when this problem started?",
    "complaintChat"
  );
}

function sendComplaint() {
  let input = document.getElementById("complaintInput").value;
  if (input === "") return;

  let chat = document.getElementById("complaintChat");
  let user = document.createElement("p");
  user.className = "user";
  user.innerText = "You: " + input;
  chat.appendChild(user);

  document.getElementById("complaintInput").value = "";

  typeGemini(
    "Thank you for the details. Your complaint has been forwarded to the concerned authority.",
    "complaintChat"
  );

  document.getElementById("complaintInput").disabled = true;
  document.getElementById("sendComplaint").disabled = true;
}
