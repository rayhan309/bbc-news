const categoryLoade =  () => {
    // categories
  fetch ("https://news-api-fs.vercel.app/api/categories")
  .then(res => res.json())
  .then(data => {
    categoryDisply(data.categories)
    data.categories.forEach(element => {
        console.log(element.id)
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
    // (d.articles.categoryId)
    displyShowNews(d.articles)
});

// btn & news
const activea = id => {
     const btns = document.querySelectorAll(".btns")
     btns.forEach(btn => {
        btn.classList.remove("active")
     });
     document.getElementById(`btn-${id}`).classList.add("active");
    //  news carecter
    const url = `https://news-api-fs.vercel.app/api/categories/${id}`
     fetch(url)
     .then(res => res.json())
     .then(data => {
        console.log(data)
     })
}

// disply show news
const displyShowNews = newses => {
    const container = document.getElementById("card-container")
    container.innerHTML = ""
    newses.forEach(news => {
    const div = document.createElement("div");
    div.innerHTML = `
    <div class="bg-white hover:bg-gray-100 rounded-xl shadow-xl p-3 space-y-2 h-full">
        <img class="rounded-t-xl w-full h-44 object-cover" src="${news.image.srcset[0].url}" alt="">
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

categoryLoade()