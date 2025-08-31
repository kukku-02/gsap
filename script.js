//     document.addEventListener("DOMContentLoaded", (event) => {
//   gsap.registerPlugin(ScrollToPlugin)
  // gsap code here!
    //   site title animation
    // gsap.fromTo("#title",{
        
    //     y:-180
    // },{
    //     y:0,
    //     scrollTrigger : {
    //         trigger: "#title",
    //         end : "bottom top",
    //         invalidateOnRefresh : true,
    //         scrub: 2,
    //         ease: "expoScale(0.5,7,none)",
    //     }
    
    // })

    // })



    

    gsap.fromTo("#title",
    {scale:5.2, y: -180 },
    {
        scale:1,
        y: 0,
        duration: 1,
        ease: "expo.out", // Or "power4.out"
        scrollTrigger: {
            trigger: "#title",
            end: "bottom top",
            invalidateOnRefresh: true,
            scrub: 2,
        }
    }
);

// discover section
const discover_tl = gsap.timeline({
  scrollTrigger: { // ✅ fixed typo
    trigger: ".slide",
    start:"top 20%",
    scrub: 2,
    
  }
});

discover_tl.to(".slide1", {
  y: 220,
  ease: "power2.out" // ✅ correct placement
});
discover_tl.to(".slide2", {
  y: 220,
  ease: "power2.out" // ✅ correct placement
});
discover_tl.to(".slide3", {
  y: 220,
  ease: "power2.out" // ✅ correct placement
});
discover_tl.to(".slide4", {
  y: 220,
  ease: "power2.out" // ✅ correct placement
});


// watch section
const gridwrapper=gsap.utils.toArray(".grid-item")
gridwrapper.forEach(wrapper=>{
    const boxes=wrapper.querySelectorAll(".box"); //select all box

    boxes.forEach(box=>{
        gsap.from(box,{
            y:500,
            duration:0.5,
            scrollTrigger:{
                trigger:box,
                start:"top bottom",
                end : "bottom top",
                scrub:4
            }
        })
    })
})

// change text
const heading=document.querySelector(".watch-title h2");
const sections=gsap.utils.toArray(".grid-wrapper")

let text_h2=gsap.timeline({
    scrollTrigger:{
        trigger:"#watch",
        start:"top 0%",
        scrub:2,
        ease:"ease",
        
        
    }
})

// change text scroll
sections.forEach((section,i)=>{
    // gsap animation
    ScrollTrigger.create({
        trigger:section,
        start:"bottom-=20% bottom",
        end:"bottom top",
        onEnter:()=>{
            updateHeading(i)
            
        },
        onEnterBack:()=>{
            updateHeading(i)
           
        }
    })
})

function updateHeading(index){
    const headingTexts=["Trending watches..."];
    heading.textContent=headingTexts[index]
}


updateHeading(0)




// export default function copy({children,animateOnScroll=true,delay=0}) {
//     const containerRef=useRef(null);
//     const elementRef =useRef([]);
//     const splitRef=useRef([]);
//     const lines=useRef([]);

//     useGSAP(
//         ()=>{
//             if(!containerRef.current) return;

//             splitRef.current=[];
//             elementRef.current=[]
//             lines.current=[];

//             let elements=[];
//             if(containerRef.current.hasAttribute("data-copy-wrapper")){
//                 elements=Array.from(containerRef.current.children);
//             }else{
//                 elements=[containerRef.current];
//             }

//             elements.forEach((element)=>{
//                 elementRef.current.push(element);

//                 const split=SplitText.create(element,{
//                     type:"lines",
//                     mask:"lines",
//                     lineClass:"line++"
//                 });
//                 splitRef.current.push(split);

//                 const computedStyle=window.getComputedStyle(element);
//                 const textIndent=computedStyle.textIndent;

//                 if(textIndent && textIndent== "0px")
//             });

    
//         },
//         {
//             scope:containerRef,
//             dependencies:[animateOnScroll,delay],
//         }
//     );
//  return React.cloneElement(children,{ref:containerRef});
// }
// gsap.registerPlugin(ScrollTrigger);

// gsap.from(".story p span",{
//   scrollTrigger: {
//     trigger: ".story",
//     start: "top 80%",
//     toggleActions: "play reverse play reverse", // replay on scroll in/out
//     markers: false, // set true for debugging
//   },
//   opacity: 0,
//   y: 30,
//   duration: 1,
//   stagger: 0.3,
//   ease: "power2.out"
// });


gsap.registerPlugin(ScrollTrigger);

// Animation for .story
gsap.from(".story p span", {
    scrollTrigger: {
        trigger: ".story",
        start: "top 50%",
        toggleActions: "play reverse play reverse",
    },
    opacity: 0,
    y: 50,
    duration: 1,
    ease: "power2.out",
    stagger: 0.2,
});

// Animation for .down
gsap.from(".down p span", {
    scrollTrigger: {
        trigger: ".down",
        start: "top 50%",
        toggleActions: "play reverse play reverse",
    },
    opacity: 0,
    y: 50,
    duration: 1,
    ease: "power2.out",
    stagger: 0.2,
});
// cartier
gsap.from(".car p span", {
    scrollTrigger: {
        trigger: ".car",
        start: "top 50%",
        toggleActions: "play reverse play reverse",
    },
    opacity: 0,
    y: 50,
    duration: 1,
    ease: "power2.out",
    stagger: 0.2,
});
// omega
gsap.from(".omega p span", {
    scrollTrigger: {
        trigger: ".omega",
        start: "top 50%",
        toggleActions: "play reverse play reverse",
    },
    opacity: 0,
    y: 50,
    duration: 1,
    ease: "power2.out",
    stagger: 0.2,
});
