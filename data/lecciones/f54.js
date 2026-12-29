// Final 54: El lado largo. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f54",
  "numero": 54,
  "titulo": "El lado largo",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "El lado largo",
      "texto": "Para dar jaques de lado, la torre necesita mucho espacio.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "5r2/R7/8/8/8/8/4p1K1/4k3 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Su peón está por coronar en e1.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "e2",
                "e1"
              ]
            },
            {
              "marcar": [
                "e1"
              ],
              "tipo": "objetivo"
            }
          ]
        },
        {
          "di": "Jaque de lado desde lejos.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "a7",
                "a1"
              ]
            },
            {
              "flecha": [
                "a1",
                "e1"
              ]
            }
          ]
        },
        {
          "di": "Todo este espacio es el lado largo: aquí trabaja tu torre.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "a1",
                "a2",
                "a3",
                "a4",
                "b1",
                "b2",
                "b3",
                "b4"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Recuerda: el rey al lado corto, la torre al lado largo.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "a7",
                "a1"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f54-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "5r2/R7/8/8/8/8/4p1K1/4k3 w - - 0 1",
        "objetivo": "llega",
        "pieza": "a7",
        "destino": "a1",
        "solucion": [
          "a7a1"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu torre va a a1 y da jaque.",
        "pistas": {
          "no-cumple-objetivo": "El rey al lado corto, la torre al lado largo.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f54-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "5r2/8/8/8/8/8/3kp1K1/R7 w - - 2 2",
        "objetivo": "llega",
        "pieza": "a1",
        "destino": "a2",
        "solucion": [
          "a1a2"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu torre va a a2 y da jaque.",
        "pistas": {
          "no-cumple-objetivo": "El rey al lado corto, la torre al lado largo.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f54-e3",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "5r2/8/8/8/8/8/R3p1K1/3k4 w - - 4 3",
        "objetivo": "llega",
        "pieza": "a2",
        "destino": "a1",
        "solucion": [
          "a2a1"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu torre va a a1 y da jaque.",
        "pistas": {
          "no-cumple-objetivo": "El rey al lado corto, la torre al lado largo.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f54-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "5r2/R7/8/8/8/8/4p1K1/4k3 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Ra1+ Kd2",
          "di": "Tu torre va a a1 y da jaque. Es la única que salva. El rey rival va a d2.",
          "hacer": [
            {
              "flecha": [
                "a7",
                "a1"
              ]
            }
          ]
        },
        {
          "san": "Ra2+ Kd1",
          "di": "Tu torre va a a2 y da jaque. Es la única que salva. El rey rival va a d1.",
          "hacer": [
            {
              "flecha": [
                "a1",
                "a2"
              ]
            }
          ]
        },
        {
          "san": "Ra1+ Kc2",
          "di": "Tu torre va a a1 y da jaque. Es la única que salva. El rey rival va a c2.",
          "hacer": [
            {
              "flecha": [
                "a2",
                "a1"
              ]
            }
          ]
        },
        {
          "san": "Ra2+ Kd3",
          "di": "Tu torre va a a2 y da jaque. Es la única que salva. El rey rival va a d3.",
          "hacer": [
            {
              "flecha": [
                "a1",
                "a2"
              ]
            }
          ]
        },
        {
          "san": "Ra3+ Kc4",
          "di": "Tu torre va a a3 y da jaque. Es la única que salva. El rey rival va a c4.",
          "hacer": [
            {
              "flecha": [
                "a2",
                "a3"
              ]
            }
          ]
        },
        {
          "san": "Re3",
          "di": "Tu torre va a e3. El rey al lado corto, la torre al lado largo.",
          "hacer": [
            {
              "flecha": [
                "a3",
                "e3"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f54-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "5r2/R7/8/8/8/8/4p1K1/4k3 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
