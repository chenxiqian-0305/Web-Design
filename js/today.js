// JavaScript Document
if(window.jQuery){
$(document).ready(function(){  


    //group
    if($.fn.fancybox){
    $(".fancybox").fancybox({
        openEffect  : 'elastic', //'elastic', 'fade' or 'none'
        closeEffect : 'fade'
    });


    //single
    $("#s2").fancybox({
        openEffect  : 'elastic',
        closeEffect : 'elastic',


        helpers : {
            title : {
                type : 'float' // 'float', 'inside', 'outside' or 'over'
            }
        }
    });
    }




});
}


document.addEventListener('DOMContentLoaded',()=>{
    const menu = document.querySelector('.burger-btn');
    const nav = document.querySelector('.navbar');
    const header = document.querySelector('.main-header');
    const floats = document.querySelectorAll('.float');
    const blueCircle = document.querySelector('.blue-circle');
    const rollingDot = document.querySelector('.square-blue');
    const setHeaderSpace = ()=>{
        if(!header){
            return;
        }


        document.body.style.paddingTop = `${header.offsetHeight}px`;
    };


    if(menu && nav){
        menu.addEventListener('click',()=>{
            menu.classList.toggle('active');
            nav.classList.toggle('is-open');
            setHeaderSpace();
        });


        window.addEventListener('resize',()=>{
            if(window.innerWidth >= 768){
                menu.classList.remove('active');
                nav.classList.remove('is-open');
            }


            setHeaderSpace();
        });


        setHeaderSpace();
    }


    document.addEventListener('mousemove',(e)=>{


        let x = (e.clientX/window.innerWidth-0.5)*10;
        let y = (e.clientY/window.innerHeight-0.5)*10;


        floats.forEach(item=>{


            item.style.transform =
            `translate(${x}px,${y}px)`;


        });


        if(rollingDot){
            let dotX = (e.clientX/window.innerWidth-0.5)*110;
            rollingDot.style.setProperty('--mouse-shift',`${dotX}px`);
        }


    });


    if(blueCircle){
        const burstSquares = ()=>{
            const colors = ['#ffffff','#22d48d','#d98cff','#ffe066'];


            for(let i = 0; i < 18; i++){
                const square = document.createElement('span');
                const angle = Math.random() * Math.PI * 2;
                const distance = 70 + Math.random() * 65;


                square.className = 'confetti-square';
                square.style.setProperty('--tx', `${Math.cos(angle) * distance}px`);
                square.style.setProperty('--ty', `${Math.sin(angle) * distance}px`);
                square.style.setProperty('--spin', `${Math.random() * 540 + 120}deg`);
                square.style.setProperty('--color', colors[i % colors.length]);


                blueCircle.appendChild(square);
                square.addEventListener('animationend',()=>square.remove());
            }
        };


        blueCircle.addEventListener('mouseenter',burstSquares);
        blueCircle.addEventListener('click',burstSquares);
    }


    const tabs = document.querySelectorAll('.language-tab');
    const contentArea = document.querySelector('[data-page-content]');


    if(tabs.length && contentArea){
        const fallbackContent = {
            html:{
                introduction:'HTML is the structure of a web page. I use it to decide what each part means: a title, a section, a paragraph, a navigation area, or a button.',
                mainConcept:'The most important idea is semantic markup. When the tags match the meaning of the content, the page becomes easier to style, easier to read, and friendlier to different screen sizes.',
                myNote:'For my own pages, I want to keep HTML simple first. If the layout feels confusing, I check the structure before adding more CSS.'
            },
            css:{
                introduction:'CSS controls the visual feeling of the site. Color, spacing, layout, hover states, and responsive design all come from CSS.',
                mainConcept:'The main concept is relationship: each element needs space, rhythm, and hierarchy. Flexbox and media queries help the same design work on both desktop and phone.',
                myNote:'I like using small interactive details in CSS, such as hover color changes and gentle motion, because they make the page feel more alive without adding too much complexity.'
            },
            php:{
                introduction:'PHP is a server-side language. It can prepare page content, work with forms, connect to a database, and return dynamic HTML to the browser.',
                mainConcept:'The key idea is that PHP runs before the page reaches the user. It can decide what information should appear, then send the final result to the browser.',
                myNote:'When I study PHP, I try to separate logic from layout. Clean variable names and small repeated patterns make the code much easier to understand later.'
            },
            js:{
                introduction:'JavaScript adds behavior to a web page. It can react to clicks, change text, create animation, and update content without rebuilding the whole page.',
                mainConcept:'The main concept is interaction. JavaScript listens for user actions, finds elements in the document, and changes the page based on what happened.',
                myNote:'For this website, JavaScript is useful for small experiences: the hamburger menu, moving decorations, square bursts, and switching coding notes from JSON.'
            }
        };


        const renderTopic = (content, topic)=>{
            const selectedContent = content[topic] || content.html;


            Object.keys(selectedContent).forEach((key)=>{
                const field = document.querySelector(`[data-content-field="${key}"]`);


                if(field){
                    field.textContent = selectedContent[key];
                }
            });
        };


        const setupTabs = (content)=>{
            tabs.forEach((tab)=>{
                tab.addEventListener('click',()=>{
                    tabs.forEach((item)=>item.classList.remove('active'));
                    tab.classList.add('active');
                    renderTopic(content,tab.dataset.topic);
                });
            });


            renderTopic(content,'html');
        };


        fetch('js/page-content.json')
            .then((response)=>response.ok ? response.json() : fallbackContent)
            .then(setupTabs)
            .catch(()=>setupTabs(fallbackContent));
    }
});


$(document).ready(function() {
    function playTypingAnimation() {
        const $title = $('.hero-title, .hero-mobile-name');
        
        $title.css('animation', 'none');
        $title.each(function() { this.offsetHeight; }); 
        
        $title.css('animation', '');
    }

    playTypingAnimation();

    window.addEventListener('pageshow', function(event) {
        if (event.persisted) {
            playTypingAnimation(); 
        }
    });
});