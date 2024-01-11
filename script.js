function myFunction(ele) {
    document.getElementById(ele).style.color = "red";
  }

function hide_rows(tag, class_name){
    
    var elems = document.getElementsByTagName(tag), i;
    for (i in elems) {
        if((' ' + elems[i].className + ' ').indexOf(' ' + class_name + ' ')
                > -1) {
            elems[i].style.color = 'green';
            // elems[i].style.visibility = elems[i].style.visibility == 'hidden' ? 'visible' : 'hidden';

        }
    }

    var elems = document.getElementsByTagName(tag == 'ul'?'li':'ul'), i;
    for (i in elems) {
        elems[i].style.display= elems[i].style.display == 'inline'
        // elems[i].style.visibility = 'visible';
        // alert(elems[i])
    }

}

$(document).ready(function(){
    $(".toggler").click(function(e){
        e.preventDefault();
        $('.cat'+$(this).attr('data-prod-cat')).toggle();
    });
});