
// Menu Mobile

  document.getElementById('hamburguer-icon').onclick = function () {
    document.getElementById('sliding-header-menu-outer').style.right = '0px';
  }
  document.getElementById('sliding-header-menu-close-button').onclick = function (){
    document.getElementById('sliding-header-menu-outer').style.right = '-320px';
  }


// About us Tab

var aboutUs = {
  "Misión": "Lograr que cada cliente sea reconocido como una autoridad en su sector de actividad. Aportar valor al negocio, potenciar el crecimiento de las operaciones y fomentar y estrechar la relación del cliente con su público objetivo, mediante la creación de contenidos relevantes.",
  "Visión": "Ser reconocida por los clientes y el mercado como una empresa colaboradora, innovadora y creativa, que ofrece siempre los mejores productos y soluciones en comunicación empresarial integrada.",
  "Valores": "<ul><li>Compromiso</li><li>Innovación</li><li>Ética profesional</li><li>Superación de los resultados</li><li>Mejora continua</li></ul>"
};

var unselected_color = "#646872";
var selected_color = "#2A2D34";

var about_tags = document.getElementsByClassName('single-tab');


  for (var a = 0; a < about_tags.length; a++){

    about_tags[a].onclick = function () {

      for(var b = 0; b < about_tags.length; b++ ){
        about_tags[b].style['background-color'] = unselected_color;
        about_tags[b].style['font-weight'] = 'normal';
      }

      this.style['background-color'] = selected_color;
      this.style['font-weight'] = 'bold';

      var selecionado = this.innerHTML;
      document.getElementById('box-text').innerHTML = aboutUs[selecionado];

    };   

  }



// Slider de serviços

var our_services = [
  {
    'title': 'Webdesign',
    'text': 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent finibus tincidunt sem non sodales. Nunc et quam in magna vehicula sollicitudin. Aliquam erat volutpat. Maecenas dolor mi, aliquet ac quam aliquet, condimentum dictum nisi.'
  },

  {
    'title': 'Branding',
    'text': 'Praesent finibus tincidunt sem non sodales. Nunc et quam in magna vehicula sollicitudin. Aliquam erat volutpat. Maecenas dolor mi, aliquet ac quam aliquet, condimentum dictum nisi.'
  },

  {
    'title': 'Marketing Digital',
    'text': 'Nunc et quam in magna vehicula sollicitudin. Aliquam erat volutpat. Maecenas dolor mi, aliquet ac quam aliquet, condimentum dictum nisi. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent finibus.'
  }
  
];

var btn_previous = document.getElementById('service-previous');
var btn_next = document.getElementById('service-next');

//var service_title = document.getElementById('service-title');
//var service_text = document.getElementById('service-text');

var actual_service = 0;

btn_previous.onclick = function () {
    if(actual_service == 0){
      var previous_service = our_services.length -1;
    } else{
      var previous_service = actual_service -1;
    }
    
      document.getElementById('service-title').innerHTML = our_services[previous_service].title;
      document.getElementById('service-text').innerHTML = our_services[previous_service].text;

      actual_service = previous_service;
  }

  btn_next.onclick = function () {
    if(actual_service == our_services.length -1){
      var next_service = 0;
    } else{
      var next_service = actual_service + 1;
    }
    
      document.getElementById('service-title').innerHTML = our_services[next_service].title;
      document.getElementById('service-text').innerHTML = our_services[next_service].text;

       actual_service = next_service;
  
  }


// Data Footer
var anio_footer = new Date;
anio_footer = anio_footer.getFullYear();

document.getElementById('current_year').innerHTML = anio_footer;

//Mapa

document.getElementById('map').innerHTML += '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3038.959001587824!2d-3.655332124518529!3d40.38760125741253!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd4225db4cd21a7b%3A0xdbd4fd8113e8b92!2sAv.%20de%20Buenos%20Aires%2C%2025%2C%20Puente%20de%20Vallecas%2C%2028018%20Madrid!5e0!3m2!1ses!2ses!4v1775334092734!5m2!1ses!2ses" width="100%" height="120" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>'
   


   