jQuery(function ($) {

    // $(document).ready(function(){
    $(".words").click(function () {
        var parent = $(this).parents('.photo-text');
        var covering = $(parent).find('.covering');
        $(covering).toggleClass('hide');
    })
})
