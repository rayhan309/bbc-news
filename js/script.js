const categoryLoade =  () => {
    // categories
  fetch ("https://news-api-fs.vercel.app/api/categories")
  .then(res => res.json())
  .then(data => {
    categoryDisply(data.categories)
    data.categories.forEach(element => {
        if (element.id === "main") {
            document.getElementById(`btn-${element.id}`).classList.add("active")
        }
    });
})
};
// disply main news
  const url = `https://news-api-fs.vercel.app/api/categories/main`
    fetch(url)
    .then(res => res.json())
    .then(d => {
    console.log(d.articles)
    displyShowNews(d.articles)
});
// btn & news
const activea = (id) => {
    //  categories news
    // const url = `https://news-api-fs.vercel.app/api/categories/${id}`
    // fetch(url)
    // .then(res => res.json())
    // .then(d => {
    //     // console.log(d.articles)
    //     displyShowNews(d.articles)
    // })
    // active btn styles
     const btns = document.querySelectorAll(".btns")
     btns.forEach(btn => {
        btn.classList.remove("active")
     });
     document.getElementById(`btn-${id}`).classList.add("active");
}
// {
//     "id": "c93x4l35yk2o",
//     "title": "কিশোরগঞ্জে বিএনপি নেতার আওয়ামী লীগে যোগদান, কী বলছেন তিনি",
//     "link": "https://www.bbc.com/bengali/articles/c93x4l35yk2o",
//     "description": "জুলাই গণ-অভ্যুত্থানে ক্ষমতাচ্যুত আওয়ামী লীগের রাজনৈতিক কার্যক্রম এখন নিষিদ্ধ রয়েছে। দলটি আগের যে কোনো সময়ের চেয়ে বেশি সংকটে রয়েছে। এমন প্রেক্ষাপটে বিএনপি নেতার আওয়ামী লীগে যোগদান নিয়ে নানা আলোচনা চলছে।",
//     "time": "৪ ঘন্টা আগে",
//     "image": {
//         "alt": "কিশোরগঞ্জ বিএনপির সাবেক নেতা অ্যাডভোকেট ফয়জুল করিম মুবিন",
//         "srcset": [
//             {
//                 "resolution": "base",
//                 "url": "https://ichef.bbci.co.uk/ace/ws/240/cpsprodpb/4def/live/ef0afae0-b028-11f0-a375-75de819286d1.jpg.webp"
//             },
//             {
//                 "resolution": "85w",
//                 "url": "https://ichef.bbci.co.uk/ace/ws/85/cpsprodpb/4def/live/ef0afae0-b028-11f0-a375-75de819286d1.jpg.webp"
//             },
//             {
//                 "resolution": "120w",
//                 "url": "https://ichef.bbci.co.uk/ace/ws/120/cpsprodpb/4def/live/ef0afae0-b028-11f0-a375-75de819286d1.jpg.webp"
//             },
//             {
//                 "resolution": "170w",
//                 "url": "https://ichef.bbci.co.uk/ace/ws/170/cpsprodpb/4def/live/ef0afae0-b028-11f0-a375-75de819286d1.jpg.webp"
//             },
//             {
//                 "resolution": "232w",
//                 "url": "https://ichef.bbci.co.uk/ace/ws/232/cpsprodpb/4def/live/ef0afae0-b028-11f0-a375-75de819286d1.jpg.webp"
//             },
//             {
//                 "resolution": "325w",
//                 "url": "https://ichef.bbci.co.uk/ace/ws/325/cpsprodpb/4def/live/ef0afae0-b028-11f0-a375-75de819286d1.jpg.webp"
//             },
//             {
//                 "resolution": "450w",
//                 "url": "https://ichef.bbci.co.uk/ace/ws/450/cpsprodpb/4def/live/ef0afae0-b028-11f0-a375-75de819286d1.jpg.webp"
//             },
//             {
//                 "resolution": "660w",
//                 "url": "https://ichef.bbci.co.uk/ace/ws/660/cpsprodpb/4def/live/ef0afae0-b028-11f0-a375-75de819286d1.jpg.webp"
//             },
//             {
//                 "resolution": "800w",
//                 "url": "https://ichef.bbci.co.uk/ace/ws/800/cpsprodpb/4def/live/ef0afae0-b028-11f0-a375-75de819286d1.jpg.webp"
//             }
//         ]
//     },
//     "scrapedAt": "2025-10-23T21:19:45.613Z"
// }
// disply show news
const displyShowNews = newses => {
    const container = document.getElementById("card-container")
    container.innerHTML = ""
    newses.forEach(news => {
    const div = document.createElement("div");
    div.innerHTML = `
    <div class="bg-slate-200 rounded-xl shadow-xl p-3 space-y-2 h-full">
        <img class="rounded-t-xl w-full h-44" src="${news.image.srcset[0].url}" alt="">
        <h2 class="text-xl font-semibold">${news.title}</h2>
        <p class="font-normal text-gray-700">${news.description ? news.description : 'কিছুই খুজে পাওয়া যায়নি'}</p>
    </div>
    `
    container.appendChild(div)
})
}
// categories
const categoryDisply = categories => {
    const container = document.getElementById("category-container")
    categories.forEach(category => {
        container.innerHTML += `
        <li onclick="activea('${category.id}')" id="btn-${category.id}" class="font-medium hover:border-b-[3px] py-2 hover:border-red-400 cursor-pointer btns">${category.title}</li>
        `
    });
}
// const mama = () => {
//     console.log("mama")
// }
categoryLoade()