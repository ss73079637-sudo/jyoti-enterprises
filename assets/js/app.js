const counters =
document.querySelectorAll(".counter");

counters.forEach(counter => {

    const updateCounter = () =>{

    const target =
    Number(counter.dataset.target);

    const current =
    Number(counter.innerText);

    const increment =
    Math.ceil(target / 100);

    if(current < target){

        counter.innerText = current
        + increment;

        setTimeout(updateCounter,20);
    }else{
        counter.innerText = target
 + "+"       
    
      } 
   };

   updateCounter();

});


const cards =
document.querySelectorAll(".serviceCard");

cards.forEach(card => {

    const glow =
    card.querySelector(".lightSpot");
    card.addEventListener("mousemove",
        (e)=> {

            const rect =
            card.getBoundingClientRect();

            glow.style.left = (e.clientX -
                rect.left - 90) + "px";

                glow.style.top = (e.clientY -
                    rect.top - 90) + "px"
        });
});

cards.forEach(card=>{

     card.addEventListener("mousemove",
        (e)=>{

            const rect =
            card.getBoundingClientRect();

            const x = e.clientX -
            rect.left;

            const y = e.clientY - rect.top;

          const rotateY = (x / rect.width
            - 0.5) * 16;

            const rotateX = -((y / rect.height) -
        0.5) * 16;

            card.style.transform = `
            perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            translateY(-12px)
            `;
        });

        card.addEventListener("mouseleave",
            ()=>{

                card.style.transform = `
                perspective(1000px)
                rotateX(0deg)
                rotateY(0deg)
                translateY(0px)
                `;
            });
        });

        const testimonial =
        document.querySelectorAll(".testimonialCard");

            let currentSlide = 0;
            
            setInterval(() =>{


                testimonial[currentSlide].classList.remove("active");

                currentSlide++;

                if(currentSlide >=
                    testimonial.length){

                        currentSlide = 0;
                    }

                    testimonial[currentSlide].classList.add("active");
            },4000);


            const calculateBtn =
            document.getElementById("calculateBtn");

            calculateBtn.addEventListener("click", ()=>{

                const plot =

                Number(document.getElementById("plotSize").value);

                const quality =

                Number(document.getElementById("quality").value);

                if(plot<=0){

                    alert("Please enter a valid plot size");

                    return;

                }

                const total = plot * quality;

                document.getElementById("result").innerText =
                "Estimated Cost : ₹" +
                total.toLocaleString("en-IN");
            });


            const scrollBtn =
            document.getElementById("scrollTopBtn")
            ;

            window.addEventListener("scroll",()=>{

                if(window.scrollY>400){

                    scrollBtn.style.display="block";
                }else{
                    scrollBtn.style.display="none";
                }
            });

            scrollBtn.addEventListener("click",()=>{

                window.scrollTo({
                    top:0,
                    behavior:"smooth"
                });
            });


            const assistantBtn =
            document.getElementById("assistantBtn")
            ;
            const assistantBox =
            document.getElementById("assistantBox")
            ;
            const sendBtn =
            document.getElementById("sendBtn")
            ;
            const input =
            document.getElementById("assistantInput")
            ;
            const messages =
            document.getElementById("assistantMessages")
            ;
            assistantBtn.addEventListener("click",
                () => {
                    assistantBox.style.display =
                    assistantBox.style.display ==="block"
                    ? "none"
                    :"block";
                });

                sendBtn.addEventListener("click" ,()=>{
                 
                    const text = input.value.trim();

                    if(text==="") return;

                    messages.innerHTML +=
                    `<p><strong>You:</strong> ${text}</p>`;

                    let reply = "Please contact DK Enterprises for more information.";

                    if(text.toLowerCase().includes("cement"))
                        reply = "We supply premium quality cement.";

                   else
                        if(text.toLowerCase().includes("price"))

                            reply = "Please request a free quote for pricing.";
                             
                    else
                        if(text.toLowerCase().includes("contact"))

                            reply = "Call us or send us a Whatsapp message anytime.";


                            messages.innerHTML +=
                            `<p><strong>DK Assistant:</strong> $(reply)</p>`;

                            input.value ="";

                            messages.scrollTop =
                            messages.scrollHeight;
                }); 


                const authModal =
                document.getElementById("authModal");
                const closeAuth =
                document.getElementById("closeAuth");
                // Example: open popup after 2 seconds
                setTimeout(()=>{
                    if(authModal) {
                        authModal.style.display =
                        "flex";
                    }
                }, 2000);

                if(closeAuth) {
                    closeAuth.addEventListener("click",
                        () => {
                    authModal.style.display =
                    "none";
                });
            }