package com.helloeveez.rideshare.ui.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color

private val LightColors = lightColorScheme(
    primary = GreenPrimary,
    onPrimary = GreenDark,
    primaryContainer = GreenLight,
    onPrimaryContainer = GreenDark,
    secondary = AccentElectric,
    background = PageBackground,
    surface = Color.White,
    surfaceVariant = SurfaceCard,
    onSurface = TextPrimary,
    onSurfaceVariant = TextSecondary,
    error = BatteryLow,
)

private val DarkColors = darkColorScheme(
    primary = GreenPrimary,
    onPrimary = GreenDark,
    primaryContainer = SurfaceDark,
    onPrimaryContainer = GreenLight,
    secondary = GreenLight,
    background = SurfaceDark,
    surface = Color(0xFF163226),
    surfaceVariant = Color(0xFF1E3D2C),
    onSurface = Color(0xFFF7FAF7),
    onSurfaceVariant = Color(0xFFBBF7D0),
)

@Composable
fun HelloeveezTheme(darkTheme: Boolean = isSystemInDarkTheme(), content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = if (darkTheme) DarkColors else LightColors,
        typography = AppTypography,
        content = content,
    )
}
