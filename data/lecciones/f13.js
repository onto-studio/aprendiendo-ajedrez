// Final 13: La barrera contra el rey. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f13",
  "numero": 13,
  "titulo": "La barrera contra el rey",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "La barrera contra el rey",
      "texto": "El caballo y el rincón pueden encerrar al rey rival aunque su peón avance.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "K7/8/8/5N2/8/3k3p/8/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "El caballo en g3 cierra el paso de su rey.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "f5",
                "g3"
              ]
            },
            {
              "marcar": [
                "e2",
                "e4",
                "f1",
                "f5",
                "h1",
                "h5"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Aunque el peón llegue a h2, tu caballo puede frenarlo en h1.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "f5",
                "g3"
              ]
            },
            {
              "mover": [
                "h3",
                "h2"
              ]
            },
            {
              "flecha": [
                "g3",
                "h1"
              ]
            }
          ]
        },
        {
          "di": "Al final tu rey llega a f2 y deja encerrado al suyo en la esquina.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "f2"
              ],
              "tipo": "objetivo"
            },
            {
              "marcar": [
                "g1",
                "g2"
              ],
              "tipo": "x"
            }
          ]
        },
        {
          "di": "Recuerda: no persigas: coloca el caballo donde cierre el paso.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "f5",
                "g3"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f13-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "K7/8/8/5N2/8/3k3p/8/8 w - - 0 1",
        "objetivo": "llega",
        "pieza": "f5",
        "destino": "g3",
        "solucion": [
          "f5g3"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu caballo va a g3.",
        "pistas": {
          "no-cumple-objetivo": "No persigas: coloca el caballo donde cierre el paso.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f13-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/8/2K5/5k2/6N1/7p/8 w - - 6 5",
        "objetivo": "llega",
        "pieza": "g3",
        "destino": "h1",
        "solucion": [
          "g3h1"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu caballo va a h1.",
        "pistas": {
          "no-cumple-objetivo": "No persigas: coloca el caballo donde cierre el paso.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f13-e3",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/8/2K5/8/5k2/7p/7N w - - 8 6",
        "objetivo": "llega",
        "pieza": "c5",
        "destino": "d4",
        "solucion": [
          "c5d4"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu rey va a d4.",
        "pistas": {
          "no-cumple-objetivo": "No persigas: coloca el caballo donde cierre el paso.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f13-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "K7/8/8/5N2/8/3k3p/8/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Ng3 h2",
          "di": "Tu caballo va a g3. Es la única que salva. El peón rival va a h2.",
          "hacer": [
            {
              "flecha": [
                "f5",
                "g3"
              ]
            }
          ]
        },
        {
          "san": "Kb7 Kd4",
          "di": "Tu rey va a b7. El rey rival va a d4.",
          "hacer": [
            {
              "flecha": [
                "a8",
                "b7"
              ]
            }
          ]
        },
        {
          "san": "Kc6 Ke5",
          "di": "Tu rey va a c6. El rey rival va a e5.",
          "hacer": [
            {
              "flecha": [
                "b7",
                "c6"
              ]
            }
          ]
        },
        {
          "san": "Kc5 Kf4",
          "di": "Tu rey va a c5. El rey rival va a f4.",
          "hacer": [
            {
              "flecha": [
                "c6",
                "c5"
              ]
            }
          ]
        },
        {
          "san": "Nh1 Kf3",
          "di": "Tu caballo va a h1. Es la única que salva. El rey rival va a f3.",
          "hacer": [
            {
              "flecha": [
                "g3",
                "h1"
              ]
            }
          ]
        },
        {
          "san": "Kd4 Kg2",
          "di": "Tu rey va a d4. Es la única que salva. El rey rival va a g2.",
          "hacer": [
            {
              "flecha": [
                "c5",
                "d4"
              ]
            }
          ]
        },
        {
          "san": "Ke3 Kxh1",
          "di": "Tu rey va a e3. Es la única que salva. El rey rival come en h1.",
          "hacer": [
            {
              "flecha": [
                "d4",
                "e3"
              ]
            }
          ]
        },
        {
          "san": "Kf2",
          "di": "Tu rey va a f2. Es la única que salva. No persigas: coloca el caballo donde cierre el paso.",
          "hacer": [
            {
              "flecha": [
                "e3",
                "f2"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f13-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "K7/8/8/5N2/8/3k3p/8/8 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
