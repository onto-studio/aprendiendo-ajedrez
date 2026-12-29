// Final 53: Lucena: el puente. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f53",
  "numero": 53,
  "titulo": "Lucena: el puente",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Lucena: el puente",
      "texto": "Con el peón en séptima y el rey delante, se construye un puente.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "3K4/3P1k2/8/8/8/8/2r5/4R3 w - - 1 1",
      "modo": "suelta",
      "pasos": [
        {
          "hacer": [],
          "di": "Tú juegas con blancas. Jugando bien, esto se gana."
        },
        {
          "di": "Con el peón en séptima y el rey delante, se construye un puente.",
          "hacer": []
        },
        {
          "di": "Lleva la torre a la cuarta fila para tapar los jaques.",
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
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f53-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "3K4/3P1k2/8/8/8/8/2r5/4R3 w - - 1 1",
        "objetivo": "toca",
        "acepta": {
          "lista": [
            "d8"
          ]
        },
        "solucion": [
          "d8"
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
      "id": "f53-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "3K4/3P1k2/8/8/8/8/2r5/4R3 w - - 1 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Rf1+ Kg7",
          "di": "Tu torre va a f1 y da jaque. El rey rival va a g7.",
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
          "san": "Rf4 Rc1",
          "di": "Tu torre va a f4. La torre rival va a c1.",
          "hacer": [
            {
              "flecha": [
                "f1",
                "f4"
              ]
            }
          ]
        },
        {
          "san": "Ke7 Re1+",
          "di": "Tu rey va a e7. La torre rival va a e1 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "d8",
                "e7"
              ]
            }
          ]
        },
        {
          "san": "Kd6 Rd1+",
          "di": "Tu rey va a d6. La torre rival va a d1 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "e7",
                "d6"
              ]
            }
          ]
        },
        {
          "san": "Ke6 Re1+",
          "di": "Tu rey va a e6. La torre rival va a e1 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "d6",
                "e6"
              ]
            }
          ]
        },
        {
          "san": "Kd5 Rd1+",
          "di": "Tu rey va a d5. La torre rival va a d1 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "e6",
                "d5"
              ]
            }
          ]
        },
        {
          "san": "Rd4",
          "di": "Tu torre va a d4. Lleva la torre a la cuarta fila para tapar los jaques.",
          "hacer": [
            {
              "flecha": [
                "f4",
                "d4"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f53-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "3K4/3P1k2/8/8/8/8/2r5/4R3 w - - 1 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
