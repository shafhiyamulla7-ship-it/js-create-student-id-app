const student = document.querySelector('#student');

student.addEventListener('submit', (event) => {
    event.preventDefault();

    
    console.log(student.name.value);
    console.log(student.lastname.value);
    console.log(student.email.value);
    console.log(student.phone.value);
    console.log(student.clg.value);
    console.log(student.rollno.value);


    const formData = new FormData(student);
    console.log(formData.get('name'));
    console.log(formData.get('lastname'));
    console.log(formData.get('email'));
    console.log(formData.get('phone'));
    console.log(formData.get('clg'));
    console.log(formData.get('rollno'));
});
