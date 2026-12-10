const proxyUrl = "https://proxy-key-e58n.onrender.com/chat";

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


const questionBox = document.getElementById("question");
const submitBtn = document.getElementById("submit-btn");
const  messages = document.getElementById("messages");
const statusText = document.getElementById("status");

function addMessage(who, text) {
    const bubble = document.createElement("p");
    bubble.textContent = text;

    if (who === "you") {
        bubble.className = "ml-auto w-fit max-w-[80%] bg-rose-600 text-white rounded-lg px-3 py-2 text-sm";
    } else {
        bubble.className = "mr-auto w-fit max-w-[80%] bg-orange-200 text-black rounded-lg px-3 py-2 text-sm";
    }

    messages.appendChild(bubble);
}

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