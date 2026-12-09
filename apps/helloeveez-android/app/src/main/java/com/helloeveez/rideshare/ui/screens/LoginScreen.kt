package com.helloeveez.rideshare.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.unit.dp
import androidx.hilt.navigation.compose.hiltViewModel
import com.helloeveez.rideshare.ui.components.BrandHeader
import com.helloeveez.rideshare.ui.components.PrimaryButton
import com.helloeveez.rideshare.ui.theme.GradientEnd
import com.helloeveez.rideshare.ui.theme.GradientStart
import com.helloeveez.rideshare.ui.viewmodel.AuthViewModel

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun LoginScreen(onAuthenticated: () -> Unit, viewModel: AuthViewModel = hiltViewModel()) {
    var isRegister by remember { mutableStateOf(false) }
    var username by remember { mutableStateOf("") }
    var password by remember { mutableStateOf("") }
    var fullName by remember { mutableStateOf("") }
    var phone by remember { mutableStateOf("") }
    var usePhoneUsername by remember { mutableStateOf(true) }
    val state by viewModel.state.collectAsState()
    val tenantSlug by viewModel.tenantSlug.collectAsState()

    LaunchedEffect(state.isAuthenticated) {
        if (state.isAuthenticated) onAuthenticated()
    }

    Box(
        modifier = Modifier.fillMaxSize().background(
            Brush.verticalGradient(listOf(GradientStart.copy(alpha = 0.08f), MaterialTheme.colorScheme.background)),
        ),
    ) {
        Column(
            modifier = Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(24.dp),
            verticalArrangement = Arrangement.Center,
        ) {
            BrandHeader(
                "Helloeveez",
                "Smart mobility. Sustainable future.",
            )
            Spacer(Modifier.height(40.dp))

            Card(shape = RoundedCornerShape(20.dp), elevation = CardDefaults.cardElevation(4.dp)) {
                Column(Modifier.padding(20.dp)) {
                    Text(
                        if (isRegister) "Create account" else "Sign in",
                        style = MaterialTheme.typography.titleLarge,
                    )
                    Spacer(Modifier.height(16.dp))

                    if (isRegister) {
                        OutlinedTextField(
                            value = fullName,
                            onValueChange = { fullName = it },
                            label = { Text("Full name") },
                            modifier = Modifier.fillMaxWidth(),
                            singleLine = true,
                            shape = RoundedCornerShape(12.dp),
                        )
                        Spacer(Modifier.height(12.dp))
                        OutlinedTextField(
                            value = phone,
                            onValueChange = { phone = it.filter { ch -> ch.isDigit() }.take(10) },
                            label = { Text("Mobile") },
                            modifier = Modifier.fillMaxWidth(),
                            singleLine = true,
                            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Phone),
                            shape = RoundedCornerShape(12.dp),
                        )
                        Spacer(Modifier.height(8.dp))
                        Row(verticalAlignment = androidx.compose.ui.Alignment.CenterVertically) {
                            Checkbox(checked = usePhoneUsername, onCheckedChange = { usePhoneUsername = it })
                            Text("Use mobile number as username", style = MaterialTheme.typography.bodyMedium)
                        }
                        if (!usePhoneUsername) {
                            Spacer(Modifier.height(12.dp))
                            OutlinedTextField(
                                value = username,
                                onValueChange = { username = it },
                                label = { Text("Username") },
                                modifier = Modifier.fillMaxWidth(),
                                singleLine = true,
                                shape = RoundedCornerShape(12.dp),
                            )
                        }
                        Spacer(Modifier.height(12.dp))
                    } else {
                        OutlinedTextField(
                            value = username,
                            onValueChange = { username = it },
                            label = { Text("Username or mobile") },
                            modifier = Modifier.fillMaxWidth(),
                            singleLine = true,
                            shape = RoundedCornerShape(12.dp),
                        )
                        Spacer(Modifier.height(12.dp))
                    }
                    OutlinedTextField(
                        value = password,
                        onValueChange = { password = it },
                        label = { Text("Password") },
                        visualTransformation = PasswordVisualTransformation(),
                        keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Password),
                        modifier = Modifier.fillMaxWidth(),
                        singleLine = true,
                        shape = RoundedCornerShape(12.dp),
                    )
                    if (state.organizationsLoading) {
                        Spacer(Modifier.height(12.dp))
                        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.Center) {
                            CircularProgressIndicator(Modifier.size(28.dp), strokeWidth = 2.dp)
                        }
                    } else if (state.organizations.size > 1) {
                        Spacer(Modifier.height(16.dp))
                        var expanded by remember { mutableStateOf(false) }
                        val selected = state.organizations.find { it.slug == tenantSlug }
                            ?: state.organizations.firstOrNull()
                        ExposedDropdownMenuBox(
                            expanded = expanded,
                            onExpandedChange = { expanded = !expanded },
                            modifier = Modifier.fillMaxWidth(),
                        ) {
                            OutlinedTextField(
                                value = selected?.name ?: "Organization",
                                onValueChange = {},
                                readOnly = true,
                                label = { Text("Organization") },
                                trailingIcon = { ExposedDropdownMenuDefaults.TrailingIcon(expanded) },
                                modifier = Modifier.menuAnchor().fillMaxWidth(),
                                shape = RoundedCornerShape(12.dp),
                            )
                            ExposedDropdownMenu(expanded = expanded, onDismissRequest = { expanded = false }) {
                                state.organizations.forEach { org ->
                                    DropdownMenuItem(
                                        text = { Text(org.name) },
                                        onClick = {
                                            viewModel.updateTenantSlug(org.slug)
                                            expanded = false
                                        },
                                    )
                                }
                            }
                        }
                    }
                    Spacer(Modifier.height(20.dp))
                    PrimaryButton(
                        text = if (isRegister) "Create account" else "Sign in",
                        onClick = {
                            if (isRegister) viewModel.register(
                                if (usePhoneUsername) "" else username,
                                password,
                                fullName,
                                phone,
                            )
                            else viewModel.login(username, password)
                        },
                        loading = state.isLoading,
                        enabled = password.length >= 6 && if (isRegister) {
                            phone.length == 10 && (usePhoneUsername || username.isNotBlank())
                        } else username.isNotBlank(),
                    )
                    TextButton(
                        onClick = {
                            isRegister = !isRegister
                            viewModel.clearError()
                        },
                        modifier = Modifier.fillMaxWidth(),
                    ) {
                        Text(
                            if (isRegister) "Already have an account? Sign in"
                            else "New here? Create an account",
                        )
                    }
                    state.error?.let {
                        Spacer(Modifier.height(8.dp))
                        Text(it, color = MaterialTheme.colorScheme.error, style = MaterialTheme.typography.bodyMedium)
                    }
                }
            }
        }
    }
}
