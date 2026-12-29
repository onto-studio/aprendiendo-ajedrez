// Final 10: Caballo contra peón en séptima. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f10",
  "numero": 10,
  "titulo": "Caballo contra peón en séptima",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Caballo contra peón en séptima",
      "texto": "El caballo puede frenar un peón a punto de coronar.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/K7/8/8/8/1k6/1N1p4/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Su peón quiere coronar en d1.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "d2",
                "d1"
              ]
            },
            {
              "marcar": [
                "d1"
              ],
              "tipo": "objetivo"
            }
          ]
        },
        {
          "di": "Pon tu caballo delante.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "b2",
                "d1"
              ]
            }
          ]
        },
        {
          "di": "Si lo atacan, salta a f2: desde ahí sigue vigilando d1.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "b2",
                "d1"
              ]
            },
            {
              "mover": [
                "b3",
                "c2"
              ]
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
                "d1"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: salta a una casilla desde la que vigiles la coronación.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "b2",
                "d1"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f10-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/K7/8/8/8/1k6/1N1p4/8 w - - 0 1",
        "objetivo": "llega",
        "pieza": "b2",
        "destino": "d1",
        "solucion": [
          "b2d1"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu caballo va a d1.",
        "pistas": {
          "no-cumple-objetivo": "Salta a una casilla desde la que vigiles la coronación.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f10-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/K7/8/8/8/8/2k2N2/3q4 w - - 0 3",
        "objetivo": "llega",
        "pieza": "f2",
        "destino": "d1",
        "solucion": [
          "f2d1"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu caballo come en d1.",
        "pistas": {
          "no-cumple-objetivo": "Salta a una casilla desde la que vigiles la coronación.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f10-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/K7/8/8/8/1k6/1N1p4/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Nd1 Kc2",
          "di": "Tu caballo va a d1. Es la única que salva. El rey rival va a c2.",
          "hacer": [
            {
              "flecha": [
                "b2",
                "d1"
              ]
            }
          ]
        },
        {
          "san": "Nf2 d1=Q",
          "di": "Tu caballo va a f2. El peón rival corona en d1.",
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
          "san": "Nxd1",
          "di": "Tu caballo come en d1. Es la única que salva. Salta a una casilla desde la que vigiles la coronación.",
          "hacer": [
            {
              "flecha": [
                "f2",
                "d1"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f10-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/K7/8/8/8/1k6/1N1p4/8 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
