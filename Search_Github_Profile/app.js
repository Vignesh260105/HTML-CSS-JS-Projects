const url = "https://api.github.com/users";
const searchInputEl = document.getElementById("searchInput");// Captures the username the user types.
const searchButtonEl = document.getElementById("searchBtn");// Acts as the trigger to start the search
const profileContainerEl = document.getElementById("profileContainer");// Displays the fetched profile information.
const loadingEl = document.getElementById("loading");// Shows loading status or error messages to the user.

const fetchApi = async () => { // Defines an asynchronous function to fetch data from the GitHub API
  const username = searchInputEl.value;// Gets the username from the input field
  loadingEl.innerText = "loading...";
  loadingEl.style.color = "black";
  try {
    const res = await fetch(`${url}/${username}`);//fetch(...): Makes a GET request to https://api.github.com/users/{username}
    const data = await res.json();//.json(): Parses the incoming response stream into a readable JavaScript object.
    if (data.name) {
      loadingEl.innerText = "";
      profileContainerEl.innerHTML = generateProfile(data);
    } else {
      loadingEl.innerHTML = data.message;
      loadingEl.style.color = "red";
      profileContainerEl.innerHTML = "";
    }

    console.log("data", data);
  } catch (error) {
    console.log({ error });
    loadingEl.innerText = "";
  }
};

const generateProfile = (profile) => {
  return ` <div class="profile-box">
        <div class="top-section">
          <div class="left">
            <div class="avatar">
              <img src="${profile.avatar_url}" alt="avatar" />
            </div>
            <div class="self">
              <h1>"${profile.name}"</h1>
              <h1>"${profile.login}"</h1>
            </div>
          </div>
        <a href="${profile.html_url}" target="_blank"><button class="primarybtn">Check Profile</button></a>
        </div>
        <div class="about">
          <h2>About</h2>
          <p>
           "${profile.bio}"
          </p>
        </div>
        <div class="status">
          <div class="status-item">
            <h3>Followers</h3>
            <p>"${profile.followers}"</p>
          </div>
          <div class="status-item">
            <h3>Repos</h3>
            <p>"${profile.public_repos}"</p>
          </div>
        </div>
      </div>`;
};
searchButtonEl.addEventListener("click", fetchApi);
