package com.helloeveez.rideshare.data

import android.content.Context
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.stringPreferencesKey
import androidx.datastore.preferences.preferencesDataStore
import com.helloeveez.rideshare.BuildConfig
import dagger.hilt.android.qualifiers.ApplicationContext
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.flow.map
import javax.inject.Inject
import javax.inject.Singleton

private val Context.apiSettingsStore by preferencesDataStore("api_settings")

@Singleton
class ApiSettings @Inject constructor(@ApplicationContext private val context: Context) {
    private val tenantSlugKey = stringPreferencesKey("tenant_slug")

    /** Production API host is fixed at build time (`API_BASE_URL` in gradle.properties). */
    fun apiBaseUrl(): String = BuildConfig.API_BASE_URL

    suspend fun getTenantSlug(): String {
        val fixed = BuildConfig.DEFAULT_TENANT_SLUG.trim().lowercase().ifBlank { "helloeveez" }
        val stored = context.apiSettingsStore.data.map { it[tenantSlugKey] }.first()
        if (stored != fixed) {
            context.apiSettingsStore.edit { it[tenantSlugKey] = fixed }
        }
        return fixed
    }

    suspend fun setTenantSlug(@Suppress("UNUSED_PARAMETER") slug: String) {
        val fixed = BuildConfig.DEFAULT_TENANT_SLUG.trim().lowercase().ifBlank { "helloeveez" }
        context.apiSettingsStore.edit { it[tenantSlugKey] = fixed }
    }

    fun brandingLogoUrl(tenantSlug: String): String {
        val base = apiBaseUrl().trimEnd('/')
        val slug = tenantSlug.trim().lowercase()
        return if (slug.isEmpty()) "$base/branding/optional-logo"
        else "$base/branding/optional-logo?slug=${java.net.URLEncoder.encode(slug, Charsets.UTF_8.name())}"
    }
}
