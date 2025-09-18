import { useSettings } from '@/contexts/SettingsContext'
import { getLogoUrl } from '@/lib/logo-utils'

export const BrandLogoLeft = () => {
  const { logos } = useSettings()

  if (!logos) {
    return (
      <div className="flex items-center space-x-2">
        <div className="w-8 h-8 accent-gradient rounded-full flex items-center justify-center">
          <span className="text-white font-bold text-sm">S</span>
        </div>
        <span className="text-xl font-bold text-foreground">SoleStyle</span>
      </div>
    )
  }

  const mainLogoUrl = getLogoUrl(logos, 'main_logo')

  if (!mainLogoUrl) {
    return (
      <div className="flex items-center space-x-2">
        <div className="w-8 h-8 accent-gradient rounded-full flex items-center justify-center">
          <span className="text-white font-bold text-sm">S</span>
        </div>
        <span className="text-xl font-bold text-foreground">SoleStyle</span>
      </div>
    )
  }

  return (
    <a href="/" aria-label="SoleStyle - Inicio" className="flex items-center space-x-2">
      <img 
        src={mainLogoUrl} 
        alt="SoleStyle Logo"
        className="h-8 w-auto object-contain" 
      />
    </a>
  )
}