import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createTRPCProxyClient } from '@trpc/client'
import { httpBatchLink } from '@trpc/client/links/httpBatchLink'

import type { AppRouter } from '../../server/app'
const client = createTRPCProxyClient<AppRouter>({
  links: [httpBatchLink({
    url: 'http://localhost:3000/trpc',
    headers() {
      return {
        authorization: `Bearer ${localStorage.getItem('token') ?? 'dammy-token'}`,
      };
    },
  })]
})


const result = await client.admin.query();
const users = await client.users.getUser.query({
  id: 1
});
function App() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const logToServer = async () => {
      const res = await client.users.update.mutate({
        id: 2,
        name: "sagar"
      })

      console.log(res)
    }
    logToServer()
  })

  console.log(result)
  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
