const awards = [
    {
        title: "Best Demo Runner-Up Award (Project GRADE)",
        year: "2026",
        description: "Our GRADE demo received the Best Demo Runner-Up Award at MobiCom 2026. Congratulations to Bin Zhao and Patrick Chiou!",
        image: "./assets/thumbnails/awards/grade_demo_mobicom_2026.webp",
        imageAlt: "Nakul Garg and Bin Zhao at the GRADE demo with the radar depth displays at MobiCom 2026",
        link: "https://phi-lab-rice.github.io/GRADE/"
    },
    {
        title: "ACM SIGMOBILE Dissertation Award",
        year: "2026",
        description: "Awarded by ACM SIGMOBILE for outstanding doctoral dissertation research in the field of mobile computing and networking.",
        image: "./assets/thumbnails/awards/sigmobile_handoff_2026.webp",
        imageAlt: "Nakul Garg receiving the ACM SIGMOBILE Dissertation Award at MobiCom 2026",
        link: "https://www.sigmobile.org/grav/awards/phd-thesis-award"
    },
    {
        title: "Best Demo Award (Project AMULET)",
        year: "2026",
        description: "AMULET enables underwater angle-of-arrival estimation using a single hydrophone paired with a bio-inspired metastructure.",
        image: "./assets/thumbnails/awards/sensys_2026.webp",
        link: "https://sensys.acm.org/2026/"
    },
    {
        title: "Marconi Society Young Scholar Award",
        year: "2024",
        description: "Marconi Society recognizes outstanding young scientists and engineers anywhere in the world.",
        image: "./assets/thumbnails/awards/marconi1_2024.webp",
        link: "https://marconisociety.org/ys-bio/nakul-garg-2024/"
    },
    {
        title: "Best Poster Runner-Up Award (Project LiTEfoot)",
        year: "2024",
        description: "LiTEfoot, an ultra-low-power asset tracking tag that uses cellular signals, received the Best Poster Runner-Up Award at SenSys 2024.",
        image: "./assets/thumbnails/awards/sensys_2024.webp",
        link: "https://sensys.acm.org/2024/demos/"
    },
    {
        title: "Cyber-Physical Systems (CPS) Rising Star",
        year: "2024",
        description: "Selected as a rising star in the field of cyber-physical systems research.",
        image: "./assets/thumbnails/awards/cps_2024.webp",
        link: "https://risingstars.linklab.virginia.edu/2024/participants/nakul-garg.html"
    },
    {
        title: "Distinguished Artifact Reviewer Award",
        year: "2024",
        description: "Recognized for detailed, timely, and objective artifact reviews at MobiSys 2024.",
        image: "./assets/thumbnails/awards/mobisys_reviewer_2024.webp",
        link: "https://www.sigmobile.org/mobisys/2024/"
    },
    // {
    //     title: "ACM SIGMOBILE Research Highlight (Project SPiDR)",
    //     year: "2024",
    //     description: "Project SPiDR selected as a research highlight by ACM SIGMOBILE.",
    //     image: "./assets/awards/sigmobile_highlight.png",
    //     link: "https://www.sigmobile.org/grav/publications/research-highlights"
    // },
    {
        title: "Best Poster Award (Project Sirius)",
        year: "2023",
        description: "Sirius won the Best Poster Award at MobiSys 2023 for ultra-low-power self-localization on resource-constrained devices.",
        image: "./assets/thumbnails/awards/mobisys_2023.webp",
        link: "https://www.sigmobile.org/mobisys/2023/"
    },
    {
        title: "Ann G. Wylie Dissertation Fellowship",
        year: "2023",
        description: "Awarded by the University of Maryland to support outstanding doctoral dissertation research.",
        image: "./assets/thumbnails/awards/wylie_fellowship.webp",
        link: "https://www.cs.umd.edu/article/2024/04/three-phd-students-honored-ann-g-wylie-dissertation-fellowship"
    },
    {
        title: "UMD Future Faculty Fellowship",
        year: "2023",
        description: "Fellowship awarded to promising doctoral candidates preparing for academic careers.",
        image: "./assets/thumbnails/awards/future_faculty.webp",
        link: "https://eng.umd.edu/future-faculty-program"
    },
    {
        title: "Outstanding Teaching Assistant Award",
        year: "2023",
        description: "Awarded for teaching excellence to the top 2% of more than 2,800 teaching assistants at UMD.",
        image: "./assets/thumbnails/awards/teaching_award.webp",
        link: "https://gradschool.umd.edu/funding/student-fellowships-awards/outstanding-graduate-assistant-awards"
    },
    {
        title: "Best Paper Award (Project SPiDR)",
        year: "2022",
        description: "SPiDR, an ultra-low-power spatial sensing system for miniature mobile robots, won the Best Paper Award at MobiSys 2022.",
        image: "./assets/thumbnails/awards/mobisys_2022.webp",
        link: "https://www.sigmobile.org/mobisys/2022/"
    },
    {
        title: "Best Demo Award (Project Owlet)",
        year: "2021",
        description: "Owlet, a miniature low-power spatial sensing system, won the Best Demo Award at MobiSys 2021.",
        image: "./assets/thumbnails/awards/mobisys_2021.webp",
        link: "https://www.sigmobile.org/mobisys/2021/"
    },
    {
        title: "President of India Award at World Food Hackathon",
        year: "2017",
        description: "Project recognized by the President of India for innovation in food safety.",
        image: "./assets/thumbnails/awards/food_safety.webp",
        link: "https://blog.mygov.in/world-food-india-hackathon-winner-announcement/"
    },
    {
        title: "Celestini Project India Recipient",
        year: "2017",
        description: "The Marconi Society’s Celestini Program supports students developing technology to address social and economic challenges.",
        image: "./assets/thumbnails/awards/celestini.webp",
        link: "https://marconisociety.org/programs-services/celestini-program/"
    },
    {
        title: "First Place, eYantra Robotics Competition",
        year: "2017",
        description: "eYantra is the national robotics competition organized by IIT Bombay in India.",
        image: "./assets/thumbnails/awards/eyantra_2017.webp",
        link: "https://www.e-yantra.org/"
    }
];

function createAwardItem(award) {
    return `
        <div class="award-item" role="listitem">
            <div class="award-content">
                <div class="award-image">
                    <img
                        src="${award.image}"
                        alt="${award.imageAlt || 'Award image for ' + award.title}"
                        loading="lazy"
                        width="180"
                        height="120"
                    />
                </div>
                <div class="award-details">
                    <h3 class="award-title">
                        ${award.link ? `<a href="${award.link}" target="_blank" rel="noopener">${award.title}</a>` : award.title}
                    </h3>
                    ${award.description ? `<p class="award-description">${award.description}</p>` : ''}
                    <time class="award-year" datetime="${award.year}">${award.year}</time>
                </div>
            </div>
        </div>
    `;
}

document.addEventListener('DOMContentLoaded', function() {
    const awardsList = document.getElementById('awards-list');
    if (awardsList) awardsList.innerHTML = awards.map(createAwardItem).join('');
});
