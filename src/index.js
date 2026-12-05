

const tbodyEl = document.getElementById('tbody');

const API_URL = import.meta.env.VITE_URL;
fetch(`${API_URL}/posts`)
.then((response) => {
        return response.json();
})
.then((posts) => {
      showPosts(posts);
      console.log(posts)
})
.catch((error) => {
    console.log(error)
})


function showPosts(posts){
        let currentPage = 1;
        const pageSize = 10;
        const totalPage = Math.ceil(posts.length / pageSize);
        const startIndex = (currentPage - 1) * pageSize;
        const endIndex = startIndex + pageSize;
        const elements = posts.slice(startIndex, endIndex); 
        elements.forEach(post => {
               const tr = document.createElement("tr");
               tr.innerHTML = `
                        <td>${post.userId}</td>
                        <td>${post.id}</td>
                        <td>${post.title}</td>
               `

               tbodyEl.append(tr);
        });
}