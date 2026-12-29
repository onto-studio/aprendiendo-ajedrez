// Final 31: Torre con su rey contra dos peones. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f31",
  "numero": 31,
  "titulo": "Torre con su rey contra dos peones",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Torre con su rey contra dos peones",
      "texto": "Si el rey ayuda a la torre y llega delante, frena los dos peones.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/8/8/8/4k3/3pp3/8/R3K3 w - - 1 1",
      "modo": "suelta",
      "pasos": [
        {
          "hacer": [],
          "di": "Tú juegas con blancas. Jugando bien, esto se gana."
        },
        {
          "di": "Si el rey ayuda a la torre y llega delante, frena los dos peones.",
          "hacer": []
        },
        {
          "di": "Ataca por detrás y corta al rey rival.",
          "hacer": [
            {
              "flecha": [
                "a1",
                "a8"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f31-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "8/8/8/8/4k3/3pp3/8/R3K3 w - - 1 1",
        "objetivo": "toca",
        "acepta": {
          "lista": [
            "d1",
            "e1"
          ]
        },
        "solucion": [
          "d1"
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
      "id": "f31-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/8/8/8/4k3/3pp3/8/R3K3 w - - 1 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Ra8 Kd4",
          "di": "Tu torre va a a8. El rey rival va a d4.",
          "hacer": [
            {
              "flecha": [
                "a1",
                "a8"
              ]
            }
          ]
        },
        {
          "san": "Re8 d2+",
          "di": "Tu torre va a e8. El peón rival va a d2 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "a8",
                "e8"
              ]
            }
          ]
        },
        {
          "san": "Ke2 Kd5",
          "di": "Tu rey va a e2. El rey rival va a d5.",
          "hacer": [
            {
              "flecha": [
                "e1",
                "e2"
              ]
            }
          ]
        },
        {
          "san": "Rxe3 d1=Q+",
          "di": "Tu torre come en e3. El peón rival corona en d1 y da jaque. Ataca por detrás y corta al rey rival.",
          "hacer": [
            {
              "flecha": [
                "e8",
                "e3"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f31-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/8/8/8/4k3/3pp3/8/R3K3 w - - 1 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
