// Final 8: Caballo contra torre. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f08",
  "numero": 8,
  "titulo": "Caballo contra torre",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Caballo contra torre",
      "texto": "El caballo aguanta contra la torre si no se separa de su rey.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/8/8/8/8/3k4/r7/3NK3 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Tu caballo está pegado a tu rey y se protegen.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "d1",
                "e1"
              ],
              "tipo": "zona"
            },
            {
              "flecha": [
                "e1",
                "d1"
              ]
            }
          ]
        },
        {
          "di": "Con jaque en f2 sacas a su rey de encima.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "d1",
                "f2"
              ]
            },
            {
              "flecha": [
                "f2",
                "d3"
              ]
            }
          ]
        },
        {
          "di": "El caballo vuelve siempre cerca: si se aleja, la torre lo caza.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "d2",
                "e2",
                "f1",
                "f2"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Recuerda: rey y caballo juntitos: así no te cazan el caballo.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "d1",
                "f2"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f08-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/8/8/8/3k4/r7/3NK3 w - - 0 1",
        "objetivo": "llega",
        "pieza": "d1",
        "destino": "f2",
        "solucion": [
          "d1f2"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu caballo va a f2 y da jaque.",
        "pistas": {
          "no-cumple-objetivo": "Rey y caballo juntitos: así no te cazan el caballo.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f08-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/8/8/8/2N2k2/2r5/4K3 w - - 6 4",
        "objetivo": "llega",
        "pieza": "c3",
        "destino": "d1",
        "solucion": [
          "c3d1"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu caballo va a d1.",
        "pistas": {
          "no-cumple-objetivo": "Rey y caballo juntitos: así no te cazan el caballo.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f08-e3",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/8/8/8/5k2/7r/3N1K2 w - - 10 6",
        "objetivo": "llega",
        "pieza": "f1",
        "destino": "e1",
        "solucion": [
          "f1e1"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu rey va a e1.",
        "pistas": {
          "no-cumple-objetivo": "Rey y caballo juntitos: así no te cazan el caballo.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f08-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/8/8/8/8/3k4/r7/3NK3 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Nf2+ Ke3",
          "di": "Tu caballo va a f2 y da jaque. Es la única que salva. El rey rival va a e3.",
          "hacer": [
            {
              "flecha": [
                "d1",
                "f2"
              ]
            }
          ]
        },
        {
          "san": "Nd1+ Kf3",
          "di": "Tu caballo va a d1 y da jaque. El rey rival va a f3.",
          "hacer": [
            {
              "flecha": [
                "f2",
                "d1"
              ]
            }
          ]
        },
        {
          "san": "Nc3 Rc2",
          "di": "Tu caballo va a c3. La torre rival va a c2.",
          "hacer": [
            {
              "flecha": [
                "d1",
                "c3"
              ]
            }
          ]
        },
        {
          "san": "Nd1 Re2+",
          "di": "Tu caballo va a d1. Es la única que salva. La torre rival va a e2 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "c3",
                "d1"
              ]
            }
          ]
        },
        {
          "san": "Kf1 Rh2",
          "di": "Tu rey va a f1. La torre rival va a h2.",
          "hacer": [
            {
              "flecha": [
                "e1",
                "f1"
              ]
            }
          ]
        },
        {
          "san": "Ke1 Rc2",
          "di": "Tu rey va a e1. Es la única que salva. La torre rival va a c2.",
          "hacer": [
            {
              "flecha": [
                "f1",
                "e1"
              ]
            }
          ]
        },
        {
          "san": "Kf1",
          "di": "Tu rey va a f1. Es la única que salva. Rey y caballo juntitos: así no te cazan el caballo.",
          "hacer": [
            {
              "flecha": [
                "e1",
                "f1"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f08-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/8/8/8/8/3k4/r7/3NK3 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
