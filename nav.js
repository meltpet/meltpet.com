// meltpet.com — Unified Client Engine v2 (2026-07-06)
// Desktop nav injection, theme toggle, mobile nav, search, related articles.
// Single data source: add new pages to NAV_SECTIONS — everything updates automatically.
(function() {
    'use strict';

    // ── Theme ──
    var THEME_KEY = 'meltpet-theme';
    if (localStorage.getItem(THEME_KEY) === 'dark') {
        document.body.classList.add('dark-theme');
    }
    function toggleTheme() {
        var isDark = document.body.classList.contains('dark-theme');
        if (isDark) {
            document.body.classList.remove('dark-theme');
            localStorage.setItem(THEME_KEY, 'light');
        } else {
            document.body.classList.add('dark-theme');
            localStorage.setItem(THEME_KEY, 'dark');
        }
        updateThemeIcon();
    }
    function updateThemeIcon() {
        var btn = document.getElementById('btn-theme');
        if (btn) {
            btn.textContent = document.body.classList.contains('dark-theme') ? '☀' : '☽';
        }
    }

    // ── Shared Nav Data (Single Source of Truth) ──
    // `desktop: false` items appear in mobile nav + search, but not the desktop dropdowns.
    //
    // ⚠️ 为什么 Pin Gallery 挂在 Tools 里，而不是做成一等导航项：
    //    实测页头在 900px 只剩 11–29px 余量、1024px 只剩 80px（见 _gallery_browser_audit.js）。
    //    任何新增的一等导航项（文字 ≈55px + 28px 间距）都会在 769–1024px 把
    //    .nav-links 顶到 .nav-actions 上并撑宽文档。放进现有下拉菜单是零宽度成本的，
    //    一样是 79 页都有入口。要升级成一等项，得先重排页头标签并做全宽度回归。
    //
    //    2026-09-20 补充：站长反馈「首页找不到画廊入口」——下拉菜单在首屏是不可见的，
    //    等于没有入口（首页正文原先 gallery 出现 0 次）。已在 index.html 的 hero-bento
    //    下方加了 .gallery-banner 入口卡片。**改首页时别把它删掉**；
    //    要改它的样式看 style.css 的「4b. Pin Gallery Banner」。
    var NAV_SECTIONS = {
        tools: [
            {title: '🖼️ Pin Gallery',               href: '/gallery',                     desktop: true, keywords: 'pin gallery picture board image visual cheat sheet infographic save share pinterest dog cat'},
            {title: '🐾 New Indoor Cat Planner',     href: '/new-indoor-cat-planner',      desktop: true, keywords: 'new indoor cat planner kitten first month checklist budget apartment multi cat supplies setup'},
            {title: '🔍 Breed Finder Hub',          href: '/breed-finder',                desktop: true, keywords: 'breed finder quiz dog cat match finder hub'},
            {title: '🐶 Dog Breed Finder',          href: '/dog-breed-finder',            desktop: true, keywords: 'dog breed finder quiz match what dog should i get puppy breed selector'},
            {title: '🐱 Cat Breed Finder',          href: '/cat-breed-finder',            desktop: true, keywords: 'cat breed finder quiz match what cat should i get kitten breed selector'},
            {title: '💰 Cost Calculator',           href: '/monthly-pet-cost',            desktop: true, keywords: 'cost calculator monthly pet food vet insurance grooming'},
            {title: '⚖️ Adopt vs Buy',              href: '/adopt-vs-buy',                desktop: true, keywords: 'adopt buy cost comparison shelter breeder calculator'},
            {title: '📅 Age Calculator',            href: '/pet-age-calculator',          desktop: true, keywords: 'pet age calculator dog cat human years convert old 7 year rule myth'},
            {title: '🏷️ Name Generator',            href: '/pet-name-generator',          desktop: true, keywords: 'pet name generator dog cat names food funny classic human name ideas'},
            {title: '🍽️ Toxic Food Checker',        href: '/toxic-food-checker',          desktop: true, keywords: 'toxic food checker can my dog eat chocolate grapes onion garlic safe dangerous foods'},
            {title: '🍖 Dog Food Cost Calculator',   href: '/dog-food-cost-calculator',    desktop: true, keywords: 'dog food cost calculator monthly annual kibble wet raw dry food budget'},
            {title: '⚖️ Dog Weight Checker',        href: '/dog-weight-calculator',       desktop: true, keywords: 'dog weight calculator overweight obese BCS body condition score ideal weight check if dog fat'},
            {title: '🐱 Cat Calorie Calculator',    href: '/cat-calorie-calculator',      desktop: true, keywords: 'cat calorie calculator how much to feed cat RER DER portions cans cups wet dry food daily calories'},
            {title: '🥫 Cat Food Carb Calculator',   href: '/cat-food-carb-calculator',     desktop: true, keywords: 'cat food carbohydrate calculator dry matter basis carbs protein fat fiber ash moisture guaranteed analysis wet dry comparison hidden carbs'},
            {title: '🥩 Raw Food Calculator',        href: '/raw-food-calculator',          desktop: true, keywords: 'raw food calculator dog cat 80 10 10 prey model raw PMR BARF bone liver organ muscle meat grams supplements taurine recipe'},
            {title: '🧩 Pet Compatibility Quiz',     href: '/pet-compatibility-quiz',      desktop: true, keywords: 'pet compatibility quiz dog or cat which pet is right for me lifestyle match'},
            {title: '💧 Cat Water Intake Calc',      href: '/cat-water-intake-calculator',  desktop: true, keywords: 'cat water intake calculator how much water should a cat drink hydration ml per kilogram dry wet food bowl dehydration drinking not drinking enough'},
            {title: '🏃 Dog Exercise Calculator',    href: '/dog-exercise-calculator',      desktop: true, keywords: 'dog exercise calculator how much exercise does my dog need per day minutes walk run breed energy level puppy senior high energy'},
            {title: '🧮 Cat Litter Cost Calc', href: '/cat-litter-cost-calculator', desktop: true, keywords: 'cat litter cost calculator monthly yearly how much does cat litter cost per month multi cat clumping crystal pine paper natural five year budget'},
            {title: '✂️ Grooming Cost Calculator', href: '/dog-grooming-cost-calculator', desktop: true, keywords: 'dog grooming cost calculator diy vs professional groomer price payback clippers equipment how much does grooming cost per year doodle short hair'}
        ],
        dogs: [
            {title: '🐕 Golden Retriever',          href: '/golden-retriever-guide',          desktop: true, keywords: 'golden retriever dog breed guide cost cancer temperament'},
            {title: '🇫🇷 French Bulldog',            href: '/french-bulldog-guide',            desktop: true, keywords: 'french bulldog dog breed guide cost health spine'},
            {title: '🐺 German Shepherd',           href: '/german-shepherd-guide',           desktop: true, keywords: 'german shepherd dog breed guide cost temperament'},
            {title: '🦮 Labrador Retriever',        href: '/labrador-retriever-guide',        desktop: true, keywords: 'labrador retriever dog breed guide cost temperament'},
            {title: '🐑 Australian Shepherd',       href: '/australian-shepherd-guide',       desktop: true, keywords: 'australian shepherd dog breed guide cost intelligence'},
            {title: '🌭 Dachshund',                 href: '/dachshund-guide',                desktop: true, keywords: 'dachshund dog breed guide IVDD spine back wiener dog cost temperament'},
            {title: '🐩 Poodle',                     href: '/poodle-guide',                   desktop: true, keywords: 'poodle dog breed guide toy miniature standard cost grooming intelligence hypoallergenic'},
            {title: '🐕 Pembroke Welsh Corgi',       href: '/corgi-guide',                     desktop: true, keywords: 'corgi pembroke welsh dog breed guide IVDD DM herding cost temperament'},
            {title: '🐕 Jack Russell Terrier',      href: '/jack-russell-terrier',           desktop: true, keywords: 'jack russell terrier JRT parson russell fox terrier small dog high energy prey drive flat apartment exercise shedding'},
            {title: '⚔️ Golden vs Labrador',         href: '/golden-vs-labrador',              desktop: true, keywords: 'golden retriever vs labrador comparison which is better family dog temperament cost health'}
        ],
        cats: [
            {title: '🦁 Maine Coon Guide',          href: '/maine-coon-guide',                desktop: true, keywords: 'maine coon cat breed guide cost temperament'},
            {title: '🐱 Ragdoll Cat Guide',         href: '/ragdoll-cat-guide',               desktop: true, keywords: 'ragdoll cat breed guide floppy affectionate lap cat blue eyes'},
            {title: '🐆 Bengal Cat Guide',          href: '/bengal-cat-guide',                desktop: true, keywords: 'bengal cat breed guide wild spotted energetic leopard'},
            {title: '🐱 Sphynx Cat Guide',          href: '/sphynx-cat-guide',                desktop: true, keywords: 'sphynx cat breed guide hairless bald HCM bathing care cost'},
            {title: '🇬🇧 British Shorthair',          href: '/british-shorthair-guide',          desktop: true, keywords: 'british shorthair cat breed guide blue HCM PKD plush coat calm reserved'},
            {title: '⚖️ Maine Coon vs Ragdoll',       href: '/maine-coon-vs-ragdoll',            desktop: true, keywords: 'maine coon vs ragdoll comparison which big cat temperament grooming health cost'},
            {title: '🐱 New Kitten Checklist',      href: '/new-kitten-checklist',            desktop: true, keywords: 'new kitten checklist supplies first week'},
            {title: '🤝 Introduce a New Cat',       href: '/how-to-introduce-a-new-cat',      desktop: true, keywords: 'introduce new cat resident cat how to step by step scent swapping feliway hissing fighting timeline'},
            {title: '🦷 Why Cats Bite Gently',    href: '/why-does-my-cat-bite-me-gently',  desktop: true, keywords: 'cat bite gently why love bite nibble lick overstimulation play aggression grooming communication'},
            {title: '😴 Why Cats Sleep on You',   href: '/why-does-my-cat-sleep-on-me',     desktop: true, keywords: 'cat sleep on me why chest lap trust vulnerable purr heartbeat position breed'},
            {title: '📦 Why Cats Love Boxes',     href: '/why-do-cats-love-boxes',           desktop: true, keywords: 'cat love boxes why cardboard hide safe thermoregulation stress cortisol ambush predator'},
            {title: '🚪 Cat Follows You to the Bathroom', href: '/why-does-my-cat-follow-me-to-the-bathroom', desktop: true, keywords: 'cat follow bathroom toilet why door closed territory routine paw under door'}
        ],
        behavior: [
            {title: '🐕 Head Tilt Science',         href: '/why-does-my-dog-tilt-its-head',   desktop: true, keywords: 'dog tilt head behavior why study science'},
            {title: '🌿 Why Dogs Eat Grass',         href: '/why-do-dogs-eat-grass',            desktop: true, keywords: 'dog eat grass behavior why sick vomit'},
            {title: '💩 Why Dogs Eat Poop',          href: '/why-do-dogs-eat-poop',             desktop: true, keywords: 'dog eat poop coprophagia feces why behavior stop stool eating'},
            {title: '👣 Why Dogs Follow You',        href: '/why-do-dogs-follow-you-everywhere', desktop: true, keywords: 'dog follow everywhere clingy velcro shadow behavior'},
            {title: '🦨 Why Dogs Roll in Smelly Things', href: '/why-do-dogs-roll-in-smelly-things', desktop: true, keywords: 'dog roll dead things smelly gross behavior scent camouflage'},
            {title: '🏃 Why Dogs Run Off',            href: '/why-dogs-run-off-and-come-back', desktop: true, keywords: 'dog runs off runs away escape roam roaming come back recall wandering village dog lost escape yard bolted door gate matted coat elevator fear'},
            {title: '👀 Why Dogs Stare at You',       href: '/why-does-my-dog-stare-at-me',   desktop: true, keywords: 'dog stare at me why gazing behavior oxytocin love eye contact bond'},
            {title: '🦮 Why Dogs Wag Their Tails',    href: '/why-do-dogs-wag-their-tails',   desktop: true, keywords: 'dog wag tail why communication happy excited left right asymmetry'},
            {title: '🐾 Why Cats Knead',             href: '/why-does-my-cat-knead-me',        desktop: true, keywords: 'cat knead behavior why biscuits paws kneading'},
            {title: '🌙 Midnight Zoomies',           href: '/why-does-my-cat-go-crazy-at-night', desktop: true, keywords: 'cat night crazy zoomies 3am sprint parkour witching hour crepuscular frenetic random activity'},
            {title: '🪅 Cats Knock Things Over',     href: '/why-do-cats-knock-things-off-tables', desktop: true, keywords: 'cat knock things off table behavior why'},
            {title: '😴 Why Cats Sleep So Much',     href: '/why-do-cats-sleep-so-much',         desktop: true, keywords: 'cat sleep so much why hours polyphasic REM lethargy nap normal'},
            {title: '🦶 Why Dogs Lick Your Feet',    href: '/why-does-my-dog-lick-my-feet',      desktop: true, keywords: 'dog lick feet why behavior sweat salt vomeronasal pheromone compulsive'},
            {title: '🐺 Why Dogs Howl',              href: '/why-do-dogs-howl',                 desktop: true, keywords: 'dog howl why siren separation anxiety husky hound singing pack communication'},
            {title: '🚽 Cat Peeing Outside the Box', href: '/cat-peeing-outside-litter-box',    desktop: true, keywords: 'cat peeing outside litter box house soiling not using litter box urinating spraying marking litter box avoidance inappropriate elimination pee on bed carpet why does my cat'},
            {title: '🧹 How Often to Change Cat Litter', href: '/how-often-to-change-cat-litter', desktop: true, keywords: 'how often to change cat litter how often to clean litter box how often to scoop litter scoop frequency change litter weekly clumping non clumping litter depth toxoplasmosis pregnancy litter box smell ammonia litter box maintenance schedule'},
            {title: '⏰ How Long Can You Leave a Cat Alone', href: '/how-long-can-you-leave-a-cat-alone', desktop: true, keywords: 'how long can you leave a cat alone home alone overnight 24 hours weekend vacation trip cat sitter alone time hours by age kitten senior separation lonely'},
            {title: '🛋️ Stop a Cat Scratching Furniture', href: '/how-to-stop-cat-scratching-furniture', desktop: true, keywords: 'cat scratching furniture sofa couch stop scratching posts sisal scratching post vertical horizontal declawing redirect scratching behaviour claws marking why does my cat scratch'}
        ],
        health: [
            {title: '🦷 Dog Dental Care Guide',     href: '/dog-dental-care-guide',           desktop: true, keywords: 'dog dental care teeth brushing cleaning vet extraction gum disease'},
            {title: '🐱 Cat Dental Care Guide',     href: '/cat-dental-care-guide',           desktop: true, keywords: 'cat dental care teeth brushing cleaning vet extraction stomatitis tooth resorption FORL gum disease'},
            {title: '👂 How to Clean Dog Ears',     href: '/how-to-clean-dog-ears',           desktop: true, keywords: 'clean dog ears infection wax how to safe without hurting'},
            {title: '😰 Separation Anxiety Protocol', href: '/separation-anxiety-in-dogs',    desktop: true, keywords: 'separation anxiety dog protocol desensitization training destructive behavior'},
            {title: '📢 Stop Excessive Barking',    href: '/how-to-stop-dog-barking',          desktop: true, keywords: 'stop dog barking excessive why fix source training no shock collar'},
            {title: '🦮 Leash Training: Stop Pulling', href: '/leash-training-pulling-dog',   desktop: true, keywords: 'leash training pulling dog stop 7 days tree u-turn method'},
            {title: '☀️ Summer Dog Safety',          href: '/summer-dog-safety',                desktop: true, keywords: 'summer dog safety hot pavement heatstroke prevention paws water'},
            {title: '❄️ Winter Dog Safety',          href: '/winter-dog-snow-salt',          desktop: true, keywords: 'winter dog safety snow salt ice melt antifreeze frostbite paws cold weather dog wont come in'},
            {title: '🎆 Calm Dog During Fireworks',  href: '/calm-dog-during-fireworks',        desktop: true, keywords: 'calm dog fireworks july 4th safe room noise phobia desensitization'},
            {title: '🐕 Dog Park Etiquette',        href: '/dog-park-etiquette',               desktop: true, keywords: 'dog park etiquette rules norms behavior first visit'},
            {title: '✂️ DIY vs Pro Grooming',       href: '/diy-dog-grooming-vs-professional', desktop: true, keywords: 'diy dog grooming vs professional cost clippers breed guide doodle double coat shave'},
            {title: '🛁 Low-Lather Dog Shampoo',     href: '/low-lather-dog-shampoo',          desktop: true, keywords: 'low lather dog shampoo fragrance free unscented vs fragrance free soap free shampoo sensitive skin golden retriever bathing rinse residue foam sulfates'},
            {title: '🐶 New Puppy Checklist',       href: '/new-puppy-checklist',              desktop: true, keywords: 'new puppy checklist supplies what you need first week'},
            {title: '🦷 How to Stop Puppy Biting',  href: '/how-to-stop-puppy-biting',     desktop: true, keywords: 'puppy biting stop biting bite inhibition nipping mouthing teething puppy shark yelp time out'},
            {title: '🍽️ Cat Not Eating?', href: '/cat-not-eating', desktop: true, keywords: 'cat not eating wont eat stopped eating not eating enough loss of appetite anorexia hyporexia pseudo anorexia hungry but wont eat cat eats treats only fatty liver hepatic lipidosis syringe feeding force feeding feeding tube emergency vet'},
            {title: '🤮 Cat Vomiting Color Guide',  href: '/cat-vomiting-color-guide',         desktop: true, keywords: 'cat vomiting vomit color yellow bile white foam brown red blood when to worry emergency hairball'},
            {title: '🫘 Cat Kidney Disease Prevention', href: '/cat-kidney-disease-prevention',desktop: true, keywords: 'cat kidney disease CKD chronic renal failure prevention hydration SDMA creatinine wet food phosphorus'},
            {title: '🎗️ Dog Cancer Risk by Breed', href: '/dog-breeds-cancer-risk', desktop: true, keywords: 'dog breeds cancer risk ranked most likely to get cancer golden retriever bernese mountain dog flat coated retriever cancer statistics tumor'},
            {title: '💧 Cat Dehydration Test', href: '/cat-dehydration-test-guide', desktop: true, keywords: 'cat dehydration test skin pinch tent test turgor gums capillary refill how to tell if cat is dehydrated water intake not drinking'},
            {title: '💧 Why Cats Get Dehydrated', href: '/cat-dehydration-causes', desktop: true, keywords: 'cat dehydration causes why cats get dehydrated kidney disease hyperthyroidism diabetes dry food water intake fluid loss'},
            {title: '⚖️ Help an Overweight Cat Lose Weight', href: '/how-to-help-your-cat-lose-weight', desktop: true, keywords: 'how to help an overweight cat lose weight cat weight loss diet obese cat body condition score BCS target weight calories per day RER hepatic lipidosis fatty liver safe rate percent per week wet food portion control'},
            {title: '📉 How Long Do Cats Live?', href: '/how-long-do-cats-live', desktop: true, keywords: 'how long do cats live cat lifespan average life expectancy life table indoor outdoor cats oldest cat how long do indoor cats live cat years longevity' },
            {title: '🩺 When to Spay or Neuter?', href: '/when-to-spay-or-neuter', desktop: true, keywords: 'when to spay or neuter dog cat best age to neuter spay timing neutering age large breed golden retriever german shepherd labrador juvenile spay castration six months neuter risk joint cancer'},
            {title: '🐕 How Long Do Dogs Live?', href: '/how-long-do-dogs-live', desktop: true, keywords: 'how long do dogs live dog lifespan average life expectancy life table breed lifespan jack russell french bulldog chihuahua senior dog years remaining longevity' },
            {title: '🦃 Thanksgiving Pet Safety', href: '/thanksgiving-pet-safety', desktop: true, keywords: 'thanksgiving pet safety dog cat turkey bones gravy stuffing chocolate xylitol grapes raisins onions garlic holiday food toxic foods guests doors travel emergency vet vomiting pancreatitis pet-safe treats' },
            {title: '🐛 Flea & Tick Prevention', href: '/flea-and-tick-prevention', desktop: true, keywords: 'flea tick prevention control treatment fleas ticks dogs cats permethrin toxic cat spot-on monthly year-round cocoon life cycle infestation emerge pupae larvae eggs tick bite lyme rickettsial brown dog tick flea collar frontline nexgard' },
        ],
        costs: [
            {title: '💰 Monthly Pet Cost Calculator', href: '/monthly-pet-cost',              desktop: true, keywords: 'cost calculator monthly pet food vet insurance grooming'},
            {title: '🍖 Dog Food Cost Calculator',   href: '/dog-food-cost-calculator',        desktop: true, keywords: 'dog food cost calculator monthly annual kibble wet raw dry food budget'},
            {title: '💵 How Much Does a Dog Cost Per Month', href: '/how-much-does-a-dog-cost-per-month', desktop: true, keywords: 'dog cost per month food vet insurance small medium large'},
            {title: '💸 Most Expensive Dog Breeds', href: '/most-expensive-dog-breeds', desktop: true, keywords: 'most expensive dog breeds cost ranking lifetime monthly annual poodle golden retriever french bulldog dachshund cheapest breed to own'},
            {title: '⚖️ Adopt vs Buy',              href: '/adopt-vs-buy',                    desktop: true, keywords: 'adopt buy cost comparison shelter breeder calculator'},
            {title: '📊 Adopt vs Buy: Full Breakdown', href: '/adopt-vs-buy-full-cost-breakdown', desktop: true, keywords: 'adopt vs buy full cost breakdown health temperament lifetime comparison'},
            {title: '💸 17 Hidden Costs of Ownership', href: '/hidden-costs-of-dog-ownership', desktop: true, keywords: 'hidden costs dog ownership emergency boarding allergy shots destroyed drywall'},
            {title: '🧾 First Year Dog Cost: $5,237', href: '/first-year-dog-cost',            desktop: true, keywords: 'first year dog cost real receipt tracked expenses puppy supplies'},
            {title: '💵 Pet Insurance Worth It?',    href: '/pet-insurance-worth-it',           desktop: true, keywords: 'pet insurance worth it 2026 cost premium vs out of pocket real scenarios'},
            {title: '🍖 Best Dog Food Guide',        href: '/best-dog-food-dry-vs-wet-vs-raw',  desktop: true, keywords: 'best dog food dry vs wet vs raw kibble comparison nutrition label'},
            {title: '🦴 How to Start Raw Feeding',    href: '/how-to-start-raw-feeding',         desktop: true, keywords: 'raw feeding start beginner guide 80 10 5 5 prey model PMR transition bone liver organ how to safe bacteria cost puppy'},
            {title: '🦴 Best Indestructible Dog Toys', href: '/best-indestructible-dog-toys',   desktop: true, keywords: 'best indestructible dog toys heavy chewers durable rubber nylon kong goughnuts benebone'},
            {title: '🐱 Best Cat Litter Comparison',  href: '/best-cat-litter-comparison',       desktop: true, keywords: 'best cat litter clumping crystal clay natural silica comparison'}
        ],
        info: [
            {title: 'About MeltPet',                href: '/about',                           desktop: false, keywords: 'about meltpet contact story founder pet food experience'},
            {title: 'Privacy Policy',               href: '/privacy',                         desktop: false, keywords: 'privacy policy cookies tracking data'},
            {title: 'Cookie Policy',                href: '/cookie-policy',                   desktop: false, keywords: 'cookie policy cookies consent analytics gdpr eprivacy local storage'},
            {title: 'Terms of Use',                 href: '/terms',                           desktop: false, keywords: 'terms of use conditions liability copyright disclaimer not veterinary advice'},
            {title: 'Contact',                      href: '/contact',                         desktop: false, keywords: 'contact email support corrections press permissions data request'},
            {title: 'Affiliate Disclosure',         href: '/affiliate-disclosure',            desktop: false, keywords: 'affiliate disclosure affiliate links commission sponsored how we make money amazon associates'},
            {title: '🗺️ Sitemap',                  href: '/sitemap-page',                    desktop: false, keywords: 'sitemap all pages index directory'},
            {title: '📋 Editorial Standards',          href: '/editorial-team',                  desktop: false, keywords: 'editorial standards how we research sources accuracy corrections meltpet'}
        ]
    };

    // ── Build Desktop Navigation (injected into #nav-container) ──
    function buildDesktopNav() {
        var container = document.getElementById('nav-container');
        if (!container) return;

        var dropdowns = {
            tools: 'Tools ▾',
            breeds: 'Breeds ▾',
            behavior: 'Behavior ▾',
            health: 'Health & Training ▾',
            costs: 'Costs ▾'
        };

        var html = '<nav class="site-nav" aria-label="Main Navigation"><div class="nav-inner">';
        html += '<a href="/" class="nav-brand">Melt<span>Pet</span></a>';
        html += '<div class="nav-links">';

        ['tools', 'breeds', 'behavior', 'health', 'costs'].forEach(function(key) {
            html += '<div class="nav-dropdown"><button type="button" class="nav-dropdown-toggle" aria-haspopup="true" aria-expanded="false">' + dropdowns[key] + '</button><div class="nav-dropdown-menu">';
            var items = key === 'breeds' ? NAV_SECTIONS.dogs.concat(NAV_SECTIONS.cats) : NAV_SECTIONS[key];
            items.forEach(function(item) {
                if (item.desktop === false) return;
                html += '<a href="' + item.href + '">' + item.title + '</a>';
            });
            html += '</div></div>';
        });

        html += '</div>'; // nav-links

        html += '<div class="nav-actions">';
        html += '<input type="search" class="nav-search" placeholder="Search..." aria-label="Search MeltPet" id="nav-search-input">';
        html += '<button class="btn-theme" id="btn-theme" title="Toggle dark/light mode" aria-label="Toggle dark mode">☽</button>';
        html += '</div>'; // nav-actions

        html += '</div></nav>';
        container.innerHTML = html;
    }

    // ── Mobile Nav ──
    function buildMobileNav() {
        var sectionLabels = {tools: 'Tools', dogs: 'Dogs', cats: 'Cats', behavior: 'Behavior', health: 'Health & Training', costs: 'Costs', info: 'Info'};
        var navHTML = '<button class="mobile-nav-close" aria-label="Close menu">✕</button>';
        ['tools', 'dogs', 'cats', 'behavior', 'health', 'costs', 'info'].forEach(function(key) {
            navHTML += '<div class="mobile-nav-section">' + sectionLabels[key] + '</div>';
            NAV_SECTIONS[key].forEach(function(item) {
                navHTML += '<a href="' + item.href + '">' + item.title + '</a>';
            });
        });
        navHTML += '<a href="/">🏠 Home</a>';

        // Create hamburger button
        var hamburger = document.createElement('button');
        hamburger.className = 'hamburger';
        hamburger.setAttribute('aria-label', 'Toggle navigation menu');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.innerHTML = '<span></span><span></span><span></span>';

        // Create overlay
        var overlay = document.createElement('div');
        overlay.className = 'mobile-nav-overlay';

        // Create panel
        var panel = document.createElement('div');
        panel.className = 'mobile-nav-panel';
        panel.setAttribute('role', 'dialog');
        panel.setAttribute('aria-label', 'Navigation menu');
        panel.innerHTML = navHTML;

        function open() {
            hamburger.classList.add('active');
            overlay.classList.add('open');
            panel.classList.add('open');
            document.body.classList.add('mobile-nav-open');
            hamburger.setAttribute('aria-expanded', 'true');
        }
        function close() {
            hamburger.classList.remove('active');
            overlay.classList.remove('open');
            panel.classList.remove('open');
            document.body.classList.remove('mobile-nav-open');
            hamburger.setAttribute('aria-expanded', 'false');
        }

        hamburger.addEventListener('click', function() {
            if (panel.classList.contains('open')) { close(); } else { open(); }
        });
        overlay.addEventListener('click', close);
        panel.querySelector('.mobile-nav-close').addEventListener('click', close);

        // Insert hamburger into nav actions
        var navActions = document.querySelector('.nav-actions');
        if (navActions) {
            navActions.insertBefore(hamburger, navActions.firstChild);
        }
        document.body.appendChild(overlay);
        document.body.appendChild(panel);

        // Close on Escape
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && panel.classList.contains('open')) { close(); }
        });
    }

    // ── Client-Side Search (built from NAV_SECTIONS) ──
    var SEARCH_INDEX = (function() {
        var flat = [];
        Object.keys(NAV_SECTIONS).forEach(function(section) {
            NAV_SECTIONS[section].forEach(function(item) {
                flat.push({
                    title: item.title,
                    href: item.href,
                    keywords: item.keywords
                });
            });
        });
        return flat;
    })();

    function setupSearch() {
        var searchInput = document.getElementById('nav-search-input');
        if (!searchInput) return;

        // Wrap input for relative positioning
        var wrapper = document.createElement('span');
        wrapper.className = 'nav-search-wrap';
        searchInput.parentNode.insertBefore(wrapper, searchInput);
        wrapper.appendChild(searchInput);

        // Create results dropdown
        var dropdown = document.createElement('div');
        dropdown.className = 'search-results';
        wrapper.appendChild(dropdown);

        var blurTimer;

        function doSearch(q) {
            q = q.toLowerCase().trim();
            dropdown.innerHTML = '';
            if (q.length < 2) { dropdown.classList.remove('active'); return; }

            var results = [];
            SEARCH_INDEX.forEach(function(item) {
                var score = 0;
                var titleLower = item.title.toLowerCase();
                var kwLower = item.keywords.toLowerCase();
                if (titleLower.indexOf(q) !== -1) score += 10;
                var words = titleLower.split(/\s+/);
                words.forEach(function(w) { if (w.indexOf(q) === 0) score += 5; });
                if (kwLower.indexOf(q) !== -1) score += 3;
                if (score > 0) results.push({item: item, score: score});
            });

            results.sort(function(a, b) { return b.score - a.score; });

            if (results.length === 0) {
                dropdown.innerHTML = '<div class="search-no-result">No results — try a different term</div>';
            } else {
                results.forEach(function(r) {
                    var title = r.item.title;
                    var idx = title.toLowerCase().indexOf(q);
                    if (idx !== -1) {
                        title = title.substring(0, idx) + '<strong>' + title.substring(idx, idx + q.length) + '</strong>' + title.substring(idx + q.length);
                    }
                    var a = document.createElement('a');
                    a.href = r.item.href;
                    a.innerHTML = title;
                    dropdown.appendChild(a);
                });
            }
            dropdown.classList.add('active');
        }

        searchInput.addEventListener('input', function() {
            doSearch(this.value);
        });

        searchInput.addEventListener('focus', function() {
            if (this.value.length >= 2) doSearch(this.value);
        });

        searchInput.addEventListener('blur', function() {
            blurTimer = setTimeout(function() { dropdown.classList.remove('active'); }, 200);
        });

        dropdown.addEventListener('mousedown', function(e) {
            clearTimeout(blurTimer);
            if (e.target.tagName === 'A') {
                dropdown.classList.remove('active');
            }
        });

        searchInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                if (!dropdown.classList.contains('active') || !dropdown.querySelector('a')) {
                    window.location = 'https://www.google.com/search?q=site:meltpet.com+' + encodeURIComponent(this.value);
                } else {
                    var first = dropdown.querySelector('a');
                    if (first) { e.preventDefault(); first.click(); }
                }
            }
            if (e.key === 'Escape') {
                dropdown.classList.remove('active');
            }
        });

        // Close on outside click
        document.addEventListener('click', function(e) {
            if (!wrapper.contains(e.target)) { dropdown.classList.remove('active'); }
        });
    }

    // ── BreadcrumbList JSON-LD (reads visual .breadcrumb, injects structured data) ──
    function injectBreadcrumbList() {
        var bc = document.querySelector('.breadcrumb');
        if (!bc) return;

        var items = [];
        var anchors = bc.querySelectorAll('a');
        var current = bc.querySelector('.current');

        anchors.forEach(function(a, i) {
            // Strip emoji + non-ASCII, then trim
            var name = a.textContent.replace(/[^\x20-\x7E]/g, '').trim();
            if (!name) return;
            items.push({
                '@type': 'ListItem',
                position: items.length + 1,
                name: name,
                item: a.href
            });
        });

        if (current) {
            var name = current.textContent.replace(/[^\x20-\x7E]/g, '').trim();
            if (name) {
                items.push({
                    '@type': 'ListItem',
                    position: items.length + 1,
                    name: name,
                    item: window.location.href
                });
            }
        }

        if (items.length < 2) return; // BreadcrumbList needs at least 2 items

        var script = document.createElement('script');
        script.type = 'application/ld+json';
        script.textContent = JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            'itemListElement': items
        });
        document.head.appendChild(script);
    }

    // ── Init ──
    function init() {
        buildDesktopNav();
        buildMobileNav();
        setupSearch();
        injectBreadcrumbList();

        var btn = document.getElementById('btn-theme');
        if (btn) { btn.addEventListener('click', toggleTheme); }
        updateThemeIcon();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else { init(); }
})();


// ── 目录滚动高亮（仅两栏页有 .toc-link；其它页面自动空转）──
// 由「文章页 / 工具页两栏布局」引入：侧栏目录里的当前小节加 .is-active，
// 样式见 style.css § 16。没有目录的页面在第一个 return 就退出，开销可忽略。
(function () {
    function setupTocSpy() {
        var links = document.querySelectorAll('.toc-link');
        if (links.length < 2) { return; }
        var heads = [];
        for (var i = 0; i < links.length; i++) {
            var href = links[i].getAttribute('href') || '';
            var el = href.charAt(0) === '#' ? document.getElementById(href.slice(1)) : null;
            if (el) { heads.push({ el: el, a: links[i] }); }
        }
        if (heads.length < 2) { return; }
        var current = null;
        function sync() {
            var line = 140;                      // 吸顶导航高度 + 余量
            var best = heads[0];
            for (var i = 0; i < heads.length; i++) {
                if (heads[i].el.getBoundingClientRect().top - line <= 0) { best = heads[i]; }
            }
            if (best === current) { return; }
            current = best;
            for (var j = 0; j < heads.length; j++) {
                if (heads[j] === best) {
                    heads[j].a.classList.add('is-active');
                } else {
                    heads[j].a.classList.remove('is-active');
                }
            }
        }
        var ticking = false;
        function onScroll() {
            if (ticking) { return; }
            ticking = true;
            window.requestAnimationFrame(function () { sync(); ticking = false; });
        }
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', sync, { passive: true });
        sync();
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', setupTocSpy);
    } else { setupTocSpy(); }
})();

/* ── YouTube 门面：点击后才注入 iframe ─────────────────────────────────────
 * 默认只有缩略图（浏览器自己按 img loading=lazy 处理），点了才创建播放器。
 * 这样没有视频的页零开销，有视频的页也不会为播放器付出首屏成本。
 * CSP 需放行 frame-src https://www.youtube-nocookie.com（见 _headers）。
 */
(function setupYouTubeFacade() {
    function closestFacade(node) {
        while (node && node !== document) {
            if (node.nodeType === 1 && node.classList && node.classList.contains('yt-facade')) {
                return node;
            }
            node = node.parentNode;
        }
        return null;
    }
    function activate(a) {
        var id = a.getAttribute('data-yt');
        if (!id || !/^[A-Za-z0-9_-]{11}$/.test(id)) { return false; }
        var ifr = document.createElement('iframe');
        ifr.className = 'yt-iframe';
        ifr.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
        ifr.title = a.getAttribute('aria-label') || 'Embedded video';
        ifr.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
        ifr.setAttribute('allowfullscreen', '');
        ifr.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
        var parent = a.parentNode;
        if (!parent) { return false; }
        parent.replaceChild(ifr, a);
        /* 锚点被换成 iframe 后焦点会掉到 <body>，键盘用户得重新 Tab 一遍。
           主动把焦点交给播放器，读屏也会读到 title。 */
        try { ifr.focus({ preventScroll: true }); } catch (err) { ifr.focus(); }
        return true;
    }
    document.addEventListener('click', function (e) {
        var a = closestFacade(e.target);
        if (!a) { return; }
        /* Ctrl/Cmd/Shift/中键 是「开新标签」的意图，别抢；让它走 href（watch 页）。
           data-yt 非法时也不拦，同样退回 href。 */
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) { return; }
        if (activate(a)) { e.preventDefault(); }
    });
})();
