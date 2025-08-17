<script>
        // Navigation
        function showSection(sectionName) {
            // Cacher toutes les sections
            const sections = document.querySelectorAll('.section');
            sections.forEach(section => section.classList.remove('active'));
            
            // Afficher la section demandée
            document.getElementById(sectionName).classList.add('active');
            
            // Mettre à jour la navigation
            const navLinks = document.querySelectorAll('.nav-links a');
            navLinks.forEach(link => link.classList.remove('active'));
            event.target.classList.add('active');
        }

        // Prières par thème
        const prayers = {
            gratitude: {
                title: "Prière de Gratitude",
                content: "Seigneur, je Te remercie pour toutes Tes bénédictions. Merci pour ce nouveau jour, pour la santé, pour l'amour qui m'entoure. Aide-moi à garder un cœur reconnaissant en toutes circonstances et à voir Ta main bienveillante dans chaque aspect de ma vie. Que ma gratitude soit un témoignage de Ta bonté. Amen."
            },
            protection: {
                title: "Prière de Protection",
                content: "Père céleste, je Te demande Ta protection divine sur ma famille et moi. Entoure-nous de Tes anges gardiens, protège-nous des dangers visibles et invisibles. Que Ta lumière dissipe toutes les ténèbres autour de nous. Couvre-nous de Ton amour et accorde-nous Ta paix. Amen."
            },
            guerison: {
                title: "Prière de Guérison",
                content: "Seigneur Jésus, Toi qui as guéri les malades et consolé les affligés, je viens à Toi avec confiance. Pose Ta main guérisseuse sur [nom de la personne] et accorde la guérison selon Ta volonté. Fortifie la foi, donne l'espoir et la paix. Que Ta grâce suffise en toutes circonstances. Amen."
            },
            guidance: {
                title: "Prière pour la Guidance",
                content: "Esprit Saint, guide mes pas sur le chemin de la vérité. Éclaire mon intelligence pour prendre les bonnes décisions. Ouvre mon cœur à Ta volonté et donne-moi la sagesse nécessaire pour discerner ce qui est bon. Que je marche toujours dans Ta lumière. Amen."
            },
            paix: {
                title: "Prière pour la Paix",
                content: "Prince de la Paix, accorde-moi Ta paix qui surpasse toute intelligence. Calme les tempêtes de mon cœur et donne-moi la sérénité d'accepter ce que je ne peux changer. Aide-moi à être un instrument de paix dans ce monde troublé. Amen."
            },
            famille: {
                title: "Prière pour la Famille",
                content: "Seigneur, je Te confie ma famille. Bénis chacun de ses membres, protège-les et guide-les. Accorde-nous l'unité dans l'amour, la patience dans les épreuves et la joie dans le partage. Que notre foyer soit un reflet de Ton amour divin. Amen."
            }
        };

        function showPrayer(theme) {
            // Mettre à jour les boutons
            const buttons = document.querySelectorAll('.theme-btn');
            buttons.forEach(btn => btn.classList.remove('active'));
            event.target.classList.add('active');
            
            // Afficher la prière
            const prayerDisplay = document.getElementById('prayer-display');
            const prayer = prayers[theme];
            prayerDisplay.innerHTML = `
                <h3>${prayer.title}</h3>
                <p><em>"${prayer.content}"</em></p>
            `;
        }

        // Formulaire de témoignage
        document.getElementById('testimony-form').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const title = document.getElementById('title').value;
            const testimony = document.getElementById('testimony').value;
            
            // Créer un nouveau témoignage
            const testimonyList = document.querySelector('.testimony-list');
            const newTestimony = document.createElement('div');
            newTestimony.className = 'testimony-item';
            newTestimony.innerHTML = `
                <div class="testimony-title">${name} - ${title}</div>
                <p>"${testimony}"</p>
            `;
            
            testimonyList.appendChild(newTestimony);
            
            // Réinitialiser le formulaire
            this.reset();
            
            // Message de confirmation
            alert('Merci pour votre témoignage ! Il a été ajouté avec succès.');
        });

        // Animation au scroll
        window.addEventListener('scroll', function() {
            const header = document.querySelector('header');
            if (window.scrollY > 100) {
                header.style.background = 'rgba(255, 255, 255, 0.98)';
            } else {
                header.style.background = 'rgba(255, 255, 255, 0.95)';
            }
        });
    </script>