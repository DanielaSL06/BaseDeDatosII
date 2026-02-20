var salida = "";

// Catálogos renovados con datos modificados
const aMexicanos = [
    "Zapata", "Villa", "Cárdenas", "Madero", "Obregón", "Calles", "Portillo", "Echeverría", "Salinas", "Zedillo",
    "Fox", "Calderón", "Peña", "Amlo", "Sheinbaum", "Gálvez", "Colosio", "Clouthier", "Vasconcelos", "Reyes",
    "Paz", "Fuentes", "Rulfo", "Arreola", "Castellanos", "Poniatowska", "Monsiváis", "Novo", "Neruda", "Mistral",
    "Cortázar", "Borges", "García", "Márquez", "Allende", "Vargas", "Llosa", "Benedetti", "Galeano", "Carpentier",
    "Asturias", "Rulfo", "Icaza", "Arguedas", "Roa", "Bastos", "Onetti", "Sábato", "Bioy", "Casares",
    "Donoso", "Skármeta", "Sepúlveda", "Taibo", "Volpi", "Villoro", "Enriquez", "Schweblin", "Restrepo", "Abad",
    "Faciolince", "Vallejo", "Mutis", "Cabrera", "Infante", "Lezama", "Lima", "Padilla", "Arenas", "Guillén",
    "Dalton", "Roque", "Cardenal", "Belli", "Ramírez", "Cuadra", "Chamor", "Zelaya", "Arévalo", "Jacobo",
    "Arbenz", "Torrijos", "Noriega", "Endara", "Pérez", "Balladares", "Moscoso", "Torrijos", "Martinelli", "Varela",
    "Cortizo", "Arias", "Madrid", "Barletta", "Delvalle", "Palma", "Solís", "Remón", "Cantera", "Chiari"
];

const aRusos = [
    "NULL", "Ivanov", "Abramov", "Sokolov", "Belov", "Voronin", "Gromov", "Zaitsev", "Ilyin", "Karpov",
    "Lebedev", "Makarov", "Nikonov", "Orlov", "Polyakov", "Rubtsov", "Savin", "Titov", "Ulanov", "Filatov",
    "Kharlamov", "Tsaryov", "Chapaev", "Shishkin", "Schukin", "Yudin", "Yakovlev", "Alekseev", "Borisov", "Vasiliev",
    "Gerasimov", "Dmitriev", "Evdokimov", "Zhuravlev", "Zubov", "Ignatiev", "Kovalev", "Kuzmin", "Loginov", "Matveev",
    "Nikitin", "Osipov", "Petukhov", "Romanov", "Semenov", "Tarasov", "Ushakov", "Fedorov", "Khalipov", "Chernov",
    "Sharapov", "Yeryomenko", "Ananyev", "Baryshnikov", "Vavilov", "Galkin", "Denisov", "Yezhov", "Zhukov", "Zimin",
    "Isaev", "Kabanov", "Laskin", "Maslov", "Nazarov", "Ovechkin", "Pasternak", "Rykov", "Surkov", "Tolstoy",
    "Uvarov", "Frolov", "Khavin", "Chekhov", "Shalyapin", "Shostakovich", "Yusupov", "Yablochkov", "Aksyonov", "Bakunin",
    "Vysotsky", "Gogol", "Dostoyevsky", "Yevtushenko", "Zamyatin", "Ilf", "Kandinsky", "Lermontov", "Mandelstam", "Nabokov",
    "Olesha", "Pushkin", "Rachmaninoff", "Solzhenitsyn", "Turgenev", "Ulyanov", "Fet", "Khachaturyan", "Tchaikovsky", "Chukovsky"
];

const nMexicanos = [
    "Emiliano", "Francisco", "Lázaro", "Venustiano", "Alvaro", "Plutarco", "Adolfo", "Gustavo", "Luis", "Vicente",
    "Felipe", "Enrique", "Andrés", "Claudia", "Xóchitl", "Luis", "Donaldo", "Cuauhtémoc", "Porfirio", "Benito",
    "Miguel", "Hidalgo", "Josefa", "Morelos", "Ignacio", "Leona", "Vicario", "Guadalupe", "Victoria", "Agustín",
    "Iturbide", "Lucas", "Alamán", "Melchor", "Ocampo", "Santos", "Degollado", "Ignacio", "Zaragoza", "Mariano",
    "Escobedo", "Ramón", "Corona", "Porfirio", "Díaz", "Francisco", "Madero", "Pascual", "Orozco", "Victoriano",
    "Huerta", "Eulalio", "Gutiérrez", "Roque", "González", "Garza", "Francisco", "Lagos", "Cházaro", "Venustiano",
    "Carranza", "Adolfo", "de", "la", "Huerta", "Álvaro", "Obregón", "Plutarco", "Elías", "Calles",
    "Emilio", "Portes", "Gil", "Pascual", "Ortiz", "Rubio", "Abelardo", "L.", "Rodríguez", "Lázaro",
    "Cárdenas", "Manuel", "Ávila", "Camacho", "Miguel", "Alemán", "Valdés", "Adolfo", "Ruiz", "Cortines",
    "Adolfo", "López", "Mateos", "Gustavo", "Díaz", "Ordaz", "Luis", "Echeverría", "Álvarez", "José"
];

const nFranceses = [
    "Napoleon", "Charles", "Emmanuel", "François", "Nicolas", "Jacques", "Valéry", "Georges", "Benoît", "Thierry",
    "Olivier", "Arnaud", "Sébastien", "Mathieu", "Guillaume", "Xavier", "Christophe", "Stéphane", "Laurent", "Pascal",
    "Dominique", "Hervé", "Éric", "Bruno", "Patrice", "Gilles", "Marc", "Jean", "Luc", "Pierre",
    "Alain", "Michel", "Bernard", "Guy", "Denis", "Christian", "Patrick", "Gérard", "Franck", "Serge",
    "Brigitte", "Carla", "Cécilia", "Bernadette", "Danielle", "Yvonne", "Marie", "Claude", "Françoise", "Edith",
    "Simone", "Coco", "Marguerite", "George", "Sand", "Colette", "Olympe", "Louise", "Élisabeth", "Émilie",
    "Sophie", "Isabelle", "Juliette", "Catherine", "Nathalie", "Sandrine", "Valérie", "Emmanuelle", "Audrey", "Marion",
    "Léa", "Adèle", "Melanie", "Bérénice", "Eva", "Vanessa", "Charlotte", "Clemence", "Julie", "Anouk",
    "Blandine", "Camille", "Clara", "Diane", "Elsa", "Flora", "Gaëlle", "Hélène", "Inès", "Jeanne",
    "Laure", "Manon", "Noémie", "Océane", "Pauline", "Quitterie", "Rosalie", "Solène", "Tiphaine", "Ursule"
];

function generar() {
    var opcion = document.getElementById("opcion").value;
    switch (opcion) {
        case "1": generarSQL(); break;
        case "2": generarSQL(); break;
        case "3": generarSQLCSV(); break;
        case "4": generarJSON(); break;
    }
}

function generarSQL() {
    salida = "INSERT INTO alumnos VALUES \n";
    var id_val = 224250000;
    var total = document.getElementById('registros').value;

    for (let k = 0; k < total; k++) {
        let a1 = aMexicanos[Math.floor(Math.random() * aMexicanos.length)];
        let a2 = aRusos[Math.floor(Math.random() * aRusos.length)];
        let extra = Math.random() < 0.5;
        let s_ape = (a2 === "NULL") ? "NULL" : `UPPER('${a2}')`;

        let nom = nMexicanos[Math.floor(Math.random() * nMexicanos.length)];
        if (extra) nom += ` ${nFranceses[Math.floor(Math.random() * nFranceses.length)]}`;

        salida += `(${id_val + k}, UPPER('${a1}'), ${s_ape}, '${nom}', 'u${id_val + k}@dominio.com')${k == total - 1 ? ";" : ",\n"}`;
    }
    document.getElementById("salida").innerHTML = salida;
}

function generarSQLCSV() {
    salida = "id, ape1, ape2, nombre, mail\n";
    var id_val = 224250000;
    var total = document.getElementById('registros').value;

    for (let k = 0; k < total; k++) {
        let a1 = aMexicanos[Math.floor(Math.random() * aMexicanos.length)];
        let a2 = aRusos[Math.floor(Math.random() * aRusos.length)];
        let nom = nMexicanos[Math.floor(Math.random() * nMexicanos.length)];
        if (Math.random() < 0.5) nom += ` ${nFranceses[Math.floor(Math.random() * nFranceses.length)]}`;
        
        salida += `${id_val + k},${a1},${a2},${nom},u${id_val + k}@dominio.com\n`;
    }
    document.getElementById("salida").innerHTML = salida;
}

function generarJSON() {
    salida = "[\n"; 
    var id_val = 224250000;
    var total = document.getElementById('registros').value;

    for (let k = 0; k < total; k++) {
        let a1 = aMexicanos[Math.floor(Math.random() * aMexicanos.length)];
        let a2 = aRusos[Math.floor(Math.random() * aRusos.length)];
        let nom = nMexicanos[Math.floor(Math.random() * nMexicanos.length)];
        if (Math.random() < 0.5) nom += ` ${nFranceses[Math.floor(Math.random() * nFranceses.length)]}`;

        salida += `  {\n    "id": ${id_val + k},\n    "ape1": "${a1}",\n    "ape2": "${a2}",\n    "nombre": "${nom}",\n    "mail": "u${id_val + k}@dominio.com"\n  }${k == total - 1 ? "" : ","}\n`;
    }
    salida += "]";
    document.getElementById("salida").innerHTML = salida;
}

function guardarArchivo() {
    var var1 = document.createElement("a");
    var1.setAttribute("href", "data:text/plain;charset=UTF-8," + encodeURIComponent(salida));
    var opcion = document.getElementById("opcion").value;
 
    switch (opcion) {
        case "1": var1.setAttribute("download", "data.sql"); break;
        case "2": var1.setAttribute("download", "data.sql"); break;
        case "3": var1.setAttribute("download", "data.csv"); break;
        case "4": var1.setAttribute("download", "data.json"); break;
    }
    var1.style.display = "none";
    document.body.appendChild(var1);
    var1.click();
    document.body.removeChild(var1);
}