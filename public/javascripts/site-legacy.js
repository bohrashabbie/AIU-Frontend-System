/*
 * Site-wide behaviours of the old site's footer script, for migrated pages.
 * The header (menus, search, mobile navigation) is handled by the React
 * Header component and is intentionally not repeated here.
 */
$(document).ready(function () {
  // Small-screen togglers that expand a hero's link strip.
  $(".block_type__big-hero .toggler").click(function () {
    $(".block_type__big-hero .bottom_links a").toggleClass("on");
  });
  $(".block_type__slider-hero .toggler").click(function () {
    $(".block_type__slider-hero .bottom_links a").toggleClass("on");
  });
  $("#course_hero .toggler").click(function () {
    $("#course_hero .bottom_links a").toggleClass("on");
  });
  $(".block_type__student-life-hero .toggler").click(function () {
    $(".block_type__student-life-hero .element__student_life_nav a").toggleClass("on");
  });
});

// Lazy-loaded images and backgrounds (data-src / data-bg).
var lazyLoadInstance = new LazyLoad({ threshold: 0 });
$(document).ajaxComplete(function () {
  lazyLoadInstance.update();
});

/*
 * Enquiry forms posted to the old CMS backend ("/superform"), which no longer
 * exists. Until the new backend is in place, tell the visitor instead of
 * sending the form into a 404.
 */
document.addEventListener(
  "submit",
  function (event) {
    var form = event.target;
    if (!form || form.getAttribute("action") !== "/superform") return;
    event.preventDefault();
    event.stopImmediatePropagation();
    var note = form.querySelector(".form-offline-note");
    if (!note) {
      note = document.createElement("p");
      note.className = "form-offline-note";
      note.setAttribute("role", "alert");
      note.style.cssText = "margin:16px 0;padding:12px 16px;background:#fff3cd;color:#664d03;border:1px solid #ffe69c;";
      note.textContent =
        "This form is not connected yet. Please contact the university by phone or e-mail in the meantime.";
      form.appendChild(note);
    }
    note.scrollIntoView({ block: "center" });
  },
  true
);
