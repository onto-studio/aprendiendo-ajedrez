// Final 40: Alfil contra un caballo inestable. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f40",
  "numero": 40,
  "titulo": "Alfil contra un caballo inestable",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Alfil contra un caballo inestable",
      "texto": "Un caballo sin buena casilla de apoyo se puede desalojar.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/4K3/3P1n2/3k4/8/8/2B5/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "El caballo de f6 no tiene un apoyo firme.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "f6"
              ],
              "tipo": "x"
            },
            {
              "marcar": [
                "d8"
              ],
              "tipo": "objetivo"
            }
          ]
        },
        {
          "di": "Jaque en b3 para apartar a su rey.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "c2",
                "b3"
              ]
            },
            {
              "flecha": [
                "b3",
                "d5"
              ]
            }
          ]
        },
        {
          "di": "Después persigue al caballo y avanza el peón.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "d6",
                "d8"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: persigue al caballo con el alfil y avanza.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "c2",
                "b3"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f40-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/4K3/3P1n2/3k4/8/8/2B5/8 w - - 0 1",
        "objetivo": "llega",
        "pieza": "c2",
        "destino": "b3",
        "solucion": [
          "c2b3"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu alfil va a b3 y da jaque.",
        "pistas": {
          "no-cumple-objetivo": "Persigue al caballo con el alfil y avanza.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f40-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/4K3/3P1n2/3k4/8/8/2B5/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Bb3+ Kc5",
          "di": "Tu alfil va a b3 y da jaque. Es la única que gana. El rey rival va a c5.",
          "hacer": [
            {
              "flecha": [
                "c2",
                "b3"
              ]
            }
          ]
        },
        {
          "san": "Ba2 Kc6",
          "di": "Tu alfil va a a2. El rey rival va a c6.",
          "hacer": [
            {
              "flecha": [
                "b3",
                "a2"
              ]
            }
          ]
        },
        {
          "san": "Ke6 Nh7",
          "di": "Tu rey va a e6. El caballo rival va a h7.",
          "hacer": [
            {
              "flecha": [
                "e7",
                "e6"
              ]
            }
          ]
        },
        {
          "san": "Bd5+ Kc5",
          "di": "Tu alfil va a d5 y da jaque. El rey rival va a c5.",
          "hacer": [
            {
              "flecha": [
                "a2",
                "d5"
              ]
            }
          ]
        },
        {
          "san": "Ke7 Nf6",
          "di": "Tu rey va a e7. El caballo rival va a f6.",
          "hacer": [
            {
              "flecha": [
                "e6",
                "e7"
              ]
            }
          ]
        },
        {
          "san": "Bf3 Ng8+",
          "di": "Tu alfil va a f3. El caballo rival va a g8 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "d5",
                "f3"
              ]
            }
          ]
        },
        {
          "san": "Ke6 Nf6",
          "di": "Tu rey va a e6. El caballo rival va a f6.",
          "hacer": [
            {
              "flecha": [
                "e7",
                "e6"
              ]
            }
          ]
        },
        {
          "san": "Be4",
          "di": "Tu alfil va a e4. Persigue al caballo con el alfil y avanza.",
          "hacer": [
            {
              "flecha": [
                "f3",
                "e4"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f40-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/4K3/3P1n2/3k4/8/8/2B5/8 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
