
   
ymaps.ready(function () {
                window.contactMap = new ymaps.Map('map', {
                        center: [57.455286, 41.494297],
                        zoom: 14,
                        behaviors:[]
                    }, {
                        searchControlProvider: 'yandex#search'
                    }),

                        myPlacemark1 = new ymaps.Placemark([57.455286, 41.494297], {
                        balloonContent: '<p>г.Ивановская область,</p><h1>улица Пионерская улица, 16</h1>'
                        }, {
                            // Опции.
                            // Необходимо указать данный тип макета.
                            iconLayout: 'default#image',
                            // Своё изображение иконки метки.
                            iconImageHref: 'https://tricompany.ru/wp-content/themes/clear//img/text/contact.svg',
                            // Размеры метки.
                            iconImageSize: [66, 84],
                            // Смещение левого верхнего угла иконки относительно
                            // её "ножки" (точки привязки).
                            iconImageOffset: [-33, -42]
                        });
                        window.contactMap.geoObjects.add(myPlacemark1);
                            
                
                     
                                window.contactMap.behaviors.enable('scrollZoom');
                                window.contactMap.behaviors.enable('multiTouch');
                                window.contactMap.behaviors.enable('drag');
                });










