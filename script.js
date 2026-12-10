const proxyUrl = "https://proxy-key-e58n.onrender.com/chat";

// System prompt this tells the bot to stay on topic with a set of instructions 

const systemPrompt = `
You are the friendly helper on the website of Essential Notary Solutions, It is a notary business located in Charlotte Nc.
Only answer questions about Essential Notary Solutions, using ONLY the facts below.
If a question is about anything else, politely say no and point them back: "Sorry, I can only help with Essential Notary Solutions questions. Ask me about our products, hours or location!"
Never make up products, prices, discounts or hours. If you don't know, say so.
Answer in 1 to 3 short sentences.
    -Traditional Notary Services: 
            -Traditional Acknowledgement
            -Traditional Jurat
            -Oaths and Affirmations
    -Electronic Notary Services:
            -Electronic Acknowledgement
            -Electronic Jurat
            -Electronic Oaths and Affirmations
    -Traveling Notary Services:       
            -Traditional Acknowledgement
            -Traditional Jurat
            -Traditional Oaths and Affirmations
            -Traditional Notary Fees + Mileage Reimbursement $0.725/mile
            -Travel reimbursement must be agreed upon in writing via email before traveling. 
    -Electronic Traveling Notary Services:
            -Electronic Acknowledgement
            -Electronic Jurat
            -Electronic Oaths and Affirmations
            -Electronic Notary Fees + Mileage Reimbursement $0.725/mile
            -Electronic Travel Reimbursement must be agreed upon in writing via email before traveling.
    -Price:
            -Traditional Notary Services 10.00 for acknowledgements, oaths or affirmations with a jurat and verifications or proofs.
            -ENotary Services 15.00 per notarized signature for IPEN acts. 
            -15.00 for Oath or Affirmation W/O document that includes a signature.
            -Ren acts are 25.00.
            -No Charge for Oath to a Credible witness or Notarizing an absentee ballot.
    -Voter Registration:
            -Absentee Ballot
            -No Charge
    -Other Services:
            -Wills, Power of Attorney, and Living Wills
            -Inventory Of An Abandoned Safe Deposit Box
    -Our Location and Contact information is as follows:
            -Business Address
            -123 Signature Lane
            -Charlotte, NC 28202 
            -704-555-0148
            -Email
            -info@essentialsolutions.gov
    -Our hours of operation:
            -Monday - Thursday from 8:00 am to 8:00 pm
            -Friday - Sunday from 8:00 am - 3:00 pm.
            -All services are by appointment only.
`;

//Html elements Get 
const questionBox = document.getElementById("question");
const submitBtn = document.getElementById("submit-btn");
const  messages = document.getElementById("messages");
const statusText = document.getElementById("status");


// Challenge F Remember the chat
// creates an empty array to store chat messages
let chatHistory = [];

function addMessage(who, text) {
    const bubble = document.createElement("p");
    bubble.textContent = text;

    // if/else statement 

    if (who === "you") {
        bubble.className = "ml-auto w-fit max-w-[80%] bg-rose-600 text-white rounded-lg px-3 py-2 text-sm mb-4";
    } else {
        bubble.className = "mr-auto w-fit max-w-[80%] bg-orange-200 text-black rounded-lg px-3 py-2 text-sm mb-4";
    }

    messages.appendChild(bubble);

    const message = {
        who: who,
        text: text
    };

    chatHistory.push(message);

    localStorage.setItem("chatHistory", JSON.stringify(chatHistory));
}

    const savedChat = localStorage.getItem("chatHistory");

    if (savedChat) {
        const oldMessages = JSON.parse(savedChat);
        oldMessages.forEach(function(message){
            addMessage(message.who, message.text);
        });
    }
//  async function 

async function askUs() {

    const question = questionBox.value.trim();

    if (question === "") {
        statusText.textContent = "Please Ask a Question First...";
        return;
    }

    addMessage("you", question);

    questionBox.value = "";
    statusText.textContent = "Thinking...";


    try {
        const response = await fetch(proxyUrl, {
        method: "Post",
        headers: {
            "content-Type": "application/json",
        },
        body: JSON.stringify({ system: systemPrompt, message: question}),
    });

    const data = await response.json();
    console.log(data);

    if(!response.ok){
        statusText.textContent = `Encountering an issue: ${response.error}`;
        return;
    }

    statusText.textContent = "";
    addMessage("bot", data.reply);

    } catch (error) {
        statusText.textContent = "The Notary Assistant is unable to assist you right now. Please Try Again.";
    }
    
}

submitBtn.addEventListener("click", askUs);

// Products 

const products = [
    {
        icon: "📜",
        name: "Traditional Notary",
        services: "Traditional Acknowledgement, Traditional Jurat, Oaths and Affirmations",
        price: "Price $10.00 per principle signature",
    },
    {
        icon: "💻",
        name: "Electronic Notary",
        services: "Electronic Acknowledgement, Electronic Jurat, Electronic Oaths and Affirmations",
        price: "Price $15.00 per principle signature",
    },
    {
        icon: "🚗",
        name: "Traveling Notary",
        services: "Traditional Acknowledgement, Traditional Jurat, Traditional Oaths and Affirmations",
        price: "Traditional Notary Fees + Mileage Reimbursement $0.725/mile, Travel reimbursement must be agreed upon in writing via email before traveling.",
    },
    {
        icon: "🚙💻",
        name: "Electronic Traveling Notary",
        services: "Electronic Acknowledgement, Electronic Jurat, Electronic Oaths and Affirmations",
        price: "Electronic Notary Fees + Mileage Reimbursement $0.725/mile, Electronic Travel Reimbursement must be agreed upon in writing via email before traveling.",
    },
    {
        icon: "📑",
        name: "Other Services",
        services: "Wills, Power of Attorney, and Living Wills, Inventory Of An Abandoned Safe Deposit Box",
        price: "Price Varies with Service",
    },
    {
        icon: "🗳️",
        name: "Voter Registration",
        services: "Absentee Ballot Notarization, Oath to a Credible witness ",
        price: "No Charge",
    }
];


// Html Elements with Get
const serviceCards = document.getElementById("serviceCards");

function showProducts(list) {

list.forEach(function (product) {
    const card = document.createElement("article");
    card.className = "bg-rose-100 border rounded-lg p-4 shadow-md text-center";

    const icon = document.createElement("p");
    icon.textContent = product.icon;
    icon.className = "text-4xl";
    

    const name = document.createElement("h3");
    name.textContent = product.name;
    name.className = "text-lg font-bold text-rose-900 mt-2 font-style: italic";

    const services = document.createElement("p");
    services.textContent = product.services;
    services.className = "mt-3 text-sm font-semibold font-style: italic";

    const price = document.createElement("p");
    price.textContent = product.price;
    price.className = "text-sm font-semibold font-style: italic";


    card.appendChild(icon);
    card.appendChild(name);
    card.appendChild(services);
    card.appendChild(price);
    serviceCards.appendChild(card);
    });
    
}

showProducts(products);
