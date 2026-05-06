 const contact=document.getElementById("my-form");



const burger = document.getElementById("burger");
const closeIcon = document.getElementById("close");
const navLinks = document.getElementById("nav-links");

burger.addEventListener("click", () => {
    navLinks.classList.add("active");
    burger.classList.add("hide");
    closeIcon.classList.remove("hide");
});

closeIcon.addEventListener("click", () => {
    navLinks.classList.remove("active");
    burger.classList.remove("hide");
    closeIcon.classList.add("hide");
});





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
        
        