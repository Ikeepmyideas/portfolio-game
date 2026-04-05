const i18n = {
    fr: {
        welcome: { title: "BIENVENUE DANS LE PARCOURS D'ASMA 🌸", keys: "Utilise Q / D ou les FLÈCHES pour tourner", action: "RETOURNE-TOI !", click: "L'aventure commence derrière toi... Clique pour explorer" },
        ui: { progression: "Progression", badge: "🥋 CEINTURE MARRON (7 ANS)", objectives: "OBJECTIFS", secrets: "Secrets trouvés", interact: "ESPACE POUR INTERAGIR 🌸", backward: "RECULER", forward: "AVANCER", party: "FÊTE !", closeBtn: "Quête validée" },
        final: { title: "EXPLORATION TERMINÉE ! 🏆", thanks: "Merci infiniment pour votre temps.", text: "J'espère que ce voyage interactif à travers mon parcours vous a plu. N'hésitez pas à me contacter sur LinkedIn pour toute suggestion!", github: "Liker mon Repo GitHub", linkedin: "Me contacter sur LinkedIn", resume: "Retourner explorer" },
        quests: { education: "Formation Académique", experience: "Expériences Pro", skills: "Arbre des Compétences", hobbies: "Mode de Vie & Karaté", links: "Réseaux & Contact", academy: "Atteindre l'Académie" },
        sections: {
            education: { 
                title: "PARCOURS ACADÉMIQUE", 
                subtitle: "L'excellence scientifique au service de la santé", 
            content: `<div class="space-y-6"><div class="flex gap-6 items-start p-6 bg-blue-50 rounded-3xl border-l-8 border-blue-500 shadow-sm"><span class="text-4xl">🎓</span><div><h4 class="font-bold text-xl text-blue-900 mb-1">Master Ingénierie de la Santé</h4><p class="text-blue-800/70 font-medium italic">Spécialité IA des systèmes de santé - Université Marie et Louis Pasteur (UMLP)</p><p class="text-sm text-blue-900 mt-2">Formation axée sur l’intelligence artificielle appliquée à la santé : machine learning, deep learning, traitement de données médicales, modélisation statistique et analyse de signaux. Projets interdisciplinaires en collaboration avec des experts métiers et utilisation d’environnements cloud et outils data modernes.</p></div></div><div class="grid grid-cols-1 md:grid-cols-2 gap-6"><div class="p-6 bg-slate-50 rounded-2xl border border-slate-200"><h5 class="font-bold text-[#d63384] mb-1 uppercase text-xs tracking-widest">Bachelor IA & Big Data</h5><p class="text-sm font-bold text-slate-500 mb-2 italic">École Supérieure de Génie Informatique (ESGI)</p><p class="text-sm text-slate-700">Apprentissage des fondamentaux en data science et ingénierie logicielle : Python, SQL, data visualisation, machine learning, structures de données et développement d’applications. Réalisation de projets concrets autour de l’analyse de données et des systèmes intelligents.</p><p class="text-sm font-semibold text-slate-900 mt-2">Diplômé avec mention</p></div><div class="p-6 bg-slate-50 rounded-2xl border border-slate-200"><h5 class="font-bold text-[#d63384] mb-1 uppercase text-xs tracking-widest">Classe Préparatoire</h5><p class="text-sm italic">Scientifique Intégrée (ESIEA)</p><p class="text-sm text-slate-700">Formation scientifique intensive en mathématiques, informatique et physique, développant rigueur analytique, capacités de résolution de problèmes complexes et méthodes de travail structurées.</p></div></div><div class="p-6 bg-pink-50 rounded-2xl border-2 border-dashed border-pink-200 text-center"><h4 class="text-lg font-bold text-pink-900">Baccalauréat Scientifique</h4><p class="text-sm text-pink-800 mt-1">Spécialité scientifique avec solide base en mathématiques et sciences fondamentales.</p></div></div>`            },
            experience: { 
                title: "TIMELINE PROFESSIONNELLE", 
                subtitle: "De l'industrie pharmaceutique à l'aéronautique", 
                content: `<div class="space-y-8 py-4"><div class="relative pl-10 border-l-4 border-[#ff69b4] space-y-12"><div class="relative"><div class="absolute -left-[54px] top-1 bg-white border-4 border-[#ff69b4] w-8 h-8 rounded-full flex items-center justify-center">🧪</div><h4 class="text-xl font-bold text-slate-900">Data Scientist @ Industrie Pharmaceutique (SERVIER)</h4><p class="text-xs font-bold text-[#ff69b4] uppercase tracking-widest mb-3">Depuis septembre 2025</p><p>Participation au développement et à la mise en production de solutions de data science (algorithmes, modèles de machine learning) en collaboration avec les équipes métier, en utilisant Python, SQL et des environnements cloud.</p></div><div class="relative"><div class="absolute -left-[54px] top-1 bg-white border-4 border-slate-400 w-8 h-8 rounded-full flex items-center justify-center">✈️</div><h4 class="text-xl font-bold text-slate-900">Data Engineer @ Aéronautique (SAFRAN)</h4><p class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">2024 - 2025 (1 an)</p><p>Développement d’un outil Python permettant de créer et mettre à jour une base de données de fiabilité. Intégration d’un modèle d’IA pour analyser, catégoriser et identifier les causes des défaillances. Automatisation des mises à jour des données à chaque ajout de nouveau document.</p></div><div class="relative"><div class="absolute -left-[54px] top-1 bg-white border-4 border-teal-500 w-8 h-8 rounded-full flex items-center justify-center">📱</div><h4 class="text-xl font-bold text-slate-900">Développeur Android & Chef de Projet (Altarasa)</h4><p class="text-xs font-bold text-teal-600 uppercase tracking-widest mb-3">2024 (Stage en startup)</p><p>Conception et développement de fonctionnalités pour des applications Android (Java/Kotlin).<br>Collaboration avec l’équipe design afin d’améliorer l’expérience utilisateur.<br>Participation à l’intégration de nouvelles technologies et frameworks.<br>Tests, débogage et optimisation du code pour garantir performance et fiabilité.<br>Contribution à la documentation technique et aux guides utilisateurs.<br>Participation active aux réunions d’équipe et à la planification des projets.</p></div><div class="relative"><div class="absolute -left-[54px] top-1 bg-white border-4 border-teal-500 w-8 h-8 rounded-full flex items-center justify-center">🌐</div><h4 class="text-xl font-bold text-slate-900">Développeur Web (Architoi)</h4><p class="text-xs font-bold text-teal-600 uppercase tracking-widest mb-3">2023 (Stage en startup)</p><p>Développement de fonctionnalités interactives et dynamiques avec Vue.js.<br>Utilisation de composants Vue pour modéliser l’interface utilisateur.<br>Intégration des fonctionnalités front-end avec le back-end Laravel.<br>Création d’API RESTful pour permettre la communication entre Vue.js et Laravel.<br>Gestion des états de l’application avec Vuex.</p></div></div></div>`
                },
            skills: { 
                        title: "ARBRE DES COMPÉTENCES", 
                        subtitle: "Expertise issue de l'ESGI (Tronc Commun & IABD)", 
                        content: `<div class="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div class="space-y-6">
                                <h4 class="marker text-2xl text-blue-600">Hard Skills</h4>
                                <div class="space-y-4">
                                    <div class="p-4 bg-blue-50 rounded-2xl border border-blue-100">
                                        <h5 class="font-bold text-blue-800 mb-1">IA & Data Science</h5>
                                        <p class="text-sm text-slate-600">Deep Learning (PyTorch), Machine Learning (Scikit-Learn), NLP, Computer Vision, Statistiques Appliquées.</p>
                                    </div>
                                    <div class="p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
                                        <h5 class="font-bold text-indigo-800 mb-1">Développement Web</h5>
                                        <p class="text-sm text-slate-600">HTML5, CSS3, JavaScript (ES6+), React.js, Node.js, PHP.</p>
                                    </div>
                                    <div class="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                                        <h5 class="font-bold text-slate-800 mb-1">Génie Logiciel & Big Data</h5>
                                        <p class="text-sm text-slate-600">Python, Java, C++, Spark, Hadoop, NoSQL (MongoDB), Docker, Git.</p>
                                    </div>
                                </div>
                            </div>
                            <div class="space-y-6">
                                <h4 class="marker text-2xl text-teal-600">Soft Skills</h4>
                                <ul class="space-y-3">
                                    <li class="flex items-center gap-3 p-3 bg-teal-50 rounded-xl text-teal-900 font-medium">
                                        <i data-lucide="check-circle-2" class="w-5 h-5 text-teal-600"></i> Gestion de projet Agile (Scrum, Kanban)
                                    </li>
                                    <li class="flex items-center gap-3 p-3 bg-teal-50 rounded-xl text-teal-900 font-medium">
                                        <i data-lucide="check-circle-2" class="w-5 h-5 text-teal-600"></i> Vulgarisation technique & Communication
                                    </li>
                                    <li class="flex items-center gap-3 p-3 bg-teal-50 rounded-xl text-teal-900 font-medium">
                                        <i data-lucide="check-circle-2" class="w-5 h-5 text-teal-600"></i> Adaptabilité critique & Curiosité technologique
                                    </li>
                                    <li class="flex items-center gap-3 p-3 bg-teal-50 rounded-xl text-teal-900 font-medium">
                                        <i data-lucide="check-circle-2" class="w-5 h-5 text-teal-600"></i> Esprit d'analyse & Résolution de problèmes complexes
                                    </li>
                                    <li class="flex items-center gap-3 p-3 bg-teal-50 rounded-xl text-teal-900 font-medium">
                                        <i data-lucide="check-circle-2" class="w-5 h-5 text-teal-600"></i> Leadership & Mentorat d'équipe
                                    </li>
                                    <li class="flex items-center gap-3 p-3 bg-teal-50 rounded-xl text-teal-900 font-medium">
                                        <i data-lucide="check-circle-2" class="w-5 h-5 text-teal-600"></i> Rigueur & Éthique de la donnée
                                    </li>
                                </ul>
                            </div>
                        </div>` 
                    },
                hobbies: { 
                        title: "PASSIONS & LANGUES", 
                        subtitle: "Équilibre, culture et communication", 
                        content: `<div class="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div class="space-y-6">
                                <h4 class="marker text-2xl text-[#d63384]">Loisirs & Sports</h4>
                                <div class="space-y-4">
                                    <div class="p-4 bg-pink-50 rounded-2xl border border-pink-100">
                                        <h5 class="font-bold text-pink-800 mb-1">Karaté (7 ans) 🥋</h5>
                                        <p class="text-sm text-slate-700"><strong>Ceinture Marron</strong>. Travail sur la discipline, la rigueur et le respect.</p>
                                    </div>
                                    <div class="p-4 bg-orange-50 rounded-2xl border border-orange-100">
                                        <h5 class="font-bold text-orange-800 mb-1">Culture Pop 🎌</h5>
                                        <p class="text-sm text-slate-700">Passionné par l'univers des <strong>Mangas et des Animés</strong>, sources d'inspiration et d'imagination.</p>
                                    </div>
                                    <div class="p-4 bg-green-50 rounded-2xl border border-green-100">
                                        <h5 class="font-bold text-green-800 mb-1">Nutrition & Santé 🥑</h5>
                                        <p class="text-sm text-slate-700">Approche scientifique de la santé métabolique et du bien-être.</p>
                                    </div>
                                </div>
                            </div>
                            <div class="space-y-6">
                                <h4 class="marker text-2xl text-blue-600">Compétences Linguistiques</h4>
                                <div class="grid grid-cols-1 gap-3">
                                    <div class="flex justify-between items-center p-3 bg-slate-50 rounded-xl border border-slate-200">
                                        <span class="font-bold">Français 🇫🇷</span>
                                        <span class="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full font-bold uppercase">Maternel</span>
                                    </div>
                                    <div class="flex justify-between items-center p-3 bg-slate-50 rounded-xl border border-slate-200">
                                        <span class="font-bold">Tachlhit</span>
                                        <span class="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full font-bold uppercase">Maternel</span>
                                    </div>
                                    <div class="flex justify-between items-center p-3 bg-slate-50 rounded-xl border border-slate-200">
                                        <span class="font-bold">Anglais 🇬🇧</span>
                                        <span class="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full font-bold uppercase">Niveau C1</span>
                                    </div>
                                    <div class="flex justify-between items-center p-3 bg-slate-50 rounded-xl border border-slate-200">
                                        <span class="font-bold">Espagnol 🇪🇸</span>
                                        <span class="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full font-bold uppercase">Niveau B2</span>
                                    </div>
                                    <div class="flex justify-between items-center p-3 bg-slate-50 rounded-xl border border-slate-200">
                                        <span class="font-bold">Japonais 🇯🇵</span>
                                        <span class="text-xs bg-red-100 text-red-800 px-2 py-1 rounded-full font-bold uppercase">Niveau N5</span>
                                    </div>
                                </div>
                                <p class="text-xs text-slate-400 italic mt-2">Passionné par l'apprentissage des langues et les échanges interculturels.</p>
                            </div>
                        </div>` 
                    },
                links: { 
                    title: "RÉSEAUX PROFESSIONNELS", 
                    subtitle: "Restons connectés", 
                    content: `<div class="grid grid-cols-1 gap-4 py-4"><a href="https://www.linkedin.com/in/asma-mougni" target="_blank" class="social-link"><i data-lucide="linkedin"></i> LinkedIn - Profil Professionnel</a><a href="https://github.com/Ikeepmyideas" target="_blank" class="social-link"><i data-lucide="github"></i> GitHub - Projets</a></div>` 
                    },
                secret: { 
                    title: "MISSION ACCOMPLIE !", 
                    subtitle: "Bravo !", 
                    content: `<div class="text-center py-6"><div class="text-7xl mb-6">🎖️</div><h3 class="text-2xl font-bold text-slate-900 uppercase">Tout a été découvert !</h3></div>` 
                    }
                }
            },
    en: {
        welcome: { 
            title: "WELCOME TO THE GAME 🌸", 
            keys: "Use Q / D or ARROW KEYS to turn", 
            action: "TURN AROUND!", 
            click: "The adventure starts behind you... Click to explore" 
        },
        ui: { 
            progression: "Progression", 
            badge: "🥋 BROWN BELT (7 YEARS)", 
            objectives: "OBJECTIVES", 
            secrets: "Secrets found", 
            interact: "SPACE TO INTERACT 🌸", 
            backward: "BACKWARD", 
            forward: "FORWARD", 
            party: "PARTY!", 
            closeBtn: "Quest Completed" 
        },
        final: { 
            title: "EXPLORATION COMPLETE! 🏆", 
            thanks: "Thank you so much for your time.", 
            text: "I hope you enjoyed this interactive journey through my background. Feel free to contact me on LinkedIn for any suggestions!", 
            github: "Like my GitHub Repo", 
            linkedin: "Contact me on LinkedIn", 
            resume: "Return to the game" },
        quests: { 
            education: "Academic Records", 
            experience: "Professional Exp", 
            skills: "Skill Tree", 
            hobbies: "Lifestyle & Karate", 
            links: "Social & Contact", 
            academy: "Reach the Academy" },
        sections: {
            education: { 
                title: "ACADEMIC JOURNEY", 
                subtitle: "Scientific excellence in healthcare", 
                content: `<div class="space-y-6"><div class="flex gap-6 items-start p-6 bg-blue-50 rounded-3xl border-l-8 border-blue-500 shadow-sm"><span class="text-4xl">🎓</span><div><h4 class="font-bold text-xl text-blue-900 mb-1">Master’s in Health Engineering</h4><p class="text-blue-800/70 font-medium italic">Specialization in AI for Healthcare Systems - University Marie and Louis Pasteur (UMLP)</p><p class="text-sm text-blue-900 mt-2">Program focused on artificial intelligence applied to healthcare: machine learning, deep learning, medical data processing, statistical modeling, and signal analysis. Interdisciplinary projects in collaboration with domain experts, using modern data tools and cloud environments.</p></div></div><div class="grid grid-cols-1 md:grid-cols-2 gap-6"><div class="p-6 bg-slate-50 rounded-2xl border border-slate-200"><h5 class="font-bold text-[#d63384] mb-1 uppercase text-xs tracking-widest">Bachelor’s in AI & Big Data</h5><p class="text-sm font-bold text-slate-500 mb-2 italic">École Supérieure de Génie Informatique (ESGI)</p><p class="text-sm text-slate-700">Strong foundation in data science and software engineering: Python, SQL, data visualization, machine learning, data structures, and application development. Hands-on projects focused on data analysis and intelligent systems.</p><p class="text-sm font-semibold text-slate-900 mt-2">Graduated with honors</p></div><div class="p-6 bg-slate-50 rounded-2xl border border-slate-200"><h5 class="font-bold text-[#d63384] mb-1 uppercase text-xs tracking-widest">Preparatory Classes</h5><p class="text-sm italic">Integrated Scientific Program (ESIEA)</p><p class="text-sm text-slate-700">Intensive scientific training in mathematics, computer science, and physics, developing strong analytical thinking, problem-solving skills, and structured working methods.</p></div></div><div class="p-6 bg-pink-50 rounded-2xl border-2 border-dashed border-pink-200 text-center"><h4 class="text-lg font-bold text-pink-900">Scientific High School Diploma</h4><p class="text-sm text-pink-800 mt-1">Specialized in science with a strong foundation in mathematics and core scientific subjects.</p></div></div>`},
            experience: { 
                title: "PROFESSIONAL TIMELINE", 
                subtitle: "From Aeronautics to Pharma", 
                content: `<div class="space-y-8 py-4"><div class="relative pl-10 border-l-4 border-[#ff69b4] space-y-12"><div class="relative"><div class="absolute -left-[54px] top-1 bg-white border-4 border-[#ff69b4] w-8 h-8 rounded-full flex items-center justify-center">🧪</div><h4 class="text-xl font-bold text-slate-900">Data Scientist @ Pharma Industry (SERVIER)</h4><p class="text-xs font-bold text-[#ff69b4] uppercase tracking-widest mb-3">Since September 2025</p><p>Participation in the development and deployment of data science solutions (algorithms, machine learning models) in collaboration with business teams, using Python, SQL, and cloud environments.</p></div><div class="relative"><div class="absolute -left-[54px] top-1 bg-white border-4 border-slate-400 w-8 h-8 rounded-full flex items-center justify-center">✈️</div><h4 class="text-xl font-bold text-slate-900">Data Engineer @ Aeronautics (SAFRAN)</h4><p class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">2024 - 2025 (1 year)</p><p>Development of a Python tool to create and update a reliability database. Integration of an AI model to analyze, categorize, and identify the causes of failures. Automation of data updates with each new document addition.</p></div><div class="relative"><div class="absolute -left-[54px] top-1 bg-white border-4 border-teal-500 w-8 h-8 rounded-full flex items-center justify-center">📱</div><h4 class="text-xl font-bold text-slate-900">Android Dev & Project Lead (Altarasa)</h4><p class="text-xs font-bold text-teal-600 uppercase tracking-widest mb-3">2024 (Startup Intern)</p><p>Design and development of features for Android applications (Java/Kotlin).<br> Collaboration with the design team to enhance user experience. <br>Participation in the integration of new technologies and frameworks. <br>Testing, debugging, and code optimization for performance and reliability. <br>Contribution to technical documentation and user guides. <br>Active participation in team meetings and project planning.</p></div><div class="relative"><div class="absolute -left-[54px] top-1 bg-white border-4 border-teal-500 w-8 h-8 rounded-full flex items-center justify-center">🌐</div><h4 class="text-xl font-bold text-slate-900">Web Developer (Architoi)</h4><p class="text-xs font-bold text-teal-600 uppercase tracking-widest mb-3">2023 (Startup Intern)</p><p>Development of interactive and dynamic features with Vue.js. <br>Using Vue components to model the user interface. <br>Integration of front-end features with the back-end Laravel. <br>Creation of RESTful APIs to enable communication between Vue.js and Laravel. <br> Management of application states with Vuex.</p></div></div></div>` },
            skills: { 
                        title: "SKILL TREE", 
                        subtitle: "Expertise from ESGI (Core & IABD)", 
                        content: `<div class="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div class="space-y-6">
                                <h4 class="marker text-2xl text-blue-600">Hard Skills</h4>
                                <div class="space-y-4">
                                    <div class="p-4 bg-blue-50 rounded-2xl border border-blue-100">
                                        <h5 class="font-bold text-blue-800 mb-1">AI & Data Science</h5>
                                        <p class="text-sm text-slate-600">Deep Learning (PyTorch), Machine Learning (Scikit-Learn), NLP, Computer Vision, Applied Statistics.</p>
                                    </div>
                                    <div class="p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
                                        <h5 class="font-bold text-indigo-800 mb-1">Web Development</h5>
                                        <p class="text-sm text-slate-600">HTML5, CSS3, JavaScript (ES6+), React.js, Node.js, PHP.</p>
                                    </div>
                                    <div class="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                                        <h5 class="font-bold text-slate-800 mb-1">Software Engineering & Big Data</h5>
                                        <p class="text-sm text-slate-600">Python, Java, C++, Spark, Hadoop, NoSQL (MongoDB), Docker, Git.</p>
                                    </div>
                                </div>
                            </div>
                            <div class="space-y-6">
                                <h4 class="marker text-2xl text-teal-600">Soft Skills</h4>
                                <ul class="space-y-3">
                                    <li class="flex items-center gap-3 p-3 bg-teal-50 rounded-xl text-teal-900 font-medium">
                                        <i data-lucide="check-circle-2" class="w-5 h-5 text-teal-600"></i> Agile Project Management (Scrum, Kanban)
                                    </li>
                                    <li class="flex items-center gap-3 p-3 bg-teal-50 rounded-xl text-teal-900 font-medium">
                                        <i data-lucide="check-circle-2" class="w-5 h-5 text-teal-600"></i> Technical Storytelling & Communication
                                    </li>
                                    <li class="flex items-center gap-3 p-3 bg-teal-50 rounded-xl text-teal-900 font-medium">
                                        <i data-lucide="check-circle-2" class="w-5 h-5 text-teal-600"></i> Critical Adaptability & Tech Curiosity
                                    </li>
                                    <li class="flex items-center gap-3 p-3 bg-teal-50 rounded-xl text-teal-900 font-medium">
                                        <i data-lucide="check-circle-2" class="w-5 h-5 text-teal-600"></i> Analytical Thinking & Complex Problem Solving
                                    </li>
                                    <li class="flex items-center gap-3 p-3 bg-teal-50 rounded-xl text-teal-900 font-medium">
                                        <i data-lucide="check-circle-2" class="w-5 h-5 text-teal-600"></i> Team Leadership & Mentoring
                                    </li>
                                    <li class="flex items-center gap-3 p-3 bg-teal-50 rounded-xl text-teal-900 font-medium">
                                        <i data-lucide="check-circle-2" class="w-5 h-5 text-teal-600"></i> Data Ethics & Rigor
                                    </li>
                                </ul>
                            </div>
                        </div>` 
                    },
            hobbies: { 
                        title: "PASSIONS & LANGUAGES", 
                        subtitle: "Balance, culture and communication", 
                        content: `<div class="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div class="space-y-6">
                                <h4 class="marker text-2xl text-[#d63384]">Hobbies & Sports</h4>
                                <div class="space-y-4">
                                    <div class="p-4 bg-pink-50 rounded-2xl border border-pink-100">
                                        <h5 class="font-bold text-pink-800 mb-1">Karate (7 years) 🥋</h5>
                                        <p class="text-sm text-slate-700"><strong>Brown Belt</strong>. Focused on discipline, rigor, and respect.</p>
                                    </div>
                                    <div class="p-4 bg-orange-50 rounded-2xl border border-orange-100">
                                        <h5 class="font-bold text-orange-800 mb-1">Pop Culture 🎌</h5>
                                        <p class="text-sm text-slate-700">Passionate about <strong>Manga and Anime</strong>, sources of inspiration and creativity.</p>
                                    </div>
                                    <div class="p-4 bg-green-50 rounded-2xl border border-green-100">
                                        <h5 class="font-bold text-green-800 mb-1">Nutrition & Health 🥑</h5>
                                        <p class="text-sm text-slate-700">Scientific approach to metabolic health and wellness.</p>
                                    </div>
                                </div>
                            </div>
                            <div class="space-y-6">
                                <h4 class="marker text-2xl text-blue-600">Language Skills</h4>
                                <div class="grid grid-cols-1 gap-3">
                                    <div class="flex justify-between items-center p-3 bg-slate-50 rounded-xl border border-slate-200">
                                        <span class="font-bold">French 🇫🇷</span>
                                        <span class="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full font-bold uppercase">Native</span>
                                    </div>
                                    <div class="flex justify-between items-center p-3 bg-slate-50 rounded-xl border border-slate-200">
                                        <span class="font-bold">Tachlhit</span>
                                        <span class="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full font-bold uppercase">Native</span>
                                    </div>
                                    <div class="flex justify-between items-center p-3 bg-slate-50 rounded-xl border border-slate-200">
                                        <span class="font-bold">English 🇬🇧</span>
                                        <span class="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full font-bold uppercase">Level C1</span>
                                    </div>
                                    <div class="flex justify-between items-center p-3 bg-slate-50 rounded-xl border border-slate-200">
                                        <span class="font-bold">Spanish 🇪🇸</span>
                                        <span class="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full font-bold uppercase">Level B2</span>
                                    </div>
                                    <div class="flex justify-between items-center p-3 bg-slate-50 rounded-xl border border-slate-200">
                                        <span class="font-bold">Japanese 🇯🇵</span>
                                        <span class="text-xs bg-red-100 text-red-800 px-2 py-1 rounded-full font-bold uppercase">Level N5</span>
                                    </div>
                                </div>
                                <p class="text-xs text-slate-400 italic mt-2">Passionate about language learning and intercultural exchanges.</p>
                            </div>
                        </div>` 
                    },
            links: { 
                title: "PROFESSIONAL NETWORKS", 
                subtitle: "Let's connect", 
                content: `<div class="grid grid-cols-1 gap-4 py-4"><a href="https://www.linkedin.com/in/asma-mougni" target="_blank" class="social-link"><i data-lucide="linkedin"></i> LinkedIn - Professional Profile</a><a href="https://github.com/Ikeepmyideas" target="_blank" class="social-link"><i data-lucide="github"></i> GitHub - Projects</a></div>` },
            secret: { 
                title: "MISSION ACCOMPLISHED !", 
                subtitle: "Great job !", 
                content: `<div class="text-center py-6"><div class="text-7xl mb-6">🎖️</div><h3 class="text-2xl font-bold text-slate-900 uppercase">Everything discovered!</h3></div>` }
                }
            }
        };

        let currentLang = 'fr';

        function changeLanguage(lang) {
            currentLang = lang;
            const t = i18n[lang];

            const safeSetText = (id, text, isHTML = false) => {
                const el = document.getElementById(id);
                if (el) {
                    if (isHTML) el.innerHTML = text;
                    else el.innerText = text;
                }
            };

            // Overlay Initial (Guard contre null après démarrage)
            safeSetText('welcome-title', t.welcome.title);
            safeSetText('welcome-keys', t.welcome.keys, true);
            safeSetText('welcome-action', t.welcome.action);
            safeSetText('welcome-click', t.welcome.click, true);

            // UI Elements
            safeSetText('progression-label', t.ui.progression);
            safeSetText('secret-badge', t.ui.badge);
            safeSetText('objectives-title', t.ui.objectives);
            safeSetText('secrets-label', t.ui.secrets);
            safeSetText('interaction-prompt', t.ui.interact);
            safeSetText('ctrl-backward', t.ui.backward);
            safeSetText('ctrl-forward', t.ui.forward);
            safeSetText('ctrl-party', t.ui.party);
            safeSetText('modal-close-btn', t.ui.closeBtn);

            // Quest Log
            safeSetText('txt-q-education', t.quests.education);
            safeSetText('txt-q-experience', t.quests.experience);
            safeSetText('txt-q-skills', t.quests.skills);
            safeSetText('txt-q-hobbies', t.quests.hobbies);
            safeSetText('txt-q-links', t.quests.links);
            safeSetText('txt-q-academy', t.quests.academy);

            // Final Screen
            safeSetText('final-title', t.final.title);
            safeSetText('final-thanks', t.final.thanks);
            safeSetText('final-text', t.final.text, true);
            
            const btnGithub = document.getElementById('btn-github');
            if (btnGithub) btnGithub.innerHTML = `<i data-lucide="github"></i> ${t.final.github}`;
            const btnLinkedin = document.getElementById('btn-linkedin');
            if (btnLinkedin) btnLinkedin.innerHTML = `<i data-lucide="linkedin"></i> ${t.final.linkedin}`;
            
            safeSetText('btn-resume', t.final.resume);

            if(document.getElementById('standard-portfolio').style.display === 'block') renderClassicMode();

            lucide.createIcons();
}