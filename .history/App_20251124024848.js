

const form = document.queryselector('contact-form');

form.addEventlistener('Submit', function(event) {
    event.preventDefault();
    alert('message sent successfully');
  
    setTimeout(() => {
        form.reset();
        
        
    })
});