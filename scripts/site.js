// Hamburger menu and modals (jQuery)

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

$(document).ready(fitMenuToWidth);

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
