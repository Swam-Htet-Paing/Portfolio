$(document).ready(function() {
  $("#hamburger").click(function() {
    $(this).toggleClass("active");      // toggle hamburger ↔ cross
    $(".gnav").slideToggle(300);        // open/close menu with slide
  });
});
