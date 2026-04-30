 const contact=document.getElementById("my-form");

 

 contact.addEventListener("submit", function(e){


    e.preventDefault();

    emailjs.sendForm(

        "service_51rukxj",
        "template_wte4mqt",
        this

    ).then (function(){
        alert("Message sent successfully!");
    },

    function(error){
        alert("Failed to send message. Try again.");
        console.log(error);
    });
 });






 
 
 
 
 
 
 
 
 
 (function(){
            emailjs.init("igLbUv5rgqMqX9au7");
        })();
        