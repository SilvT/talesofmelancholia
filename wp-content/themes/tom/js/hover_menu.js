jQuery(function ($) {
  $('.cover-project img').hide();

  $('.projects li').on('mouseover', function () {
    var indx = $(this).index(); //sabemos que elemento es
    $('.cover-project img').hide(); //escondemos todas las imagenes
    $('.cover-project img:eq(' + indx + ')').show();
    //mostramos la imagen que toque

  });
})