// let products = 
//                ['mobile','laptop','headphone','keyboard','mouse','camera']

// //  let itemTitle =
// //                 ['samsung galaxy ultra','HP pavilion','boat rockers','zebronics','dell','canobn']
                
// //   let itemImage = 
// //                    ["https://i.pinimg.com/control1/1200x/e0/69/36/e06936903e3f4f471a16d1dfb0e37455.jpg"
// //                    ,"https://i.pinimg.com/control1/736x/38/65/94/386594135756b1c8572b20991e9dd963.jpg",
// //                    "https://i.pinimg.com/control1/736x/20/cc/f7/20ccf73437ab5d2e13742ed9bb564bb7.jpg",
// //                    "https://i.pinimg.com/736x/7d/39/39/7d3939a449d49568723455058462e0c3.jpg",
// //                    "https://i.pinimg.com/736x/1b/29/bd/1b29bd48b2b7426e08d173d9e222c01b.jpg",
// //                    "https://i.pinimg.com/1200x/6c/cf/7e/6ccf7e7308a0900f02bb33fac6798b29.jpg"
// //                 ]

            
let employes = [

{
    name: "Shahebaz",
    position: "Web Developer",
    salaray: 30000,
    email: "shahebaz5@gmail.com",
    status: "active",
    image: "./IMAGES/shahebaz.jpg.jpg"
},

{
    name: "Altamsh",
    position: "Web Designer",
    salaray: 40000,
    email: "altamsh0@gmail.com",
    status: "busy",
    image: "./IMAGES/altamsh.jpg.png"
},


{
    name: "Aysha",
    position: "HR",
    salaray: 45000,
    email: "iamaysha5@gmail.com",
    status: "on leave",
    image: "./IMAGES/aysha.jpg.jpg"
},

{
    name: "Annanya",
    position: "Web Management",
    salaray: 35000,
    email: "annanya4@gmail.com",
    status: "available",
    image: "./IMAGES/annanya.jpg.jpg"
},

{
    name: "Yash",
    position: "Machine Learning",
    salaray: 65000,
    email: "yash1@gmail.com",
    status: "active",
    image: "./IMAGES/yash.jpg.jpg"
}

];

let card = document.getElementById("card");

for(let i = 0; i < employes.length; i++)
{
    let badgeColor = "";

    if(employes[i].status == "active")
    {
        badgeColor = "bg-success";
    }
    else if(employes[i].status == "busy")
    {
        badgeColor = "bg-danger";
    }
    else if(employes[i].status == "available")
    {
        badgeColor = "bg-primary";
    }
    else
    {
        badgeColor = "bg-warning text-dark";
    }

    card.innerHTML += `

    <div class="col-md-4 mb-4">

        <div class="card shadow-lg h-100">

            <div class="card-body text-center">

                <img src="${employes[i].image}"
                class="rounded-circle border border-3 border-primary"
                width="150"
                height="150">

                <h3 class="mt-3">${employes[i].name}</h3>

                <h5 class="text-primary">${employes[i].position}</h5>

                <hr>

                <p><b>Salary :</b> ₹${employes[i].salaray}</p>

                <p><b>Email :</b> ${employes[i].email}</p>

                <span class="badge ${badgeColor}">
                    ${employes[i].status}
                </span>

            </div>

        </div>

    </div>

    `;
}


// ---------------------(example 2.) ---------------------------------------------//

let docotors =[
    {
        name1: "Dr.Amit",
        position1: "heart speacialist",
        salary1: 50000,
        hospital: "life care hospital",
        status1: "active",
        image1: "https://i.pinimg.com/736x/50/01/6a/50016a8c9ef67cd3dbf61f9097cbf942.jpg"
    },
    
    {
        name1: "Dr.Arrav Mehta",
        position1: "surgery speacialist",
        salary1: 60000,
        hospital: "lifeline hospital",
        status1: "busy",
        image1:"https://i.pinimg.com/736x/f8/16/b2/f816b275cb9f1e6bc1dca1fbddd8ead4.jpg"
    },

    {
        name1 :" Anjali",
        position1: "nurse",
        salary1:30000,
        hospital: "lifeline hospital",
        status1:"available",
        image1:"https://i.pinimg.com/736x/c4/46/f8/c446f87b3bbd36dd386aebc3e55b7db3.jpg"
    },

    {
        name1 :" kabir ",
        position1: "pharmasist ",
        salary1: 25000,
        hospital: "life care hospital",
        status1: "on leave",
        image1:"https://i.pinimg.com/1200x/58/37/74/58377478453445393c0a00f2fb38a1d8.jpg"
    },
]

let card1 = document.getElementById("card1");

for(let i = 0; i < docotors.length; i++)
{
    let badgeColor = "";

    if(docotors[i].status1 == "active")
    {
        badgeColor = "bg-success";
    }
    else if(docotors[i].status1 == "busy")
    {
        badgeColor = "bg-danger";
    }
    else if(docotors[i].status1 == "available")
    {
        badgeColor = "bg-primary";
    }
    else
    {
        badgeColor = "bg-warning text-dark";
    }

    card1.innerHTML += `

    <div class="col-md-6 mb-4">

        <div class="card shadow-lg h-100">

            <div class="card-body text-center">

                <img src="${docotors[i].image1}"
                class="rounded-circle border border-3 border-primary"
                width="150"
                height="150">

                <h3 class="mt-3">${docotors[i].name1}</h3>

                <h5 class="text-primary">${docotors[i].position1}</h5>

                <hr>
               <p>Salary : ${docotors[i].salary1}</p>

                <p><b>Hospital :</b> ${docotors[i].hospital}</p>

                <span class="badge ${badgeColor}">
                    ${docotors[i].status1}
                </span>

            </div>

        </div>

    </div>

    `;
}


//------------------------( example 3.)------------------------------------//

let cricketers = [

    {
        name2: "Gautam Gambhir",
        position2: "Coach",
        salary2: 50000,
        team: "Kolkata Knight Riders",
        status2: "active",
        image2: "https://i.pinimg.com/736x/54/17/2b/54172b4623c82964709a55aa40b4b4e1.jpg"
    },

    {
        name2: "Finn Allen",
        position2: "Batsman",
        salary2: 200000,
        team: "Kolkata Knight Riders",
        status2: "on leave",
        image2: "https://i.pinimg.com/736x/08/5d/0b/085d0bc6c47abc1c43ab2ff119b29a5c.jpg"
    },

    {
        name2: "Cameron Green",
        position2: "All Rounder",
        salary2: 25000000,
        team: "Kolkata Knight Riders",
        status2: "busy",
        image2: "https://img1.hscicdn.com/image/upload/f_auto,t_ds_wide_w_800,q_50/lsci/db/PICTURES/CMS/415300/415396.6.jpg"
    },

    {
        name2: "Varun Chakravarthy",
        position2: "Bowler",
        salary2: 18000000,
        team: "Kolkata Knight Riders",
        status2: "available",
        image2: "https://images.ntvtelugu.com/wp-content/uploads/2026/04/Varun-Chakravarthy_V_jpg--442x260-4g.webp?sw=412&dsz=442x260&iw=372&p=false&r=2.625"
    }

];

let card2 = document.getElementById("card2");

for(let i = 0; i < cricketers.length; i++)
{
    let badgecolor = "";

    if(cricketers[i].status2 == "active")
    {
        badgecolor = "bg-success";
    }
    else if(cricketers[i].status2 == "busy")
    {
        badgecolor = "bg-danger";
    }
    else if(cricketers[i].status2 == "available")
    {
        badgecolor = "bg-primary";
    }
    else
    {
        badgecolor = "bg-warning text-dark";
    }

    card2.innerHTML += `

    <div class="col-md-6 mb-4">

        <div class="card shadow-lg h-100">

            <div class="card-body text-center">

                <img src="${cricketers[i].image2}"
                class="rounded-circle border border-3 border-primary"
                width="150"
                height="150">

                <h3 class="mt-3">${cricketers[i].name2}</h3>

                <h5 class="text-primary">${cricketers[i].position2}</h5>

                <hr>

                <p><b>Salary :</b> ${cricketers[i].salary2}</p>

                <p><b>Team :</b> ${cricketers[i].team}</p>

                <span class="badge ${badgecolor}">
                    ${cricketers[i].status2}
                </span>

            </div>

        </div>

    </div>

    `;
}


//-----------------------------(example 4.)---------------------------------------//

let actors = [

    {
        name3: "Shah Rukh Khan",
        position3: "Bollywood Actor",
        networth3: 7800,
        industry: "Bollywood",
        status3: "active",
        image3: "https://i.pinimg.com/1200x/a5/f4/76/a5f476cf41894aa010821c0b0f9e7d5e.jpg"
    },

    {
        name3: "Salman Khan",
        position3: "Bollywood Actor",
        networth3: 2900,
        industry: "Bollywood",
        status3: "busy",
        image3: "https://i.pinimg.com/736x/d8/5f/bd/d85fbdeeb2d4ba46c86541bc0b6a9add.jpg"
    },

    {
        name3: "Emraan Hashmi",
        position3: "Bollywood Actor",
        networth3: 120,
        industry: "Bollywood",
        status3: "available",
        image3: "https://i.pinimg.com/736x/1c/33/ef/1c33ef99132ee6399b9820e776f172d5.jpg"
    },

    {
        name3: "Shahid Kapoor",
        position3: "Bollywood Actor",
        networth3: 300,
        industry: "Bollywood",
        status3: "on leave",
        image3: "https://i.pinimg.com/1200x/a1/f5/a7/a1f5a7e4f7856e33d42a0db803be3757.jpg"
    },

    {
        name3: "Prabhas",
        position3: "South Indian Actor",
        networth3: 2500,
        industry: "Tollywood",
        status3: "active",
        image3: "https://i.pinimg.com/736x/b2/ec/6e/b2ec6e5036f917c6b99934bc411b2a71.jpg"
    }

];

let card3 = document.getElementById("card3");

for(let i = 0; i < actors.length; i++)
{
    let badgeColor = "";

    if(actors[i].status3 == "active")
    {
        badgeColor = "bg-success";
    }
    else if(actors[i].status3 == "busy")
    {
        badgeColor = "bg-danger";
    }
    else if(actors[i].status3 == "available")
    {
        badgeColor = "bg-primary";
    }
    else
    {
        badgeColor = "bg-warning text-dark";
    }

    card3.innerHTML += `

    <div class="col-md-6 mb-4">

        <div class="card shadow-lg h-100">

            <div class="card-body text-center">

                <img src="${actors[i].image3}"
                class="rounded-circle border border-3 border-primary"
                width="150"
                height="150">

                <h3 class="mt-3">${actors[i].name3}</h3>

                <h5 class="text-primary">${actors[i].position3}</h5>

                <hr>

                <p><b>Net Worth :</b> ${actors[i].networth3} Crore</p>

                <p><b>Industry :</b> ${actors[i].industry}</p>

                <span class="badge ${badgeColor}">
                    ${actors[i].status3}
                </span>

            </div>

        </div>

    </div>

    `;
}

//------------------------------( example 5.)---------------------------------------//

let businesses = [

    {
        name4: "Patel Jewellers",
        position4: "Jewellery Business",
        income4: 5000,
        location: "Udgir",
        status4: "Open",
        image4: "https://i.pinimg.com/736x/58/bf/ee/58bfeee0c5310aa78d7122e6b855a597.jpg"
    },

    {
        name4: "Mahesh Farming",
        position4: "Farming Business",
        income4: 2500,
        location: "Nilanga",
        status4: "Available",
        image4: "https://i.pinimg.com/736x/a0/af/c3/a0afc3a21c9c8d9a8e7c1791a98af7b8.jpg"
    },

    {
        name4: "Khan Real Estate",
        position4: "Real Estate Business",
        income4: 8000,
        location: "Dubai",
        status4: "Closed",
        image4: "https://i.pinimg.com/736x/4b/03/6d/4b036dd9d4f2e572ba0f14e1991730f7.jpg"
    },

    {
        name4: "Golden Bakery",
        position4: "Bakery Business",
        income4: 1200,
        location: "Pune",
        status4: "Open",
        image4: "https://i.pinimg.com/1200x/b5/26/34/b52634d8e4147bcb77a8c66bf16d1191.jpg"
    },

    {
        name4: "Fresh Basket Supermarket",
        position4: "Supermarket",
        income4: 15000,
        location: "Mumbai",
        status4: "Available",
        image4: "https://i.pinimg.com/736x/21/e3/b2/21e3b2b8073983a74fc4f4be38357078.jpg"
    }

];

let card4 = document.getElementById("card4");

for (let i = 0; i < businesses.length; i++) {

    let badgeColor = "";

    if (businesses[i].status4 == "Open") {
        badgeColor = "bg-success";
    }
    else if (businesses[i].status4 == "Closed") {
        badgeColor = "bg-danger";
    }
    else if (businesses[i].status4 == "Available") {
        badgeColor = "bg-primary";
    }
    else {
        badgeColor = "bg-secondary";
    }

    card4.innerHTML += `
    <div class="col-md-6 mb-4">

        <div class="card shadow-lg h-100">

            <div class="card-body text-center">

                <img src="${businesses[i].image4}"
                class="rounded-circle border border-3 border-warning"
                width="150"
                height="150">

                <h3 class="mt-3">${businesses[i].name4}</h3>

                <h5 class="text-warning">${businesses[i].position4}</h5>

                <hr>

                <p><b>Income :</b> ₹${businesses[i].income4}</p>

                <p><b>Location :</b> ${businesses[i].location}</p>

                <span class="badge ${badgeColor}">
                    ${businesses[i].status4}
                </span>

            </div>

        </div>

    </div>
    `;
}