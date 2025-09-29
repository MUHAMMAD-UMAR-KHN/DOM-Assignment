
    const form = document.getElementById('signupForm');
    const result = document.getElementById('result');

    form.addEventListener('submit', function(event) {
      event.preventDefault(); 

     
      const name = document.getElementById('name').value;
      const fatherName = document.getElementById('fathername').value;
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      const gender = document.getElementById('gender').value;

      result.innerHTML = `
        <h3>Form Submitted Successfully!</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Father Name:</strong> ${fatherName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Password:</strong> ${'*'.repeat(password.length)}</p>
        <p><strong>Gender:</strong> ${gender}</p>
      `;
      result.style.display = 'block';

    //   form.reset();
    });
