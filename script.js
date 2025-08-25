const mediaQuery = window.matchMedia('(min-width: 1024px)');
const institucionesInfo = {
    "abretucorazon": {
      "nombre": "Abre tu corazon",
      "descripcion": "Somos una institución sin fines de lucro con 21 años de actividad, que se caracteriza por apoyar a los más necesitados de la sociedad en el área de educación, infraestructura y desarrollo comunitario con especial enfoque en valores.",
      "ubicacion": "Av. 27 Poniente 3322, Col. Santa Cruz Los Ángeles, Puebla, Pue.",
      "responsable": "Lic. Beatriz Figueroa Cevada, Directora General | Lic. Delia Castro, Coordinadora General",
      "correo": "direccion.abretucorazon@gmail.com,",
      "telefono": "2222176961"
    },
    "eligemexico": {
      "nombre": "Elige México",
      "descripcion": "Iniciativa enfocada en promover la participación ciudadana y el liderazgo juvenil en procesos democráticos.",
      "ubicacion": "Avenida 17 poniente 916-C",
      "responsable": "Liliana Giseel Dionicio Farias",
      "correo": "admin@eligemexico.org",
      "telefono": "222-370-4620"
    },
    "manoamiga": {
      "nombre": "Colegios Mano Amiga",
      "descripcion": "Red de colegios que ofrece educación integral a jóvenes en situación de vulnerabilidad, buscando su desarrollo académico y personal.",
      "ubicacion": "Puebla, México",
      "responsable": "Lic. Job Espinosa Martínez",
      "correo": "jespinosa@manoamiga.edu.mx",
      "telefono": "5545207450"
    },
    "aiesec": {
      "nombre": "AIESEC Puebla",
      "descripcion": "Organización internacional dirigida por jóvenes que promueve el liderazgo y el intercambio cultural a través de programas de voluntariado.",
      "ubicacion": "Av. Álvaro Obregón 124, Roma Nte., Cuauhtémoc, 06700 Ciudad de México, CDMX",
      "responsable": "Adriana Galán Zavala",
      "correo": "alianzas.pue@aiesec.org.mx",
      "telefono": "222-464-8313"
    },
    "endeavor": {
      "nombre": "Endeavor México",
      "descripcion": "Organización que apoya a emprendedores de alto impacto, brindándoles mentoría y acceso a una red de contactos para escalar sus negocios.",
      "ubicacion": "Av. Paseo de la Reforma 560, Piso 1, Oficina OF-26, Lomas de Chapultepec Sección I, Miguel Hidalgo, C.P 11000, Ciudad de México",
      "responsable": "María José Saenz | Julia Echevarría González",
      "correo": "mariajose.saenz@endeavor.org.mx | julia.echevarria@endeavor.org.mx",
      "telefono": "555-282-1680"
    },
    "medicalimpact": {
      "nombre": "Medical Impact",
      "descripcion": "Iniciativa enfocada en mejorar el acceso a servicios de salud en comunidades marginadas, a través de campañas de sensibilización y apoyo médico.",
      "ubicacion": "Gutenberg 51-1st Floor, Verónica Anzúres, Miguel Hidalgo, 11300 Ciudad de México, CDMX",
      "responsable": "José Cernicchiaro",
      "correo": "jose.cernicchiaro@medicalimpact.org",
      "telefono": "2221864230"
    },
    "archivogeneral": {
      "nombre": "Archivo General del Estado de Puebla",
      "descripcion": "Institución encargada de la conservación y difusión del patrimonio documental del estado de Puebla.",
      "ubicacion": "Calle 20 sur 902, sótano, Col. Azcárate, Puebla, Pue.",
      "responsable": "Víctor Montaño Silvetio",
      "correo": "victorems.agep@gmail.com",
      "telefono": "222 232 0180 y 222 242 4688 Ext. 106"
    },
    "dif":{
        "nombre": "DIF Estatal",
      "descripcion": "Calle 5 de Mayo 1606, Centro Historico, Puebla, Pue. C.P. 72000",
      "ubicacion": "EDUARDO SÁNCHEZ TRUJILLO",
      "responsable": "EDUARDO SÁNCHEZ TRUJILLO",
      "correo": "coordservicio.soccivil.pue@sedif.gob.mx",
      "telefono": "2222 295200 EXT. 5259"
    },
    "enlamesademaria": {
      "nombre": "En la Mesa de María",
      "descripcion": "Organización que ofrece apoyo a personas en situación de calle, brindándoles alimentos, ropa y asistencia psicológica.",
      "ubicacion": "La Capilla de Dolores está ubicada en el Boulevard Héroes del 5 de Mayo, Centro, Puebla, Pue. C.P. 72000",
      "responsable": "Alejandra Rivera Marín",
      "correo": "alejandra.riv51@anahuac.mx | alexriveramar24@gmail.com",
      "telefono": "2225105290"
    },
    "mestizossin": {
      "nombre": "Mestizos Sin Fronteras",
      "descripcion": "Iniciativa que promueve la integración y el respeto a los derechos de los migrantes a través de programas de apoyo legal y social.",
      "ubicacion": "Av. Nicolás Bravo 405, Pedregal de Guadalupe, Puebla.",
      "responsable": "Beatriz Fernandez",
      "correo": "bety_fernandez2003@yahoo.com",
      "telefono": "222-614-5903"
    },
    "asilovivir": {
      "nombre": "Asilo Vivir de Amor",
      "descripcion": "Refugio que brinda atención y cuidado a personas de la tercera edad en situación de abandono.",
      "ubicacion": "Pda. 8 Nte. 3201, Residencial Los Pinos, Barrio de Jesús Tlatempa, 72760 Cholula, Pue.",
      "responsable": "Leticia Cortés Ramírez",
      "correo": "contacto@asilovivirdeamor.org",
      "telefono": "2222475579"
    },
    "ensenapormexico": {
      "nombre": "Enseña por México",
      "descripcion": "Movimiento que busca reducir la desigualdad educativa en México, formando a jóvenes líderes para enseñar en comunidades marginadas.",
      "ubicacion": "Calle Tepeyahualco 33, La Paz, 72160 Puebla, Pue.",
      "responsable": "Ángel Manuel Ramírez Contreras",
      "correo": "angel@ensenapormexico.org",
      "telefono": "2225320980"
    },
    "patoli": {
      "nombre": "Patoli",
      "descripcion": "Organización que promueve la cultura y el arte indígena, ofreciendo talleres y actividades culturales.",
      "ubicacion": "Calle Lázaro cárdenas número 33a Colonia tlilostoc",
      "responsable": "Alejandra Payán Corona",
      "correo": "patolipuebla@gmail.com",
      "telefono": "2223748760"
    },
    "asis": {
      "nombre": "ASIS",
      "descripcion": "Asociación que brinda apoyo a personas con discapacidad, ofreciendo servicios de rehabilitación y formación.",
      "ubicacion": "Calle Orquídeas No. 6321 Col. Bugambilias, Puebla.",
      "responsable": "Esperanza Contreras Sanchez",
      "correo": "casadeasis@hotmail.com | contacto@casadeasis.org",
      "telefono": "222-891-4452"
    },
    "lazos":{
      "nombre": "Lazos IAP",
      "descripcion": "Impulsan la formacion en valores y calidad educativa en escuelas publicas mexicanas en contexto de vulnerabilidad y promueven el desarrollo social de mexico a traves de nuestro modelo educativo.",
      "ubicacion": "Perseo 5320, Real de Santa Clara II, 72830 Tlaxcalancingo, Pue.",
      "responsable": "Álidda Sofía Colín Gaitán",
      "correo": "acolingt@lazos.org.mx",
      "telefono": "813-479-5468"  
    },
    "esru": {
      "nombre": "ESRU",
      "descripcion": "Organización que trabaja en la promoción de los derechos humanos y la inclusión social.",
      "ubicacion": "Puebla 8 Norte 208, Col. Centro, Puebla, Puebla. C.P. 72000",
      "responsable": "Fatima de León Escobedo",
      "correo": "fatima@fundacionesru.org",
      "telefono": "2224640840"
    },
    "reuniendoideas": {
      "nombre": "Reuniendo Ideas",
      "descripcion": "Iniciativa que busca fomentar la participación ciudadana y la innovación social a través de proyectos comunitarios.",
      "ubicacion": "Calle 30 oriente #602 Barrio de Jesús Tlatempa San Pedro Cholula, Puebla",
      "responsable": "Luis Omar Cuaxilo Vergara",
      "correo": "omarcuaxilo7@gmail.com",
      "telefono": "222-705-8834"
    },
    "bestbuddies": {
      "nombre": "Best Buddies México",
      "descripcion": "Organización que promueve la inclusión de personas con discapacidad intelectual a través de programas de amistad y empleo.",
      "ubicacion": "4 Norte #1004 Int 5, Esq 12 Oriente, San Andres Cholula",
      "responsable": "Zaid Y. Valencia Limón",
      "correo": "bestbuddiespueblamexico@gmail.com",
      "telefono": "2225881181"
    },
    "fundacioncluster": {
      "nombre": "Fundación Clúster Puebla TIC",
      "descripcion": "Organización que impulsa la innovación tecnológica y el desarrollo empresarial en Puebla.",
      "ubicacion": "Calle 2 S (sur) No. 5745 Interior11 Col. Bugambilias 3ra Secc",
      "responsable": "Juan Pablo Martínez Cruz",
      "correo": "jpmartinez@selectcarrera.com",
      "telefono": "222-300-5725"
    },
    "salvaalmar": {
      "nombre": "Salva al Mar",
      "descripcion": "Iniciativa enfocada en la conservación de los ecosistemas marinos y la educación ambiental.",
      "ubicacion": "Sin ubicacion",
      "responsable": "María Esther Rita Ayón Jiménez",
      "correo": "mariaayon34@hotmail.com",
      "telefono": "222-193-8697"
    },
    "casadelsol": {
      "nombre": "Casa del Sol",
      "descripcion": "Una organización que se dedica a impulsar el desarrollo integral de niños y niñas en situación vulnerable, ofreciéndoles una oportunidad de reincorporarse a la sociedad, mediante la adopción o reintegración familiar, con un modelo operativo y sistema educativo que pueda ser replicable en otras instituciones con el mismo fin para impactar en el desarrollo del país.",
      "ubicacion": "Av. del Sol 2910, Reserva Territorial Atlixcáyotl, Concepción la Cruz, 72197 Puebla, Pue.",
      "responsable": "Maria Teresa De Con González",
      "correo": "abascal.maria@yahoo.com.mx",
      "telefono": "2225141778"
    },
    "fundmaritere": {
      "nombre": "Fundación Maritere I.B.P.",
      "descripcion": "Institución que ofrece apoyo a personas con enfermedades reumáticas, brindando atención médica y social.",
      "ubicacion": "Circuito Maya norte No. 12 B, Unidad territorial Quetzalcóatl, Cuautlancingo, Puebla, México",
      "responsable": "Guillermina Torres Vergara",
      "correo": "uparpuebla@gmail.com",
      "telefono": "2226611907"
    },
    "casadelsordo": {
      "nombre": "Casa del Sordo",
      "descripcion": "Institución que brinda educación y formación a personas con discapacidad auditiva.",
      "ubicacion": "Insurgentes Centro, Puebla",
      "responsable": "Debanhi Castro Pascal",
      "correo": "sordo.enlace@gmail.com",
      "telefono": "222-360-1816"
    },
    "imefuni": {
      "nombre": "IMEF Universitario",
      "descripcion": "Organización estudiantil que promueve el desarrollo profesional y académico de los estudiantes de contaduría y finanzas.",
      "ubicacion": "Sin ubicacion",
      "responsable": "Carlos Eduardo Sau Escobar",
      "correo": "carlos.sau@anahuac.mx",
      "telefono": "2229540239"
    },
    "taboada": {
      "nombre": "Taboada",
      "descripcion": "Organización que ofrece servicios de apoyo a personas en situación de vulnerabilidad.",
      "ubicacion": "5 Poniente No. 2112 Puebla, Pue.",
      "responsable": "Mtra. Hermelinda Taboada Ortiz",
      "correo": "fundaciontaboada@gmail.com",
      "telefono": "222 248-43-02"
    },
    "colectivotomate": {
      "nombre": "Colectivo Tomate",
      "descripcion": "Organización que promueve la participación ciudadana y el desarrollo comunitario a través de proyectos sociales.",
      "ubicacion": "Calle Corregidora número 19 interior A, Colonia Santa Cruz Buenavista, Puebla, Pue., C.P",
      "responsable": "Erika Villalón",
      "correo": "administracion@colectivotomate.com",
      "telefono": "(222) 829 53 50"
    },
    "justiciaciudad": {
      "nombre": "Justicia Ciudadana",
      "descripcion": "Iniciativa que busca promover el acceso a la justicia y la defensa de los derechos humanos.",
      "ubicacion": "Calle 13 Sur 1910, Barrio de Santiago, 72410 Puebla, Pue.",
      "responsable": "Anahí Margarita Baez Santos",
      "correo": "ysaltillo@justiciaciudadanapuebla.org",
      "telefono": "231-116-7039"
    },
    "teleton": {
      "nombre": "CRIT Puebla (Teleton)",
      "descripcion": "Centro de Rehabilitación Infantil Teletón que ofrece atención médica y terapéutica a niños con discapacidad.",
      "ubicacion": "Perseo 5320, Tlaxcalancingo, San Martinito, 72810 San Andrés Cholula, Pue.",
      "responsable": "María José Martínez Couoh",
      "correo":"mjmartinez@teleton-pue.org.mx",
      "telefono":"2223036970 Ext. 6991"
    },
    "lachispa":{
      "nombre": "La Chispa Incubadora",
      "descripcion": "A diferencia de las incubadoras tradicionales en La Chispa, contamos con una amplia comunidad de emprendedores, maestros y expertos, quienes motivan a otros a transformar su pasión en un negocio rentable y de impacto social (sin importar su contexto social/ familiar, su nivel socioeconómico y/o educación previa), ofreciendo oportunidades únicas de financiamiento y capacitación gratuita.",
      "ubicacion": "Calle Fernando Montes de Oca, Ciudad de México",
      "responsable": "Carolina Márquez",
      "correo":"carolina@lachispaincubadora.com",
      "telefono":"555-104-5926"
    },
    "laesperanza":{
        "nombre": "La Esperanza del Mañana",
        "descripcion": "Somos una organización sin fines de lucro que trabajamos en la Sierra Nororiental de Puebla para mejorar la calidad de vida de los habitantes de esta zona.",
        "ubicacion": "Miguel Alvarado s/n, Centro, 73566 Cuetzalan del Progreso, Pue.",
        "responsable": "Lic. Yanet Lizet Anyosa Rivas",
        "correo":"dirección@esperanzadelmanana.org.mx",
        "telefono":"2223573638"
    },
    "donadoresaltruistas":{
        "nombre": "Donadores Altruistas",
        "descripcion": "Promueven la donación altruista de sangre. Asímismo, apoyan a las familias de escasos recursos que se encuentran vulnerables viviendo una situación hospitalaria en el Hospital de Niño Poblano. Apoyando en la preparación de alimentos del comedor, platicar en albergue apoyo en centro de acopio apoyo en organización de eventos.",
        "ubicacion": "Calle de la Niñez #1007, Col. Concepción La Cruz 72190 San Andrés Cholula Centro, Puebla, Mexico",
        "responsable": "Claudia Arámburo Benavides",
        "correo":"dapdireccion1@gmail.com",
        "telefono":"2223244226"
    },
    "creciendo":{
        "nombre": "Creciendo Juntos",
        "descripcion": "Somos un centro de apoyo educativo sin fines de lucro para alfabetización, primaria, secundaria y preparatoria, situado en la Central de Abastos de Puebla.",
        "ubicacion": "Oficinas de la Nave C , Central de Abasto Puebla, segundo piso.",
        "responsable": "Elba Ricaño Amador",
        "correo":"elbaricano@gmail.com",
        "telefono":"222-426-5871"
    },
    "toposfc":{
        "nombre": "Fucho para Ciegos Puebla, AC",
        "descripcion": "Somos un equipo de fútbol sala para CIEGOS y DÉBILES VISUALES en la Ciudad de Puebla",
        "ubicacion": "Sin ubicacion",
        "responsable": "Vicente Gabriel Valdelamar",
        "correo":"vicente.valdelamar@toposfc.org",
        "telefono":"5525154763"
    },
    "vifac":{
        "nombre": "VIFAC",
        "descripcion": "Somos una asociación civil que atiende y capacita a las mujeres en estado vulnerable durante su embarazo mediante un modelo de atención integral que brinda las herramientas necesarias para que mejoren su calidad de vida y la de sus hijos(as).",
        "ubicacion": "Del Barreal 7, Bello Horizonte, 72810 Puebla, Pue.",
        "responsable": "Ana Maria Perez Grados",
        "correo":"puebla@vifac.org; voluntariado.puebla@vifac.org",
        "telefono":"800-624-8632"
    },
    "villasjuanpablo":{
        "nombre": "Villas Juan Pablo",
        "descripcion": "Somos una institución con una trayectoria desde 1987 y sin fines de lucro, comprometida a ofrecer educación y capacitación a personas con Síndrome de Down, desarrollando nuestras propias metodologías.",
        "ubicacion": "San Isidro S/N, Castillotla, San Isidro Castillotla, 72498 Puebla, Pue.",
        "responsable": "Celia Melgarejo Montero",
        "correo":"villas_juan_pablo_ac@hotmail.com y/o direccion@villasjuanpablo.com",
        "telefono":"2223243876; 2222411262"
    },
    "secretariadearteycul":{
        "nombre": "Secretaría de Arte y Cultura San Andrés Cholula",
        "descripcion": "Sin descripcion",
        "ubicacion": "16 de Septiembre 102 Col. Centro",
        "responsable": "María Magdalena Flores Tolteca",
        "correo":"vinculaciónculturalsanach@gmail.com",
        "telefono":"2229316432"
    }

  }
   
  
document.addEventListener("DOMContentLoaded", () => {
    let indexNav = document.querySelector(".index-nav");
    let mobileIndex = document.querySelector(".mobile-index");
    let faBars = document.querySelector(".fa-bars");
    let gridInstituciones = document.querySelector("#grid-instituciones")
    let modalInstituciones = document.querySelector("#modalInstituciones")
    let isMenuOpen = false;
    let isInstitutionsModalOpen = false;
    let tituloModal = document.querySelector(".titulo-modal");
    let descripcionModal = document.querySelector(".description-modal");
    let ubicacionModal = document.querySelector(".ubicacion-modal");
    let responsableModal = document.querySelector(".responsable-modal");
    let correoModal = document.querySelector(".correo-modal");
    let contactoModal = document.querySelector(".contacto-modal");
    let imagenModal = document.querySelector(".imagen-modal");
    let blurryModal = document.querySelector(".blurry-modal");
    let cerrarModal = document.querySelector(".cerrar-modal");
    let botonEtapa1= document.querySelector(".boton-etapa-1");
    let botonEtapa2= document.querySelector(".boton-etapa-2");
    let botonEtapa3= document.querySelector(".boton-etapa-3");
    let etapas = {
      "1":{
        "imagen":document.querySelector(".imagen-etapa-1"),
        "texto":document.querySelector(".texto-etapa-1"),
        "boton":document.querySelector(".boton-etapa-1"),
      },
      "2":{
        "imagen":document.querySelector(".imagen-etapa-2"),
        "texto":document.querySelector(".texto-etapa-2"),
        "boton":document.querySelector(".boton-etapa-2"),
      },
      "3":{
        "imagen":document.querySelector(".imagen-etapa-3"),
        "texto":document.querySelector(".texto-etapa-3"),
        "boton":document.querySelector(".boton-etapa-3"),
      }
    }
    function cambiarEstadoIndiceMovil(){
        /* Funcion solo se ejecutara cuando sea version mobil-tableta */
        if (!mediaQuery.matches){
            isMenuOpen = !isMenuOpen;
            mobileIndex.style.transform = isMenuOpen ? "scaleY(100%)" : "scaleY(0%)";
            faBars.style.color = isMenuOpen ? "white" : "black";
        }
    }

    /* Funcion al detectar click en institucion */
    function abrirModalInstituciones(elemento){
        isInstitutionsModalOpen = !isInstitutionsModalOpen;
        console.log(isInstitutionsModalOpen)
        modalInstituciones.style.display = isInstitutionsModalOpen ? "flex": "none";
        const clickedElement = elemento.target.closest(".institutions");
        if (!clickedElement) return;
        if (isInstitutionsModalOpen){
            let objetoActual = institucionesInfo[clickedElement.dataset.inst];
            tituloModal.textContent = objetoActual["nombre"];
            descripcionModal.textContent =objetoActual["descripcion"];
            ubicacionModal.textContent =objetoActual["ubicacion"];
            responsableModal.textContent =objetoActual["responsable"];
            correoModal.textContent =objetoActual["correo"];
            contactoModal.textContent =objetoActual["telefono"];
            imagenModal.src = clickedElement.src;
        }
    }
    /* Funcion cambiar contenido etapa */
    function cambiarEtapa(numero){
      etapas[numero]["boton"].style.background = "#ff5900";
      etapas[numero]["imagen"].style.display = "flex";
      etapas[numero]["texto"].style.display = "flex";
      etapas[numero]["boton"].style.color = "white";
      for(let i=1; i<=3; i++){
        if (i == +numero){
          continue;
        }
        etapas[String(i)]["boton"].style.background = "#e5e7eb";
        etapas[String(i)]["boton"].style.color = "black";
        etapas[String(i)]["imagen"].style.display = "none";
        etapas[String(i)]["texto"].style.display = "none";
      }
    }
    /*Abrir y cerar mobile index*/
    indexNav.addEventListener("click", () => {
        cambiarEstadoIndiceMovil()
    });
    /* Cerrar Menu de movil al clickear cualquier indice */
    mobileIndex.addEventListener("click",()=>{
        cambiarEstadoIndiceMovil()
    })
    gridInstituciones.addEventListener("click",abrirModalInstituciones)
    /* Eventos para cerrar modal */
    blurryModal.addEventListener("click", abrirModalInstituciones)
    cerrarModal.addEventListener("click", abrirModalInstituciones)
    /* Eventos para cambiar de etapa */
    botonEtapa1.addEventListener("click",()=>{cambiarEtapa("1")})
    botonEtapa2.addEventListener("click",()=>{cambiarEtapa("2")})
    botonEtapa3.addEventListener("click",()=>{cambiarEtapa("3")})
    /* Animar elementos al aparecer en pantalla */
    function animateOnScroll(selector, animationClass = "fade-in-up") {
      const elements = document.querySelectorAll(selector);

      const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add(animationClass);
            entry.target.classList.remove("opacity-0"); // quitar invisibilidad
            obs.unobserve(entry.target); // animar solo una vez
          }
        });
      }, { root: null,                 // viewport
        threshold: 0,               // apenas entre
        rootMargin: "0px 0px -10% 0px"}); // 20% visible

      elements.forEach(el => observer.observe(el));
    }
    /* Animacion circulos paso a paso */
    function highlightOnScroll(selector) {
      const elements = document.querySelectorAll(selector);
  
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            // entra: fondo con variable
            entry.target.classList.add("bg-[var(--anahuac-color)]");
            entry.target.classList.remove("bg-transparent");
          } else {
            // sale: fondo transparente
            entry.target.classList.add("bg-transparent");
            entry.target.classList.remove("bg-[var(--anahuac-color)]");
          }
        });
      }, { 
        root: null,                 
        threshold: 0,               // dispara al mínimo de visibilidad
        rootMargin: "0px 0px -20% 0px"     // cuando el 10% del elemento es visible
      });
  
      elements.forEach(el => observer.observe(el));
    }
  
    // Llamada para todos los elementos con clase .highlightable
    highlightOnScroll(".highlightable");
    // Llamada: animar todos los ".animatable"
    animateOnScroll(".animatable");
});