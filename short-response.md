# Short Response Questions

Answer each question below in your own words. Aim for 3–5 sentences per answer. Be specific — use the exact terms and concepts from the lesson.

Your responses will each be evaluated out of 6 points. You can earn 3 points for writing quality and 3 points for the accuracy and precision of the technical content per question.

---

## Question 1:

Why is it unsafe to make requests to a third-party API (like Giphy) directly from frontend JavaScript code? What specific risk does this create, and how can a malicious user exploit it?

**Your answer here**:

Making a third-party request API directly from frontend javascript code is unsafe because the API key becomes visible in the `client-side code. Anyone can open the browsers developer tools or view the netword requests and see the key thats being used. A malicious user can copy the API key and send their own requests to the API, which could use up the request limit or cause the account ownder to be charged for usage. This is called exposing a secret in client-side-code, and it creates a security risk because they key is no longer private.

---

## Question 2:

What is the proxy server strategy? How does it help avoid exposing API Keys in client-side code while still providing access to APIs that require keys?

**Your answer here**:

The `proxy strategy` means that the front end does not call the **third-party API directly**. Instead the frontend sends a request to a backend server like a `(Node.js, Express server)`, and the backeend makes the request to an API. The API key is stored on an server so it is never exposed to client-side code. The server than sends the API data back to the frontend. This keeps the API key secure while still allowing the application to access the API.

---

## Question 3:

What is an environment variable, and why do we store API keys in a .env file instead of directly in source code? What role does .gitignore play in this setup, and what could go wrong if the .env file were accidentally committed to GitHub?

**Your answer here**:

An `environment variable` is a variable stored outside the source code that holds sensitive information, like API keys. API keys are stored in a .env file so they are not written directly in the application code. The .gitignore file prevents the .env file from being uploaded to GitHub, which keeps the API keys private. If the .env file were accidentally committed to GitHub, anyone could see the API keys, steal them, and use them to make unauthorized API requests.

---
