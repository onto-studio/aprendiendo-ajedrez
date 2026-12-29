// Final 21: Torre contra peón: lo básico. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f21",
  "numero": 21,
  "titulo": "Torre contra peón: lo básico",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Torre contra peón: lo básico",
      "texto": "La torre gana si tu rey llega a tiempo a ayudarla.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "4R3/8/7K/8/1kp5/8/8/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Su peón corre hacia c1.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "c4",
                "c1"
              ]
            },
            {
              "marcar": [
                "c1"
              ],
              "tipo": "objetivo"
            }
          ]
        },
        {
          "di": "Tu rey está lejos y tiene que bajar.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "h6",
                "g5"
              ]
            },
            {
              "flecha": [
                "g5",
                "f4"
              ]
            },
            {
              "flecha": [
                "f4",
                "e3"
              ]
            }
          ]
        },
        {
          "di": "La torre va a c8, detrás del peón, y entre los dos lo atrapan.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "h6",
                "g5"
              ]
            },
            {
              "mover": [
                "c4",
                "c3"
              ]
            },
            {
              "mover": [
                "g5",
                "f4"
              ]
            },
            {
              "mover": [
                "c3",
                "c2"
              ]
            },
            {
              "mover": [
                "e8",
                "c8"
              ]
            },
            {
              "marcar": "linea:c8-c2",
              "tipo": "luz"
            }
          ]
        },
        {
          "di": "Recuerda: acerca tu rey: la torre sola no basta.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "h6",
                "g5"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f21-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "4R3/8/7K/8/1kp5/8/8/8 w - - 0 1",
        "objetivo": "llega",
        "pieza": "h6",
        "destino": "g5",
        "solucion": [
          "h6g5"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu rey va a g5.",
        "pistas": {
          "no-cumple-objetivo": "Acerca tu rey: la torre sola no basta.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f21-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "2R5/8/8/8/5K2/1k6/2p5/8 w - - 2 4",
        "objetivo": "llega",
        "pieza": "f4",
        "destino": "e3",
        "solucion": [
          "f4e3"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu rey va a e3.",
        "pistas": {
          "no-cumple-objetivo": "Acerca tu rey: la torre sola no basta.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f21-e3",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "2R5/8/8/8/8/4K3/1kp5/8 w - - 4 5",
        "objetivo": "llega",
        "pieza": "e3",
        "destino": "d2",
        "solucion": [
          "e3d2"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu rey va a d2.",
        "pistas": {
          "no-cumple-objetivo": "Acerca tu rey: la torre sola no basta.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f21-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "4R3/8/7K/8/1kp5/8/8/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Kg5 c3",
          "di": "Tu rey va a g5. Es la única que gana. El peón rival va a c3.",
          "hacer": [
            {
              "flecha": [
                "h6",
                "g5"
              ]
            }
          ]
        },
        {
          "san": "Kf4 c2",
          "di": "Tu rey va a f4. El peón rival va a c2.",
          "hacer": [
            {
              "flecha": [
                "g5",
                "f4"
              ]
            }
          ]
        },
        {
          "san": "Rc8 Kb3",
          "di": "Tu torre va a c8. El rey rival va a b3.",
          "hacer": [
            {
              "flecha": [
                "e8",
                "c8"
              ]
            }
          ]
        },
        {
          "san": "Ke3 Kb2",
          "di": "Tu rey va a e3. Es la única que gana. El rey rival va a b2.",
          "hacer": [
            {
              "flecha": [
                "f4",
                "e3"
              ]
            }
          ]
        },
        {
          "san": "Kd2",
          "di": "Tu rey va a d2. Es la única que gana. Acerca tu rey: la torre sola no basta.",
          "hacer": [
            {
              "flecha": [
                "e3",
                "d2"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f21-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "4R3/8/7K/8/1kp5/8/8/8 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
