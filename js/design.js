$(function(){
	
	//gnb
	setLayout();
	
	//모바일메뉴
	
	$('.mobile_menu>ul>li>a').toggle(function(){
		$(this).siblings(".submenu").slideDown("fast");
	},function(){
		$(this).siblings(".submenu").slideUp("fast");
	});
	
	
	//모바일메뉴 현재메뉴 오픈
	open_cur_m_menu();
	
	//모바일메뉴 출력
	$("a.open_m_menu").click(function(){
		$(".mobile_menu").animate({left:"0px"},300,"easeOutQuart");
		return false;
	});
	$("a.close_m_menu").click(function(){
		$(".mobile_menu").animate({left:"-250px"},300,"easeOutQuart");
		return false;
	});
	
	//input file 디자인
	$("input[type=file]").filestyle({ 
     image: "/img/jquery/btn_inputfile.gif",
     imageheight : 34,
     imagewidth : 80,
     width : 215
	});

});

// //all_menu출력
function setLayout(){		
		$('#header').hover(function(){
			$(this).stop();
			$(this).animate({height:310},'fast',"easeOutQuart");
			$(".submenu", this).stop();
			$(".submenu", this).animate({height:310},'fast',"easeOutQuart");

		},function(){
			$(this).stop();
			$(this).animate({height:110},'fast',"easeOutQuart");
			$(".submenu", this).stop();
			$(".submenu", this).animate({height:1},'fast',"easeOutQuart");
		});
}

//모바일메뉴 현재메뉴 오픈
function open_cur_m_menu(){
	var cur_m_menu = $('.mobile_menu>ul>li>a');
	var len_m_menu = cur_m_menu.length;
	for(var i=0; i<len_m_menu; i++){
		if($(cur_m_menu).eq(i).hasClass("selected")){
			$(cur_m_menu).eq(i).siblings(".submenu").show();
		}
	}
}


//input file 디자인
function designInputfile(){
	$("input[type=file]").filestyle({ 
     image: "/img/jquery/btn_inputfile.gif",
     imageheight : 34,
     imagewidth : 80,
     width : 215
	});
}


//quick메뉴 스크롤
/*
$(window).scroll(
	function() {
		var npos = $(window).scrollTop();
		//퀵메뉴
		if(npos>=376) {
				$('#quick_menu').stop();
				$('#quick_menu').animate({top:(npos-376)+"px"},500,"easeOutQuart");
		}else{
				$('#quick_menu').stop();
				$('#quick_menu').animate({top:"24px"},500,"easeOutQuart");
		}
	}
);
*/


//팝업
var win= null;
function NewWindow(mypage,myname,w,h,scroll){
   var winl = (screen.width-w)/2;
   var wint = (screen.height-h)/2;
   var settings ='height='+h+',';
      settings +='width='+w+',';
      settings +='top='+wint+',';
      settings +='left='+winl+',';
      settings +='scrollbars='+scroll+',';
      settings +='resizable=yes';
   win=window.open(mypage,myname,settings);
   if(parseInt(navigator.appVersion) >= 4){win.window.focus();}
}
