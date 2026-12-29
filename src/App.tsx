import { RateBoard } from './components/RateBoard'
import { I18nProvider } from './i18n/I18nContext'

export default function App() {
  return (
    <I18nProvider>
      <RateBoard />
    </I18nProvider>
  )
}
