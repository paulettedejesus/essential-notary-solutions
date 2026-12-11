# Essential Notary Solutions

## Business Theme
My Business Theme I built is a **Notary Business**.I built this for future use for my business. It consists of:

- Traditional 
- Electronic
- Traveling
- Voter Registration with Absentee Ballot
- Many Other Services

## Live Links For GitHub

[GitHub site](https://paulettedejesus.github.io/essential-notary-solutions/)

[GitHub Repo Link](https://github.com/paulettedejesus/essential-notary-solutions.git/)

## Where My Key Lives
The location of my key is on a **proxy-key server** on Render. A *proxy-key* allows my webpage to communicate with Gemini AI without sharing my key. my key must remain secret.

> My API key is not visible on my Repository for Essential Notary Solutions. MY KEY IS ONLY LOCATED ON RENDER.


## How Chatbox Works

The customer enters a question in the box , they click he submit button, the question is sent to my proxy-key on render Gemini gives an answer it populates in the window bubble. 
## System Prompt

The system prompt is set up for my chat bot to only answer questions about my business it uses only 2 to 3 sentences qnd only the information that I have input in the system prompt is what it will use. It will not be able to answer any question that are not affiliated with my business services hours location.

## Challenges

| Challenge | What it Does |Where the code is |
| --- | --- | --- |
| A | Created Cards with Javascript instead of HTML |`script.js` under my `submitBtn.addEventListener`
| F |Created  a chat history that remained after refreshing the page| `script.js` `localStorage.setItem`|