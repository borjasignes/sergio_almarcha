document.addEventListener("DOMContentLoaded", (event) => {

    gsap.registerPlugin(ScrollTrigger);

    //listas de texto
    const projectList = document.querySelectorAll(".prj-list li");
    const clientList = document.querySelectorAll(".cli-list li");
    const clientListInf = document.querySelectorAll(".cli-list-btm li");
    const publicationsList = document.querySelectorAll(".publ-list li");
    const contactList = document.querySelectorAll(".cnt-list li");

    //imágenes
    const projectsContainers = document.querySelectorAll(".prj");
    const projectImg = document.querySelectorAll(".prj img")

    // nav
    const secondNav = document.querySelectorAll(".scd-nav");
    const introText = document.querySelectorAll(".text-mask a");

    // secciones
    const clientSection = document.querySelector(".sect-clients");
    const publicationsSection = document.querySelector(".sect-publications");
    const contactSection = document.querySelector(".sect-contact");

    // barra de carga
    const reader = document.querySelector(".color-filled");


    //seteo
    gsap.set([projectList, clientList, clientListInf, publicationsList, contactList], {
        autoAlpha: 0,
    })

    gsap.set(secondNav, {
        autoAlpha: 0,
        y: "12px",
    })

    gsap.set(introText, {
        y: "14px",
    })

    gsap.set(projectImg, {
        y: "-600px",
        scale: 0.2,
    })

    const tl = gsap.timeline({
        defaults: {
            y: 0,
        }
    })

    //Animación inicial (preload)
    tl.to(introText, {
        duration: 1,
        ease: "power4.out",
    }, "+0.5")
        .to(projectImg, {
            duration: 3,
            ease: "power4.out",
        }, "")
        .to(projectImg, {
            duration: 1.5,
            scale: 1,
            ease: "expo.inOut",
            stagger: 0.1,
        }, "-=1.2")
        .to(secondNav, {
            duration: 0.7,
            autoAlpha: 1,
            stagger: 0.12,
        }, "-=2.65")
        .to(projectList, {
            duration: 0.05,
            autoAlpha: 1, //
            stagger: 0.03,
        }, "-=2.3");


    //Animación scrollTrigger proyectos
    projectsContainers.forEach((prj) => {

        gsap.fromTo(prj, {
            scale: 0.5,
        }, {
            scale: 1.1,
            ease: "power4.inOut",
            yoyo: true,
            repeat: 1,

            scrollTrigger: {
                trigger: prj,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
            }
        })
    })

    //Animación scrollTrigger cambio de textos en secciones

    // 1. Clientes
    if (clientSection) {
        const tlSwitch = gsap.timeline({
            scrollTrigger: {
                trigger: clientSection,
                start: "top 60%",
                end: "bottom top",
                toggleActions: "play none none reverse",
            }
        });
        tlSwitch.to(projectList, {
            duration: 0.05,
            autoAlpha: 0,
            stagger: 0.05,
        })
            .to([clientList, clientListInf], {
                duration: 0.05,
                autoAlpha: 1,
                stagger: 0.05,
            }, "<");
    }

    //2. Publications
    if (publicationsSection) {
        const tlSwitchTwo = gsap.timeline({
            scrollTrigger: {
                trigger: publicationsSection,
                start: "top 60%",
                end: "bottom top",
                toggleActions: "play none none reverse",
            }
        });
        tlSwitchTwo.to([clientList, clientListInf], {
            duration: 0.05,
            autoAlpha: 0,
            stagger: 0.05,
        })
            .to(publicationsList, {
                duration: 0.05,
                autoAlpha: 1,
                stagger: 0.05,
            }, "<");
    }

    //3. Contact
    if (contactSection) {
        const tlSwitchThree = gsap.timeline({
            scrollTrigger: {
                trigger: contactSection,
                start: "top 60%",
                end: "bottom top",
                toggleActions: "play none none reverse",
            }
        });
        tlSwitchThree.to(publicationsList, {
            duration: 0.05,
            autoAlpha: 0,
            stagger: 0.05,
        })
            .to(contactList, {
                duration: 0.05,
                autoAlpha: 1,
                stagger: 0.05,
            }, "<");
    }


    //Animación barra de carga
    gsap.to(reader, {
        width: "100%",
        scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 1,
        }

    })

});