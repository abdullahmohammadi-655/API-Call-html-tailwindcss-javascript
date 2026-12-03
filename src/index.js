

const tbodyEl = document.getElementById('tbody');

const API_URL = import.meta.env.VITE_URL;
fetch(`${API_URL}/posts`)
.then((response) => {
        return response.json();
})
.then((posts) => {
      showPosts(posts);
})
.catch((error) => {
    console.log(error)
})


function showPosts(posts){
        posts.forEach(post => {
               const tr = document.createElement("tr");
               tr.innerHTML = `
                        <td>${post.userId}</td>
                        <td>${post.id}</td>
                        <td>${post.title}</td>
               `

               tbodyEl.append(tr);
        });
}