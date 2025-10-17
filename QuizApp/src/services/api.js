import axios from "axios";
import { shuffle } from "../utils/shuffel";
import { decodeHtml } from "../utils/decodeHtml";

const TOKEN_KEY = "trivia_session_token"; //store the session token

const axiosInstance = axios.create({
    baseURL: "https://opentdb.com",
    timeout: 8000,//if response is not come in that time it throw error
});

const sleep = (ms) => new Promise((r) => setTimeout(r, ms)); //waits for mili sec and return promise.used to retry delays when api rate limits reqs



/* request a new session token from API */

async function getSessionToken() {
    try {
        const { data } = await axiosInstance.get("/api_token.php?command=request");
        if (data.response_code === 0 && data.token) { //cheak if req is succesful & token in return 
            localStorage.setItem(TOKEN_KEY, data.token);//store it local storage using TOKEN_KEY
            return data.token;
        }
    } catch (e) {             //if req failed give warning 
        console.warn(" Token fetch failed:", e.message);
    }
    return null;
}

/* Reset token -instead of creating new token it rest it -- used when user want to play again*/
async function resetToken(token) {
    try {
        await axiosInstance.get(`/api_token.php?command=reset&token=${token}`);//use reset parameter
        return token; // return token after reset 

    } catch {
        console.warn(" Token reset failed");
        return null;
    }
}

//fetch questions accepts quiz settings cat,diff,amount of questions

export async function fetchQuestions({ category, difficulty, amount }) {
    let token = localStorage.getItem(TOKEN_KEY);//reads token from local storage

    if (!token) { //request new token if it not exists
        token = await getSessionToken();
    }

    const maxRetries = 3; //max no of attempt to fetch ques -prevets infinte retry loop 
    let lastError = null;//strore latest error used to later display 

    for (let attempt = 1; attempt <= maxRetries; attempt++) { //1-3 
        try {
            let url = `/api.php?amount=${amount}&type=multiple`;
            if (category !== "0") url += `&category=${category}`;
            if (difficulty !== "any") url += `&difficulty=${difficulty}`;
            if (token) url += `&token=${token}`;

            const { data } = await axiosInstance.get(url);//make req to api

            switch (data.response_code) { //Checks the response code returned by Open Trivia DB:

                case 0:
                    // Success: decode and shuffle answers
                    return data.results.map((q) => ({
                        question: decodeHtml(q.question),
                        answers: shuffle([...q.incorrect_answers, q.correct_answer]).map((a) =>
                            decodeHtml(a)
                        ),
                        correct: decodeHtml(q.correct_answer),
                    }));

                case 1:
                    lastError = "No questions found for the selected category/difficulty. Please try different settings.";
                    throw new Error(lastError);
                case 2:
                    lastError = "Invalid quiz settings. Please check your selections.";
                    throw new Error(lastError);
                case 3:
                case 4:
                    // Token expired or invalid → remove and request new
                    localStorage.removeItem(TOKEN_KEY); //remove token 

                    token = await getSessionToken(); // make new req to the token 
                    if (!token) {
                        lastError = "Session token could not be refreshed. Please reload or try again later.";
                        throw new Error(lastError);
                    }
                    lastError = "Session token expired or invalid. Retrying...";
                    continue;
                default:
                    lastError = "Unexpected API response. Please try again later.";
                    throw new Error(lastError);
            }
        } catch (error) {
            if (error.response?.status === 429) {
                // Rate limited: wait longer each time
                const wait = attempt * 5000; // 5s, 10s, 15s
                lastError = `Rate limited by API. Waiting ${wait / 1000}s before retrying...`;
                console.warn(lastError);
                await sleep(wait);
                continue;
            }

            if (attempt < maxRetries) {
                lastError = `Attempt ${attempt} failed (${error.message}), retrying...`;
                console.warn(lastError);
                await sleep(1000 * attempt);
                continue;
            }

            // ❌ Final failure
            lastError = error.message || "Could not load questions. Please check your internet connection.";
            console.error("Quiz API error:", lastError);
            throw new Error(lastError);
        }
    }

    // Final error message for user
    throw new Error(lastError || "Could not load questions after multiple attempts. Please check your internet connection or try different settings.");
}


// Flow Summary

// Try fetching questions.

// If successful → return questions.

// If token expired → reset token, retry.

// If rate limited → wait, retry.

// If network error → wait, retry up to maxRetries.

// If all retries fail → throw error









