// CREATE a new post
const postData = {
  title: 'JavaScript Posts',
  
  userId: 1,
};

fetch('https://jsonplaceholder.typicode.com/posts', {
  method: 'POST',
  body: JSON.stringify(postData),
  headers: {
    'Content-type': 'application/json; charset=UTF-8',
  },
})
  .then((res) => res.json())
  .then((response) => {
    console.log("Created post:", response);
  });

// READ multiple posts
fetch('https://jsonplaceholder.typicode.com/posts?_limit=6')
  .then((res) => res.json())
  .then((posts) => {
    const container = document.getElementById("posts");
    container.innerHTML = "";

    posts.forEach((post) => {
      const card = document.createElement("div");
      card.classList.add("card");

      const imagePath = "img/news.jpg";
      card.innerHTML = `
      <div> <img src="${imagePath}" alt="Post image" class="card-img"/> <div/>
      <a href="post.html?id=${post.id}" class="post-link">${post.title}</a> <br/> <br/> 
        <button class="delete-btn">Delete</button>
      `;

      // Delete button
      card.querySelector(".delete-btn").addEventListener("click", () => {
        fetch(`https://jsonplaceholder.typicode.com/posts/${post.id}`, {
          method: "DELETE",
        })
          .then(() => {
            // Remove the card from the DOM
            container.removeChild(card);
            console.log(`Post ${post.id} deleted`);
          })
          .catch((error) => console.error("Error deleting post:", error));
      });

      container.appendChild(card);
    });
  });