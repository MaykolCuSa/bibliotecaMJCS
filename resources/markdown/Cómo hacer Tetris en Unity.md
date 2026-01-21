# Crear el juego Tetris completo en Unity

Guía completa para desarrollar el clásico juego Tetris en Unity 2D, incluyendo mecánicas de movimiento, rotación, detección de líneas completas, sistema de puntuación y generación de piezas.

## Introducción

**Tetris** es uno de los juegos más icónicos y perfectos para aprender programación de juegos. Este tutorial cubre todos los aspectos necesarios para crear una versión funcional.

**Características del juego:**

```
✅ Tablero estándar 10x20
✅ 7 piezas (tetriminos) diferentes
✅ Movimiento horizontal y rotación
✅ Caída automática y acelerada
✅ Detección de líneas completas
✅ Sistema de puntuación
✅ Game Over
✅ Próxima pieza (preview)
```

**Diagrama del tablero:**

```
┌────────────────────┐
│  NEXT: [■■]        │
│  SCORE: 0000       │
│                    │
│ ┌──────────────┐   │
│ │              │   │ ← 20 unidades
│ │              │   │   de alto
│ │      ■       │   │
│ │     ■■■      │   │
│ │              │   │
│ │  ■           │   │
│ │  ■  ■■       │   │
│ │■ ■■ ■■■      │   │
│ └──────────────┘   │
│   10 unidades      │
│   de ancho         │
└────────────────────┘
```

## Configuración inicial del proyecto

### 1. Crear proyecto Unity 2D

```
1. Abrir Unity Hub
2. New Project → 2D (Core)
3. Nombre: "TetrisGame"
4. Create Project
```

### 2. Estructura de carpetas

```
Assets/
├── Prefabs/
│   ├── Tetriminos/
│   │   ├── I_Piece.prefab
│   │   ├── O_Piece.prefab
│   │   ├── T_Piece.prefab
│   │   ├── S_Piece.prefab
│   │   ├── Z_Piece.prefab
│   │   ├── J_Piece.prefab
│   │   └── L_Piece.prefab
│   └── Square.prefab
├── Scripts/
│   ├── Tetrimino.cs
│   ├── GameManager.cs
│   ├── Board.cs
│   └── UIManager.cs
├── Sprites/
│   ├── Square.png
│   └── Background.png
└── Scenes/
    └── GameScene.unity
```

### 3. Crear sprite básico

```csharp
// Unity Editor:
// 1. GameObject → 2D Object → Sprites → Square
// 2. Renombrar a "Square"
// 3. Transform:
//    - Scale: (0.9, 0.9, 1) para separación visual
// 4. Sprite Renderer:
//    - Color: Tu elección
//    - Sorting Layer: Default
//    - Order in Layer: 0
```

## Crear las 7 piezas Tetrimino

### Configuración de cada pieza

**Pieza I (línea):**

```
    ■
    ■
    ■
    ■

Posición de cuadrados:
(0, -1), (0, 0), (0, 1), (0, 2)
Color: Cyan (#00FFFF)
```

**Pieza O (cuadrado):**

```
    ■■
    ■■

Posición de cuadrados:
(0, 0), (1, 0), (0, 1), (1, 1)
Color: Yellow (#FFFF00)
```

**Pieza T:**

```
    ■■■
     ■

Posición de cuadrados:
(-1, 0), (0, 0), (1, 0), (0, 1)
Color: Purple (#800080)
```

**Pieza S:**

```
     ■■
    ■■

Posición de cuadrados:
(0, 0), (1, 0), (-1, 1), (0, 1)
Color: Green (#00FF00)
```

**Pieza Z:**

```
    ■■
     ■■

Posición de cuadrados:
(-1, 0), (0, 0), (0, 1), (1, 1)
Color: Red (#FF0000)
```

**Pieza J:**

```
    ■
    ■■■

Posición de cuadrados:
(-1, 1), (-1, 0), (0, 0), (1, 0)
Color: Blue (#0000FF)
```

**Pieza L:**

```
      ■
    ■■■

Posición de cuadrados:
(-1, 0), (0, 0), (1, 0), (1, 1)
Color: Orange (#FFA500)
```

### Crear prefabs de piezas

```csharp
// Para cada pieza:
// 1. GameObject → Create Empty → "T_Piece"
// 2. Agregar 4 copias del sprite Square como hijos
// 3. Posicionar cada cuadrado según las coordenadas
// 4. Cambiar color en Sprite Renderer
// 5. Arrastrar al folder Prefabs/Tetriminos/
// 6. Agregar componente Rigidbody2D:
//    - Body Type: Kinematic
//    - Gravity Scale: 0
// 7. Agregar script Tetrimino.cs
```

## Script principal: Tetrimino.cs

```csharp
using UnityEngine;

/// <summary>
/// Controla el comportamiento de cada pieza Tetrimino
/// </summary>
public class Tetrimino : MonoBehaviour
{
    [Header("Configuración")]
    [SerializeField] private float caida = 0.8f;
    [SerializeField] private float caida_rapida = 0.05f;
    
    private float tiempoUltimaCaida;
    private float tiempoActualCaida;
    private bool puedeRotar = true;
    
    private Board board;
    private Vector3 puntoRotacion;

    void Start()
    {
        board = FindObjectOfType<Board>();
        tiempoActualCaida = caida;
        
        // El segundo hijo es el punto de rotación (para piezas que no sean O)
        if (transform.childCount > 1)
        {
            puntoRotacion = transform.GetChild(1).position;
        }
        
        // Validar posición inicial
        if (!ValidarMovimiento())
        {
            // Game Over - pieza no cabe en spawn
            GameManager.Instance.GameOver();
        }
    }

    void Update()
    {
        // Movimiento horizontal
        if (Input.GetKeyDown(KeyCode.LeftArrow))
        {
            MoverHorizontal(-1);
        }
        else if (Input.GetKeyDown(KeyCode.RightArrow))
        {
            MoverHorizontal(1);
        }
        
        // Rotación
        if (Input.GetKeyDown(KeyCode.UpArrow) && puedeRotar)
        {
            Rotar();
        }
        
        // Caída rápida
        if (Input.GetKey(KeyCode.DownArrow))
        {
            tiempoActualCaida = caida_rapida;
        }
        else
        {
            tiempoActualCaida = caida;
        }
        
        // Caída automática
        if (Time.time - tiempoUltimaCaida >= tiempoActualCaida)
        {
            Caer();
            tiempoUltimaCaida = Time.time;
        }
        
        // Drop instantáneo (opcional)
        if (Input.GetKeyDown(KeyCode.Space))
        {
            DropInstantaneo();
        }
    }

    /// <summary>
    /// Mueve la pieza horizontalmente
    /// </summary>
    void MoverHorizontal(int direccion)
    {
        transform.position += new Vector3(direccion, 0, 0);
        
        if (!ValidarMovimiento())
        {
            // Revertir movimiento
            transform.position -= new Vector3(direccion, 0, 0);
        }
        else
        {
            // Sonido de movimiento (opcional)
            // AudioManager.Instance.PlayMove();
        }
    }

    /// <summary>
    /// Hace caer la pieza una unidad
    /// </summary>
    void Caer()
    {
        transform.position += new Vector3(0, -1, 0);
        
        if (!ValidarMovimiento())
        {
            // Revertir caída
            transform.position -= new Vector3(0, -1, 0);
            
            // Anclar pieza al tablero
            AnclarPieza();
        }
    }

    /// <summary>
    /// Rota la pieza 90 grados en sentido horario
    /// </summary>
    void Rotar()
    {
        // La pieza O no rota
        if (gameObject.name.Contains("O_Piece"))
        {
            return;
        }
        
        // Rotar alrededor del punto de rotación
        transform.RotateAround(puntoRotacion, new Vector3(0, 0, 1), 90);
        
        if (!ValidarMovimiento())
        {
            // Intentar wall kick (desplazar si choca con pared)
            if (TryWallKick())
            {
                // Rotación exitosa con wall kick
                // AudioManager.Instance.PlayRotate();
            }
            else
            {
                // Revertir rotación
                transform.RotateAround(puntoRotacion, new Vector3(0, 0, 1), -90);
            }
        }
        else
        {
            // Sonido de rotación (opcional)
            // AudioManager.Instance.PlayRotate();
        }
    }

    /// <summary>
    /// Intenta hacer wall kick (desplazar pieza al rotar cerca de pared)
    /// </summary>
    bool TryWallKick()
    {
        // Intentar mover a la derecha
        transform.position += new Vector3(1, 0, 0);
        if (ValidarMovimiento())
        {
            return true;
        }
        transform.position -= new Vector3(1, 0, 0);
        
        // Intentar mover a la izquierda
        transform.position += new Vector3(-1, 0, 0);
        if (ValidarMovimiento())
        {
            return true;
        }
        transform.position -= new Vector3(-1, 0, 0);
        
        // Intentar mover hacia arriba (caso especial)
        transform.position += new Vector3(0, 1, 0);
        if (ValidarMovimiento())
        {
            return true;
        }
        transform.position -= new Vector3(0, 1, 0);
        
        return false;
    }

    /// <summary>
    /// Drop instantáneo (espacio)
    /// </summary>
    void DropInstantaneo()
    {
        while (ValidarMovimiento())
        {
            transform.position += new Vector3(0, -1, 0);
        }
        
        // Revertir última caída inválida
        transform.position -= new Vector3(0, -1, 0);
        
        // Anclar inmediatamente
        AnclarPieza();
    }

    /// <summary>
    /// Valida si la posición actual es válida
    /// </summary>
    bool ValidarMovimiento()
    {
        foreach (Transform hijo in transform)
        {
            Vector2 pos = new Vector2(
                Mathf.Round(hijo.position.x),
                Mathf.Round(hijo.position.y)
            );
            
            // Verificar límites del tablero
            if (pos.x < 0 || pos.x >= Board.ANCHO || pos.y < 0)
            {
                return false;
            }
            
            // Verificar colisión con otras piezas
            if (board.GetTransformAt(pos) != null)
            {
                return false;
            }
        }
        
        return true;
    }

    /// <summary>
    /// Ancla la pieza al tablero y genera nueva pieza
    /// </summary>
    void AnclarPieza()
    {
        // Desactivar script para que no se pueda mover
        this.enabled = false;
        
        // Agregar cada cuadrado al grid del tablero
        foreach (Transform hijo in transform)
        {
            Vector2 pos = new Vector2(
                Mathf.Round(hijo.position.x),
                Mathf.Round(hijo.position.y)
            );
            
            board.SetTransformAt(pos, hijo);
        }
        
        // Verificar líneas completas
        board.CheckLineas();
        
        // Generar nueva pieza
        GameManager.Instance.GenerarNuevaPieza();
        
        // Sonido de aterrizaje (opcional)
        // AudioManager.Instance.PlayLand();
    }

    /// <summary>
    /// Obtener preview de la pieza (para UI)
    /// </summary>
    public Sprite GetPreviewSprite()
    {
        if (transform.childCount > 0)
        {
            return transform.GetChild(0).GetComponent<SpriteRenderer>().sprite;
        }
        return null;
    }
}
```

## Script del tablero: Board.cs

```csharp
using UnityEngine;
using System.Collections;

/// <summary>
/// Gestiona el tablero de juego y la lógica de líneas completas
/// </summary>
public class Board : MonoBehaviour
{
    public const int ANCHO = 10;
    public const int ALTO = 20;
    
    // Grid estático que representa el tablero
    private static Transform[,] grid = new Transform[ANCHO, ALTO];
    
    [Header("Efectos")]
    [SerializeField] private ParticleSystem lineaClearEffect;
    
    void Start()
    {
        // Inicializar grid vacío
        for (int x = 0; x < ANCHO; x++)
        {
            for (int y = 0; y < ALTO; y++)
            {
                grid[x, y] = null;
            }
        }
    }

    /// <summary>
    /// Obtiene el Transform en una posición del grid
    /// </summary>
    public Transform GetTransformAt(Vector2 pos)
    {
        if (pos.x < 0 || pos.x >= ANCHO || pos.y < 0 || pos.y >= ALTO)
        {
            return null;
        }
        
        return grid[(int)pos.x, (int)pos.y];
    }

    /// <summary>
    /// Establece un Transform en una posición del grid
    /// </summary>
    public void SetTransformAt(Vector2 pos, Transform transform)
    {
        if (pos.x >= 0 && pos.x < ANCHO && pos.y >= 0 && pos.y < ALTO)
        {
            grid[(int)pos.x, (int)pos.y] = transform;
        }
    }

    /// <summary>
    /// Verifica si hay líneas completas
    /// </summary>
    public void CheckLineas()
    {
        int lineasEliminadas = 0;
        
        // Revisar desde abajo hacia arriba
        for (int y = 0; y < ALTO; y++)
        {
            if (LineaCompleta(y))
            {
                EliminarLinea(y);
                BajarLineasSuperiores(y);
                lineasEliminadas++;
                
                // Efecto de partículas (opcional)
                if (lineaClearEffect != null)
                {
                    Instantiate(lineaClearEffect, new Vector3(ANCHO / 2, y, 0), Quaternion.identity);
                }
            }
        }
        
        // Actualizar puntuación
        if (lineasEliminadas > 0)
        {
            GameManager.Instance.AgregarPuntos(lineasEliminadas);
            // AudioManager.Instance.PlayLineClear(lineasEliminadas);
        }
    }

    /// <summary>
    /// Verifica si una línea está completa
    /// </summary>
    bool LineaCompleta(int y)
    {
        for (int x = 0; x < ANCHO; x++)
        {
            if (grid[x, y] == null)
            {
                return false;
            }
        }
        
        return true;
    }

    /// <summary>
    /// Elimina una línea completa
    /// </summary>
    void EliminarLinea(int y)
    {
        for (int x = 0; x < ANCHO; x++)
        {
            if (grid[x, y] != null)
            {
                Destroy(grid[x, y].gameObject);
                grid[x, y] = null;
            }
        }
    }

    /// <summary>
    /// Baja todas las líneas superiores
    /// </summary>
    void BajarLineasSuperiores(int lineaEliminada)
    {
        for (int y = lineaEliminada; y < ALTO; y++)
        {
            for (int x = 0; x < ANCHO; x++)
            {
                if (grid[x, y] != null)
                {
                    // Mover el cuadrado una posición hacia abajo
                    grid[x, y - 1] = grid[x, y];
                    grid[x, y] = null;
                    grid[x, y - 1].position += new Vector3(0, -1, 0);
                }
            }
        }
    }

    /// <summary>
    /// Limpia todo el tablero (para reiniciar)
    /// </summary>
    public void LimpiarTablero()
    {
        for (int x = 0; x < ANCHO; x++)
        {
            for (int y = 0; y < ALTO; y++)
            {
                if (grid[x, y] != null)
                {
                    Destroy(grid[x, y].gameObject);
                    grid[x, y] = null;
                }
            }
        }
    }

    /// <summary>
    /// Dibuja el grid en el editor (para debug)
    /// </summary>
    void OnDrawGizmos()
    {
        Gizmos.color = Color.gray;
        
        // Dibujar líneas verticales
        for (int x = 0; x <= ANCHO; x++)
        {
            Gizmos.DrawLine(new Vector3(x, 0, 0), new Vector3(x, ALTO, 0));
        }
        
        // Dibujar líneas horizontales
        for (int y = 0; y <= ALTO; y++)
        {
            Gizmos.DrawLine(new Vector3(0, y, 0), new Vector3(ANCHO, y, 0));
        }
    }
}
```

## Game Manager: GameManager.cs

```csharp
using UnityEngine;
using UnityEngine.SceneManagement;

/// <summary>
/// Gestiona el estado general del juego
/// </summary>
public class GameManager : MonoBehaviour
{
    public static GameManager Instance { get; private set; }
    
    [Header("Prefabs de Piezas")]
    [SerializeField] private GameObject[] tetriminos;
    
    [Header("Spawn Point")]
    [SerializeField] private Vector3 spawnPoint = new Vector3(5, 20, 0);
    
    [Header("Preview")]
    [SerializeField] private Transform previewHolder;
    
    private GameObject piezaActual;
    private GameObject piezaSiguiente;
    
    private int puntos = 0;
    private int nivel = 1;
    private int lineasEliminadas = 0;
    
    private bool juegoActivo = true;
    
    private Board board;
    private UIManager uiManager;

    void Awake()
    {
        // Singleton
        if (Instance == null)
        {
            Instance = this;
        }
        else
        {
            Destroy(gameObject);
        }
    }

    void Start()
    {
        board = FindObjectOfType<Board>();
        uiManager = FindObjectOfType<UIManager>();
        
        // Generar primera pieza y preview
        GenerarPiezaSiguiente();
        GenerarNuevaPieza();
    }

    /// <summary>
    /// Genera una nueva pieza en el spawn point
    /// </summary>
    public void GenerarNuevaPieza()
    {
        if (!juegoActivo) return;
        
        // La pieza siguiente se convierte en la actual
        if (piezaSiguiente != null)
        {
            piezaActual = Instantiate(
                piezaSiguiente, 
                spawnPoint, 
                Quaternion.identity
            );
        }
        
        // Generar nueva pieza siguiente
        GenerarPiezaSiguiente();
    }

    /// <summary>
    /// Genera la pieza siguiente (para preview)
    /// </summary>
    void GenerarPiezaSiguiente()
    {
        int random = Random.Range(0, tetriminos.Length);
        piezaSiguiente = tetriminos[random];
        
        // Actualizar preview en UI
        if (uiManager != null)
        {
            uiManager.ActualizarPreview(piezaSiguiente);
        }
    }

    /// <summary>
    /// Agrega puntos según líneas eliminadas
    /// </summary>
    public void AgregarPuntos(int lineas)
    {
        lineasEliminadas += lineas;
        
        // Sistema de puntuación Tetris oficial
        switch (lineas)
        {
            case 1:
                puntos += 40 * nivel;
                break;
            case 2:
                puntos += 100 * nivel;
                break;
            case 3:
                puntos += 300 * nivel;
                break;
            case 4: // Tetris!
                puntos += 1200 * nivel;
                break;
        }
        
        // Actualizar nivel cada 10 líneas
        int nivelAnterior = nivel;
        nivel = (lineasEliminadas / 10) + 1;
        
        if (nivel > nivelAnterior)
        {
            // Sonido de nivel completado
            // AudioManager.Instance.PlayLevelUp();
        }
        
        // Actualizar UI
        if (uiManager != null)
        {
            uiManager.ActualizarPuntos(puntos);
            uiManager.ActualizarNivel(nivel);
            uiManager.ActualizarLineas(lineasEliminadas);
        }
    }

    /// <summary>
    /// Game Over
    /// </summary>
    public void GameOver()
    {
        juegoActivo = false;
        
        // Mostrar UI de Game Over
        if (uiManager != null)
        {
            uiManager.MostrarGameOver(puntos);
        }
        
        // Sonido de game over
        // AudioManager.Instance.PlayGameOver();
        
        Debug.Log("GAME OVER! Puntos finales: " + puntos);
    }

    /// <summary>
    /// Reiniciar juego
    /// </summary>
    public void ReiniciarJuego()
    {
        SceneManager.LoadScene(SceneManager.GetActiveScene().name);
    }

    /// <summary>
    /// Pausar/Reanudar juego
    /// </summary>
    public void TogglePausa()
    {
        if (Time.timeScale == 0)
        {
            Time.timeScale = 1;
            uiManager.OcultarPausa();
        }
        else
        {
            Time.timeScale = 0;
            uiManager.MostrarPausa();
        }
    }

    // Getters
    public int GetPuntos() => puntos;
    public int GetNivel() => nivel;
    public int GetLineas() => lineasEliminadas;
    public bool EstaJuegoActivo() => juegoActivo;
}
```

## UI Manager: UIManager.cs

```csharp
using UnityEngine;
using UnityEngine.UI;
using TMPro;

/// <summary>
/// Gestiona la interfaz de usuario
/// </summary>
public class UIManager : MonoBehaviour
{
    [Header("Textos de Puntuación")]
    [SerializeField] private TextMeshProUGUI txtPuntos;
    [SerializeField] private TextMeshProUGUI txtNivel;
    [SerializeField] private TextMeshProUGUI txtLineas;
    
    [Header("Preview")]
    [SerializeField] private Image imgPreview;
    [SerializeField] private Transform previewHolder;
    
    [Header("Game Over")]
    [SerializeField] private GameObject panelGameOver;
    [SerializeField] private TextMeshProUGUI txtPuntosFinal;
    [SerializeField] private Button btnReiniciar;
    
    [Header("Pausa")]
    [SerializeField] private GameObject panelPausa;

    void Start()
    {
        // Inicializar UI
        ActualizarPuntos(0);
        ActualizarNivel(1);
        ActualizarLineas(0);
        
        // Ocultar paneles
        if (panelGameOver != null) panelGameOver.SetActive(false);
        if (panelPausa != null) panelPausa.SetActive(false);
        
        // Configurar botón reiniciar
        if (btnReiniciar != null)
        {
            btnReiniciar.onClick.AddListener(() => GameManager.Instance.ReiniciarJuego());
        }
    }

    void Update()
    {
        // Pausa con ESC
        if (Input.GetKeyDown(KeyCode.Escape))
        {
            GameManager.Instance.TogglePausa();
        }
    }

    public void ActualizarPuntos(int puntos)
    {
        if (txtPuntos != null)
        {
            txtPuntos.text = "SCORE: " + puntos.ToString("D6");
        }
    }

    public void ActualizarNivel(int nivel)
    {
        if (txtNivel != null)
        {
            txtNivel.text = "LEVEL: " + nivel;
        }
    }

    public void ActualizarLineas(int lineas)
    {
        if (txtLineas != null)
        {
            txtLineas.text = "LINES: " + lineas;
        }
    }

    public void ActualizarPreview(GameObject piezaSiguiente)
    {
        // Limpiar preview anterior
        foreach (Transform child in previewHolder)
        {
            Destroy(child.gameObject);
        }
        
        // Crear preview de la siguiente pieza
        GameObject preview = Instantiate(piezaSiguiente, previewHolder);
        preview.GetComponent<Tetrimino>().enabled = false;
        
        // Ajustar escala y posición
        preview.transform.localScale = Vector3.one * 0.5f;
        preview.transform.localPosition = Vector3.zero;
    }

    public void MostrarGameOver(int puntosFinal)
    {
        if (panelGameOver != null)
        {
            panelGameOver.SetActive(true);
            
            if (txtPuntosFinal != null)
            {
                txtPuntosFinal.text = "FINAL SCORE: " + puntosFinal.ToString("D6");
            }
        }
    }

    public void MostrarPausa()
    {
        if (panelPausa != null)
        {
            panelPausa.SetActive(true);
        }
    }

    public void OcultarPausa()
    {
        if (panelPausa != null)
        {
            panelPausa.SetActive(false);
        }
    }
}
```

## Configuración del tablero en Unity

### 1. Crear fondo del tablero

```csharp
// En Unity Editor:
// 1. GameObject → 2D Object → Sprite → Square
// 2. Renombrar a "Background"
// 3. Transform:
//    - Position: (5, 10, 0) // Centrado
//    - Scale: (10, 20, 1)
// 4. Sprite Renderer:
//    - Color: Negro o gris oscuro
//    - Sorting Order: -1 (detrás de las piezas)
```

### 2. Crear Game Manager

```
1. GameObject → Create Empty → "GameManager"
2. Add Component → GameManager.cs
3. Arrastrar los 7 prefabs de tetriminos al array
4. Configurar Spawn Point: (5, 20, 0)
```

### 3. Crear Board

```
1. GameObject → Create Empty → "Board"
2. Add Component → Board.cs
```

### 4. Cámara

```csharp
// Main Camera:
// Position: (5, 10, -10)
// Size: 12 (Orthographic)
// Background: Negro (#000000)
```

## Mejoras opcionales

### 1. Sistema de Audio

```csharp
using UnityEngine;

public class AudioManager : MonoBehaviour
{
    public static AudioManager Instance { get; private set; }
    
    [Header("Audio Clips")]
    [SerializeField] private AudioClip moveSound;
    [SerializeField] private AudioClip rotateSound;
    [SerializeField] private AudioClip landSound;
    [SerializeField] private AudioClip lineClearSound;
    [SerializeField] private AudioClip tetrisSound;
    [SerializeField] private AudioClip gameOverSound;
    [SerializeField] private AudioClip levelUpSound;
    
    [Header("Music")]
    [SerializeField] private AudioClip backgroundMusic;
    
    private AudioSource sfxSource;
    private AudioSource musicSource;

    void Awake()
    {
        if (Instance == null)
        {
            Instance = this;
            DontDestroyOnLoad(gameObject);
        }
        else
        {
            Destroy(gameObject);
        }
        
        // Crear AudioSources
        sfxSource = gameObject.AddComponent<AudioSource>();
        musicSource = gameObject.AddComponent<AudioSource>();
        
        // Configurar música
        musicSource.clip = backgroundMusic;
        musicSource.loop = true;
        musicSource.volume = 0.5f;
        musicSource.Play();
    }

    public void PlayMove()
    {
        sfxSource.PlayOneShot(moveSound);
    }

    public void PlayRotate()
    {
        sfxSource.PlayOneShot(rotateSound);
    }

    public void PlayLand()
    {
        sfxSource.PlayOneShot(landSound);
    }

    public void PlayLineClear(int lineas)
    {
        if (lineas == 4)
        {
            sfxSource.PlayOneShot(tetrisSound);
        }
        else
        {
            sfxSource.PlayOneShot(lineClearSound);
        }
    }

    public void PlayGameOver()
    {
        musicSource.Stop();
        sfxSource.PlayOneShot(gameOverSound);
    }

    public void PlayLevelUp()
    {
        sfxSource.PlayOneShot(levelUpSound);
    }
}
```

### 2. Sistema de partículas para líneas

```csharp
// En Unity Editor:
// 1. GameObject → Effects → Particle System
// 2. Configurar:
//    - Duration: 0.5
//    - Start Lifetime: 0.5
//    - Start Speed: 5
//    - Start Size: 0.2
//    - Emission: Burst de 20 partículas
//    - Shape: Box (10, 0.5, 0)
//    - Color Over Lifetime: Fade out
// 3. Convertir a Prefab
// 4. Asignar en Board.cs
```

### 3. Ghost piece (pieza fantasma)

```csharp
// Agregar a Tetrimino.cs
[SerializeField] private GameObject ghostPiecePrefab;
private GameObject ghostPiece;

void CrearGhostPiece()
{
    ghostPiece = Instantiate(gameObject);
    Destroy(ghostPiece.GetComponent<Tetrimino>());
    
    // Hacer semi-transparente
    foreach (Transform child in ghostPiece.transform)
    {
        SpriteRenderer sr = child.GetComponent<SpriteRenderer>();
        Color c = sr.color;
        c.a = 0.3f;
        sr.color = c;
    }
}

void ActualizarGhostPiece()
{
    if (ghostPiece == null) return;
    
    ghostPiece.transform.position = transform.position;
    ghostPiece.transform.rotation = transform.rotation;
    
    // Mover hacia abajo hasta colisión
    while (ValidarMovimientoGhost())
    {
        ghostPiece.transform.position += new Vector3(0, -1, 0);
    }
    
    ghostPiece.transform.position -= new Vector3(0, -1, 0);
}
```

### 4. Hold piece (guardar pieza)

```csharp
// Agregar a GameManager.cs
private GameObject piezaGuardada;
private bool puedeGuardar = true;

public void GuardarPieza()
{
    if (!puedeGuardar) return;
    
    if (piezaGuardada == null)
    {
        // Guardar pieza actual y generar nueva
        piezaGuardada = piezaActual;
        GenerarNuevaPieza();
    }
    else
    {
        // Intercambiar piezas
        GameObject temp = piezaActual;
        piezaActual = Instantiate(piezaGuardada, spawnPoint, Quaternion.identity);
        piezaGuardada = temp;
    }
    
    puedeGuardar = false;
}

// En Tetrimino.cs, agregar en Update():
if (Input.GetKeyDown(KeyCode.C))
{
    GameManager.Instance.GuardarPieza();
}
```

## Controles del juego

```
←  : Mover izquierda
→  : Mover derecha
↓  : Caída rápida
↑  : Rotar pieza
SPACE : Drop instantáneo
C : Hold piece (guardar pieza)
ESC : Pausa
```

## Sistema de puntuación Tetris oficial

```
1 línea  : 40 × nivel
2 líneas : 100 × nivel
3 líneas : 300 × nivel
4 líneas : 1200 × nivel (TETRIS!)

Nivel: Incrementa cada 10 líneas eliminadas
```

## Mejores prácticas

### 1. Validación de movimientos

```csharp
// ✅ Siempre validar antes de confirmar movimiento
transform.position += movimiento;
if (!ValidarMovimiento())
{
    transform.position -= movimiento; // Revertir
}

// ❌ No mover sin validar
transform.position += movimiento; // Puede salirse del tablero
```

### 2. Usar constantes para dimensiones

```csharp
// ✅ Definir constantes
public const int ANCHO = 10;
public const int ALTO = 20;

// ❌ Números mágicos
if (pos.x >= 10) // ¿Qué es 10?
```

### 3. Redondear posiciones

```csharp
// ✅ Redondear para evitar errores de punto flotante
Vector2 pos = new Vector2(
    Mathf.Round(transform.position.x),
    Mathf.Round(transform.position.y)
);

// ❌ Usar directamente sin redondear
int x = (int)transform.position.x; // Puede fallar con -0.1
```

### 4. Singleton para managers

```csharp
// ✅ Usar patrón Singleton
public static GameManager Instance { get; private set; }

void Awake()
{
    if (Instance == null)
    {
        Instance = this;
    }
    else
    {
        Destroy(gameObject);
    }
}
```

## Troubleshooting común

### Problema 1: Pieza atraviesa el suelo

```csharp
// Solución: Validar límite inferior
if (pos.y < 0)
{
    return false;
}
```

### Problema 2: Rotación no funciona cerca de paredes

```csharp
// Solución: Implementar wall kick
bool TryWallKick()
{
    // Intentar desplazar horizontalmente
    for (int offset = 1; offset <= 2; offset++)
    {
        transform.position += new Vector3(offset, 0, 0);
        if (ValidarMovimiento()) return true;
        transform.position -= new Vector3(offset * 2, 0, 0);
        if (ValidarMovimiento()) return true;
        transform.position += new Vector3(offset, 0, 0);
    }
    return false;
}
```

### Problema 3: Líneas no se detectan correctamente

```csharp
// Solución: Revisar desde abajo hacia arriba
for (int y = 0; y < ALTO; y++)
{
    if (LineaCompleta(y))
    {
        EliminarLinea(y);
        BajarLineasSuperiores(y);
        // No incrementar y, revisar la misma línea de nuevo
    }
}
```

### Problema 4: Game Over no detectado

```csharp
// Solución: Validar posición inicial en Start()
void Start()
{
    if (!ValidarMovimiento())
    {
        GameManager.Instance.GameOver();
    }
}
```

## Optimizaciones

### 1. Object Pooling para partículas

```csharp
// Reutilizar efectos de partículas
private Queue<ParticleSystem> particlePool = new Queue<ParticleSystem>();

ParticleSystem GetParticle()
{
    if (particlePool.Count > 0)
    {
        return particlePool.Dequeue();
    }
    return Instantiate(particlePrefab);
}

void ReturnParticle(ParticleSystem ps)
{
    ps.gameObject.SetActive(false);
    particlePool.Enqueue(ps);
}
```

### 2. Reducir Instantiate

```csharp
// Reutilizar GameObjects en lugar de destruir/crear
SetActive(false); // En lugar de Destroy()
SetActive(true);  // En lugar de Instantiate()
```

## Conclusión

Tetris es un excelente proyecto para aprender:

**✅ Conceptos cubiertos:**
- Grid-based movement
- Collision detection
- Input handling
- Game loop
- UI management
- Singleton pattern
- Prefab system
- 2D physics

**✅ Características implementadas:**
- 7 piezas Tetrimino oficiales
- Rotación con wall kick
- Sistema de puntuación oficial
- Detección de líneas completas
- Nivel progresivo
- Preview de siguiente pieza
- Drop instantáneo
- Pausa y reinicio

**✅ Posibles expansiones:**
- Hold piece (guardar pieza)
- Ghost piece (preview de caída)
- Combos y streak system
- Tabla de high scores
- Efectos visuales mejorados
- Modos de juego alternativos
- Multijugador

---

**Fecha:** 11-2019  
**Referencia:** [Tutorial Tetris en Unity](https://www.youtube.com)