const faqs = [
  { keys: ["history", "founded", "established"], answer: "Ceguera Institute of Science and Technology (CIST) was founded in 1984 by the late Julio D. Ceguera and officially registered on January 19, 1984. The school celebrates its Foundation Anniversary every February 22." },
  { keys: ["vision", "mission"], answer: "Vision: The Ceguera Technological Colleges sees itself as an excellent for higher, technical and K-12 basic education and accredited center for nominal training and competency assessment.\nMission: The Ceguera Technological Colleges dedicates itself to the enhancement of a progressive way of life of the people in the service area through its institutional program deliveries." },
  { keys: ["course", "program", "strand", "degree"], answer: "We offer:\nBachelor of Science in Criminology\nBachelor of Science in Information Technology\nBachelor of Science in Office Administration\nBachelor of Science in Business Management\nBachelor of Technical-Vocational Teacher Education\nBachelor of Technology and Livelihood Education" },
  { keys: ["registrar"], answer: "After entering the gate turn right ahead, after you see the css area turn left then turn right when you see the swinging chairs and then there is the registrars office on the window 1." , image: "map/registar.jpg" },
  { keys: ["enrollment", "enroll", "requirement", "admission"], answer: "Prepare your report card, birth certificate, ID pictures, and other required documents." },
  { keys: ["library"], answer: "The library is located on the second floor, after entering the gate you'll see stairs going to second floor." },
  { keys: ["library service", "borrow", "book"], answer: "The library provides books, reading areas, and research materials." },
  { keys: ["cashier", "payment", "tuition", "pay"], answer: "The Cashiers Office are located near the Registrars Office.", image: "map/cashier.jpg" },
  { keys: ["contact", "phone", "email", "number"], answer: "Phone: (054) 299-2224\nEmail: ceguerairiga@gmail.com" },
  { keys: ["student service", "services available", "clinic", "scholarship"], answer: "The school provides academic assistance, guidance, and student activities." },
  { keys: ["guidance", "counseling", "counselor"], answer: "The Guidance Office is located near the registrar offices." },
  { keys: ["activity", "activities", "event", "upcoming"], answer: "Visit the News and Activities section to stay informed about school events, announcements, and activities. For the latest and official updates on upcoming events, please visit the Official Ceguera Technological Colleges Facebook Page." },
  { keys: ["office hour", "hours", "open", "schedule"], answer: "Listed school hours are Monday to Sunday, 7:00 AM–5:30 PM." },
  { keys: ["grade", "record", "transcript", "tor"], answer: "Visit the Registrar's Office and request your academic records." },
  { keys: ["map", "campus map", "directions"], answer: "Here is a map of the school campus.", image: "map/map.jpg" },
  { keys: ["inquiry", "feedback", "complaint", "suggestion"], answer: "Visit the school office or contact the school through official Facebook Page and Email." },
  { keys: ["hello", "hi", "hey", "good morning", "good afternoon"], answer: "Hello! What would you like to know about the school?" },
  { keys: ["thank", "thanks", "thank you"], answer: "You're welcome! Ask me anytime." }
];

const quickReplies = ["What are the Courses offered?", "Enrollment requirements", "Office hours", "Where is the Registrar's Office?", " Where is the Guidance office?", "Where is the Cashier's office", "Contact School", "Mini Map"];
const welcome = "Hi! Welcome to Ceguera Technological Colleges. Type a question or tap a button below.";
const fallback = "Sorry, I don't understand that yet. Try asking about courses, enrollment, offices, the library, or contact details.";

const $ = id => document.getElementById(id);
const chatWindow = $("cva-window"), messages = $("cva-messages"), input = $("cva-input"), toggle = $("cva-toggle");

function addMessage(text, sender, image) {
  const bubble = document.createElement("div");
  bubble.className = "cva-msg cva-" + sender;
  bubble.textContent = text;
  if (image) {
    const img = document.createElement("img");
    img.src = image;
    img.alt = "School campus map";
    img.addEventListener("load", () => { messages.scrollTop = messages.scrollHeight; });
    img.addEventListener("error", () => { img.replaceWith(document.createTextNode("\n(Image not found: " + image + ")")); });
    bubble.appendChild(img);
  }
  messages.appendChild(bubble);
  messages.scrollTop = messages.scrollHeight;
}

// Picks the FAQ with the strongest keyword match (longer keywords score higher).
function getReply(question) {
  const text = " " + question.toLowerCase().replace(/[^a-z0-9]+/g, " ") + " ";
  let best = null, bestScore = 0;
  faqs.forEach(faq => {
    let score = 0;
    faq.keys.forEach(key => {
      if (text.includes(" " + key + " ") || text.includes(" " + key + "s ")) score += key.length;
    });
    if (score > bestScore) { best = faq; bestScore = score; }
  });
  return best ? best : { answer: fallback };
}

function ask(question) {
  addMessage(question, "user");
  const reply = getReply(question);
  setTimeout(() => addMessage(reply.answer, "bot", reply.image), 300);
}

function setOpen(open) {
  chatWindow.hidden = !open;
  toggle.setAttribute("aria-expanded", open);
  if (open) {
    if (!messages.children.length) addMessage(welcome, "bot");
    input.focus();
  }
}

toggle.addEventListener("click", () => setOpen(chatWindow.hidden));
$("cva-close").addEventListener("click", () => setOpen(false));
$("cva-clear").addEventListener("click", () => {
  messages.innerHTML = "";
  addMessage(welcome, "bot");
});

$("cva-form").addEventListener("submit", event => {
  event.preventDefault();
  const question = input.value.trim();
  if (!question) return; // ignore empty messages
  input.value = "";
  ask(question);
});

quickReplies.forEach(label => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.addEventListener("click", () => ask(label));
  $("cva-quick").appendChild(button);
});