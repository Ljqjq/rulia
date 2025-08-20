document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevents the form from submitting normally

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username && password) {
        alert('Login attempt with username: ' + username);
        // In a real scenario, you would send this data to a server for validation.
    } else {
        alert('Please fill in all fields.');
    }
});