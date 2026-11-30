
// CREATE A NEW POST

document.getElementById("publishBtn").addEventListener("click", function() {

    let text = document.getElementById("postInput").value;

    if (text.trim() == "") {
        alert("Please write something first!");
        return;
    }

    let post = document.createElement("article");

    post.className = "post-card";
    post.setAttribute("data-type", "university");

    post.innerHTML = `
        <div class="post-top">
            <div class="avatar">ST</div>

            <div class="user-info">
                <h3>Srajan Tyagi</h3>
                <small>Just now</small>
                <small>My University</small>
            </div>
        </div>

        <h3 class="post-title">${escapeHTML(text)}</h3>

        <div class="post-footer">
            <button class="like-btn">♡ <span>0</span></button>
            <button class="comment-btn">💬 <span>0</span></button>
            <button class="share-btn">↗ Share</button>
        </div>
    `;

    document.querySelector(".main-area").insertBefore(
        post,
        document.getElementById("emptyMessage")
    );

    document.getElementById("postInput").value = "";

    alert("Your post has been published!");
});


// SAFELY DISPLAY USER TEXT

function escapeHTML(text) {

    return text.replace(/[&<>"']/g, function(character) {

        let symbols = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return symbols[character];

    });

}


// LIKE AND COMMENT BUTTONS

document.addEventListener("click", function(event) {

    // Like Post
    if (event.target.closest(".like-btn")) {

        let button = event.target.closest(".like-btn");
        let count = button.querySelector("span");

        if (button.classList.contains("liked")) {

            count.innerText = Number(count.innerText) - 1;
            button.classList.remove("liked");

        } else {

            count.innerText = Number(count.innerText) + 1;
            button.classList.add("liked");

        }

    }


    // Comment Post
    if (event.target.closest(".comment-btn")) {

        let comment = prompt("Write your comment:");

        if (comment != null && comment.trim() != "") {

            let button = event.target.closest(".comment-btn");
            let count = button.querySelector("span");

            count.innerText = Number(count.innerText) + 1;

            alert("Comment added!");

        }

    }


    // Share Post
    if (event.target.closest(".share-btn")) {

        alert("Post shared successfully!");

    }

});


// SWITCH BETWEEN FEED TABS

let tabs = document.querySelectorAll(".tab-btn");

tabs.forEach(function(tab) {

    tab.addEventListener("click", function() {

        tabs.forEach(function(item) {
            item.classList.remove("active");
        });

        tab.classList.add("active");

        let selectedTab = tab.getAttribute("data-tab");

        let posts = document.querySelectorAll(".post-card");

        posts.forEach(function(post) {

            if (selectedTab == "all") {
                post.style.display = "block";
            }

            else if (post.getAttribute("data-type") == "university") {
                post.style.display = "block";
            }

            else {
                post.style.display = "none";
            }

        });

        searchPosts();

    });

});


// SEARCH POSTS

function searchPosts() {

    let searchText = document.getElementById("searchInput")
        .value.toLowerCase();

    let selectedTab = document.querySelector(".tab-btn.active")
        .getAttribute("data-tab");

    let posts = document.querySelectorAll(".post-card");

    let found = 0;

    posts.forEach(function(post) {

        let content = post.innerText.toLowerCase();

        let matchesSearch = content.includes(searchText);

        let matchesTab =
            selectedTab == "all" ||
            post.getAttribute("data-type") == "university";

        if (matchesSearch && matchesTab) {

            post.style.display = "block";
            found++;

        } else {

            post.style.display = "none";

        }

    });

    if (found == 0) {
        document.getElementById("emptyMessage").style.display = "block";
    } else {
        document.getElementById("emptyMessage").style.display = "none";
    }

}


// Search while typing
document.getElementById("searchInput").addEventListener("input", searchPosts);


// Search button
document.getElementById("searchBtn").addEventListener("click", searchPosts);


// FOLLOW CONTRIBUTORS

let followButtons = document.querySelectorAll(".follow-btn");

followButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        if (button.innerText == "Follow") {

            button.innerText = "Following";

        } else {

            button.innerText = "Follow";

        }

    });

});


// SIDEBAR ACTIVE LINK

let menuLinks = document.querySelectorAll(".menu-link");

menuLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        menuLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});
