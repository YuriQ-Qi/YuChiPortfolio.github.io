// // 1. Create a new Audio object and pass the file path
// const backgroundMusic = new Audio('Audio/Culture Code, KARRA - Make Me Move (feat. KARRA) [NCS Release].mp3');

// const backgroundMusicWork = new Audio('Audio/Whales, Jo. Cohen - We Are [NCS Release]')

// // 2. Set optional attributes (e.g., make the music loop)
// backgroundMusic.loop = true;
// backgroundMusicWork.loop = true;

// // 3. Get the button element
// const musicBtn = document.getElementById('music-btn');
// const musicBtnWork = document.getElementById('music-btn-work')

// // 3. Get elements
// const musicIconBg = document.querySelector('.MusicIconImageBackground');

// // Ensure it starts paused (not spinning) on page load
// // musicIconBg.classList.add('paused');

// // Updated version to have auto play feature:
// // 4. Try to autoplay on page load
// backgroundMusic.play().then(() => {
//     // If browser allows autoplay, start spinning immediately
//     musicIconBg.classList.remove('paused');
// }).catch(error => {
//     // If browser blocks autoplay, keep it paused and let the user click the button
//     musicIconBg.classList.add('paused');
//     console.log("Autoplay blocked by browser policy. Waiting for user interaction.");
// });

// // This one is for the work page:
// // Updated version to have auto play feature:
// // 4. Try to autoplay on page load
// backgroundMusicWork.play().then(() => {
//     // If browser allows autoplay, start spinning immediately
//     musicIconBg.classList.remove('paused');
// }).catch(error => {
//     // If browser blocks autoplay, keep it paused and let the user click the button
//     musicIconBg.classList.add('paused');
//     console.log("Autoplay blocked by browser policy. Waiting for user interaction.");
// });

// // 4. Play audio on user interaction
// musicBtn.addEventListener('click', () => {
//     // Check if the music is already playing
//     if (backgroundMusic.paused) {
//         backgroundMusic.play();
//         musicIconBg.classList.remove('paused'); // Starts spinning
//         // musicBtn.textContent = "Pause Music";
//     } else {
//         backgroundMusic.pause();
//         musicIconBg.classList.add('paused');    // Stops spinning
//         // musicBtn.textContent = "Play Music";
//     }
// });

// // 4. Play audio on user interaction
// musicBtnWork.addEventListener('click', () => {
//     // Check if the music is already playing
//     if (backgroundMusicWork.paused) {
//         backgroundMusicWork.play();
//         musicIconBg.classList.remove('paused'); // Starts spinning
//         // musicBtn.textContent = "Pause Music";
//     } else {
//         backgroundMusicWork.pause();
//         musicIconBg.classList.add('paused');    // Stops spinning
//         // musicBtn.textContent = "Play Music";
//     }
// });

// --- Home Page Audio Setup ---
const musicBtn = document.getElementById('music-btn');
if (musicBtn) {
    const backgroundMusic = new Audio('Audio/Culture Code, KARRA - Make Me Move (feat. KARRA) [NCS Release].mp3');
    backgroundMusic.loop = true;
    const musicIconBg = musicBtn.closest('.MusicIconImageBackground');

    // Try autoplay on load
    backgroundMusic.play().then(() => {
        if (musicIconBg) musicIconBg.classList.remove('paused');
    }).catch(error => {
        if (musicIconBg) musicIconBg.classList.add('paused');
        console.log("Autoplay blocked on Home page.");
    });

    // Play/Pause toggle on click
    musicBtn.addEventListener('click', () => {
        if (backgroundMusic.paused) {
            backgroundMusic.play();
            if (musicIconBg) musicIconBg.classList.remove('paused');
        } else {
            backgroundMusic.pause();
            if (musicIconBg) musicIconBg.classList.add('paused');
        }
    });
}

// --- My Works Page Audio Setup ---
const musicBtnWork = document.getElementById('music-btn-work');
if (musicBtnWork) {
    const backgroundMusicWork = new Audio('Audio/Whales, Jo. Cohen - We Are [NCS Release].mp3');
    backgroundMusicWork.loop = true;
    const musicIconBgWork = musicBtnWork.closest('.MusicIconImageBackground');

    // Try autoplay on load
    backgroundMusicWork.play().then(() => {
        if (musicIconBgWork) musicIconBgWork.classList.remove('paused');
    }).catch(error => {
        if (musicIconBgWork) musicIconBgWork.classList.add('paused');
        console.log("Autoplay blocked on My Works page.");
    });

    // Play/Pause toggle on click
    musicBtnWork.addEventListener('click', () => {
        if (backgroundMusicWork.paused) {
            backgroundMusicWork.play();
            if (musicIconBgWork) musicIconBgWork.classList.remove('paused');
        } else {
            backgroundMusicWork.pause();
            if (musicIconBgWork) musicIconBgWork.classList.add('paused');
        }
    });
}

// --- Contacts Page Audio Setup ---
const musicBtnContacts = document.getElementById('music-btn-contacts');
if (musicBtnContacts) {
    const backgroundMusicContacts = new Audio('Audio/Warriyo, Laura Brehm - Mortals (feat. Laura Brehm) [NCS Release].mp3');
    backgroundMusicContacts.loop = true;
    const musicIconBgContacts = musicBtnContacts.closest('.MusicIconImageBackground');

    // Try autoplay on load
    backgroundMusicContacts.play().then(() => {
        if (musicIconBgContacts) musicIconBgContacts.classList.remove('paused');
    }).catch(error => {
        if (musicIconBgContacts) musicIconBgContacts.classList.add('paused');
        console.log("Autoplay blocked on My Works page.");
    });

    // Play/Pause toggle on click
    musicBtnContacts.addEventListener('click', () => {
        if (backgroundMusicContacts.paused) {
            backgroundMusicContacts.play();
            if (musicIconBgContacts) musicIconBgContacts.classList.remove('paused');
        } else {
            backgroundMusicContacts.pause();
            if (musicIconBgContacts) musicIconBgContacts.classList.add('paused');
        }
    });
}

// --- About Me Page Audio Setup ---
const musicBtnAboutMe = document.getElementById('music-btn-aboutme');
if (musicBtnAboutMe) {
    const backgroundMusicAboutMe = new Audio('Audio/Ship Wrek - Ark [NCS Release].mp3');
    backgroundMusicAboutMe.loop = true;
    const musicIconBgAboutMe = musicBtnAboutMe.closest('.MusicIconImageBackground');

    // Try autoplay on load
    backgroundMusicAboutMe.play().then(() => {
        if (musicIconBgAboutMe) musicIconBgAboutMe.classList.remove('paused');
    }).catch(error => {
        if (musicIconBgAboutMe) musicIconBgAboutMe.classList.add('paused');
        console.log("Autoplay blocked on My Works page.");
    });

    // Play/Pause toggle on click
    musicBtnAboutMe.addEventListener('click', () => {
        if (backgroundMusicAboutMe.paused) {
            backgroundMusicAboutMe.play();
            if (musicIconBgAboutMe) musicIconBgAboutMe.classList.remove('paused');
        } else {
            backgroundMusicAboutMe.pause();
            if (musicIconBgAboutMe) musicIconBgAboutMe.classList.add('paused');
        }
    });
}

const creditsbtn = document.getElementById('credits-btn');
const credits = document.getElementById('CreditsContent')
if (creditsbtn) {
    creditsbtn.addEventListener('click', () => {
        if (credits)
        {
            if (credits.classList.contains('CreditsActive'))
                credits.classList.remove('CreditsActive');
            else
                credits.classList.add('CreditsActive');
        }
    });
}

// My works page view selection details change after clicking on any of the work selection buttons
let projimgs = [];
const Proj1img = document.getElementsByClassName('2DProj1');
const Proj2img = document.getElementsByClassName('2DProj2');
const Proj3img = document.getElementsByClassName('2DProj3');
const Proj4img = document.getElementsByClassName('2DProj4');
const Proj5img = document.getElementsByClassName('3DProj1');
const Proj6img = document.getElementsByClassName('3DProj2');
const Proj7img = document.getElementsByClassName('3DProj3');
const Proj8img = document.getElementsByClassName('3DProj4');
projimgs.push(Proj1img);
projimgs.push(Proj2img);
projimgs.push(Proj3img);
projimgs.push(Proj4img);
projimgs.push(Proj5img);
projimgs.push(Proj6img);
projimgs.push(Proj7img);
projimgs.push(Proj8img);


let projbtns = [];
const Proj1btn = document.getElementById('2DProj1_btn');
const Proj2btn = document.getElementById('2DProj2_btn');
const Proj3btn = document.getElementById('2DProj3_btn');
const Proj4btn = document.getElementById('2DProj4_btn');
const Proj5btn = document.getElementById('3DProj1_btn');
const Proj6btn = document.getElementById('3DProj2_btn');
const Proj7btn = document.getElementById('3DProj3_btn');
const Proj8btn = document.getElementById('3DProj4_btn');
projbtns.push(Proj1btn);
projbtns.push(Proj2btn);
projbtns.push(Proj3btn);
projbtns.push(Proj4btn);
projbtns.push(Proj5btn);
projbtns.push(Proj6btn);
projbtns.push(Proj7btn);
projbtns.push(Proj8btn);

let detailTemplateContent = document.getElementsByClassName('templateContent');

for (let i = 0; i < projbtns.length; i++) {
    let clickedBtn = projbtns[i];
    if (clickedBtn != null)
    {
        clickedBtn.addEventListener('click', () => {
            for (let index = 0; index < projimgs.length; index++) {
                let element = projimgs[index];
                for (let j = 0; j < element.length; j++) {
                    const elementContent = element[j];
                    if (elementContent.classList.contains('isActive') && (index != i))
                        elementContent.classList.remove('isActive');
                }
                // if (element.classList.contains('isActive') && (index != i)) // if it was another proj pic that's active instead of this one
                //     element.classList.remove('isActive');
            }

            // if (projimgs[i].classList.contains('isActive'))
            //     projimgs[i].classList.remove('isActive');   
            // else
            //     projimgs[i].classList.add('isActive');

            let currentInfos = projimgs[i];
            for (let p = 0; p < currentInfos.length; p++) {
                const info = currentInfos[p];
                if (info.classList.contains('isActive'))
                {
                    info.classList.remove('isActive');
                    for (let index = 0; index < detailTemplateContent.length; index++) {
                        const element = detailTemplateContent[index];
                        element.classList.remove('isInactive');
                    }
                    // detailTemplateContent.classList.remove('isInactive')
                }
                else
                {
                    info.classList.add('isActive');
                    for (let index = 0; index < detailTemplateContent.length; index++) {
                        const element = detailTemplateContent[index];
                        element.classList.add('isInactive');
                    }
                    // detailTemplateContent.classList.add('isInactive');
                }
            }
        })
    }
}