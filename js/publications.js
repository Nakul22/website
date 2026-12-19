const publications = [
    {
        title: "SARDINE: Single-hydrophone AMULET for ROV Doppler-Informed Navigation Estimation",
        authors: ["Andrew Bergey", "Nakul Garg", "Akshay Gadre"],
        venue: "HotMobile",
        year: 2027,
        status: "to appear",
        image: "./assets/thumbnails/publications/sardine.webp",
        imageWidth: 768, imageHeight: 576,
        imageAlt: "SARDINE calibration setup with a laptop and sensors suspended from a dock",
        links: [
            { text: "Paper", url: "" }
        ],
        awards: []
    },
    {
        title: "GRADE: Single-Frame Generative Radar Depth Estimation Under Visual Degradation",
        authors: ["Bin Zhao", "Patrick Chiou", "Nakul Garg"],
        venue: "MobiCom",
        year: 2026,
        image: "./assets/thumbnails/publications/grade.webp",
        imageWidth: 1024, imageHeight: 777,
        links: [
            { text: "Project Page", url: "https://phi-lab-rice.github.io/GRADE/" },
            { text: "Paper", url: "assets/papers/grade_mobicom2026_nakul.pdf" },
            { text: "Code", url: "https://github.com/phi-lab-rice/GRADE" },
            { text: "Weights", url: "https://huggingface.co/phi-lab-rice/GRADE" },
        ],
        awards: ["Best Demo Runner-Up Award"]
    },
    {
        title: "RadarSFD: Single-Frame Diffusion with Pretrained Priors for Radar Point Clouds",
        authors: ["Bin Zhao", "Nakul Garg"],
        venue: "ICRA",
        year: 2026,
        image: "./assets/thumbnails/publications/radarsfd.webp",
        imageWidth: 1024, imageHeight: 471,
        links: [
            { text: "Project Page", url: "https://phi-lab-rice.github.io/RadarSFD/" },
            { text: "Paper", url: "assets/papers/radarsfd_icra2026_nakul.pdf" },
            { text: "Code", url: "https://github.com/phi-lab-rice/RadarSFD" },
            { text: "Weights", url: "https://huggingface.co/Bin-0815/RadarSFD" },
            // { text: "Video", url: "#" },
            // { text: "Dataset (coming soon)", url: "#" }
        ],
        awards: []
    },
    {
        title: "AMULET: Acoustic Metastructure for Direction-of-Arrival Estimation Underwater using a Single Hydrophone",
        authors: ["Andrew Bergey", "Nakul Garg", "Akshay Gadre"],
        venue: "SenSys",
        year: 2026,
        image: "./assets/thumbnails/publications/amulet.webp",
        imageWidth: 1024, imageHeight: 768,
        links: [
            { text: "Paper", url: "assets/papers/amulet_sensys2026_nakul.pdf" },
            // { text: "Video", url: "#" },
            // { text: "Code", url: "#" },
            // { text: "Dataset", url: "#" }
        ],
        awards: ["Best Demo Award"]
    },
    {
        title: "SPiDR: Microstructure-Assisted Vision for Ubiquitous Tiny Robots",
        authors: ["Nakul Garg<sup>*</sup>", "Yang Bai<sup>*</sup>", "Nirupam Roy"],
        venue: "Communications of the ACM",
        year: 2026,
        image: "./assets/thumbnails/publications/spidr_cacm.webp",
        imageWidth: 720, imageHeight: 361,
        imageAlt: "SPiDR reconstructs a depth map of blocks and a bottle using an acoustic stencil",
        links: [
            { text: "Paper", url: "https://cacm.acm.org/research-highlights/spidr-microstructure-assisted-vision-for-ubiquitous-tiny-robots/" }
        ],
        awards: ["CACM Research Highlight"]
    },
    {
        title: "SING: Spatial Context in Large Language Model for Next-Gen Wearables",
        authors: ["Ayushi Mishra", "Yang Bai", "Priyadarshan Narayanasamy", "Nakul Garg", "Nirupam Roy"],
        venue: "ICML",
        year: 2025,
        image: "./assets/thumbnails/publications/spatial_audio_llm.webp",
        imageWidth: 1024, imageHeight: 489,
        links: [
            { text: "Paper", url: "assets/papers/sing_icml2025_nakul.pdf" },
            // { text: "Slides", url: "assets/papers/slides_spatial_audio_llm.pptx" },
            // { text: "Video", url: "https://youtu.be/2g0v1q3X4aE" },
            // { text: "Code", url: "#" }
        ],
        awards: []
    },
    {
        title: "Large Network UWB Localization: Algorithms and Implementation",
        authors: ["Nakul Garg", "Irtaza Shahid", "Ramanujan K. Sheshadri", "Karthikeyan Sundaresan", "Nirupam Roy"],
        venue: "NSDI",
        year: 2025,
        image: "./assets/thumbnails/publications/locate3d.webp",
        imageWidth: 960, imageHeight: 571,
        links: [
            { text: "Paper", url: "assets/papers/locate3d_nsdi2025_nakul.pdf" },
            // { text: "Video", url: "#" },
            // { text: "Code", url: "#" },
            // { text: "Dataset", url: "#" }
        ],
        awards: []
    },
    {
        title: "LiTEfoot: Ultra-low-power Localization using Ambient Cellular Signals",
        authors: ["Nakul Garg<sup>*</sup>", "Aritrik Ghosh<sup>*</sup>", "Nirupam Roy"],
        venue: "SenSys",
        year: 2024,
        image: "./assets/thumbnails/publications/litefoot.webp",
        imageWidth: 1024, imageHeight: 671,
        links: [
            { text: "Paper", url: "assets/papers/litefoot_sensys2024_nakul.pdf" },
            // { text: "Slides", url: "assets/papers/slides_litefoot_sensys24.pptx" },
            // { text: "Code", url: "#" },  // Update with actual link when available
            // { text: "Video", url: "#" }  // Update with actual link when available
        ],
        awards: ["Best Poster Runner-Up Award"]
    },
    {
        title: "FreshSense: Transforming Supply Chains with Low-Cost and Dynamic Food Quality Sensing at the Pallet-Level",
        authors: ["Nakul Garg", "Nirupam Roy", "Ranveer Chandra", "Vaishnavi Ranganathan"],
        venue: "GetMobile",
        year: 2024,
        image: "./assets/thumbnails/publications/freshsense.webp",
        imageWidth: 406, imageHeight: 194,
        links: [
            { text: "Paper", url: "https://dl.acm.org/doi/10.1145/3701701.3701705" },
            // { text: "Video", url: "#" },
            // { text: "Code", url: "#" },
            // { text: "Dataset", url: "#" }
        ],
        awards: []
    },
    {
        title: "Sirius: A Self-Localization System for Resource-Constrained IoT Sensors",
        authors: ["Nakul Garg", "Nirupam Roy"],
        venue: "MobiSys",
        year: 2023,
        image: "./assets/thumbnails/publications/sirius.webp",
        imageWidth: 728, imageHeight: 348,
        links: [
            { text: "Paper", url: "assets/papers/sirius_mobisys2023_nakul.pdf" },
            // { text: "Slides", url: "assets/papers/slides_sirius_mobisys23.pptx" },
            { text: "Video", url: "https://youtu.be/JdCDbBUeu74" },
            { text: "Code", url: "https://github.com/Nakul22/Sirius" }
        ],
        awards: ["Best Poster Award"]
    },
    {
        title: "Structure Assisted Spectrum Sensing for Low-power Acoustic Event Detection",
        authors: ["Nakul Garg", "Harshvardhan Takawale", "Yang Bai", "Irtaza Shahid", "Nirupam Roy"],
        venue: "IASA CPS IoT Week",
        year: 2023,
        image: "./assets/thumbnails/publications/lyra.webp",
        imageWidth: 370, imageHeight: 232,
        links: [
            { text: "Paper", url: "assets/papers/lyra_iasa_cpsiotweek2023_nakul.pdf" },
            // { text: "Slides", url: "assets/papers/slides_lyra_iasa23.pptx" }
        ],
        awards: []
    },
    {
        title: "ThermWare: Towards Side-channel Defense for Tiny IoT Devices",
        authors: ["Nakul Garg", "Irtaza Shahid", "Erin Avllazagaj", "Jennie Hill", "Jun Han", "Nirupam Roy"],
        venue: "HotMobile",
        year: 2023,
        image: "./assets/thumbnails/publications/thermware.webp",
        imageWidth: 374, imageHeight: 246,
        links: [
            { text: "Paper", url: "assets/papers/thermware_hotmobile23_nakul.pdf" },
            // { text: "Slides", url: "assets/papers/slides_thermware_hotmobile23.pptx" }
        ],
        awards: []
    },
    {
        title: "VoiceFind: Noise-Resilient Speech Recovery in Commodity Headphones",
        authors: ["Irtaza Shahid", "Yang Bai", "Nakul Garg", "Nirupam Roy"],
        venue: "IASA MobiSys",
        year: 2022,
        image: "./assets/thumbnails/publications/voicefind.webp",
        imageWidth: 302, imageHeight: 250,
        links: [
            { text: "Paper", url: "assets/papers/voicefind_iasa_mobisys2022_nakul.pdf" }
        ],
        awards: []
    },
    {
        title: "SPiDR: Ultra-low-power Acoustic Spatial Sensing for Micro-robot Navigation",
        authors: ["Nakul Garg<sup>*</sup>", "Yang Bai<sup>*</sup>", "Nirupam Roy"],
        venue: "MobiSys",
        year: 2022,
        image: "./assets/thumbnails/publications/spidr.webp",
        imageWidth: 1024, imageHeight: 549,
        links: [
            { text: "Paper", url: "assets/papers/spidr_mobisys2022_nakul.pdf" },
            // { text: "Slides", url: "assets/papers/slides_spidr_mobisys22.pptx" },
            { text: "Video", url: "https://youtu.be/CoYIpEEFOxY" },
            { text: "Code", url: "https://github.com/Nakul22/Spidr_MobiSys22" }
        ],
        awards: ["Best Paper Award", "Communications of the ACM", "SIGMOBILE Research Highlight"]
    },
    {
        title: "Owlet: Enabling Spatial Information in Ubiquitous Acoustic Devices",
        authors: ["Nakul Garg<sup>*</sup>", "Yang Bai<sup>*</sup>", "Nirupam Roy"],
        venue: "MobiSys",
        year: 2021,
        image: "./assets/thumbnails/publications/owlet.webp",
        imageWidth: 1024, imageHeight: 595,
        links: [
            { text: "Paper", url: "assets/papers/owlet_mobisys2021_nakul.pdf" },
            // { text: "Slides", url: "assets/papers/slides_owlet_mobisys21.pptx" },
            { text: "Video", url: "https://youtu.be/pQqwYSWLHug" },
            // { text: "Talk", url: "https://youtu.be/EFPvRxkjNuM" },
            { text: "Code", url: "https://github.com/Nakul22/Owlet_MobiSys21" }
        ],
        awards: ["Best Demo Award", "ACM GetMobile Cover"]
    },
    {
        title: "Enabling Self-defense in Small Drones",
        authors: ["Nakul Garg", "Nirupam Roy"],
        venue: "HotMobile",
        year: 2020,
        image: "./assets/thumbnails/publications/dopplerdodge.webp",
        imageWidth: 388, imageHeight: 216,
        links: [
            { text: "Paper", url: "assets/papers/dopplerdodge_hotmobile20_nakul.pdf" },
            // { text: "Slides", url: "assets/papers/slides_dopplerdodge_hotmobile20.pptx" },
            // { text: "Talk", url: "https://youtu.be/d1zxUGb-2bM" }
        ],
        awards: []
    }
];

function publicationDetails(pub, heading) {
    const authors = pub.authors.map(author => `<span>${author}</span>`).join(', ');
    const status = pub.status ? ` <em>(${pub.status})</em>` : '';
    const links = pub.links.map(link => link.url
        ? `<a href="${link.url}" class="pub-link" target="_blank" rel="noopener">${link.text}</a>`
        : `<span class="pub-link" aria-disabled="true" title="Paper link unavailable">${link.text}</span>`
    ).join('');

    return `
        <p class="pub-venue"><strong>${pub.venue} ${pub.year}</strong>${status}</p>
        ${pub.awards.map(award => `<span class="award-tag">${award}</span>`).join('')}
        <${heading} class="pub-title">${pub.title}</${heading}>
        <p class="pub-authors">${authors}</p>
        ${links ? `<div class="pub-links">${links}</div>` : ''}
    `;
}

function createPublicationItem(pub, heading) {
    return `
        <div class="publication-item" role="listitem">
            <div class="pub-content">
                <div class="pub-image">
                    <img src="${pub.image}" alt="${pub.imageAlt || pub.title}"
                         width="${pub.imageWidth}" height="${pub.imageHeight}" loading="lazy">
                </div>
                <div class="pub-details">${publicationDetails(pub, heading)}</div>
            </div>
        </div>
    `;
}

document.addEventListener('DOMContentLoaded', function() {
    const pubList = document.getElementById('pub-list');
    if (!pubList) return;
    const heading = pubList.closest('section') ? 'h3' : 'h2';
    pubList.innerHTML = publications.map(pub => createPublicationItem(pub, heading)).join('');
});
