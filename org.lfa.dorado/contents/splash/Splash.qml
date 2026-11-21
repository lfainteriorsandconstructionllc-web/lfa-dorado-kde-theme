/*
    Pantalla de carga de "LFA Dorado": degradado gris pizarra y emblema dorado de LFA.
    Basada en la pantalla de carga Breeze de KDE (GPL-2.0-or-later).
*/

import QtQuick
import org.kde.kirigami as Kirigami

Rectangle {
    id: root
    gradient: Gradient {
        GradientStop { position: 0.0; color: "#2a3239" }
        GradientStop { position: 0.45; color: "#353e44" }
        GradientStop { position: 1.0; color: "#14181d" }
    }

    property int stage

    onStageChanged: {
        if (stage == 2) {
            introAnimation.running = true;
        } else if (stage == 5) {
            introAnimation.target = busyIndicator;
            introAnimation.from = 1;
            introAnimation.to = 0;
            introAnimation.running = true;
        }
    }

    Item {
        id: content
        anchors.fill: parent
        opacity: 0

        Image {
            id: logo
            readonly property real size: Kirigami.Units.gridUnit * 13

            anchors.centerIn: parent
            asynchronous: true
            source: "images/lfa-emblema.png"
            sourceSize.width: size
            sourceSize.height: size
        }

        Image {
            id: busyIndicator
            y: parent.height - (parent.height - logo.y - logo.height) / 2 - height / 2
            anchors.horizontalCenter: parent.horizontalCenter
            asynchronous: true
            source: "images/busywidget.svgz"
            sourceSize.height: Kirigami.Units.gridUnit * 2
            sourceSize.width: Kirigami.Units.gridUnit * 2
            RotationAnimator on rotation {
                from: 0
                to: 360
                duration: 2000
                loops: Animation.Infinite
                running: Kirigami.Units.longDuration > 1
            }
        }
    }

    OpacityAnimator {
        id: introAnimation
        running: false
        target: content
        from: 0
        to: 1
        duration: Kirigami.Units.veryLongDuration * 2
        easing.type: Easing.InOutQuad
    }
}
