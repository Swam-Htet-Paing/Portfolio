$(document).ready(function () {
  let active_dot = 1;

  function UpdateDots() {
    $(`#dot${active_dot}`).css("background-color", "#808080");
    active_dot = $($(".card").first()).attr("id");
    active_dot = parseInt(active_dot);
    $(`#dot${active_dot}`).css("background-color", "#131313");
  };

  $(".left").on("click", function () {
    let card1 = $(".card").eq(0);
    let card2 = $('.card').eq(1);
    let card3 = $(".card").eq(2);
    card1.insertAfter(card3);
    card2.insertAfter(card1);
    UpdateDots();
  });
  $(".right").on("click", function () {
    let card1 = $(".card").eq(0);
    let card2 = $('.card').eq(1);
    let card3 = $(".card").eq(2);
    card3.insertBefore(card1);
    card2.insertBefore(card3);
    UpdateDots();
  });

  UpdateDots();
});