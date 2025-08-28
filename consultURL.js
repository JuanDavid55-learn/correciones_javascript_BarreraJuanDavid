function buscarPersonaje() {
    document.getElementById("resultados").innerHTML=``;
    let recorrer=0;
    for(let i = 0; i <20; i++){
        recorrer=recorrer+1
        const URLCART= document.getElementById("nombreInput").value.trim();
        const xhr = new XMLHttpRequest();
        const url = `https://imdb.iamidiotareyoutoo.com/search?q=${recorrer}`;
        xhr.open("GET", url, true);
        xhr.onreadystatechange = function () {
            if (xhr.readyState === 4 && xhr.status === 200) {
                try {
                    const daticos = JSON.parse(xhr.responseText);
                    console.log(daticos)
                    if (daticos.description && daticos.description.length > 0) {
                        for (let i = 0; i < daticos.description.length; i++) {
                            if(daticos["description"][i]["#IMDB_URL"]== URLCART){
                                let division = document.getElementById("resultados");
                                division.innerHTML += `
                                    <div class="card">
                                    <img src="${daticos["description"][i]["#IMG_POSTER"]}">
                                    <h3>${daticos["description"][i]["#TITLE"]}</h3>
                                    <p><strong>AÑO:</strong>${daticos["description"][i]["#YEAR"]}</p>
                                    <p><strong>ID:</strong>${daticos["description"][i]["#IMDB_ID"]}</p>
                                    <p><strong>ACTORES:</strong>${daticos["description"][i]["#ACTORS"]}</p>
                                    </div>
                                    `
                                console.log(daticos["description"][i]["#TITLE"]);
                                console.log(daticos["description"][i]["#IMDB_URL"]);
                            }
                        };                          
                    }
                }
                catch (err) {
                    console.log(err.message);
                    close
                }
            }
        };
        xhr.send();
    }
};