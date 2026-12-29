// ---------- Broadway slideshow ----------
// 1. List of Broadway photos (each one has a src and an alt)
const broadwayPhotos = [
    { src: "images/bw_1.png", alt: "Playbill for & Juliet at the Stephen Sondheim Theatre, with the lit up Juliet sign on stage" },
    { src: "images/bw_2.png", alt: "Pride Playbill for The Great Gatsby at the Broadway Theatre, with a glowing green stage backdrop" },
    { src: "images/bw_3.png", alt: "Pride Playbill for The Wiz at the Marquis Theatre, with the bright neon Wiz set behind it" },
    { src: "images/bw_4.png", alt: "Playbill for Some Like It Hot at the Sam S. Shubert Theatre, in front of a blue lit curtain" },
    { src: "images/bw_5.png", alt: "Playbill for Bad Cinderella at the Imperial Theatre, with red velvet seats and a blue and gold curtain" },
    { src: "images/bw_6.png", alt: "Pride Playbill for New York, New York at the St. James Theatre, with the glowing blue New York sign on stage" },
    { src: "images/bw_7.png", alt: "Playbill for Hadestown at the Walter Kerr Theatre, with the New Orleans style set and red velvet seats" },
    { src: "images/bw_8.png", alt: "Playbill for Shucked at the Nederlander Theatre, with the wooden barn set on stage" },
    { src: "images/bw_9.png", alt: "Playbill for Funny Girl at the August Wilson Theatre, in front of a red stage curtain" },
    { src: "images/bw_10.png", alt: "Playbill for Pretty Woman at the Music Hall at Fair Park in Dallas, Texas, with a blue lit stage" },
    { src: "images/bw_11.png", alt: "Playbill for Suffs at the Music Box Theatre, in front of a purple lit curtain" },
    { src: "images/bw_12.png", alt: "Playbill for Death Becomes Her at the Lunt-Fontanne Theatre, under a deep blue curtain" },
    { src: "images/bw_13.png", alt: "Playbill for The Book of Mormon at the Eugene O'Neill Theatre, with a cloudy blue sky backdrop" },
    { src: "images/bw_14.png", alt: "Playbill for Frozen at the Music Hall at Fair Park in Dallas, Texas, with the Frozen title on stage" }
];

// 2. get the image and the button from the page
const slideImage = document.querySelector('#broadway-slide');
const nextButton = document.querySelector('#broadway-next');

// 3. Make a variable to track which photo you're on (start at 0)
let currentPhotoIndex = 0;

nextButton.addEventListener('click', () => {
    // add 1 to your tracking variable
    currentPhotoIndex = currentPhotoIndex + 1;

    // if it's equal to broadwayPhotos.length, set it back to 0
    if (currentPhotoIndex === broadwayPhotos.length) {
        currentPhotoIndex = 0;
    }

    // set the image's src to broadwayPhotos[Var].src
    slideImage.src = broadwayPhotos[currentPhotoIndex].src;

    // set the image's alt to broadwayPhotos[Var].alt
    slideImage.alt = broadwayPhotos[currentPhotoIndex].alt;
});

// ---------- Travel slideshow ----------

// List of travel photos (each one has a src and an alt)
const travelPhotos = [
    { src: "images/canada.png", alt: "Collage from Quebec City, including a lit up Canada sign, the Chateau Frontenac, a historic building, and posing on the big Quebec letters" },
    { src: "images/croatia.png", alt: "Collage from studying abroad with RIT Croatia, including the RIT Croatia sign, a square with the Croatian flag, a cooking class, and a balcony overlooking a vineyard" },
    { src: "images/paris.png", alt: "Collage from Paris, including the Eiffel Tower, the painted ceiling of the Louvre, and the Louvre pyramid at sunset" },
    { src: "images/turks.png", alt: "Collage from Turks and Caicos, including floating in a pool, a night market, a selfie with my mom, and standing in the turquoise ocean" }
];

// Grab the image and the button from the page
const travelImage = document.querySelector('#travel-slide');
const travelButton = document.querySelector('#travel-next');

// Make a variable to track which photo you're on (start at 0)
let currentTravelPhotoIndex = 0;

travelButton.addEventListener('click', () => {
    // add 1 to your tracking variable
    currentTravelPhotoIndex = currentTravelPhotoIndex + 1;

    // if it's equal to travelPhotos.length, set it back to 0
    if (currentTravelPhotoIndex === travelPhotos.length) {
        currentTravelPhotoIndex = 0;
    }

    // set the image's src to travelPhotos[Var].src
    travelImage.src = travelPhotos[currentTravelPhotoIndex].src;

    // set the image's alt to travelPhotos[Var].alt
    travelImage.alt = travelPhotos[currentTravelPhotoIndex].alt;
});
