const form = document.querySelector('#form');

form.addEventListener('submit', function(event) {
    event.preventDefault();
    const name = document.querySelector('#name').value.trim();
    const email = document.querySelector('#email').value.trim();
    const password = document.querySelector('#password').value;
    const confirmPassword = document.querySelector('#confirm-password').value;
    const animation = document.querySelector('#animation');
    const overlay = document.querySelector('#overlay');
    

    if (password !== confirmPassword) {
        alert('Passwords do not match.');
        return;
    }
    if (password.length < 6) {
        alert('Password must be at least 6 characters long.');
        return;
    }

    if (!name || !email || !password || !confirmPassword) {
        alert('Please fill in all fields.');
        return;
    }
    else {
        // Show animation and overlay
        animation.style.display = 'flex';
        overlay.style.display = 'flex';
        setTimeout(() => {
            // Hide animation and overlay after 3 seconds
            animation.style.display = 'none';
            overlay.style.display = 'none';
            document.querySelector('#alert').style.display = 'flex';
            window.location.href="Dashboard.html";
            form.reset();
        }, 4000);
    }
});