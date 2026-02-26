
$(document).ready(function() {
    // Toggle chatbot window
    $('#chatbot').click(function() {
        $('#chatbot-box').toggle();
    });

    $('.question').click(function() {
        const question = $(this).text();
        $('#chatbot-messages').append(`
            <div class="message">
                <img class="avatar" src="smart.jpg" alt="Bot Avatar">
                <div class="user-message">${question}</div>
            </div>
        `);
        let response = '';

        switch (question) {
            case 'What is Tutor Plaza?':
                response = 'Tutor Plaza is an online platform that connects students with the best educators globally.';
                break;
            case 'How can I join as a student?':
                response = 'Click the button below to join as a student.<br> Contact:  +91 90313 58194 <br> <br> <a href="student.html" class="btn btn-link" style="color:rgb(255, 255, 255)">Student Form</a>';
                break;
            case 'How do I become an educator?':
                response = 'Click the button below to join as an educator.<br> Contact: +91 90313 58194  <br> <br> <a href="teacher.html" class="btn btn-link" style="color:rgb(255, 255, 255)">Educator Form</a>';
                break;
            case 'What subjects are offered?':
                response = 'We offer a wide range of subjects including Math, Science, English, and more.';
                break;
            case 'How does online tutoring work?':
                response = 'Online tutoring at Tutor Plaza is conducted via video sessions, interactive whiteboards, and resource sharing.';
                break;
            case 'What are the benefits of Tutor Plaza?':
                response = 'Tutor Plaza offers flexible scheduling, access to top educators, and personalized learning plans.';
                break;
            default:
                response = 'Thank you for your question!';
        }

        $('#chatbot-messages').append(`
            <div class="message">
                <img class="avatar" src="smart.jpg" alt="Bot Avatar">
                <div class="bot-message">${response}</div>
            </div>
        `);
        $('#chatbot-messages').scrollTop($('#chatbot-messages')[0].scrollHeight);
    });
    $('#chatbot-input button').click(function() {
const userInput = $('#chatbot-input input').val().toLowerCase(); // Make the input case-insensitive
if (userInput.trim() !== '') {
// Display user message
$('#chatbot-messages').append(`
    <div class="message">
        <img class="avatar" src="smart.jpg" alt="Bot Avatar">
        <div class="user-message">${userInput}</div>
    </div>
`);

// Generate a bot response based on user input
let botResponse = 'Thank you for your question! We\'ll get back to you soon.';

if (userInput.includes('what is tutor plaza') || userInput.includes('tell me about tutor plaza')) {
    botResponse = 'Tutor Plaza is an online platform that connects students with the best educators globally. You can find expert tutors for various subjects and levels of study.';
} else if (userInput.includes('how can i become a tutor') || userInput.includes('how to join as student ') || userInput.includes('how to contact to become a student') || userInput.includes('how is join as student')) {
    botResponse = 'To become a tutor at Tutor Plaza, simply visit our "Become a Tutor" page, fill in the required details, and submit your application. We\'ll get back to you shortly!';
} else if (userInput.includes('how can i become a educator') || userInput.includes('how to join as staff ') || userInput.includes('how to contact to become a teacher') || userInput.includes('how is join as educator')  || userInput.includes('how is join as teacher')) {
    botResponse = 'To become a educator / teacher  at Tutor Plaza, simply visit our "Become a Educator Tutor" page, fill in the required details, and submit your application. We\'ll get back to you shortly!';
}else if (userInput.includes('what subjects do you offer') || userInput.includes('what subjects are available')) {
    botResponse = 'We offer a wide range of subjects including Mathematics, Science, English, History, Computer Science, and much more. You can find the complete list on our Subjects page.';
} else if (userInput.includes('how do i book a tutor') || userInput.includes('how to book a student')) {
    botResponse = 'Booking a tutor is easy! Simply browse through our available tutors, choose the one that best fits your needs, and schedule a lesson through our platform.';
} else if (userInput.includes('can i get a free trial') || userInput.includes('free trial')) {
    botResponse = 'Yes, we offer a free trial lesson with many of our tutors. You can check if the tutor you\'re interested in provides a free trial on their profile page.';
} else if (userInput.includes('how do i make a payment') || userInput.includes('payment methods')) {
    botResponse = 'You can make payments securely through our platform using credit/debit cards, PayPal, or other available payment methods.';
} else if (userInput.includes('how do i cancel a lesson') || userInput.includes('cancel a lesson')) {
    botResponse = 'You can cancel a lesson through your account dashboard. Just go to your upcoming lessons, select the one you want to cancel, and follow the instructions.';
} else if (userInput.includes('how do i contact support') || userInput.includes('contact support') || userInput.includes('support')) {
    botResponse = 'If you need support, you can reach out to our customer service team via the "Contact Us" page on our website or email us at kumarankit11458@gmail.com. or +91 90313 58194 ';
} else if (userInput.includes('can i reschedule a lesson') || userInput.includes('reschedule a lesson')) {
    botResponse = 'Yes, you can reschedule lessons through your dashboard. Simply select the lesson you want to reschedule and choose a new time.';
} else if (userInput.includes('what is the refund policy') || userInput.includes('refund policy')) {
    botResponse = 'We offer a refund if you cancel a lesson within 24 hours of booking. For more details, please check our Refund Policy page.';
} else {
    botResponse = 'I\'m sorry, I didn\'t quite understand that. Could you please rephrase your question?';
}

// Display the bot's response
$('#chatbot-messages').append(`
    <div class="message">
        <img class="avatar" src="smart.jpg" alt="Bot Avatar">
        <div class="bot-message">${botResponse}</div>
    </div>
`);

// Clear the input field
$('#chatbot-input input').val('');

// Scroll to the bottom to show the latest message
$('#chatbot-messages').scrollTop($('#chatbot-messages')[0].scrollHeight);
}
});

});
