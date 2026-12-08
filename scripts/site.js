// Theme toggle, hamburger menu, and modals (jQuery)

// Theme: follow the system setting until the visitor picks one
function currentTheme() {
    var saved = document.documentElement.getAttribute("data-theme");
    if (saved) {
        return saved;
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function updateThemeButton() {
    var next = currentTheme() === "dark" ? "light" : "dark";
    $("#theme-toggle").text(next === "light" ? "Light" : "Dark").attr("aria-label", "Switch to " + next + " mode");
}

$("#theme-toggle").on("click", function () {
    var next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
        localStorage.setItem("theme", next);
    } catch (error) {
        // Storage can be blocked. The theme still changes for this visit.
    }
    updateThemeButton();
});

// Hamburger menu: narrow screens show the menu on demand, wide screens always show it
function setMenu(open) {
    $("#site-nav").toggleClass("hidden", !open);
    $("#hamburger-button").toggleClass("hidden", open);
    $("#close-menu-button").toggleClass("hidden", !open);
}

function fitMenuToWidth() {
    if (window.matchMedia("(max-width: 899px)").matches) {
        setMenu(false);
    } else {
        $("#site-nav").removeClass("hidden");
        $("#close-menu-button").addClass("hidden");
    }
}

$("#hamburger-button").on("click", function () {
    setMenu(true);
});

$("#close-menu-button").on("click", function () {
    setMenu(false);
});

$(document).ready(function () {
    updateThemeButton();
    fitMenuToWidth();
});

$(window).on("resize", fitMenuToWidth);

// Modals: a View Details button opens the dialog named in its data-modal attribute
$(".view-details-button").on("click", function () {
    var dialog = document.getElementById($(this).data("modal"));
    if (dialog) {
        dialog.showModal();
    }
});

$(".close-button").on("click", function () {
    $(this).closest("dialog").get(0).close();
});

// Clicking the tinted area outside the text closes the dialog
$("dialog").on("click", function (event) {
    if (event.target === this) {
        this.close();
    }
});
