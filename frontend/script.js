const API = "http://localhost:5000";


function register() {
fetch(`${API}/register`, {
method: "POST",
headers: { "Content-Type": "application/json" },
body: JSON.stringify({
username: username.value,
password: password.value
})
})
.then(res => res.json())
.then(data => alert(data.message));
}


function login() {
fetch(`${API}/login`, {
method: "POST",
headers: { "Content-Type": "application/json" },
body: JSON.stringify({
username: username.value,
password: password.value
})
})
.then(res => res.json())
.then(data => {
if (data.message === "Login successful") {
window.location = "dashboard.html";
} else {
alert(data.message);
}
});
}


function logout() {
window.location = "index.html";
}