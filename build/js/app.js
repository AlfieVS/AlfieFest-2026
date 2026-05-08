document.addEventListener("DOMContentLoaded", function () {
    navbarFija();
    resaltarSeccion();
    crearGaleria();
    desplazamiento();
    cargaMusica();
});

function navbarFija() { //Esta función hace que, cuando la navbar ya no sea visible porque hicimos scroll hacia otra sección de la página, entonces, hace que la barra esté fija y sea visible en el resto de la página.
    const header = document.querySelector(".header");//Creamos una variable para la clase header
    const detalles = document.querySelector(".descripcion");//Otra variable para la clase detalles, las vamos a comparar para saber si la navbar está visible o no.

    document.addEventListener("scroll", function () {
        if (detalles.getBoundingClientRect().bottom < 1) { //Si al hacer scroll, la navbar supera los límites o el espacio delimitado para la sección de descripción, entonces, agregamos la clase fijo a la navbar.

            //Para eso sirve la función getBoundingClientRect(), para darnos el espacio delimitado para una parte de la página en comparación con, podría decirse, las coordenadas de la página hasta donde hemos hecho scroll. Y el .bottom, o .top, pues sirven para decir si pasamos la parte de abajo o de arriba de esa sección... Yo estoy con que sería mejor que el if empiece desde el .top, pero el profe puso .bottom, en cuanto lo terminemos, revisamos qué es lo ideal, y si algo de lo que le muevo, no funciona, pues entonces lo revertimos a como lo hizo el profe =)    
            header.classList.add("fijo");
        } else {
            header.classList.remove("fijo"); //Si no, se la quitamos, porque quiere decir que está en un espacio visible.
        }
        resaltarSeccion();
    });
}

function crearGaleria() {
    const galeria = document.querySelector(".galeria-imagenes"); //Buscamos el div en el html donde vamos a insertar las imágenes.
    var num_imgs = 16; //cantidad de imagenes de la carpeta
    for (let i = 1; i <= num_imgs; i++) {
        const imagen = document.createElement("picture"); //crea un elemento picture, pudo haber sido img, peeeero! Picture es mejor para el SEO, y nos permite cargar diferentes formatos de imagen más ligeros que un jpg.
        imagen.style.cursor = "pointer"; // para que salga la manita en las imágenes, buenaza! XD
        imagen.innerHTML = `<source srcset="build/img/gallery/thumb/${i}.avif" type="image/avif"> <source srcset="build/img/gallery/thumb/${i}.webp" type="image/webp"> <img loading="lazy" width="200" height="300" src="build/img/gallery/thumb/${i}.jpg" alt="imagen galeria"> `; //Pudiéramos haber hecho parte por parte, por ejemplo: imagen.src = `img/gallery/full/${i}.jpg`; y así, pero, en este caso, es más fácil y rápido hacerlo con innerHTML, metes todo el código de la imagen de una vez, en vez de que javascript lo haga parte por parte.

        //Agrega el evento click a la imagen
        imagen.onclick = function () {
            mostrarImagen(i);
        }
        galeria.appendChild(imagen);
    }

}

function mostrarImagen(i) {
    const imagen = document.createElement("PICTURE");
    imagen.innerHTML = `
    <source srcset="build/img/gallery/full/${i}.avif" type="image/avif">
    <source srcset="build/img/gallery/full/${i}.webp" type="image/webp">
    <img loading="lazy" width="200" height="300" src="build/img/gallery/full/${i}.jpg" alt="imagen galeria">
`;

    // genera el div con la clase "modal"
    const modal = document.createElement("DIV");
    modal.classList.add("modal");
    modal.onclick = cerrarModal; //Vamos a crear una función que, al picarle a la cruz o fuera de la imagen, se cierre el modal, o, mejor dicho, lo elimine.

    // Botón para cerrar el modal
    const botonCerrar = document.createElement("BUTTON");
    botonCerrar.textContent = "X Cerrar";
    botonCerrar.classList.add("boton-cerrar");
    botonCerrar.onclick = cerrarModal;

    modal.appendChild(imagen); //Creas un hijo (o un elemento dentro del div con la clase modal) que es la imagen.
    //Generas el código dentro del html

    modal.appendChild(botonCerrar); //Creas un hijo (o un elemento dentro del div con la clase modal) que es el botón de cerrar.

    const body = document.querySelector("body"); //.document = todo el html, .querySelector = búscame un elemento, que se llama, (body) = el body del html.
    body.classList.add("overflow-hidden"); //Creamos esta clase en los globales, que es la que le quita el scroll al body.
    body.appendChild(modal); // Ahora, agrégame como un hijo (o como un elemento dentro del, en este caso body) el div con la clase modal.

}

function cerrarModal() {
    const modal = document.querySelector(".modal");
    modal.classList.add("cerrar");
    setTimeout(() => {
        modal?.remove();
    }, 500); // 500 milisegundos = 0.5 segundos
    document.body.classList.remove("overflow-hidden");
}

function resaltarSeccion() {
    const sections = document.querySelectorAll("section"); //Busca todas las secciones de la página.
    const navLinks = document.querySelectorAll(".navegacion-principal a"); //Busca todos los enlaces de la barra de navegación.

    let actual = ""; //Variable para guardar la sección actual.

    sections.forEach(section => {
        const sectionTop = section.offsetTop; //Son las "coordenadas" en donde se encuentra la parte más alta de cada sección
        const alturaSeccion = section.clientHeight; //Es la altura de la sección en la que está ubicada el usuario al hacer scroll. Por ejemplo, la sección abarca 1000px, en altura vamos del pixel 200 al 1200, y el usuario, al hacer scroll, pongámosle que está en el pixel 525 de 1200, y ese es el dato que devuelve.

        if (window.scrollY >= (sectionTop - alturaSeccion / 3)) { // Esta parte no la domino del todo bien, pero, hasta donde entiendo: Si el punto donde está ubicado el usuario de forma vertical (por eso scrollY) es mayor o igual a la altura donde está ubicado en la sección, menos el punto más alto de la sección, entre 3, entonces, con la variable actual, guardamos el id de la sección.
            actual = section.id;
        }
    })

    navLinks.forEach(link => { //Recorremos todos los enlaces de la barra de navegación.
        link.classList.remove("activo"); //Le quitamos la clase activo a todos los enlaces.
        if (link.getAttribute("href") === "#" + actual) { //Si el enlace es igual al id de la sección actual, entonces, le agregamos la clase activo.
            link.classList.add("activo");
        }
    })
}

function desplazamiento() {
    const navLinks = document.querySelectorAll(".navegacion-principal a"); //Busca todos los enlaces de la barra de navegación.
    navLinks.forEach(link => { //Recorremos todos los enlaces de la barra de navegación.
        link.addEventListener("click", function (e) { //Agregamos un evento click a cada enlace.
            e.preventDefault(); //Evitamos que el enlace se comporte como un enlace normal.
            const href = this.getAttribute("href"); //Obtenemos el valor del atributo href.
            const seccion = document.querySelector(href); //Obtenemos la sección correspondiente al href.
            seccion.scrollIntoView({ behavior: "smooth" }); //Hacemos que la sección se desplace suavemente.
        });
    });
}

function cargaMusica() {
    window.addEventListener('load', () => {
        const audio = document.querySelectorAll('audio');
        // Intentamos cargar manualmente por si Netlify lo dejó en suspenso
        audio.load();
    });
}