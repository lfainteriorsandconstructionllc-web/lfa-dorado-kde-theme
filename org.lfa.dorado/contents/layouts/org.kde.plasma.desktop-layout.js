// Dock estilo Deepin ("modo moda") con el logo de LFA: flotante, centrado abajo, del tamaño de su contenido
// Usa únicamente widgets nativos de KDE Plasma 6 para máxima estabilidad en KDE Neon y otras distribuciones.

var desktopsArray = desktopsForActivity(currentActivity())
for (var j = 0; j < desktopsArray.length; j++) {
    desktopsArray[j].wallpaperPlugin = "org.lfa.weatherlandscape"
}

var panel = new Panel
panel.location = "bottom"
panel.height = 70
panel.floating = true
panel.alignment = "center"
panel.lengthMode = "fit"
panel.hiding = "dodgewindows"
panel.opacity = "translucent"

// Lanzador nativo de KDE (Application Dashboard; respaldo a Kickoff si no está disponible)
var launcherId = knownWidgetTypes.indexOf("org.kde.plasma.kickerdash") >= 0
    ? "org.kde.plasma.kickerdash"
    : "org.kde.plasma.kickoff"
var launcher = panel.addWidget(launcherId)
if (launcher) {
    launcher.currentConfigGroup = ["General"]
    launcher.writeConfig("icon", "lfa-boton")
    launcher.writeConfig("showRecentApps", false)
    launcher.writeConfig("showRecentDocs", false)
    launcher.globalShortcut = "Alt+F1"
}

// Gestor de tareas nativo de KDE con íconos centrados
var tasks = panel.addWidget("org.kde.plasma.icontasks")
if (tasks) {
    tasks.currentConfigGroup = ["General"]
    var launchers = ["preferred://filemanager", "preferred://browser"]
    var extra = ["lfa-ai-assistant.desktop", "org.kde.konsole.desktop", "org.kde.kate.desktop", "org.kde.discover.desktop", "systemsettings.desktop"]
    for (var i = 0; i < extra.length; i++) {
        if (applicationExists(extra[i])) {
            launchers.push("applications:" + extra[i])
        }
    }
    tasks.writeConfig("launchers", launchers)
    tasks.writeConfig("maxStripes", "1")
    tasks.writeConfig("indicateAudioStreams", "true")
}

// Zona derecha del dock: separador, bandeja del sistema, reloj y papelera
panel.addWidget("org.kde.plasma.marginsseparator")
panel.addWidget("org.kde.plasma.systemtray")
var clock = panel.addWidget("org.kde.plasma.digitalclock")
if (clock) {
    clock.currentConfigGroup = ["Appearance"]
    clock.writeConfig("autoFontAndSize", false)
    clock.writeConfig("fontSize", 11)
}
panel.addWidget("org.kde.plasma.trash")
