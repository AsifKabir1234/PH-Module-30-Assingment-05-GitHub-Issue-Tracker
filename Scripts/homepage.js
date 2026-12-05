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
    const url = "https://phi-lab-server.vercel.app/api/v1/lab/issues";

    const allData = await fetch(url).then(res => res.json()).then(data => (data.data));

    let openCount = 0, closedCount = 0;

    allData.forEach(element => {
        if(element.status === "open"){
            openCount += 1;
        }
        else if(element.status === "closed"){
            closedCount += 1;
        }
    })


    if(id === "all"){
        document.getElementById("current-tab-total-number").innerText = allData.length;
    }
    else if(id === "open"){
        document.getElementById("current-tab-total-number").innerText = openCount;
    }
    else if(id === "closed"){
        document.getElementById("current-tab-total-number").innerText = closedCount;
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

        if(element === "bug"){
            label.classList.add("font-semibold", "text-red-500", "bg-red-200", "px-5", "py-1", "rounded-2xl", "text-sm");
        }
        else if(element == "help wanted"){
            label.classList.add("font-semibold", "text-orange-500", "bg-orange-200", "px-5", "py-1", "rounded-2xl", "text-sm");
        }
        else if(element == "enhancement"){
            label.classList.add("font-semibold", "text-sky-900", "bg-sky-400", "px-5", "py-1", "rounded-2xl", "text-sm");
        }
        else if(element == "good first issue"){
            label.classList.add("font-semibold", "text-green-700", "bg-green-300", "px-5", "py-1", "rounded-2xl", "text-sm");
        }
        else if(element == "documentation"){
            label.classList.add("font-semibold", "text-violet-700", "bg-violet-300", "px-5", "py-1", "rounded-2xl", "text-sm");
        }

        

        label.innerText = element.toUpperCase();

        select.append(label);

    })

    // console.log(labels, "Doneeeeee");

    return;

}



// Priority Color Set Related 
setPriorityStyle = (priority, id) =>{
    let currentPriorityID = "card-priority-";
    currentPriorityID += id;

    // console.log(priority, currentPriorityID);

    const select = document.getElementById(currentPriorityID);

    // console.log(select);

    if(priority === "high"){
        select.classList.add("text-red-600", "bg-red-200");
    }
    else if(priority === "medium"){
        select.classList.add("text-yellow-600", "bg-yellow-200/80");
    }
    else if(priority === "low"){
        select.classList.add("text-purple-600", "bg-purple-300");
    }

    return;
}

setModalPriorityStyle = (priority) =>{
    const currentModalPriorityID = "modal-priority";

    // console.log(priority, currentPriorityID);

    const select = document.getElementById(currentModalPriorityID);
    select.className = "";

    // console.log(select);

    if(priority === "high"){
        // select.className = "";
        select.classList.add("text-red-600", "bg-red-200", "px-3", "rounded-xl");
    }
    else if(priority === "medium"){
        select.classList.add("text-yellow-600", "bg-yellow-200/80", "px-3", "rounded-xl");
    }
    else if(priority === "low"){
        select.classList.add("text-purple-600", "bg-purple-300", "px-3", "rounded-xl");
    }

    return;
}

setCurrentCardTopBorder = (status, id) =>{
    let currentCardID = "card-";
    currentCardID += id;

    const currentCardElement = document.getElementById(currentCardID);

    if(status === "open"){
        currentCardElement.classList.add("border-t-8", "border-green-500")
    }
    else if(status === "closed"){
        currentCardElement.classList.add("border-t-8", "border-violet-500")
    }

    // console.log(currentCardElement);

    // console.log(currentCardID);
    // console.log(status, id);
}


setCurrentCardStatus = (status, id) =>{
    // console.log(status, id);

    let currentImageDivID = "card-top-";
    currentImageDivID += id;

    const currentImageDivELement = document.getElementById(currentImageDivID);

    const image = document.createElement("img");

    image.classList.add("w-7");

    if(status === "open"){
        image.src = "./assets/Open-Status.png";
    }
    else if(status === "closed"){
        image.src = "./assets/Closed- Status .png";
    }

    // console.log(currentImageDivELement);
    // console.log(image);

    currentImageDivELement.prepend(image);
}


// {
//     "id": 1,
//     "title": "Fix navigation menu on mobile devices",
//     "description": "The navigation menu doesn't collapse properly on mobile devices. Need to fix the responsive behavior.",
//     "status": "open",
//     "labels": [
//         "bug",
//         "help wanted"
//     ],
//     "priority": "high",
//     "author": "john_doe",
//     "assignee": "jane_smith",
//     "createdAt": "2024-01-15T10:30:00Z",
//     "updatedAt": "2024-01-15T10:30:00Z"
// }



showIssueDetails = async(id) =>{
    let url = "https://phi-lab-server.vercel.app/api/v1/lab/issue/";

    url += id;

    const fullDetails = await fetch(url).then(res => res.json()).then(data => data.data);

    console.log(fullDetails);

    document.getElementById("modal-title").innerText = fullDetails.title;
    document.getElementById("modal-status").innerText = fullDetails.status.toUpperCase();
    document.getElementById("modal-update").innerText = fullDetails.updatedAt.split("T")[0];
    labelsLoader(fullDetails.labels, "modal");
    document.getElementById("modal-description").innerText = fullDetails.description;
    document.getElementById("modal-assignee").innerText = fullDetails.assignee;
    document.getElementById("modal-priority").innerText = fullDetails.priority.toUpperCase();

    setModalPriorityStyle(fullDetails.priority);




    document.getElementById("my_modal_5").showModal();

    return;
}


// Updating - Updated - But still in test phase
currentTabAllCardLoader = async(id) =>{
    const url = "https://phi-lab-server.vercel.app/api/v1/lab/issues";

    const allData = await fetch(url).then(res => res.json()).then(data => (data.data));

    const cardContainer = document.getElementById("card-container");

    cardContainer.innerHTML = "";

    allData.forEach(element =>{
        const card = document.createElement("div");

        card.id = `card-${element.id}`;

        card.classList.add("card", "space-y-5", "p-5",  "bg-sky-200", "h-full", "rounded-xl");

        card.innerHTML = 
        `
        <div id="card-top-${element.id}" class="flex justify-between items-center">
            <h3 id="card-priority-${element.id}" class="font-semibold px-5 py-1 rounded-xl">${element.priority.toUpperCase()}</h3>
        </div>

        <div class="space-y-2">
            <h2 class="text-xl font-bold">${element.title}</h2>
            <p>${element.description}</p>
        </div>

        <div id="all-labels-${element.id}" class="flex flex-wrap items-center gap-3">
               
        </div>

        <hr class="border-gray-400">

        <div class="space-y-1">
          <h2 class="text-lg text-black/60">Issue number <span id="issue-id" class="text-gray-600/85
             font-bold">${element.id}</span> by <span id="author-name" class="text-gray-600/85
             font-bold">${element.author}</span></h2>

          <h2 class="text-lg text-black/60">Date : <span>${element.createdAt.split("T")[0]}</span></h2>
        </div>
        `

    // console.log(card);


    if(id === "all"){
        cardContainer.append(card);

        setCurrentCardTopBorder(element.status, element.id);

        setCurrentCardStatus(element.status, element.id);

        labelsLoader(element.labels, element.id);

        setPriorityStyle(element.priority, element.id);
    }
    else if(element.status === id){
        cardContainer.append(card);

        setCurrentCardTopBorder(element.status, element.id);

        setCurrentCardStatus(element.status, element.id);

        labelsLoader(element.labels, element.id);

        setPriorityStyle(element.priority, element.id);
    }
    else if(element.status === id){
        cardContainer.append(card);

        setCurrentCardTopBorder(element.status, element.id);

        setCurrentCardStatus(element.status, element.id);

        labelsLoader(element.labels, element.id);

        setPriorityStyle(element.priority, element.id);
    }

    card.addEventListener("click", () =>{
        showIssueDetails(element.id);
    })
            
    })

    
    
}

currentTabAllCardLoader("all");




// Original Code Below - It is replaced - but if any problems then i can recover from this - now testing phase


// currentTabAllCardLoaderOld = async(id) =>{
//     if(id === "all"){
//         const url = "https://phi-lab-server.vercel.app/api/v1/lab/issues";

//         const allData = await fetch(url).then(res => res.json()).then(data => (data.data));

//         // console.log(allData);

//         const cardContainer = document.getElementById("card-container");

//         cardContainer.innerHTML = "";

//         allData.forEach(element =>{
//             const card = document.createElement("div");

//             card.classList.add("space-y-5", "p-5",  "bg-sky-200", "h-full");

//             card.innerHTML = 
//             `
//             <div class="flex justify-between items-center">
//                 <img class="w-7" src="./assets/Open-Status.png" alt="">
//                 <h3 class="text-red-600 bg-red-200 px-5 py-1 rounded-xl">${element.priority.toUpperCase()}</h3>
//             </div>

//             <div class="space-y-2">
//                 <h2 class="text-xl font-bold">${element.title}</h2>
//                 <p>${element.description}</p>
//             </div>

//             <div id="all-labels-${element.id}" class="flex flex-wrap items-center gap-3">
               
//             </div>
//             `

//         // console.log(card);

//         cardContainer.append(card);
            
//         })

//         allData.forEach(element =>{
//             labelsLoader(element.labels, element.id);
//         })
        
//     }
//     else if(id === "open"){
//         const url = "https://phi-lab-server.vercel.app/api/v1/lab/issues";

//         const allData = await fetch(url).then(res => res.json()).then(data => (data.data));

//         // console.log(allData);

//         const cardContainer = document.getElementById("card-container");

//         cardContainer.innerHTML = "";

//         allData.forEach(element =>{
//             const card = document.createElement("div");

//             card.classList.add("space-y-5", "p-5",  "bg-sky-200", "h-full");

//             card.innerHTML = 
//             `
//             <div class="flex justify-between items-center">
//                 <img class="w-7" src="./assets/Open-Status.png" alt="">
//                 <h3 class="text-red-600 bg-red-200 px-5 py-1 rounded-xl">${element.priority.toUpperCase()}</h3>
//             </div>

//             <div class="space-y-2">
//                 <h2 class="text-xl font-bold">${element.title}</h2>
//                 <p>${element.description}</p>
//             </div>

//             <div id="all-labels-${element.id}" class="flex flex-wrap items-center gap-3">
               
//             </div>
//             `

//         // console.log(card);

//         if(element.status === "open"){
//             cardContainer.append(card);

//             labelsLoader(element.labels, element.id);
//         }
            
//         })

//         // allData.forEach(element =>{
//         //     labelsLoader(element.labels, element.id);
//         // })
//     }
//     else if(id === "closed"){
//         const url = "https://phi-lab-server.vercel.app/api/v1/lab/issues";

//         const allData = await fetch(url).then(res => res.json()).then(data => (data.data));


//          // console.log(allData);

//         const cardContainer = document.getElementById("card-container");

//         cardContainer.innerHTML = "";

//         allData.forEach(element =>{
//             const card = document.createElement("div");

//             card.classList.add("space-y-5", "p-5",  "bg-sky-200", "h-full");

//             card.innerHTML = 
//             `
//             <div class="flex justify-between items-center">
//                 <img class="w-7" src="./assets/Open-Status.png" alt="">
//                 <h3 class="text-red-600 bg-red-200 px-5 py-1 rounded-xl">${element.priority.toUpperCase()}</h3>
//             </div>

//             <div class="space-y-2">
//                 <h2 class="text-xl font-bold">${element.title}</h2>
//                 <p>${element.description}</p>
//             </div>

//             <div id="all-labels-${element.id}" class="flex flex-wrap items-center gap-3">
               
//             </div>
//             `

//         // console.log(card);

//         if(element.status === "closed"){
//            cardContainer.append(card);

//            labelsLoader(element.labels, element.id);
//         }

//         // if(element.status === "open"){
//         //     cardContainer.append(card);

//         //     labelsLoader(element.labels, element.id);
//         // }

//         // cardContainer.append(card);
            
//         })
//     }
    
    


    
// }

// currentTabAllCardLoader("all");




// All tab button click action
document.getElementById("all-tab").addEventListener("click", () => {

    tabButtonActiver("all-tab");

    currentTabAllCardLoader("all");

    currentTabTotalNumberLoader("all");


})



document.getElementById("open-tab").addEventListener("click", () => {
    tabButtonActiver("open-tab");

    currentTabAllCardLoader("open");

    currentTabTotalNumberLoader("open");
})

document.getElementById("closed-tab").addEventListener("click", () => {
    tabButtonActiver("closed-tab");

    currentTabAllCardLoader("closed");

    currentTabTotalNumberLoader("closed");
})



