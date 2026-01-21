# Implementar anuncios en juegos con Unity Ads

Guía completa para integrar Unity Ads en tus juegos desarrollados con Unity, cubriendo configuración del dashboard, implementación de código, diferentes tipos de anuncios (banner, interstitial, rewarded), estrategias de monetización y mejores prácticas para maximizar ingresos sin arruinar la experiencia del usuario.

## Introducción

Unity Ads es el sistema de monetización oficial de Unity que te permite mostrar anuncios en tus juegos y generar ingresos. Es una de las redes publicitarias móviles más grandes, con alta tasa de relleno (fill rate) y buen eCPM.

**Ventajas de Unity Ads:**

```
✅ Integración nativa con Unity (fácil implementación)
✅ Alta tasa de relleno (>95% en la mayoría de regiones)
✅ Buen eCPM ($5-$15 USD por cada 1000 impresiones)
✅ No requiere SDK externo (integrado en Unity)
✅ Soporte para banner, interstitial y rewarded ads
✅ Dashboard con analíticas detalladas
✅ Pagos automáticos mensuales (mínimo $100 USD)
✅ Funciona en Android, iOS, WebGL
```

**Tipos de anuncios disponibles:**

```
📺 Rewarded Video (recompensado):
   - Usuario ve video completo (15-30 seg)
   - Recibe recompensa (monedas, vidas, power-ups)
   - Mayor eCPM (~$10-$20)
   - Mejor experiencia de usuario

📱 Interstitial (pantalla completa):
   - Aparece entre niveles o pantallas
   - Usuario puede saltar después de 5 seg
   - eCPM medio (~$5-$10)
   - Puede ser intrusivo si se abusa

🏷️ Banner (banner publicitario):
   - Barra fija en top/bottom de pantalla
   - Siempre visible
   - Menor eCPM (~$0.50-$2)
   - Menos intrusivo pero menos efectivo
```

## Requisitos previos

**Versiones compatibles:**

```
Unity: 2019.4 LTS o superior (recomendado 2021.3 LTS+)
Unity Ads SDK: Incluido en Unity (no requiere instalación separada)
Plataformas soportadas: Android, iOS, WebGL

Sistemas operativos mínimos:
- Android: 4.4 (API 19) o superior
- iOS: 11.0 o superior
```

**Conocimientos necesarios:**

```
✅ C# básico
✅ Scripting en Unity
✅ Unity UI system
✅ Build Settings de Unity
✅ Conceptos de delegates/callbacks
```

## Paso 1: Configuración inicial en Unity

### 1.1 Cambiar plataforma target

Los anuncios solo funcionan en plataformas móviles o WebGL.

**Configuración:**

```
Unity Editor:
1. File → Build Settings
2. Seleccionar Android o iOS
3. Click en "Switch Platform"
4. Esperar a que Unity reconvierta assets

⚠️ Importante: Los anuncios NO funcionan en Editor
Debes probar en dispositivo real o emulador
```

### 1.2 Activar Unity Services

**Paso a paso:**

```
1. Window → General → Services
   (o Window → Services en versiones antiguas)

2. Si no tienes Organization:
   - Click "Create" para crear organización
   - Dar nombre a tu organización
   - Seleccionar plan Free

3. Si no tienes Project ID:
   - Click "Create project ID"
   - O seleccionar proyecto existente
   - Click "Link"

4. Activar servicio "Advertisements":
   - En Services window, buscar "Ads"
   - Click en el toggle para activar
   - Seleccionar "I agree to the terms"
   - Click "Continue"
```

### 1.3 Configurar plataforma y modo test

**En Unity Editor:**

```
Services → Ads:

✅ Enable test mode:
   - Activar durante desarrollo
   - Muestra anuncios de prueba de Unity
   - NO genera ingresos reales
   - Desactivar antes de publicar

✅ Platform settings:
   Android:
   - Game ID: (se genera automáticamente)
   - Copiar para usar en código
   
   iOS:
   - Game ID: (se genera automáticamente)
   - Copiar para usar en código

⚠️ CRÍTICO: Desactivar test mode en build final
```

## Paso 2: Configuración en Unity Dashboard

### 2.1 Acceder al Dashboard

```
URL: https://dashboard.unity3d.com
Login: Usar cuenta de Unity

Navegación:
1. Operate → Monetization
2. Seleccionar tu proyecto
3. Configurar ajustes de monetización
```

### 2.2 Obtener Game IDs

**Ubicación:**

```
Dashboard → Monetization → Project Settings

Android Game ID:
Ejemplo: "1234567"
Copiar para usar en código

iOS Game ID:
Ejemplo: "7654321"
Copiar para usar en código

⚠️ NO compartir estos IDs públicamente
```

### 2.3 Configurar Placements

Los placements son "espacios publicitarios" que defines para diferentes tipos de anuncios.

**Placements predeterminados:**

```
📺 "rewardedVideo" (ya existe):
   - Para anuncios con recompensa
   - Usuario ve video completo
   - Otorga recompensa al finalizar

📱 "video" (ya existe):
   - Para anuncios interstitial
   - Usuario puede saltar
   - No otorga recompensa

🏷️ "banner" (ya existe):
   - Para banner ads
   - Siempre visible
```

**Crear placement personalizado:**

```
Dashboard → Monetization → Placements:

1. Click "+ Add Placement"
2. Nombre: ej. "videoEntreNiveles"
3. Tipo: Seleccionar (Video, Rewarded, Banner)
4. Configurar:
   - Allow skipping: Yes/No
   - Mute by default: No
   - Auto-refresh (banner): 30-60 seg
5. Save

Usar este Placement ID en tu código
```

## Paso 3: Implementación de código

### 3.1 Script básico de anuncios

**AdManager.cs (versión simple):**

```csharp
using UnityEngine;
using UnityEngine.Advertisements;

public class AdManager : MonoBehaviour, IUnityAdsInitializationListener, IUnityAdsLoadListener, IUnityAdsShowListener
{
    [Header("Unity Ads Configuration")]
    [SerializeField] private string androidGameId = "1234567";
    [SerializeField] private string iosGameId = "7654321";
    [SerializeField] private bool testMode = true;
    
    [Header("Placement IDs")]
    [SerializeField] private string rewardedVideoPlacement = "Rewarded_Android";
    [SerializeField] private string interstitialPlacement = "Interstitial_Android";
    [SerializeField] private string bannerPlacement = "Banner_Android";
    
    private string gameId;
    
    void Awake()
    {
        // Obtener Game ID según plataforma
        #if UNITY_IOS
            gameId = iosGameId;
        #elif UNITY_ANDROID
            gameId = androidGameId;
        #else
            gameId = androidGameId; // Fallback
        #endif
        
        // Inicializar Unity Ads
        if (!Advertisement.isInitialized)
        {
            Advertisement.Initialize(gameId, testMode, this);
        }
    }
    
    // Callback: Inicialización exitosa
    public void OnInitializationComplete()
    {
        Debug.Log("Unity Ads inicializado correctamente");
        // Precargar anuncios
        LoadRewardedAd();
        LoadInterstitialAd();
    }
    
    // Callback: Error en inicialización
    public void OnInitializationFailed(UnityAdsInitializationError error, string message)
    {
        Debug.LogError($"Error inicializando Unity Ads: {error} - {message}");
    }
    
    #region Rewarded Video
    
    // Precargar anuncio recompensado
    public void LoadRewardedAd()
    {
        Advertisement.Load(rewardedVideoPlacement, this);
    }
    
    // Mostrar anuncio recompensado
    public void ShowRewardedAd()
    {
        if (Advertisement.isInitialized && Advertisement.isSupported)
        {
            Advertisement.Show(rewardedVideoPlacement, this);
        }
        else
        {
            Debug.LogWarning("Anuncio recompensado no disponible");
        }
    }
    
    #endregion
    
    #region Interstitial Video
    
    // Precargar anuncio interstitial
    public void LoadInterstitialAd()
    {
        Advertisement.Load(interstitialPlacement, this);
    }
    
    // Mostrar anuncio interstitial
    public void ShowInterstitialAd()
    {
        if (Advertisement.isInitialized && Advertisement.isSupported)
        {
            Advertisement.Show(interstitialPlacement, this);
        }
        else
        {
            Debug.LogWarning("Anuncio interstitial no disponible");
        }
    }
    
    #endregion
    
    #region Callbacks - Load
    
    public void OnUnityAdsAdLoaded(string placementId)
    {
        Debug.Log($"Anuncio cargado: {placementId}");
    }
    
    public void OnUnityAdsFailedToLoad(string placementId, UnityAdsLoadError error, string message)
    {
        Debug.LogError($"Error cargando anuncio {placementId}: {error} - {message}");
        
        // Reintentar cargar después de 5 segundos
        Invoke(nameof(RetryLoad), 5f);
    }
    
    private void RetryLoad()
    {
        LoadRewardedAd();
        LoadInterstitialAd();
    }
    
    #endregion
    
    #region Callbacks - Show
    
    public void OnUnityAdsShowFailure(string placementId, UnityAdsShowError error, string message)
    {
        Debug.LogError($"Error mostrando anuncio {placementId}: {error} - {message}");
        
        // Recargar anuncio
        if (placementId == rewardedVideoPlacement)
            LoadRewardedAd();
        else if (placementId == interstitialPlacement)
            LoadInterstitialAd();
    }
    
    public void OnUnityAdsShowStart(string placementId)
    {
        Debug.Log($"Anuncio iniciado: {placementId}");
        // Pausar juego si es necesario
        Time.timeScale = 0f;
    }
    
    public void OnUnityAdsShowClick(string placementId)
    {
        Debug.Log($"Usuario hizo click en anuncio: {placementId}");
    }
    
    public void OnUnityAdsShowComplete(string placementId, UnityAdsShowCompletionState showCompletionState)
    {
        Debug.Log($"Anuncio completado: {placementId} - Estado: {showCompletionState}");
        
        // Reanudar juego
        Time.timeScale = 1f;
        
        // Manejar resultado
        switch (showCompletionState)
        {
            case UnityAdsShowCompletionState.COMPLETED:
                // Usuario vio anuncio completo
                if (placementId == rewardedVideoPlacement)
                {
                    // OTORGAR RECOMPENSA AQUÍ
                    OtorgarRecompensa();
                }
                break;
                
            case UnityAdsShowCompletionState.SKIPPED:
                // Usuario saltó el anuncio (interstitial)
                Debug.Log("Anuncio saltado");
                break;
                
            case UnityAdsShowCompletionState.UNKNOWN:
                // Error desconocido
                Debug.LogWarning("Estado desconocido del anuncio");
                break;
        }
        
        // Recargar anuncio para próxima vez
        if (placementId == rewardedVideoPlacement)
            LoadRewardedAd();
        else if (placementId == interstitialPlacement)
            LoadInterstitialAd();
    }
    
    #endregion
    
    // Función para otorgar recompensa
    private void OtorgarRecompensa()
    {
        Debug.Log("¡Recompensa otorgada!");
        
        // IMPLEMENTAR TU LÓGICA AQUÍ:
        // - Agregar monedas
        // - Dar vidas extra
        // - Desbloquear power-up
        // - Etc.
        
        // Ejemplo:
        // PlayerPrefs.SetInt("Coins", PlayerPrefs.GetInt("Coins") + 100);
        // GameManager.Instance.AddCoins(100);
    }
}
```

### 3.2 Script avanzado con sistema de recompensas

**RewardedAdManager.cs:**

```csharp
using UnityEngine;
using UnityEngine.Advertisements;
using UnityEngine.UI;
using System;

public class RewardedAdManager : MonoBehaviour, IUnityAdsLoadListener, IUnityAdsShowListener
{
    [Header("UI Elements")]
    [SerializeField] private Button watchAdButton;
    [SerializeField] private Text rewardText;
    
    [Header("Reward Configuration")]
    [SerializeField] private int coinsReward = 100;
    [SerializeField] private int livesReward = 1;
    
    private string placementId = "Rewarded_Android";
    
    void Start()
    {
        // Configurar botón
        if (watchAdButton != null)
        {
            watchAdButton.onClick.AddListener(ShowRewardedAd);
            watchAdButton.interactable = false; // Desactivar hasta cargar
        }
        
        // Cargar anuncio
        LoadAd();
    }
    
    public void LoadAd()
    {
        Debug.Log("Cargando anuncio recompensado...");
        Advertisement.Load(placementId, this);
    }
    
    public void ShowRewardedAd()
    {
        // Verificar que está cargado
        if (Advertisement.isShowing)
        {
            Debug.LogWarning("Ya hay un anuncio mostrándose");
            return;
        }
        
        // Desactivar botón
        if (watchAdButton != null)
            watchAdButton.interactable = false;
        
        // Mostrar anuncio
        Advertisement.Show(placementId, this);
    }
    
    // Callback: Anuncio cargado exitosamente
    public void OnUnityAdsAdLoaded(string placementId)
    {
        Debug.Log($"Anuncio recompensado cargado: {placementId}");
        
        // Activar botón
        if (watchAdButton != null && placementId == this.placementId)
        {
            watchAdButton.interactable = true;
        }
    }
    
    // Callback: Error al cargar
    public void OnUnityAdsFailedToLoad(string placementId, UnityAdsLoadError error, string message)
    {
        Debug.LogError($"Error cargando anuncio: {error} - {message}");
        
        // Reintentar después de 10 segundos
        Invoke(nameof(LoadAd), 10f);
    }
    
    // Callback: Anuncio completado
    public void OnUnityAdsShowComplete(string placementId, UnityAdsShowCompletionState state)
    {
        if (placementId == this.placementId)
        {
            if (state == UnityAdsShowCompletionState.COMPLETED)
            {
                // Usuario vio anuncio completo - Dar recompensa
                Debug.Log("¡Recompensa otorgada!");
                GiveReward();
            }
            else if (state == UnityAdsShowCompletionState.SKIPPED)
            {
                Debug.Log("Usuario cerró el anuncio antes de completarlo");
            }
            
            // Recargar anuncio para próxima vez
            LoadAd();
        }
    }
    
    // Callback: Error al mostrar
    public void OnUnityAdsShowFailure(string placementId, UnityAdsShowError error, string message)
    {
        Debug.LogError($"Error mostrando anuncio: {error} - {message}");
        
        // Reactivar botón y recargar
        if (watchAdButton != null)
            watchAdButton.interactable = true;
        
        LoadAd();
    }
    
    // Callback: Anuncio iniciado
    public void OnUnityAdsShowStart(string placementId)
    {
        Debug.Log("Anuncio iniciado");
    }
    
    // Callback: Click en anuncio
    public void OnUnityAdsShowClick(string placementId)
    {
        Debug.Log("Click en anuncio");
    }
    
    // Otorgar recompensa al jugador
    private void GiveReward()
    {
        // Agregar monedas
        int currentCoins = PlayerPrefs.GetInt("Coins", 0);
        PlayerPrefs.SetInt("Coins", currentCoins + coinsReward);
        
        // Agregar vidas (ejemplo)
        int currentLives = PlayerPrefs.GetInt("Lives", 3);
        PlayerPrefs.SetInt("Lives", currentLives + livesReward);
        
        // Guardar
        PlayerPrefs.Save();
        
        // Mostrar mensaje
        if (rewardText != null)
        {
            rewardText.text = $"¡+{coinsReward} monedas!\n+{livesReward} vida";
        }
        
        // Llamar evento (opcional)
        // OnRewardGranted?.Invoke(coinsReward);
        
        Debug.Log($"Recompensa otorgada: {coinsReward} monedas, {livesReward} vida");
    }
}
```

### 3.3 Script para Banner Ads

**BannerAdManager.cs:**

```csharp
using UnityEngine;
using UnityEngine.Advertisements;

public class BannerAdManager : MonoBehaviour
{
    [SerializeField] private string bannerPlacementId = "Banner_Android";
    [SerializeField] private BannerPosition bannerPosition = BannerPosition.BOTTOM_CENTER;
    
    void Start()
    {
        // Esperar a que Unity Ads se inicialice
        StartCoroutine(ShowBannerWhenReady());
    }
    
    System.Collections.IEnumerator ShowBannerWhenReady()
    {
        // Esperar inicialización
        while (!Advertisement.isInitialized)
        {
            yield return new WaitForSeconds(0.5f);
        }
        
        // Mostrar banner
        ShowBanner();
    }
    
    public void ShowBanner()
    {
        // Configurar opciones de banner
        BannerOptions options = new BannerOptions
        {
            showCallback = OnBannerShown,
            hideCallback = OnBannerHidden,
            clickCallback = OnBannerClicked
        };
        
        // Mostrar banner
        Advertisement.Banner.SetPosition(bannerPosition);
        Advertisement.Banner.Show(bannerPlacementId, options);
        
        Debug.Log("Banner mostrado");
    }
    
    public void HideBanner()
    {
        Advertisement.Banner.Hide();
        Debug.Log("Banner ocultado");
    }
    
    // Callbacks
    private void OnBannerShown()
    {
        Debug.Log("Banner visible");
    }
    
    private void OnBannerHidden()
    {
        Debug.Log("Banner oculto");
    }
    
    private void OnBannerClicked()
    {
        Debug.Log("Click en banner");
    }
    
    void OnDestroy()
    {
        // Limpiar banner al destruir
        HideBanner();
    }
}
```

## Paso 4: Uso en el juego

### 4.1 Conectar con UI

**Ejemplo de botón para ver anuncio recompensado:**

```csharp
using UnityEngine;
using UnityEngine.UI;

public class ShopUI : MonoBehaviour
{
    [SerializeField] private Button watchAdForCoinsButton;
    [SerializeField] private RewardedAdManager adManager;
    
    void Start()
    {
        // Conectar botón con AdManager
        watchAdForCoinsButton.onClick.AddListener(() => {
            adManager.ShowRewardedAd();
        });
    }
}
```

### 4.2 Mostrar anuncio entre niveles

**GameManager.cs (fragmento):**

```csharp
using UnityEngine;

public class GameManager : MonoBehaviour
{
    [SerializeField] private AdManager adManager;
    private int levelsCompleted = 0;
    
    public void OnLevelComplete()
    {
        levelsCompleted++;
        
        // Mostrar interstitial cada 3 niveles
        if (levelsCompleted % 3 == 0)
        {
            adManager.ShowInterstitialAd();
        }
        
        // Cargar siguiente nivel
        Invoke(nameof(LoadNextLevel), 2f);
    }
    
    private void LoadNextLevel()
    {
        // Tu lógica para cargar nivel
        UnityEngine.SceneManagement.SceneManager.LoadScene("Level" + (levelsCompleted + 1));
    }
}
```

### 4.3 Sistema de vidas con anuncios

**LivesSystem.cs:**

```csharp
using UnityEngine;
using UnityEngine.UI;

public class LivesSystem : MonoBehaviour
{
    [Header("Lives Configuration")]
    [SerializeField] private int maxLives = 5;
    [SerializeField] private int currentLives;
    
    [Header("UI")]
    [SerializeField] private Text livesText;
    [SerializeField] private GameObject watchAdPanel;
    [SerializeField] private Button watchAdButton;
    
    [Header("Ad Manager")]
    [SerializeField] private RewardedAdManager adManager;
    
    void Start()
    {
        currentLives = PlayerPrefs.GetInt("Lives", maxLives);
        UpdateUI();
        
        // Conectar botón
        watchAdButton.onClick.AddListener(WatchAdForLife);
    }
    
    public void LoseLife()
    {
        currentLives--;
        PlayerPrefs.SetInt("Lives", currentLives);
        UpdateUI();
        
        if (currentLives <= 0)
        {
            // Game Over - Ofrecer ver anuncio
            watchAdPanel.SetActive(true);
        }
    }
    
    public void AddLife()
    {
        currentLives = Mathf.Min(currentLives + 1, maxLives);
        PlayerPrefs.SetInt("Lives", currentLives);
        UpdateUI();
    }
    
    private void WatchAdForLife()
    {
        adManager.ShowRewardedAd();
        // La recompensa se otorga en RewardedAdManager
        // que llama a AddLife()
    }
    
    private void UpdateUI()
    {
        livesText.text = $"Vidas: {currentLives}/{maxLives}";
    }
}
```

## Paso 5: Testing y debugging

### 5.1 Test Mode

```
⚠️ SIEMPRE usar Test Mode durante desarrollo

Ventajas:
✅ Anuncios se cargan instantáneamente
✅ No afecta métricas reales
✅ No genera ingresos falsos
✅ Puedes probar ilimitadamente

Activar:
- Services window: Toggle "Test mode"
- O en código: Advertisement.Initialize(gameId, testMode: true)

Desactivar antes de publicar:
- Build final debe tener testMode = false
```

### 5.2 Logs útiles

**Agregar a AdManager:**

```csharp
// Al inicio de cada callback
Debug.Log($"[Unity Ads] Evento: {nombreEvento}");
Debug.Log($"[Unity Ads] Placement: {placementId}");
Debug.Log($"[Unity Ads] Estado: {showCompletionState}");

// Para debugging avanzado
#if UNITY_EDITOR
    Debug.Log($"[Unity Ads] isInitialized: {Advertisement.isInitialized}");
    Debug.Log($"[Unity Ads] isSupported: {Advertisement.isSupported}");
    Debug.Log($"[Unity Ads] version: {Advertisement.version}");
#endif
```

### 5.3 Testing en dispositivo

```
Proceso:
1. Build & Run en dispositivo Android/iOS
2. Verificar que test ads se muestren
3. Verificar que callbacks se ejecuten correctamente
4. Verificar que recompensas se otorguen
5. Verificar que no haya memory leaks

Checklist:
✅ Anuncio recompensado se muestra completo
✅ Recompensa se otorga al finalizar
✅ Interstitial se puede saltar después de 5 seg
✅ Banner aparece en posición correcta
✅ No hay crashes
✅ Performance es aceptable (no lag)
```

## Estrategias de monetización

### Estrategia 1: Rewarded ads para recursos

```
Mejor práctica:

Ofrecer ver anuncio a cambio de:
- Monedas extra (2x, 3x)
- Vidas adicionales
- Power-ups temporales
- Hints o pistas
- Desbloquear contenido temporal

Ubicaciones efectivas:
✅ Tienda in-game (botón "ver anuncio")
✅ Game over screen (continuar jugando)
✅ Daily rewards (duplicar recompensa)
✅ Chest opening (mejor loot)

Frecuencia recomendada:
- 1 anuncio cada 5-10 minutos máximo
- No forzar, siempre opcional
- Dar valor real al usuario
```

### Estrategia 2: Interstitial entre niveles

```
Mejor práctica:

Mostrar interstitial:
✅ Entre niveles (cada 2-3 niveles)
✅ Al salir de una partida
✅ Al abrir/cerrar menús importantes
✅ Después de logro significativo

NO mostrar:
❌ Durante gameplay
❌ Cada nivel (muy molesto)
❌ Al iniciar la app
❌ En momentos críticos

Frecuencia recomendada:
- Cada 3-5 minutos de gameplay
- Máximo 2-3 por sesión de 30 min
```

### Estrategia 3: Banner discreto

```
Mejor práctica:

Ubicación:
✅ Bottom de pantalla (menos intrusivo)
✅ En menús (no durante gameplay)
✅ En pausas o screens secundarios

NO ubicar:
❌ Top (tapa UI importante)
❌ Durante gameplay activo
❌ Sobre botones críticos

Cuándo ocultar:
- Durante gameplay activo
- Durante cinematics
- En pantallas críticas (checkout)
```

### Estrategia 4: Combinación óptima

```
Juego casual (puzzle, hyper-casual):
📺 Rewarded: Para hints, power-ups
📱 Interstitial: Cada 2-3 niveles
🏷️ Banner: En menú principal

Juego de acción/aventura:
📺 Rewarded: Para revivir, monedas
📱 Interstitial: Al terminar partida
🏷️ Banner: En pausa y menús

Juego competitivo:
📺 Rewarded: Para boosts, cosmetics
📱 Interstitial: Al salir de match
🏷️ Banner: NO (interfiere gameplay)
```

## Mejores prácticas

### 1. User experience primero

```
✅ DO:
- Dar valor real por ver anuncios
- Hacer anuncios opcionales (rewarded)
- Mostrar en momentos naturales
- Respetar decisión del usuario
- Dar skip option en interstitials

❌ DON'T:
- Forzar ver anuncios para continuar
- Mostrar cada 30 segundos
- Interrumpir gameplay activo
- Anuncios engañosos
- Demasiados anuncios (burnout)
```

### 2. Frecuencia y timing

```
Reglas de oro:

⏰ Tiempo entre anuncios:
- Mínimo: 2-3 minutos
- Óptimo: 5-7 minutos
- Rewarded: Ilimitado (usuario decide)

📊 Por sesión de juego:
- Casual: 3-5 interstitials en 30 min
- Mid-core: 1-2 interstitials en 30 min
- Hardcore: 0-1 interstitials en 30 min
- Rewarded: Ilimitado

🎯 Contexto importa:
- Nivel completado ✅
- Game over ✅
- Pausa/menú ✅
- Durante acción ❌
```

### 3. Precargar anuncios

```csharp
// SIEMPRE precargar antes de mostrar

void Start()
{
    // Precargar en inicialización
    LoadRewardedAd();
    LoadInterstitialAd();
}

void OnUnityAdsShowComplete(...)
{
    // Recargar inmediatamente después de mostrar
    if (placementId == rewardedVideoPlacement)
        LoadRewardedAd();
}

// Verificar antes de mostrar
public void ShowAd()
{
    if (Advertisement.isShowing)
    {
        Debug.LogWarning("Anuncio ya mostrándose");
        return;
    }
    
    Advertisement.Show(placementId, this);
}
```

### 4. Manejo de errores

```csharp
public void OnUnityAdsFailedToLoad(string placementId, UnityAdsLoadError error, string message)
{
    Debug.LogError($"Error: {error} - {message}");
    
    switch (error)
    {
        case UnityAdsLoadError.NO_FILL:
            // No hay anuncios disponibles (común)
            Debug.Log("No fill - reintentar en 30 seg");
            Invoke(nameof(LoadAd), 30f);
            break;
            
        case UnityAdsLoadError.TIMEOUT:
            // Timeout de red
            Debug.Log("Timeout - verificar conexión");
            Invoke(nameof(LoadAd), 10f);
            break;
            
        case UnityAdsLoadError.INTERNAL_ERROR:
            // Error interno
            Debug.LogError("Error interno - reportar a Unity");
            break;
            
        default:
            // Reintentar genérico
            Invoke(nameof(LoadAd), 15f);
            break;
    }
}

public void OnUnityAdsShowFailure(string placementId, UnityAdsShowError error, string message)
{
    Debug.LogError($"Error mostrando: {error} - {message}");
    
    // Informar al usuario
    ShowErrorMessage("No se pudo cargar el anuncio. Intenta más tarde.");
    
    // Recargar
    LoadAd();
}
```

### 5. Analytics y optimización

**Métricas clave a monitorear:**

```
Dashboard → Monetization → Analytics:

📊 eCPM (effective Cost Per Mille):
- Cuánto ganas por 1000 impresiones
- Meta: $5-$15 USD (depende de región)
- Mejorar: Optimizar placements, regiones

📊 Fill Rate:
- % de veces que se muestra anuncio
- Meta: >90%
- Bajo fill rate: Problema con configuración

📊 Completion Rate (rewarded):
- % de usuarios que completan video
- Meta: >80%
- Bajo completion: Video muy largo o aburrido

📊 Revenue:
- Ingresos totales
- Trackear por día/semana/mes
- Comparar con versiones anteriores

📊 ARPDAU (Average Revenue Per Daily Active User):
- Cuánto gana cada usuario activo por día
- Meta: $0.05 - $0.50 (depende de juego)
```

## Problemas comunes y soluciones

### Problema 1: Anuncios no se muestran

```
Síntoma: Advertisement.Show() no hace nada

Soluciones:
✅ Verificar que Advertisement.isInitialized == true
✅ Verificar que testMode está activado (desarrollo)
✅ Verificar plataforma (Android/iOS, no funciona en Editor)
✅ Verificar conexión a internet
✅ Esperar unos segundos después de Initialize
✅ Verificar logs en Logcat (Android) o Xcode (iOS)

Código de verificación:
if (!Advertisement.isInitialized)
{
    Debug.LogError("Unity Ads no inicializado");
    return;
}

if (!Advertisement.isSupported)
{
    Debug.LogError("Plataforma no soportada");
    return;
}
```

### Problema 2: Error "NO_FILL"

```
Síntoma: OnUnityAdsFailedToLoad con error NO_FILL

Causas:
- No hay anuncios disponibles en tu región
- Test mode desactivado sin configurar mediación
- Baja fill rate en región específica
- Anuncio cargado recientemente (rate limiting)

Soluciones:
✅ Activar test mode durante desarrollo
✅ Esperar 30-60 seg antes de reintentar
✅ Verificar región en Dashboard (algunas tienen baja fill)
✅ Configurar mediation (AdMob, IronSource) para backup
✅ En producción, tener fallback (continuar sin anuncio)
```

### Problema 3: Recompensa no se otorga

```
Síntoma: Usuario ve anuncio pero no recibe reward

Causas:
- No verificar showCompletionState == COMPLETED
- No verificar placementId correcto
- Error en lógica de otorgar recompensa

Solución:
public void OnUnityAdsShowComplete(string placementId, UnityAdsShowCompletionState state)
{
    // IMPORTANTE: Verificar ambas condiciones
    if (placementId == rewardedVideoPlacement && 
        state == UnityAdsShowCompletionState.COMPLETED)
    {
        Debug.Log("Otorgando recompensa");
        GiveReward();
    }
    else
    {
        Debug.LogWarning($"No dar recompensa: {placementId}, {state}");
    }
}
```

### Problema 4: Callbacks no se ejecutan

```
Síntoma: OnUnityAdsShowComplete nunca se llama

Causa: No implementar interfaces o no agregar listener

Solución:
// Clase debe implementar interfaces
public class AdManager : MonoBehaviour, 
    IUnityAdsInitializationListener,
    IUnityAdsLoadListener,
    IUnityAdsShowListener
{
    // ...
    
    void Awake()
    {
        // CRÍTICO: Pasar "this" como listener
        Advertisement.Initialize(gameId, testMode, this);
    }
    
    public void LoadAd()
    {
        // CRÍTICO: Pasar "this" como listener
        Advertisement.Load(placementId, this);
    }
    
    public void ShowAd()
    {
        // CRÍTICO: Pasar "this" como listener
        Advertisement.Show(placementId, this);
    }
}
```

### Problema 5: Build falla o crashes

```
Síntomas: 
- Build falla con errores de Unity Ads
- App crashea al iniciar en dispositivo

Soluciones:
✅ Actualizar Unity a versión LTS estable
✅ Verificar que Ads esté activado en Services
✅ Limpiar caché: Edit → Preferences → Clear Cache
✅ Reimportar Unity Ads: Services → Ads → Disable → Enable
✅ Build Settings: Minimum API Level 19+ (Android)
✅ Verificar permisos en AndroidManifest (internet)
```

## Checklist antes de publicar

```
Pre-launch checklist:

🔴 CRÍTICO:
☑ Desactivar Test Mode (testMode = false)
☑ Verificar Game IDs correctos (Android/iOS)
☑ Verificar Placement IDs correctos
☑ Probar en dispositivo real con anuncios reales
☑ Verificar que recompensas se otorgan correctamente
☑ Verificar que no hay memory leaks
☑ Dashboard configurado (tax info, payment method)

⚠️ IMPORTANTE:
☑ Analytics funcionando
☑ Error handling implementado
☑ User experience testeado (no demasiados ads)
☑ Privacy policy actualizada (GDPR, COPPA)
☑ Términos y condiciones de Unity Ads aceptados

📊 OPCIONAL PERO RECOMENDADO:
☑ A/B testing de frecuencia de ads
☑ Mediation configurada (backup networks)
☑ Remote config para ajustar frecuencia post-launch
☑ Eventos de analytics (Firebase, etc.)
```

## Recursos adicionales

```
📚 Documentación oficial:
- Unity Ads Documentation: https://docs.unity.com/ads
- Unity Ads Dashboard: https://dashboard.unity3d.com
- Unity Monetization Best Practices: https://unity.com/solutions/monetization

🛠️ Herramientas:
- Unity Services Dashboard
- Unity Analytics (track performance)
- Remote Config (ajustar sin rebuild)

💰 Alternativas y mediation:
- Google AdMob (backup network)
- IronSource (mediation platform)
- AppLovin MAX (mediation)
- Facebook Audience Network

🎓 Tutoriales:
- Unity Learn: Monetization course
- YouTube: Unity Ads implementation
- Forums: Unity Community forums
```

## Conclusión

Implementar Unity Ads en tus juegos requiere:

**✅ Configuración correcta:**

1. **Services y Dashboard:**
   - Activar Ads en Unity Services
   - Obtener Game IDs del Dashboard
   - Configurar Placements según necesidad
   - Activar test mode durante desarrollo

2. **Código:**
   - Implementar interfaces (IUnityAdsLoadListener, IUnityAdsShowListener)
   - Inicializar con Advertisement.Initialize()
   - Precargar anuncios con Load()
   - Mostrar con Show()
   - Manejar callbacks correctamente

3. **Tipos de anuncios:**
   - Rewarded: Para otorgar recompensas (mejor eCPM)
   - Interstitial: Entre niveles o pantallas
   - Banner: Discreto en menús

**✅ Mejores prácticas:**

- User experience primero (no abrumar con ads)
- Frecuencia adecuada (5-7 min entre interstitials)
- Precargar anuncios para respuesta instantánea
- Manejo robusto de errores (NO_FILL, timeout)
- Analytics para optimizar (eCPM, fill rate, revenue)

**✅ Estrategia de monetización:**

```
Juego casual:
- 70% Rewarded ads (hints, power-ups)
- 20% Interstitial (entre niveles)
- 10% Banner (menús)

Juego premium:
- 90% Rewarded ads (opcional)
- 10% Interstitial (muy ocasional)
- 0% Banner

Balance: Ingresos vs Experience
- Más ads = más dinero pero peor experiencia
- Encontrar sweet spot para tu juego
- A/B testing para optimizar
```

**✅ Expectativas realistas:**

```
Ingresos aproximados:
- 1,000 DAU × $0.10 ARPDAU = $100/día = $3,000/mes
- 10,000 DAU × $0.15 ARPDAU = $1,500/día = $45,000/mes
- 100,000 DAU × $0.20 ARPDAU = $20,000/día = $600,000/mes

Factores que afectan:
- Región (US/EU paga más)
- Tipo de juego (casual > hardcore)
- Retención (más sesiones = más ads)
- Frecuencia de ads (balance crítico)
```

Implementar ads correctamente puede generar ingresos sostenibles sin arruinar la experiencia del usuario. La clave está en el balance y en dar valor real a cambio de ver anuncios.

---

**Fecha:** 10-2019  
**Referencia:** [Implementar Unity Ads en juegos](https://www.youtube.com)