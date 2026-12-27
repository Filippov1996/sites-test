const slider_gallery_cont = document.querySelectorAll('.js-slider-gallery-desctop');
const  slider_gallery_desctop = new Swiper(".js-slider-gallery-desctop", {
  effect: "coverflow",
  grabCursor: true,
  centeredSlides: true,
  loop:false,
  slidesPerView: "auto",
  coverflowEffect: {
    initialSlide: 2, 
    rotate: 0,
    stretch: 0,
    depth: 150,
    modifier: 2.5,
    slideShadows: true,
  },
  pagination: {
          el: '.gallery__desctop .swiper-pagination',
          clickable: true,
        },
  navigation: {
          nextEl: '.gallery__desctop .js-gallery-btn-next',
          prevEl: '.gallery__desctop .js-gallery-btn-prev',
   }
});
if(slider_gallery_cont.length){
    slider_gallery_desctop.slideTo(3, 0);
}
	
var slider_gallery_mobile = new Swiper('.js-slider-gallery-mobile', {
        loop:true,
         pagination: {
          el: '.gallery__mobile .swiper-pagination',
          clickable: true,
        },
        navigation: {
          nextEl: '.gallery__mobile .js-gallery-btn-next',
          prevEl: '.gallery__mobile .js-gallery-btn-prev',
        },
      });

















var category = new Swiper(".js-best-pic-slider", {
      slidesPerView: "auto",
      breakpoints: {
			  0: {
				// When the window width is 600 or more
					 spaceBetween:32,
				},	
                
			   1024:{
				    spaceBetween: 25,
			   }
      }
    });	
	
	var painter = new Swiper(".js-painter-slider", {
      slidesPerView: "auto",
      pagination: {
          el: '.painter .swiper-pagination',
          clickable: true,
        },
      breakpoints: {
			  0: {
				// When the window width is 600 or more
					 spaceBetween:52,
				},	
                
			   1024:{
				    spaceBetween:55,
			   }
      }
    });








/*burger menu*/
const burger_btn = document.querySelectorAll(".js-burger")[0];
const mobile_menu = document.querySelectorAll(".js-mobile-menu")[0];

burger_btn.addEventListener('click',()=>{
 mobile_menu.classList.toggle('show-menu');
 burger_btn.classList.toggle('on-menu')
})




/*end burger menu*/



/* sidebar */
const elem_desctop_parent = document.querySelectorAll('.js-sidebar-desctop .js-elem-parent')



elem_desctop_parent.forEach((item,index)=>{
    item.addEventListener('click',(e)=>{
        e.preventDefault();
       item.firstElementChild.lastElementChild.classList.toggle("move");
        item.lastElementChild.classList.toggle("show-sidebar");
        console.log(item.firstElementChild.lastElementChild);
    });
})







/* end sidebar */




