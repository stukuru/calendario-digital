"""
generar_eventos.py
-------------------
Script en Python para generar, al azar, las fechas importantes del calendario
escolar (una o dos por mes) y exportarlas como un archivo JSON.

Ahora también levanta un servidor Flask para poder visualizar la página
web (index.html) en el navegador, en reemplazo de Live Server.

Uso:
    python generar_eventos.py

Esto crea el archivo "eventos.json" y luego inicia el servidor en
http://127.0.0.1:5000
"""

import json
import random
from flask import Flask, render_template  # NUEVO

MESES = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
          "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"]

DIAS_POR_MES = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]

TIPOS_DE_EVENTO = [
    ("Convivencia de curso", "Patio central", "Actividad recreativa para fortalecer la integración entre estudiantes."),
    ("Salida pedagógica", "Por confirmar", "Visita educativa relacionada con la unidad curricular del mes."),
    ("Feriado", "—", "No hay clases."),
    ("Reunión de apoderados", "Gimnasio", "Encuentro informativo con las familias del colegio."),
    ("Aniversario del colegio", "Gimnasio", "Celebración anual con actividades artísticas y deportivas."),
    ("Celebración de Fiestas Patrias", "Multicancha", "Actividades tradicionales, bailes típicos y gastronomía chilena."),
    ("Feria de ciencias y artes", "Gimnasio", "Exposición de proyectos elaborados por los estudiantes."),
]

random.seed()  # usa una semilla distinta cada vez que se ejecuta

app = Flask(__name__)  # NUEVO


def generar_eventos_del_anio():
    eventos = {}
    for mes_index, dias_en_mes in enumerate(DIAS_POR_MES):
        cantidad = random.randint(1, 2)  # 1 o 2 eventos marcados por mes
        dias_elegidos = random.sample(range(1, dias_en_mes + 1), cantidad)
        for dia in dias_elegidos:
            titulo, lugar, descripcion = random.choice(TIPOS_DE_EVENTO)
            clave = f"{mes_index}-{dia}"
            eventos[clave] = {
                "title": titulo,
                "time": "10:00 AM" if titulo != "Feriado" else "Todo el día",
                "location": lugar,
                "desc": descripcion,
            }
    return eventos


@app.route("/")  # NUEVO
def index():  # NUEVO
    return render_template("index.html")  # NUEVO


if __name__ == "__main__":
    eventos = generar_eventos_del_anio()
    with open("eventos.json", "w", encoding="utf-8") as f:
        json.dump(eventos, f, ensure_ascii=False, indent=2)
    print(f"Se generaron {len(eventos)} fechas importantes en 'eventos.json'.")
    app.run(host='0.0.0.0', port=5000)