function initMap() {
    var mapDiv = document.getElementById('map2');

    var location = {lat: 40.4272779, lng: -3.721163};

    var map = new google.maps.Map(mapDiv, {
      center: location,
      zoom: 16
    });

    var marker = new google.maps.Marker({
        position: location,
        map: map,
        title: 'MadSESE @ Sede Argüelles URJC'
    });

}
