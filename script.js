const searchBtn = document.getElementById('search-btn');
const profileResult = document.getElementById('profile-result');
const statusText = document.getElementById('status-text');

searchBtn.addEventListener('click', async () => {
    const username = document.getElementById('username').value;
    if (!username) return alert("Please enter a name!");

    statusText.innerText = "Fetching...";

    try {
        // 1. THE AJAX CALL
        const response = await fetch(`https://api.github.com/users/${username}`);

        // 2. THE DEBUG LOGGER (Status Check)
        console.log(`Response Status: ${response.status}`);

        if (response.status === 404) {
            statusText.innerText = "Error: User Not Found";
            profileResult.innerHTML = "<p>User not found. Try another!</p>";
            return;
        }

        const data = await response.json();
        console.log("Data Received:", data); // Log the full object to inspect fields

        // 3. THE UI UPDATE
        statusText.innerText = "Success!";
        profileResult.innerHTML = `
      <img src="${data.avatar_url}" width="100">
      <h2>${data.name || data.login}</h2>
      <p>${data.bio || "No bio available."}</p>
      <ul>
        <li><strong>Followers:</strong> ${data.followers}</li>
        <li><strong>Repos:</strong> ${data.public_repos}</li>
      </ul>
      <a href="${data.html_url}" target="_blank">View Full Profile</a>
    `;

    } catch (error) {
        console.error("Fetch Error:", error);
        statusText.innerText = "System Error";
    }
});