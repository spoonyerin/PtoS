import { useEffect } from 'react'
import App from './App'
import { ServiceStatusProvider } from './hooks/useServiceStatus'
import { FamilyProvider } from './hooks/useFamily'
import { registerServiceWorker } from './family/push'
import appCss from './styles.css?url'
import familyCss from './family.css?url'

// Development and production use the same screens and API state.
export default function Application() {
  useEffect(() => { registerServiceWorker() }, [])
  return <>
    <link rel="stylesheet" href={appCss} />
    <link rel="stylesheet" href={familyCss} />
    <ServiceStatusProvider>
      <FamilyProvider><App /></FamilyProvider>
    </ServiceStatusProvider>
  </>
}
