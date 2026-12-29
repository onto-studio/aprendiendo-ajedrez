// Final 99: Dama contra torre y peón. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f99",
  "numero": 99,
  "titulo": "Dama contra torre y peón",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Dama contra torre y peón",
      "texto": "La dama gana si consigue meter a su rey.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/4k3/4p3/3r4/4K3/7Q/8/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Su torre, apoyada en el peón, forma una muralla.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "d5"
              ],
              "tipo": "x"
            },
            {
              "flecha": [
                "e6",
                "d5"
              ]
            }
          ]
        },
        {
          "di": "La dama rodea la muralla y da jaques por detrás.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "h3",
                "h7"
              ]
            }
          ]
        },
        {
          "di": "Tu rey avanza por f4 y g4 para ayudar.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "f4",
                "g4",
                "g5"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Recuerda: da jaques en zigzag y acerca tu rey.",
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
                "f4"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f99-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "8/4k3/4p3/3r4/4K3/7Q/8/8 w - - 0 1",
        "objetivo": "toca",
        "acepta": {
          "lista": [
            "e1"
          ]
        },
        "solucion": [
          "e1"
        ],
        "enunciado": "Toca la casilla donde quiere coronar el peón más avanzado.",
        "explicacion": "Esa es la casilla que hay que alcanzar o vigilar.",
        "pistas": {
          "toca-otra": "Mira bien el tablero y prueba otra casilla."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f99-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/4k3/4p3/3r4/4K3/7Q/8/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Kf4 Rf5+",
          "di": "Tu rey va a f4. La torre rival va a f5 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "e4",
                "f4"
              ]
            }
          ]
        },
        {
          "san": "Kg4 Rd5",
          "di": "Tu rey va a g4. La torre rival va a d5.",
          "hacer": [
            {
              "flecha": [
                "f4",
                "g4"
              ]
            }
          ]
        },
        {
          "san": "Qh7+ Kf6",
          "di": "Tu dama va a h7 y da jaque. El rey rival va a f6.",
          "hacer": [
            {
              "flecha": [
                "h3",
                "h7"
              ]
            }
          ]
        },
        {
          "san": "Qg8 Ke7",
          "di": "Tu dama va a g8. El rey rival va a e7.",
          "hacer": [
            {
              "flecha": [
                "h7",
                "g8"
              ]
            }
          ]
        },
        {
          "san": "Qg7+ Ke8",
          "di": "Tu dama va a g7 y da jaque. El rey rival va a e8.",
          "hacer": [
            {
              "flecha": [
                "g8",
                "g7"
              ]
            }
          ]
        },
        {
          "san": "Qf6 Kd7",
          "di": "Tu dama va a f6. El rey rival va a d7.",
          "hacer": [
            {
              "flecha": [
                "g7",
                "f6"
              ]
            }
          ]
        },
        {
          "san": "Qf7+ Kd6",
          "di": "Tu dama va a f7 y da jaque. El rey rival va a d6.",
          "hacer": [
            {
              "flecha": [
                "f6",
                "f7"
              ]
            }
          ]
        },
        {
          "san": "Qe8 Rf5",
          "di": "Tu dama va a e8. La torre rival va a f5.",
          "hacer": [
            {
              "flecha": [
                "f7",
                "e8"
              ]
            }
          ]
        },
        {
          "san": "Qd8+ Kc6",
          "di": "Tu dama va a d8 y da jaque. El rey rival va a c6.",
          "hacer": [
            {
              "flecha": [
                "e8",
                "d8"
              ]
            }
          ]
        },
        {
          "san": "Qe7 Kd5",
          "di": "Tu dama va a e7. El rey rival va a d5. Da jaques en zigzag y acerca tu rey.",
          "hacer": [
            {
              "flecha": [
                "d8",
                "e7"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f99-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/4k3/4p3/3r4/4K3/7Q/8/8 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
