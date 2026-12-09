package com.helloeveez.rideshare.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.res.painterResource
import com.helloeveez.rideshare.R
import com.helloeveez.rideshare.ui.theme.*

fun vehicleIcon(type: String?, wheelClass: String?): ImageVector {
    val cls = wheelClass ?: when (type) {
        "ERickshaw" -> "ThreeWheeler"
        "ECar" -> "FourWheeler"
        else -> "TwoWheeler"
    }
    return when (cls) {
        "ThreeWheeler" -> Icons.Default.ElectricRickshaw
        "FourWheeler" -> Icons.Default.DirectionsCar
        else -> Icons.Default.TwoWheeler
    }
}

@Composable
fun AppLogo(modifier: Modifier = Modifier, size: Dp = 36.dp) {
    androidx.compose.foundation.Image(
        painter = painterResource(R.drawable.helloeveez_logo),
        contentDescription = "Helloeveez",
        modifier = modifier.size(size).clip(RoundedCornerShape(10.dp)),
        contentScale = ContentScale.Fit,
    )
}

@Composable
fun TenantLogo(url: String?, modifier: Modifier = Modifier, showLabel: Boolean = true) {
    AppLogo(modifier = modifier, size = if (showLabel) 48.dp else 36.dp)
}

@Composable
fun BrandHeader(title: String, subtitle: String, logoUrl: String? = null) {
    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        AppLogo(size = 88.dp)
        Spacer(Modifier.height(16.dp))
        Text(title, style = MaterialTheme.typography.headlineLarge, fontWeight = FontWeight.Bold, color = MaterialTheme.colorScheme.onSurface)
        Spacer(Modifier.height(4.dp))
        Text(subtitle, style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
    }
}

@Composable
fun PrimaryButton(text: String, onClick: () -> Unit, enabled: Boolean = true, loading: Boolean = false) {
    Button(
        onClick = onClick,
        enabled = enabled && !loading,
        modifier = Modifier.fillMaxWidth().height(52.dp),
        shape = RoundedCornerShape(14.dp),
        colors = ButtonDefaults.buttonColors(containerColor = MaterialTheme.colorScheme.primary),
    ) {
        if (loading) CircularProgressIndicator(modifier = Modifier.size(22.dp), color = GreenDark, strokeWidth = 2.dp)
        else Text(text, style = MaterialTheme.typography.labelLarge)
    }
}

@Composable
fun HubCard(name: String, distanceKm: Double, available: Int, selected: Boolean, onClick: () -> Unit) {
    Card(
        modifier = Modifier.fillMaxWidth().clickable(onClick = onClick),
        shape = RoundedCornerShape(16.dp),
        colors = CardDefaults.cardColors(
            containerColor = if (selected) MaterialTheme.colorScheme.primaryContainer else MaterialTheme.colorScheme.surface,
        ),
        elevation = CardDefaults.cardElevation(defaultElevation = if (selected) 4.dp else 1.dp),
    ) {
        Row(modifier = Modifier.padding(16.dp), verticalAlignment = Alignment.CenterVertically) {
            Box(
                modifier = Modifier.size(48.dp).clip(RoundedCornerShape(12.dp))
                    .background(if (selected) MaterialTheme.colorScheme.primary else GreenLight),
                contentAlignment = Alignment.Center,
            ) {
                Icon(Icons.Default.LocationOn, null, tint = if (selected) Color.White else GreenDark)
            }
            Spacer(Modifier.width(14.dp))
            Column(Modifier.weight(1f)) {
                Text(name, style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.SemiBold)
                Text("%.1f km away".format(distanceKm), style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
            }
            Surface(shape = RoundedCornerShape(20.dp), color = GreenLight) {
                Row(Modifier.padding(horizontal = 10.dp, vertical = 6.dp), verticalAlignment = Alignment.CenterVertically) {
                    Icon(Icons.Default.TwoWheeler, null, Modifier.size(16.dp), tint = GreenDark)
                    Spacer(Modifier.width(4.dp))
                    Text("$available free", style = MaterialTheme.typography.labelMedium, color = GreenDark)
                }
            }
        }
    }
}

@Composable
fun VehicleCard(model: String, registration: String, battery: Int, canBook: Boolean, onBook: () -> Unit, type: String? = null, wheelClass: String? = null) {
    Card(
        modifier = Modifier.fillMaxWidth(),
        shape = RoundedCornerShape(16.dp),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
        elevation = CardDefaults.cardElevation(defaultElevation = 2.dp),
    ) {
        Column {
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(88.dp)
                    .background(Brush.horizontalGradient(listOf(GradientStart, GradientEnd)))
                    .clickable(enabled = canBook, onClick = onBook),
                contentAlignment = Alignment.Center,
            ) {
                Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                    Icon(vehicleIcon(type, wheelClass), null, Modifier.size(36.dp), tint = Color.White)
                    Text("Book & Ride", fontWeight = FontWeight.Bold, color = Color.White, style = MaterialTheme.typography.titleLarge)
                }
            }
            Column(Modifier.padding(16.dp)) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Icon(vehicleIcon(type, wheelClass), null, Modifier.size(36.dp), tint = MaterialTheme.colorScheme.primary)
                    Spacer(Modifier.width(10.dp))
                    Column(Modifier.weight(1f)) {
                        Text(model, style = MaterialTheme.typography.titleLarge, maxLines = 1)
                        Text(registration, style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant, maxLines = 1)
                    }
                    BatteryBadge(battery)
                }
                Spacer(Modifier.height(14.dp))
                PrimaryButton("Book & Ride", onClick = onBook, enabled = canBook)
                if (!canBook) {
                    Spacer(Modifier.height(6.dp))
                    Text("KYC approval required", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.error)
                }
            }
        }
    }
}

@Composable
fun BatteryBadge(percent: Int) {
    val color = when {
        percent >= 60 -> BatteryHigh
        percent >= 30 -> BatteryMid
        else -> BatteryLow
    }
    Surface(shape = RoundedCornerShape(20.dp), color = color.copy(alpha = 0.12f)) {
        Row(Modifier.padding(horizontal = 10.dp, vertical = 6.dp), verticalAlignment = Alignment.CenterVertically) {
            Icon(Icons.Default.BatteryFull, null, tint = color, modifier = Modifier.size(16.dp))
            Spacer(Modifier.width(4.dp))
            Text("$percent%", style = MaterialTheme.typography.labelMedium, color = color)
        }
    }
}

@Composable
fun KycStepCard(icon: ImageVector, title: String, subtitle: String, done: Boolean, onUpload: () -> Unit) {
    OutlinedCard(
        modifier = Modifier.fillMaxWidth().clickable(onClick = onUpload),
        shape = RoundedCornerShape(16.dp),
        colors = if (done) CardDefaults.outlinedCardColors(containerColor = MaterialTheme.colorScheme.primaryContainer) else CardDefaults.outlinedCardColors(),
    ) {
        Row(Modifier.padding(16.dp), verticalAlignment = Alignment.CenterVertically) {
            Icon(icon, null, tint = MaterialTheme.colorScheme.primary, modifier = Modifier.size(28.dp))
            Spacer(Modifier.width(14.dp))
            Column(Modifier.weight(1f)) {
                Text(title, style = MaterialTheme.typography.titleMedium)
                Text(if (done) "Marked uploaded" else subtitle, style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
            }
            Icon(if (done) Icons.Default.CheckCircle else Icons.Default.ChevronRight, null, tint = if (done) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.onSurfaceVariant)
        }
    }
}

@Composable
fun EmptyState(icon: ImageVector, title: String, message: String) {
    Column(
        modifier = Modifier.fillMaxWidth().padding(32.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
    ) {
        Box(
            modifier = Modifier.size(80.dp).clip(CircleShape).background(MaterialTheme.colorScheme.primaryContainer),
            contentAlignment = Alignment.Center,
        ) {
            Icon(icon, null, modifier = Modifier.size(40.dp), tint = MaterialTheme.colorScheme.primary)
        }
        Spacer(Modifier.height(16.dp))
        Text(title, style = MaterialTheme.typography.titleLarge)
        Spacer(Modifier.height(8.dp))
        Text(message, style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
    }
}

@Composable
fun StatusChip(label: String, color: Color) {
    Surface(shape = RoundedCornerShape(20.dp), color = color.copy(alpha = 0.12f)) {
        Text(label, modifier = Modifier.padding(horizontal = 12.dp, vertical = 6.dp), style = MaterialTheme.typography.labelMedium, color = color)
    }
}

const val HELLOEVEEZ_UPI_ID = "helloeveezpvtltd@nyes"
const val HELLOEVEEZ_UPI_NAME = "HELLOEVEEZ PVT LTD"

fun helloeveezUpiUri(amount: Double? = null, note: String? = null): android.net.Uri {
    val query = buildString {
        append("pa=").append(HELLOEVEEZ_UPI_ID)
        append("&pn=").append(java.net.URLEncoder.encode(HELLOEVEEZ_UPI_NAME, "UTF-8"))
        append("&cu=INR")
        if (amount != null && amount > 0) append("&am=").append("%.2f".format(amount))
        if (!note.isNullOrBlank()) append("&tn=").append(java.net.URLEncoder.encode(note.take(50), "UTF-8"))
    }
    return android.net.Uri.parse("upi://pay?$query")
}

@Composable
fun UpiPayCard(amount: Double? = null, note: String? = null, onPaid: (() -> Unit)? = null) {
    val context = androidx.compose.ui.platform.LocalContext.current
    Card(Modifier.fillMaxWidth(), colors = CardDefaults.cardColors(containerColor = SurfaceCard)) {
        Column(Modifier.padding(16.dp), horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.spacedBy(10.dp)) {
            Text("Pay with UPI", fontWeight = FontWeight.Bold, color = GreenDark)
            Text(HELLOEVEEZ_UPI_NAME, style = MaterialTheme.typography.bodyMedium)
            if (amount != null && amount > 0) {
                Text("₹${"%,.0f".format(amount)}", style = MaterialTheme.typography.headlineSmall, fontWeight = FontWeight.Bold, color = GreenPrimary)
            }
            androidx.compose.foundation.Image(
                painter = painterResource(R.drawable.upi_qr),
                contentDescription = "Helloeveez UPI QR",
                modifier = Modifier
                    .fillMaxWidth(0.78f)
                    .aspectRatio(1f)
                    .clip(RoundedCornerShape(16.dp))
                    .background(Color.White),
                contentScale = ContentScale.Fit,
            )
            Text(HELLOEVEEZ_UPI_ID, fontWeight = FontWeight.SemiBold)
            Text("Scan with Google Pay, PhonePe, Paytm or Navi", style = MaterialTheme.typography.bodySmall, color = TextSecondary)
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                OutlinedButton(onClick = {
                    val clipboard = context.getSystemService(android.content.Context.CLIPBOARD_SERVICE) as android.content.ClipboardManager
                    clipboard.setPrimaryClip(android.content.ClipData.newPlainText("UPI ID", HELLOEVEEZ_UPI_ID))
                    android.widget.Toast.makeText(context, "UPI ID copied", android.widget.Toast.LENGTH_SHORT).show()
                }) { Text("Copy UPI ID") }
                Button(
                    onClick = {
                        val intent = android.content.Intent(android.content.Intent.ACTION_VIEW, helloeveezUpiUri(amount, note))
                        runCatching { context.startActivity(intent) }.onFailure {
                            android.widget.Toast.makeText(context, "No UPI app found. Scan the QR instead.", android.widget.Toast.LENGTH_LONG).show()
                        }
                    },
                    colors = ButtonDefaults.buttonColors(containerColor = GreenPrimary, contentColor = GreenDark),
                ) { Text("Open UPI app") }
            }
            if (onPaid != null) {
                TextButton(onClick = onPaid) { Text("I have paid — send WhatsApp") }
                Text(
                    "We will send your booking confirmation and DigiLocker link on WhatsApp.",
                    style = MaterialTheme.typography.bodySmall,
                    color = TextSecondary,
                )
            }
        }
    }
}
