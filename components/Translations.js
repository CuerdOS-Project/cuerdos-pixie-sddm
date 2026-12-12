.pragma library

var supported = ["en", "es", "fr", "ca", "pt"]

var strings = {
    en: {
        unlock: "Press any key to unlock",
        password: "Enter Password",
        numLock: "Num Lock is on",
        session: "Session"
    },
    es: {
        unlock: "Pulsa cualquier tecla para desbloquear",
        password: "Introduce la contraseña",
        numLock: "Bloq Num activado",
        session: "Sesión"
    },
    fr: {
        unlock: "Appuyez sur une touche pour déverrouiller",
        password: "Saisissez le mot de passe",
        numLock: "Verr Num activé",
        session: "Session"
    },
    ca: {
        unlock: "Premeu qualsevol tecla per desbloquejar",
        password: "Introduïu la contrasenya",
        numLock: "Bloq Num activat",
        session: "Sessió"
    },
    pt: {
        unlock: "Pressione qualquer tecla para desbloquear",
        password: "Digite a senha",
        numLock: "Num Lock ativado",
        session: "Sessão"
    }
}

var days = {
    en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    es: ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"],
    fr: ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"],
    ca: ["diumenge", "dilluns", "dimarts", "dimecres", "dijous", "divendres", "dissabte"],
    pt: ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"]
}

var months = {
    en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    es: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
    fr: ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"],
    ca: ["gener", "febrer", "març", "abril", "maig", "juny", "juliol", "agost", "setembre", "octubre", "novembre", "desembre"],
    pt: ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"]
}

function resolve(setting, systemLocale) {
    var code = (setting || "auto").toString().toLowerCase().trim()
    if (code === "auto") code = (systemLocale || "en").toString().toLowerCase()
    code = code.substring(0, 2)
    return supported.indexOf(code) !== -1 ? code : "en"
}

function tr(lang, key) {
    var table = strings[lang] || strings.en
    return table[key] !== undefined ? table[key] : strings.en[key]
}

function upperFirst(s) {
    return s.charAt(0).toUpperCase() + s.slice(1)
}

function formatDate(date, lang) {
    var day = days[lang][date.getDay()]
    var d = date.getDate()
    var month = months[lang][date.getMonth()]

    switch (lang) {
    case "es":
    case "pt":
        return upperFirst(day) + ", " + d + " de " + month
    case "fr":
        return upperFirst(day) + " " + d + " " + month
    case "ca":
        var elide = /^[aeiouh]/i.test(month)
        return upperFirst(day) + ", " + d + (elide ? " d'" : " de ") + month
    default:
        return day + ", " + month + " " + d
    }
}
