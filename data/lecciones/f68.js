// Final 68: Rey y torre contra el peón avanzado. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f68",
  "numero": 68,
  "titulo": "Rey y torre contra el peón avanzado",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Rey y torre contra el peón avanzado",
      "texto": "Aun con el peón lejos, la defensa exige jugadas exactas.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "7R/8/8/8/p7/2r5/1k1K4/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Su peón va hacia a1.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "a4",
                "a1"
              ]
            },
            {
              "marcar": [
                "a1"
              ],
              "tipo": "objetivo"
            }
          ]
        },
        {
          "di": "Jaque en b8: su rey no puede estar cómodo.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "h8",
                "b8"
              ]
            },
            {
              "mover": [
                "c3",
                "b3"
              ]
            }
          ]
        },
        {
          "di": "Tu rey cuida c1 y c2, y la torre busca otro jaque.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "h8",
                "b8"
              ]
            },
            {
              "mover": [
                "c3",
                "b3"
              ]
            },
            {
              "mover": [
                "b8",
                "c8"
              ]
            },
            {
              "marcar": [
                "c1",
                "c2"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Recuerda: usa los jaques para que el rey rival no encuentre refugio.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "h8",
                "b8"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f68-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "7R/8/8/8/p7/2r5/1k1K4/8 w - - 0 1",
        "objetivo": "llega",
        "pieza": "h8",
        "destino": "b8",
        "solucion": [
          "h8b8"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu torre va a b8 y da jaque.",
        "pistas": {
          "no-cumple-objetivo": "Usa los jaques para que el rey rival no encuentre refugio.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f68-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "1R6/8/8/8/p7/1r6/1k1K4/8 w - - 2 2",
        "objetivo": "llega",
        "pieza": "b8",
        "destino": "c8",
        "solucion": [
          "b8c8"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu torre va a c8.",
        "pistas": {
          "no-cumple-objetivo": "Usa los jaques para que el rey rival no encuentre refugio.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f68-e3",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "2R5/8/8/8/8/pr6/1k1K4/8 w - - 0 3",
        "objetivo": "llega",
        "pieza": "c8",
        "destino": "c2",
        "solucion": [
          "c8c2"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu torre va a c2 y da jaque.",
        "pistas": {
          "no-cumple-objetivo": "Usa los jaques para que el rey rival no encuentre refugio.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f68-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "7R/8/8/8/p7/2r5/1k1K4/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Rb8+ Rb3",
          "di": "Tu torre va a b8 y da jaque. Es la única que salva. La torre rival va a b3.",
          "hacer": [
            {
              "flecha": [
                "h8",
                "b8"
              ]
            }
          ]
        },
        {
          "san": "Rc8 a3",
          "di": "Tu torre va a c8. Es la única que salva. El peón rival va a a3.",
          "hacer": [
            {
              "flecha": [
                "b8",
                "c8"
              ]
            }
          ]
        },
        {
          "san": "Rc2+ Ka1",
          "di": "Tu torre va a c2 y da jaque. Es la única que salva. El rey rival va a a1.",
          "hacer": [
            {
              "flecha": [
                "c8",
                "c2"
              ]
            }
          ]
        },
        {
          "san": "Rc1+ Ka2",
          "di": "Tu torre va a c1 y da jaque. El rey rival va a a2.",
          "hacer": [
            {
              "flecha": [
                "c2",
                "c1"
              ]
            }
          ]
        },
        {
          "san": "Rc2+ Rb2",
          "di": "Tu torre va a c2 y da jaque. La torre rival va a b2.",
          "hacer": [
            {
              "flecha": [
                "c1",
                "c2"
              ]
            }
          ]
        },
        {
          "san": "Kc1 Kb3",
          "di": "Tu rey va a c1. Es la única que salva. El rey rival va a b3.",
          "hacer": [
            {
              "flecha": [
                "d2",
                "c1"
              ]
            }
          ]
        },
        {
          "san": "Rc8 Rh2",
          "di": "Tu torre va a c8. La torre rival va a h2.",
          "hacer": [
            {
              "flecha": [
                "c2",
                "c8"
              ]
            }
          ]
        },
        {
          "san": "Rb8+ Ka2",
          "di": "Tu torre va a b8 y da jaque. Es la única que salva. El rey rival va a a2.",
          "hacer": [
            {
              "flecha": [
                "c8",
                "b8"
              ]
            }
          ]
        },
        {
          "san": "Ra8",
          "di": "Tu torre va a a8. Usa los jaques para que el rey rival no encuentre refugio.",
          "hacer": [
            {
              "flecha": [
                "b8",
                "a8"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f68-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "7R/8/8/8/p7/2r5/1k1K4/8 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
