loadCommonPage = () => {
    document.getElementById("nav").classList.remove("hidden");
    document.getElementById("tabs").classList.remove("hidden");
    document.getElementById("current-tab").classList.remove("hidden");
    document.getElementById("card-container").classList.remove("hidden");

}

// Remove this function and hidden from the login related section. this is temporary
loadCommonPage();


// it will get the id of the clicked button and will make it primary
tabButtonActiver = (id) =>{
    const tabButtonArray = document.querySelectorAll("#tabs .btn");

    tabButtonArray.forEach(element => {
        element.classList.remove("btn-primary");
    });

    // console.log(id);

    document.getElementById(id).classList.add("btn-primary");
}

// tabButtonActiver("all-tab");





// Current Tab Details Loader - will get the name add will show the total 
currentTabTotalNumberLoader = async(id) =>{
    if(id === "all"){
        const url = "https://phi-lab-server.vercel.app/api/v1/lab/issues";

        const allData = await fetch(url).then(res => res.json()).then(data => (data.data));

        // console.log(allData, "Done");

        document.getElementById("current-tab-total-number").innerText = allData.length;
    }
}
// currentTabTotalNumberLoader("all");


labelsLoader = (arr, id) => {

    let allLabelsCurrentID = "all-labels-"
    allLabelsCurrentID += id;

    const select = document.getElementById(allLabelsCurrentID);

    select.innerHTML = "";

    // console.log(allLabelsCurrentID);

    arr.forEach(element => {
        const label = document.createElement("p");

        label.classList.add("bg-orange-300", "px-5", "py-1", "rounded-2xl");

        label.innerText = element.toUpperCase();

        select.append(label);

    })

    // console.log(labels, "Doneeeeee");

    return;

}


currentTabAllCardLoader = async(id) =>{
    if(id === "all"){
        const url = "https://phi-lab-server.vercel.app/api/v1/lab/issues";

        const allData = await fetch(url).then(res => res.json()).then(data => (data.data));

        // console.log(allData);

        const cardContainer = document.getElementById("card-container");

        cardContainer.innerHTML = "";

        allData.forEach(element =>{
            const card = document.createElement("div");

            card.classList.add("space-y-5", "p-5",  "bg-sky-200", "h-full");

            card.innerHTML = 
            `
            <div class="flex justify-between items-center">
                <img class="w-7" src="./assets/Open-Status.png" alt="">
                <h3 class="text-red-600 bg-red-200 px-5 py-1 rounded-xl">${element.priority.toUpperCase()}</h3>
            </div>

            <div class="space-y-2">
                <h2 class="text-xl font-bold">${element.title}</h2>
                <p>${element.description}</p>
            </div>

            <div id="all-labels-${element.id}" class="flex flex-wrap items-center gap-3">
               
            </div>
            `

        // console.log(card);

        cardContainer.append(card);
            
        })

        allData.forEach(element =>{
            labelsLoader(element.labels, element.id);
        })
        
    }
    else if(id === "open"){
        const url = "https://phi-lab-server.vercel.app/api/v1/lab/issues";

        const allData = await fetch(url).then(res => res.json()).then(data => (data.data));

        // console.log(allData);

        const cardContainer = document.getElementById("card-container");

        cardContainer.innerHTML = "";

        allData.forEach(element =>{
            const card = document.createElement("div");

            card.classList.add("space-y-5", "p-5",  "bg-sky-200", "h-full");

            card.innerHTML = 
            `
            <div class="flex justify-between items-center">
                <img class="w-7" src="./assets/Open-Status.png" alt="">
                <h3 class="text-red-600 bg-red-200 px-5 py-1 rounded-xl">${element.priority.toUpperCase()}</h3>
            </div>

            <div class="space-y-2">
                <h2 class="text-xl font-bold">${element.title}</h2>
                <p>${element.description}</p>
            </div>

            <div id="all-labels-${element.id}" class="flex flex-wrap items-center gap-3">
               
            </div>
            `

        // console.log(card);

        if(element.status === "open"){
            cardContainer.append(card);
        }
            
        })

        allData.forEach(element =>{
            labelsLoader(element.labels, element.id);
        })
    }
    else if(id === "closed"){
        const url = "https://phi-lab-server.vercel.app/api/v1/lab/issues";

        const allData = await fetch(url).then(res => res.json()).then(data => (data.data));


         // console.log(allData);

        const cardContainer = document.getElementById("card-container");

        cardContainer.innerHTML = "";

        allData.forEach(element =>{
            const card = document.createElement("div");

            card.classList.add("space-y-5", "p-5",  "bg-sky-200", "h-full");

            card.innerHTML = 
            `
            <div class="flex justify-between items-center">
                <img class="w-7" src="./assets/Open-Status.png" alt="">
                <h3 class="text-red-600 bg-red-200 px-5 py-1 rounded-xl">${element.priority.toUpperCase()}</h3>
            </div>

            <div class="space-y-2">
                <h2 class="text-xl font-bold">${element.title}</h2>
                <p>${element.description}</p>
            </div>

            <div id="all-labels-${element.id}" class="flex flex-wrap items-center gap-3">
               
            </div>
            `

        // console.log(card);

        if(element.status === "closed"){
           cardContainer.append(card);
        }

        // cardContainer.append(card);
            
        })
    }
    
    


    
}

currentTabAllCardLoader("all");




// All tab button click action
document.getElementById("all-tab").addEventListener("click", () => {

    tabButtonActiver("all-tab");

    currentTabTotalNumberLoader("all");

    currentTabAllCardLoader("all");

})



document.getElementById("open-tab").addEventListener("click", () => {
    tabButtonActiver("open-tab");

    currentTabAllCardLoader("open");
})

document.getElementById("closed-tab").addEventListener("click", () => {
    tabButtonActiver("closed-tab");

    currentTabAllCardLoader("closed");
})



