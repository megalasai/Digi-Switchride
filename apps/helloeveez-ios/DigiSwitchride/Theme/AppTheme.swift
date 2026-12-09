import SwiftUI

enum AppColors {
    /// Matches helloeveez.com / helloeveez-web palette.
    static let greenPrimary = Color(red: 0.133, green: 0.773, blue: 0.369) // #22c55e
    static let greenDark = Color(red: 0.020, green: 0.180, blue: 0.086) // #052e16
    static let greenLight = Color(red: 0.863, green: 0.988, blue: 0.906) // #dcfce7
    static let background = Color(red: 0.969, green: 0.980, blue: 0.969) // #f7faf7
    static let textPrimary = Color(red: 0.086, green: 0.196, blue: 0.149) // #163226
    static let textSecondary = Color(red: 0.294, green: 0.388, blue: 0.337)
    static let batteryHigh = Color(red: 0.086, green: 0.639, blue: 0.290)
    static let batteryMid = Color(red: 0.969, green: 0.565, blue: 0.035)
    static let batteryLow = Color(red: 0.941, green: 0.267, blue: 0.220)
}

extension Color {
    static func batteryColor(for percent: Int) -> Color {
        if percent >= 60 { return AppColors.batteryHigh }
        if percent >= 30 { return AppColors.batteryMid }
        return AppColors.batteryLow
    }
}

struct PrimaryButtonStyle: ButtonStyle {
    var loading = false

    func makeBody(configuration: Configuration) -> some View {
        HStack {
            if loading {
                ProgressView().tint(AppColors.greenDark)
            } else {
                configuration.label.font(.headline)
            }
        }
        .frame(maxWidth: .infinity, minHeight: 52)
        .background(AppColors.greenPrimary.opacity(configuration.isPressed ? 0.85 : 1))
        .foregroundStyle(AppColors.greenDark)
        .clipShape(RoundedRectangle(cornerRadius: 14))
    }
}
