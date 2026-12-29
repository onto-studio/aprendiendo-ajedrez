// Final 24: El rey en un costado. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f24",
  "numero": 24,
  "titulo": "El rey en un costado",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "El rey en un costado",
      "texto": "El rey que se pone en medio del camino empuja y estorba al otro.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/8/8/7K/3pk3/8/8/3R4 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Su peón baja por la columna d; tu torre lo espera al final.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "d4",
                "d1"
              ]
            },
            {
              "marcar": "linea:d1-d4",
              "tipo": "luz"
            }
          ]
        },
        {
          "di": "Tu rey se acerca por g4 y g3.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "g4",
                "g3"
              ],
              "tipo": "zona"
            },
            {
              "flecha": [
                "h5",
                "g4"
              ]
            }
          ]
        },
        {
          "di": "Cuando el peón avance, jaque en e1 y tu rey se pone al lado.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "h5",
                "g4"
              ]
            },
            {
              "mover": [
                "e4",
                "e3"
              ]
            },
            {
              "mover": [
                "g4",
                "g3"
              ]
            },
            {
              "mover": [
                "d4",
                "d3"
              ]
            },
            {
              "mover": [
                "d1",
                "e1"
              ]
            },
            {
              "flecha": [
                "e1",
                "e3"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: mete tu rey entre el rey rival y la zona donde quiere estar.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "h5",
                "g4"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f24-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/8/8/8/3pk1K1/8/3R4 w - - 0 3",
        "objetivo": "llega",
        "pieza": "d1",
        "destino": "e1",
        "solucion": [
          "d1e1"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu torre va a e1 y da jaque.",
        "pistas": {
          "no-cumple-objetivo": "Mete tu rey entre el rey rival y la zona donde quiere estar.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f24-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/8/8/7K/3pk3/8/8/3R4 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Kg4 Ke3",
          "di": "Tu rey va a g4. El rey rival va a e3.",
          "hacer": [
            {
              "flecha": [
                "h5",
                "g4"
              ]
            }
          ]
        },
        {
          "san": "Kg3 d3",
          "di": "Tu rey va a g3. El peón rival va a d3.",
          "hacer": [
            {
              "flecha": [
                "g4",
                "g3"
              ]
            }
          ]
        },
        {
          "san": "Re1+ Kd2",
          "di": "Tu torre va a e1 y da jaque. Es la única que gana. El rey rival va a d2.",
          "hacer": [
            {
              "flecha": [
                "d1",
                "e1"
              ]
            }
          ]
        },
        {
          "san": "Kf2 Kc3",
          "di": "Tu rey va a f2. El rey rival va a c3. Mete tu rey entre el rey rival y la zona donde quiere estar.",
          "hacer": [
            {
              "flecha": [
                "g3",
                "f2"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f24-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/8/8/7K/3pk3/8/8/3R4 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
