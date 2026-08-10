const hobbies = [
    "programming",
    "knitting", 
    "playing the guitar",
    "tennis",
    "yoga",
    "running", 
    "reading",
    "embroidery",
    "pottery",
    "painting",
    "jewellry making",
    "swimming",
    "blogging",
    "poetry",
    "collecting",
    "puzzles",
    "cooking",
    "dancing",
    "cycling",
    "hiking",
    "learning astrophysics",
    "learning psychology", 
    "gardering",
    "solving crosswords",
    "volonteering",
    "sketching",
    "flower crafting",
    "origami",
    "cosplay",
    "woodcrafting",
    "badminton",


]
const genBtn = document.getElementById('generateBtn')
const newHobby = document.getElementById('hobby')
let lastIndex = -1;
let randomIndex;
genBtn.onclick = function(){
    do {
    randomIndex= Math.floor(Math.random() * hobbies.length);}
while (randomIndex === lastIndex);
    lastIndex = randomIndex;
hobby.innerText = hobbies [randomIndex];
newHobby.textContent
}


