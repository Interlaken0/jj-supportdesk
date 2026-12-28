import { useEffect, useState } from 'react'

export default function App() {
  const [version, setVersion] = useState('')

  useEffect(() => {
    window.api.getVersion().then(setVersion)
  }, [])

  return (
    <main>
      <h1>JJ SupportDesk</h1>
      <p>Work queue, search and reports land here. Version {version || '…'}</p>
    </main>
  )
}
