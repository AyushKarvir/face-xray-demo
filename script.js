const skull = document.getElementById("skull");
const container = document.querySelector(".face-container");

container.addEventListener("mousemove", (e)=>{

    const rect = container.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    skull.style.clipPath =
        `circle(80px at ${x}px ${y}px)`;
});

container.addEventListener("mouseleave", ()=>{

    skull.style.clipPath =
        "circle(0px at 50% 50%)";

});
