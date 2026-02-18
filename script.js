document.addEventListener('DOMContentLoaded', function() {

    const mybutton = document.getElementById("back-to-top");

    if (mybutton) {
        window.onscroll = function() {
            if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
                mybutton.style.display = "block";
            } else {
                mybutton.style.display = "none";
            }
        };

        mybutton.addEventListener("click", function() {
            window.scrollTo({
                top: 0,
                behavior: "smooth" 
            });
        });
    }

    const sidebar = document.getElementById('criteria-sidebar');
    const openBtn = document.getElementById('criteria-toggle');
    const closeBtn = document.getElementById('close-sidebar');

    if (sidebar && openBtn && closeBtn) {
        openBtn.addEventListener('click', function() {
            sidebar.classList.add('open');
            openBtn.style.display = 'none'; 
        });

        closeBtn.addEventListener('click', function() {
            sidebar.classList.remove('open');
            setTimeout(() => {
                openBtn.style.display = 'block'; 
            }, 300);
        });

        document.addEventListener('click', function(event) {
            if (!sidebar.contains(event.target) && !openBtn.contains(event.target) && sidebar.classList.contains('open')) {
                sidebar.classList.remove('open');
                openBtn.style.display = 'block';
            }
        });
    }

    const toggleBtn = document.getElementById('contrast-toggle');
    
    if (toggleBtn) {
        toggleBtn.addEventListener('click', function() {
            document.body.classList.toggle('high-contrast');
            
            if (document.body.classList.contains('high-contrast')) {
                toggleBtn.textContent = 'Standard Mode';
            } else {
                toggleBtn.textContent = 'Contrast Mode';
            }
        });
    }
});