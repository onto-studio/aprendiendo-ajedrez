// Final 89: Peón pasado protegido. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f89",
  "numero": 89,
  "titulo": "Peón pasado protegido",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Peón pasado protegido",
      "texto": "Un peón pasado protegido obliga al rey a vigilarlo.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/8/4k3/6p1/1P2KpP1/8/8/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Su peón f4 es pasado y está protegido.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "f4",
                "f1"
              ]
            },
            {
              "flecha": [
                "g5",
                "f4"
              ]
            }
          ]
        },
        {
          "di": "Este es su cuadrado: tu rey no debe salir de ahí.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "c1",
                "c2",
                "c3",
                "c4",
                "d1",
                "d2",
                "d3",
                "d4",
                "e1",
                "e2",
                "e3",
                "e4",
                "f1",
                "f2",
                "f3",
                "f4"
              ],
              "tipo": "zona"
            },
            {
              "marcar": [
                "e4"
              ],
              "tipo": "sol"
            }
          ]
        },
        {
          "di": "Desde dentro puedes comer lo que te dejen: son tablas.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "c1",
                "c2",
                "c3",
                "c4",
                "d1",
                "d2",
                "d3",
                "d4",
                "e1",
                "e2",
                "e3",
                "e4",
                "f1",
                "f2",
                "f3",
                "f4"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Recuerda: aquí se defiende quedándose cerca del cuadrado.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "e4",
                "d4"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f89-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/4k3/6p1/1P2KpP1/8/8/8 w - - 0 1",
        "objetivo": "llega",
        "pieza": "e4",
        "destino": "d4",
        "solucion": [
          "e4d4"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu rey va a d4.",
        "pistas": {
          "no-cumple-objetivo": "Aquí se defiende quedándose cerca del cuadrado.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f89-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/3k4/6p1/1P1K1pP1/8/8/8 w - - 2 2",
        "objetivo": "llega",
        "pieza": "d4",
        "destino": "e4",
        "solucion": [
          "d4e4"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu rey va a e4.",
        "pistas": {
          "no-cumple-objetivo": "Aquí se defiende quedándose cerca del cuadrado.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f89-e3",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/2k5/6p1/1P2KpP1/8/8/8 w - - 4 3",
        "objetivo": "llega",
        "pieza": "e4",
        "destino": "d4",
        "solucion": [
          "e4d4"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu rey va a d4.",
        "pistas": {
          "no-cumple-objetivo": "Aquí se defiende quedándose cerca del cuadrado.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f89-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/8/4k3/6p1/1P2KpP1/8/8/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Kd4 Kd6",
          "di": "Tu rey va a d4. Es la única que salva. El rey rival va a d6.",
          "hacer": [
            {
              "flecha": [
                "e4",
                "d4"
              ]
            }
          ]
        },
        {
          "san": "Ke4 Kc6",
          "di": "Tu rey va a e4. Es la única que salva. El rey rival va a c6.",
          "hacer": [
            {
              "flecha": [
                "d4",
                "e4"
              ]
            }
          ]
        },
        {
          "san": "Kd4 Kb5",
          "di": "Tu rey va a d4. Es la única que salva. El rey rival va a b5.",
          "hacer": [
            {
              "flecha": [
                "e4",
                "d4"
              ]
            }
          ]
        },
        {
          "san": "Kc3 Ka4",
          "di": "Tu rey va a c3. Es la única que salva. El rey rival va a a4.",
          "hacer": [
            {
              "flecha": [
                "d4",
                "c3"
              ]
            }
          ]
        },
        {
          "san": "Kc4 f3",
          "di": "Tu rey va a c4. Es la única que salva. El peón rival va a f3.",
          "hacer": [
            {
              "flecha": [
                "c3",
                "c4"
              ]
            }
          ]
        },
        {
          "san": "Kd3 Kxb4",
          "di": "Tu rey va a d3. Es la única que salva. El rey rival come en b4.",
          "hacer": [
            {
              "flecha": [
                "c4",
                "d3"
              ]
            }
          ]
        },
        {
          "san": "Ke3 Kc4",
          "di": "Tu rey va a e3. El rey rival va a c4.",
          "hacer": [
            {
              "flecha": [
                "d3",
                "e3"
              ]
            }
          ]
        },
        {
          "san": "Kxf3 Kd4",
          "di": "Tu rey come en f3. El rey rival va a d4. Aquí se defiende quedándose cerca del cuadrado.",
          "hacer": [
            {
              "flecha": [
                "e3",
                "f3"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f89-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/8/4k3/6p1/1P2KpP1/8/8/8 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
