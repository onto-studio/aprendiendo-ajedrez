// Final 3: Las casillas clave. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f03",
  "numero": 3,
  "titulo": "Las casillas clave",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Las casillas clave",
      "texto": "Si tu rey pisa una casilla clave delante del peón, el peón corona.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "5k2/8/4K3/5P2/8/8/8/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Estas son las casillas clave del peón de f5.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "e6",
                "f6",
                "g6",
                "e7",
                "f7",
                "g7"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Tu rey ya pisa una: el peón va a coronar.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "e6",
                "f6",
                "g6",
                "e7",
                "f7",
                "g7"
              ],
              "tipo": "zona"
            },
            {
              "marcar": [
                "e6"
              ],
              "tipo": "sol"
            },
            {
              "flecha": [
                "f5",
                "f8"
              ]
            }
          ]
        },
        {
          "di": "Primero avanza el rey y abre el camino; el peón va detrás.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "e6",
                "f6"
              ]
            },
            {
              "mover": [
                "f8",
                "e8"
              ]
            },
            {
              "mover": [
                "f6",
                "g7"
              ]
            },
            {
              "flecha": [
                "f5",
                "f8"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: primero avanza el rey, después el peón.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "e6",
                "f6"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f03-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "5k2/8/4K3/5P2/8/8/8/8 w - - 0 1",
        "objetivo": "llega",
        "pieza": "e6",
        "destino": "f6",
        "solucion": [
          "e6f6"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu rey va a f6.",
        "pistas": {
          "no-cumple-objetivo": "Primero avanza el rey, después el peón.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f03-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "5k2/8/4K3/5P2/8/8/8/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Kf6 Ke8",
          "di": "Tu rey va a f6. Es la única que gana. El rey rival va a e8.",
          "hacer": [
            {
              "flecha": [
                "e6",
                "f6"
              ]
            }
          ]
        },
        {
          "san": "Kg7 Ke7",
          "di": "Tu rey va a g7. El rey rival va a e7.",
          "hacer": [
            {
              "flecha": [
                "f6",
                "g7"
              ]
            }
          ]
        },
        {
          "san": "f6+ Ke6",
          "di": "Tu peón va a f6 y da jaque. El rey rival va a e6.",
          "hacer": [
            {
              "flecha": [
                "f5",
                "f6"
              ]
            }
          ]
        },
        {
          "san": "f7 Kd5",
          "di": "Tu peón va a f7. El rey rival va a d5. Primero avanza el rey, después el peón.",
          "hacer": [
            {
              "flecha": [
                "f6",
                "f7"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f03-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "5k2/8/4K3/5P2/8/8/8/8 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
