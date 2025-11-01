var siteName = document.getElementById("siteName");
var siteUrl = document.getElementById("siteUrl");
var addBtn = document.getElementById("addBtn");
var tableData = document.getElementById("tableData");
var nameRgex = /^[A-Za-z]{3,}$/;
var urlRgex = /^http:\/\/.+$/;
var bookmarks;

if (JSON.parse(localStorage.getItem("bookmarks"))) {
    bookmarks = JSON.parse(localStorage.getItem("bookmarks"))
} else {
    bookmarks = []
}

function showToast(msg = "This is a toast", bg = "red") {
    Toastify({
        text: msg,
        duration: 3000,
        close: true,
        gravity: "top",
        position: "right",
        style: {
            background: bg,
        },
        onClick: function () { }
    }).showToast();
}

function validateSite() {
    var name = siteName.value.trim();
    var url = siteUrl.value.trim();
    if (!name && !url) {
        showToast("Both site name must not be empty!");
        return false;
    }
    if (!name && url) {
        showToast("site name must not be empty!");
        return false;
    }
    if (name && !url) {
        showToast("URL name must not be empty!");
        return false;
    }
    if (!nameRgex.test(name)) {
        showToast("site name must be at least 3 char");
        return false;
    }
    if (!urlRgex.test(url)) {
        showToast("URL name must be at start http://");
        return false;
    }
    return true;
}

function displayBookmarks() {
    cartona = '';
    for (var i = 0; i < bookmarks.length; i++) {
        cartona += `
        <tr>
                        <td>${i + 1}</td>
                        <td>${bookmarks[i].siteName}</td>
                        <td>
                            <a href="${bookmarks[i].siteUrl}" target="_blank"><button
                                    class="btn btn-warning ">visit</button></a>
                        </td>
                        <td><button class="btn btn-danger" onclick="deleteBookmark(${i})" >delete</button></td>
                    </tr>
        `;
    }
    tableData.innerHTML = cartona;
}

function clearInputs() {
    siteName.value = "";
    siteName.classList.remove("is-valid");

    siteUrl.value = "";
    siteUrl.classList.remove("is-valid");

}

function isBookmarkExist(bookmark) {
    for (let i = 0; i < bookmarks.length; i++) {
        if (bookmark.siteName === bookmarks[i].siteName) {
            showToast("book mark already exist");
            return true;
        }
    }
    return false;
}

function deleteBookmark(indx) {
    bookmarks.splice(indx, 1);
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks))
    displayBookmarks();
}

siteName.addEventListener("input", function () {
    var name = siteName.value.trim();
    if (nameRgex.test(name)) {
        siteName.classList.add("is-valid");
        siteName.classList.remove("is-invalid");
    } else if (name === "") {
        siteName.classList.remove("is-valid");
        siteName.classList.remove("is-invalid");
    }
    else {
        siteName.classList.add("is-invalid")
        siteName.classList.remove("is-valid")
    }
})

siteUrl.addEventListener("input", function () {
    var url = siteUrl.value.trim();
    if (urlRgex.test(url)) {
        siteUrl.classList.add("is-valid");
        siteUrl.classList.remove("is-invalid");
    } else if (url === "") {
        siteUrl.classList.remove("is-valid");
        siteUrl.classList.remove("is-invalid");
    }
    else {
        siteUrl.classList.add("is-invalid")
        siteUrl.classList.remove("is-valid")
    }
})

addBtn.addEventListener("click", function (e) {
    e.preventDefault();
    if (validateSite()) {
        var bookmark = {
            siteName: siteName.value.trim(),
            siteUrl: siteUrl.value.trim()
        };

        for (let i = 0; i < bookmarks.length; i++) {
            if (bookmark.siteName === bookmarks[i].siteName) {
                showToast("book mark already exist");
                return;
            }
        }
        if (isBookmarkExist(bookmark)) {
            return;
        }
        bookmarks.push(bookmark);
        localStorage.setItem("bookmarks", JSON.stringify(bookmarks))
        clearInputs();
        showToast("Bookmark add successfully", "linear-gradient(to right, #00b09b, #96c93d)");
        displayBookmarks();
    }
});
displayBookmarks();
