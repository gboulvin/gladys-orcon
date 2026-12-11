# Orcon

Controle su ventilación Orcon MVS desde Gladys, totalmente en su red local.

## Requisitos

La unidad debe estar controlada por un controlador ESPHome (por ejemplo la placa OrconWifiController) con el componente `web_server` activado y una entidad `fan` (velocidades 1 a 3). La integración se comunica con él por HTTP en su red: sin nube ni cuenta.

## Instalación

1. En Gladys, abra **Integraciones** y luego la tienda de integraciones externas.
2. Busque **Orcon** y haga clic en **Instalar**.
3. Espere a que arranque el contenedor.

## Configuración

En la pestaña **Configuración**, introduzca la **dirección del controlador** (IP o nombre de host) y, si es distinto, el **id de la entidad del ventilador** (por defecto `orcon_ventilation`, URL `/fan/<id>`). Pulse **Probar la conexión** para comprobarlo.

## Uso

En la pestaña Descubrimiento, añada el dispositivo **Orcon ventilation**: una función _Velocidad_ de 0 (apagado) a 3, legible y controlable, actualizada en el intervalo elegido (mínimo un minuto).

## Escenas y paneles

- Disparador **Velocidad de ventilación modificada**: se emite cuando cambia la velocidad (mando, escena, panel); filtro por la nueva velocidad; variables `speed` y `previous_speed`.
- Acción **Ajustar la velocidad de ventilación**: apagado o velocidad 1 a 3; salida `speed`.
- Acción **Leer la velocidad de ventilación**: lee la unidad ahora; salida `speed`.
- Widget **Ventilación**: velocidad actual y botones Apagado, 1, 2, 3.

## Ayuda

¿Una pregunta o un problema? Pregunte en el [foro de la comunidad de Gladys](https://community.gladysassistant.com) o abra una incidencia en el [repositorio de GitHub](https://github.com/gboulvin/gladys-orcon/issues).
